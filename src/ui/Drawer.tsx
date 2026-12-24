import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { useOverlayViewport } from "./useOverlayViewport";

const openPanels: HTMLElement[] = [];
let savedBodyStyle: { overflow: string; overscrollBehavior: string } | null = null;

type DrawerProps = {
  open: boolean;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
  panelClassName?: string;
  closeLabel: string;
  /**
   * "side" (default): a panel from the right edge for details. "sheet": a sheet from the bottom on a phone and a dialog in
   * the middle on a wide screen, for settings and short tasks.
   */
  variant?: "side" | "sheet";
};

function focusableElementsIn(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      [
        "a[href]",
        "button:not([disabled])",
        "textarea:not([disabled])",
        "input:not([disabled])",
        "select:not([disabled])",
        "summary",
        "[tabindex]:not([tabindex='-1'])",
      ].join(", "),
    ),
  ).filter((element) => {
    if (element.matches(":disabled") || element.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    let ancestor: HTMLElement | null = element;
    while (ancestor && ancestor !== container) {
      const style = getComputedStyle(ancestor);
      if (style.display === "none" || style.visibility === "hidden") return false;
      if (ancestor.tagName === "DETAILS" && !ancestor.hasAttribute("open") && !ancestor.querySelector(":scope > summary")?.contains(element)) return false;
      ancestor = ancestor.parentElement;
    }
    return element.tabIndex >= 0 || element.tagName === "SUMMARY";
  });
}

export function Drawer({
  open,
  title,
  eyebrow,
  children,
  onClose,
  className = "",
  panelClassName = "",
  closeLabel,
  variant = "side",
}: DrawerProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  useOverlayViewport(overlayRef, open);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const openedPanel = panelRef.current;
    if (!openedPanel) return;
    if (!openPanels.length) savedBodyStyle = { overflow: document.body.style.overflow, overscrollBehavior: document.body.style.overscrollBehavior };
    openPanels.push(openedPanel);
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "contain";

    const focusFrame = window.requestAnimationFrame(() => {
      // Do not steal focus if the reader already reached a field or nested picker.
      if (document.activeElement === returnFocusRef.current || document.activeElement === document.body) closeRef.current?.focus();
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || openPanels.at(-1) !== openedPanel) return;
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusableElements = focusableElementsIn(panel);
      if (!focusableElements.length) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (!panel.contains(activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
        return;
      }

      if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeyDown);
      const index = openPanels.indexOf(openedPanel);
      if (index >= 0) openPanels.splice(index, 1);
      if (!openPanels.length && savedBodyStyle) {
        document.body.style.overflow = savedBodyStyle.overflow;
        document.body.style.overscrollBehavior = savedBodyStyle.overscrollBehavior;
        savedBodyStyle = null;
      }
      const target = returnFocusRef.current;
      if (target?.isConnected && (!openPanels.length || openPanels.at(-1)?.contains(target))) target.focus({ preventScroll: true });
      else if (openPanels.length) focusableElementsIn(openPanels.at(-1)!)[0]?.focus({ preventScroll: true });
      returnFocusRef.current = null;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div ref={overlayRef} className={`drawer${variant === "sheet" ? " drawer--sheet" : ""} ${className}`.trim()} role="dialog" aria-modal="true" aria-label={eyebrow ?? title}>
      <button type="button" className="drawer__backdrop" onClick={onClose} aria-label={closeLabel} />
      <aside ref={panelRef} className={`drawer__panel ${panelClassName}`.trim()} tabIndex={-1}>
        <header className="drawer__header">
          <div>
            {eyebrow ? <span>{eyebrow}</span> : null}
            <h3>{title}</h3>
          </div>
          <button ref={closeRef} type="button" className="drawer__close" onClick={onClose} aria-label={closeLabel}>
            <X size={16} />
          </button>
        </header>
        <div className="drawer__body">{children}</div>
      </aside>
    </div>
  );
}
