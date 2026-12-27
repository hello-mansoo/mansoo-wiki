import { useEffect, useRef, type ReactNode } from 'react';

/** A panel over the page, run by the browser: it has the keyboard, and Escape or a tap beside it closes it. Name it with `aria-label` or `aria-labelledby`. */
export function Dialog({ onClose, children, ...rest }: { onClose: () => void; children: ReactNode; className: string; 'aria-label'?: string; 'aria-labelledby'?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(event) => void (event.target === event.currentTarget && onClose())} {...rest}>
      {children}
    </dialog>
  );
}
