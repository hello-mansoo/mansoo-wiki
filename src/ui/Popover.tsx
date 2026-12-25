import { X } from "lucide-react";
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { layoutPx, layoutRect, subscribeUiScale } from "./uiScale";

type PopoverProps = {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
  title: string;
  closeLabel: string;
  children: ReactNode;
  className?: string;
  /** Least width on a wide screen. Lists fit in 240; a panel with its own controls may need more. */
  minWidth?: number;
};

/** Top-layer dialog: anchored on desktop, a safe-area sheet on phones.
 * Native modality owns focus/inertness even when opened inside another drawer. */
export function Popover({ open, onClose, anchorRef, title, closeLabel, children, className = "", minWidth = 240 }: PopoverProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const composingRef = useRef(false);
  const closeRef = useRef(onClose);
  useLayoutEffect(() => { closeRef.current = onClose; }, [onClose]);
  useLayoutEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const anchor = anchorRef.current;
    if (!dialog || !anchor) return;
    composingRef.current = false;
    const viewport = window.visualViewport;
    // Same width as the sheet rules in the stylesheet
    const sheet = window.matchMedia?.("(max-width: 767px)");
    const previousOverflow = document.body.style.overflow;
    const position = () => {
      // Only the phone sheet, which dims the page, holds it still. Beside a small panel the page keeps its scroll bar
      // (without it everything shifts sideways) and the panel follows its button.
      document.body.style.overflow = sheet?.matches ? "hidden" : previousOverflow;
      const box = layoutRect(anchor);
      const viewportWidth = layoutPx(viewport?.width ?? window.innerWidth);
      const viewportHeight = layoutPx(viewport?.height ?? window.innerHeight);
      const left = layoutPx(viewport?.offsetLeft ?? 0);
      const top = layoutPx(viewport?.offsetTop ?? 0);
      const right = left + viewportWidth, bottom = top + viewportHeight;
      const width = Math.min(Math.max(box.width, minWidth), Math.max(1, viewportWidth - 24));
      dialog.style.setProperty("--popover-width", `${width}px`);
      dialog.style.setProperty("--popover-left", `${Math.max(left + 12, Math.min(box.left, right - width - 12))}px`);
      const belowTop = Math.max(top + 12, box.bottom + 6);
      const aboveBottom = Math.min(bottom - 12, box.top - 6);
      const below = Math.max(0, bottom - belowTop - 12);
      const above = Math.max(0, aboveBottom - top - 12);
      const upward = below < 260 && above > below;
      const available = upward ? above : below;
      const fillViewport = available < Math.min(100, viewportHeight - 24);
      dialog.style.setProperty("--popover-top", fillViewport ? `${top + 12}px` : upward ? "auto" : `${belowTop}px`);
      dialog.style.setProperty("--popover-bottom", !fillViewport && upward ? `${layoutPx(window.innerHeight) - aboveBottom}px` : "auto");
      dialog.style.setProperty("--popover-max-height", `${Math.max(1, fillViewport ? viewportHeight - 24 : available)}px`);
      // Phone sheets use the same visible rectangle rather than the obscured
      // layout viewport when a search keyboard opens or the device is zoomed.
      dialog.style.setProperty("--popover-viewport-width", `${viewportWidth}px`);
      dialog.style.setProperty("--popover-viewport-height", `${viewportHeight}px`);
      dialog.style.setProperty("--popover-viewport-left", `${left}px`);
      dialog.style.setProperty("--popover-viewport-bottom", `${Math.max(0, layoutPx(window.innerHeight) - bottom)}px`);
    };
    position();
    // showModal is unavailable in jsdom; the browser path always uses the top layer.
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    const follow = (event: Event) => { if (!dialog.contains(event.target as Node)) position(); };
    window.addEventListener("resize", position);
    // A new text size moves the button and changes what a pixel is
    const stopScale = subscribeUiScale(position);
    window.addEventListener("scroll", follow, { capture: true, passive: true });
    viewport?.addEventListener("resize", position);
    viewport?.addEventListener("scroll", position);
    return () => {
      stopScale();
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", follow, { capture: true });
      viewport?.removeEventListener("resize", position);
      viewport?.removeEventListener("scroll", position);
      document.body.style.overflow = previousOverflow;
      if (typeof dialog.close === "function") dialog.close();
      const closedMenu = anchor.closest("details:not([open])");
      const returnTarget = closedMenu?.querySelector<HTMLElement>("summary") ?? anchor;
      returnTarget.focus({ preventScroll: true });
    };
  }, [open, anchorRef, minWidth]);

  if (!open) return null;
  return createPortal(<dialog ref={dialogRef} className={`ui-popover ${className}`} aria-label={title}
    onCompositionStart={() => { composingRef.current = true; }}
    onCompositionEnd={() => { composingRef.current = false; }}
    onPointerDown={event => event.stopPropagation()}
    onMouseDown={event => event.stopPropagation()}
    onCancel={event => { event.preventDefault(); if (!composingRef.current) onClose(); }}
    onKeyDown={event => {
      // An underlying Drawer must never handle this dialog's Escape or Tab.
      event.stopPropagation();
      if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
      if (event.key === "Escape") { event.preventDefault(); onClose(); }
    }}
    onClick={event => {
      event.stopPropagation();
      if (event.target !== event.currentTarget) return;
      const box = event.currentTarget.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) onClose();
    }}>
    <header className="ui-popover__header"><span className="ui-popover__handle" /><strong>{title}</strong>
      <button type="button" className="ui-popover__close" aria-label={closeLabel} title={closeLabel} onClick={onClose}><X size={18} /></button>
    </header>
    {children}
  </dialog>, document.body);
}
