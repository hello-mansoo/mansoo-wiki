// What a pull may do to content/, so that a change contributed here is never lost.
// `pulled` remembers what the last pull brought (file name → git blob id). Compared with it, a file changed at the
// source, here, or in both places.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

/** The id git gives a file with this text, so the text of the last pull can be read back from git. */
export const blobId = (text) => createHash('sha1').update(`blob ${Buffer.byteLength(text)}\0`).update(text).digest('hex');

/** The text git keeps under an id, or null when this copy of the repository does not have it. */
export function blobText(id, cwd) {
  try {
    return execFileSync('git', ['cat-file', 'blob', id], { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return null;
  }
}

/** Both changes on top of the text they started from, line by line; null when they touch the same lines. */
export function mergeText(base, here, source) {
  const dir = mkdtempSync(path.join(tmpdir(), 'wiki-merge-'));
  try {
    const [h, b, s] = [['here', here], ['base', base], ['source', source]].map(([name, text]) => (writeFileSync(path.join(dir, name), text), path.join(dir, name)));
    return execFileSync('git', ['merge-file', '-p', h, b, s], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
  } catch (error) {
    if (typeof error.status === 'number' && error.status > 0 && error.status < 128) return null; // the number of clashes
    throw error;
  } finally {
    rmSync(dir, { recursive: true });
  }
}

/**
 * @param {{ pulled: Record<string, string>, here: Map<string, string>, source: Map<string, string>, useSource?: Set<string>, baseText: (id: string) => string | null }} input
 * @returns `write` and `remove` are what to do; `kept` and `merged` hold changes made here that the source does not have
 * yet; with any `clashes`, do nothing.
 */
export function planPull({ pulled, here, source, useSource = new Set(), baseText }) {
  const plan = { write: new Map(), remove: [], kept: [], merged: [], clashes: [] };
  const id = (text) => (text === undefined ? undefined : blobId(text));
  for (const name of [...new Set([...source.keys(), ...here.keys()])].sort()) {
    const [mine, theirs, last] = [here.get(name), source.get(name), pulled[name]];
    if (mine === theirs) continue;
    if (id(mine) === last || useSource.has(name)) {
      if (theirs === undefined) plan.remove.push(name);
      else plan.write.set(name, theirs);
    } else if (id(theirs) === last) plan.kept.push(name);
    else {
      const base = last === undefined || mine === undefined || theirs === undefined ? null : baseText(last);
      const both = base === null ? null : mergeText(base, mine, theirs);
      if (both === null) plan.clashes.push(name);
      else {
        plan.write.set(name, both);
        plan.merged.push(name);
      }
    }
  }
  return plan;
}
