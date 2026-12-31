import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

/**
 * Tools that float at the top right of a screen instead of a second bar:
 * a translucent capsule in a zero-height sticky dock, so it takes no row and stays in reach while scrolling. Icons only on
 * a phone; from a tablet on a short label stands beside the icon, and on a wide screen its shortcut too.
 */
export function FloatingToolbar({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`ui-floating-dock ${className}`.trim()}>
      <div className="ui-floating-toolbar" role="toolbar" aria-label={label}>
        {children}
      </div>
    </div>
  );
}

type ToolButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Where a popover opened by this button stands. */
  ref?: Ref<HTMLButtonElement>;
  icon: ReactNode;
  /** The accessible name; also the tooltip unless `title` is given. */
  label: string;
  /** Shown beside the icon from a tablet on. */
  text?: string;
  /** A keyboard shortcut shown on a wide screen, e.g. ⌘K. */
  kbd?: string;
  /** A small red dot for "something new". */
  dot?: boolean;
};

export function FloatingToolbarButton({ icon, label, text, kbd, dot, className = '', title, children, ...props }: ToolButtonProps) {
  return (
    <button type="button" className={`ui-floating-toolbar__btn ${className}`.trim()} aria-label={label} title={title ?? label} {...props}>
      {icon}
      {text ? <span className="ui-floating-toolbar__text">{text}</span> : null}
      {children}
      {kbd ? <kbd>{kbd}</kbd> : null}
      {dot ? <span className="ui-floating-toolbar__dot" aria-hidden="true" /> : null}
    </button>
  );
}
