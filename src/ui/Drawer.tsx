import { X } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
import { useModal } from './useModal';
import { useOverlayViewport } from './useOverlayViewport';

type DrawerProps = { open: boolean; title: string; children: ReactNode; onClose: () => void; className?: string; closeLabel: string };

/** For settings and short tasks: a sheet from the bottom on a phone, a dialog in the middle on a wide screen. */
export function Drawer({ open, title, children, onClose, className = '', closeLabel }: DrawerProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useOverlayViewport(overlayRef, open);
  useModal(open, panelRef, closeRef, onClose);
  if (!open) return null;
  return (
    <div ref={overlayRef} className={`drawer ${className}`.trim()} role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" className="drawer__backdrop" onClick={onClose} aria-label={closeLabel} />
      <aside ref={panelRef} className="drawer__panel" tabIndex={-1}>
        <header className="drawer__header">
          <h3>{title}</h3>
          <button ref={closeRef} type="button" className="drawer__close" onClick={onClose} aria-label={closeLabel}>
            <X size={16} />
          </button>
        </header>
        <div className="drawer__body">{children}</div>
      </aside>
    </div>
  );
}
