// Text and layout size, A− / A+. One setting per device (localStorage). The first paint uses it too: a small script in
// the page (src/lib/bootScript.ts) applies the stored size before React starts.
//
// - Touch devices (Fold, iPad, phones): the viewport meta is rewritten so the page lays out in a narrower or wider CSS
//   width and the browser scales it to the screen. Media queries follow the new width, so layouts stay correct.
//   (Chromium and WebKit mobile emulation: a 412px screen at 120% lays out at 343px with visualViewport.scale 1.2.)
// - Desktop browsers ignore the viewport meta, so the root gets CSS `zoom`. There, media queries keep the real window
//   width, so the range is narrower (90–120%) and code that turns pointer or rectangle coordinates into CSS pixels
//   divides by uiZoom() (Popover, diagram pan).

import { KEYS } from "@/lib/storageKeys";

export const UI_SCALE_STEPS = [0.85, 0.9, 1, 1.1, 1.2, 1.3] as const;
export const UI_SCALE_KEY = KEYS.scale;
export const UI_SCALE_MIN_LAYOUT_WIDTH = 320;
const ZOOM_MIN = 0.9;
const ZOOM_MAX = 1.2;
const DEFAULT_VIEWPORT = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover";

export type UiScaleMode = "viewport" | "zoom";

type State = { scale: number; mode: UiScaleMode; baseWidth: number };
let state: State = { scale: 1, mode: "zoom", baseWidth: 0 };
const listeners = new Set<() => void>();

export function snapScale(value: unknown): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return 1;
  return UI_SCALE_STEPS.reduce((best, step) => (Math.abs(step - n) < Math.abs(best - n) ? step : best), 1);
}

/** Touch-first devices honour the viewport meta; iPadOS reports itself as a Mac with touch points. */
export function detectUiScaleMode(nav: Pick<Navigator, "userAgent" | "maxTouchPoints"> = navigator, coarse = matchesCoarse()): UiScaleMode {
  const ua = nav.userAgent || "";
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return "viewport";
  if (/Macintosh/.test(ua) && (nav.maxTouchPoints ?? 0) > 1) return "viewport";
  return coarse && (nav.maxTouchPoints ?? 0) > 0 ? "viewport" : "zoom";
}

function matchesCoarse() {
  try {
    return window.matchMedia?.("(pointer: coarse)").matches ?? false;
  } catch {
    return false;
  }
}

/** Steps this device may use: zoom mode stays within 90–120%; viewport mode never lays out narrower than 320px. */
export function allowedUiScaleSteps(mode: UiScaleMode, baseWidth: number): number[] {
  return UI_SCALE_STEPS.filter((step) =>
    mode === "zoom" ? step >= ZOOM_MIN && step <= ZOOM_MAX : step === 1 || baseWidth / step >= UI_SCALE_MIN_LAYOUT_WIDTH,
  );
}

export function viewportContentFor(baseWidth: number, scale: number) {
  if (scale === 1 || !baseWidth) return DEFAULT_VIEWPORT;
  const s = scale.toFixed(2);
  return `width=${Math.round(baseWidth / scale)}, initial-scale=${s}, minimum-scale=${s}, maximum-scale=${s}, user-scalable=no, viewport-fit=cover`;
}

/** The factor between visual (pointer, getBoundingClientRect) and CSS pixels inside the app. 1 outside zoom mode. */
export function uiZoom() {
  return state.mode === "zoom" ? state.scale : 1;
}

export function getUiScaleState(): Readonly<State> & { steps: number[] } {
  return snapshot;
}

/** One object per applied state, so React's useSyncExternalStore sees a change only when the scale really changes. */
let snapshot: Readonly<State> & { steps: number[] } = { ...state, steps: [1] };

