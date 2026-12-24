import { useLayoutEffect, type RefObject } from "react";

/** Bound an open reading/editing surface to the rectangle above the keyboard. */
export function useOverlayViewport(ref: RefObject<HTMLElement | null>, open: boolean) {
  useLayoutEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    let frame = 0;
    const measure = () => {
      const element = ref.current;
      if (!element) return;
      const height = viewport?.height ?? window.innerHeight;
      const width = viewport?.width ?? window.innerWidth;
      const top = viewport?.offsetTop ?? 0;
      const left = viewport?.offsetLeft ?? 0;
      for (const [name, value] of Object.entries({ height, width, top, left, right: Math.max(0, window.innerWidth - width - left) })) {
        element.style.setProperty(`--ui-viewport-${name}`, `${value}px`);
      }
      element.dataset.compactHeight = String(height <= 400);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("resize", schedule);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
    };
  }, [ref, open]);
}
