// Whether a newer version of the site is out than the one this page came from. A tab or the installed app can stay open for
// days. Only a raised version in package.json counts: documents go live without one, and nobody is told of those.
import { useSyncExternalStore } from 'react';

const HERE = process.env.NEXT_PUBLIC_VERSION;
/** A page asks when its reader comes back to it, and then not again for this long. A visit shorter than this asks nothing. */
export const REST = 10 * 60_000;

let latest = HERE;
let putOff: string | undefined;
let asked = Date.now();
let unsaved = false;
const listeners = new Set<() => void>();
const change = (what: () => void) => {
  what();
  listeners.forEach((listener) => listener());
};

export async function askVersion() {
  if (document.hidden || !navigator.onLine || Date.now() - asked < REST) return;
  const before = asked;
  asked = Date.now();
  try {
    const answer = await fetch('/api/version', { cache: 'no-store' });
    const { version } = (await answer.json()) as { version?: unknown };
    if (typeof version === 'string') change(() => (latest = version));
  } catch {
    // A phone that has just woken up may have no network yet. The next return asks again
    asked = before;
  }
}

const RETURNS = ['visibilitychange', 'focus', 'pageshow'];
function subscribe(listener: () => void) {
  if (!listeners.size) RETURNS.forEach((event) => window.addEventListener(event, askVersion));
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) RETURNS.forEach((event) => window.removeEventListener(event, askVersion));
  };
}

export const isNewer = () => latest !== HERE && latest !== putOff && !unsaved;
export const putOffVersion = () => change(() => (putOff = latest));
/** Loading the page again loses what was typed and not saved, so nobody is asked to do that meanwhile. */
export const holdVersion = (on: boolean) => change(() => (unsaved = on));
export const useNewerVersion = () => useSyncExternalStore(subscribe, isNewer, () => false);
