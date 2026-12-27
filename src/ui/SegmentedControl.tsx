import { useRef, type CSSProperties, type KeyboardEvent } from 'react';

/**
 * One choice of a few, as wide as its container: a soft track with equal segments and a thumb that slides to the chosen
 * one. Tab reaches the chosen segment, and Left, Right, Home and End move from there.
 */
export function SegmentedControl<T extends string>({ ariaLabel, options, value, onChange }: { ariaLabel: string; options: ReadonlyArray<{ value: T; label: string }>; value: T; onChange: (value: T) => void }) {
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const selected = Math.max(0, options.findIndex((option) => option.value === value));

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = options.length - 1;
    let next: number;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    buttons.current[next]?.focus();
    if (options[next].value !== value) onChange(options[next].value);
  }

  return (
    <div role="tablist" aria-label={ariaLabel} className="ui-segmented" style={{ '--ui-segmented-count': options.length, '--ui-segmented-index': selected } as CSSProperties}>
      <span className="ui-segmented__thumb" aria-hidden="true" />
      {options.map((option, index) => (
        <button
          key={option.value}
          ref={(node) => {
            buttons.current[index] = node;
          }}
          type="button"
          role="tab"
          aria-selected={index === selected}
          tabIndex={index === selected ? 0 : -1}
          className={`ui-segmented__option${index === selected ? ' is-selected' : ''}`}
          onClick={() => index !== selected && onChange(option.value)}
          onKeyDown={(event) => onKeyDown(event, index)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