export function subscribeUiScale(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function apply() {
  const root = document.documentElement;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
  if (state.mode === "viewport") {
    root.style.removeProperty("zoom");
    meta?.setAttribute("content", viewportContentFor(state.baseWidth, state.scale));
  } else {
    meta?.setAttribute("content", DEFAULT_VIEWPORT);
    if (state.scale === 1) root.style.removeProperty("zoom");
    else root.style.setProperty("zoom", String(state.scale));
  }
  root.dataset.uiScale = String(Math.round(state.scale * 100));
  snapshot = { ...state, steps: allowedUiScaleSteps(state.mode, state.baseWidth) };
  listeners.forEach((listener) => listener());
}

function readStored() {
  try {
    return snapScale(window.localStorage.getItem(UI_SCALE_KEY) ?? 1);
  } catch {
    return 1;
  }
}

/** Chooses the largest allowed step not above the wanted one (a fold or rotation can make a step too narrow). */
function fit(wanted: number) {
  const steps = allowedUiScaleSteps(state.mode, state.baseWidth);
  return steps.includes(wanted) ? wanted : steps.filter((s) => s <= wanted).pop() ?? 1;
}

export function setUiScale(next: number) {
  const scale = fit(snapScale(next));
  state = { ...state, scale };
  try {
    if (scale === 1) window.localStorage.removeItem(UI_SCALE_KEY);
    else window.localStorage.setItem(UI_SCALE_KEY, String(scale));
  } catch {
    /* private mode: the choice lasts this visit */
  }
  apply();
}

export function stepUiScale(direction: 1 | -1) {
  const steps = allowedUiScaleSteps(state.mode, state.baseWidth);
  const index = steps.indexOf(state.scale);
  const next = steps[Math.min(steps.length - 1, Math.max(0, (index < 0 ? steps.indexOf(1) : index) + direction))];
  setUiScale(next);
}

let started = false;

/** Call once before the first render. Re-measures the device width after rotation or folding in viewport mode. */
export function startUiScale() {
  if (started || typeof window === "undefined") return;
  started = true;
  const mode = detectUiScaleMode();
  // The page script may already have changed the viewport, so it leaves the width it measured first.
  state = { mode, baseWidth: Number(document.documentElement.dataset.uiBase) || window.innerWidth, scale: 1 };
  state = { ...state, scale: fit(readStored()) };
  apply();
  if (mode !== "viewport") return;
  let pending = false;
  // Going to another page writes the viewport meta again, with the default size.
  new MutationObserver(() => {
    const meta = document.querySelector('meta[name="viewport"]');
    const wanted = viewportContentFor(state.baseWidth, state.scale);
    if (!pending && meta && meta.getAttribute("content") !== wanted) meta.setAttribute("content", wanted);
  }).observe(document.head, { childList: true });
  let shape = `${screen.width}x${screen.height}`;
  const remeasure = () => {
    shape = `${screen.width}x${screen.height}`;
    if (pending) return;
    pending = true;
    // Back to the device width for a frame to read it, then lay out again at the chosen size (rotation, fold/unfold).
    document.querySelector('meta[name="viewport"]')?.setAttribute("content", DEFAULT_VIEWPORT);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        pending = false;
        state = { ...state, baseWidth: window.innerWidth };
        state = { ...state, scale: fit(readStored()) };
        apply();
      }),
    );
  };
  window.addEventListener("orientationchange", remeasure);
  window.matchMedia?.("(orientation: portrait)").addEventListener?.("change", remeasure);
  // Android reports the new screen on fold/unfold; iOS keeps portrait numbers, so rotation comes from the events above.
  window.addEventListener("resize", () => {
    if (`${screen.width}x${screen.height}` !== shape) remeasure();
  });
}

/** getBoundingClientRect in the app's CSS pixels (differs only under desktop zoom, where rectangles are visual pixels). */
export function layoutRect(element: Element) {
  const z = uiZoom();
  const r = element.getBoundingClientRect();
  if (z === 1) return r;
  return { top: r.top / z, bottom: r.bottom / z, left: r.left / z, right: r.right / z, width: r.width / z, height: r.height / z, x: r.x / z, y: r.y / z };
}

/** A pointer or visual-pixel length in the app's CSS pixels. */
export function layoutPx(visual: number) {
  return visual / uiZoom();
}
