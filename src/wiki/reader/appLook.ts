// An app on the home screen keeps the icon, the name and the first picture of the day it was put there, and no page can change
// them. An Android phone fetches new ones by itself, an iPhone never does. So whoever still has old ones is told once.
import { useSyncExternalStore } from 'react';
import { LOOK, readLook } from '@/lib/appLook';
import { createLocalStore } from '@/lib/localStore';
import { KEYS } from '@/lib/storageKeys';

/** The newest look this reader has or has been told of. */
const store = createLocalStore<number>(KEYS.look, readLook);
export const lookSeen = () => void store.update(() => LOOK);

/** Which phone the installed wiki is on. A browser is neither, and a computer says itself when an app has something new. */
function appOn() {
  if (!matchMedia('(display-mode: standalone)').matches) return null;
  if ('standalone' in navigator) return 'iphone';
  return /Android/.test(navigator.userAgent) ? 'android' : null;
}
const never = () => () => undefined;
export function useOldLook() {
  const phone = useSyncExternalStore(never, appOn, () => null);
  const known = store.use();
  return known < LOOK ? phone : null;
}
