import { useRef, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

export type SegmentedOption<T extends string | number> = {
  value: T;
  label: ReactNode;
  /** A short secondary line shown beside the label (hidden on phones; it stays in the accessible name). */
  hint?: ReactNode;
  disabled?: boolean;
};

/**
 * One segmented control for in-screen filters and view switches.
 * A soft track holds equal-width segments; an elevated thumb slides to the selected one. It keeps the tab semantics the
 * screens use (`tablist` / `tab` / `aria-selected`), with a roving tabindex and Left/Right/Home/End.
 * Navigation-level tabs (page sections, settings groups, assets) stay on their own components.
 */
export function SegmentedControl<T extends string | number>({
  ariaLabel,
  options,
  value,
  onChange,
  size = "regular",
  fullWidth = false,
  wrap = false,
  disabled = false,
  className,
}: {
  ariaLabel: string;
  options: readonly SegmentedOption<T>[];
  /** null = nothing selected yet (no thumb; the first enabled segment takes focus). */
  value: T | null;
  onChange: (value: T) => void;
  /** regular = 32px (`--ui-tab-height-inline`), compact = 28px (`--ui-tab-height-compact`). */
  /** "large": 42px with 15px labels, for a sheet's main switch. */
  size?: "regular" | "compact" | "large";
  /** Stretch to the container width (phones always do). */
  fullWidth?: boolean;
  /** Let long labels break onto a second line instead of truncating. */
  wrap?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = options.findIndex((option) => option.value === value);
  const enabled = (index: number) => !disabled && !options[index]?.disabled;
  // Roving tabindex: the selected segment takes focus; with nothing selected the first enabled one does.
  const focusIndex = selectedIndex >= 0 && enabled(selectedIndex) ? selectedIndex : options.findIndex((_, index) => enabled(index));

  function move(from: number, step: 1 | -1) {
    for (let offset = 1; offset <= options.length; offset += 1) {
      const index = (from + step * offset + options.length * offset) % options.length;
      if (enabled(index)) return index;
    }
    return -1;
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = move(index, 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = move(index, -1);
    else if (event.key === "Home") next = move(-1, 1);
    else if (event.key === "End") next = move(options.length, -1);
    else return;
    event.preventDefault();
    if (next < 0) return;
    buttons.current[next]?.focus();
    if (options[next].value !== value) onChange(options[next].value);
  }

  const style = {
    "--ui-segmented-count": Math.max(options.length, 1),
    "--ui-segmented-index": Math.max(selectedIndex, 0),
  } as CSSProperties;
  const classes = [
    "ui-segmented",
    `ui-segmented--${size}`,
    fullWidth ? "ui-segmented--full" : "",
    wrap ? "ui-segmented--wrap" : "",
    className ?? "",
  ].filter(Boolean).join(" ");

  return (
    <div role="tablist" aria-label={ariaLabel} aria-disabled={disabled || undefined} className={classes} style={style}>
      {selectedIndex >= 0 ? <span className="ui-segmented__thumb" aria-hidden="true" /> : null}
      {options.map((option, index) => {
        const selected = index === selectedIndex;
        return (
          <button
            key={String(option.value)}
            ref={(node) => { buttons.current[index] = node; }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={index === focusIndex ? 0 : -1}
            disabled={!enabled(index)}
            className={`ui-segmented__option${selected ? " is-selected" : ""}`}
            onClick={() => { if (!selected) onChange(option.value); }}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            <span className="ui-segmented__label">{option.label}</span>
            {option.hint ? <small className="ui-segmented__hint">{option.hint}</small> : null}
          </button>
        );
      })}
    </div>
  );
}
