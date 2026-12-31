import { useEffect, useRef, type RefObject } from 'react';

const openPanels: HTMLElement[] = [];
let savedBodyStyle: { overflow: string; overscrollBehavior: string } | null = null;

function focusableElementsIn(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      [
        'a[href]',
        'button:not([disabled])',
        'textarea:not([disabled])',
        'input:not([disabled])',
        'select:not([disabled])',
        'summary',
        "[tabindex]:not([tabindex='-1'])",
      ].join(', '),
    ),
  ).filter((element) => {
    if (element.matches(':disabled') || element.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    let ancestor: HTMLElement | null = element;
    while (ancestor && ancestor !== container) {
      const style = getComputedStyle(ancestor);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      if (ancestor.tagName === 'DETAILS' && !ancestor.hasAttribute('open') && !ancestor.querySelector(':scope > summary')?.contains(element)) return false;
      ancestor = ancestor.parentElement;
    }
    return element.tabIndex >= 0 || element.tagName === 'SUMMARY';
  });
}

/**
 * While `open`, the panel has the keyboard and the page behind it holds still: focus goes to `first` and comes back to
 * where it was, Tab stays inside, Escape closes, and so does the back gesture of Android, which would otherwise leave the
 * page behind the panel. Panels may be stacked; only the top one answers.
 */
export function useModal(open: boolean, panelRef: RefObject<HTMLElement | null>, first: RefObject<HTMLElement | null>, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!openPanels.length) savedBodyStyle = { overflow: document.body.style.overflow, overscrollBehavior: document.body.style.overscrollBehavior };
    openPanels.push(panel);
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'contain';

    const focusFrame = window.requestAnimationFrame(() => {
      // Do not steal focus if the reader already reached a field or nested picker.
      if (document.activeElement === opener || document.activeElement === document.body) first.current?.focus();
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || openPanels.at(-1) !== panel) return;
      // A <dialog> lies over every panel, and the browser runs its keys.
      if (document.querySelector('dialog[open]')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;

      const focusable = focusableElementsIn(panel);
      if (!focusable.length) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const [start, end] = [focusable[0], focusable[focusable.length - 1]];
      const at = document.activeElement;
      if (panel.contains(at) && at !== (event.shiftKey ? start : end)) return;
      event.preventDefault();
      (event.shiftKey ? end : start).focus();
    }

    window.addEventListener('keydown', handleKeyDown);
    // Chrome 126. A <dialog> has this by itself
    const { CloseWatcher } = window as { CloseWatcher?: new () => EventTarget & { destroy: () => void } };
    const watcher = CloseWatcher && new CloseWatcher();
    watcher?.addEventListener('close', () => onCloseRef.current());
    return () => {
      watcher?.destroy();
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
      const index = openPanels.indexOf(panel);
      if (index >= 0) openPanels.splice(index, 1);
      if (!openPanels.length && savedBodyStyle) {
        document.body.style.overflow = savedBodyStyle.overflow;
        document.body.style.overscrollBehavior = savedBodyStyle.overscrollBehavior;
        savedBodyStyle = null;
      }
      if (opener?.isConnected && (!openPanels.length || openPanels.at(-1)?.contains(opener))) opener.focus({ preventScroll: true });
      else if (openPanels.length) focusableElementsIn(openPanels.at(-1)!)[0]?.focus({ preventScroll: true });
    };
  }, [open, panelRef, first]);
}
