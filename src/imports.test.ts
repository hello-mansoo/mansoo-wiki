// The folders have an order (MAY_USE in eslint.config.mjs). Inside a folder, too, imports never run in a circle: whatever
// you open, you can read it from the bottom up, and take a part out without unpicking the rest.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { expect, it } from 'vitest';
import { MAY_USE } from '../eslint.config.mjs';

const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((name) => /\.tsx?$/.test(name) && !/\.test\./.test(name)).map((name) => path.join('src', name));
const isFile = (name: string) => existsSync(name) && statSync(name).isFile();
const importsOf = (file: string) =>
  ts.preProcessFile(readFileSync(file, 'utf8'), true, true).importedFiles.map((to) => to.fileName.replace(/\.jsx?$/, '')).filter((to) => /^(@\/|\.)/.test(to))
    .map((to) => (to.startsWith('@/') ? path.join('src', to.slice(2)) : path.join(path.dirname(file), to)))
    .map((to) => ['', '.ts', '.tsx', '/index.ts'].map((end) => to + end).find(isFile)).filter((to) => to !== undefined);

it('no file imports itself through others', () => {
  const graph = new Map(files.map((file) => [file, importsOf(file)]));
  expect(Array.from(graph.values()).flat().length).toBeGreaterThan(200);
  const done = new Set<string>();
  const circles: string[] = [];
  const visit = (file: string, way: string[]) => {
    if (way.includes(file)) return void circles.push([...way.slice(way.indexOf(file)), file].join(' → '));
    if (done.has(file)) return;
    for (const next of graph.get(file) ?? []) visit(next, [...way, file]);
    done.add(file);
  };
  files.forEach((file) => visit(file, []));
  expect(circles).toEqual([]);
});

const layerOf = (file: string) => /^src\/(wiki\/[^/]+|[^/]+)\//.exec(file)?.[1] ?? '';

it('MAY_USE lists nothing that nobody uses', () => {
  const used = new Set(files.flatMap((file) => importsOf(file).map((to) => `${layerOf(file)} → ${layerOf(to)}`)));
  const listed = Object.entries(MAY_USE).flatMap(([folder, others]) => others.filter((other) => !['lib', 'generated'].includes(other)).map((other) => `${folder} → ${other}`));
  expect(listed.filter((pair) => !used.has(pair))).toEqual([]);
});

// Lint reads the words of an import and says so while you type. This follows it to the file, so it also sees import() and
// an unusual way to write a path.
it('every import goes down, however it is written', () => {
  const allowed: Record<string, string[]> = MAY_USE;
  const wrong = files.flatMap((file) => {
    const from = layerOf(file);
    const isBlock = from === 'wiki/blocks' && !file.endsWith('/views.tsx');
    return importsOf(file).filter((to) => {
      const layer = layerOf(to);
      return layer === from ? isBlock && !to.endsWith('/block.ts') : layer !== 'styles' && !allowed[from]?.includes(layer);
    }).map((to) => `${file} → ${to}`);
  });
  expect(wrong).toEqual([]);
});
