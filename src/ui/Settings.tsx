import { ChevronRight, Minus, Plus } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Settings laid out like a settings app: a titled section, a white card
 * of rows, the name on the left and the control on the right (under it on a phone when `stack`), and a small caption
 * under the card. Callers pass translated words; nothing here is written in one language.
 */
export function SettingsSection({ title, caption, children, id }: { title: string; caption?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section className="ui-settings__section" aria-labelledby={id}>
      <h4 id={id} className="ui-settings__title">
        {title}
      </h4>
      {children}
      {caption ? <p className="ui-settings__caption">{caption}</p> : null}
    </section>
  );
}

export function SettingsGroup({ children }: { children: ReactNode }) {
  return <div className="ui-settings__group">{children}</div>;
}

/**
 * One setting. `labelFor` names the control's id so the name labels it (screen readers, `getByLabel`); `stack` puts the
 * control under the name on a phone, `stack="always"` everywhere (a text box, a long list).
 */
export function SettingsRow({ label, children, stack = false, hint, labelFor }: { label: ReactNode; children: ReactNode; stack?: boolean | "always"; hint?: ReactNode; labelFor?: string }) {
  const stackClass = stack === "always" ? " ui-settings__row--block" : stack ? " ui-settings__row--stack" : "";
  return (
    <div className={`ui-settings__row${stackClass}`}>
      <span className="ui-settings__name">
        {labelFor ? (
          <label className="ui-settings__label" htmlFor={labelFor}>
            {label}
          </label>
        ) : (
          <span className="ui-settings__label">{label}</span>
        )}
        {hint ? <small>{hint}</small> : null}
      </span>
      <div className="ui-settings__control">{children}</div>
    </div>
  );
}

/** A row that opens something else: icon, name, a one-line hint, an optional dot, and a chevron. */
export function SettingsLink({ icon, label, hint, dot, dotLabel, onClick }: { icon?: ReactNode; label: string; hint?: string; dot?: boolean; dotLabel?: string; onClick: () => void }) {
  return (
    <button type="button" className="ui-settings__link" onClick={onClick}>
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      <span className="ui-settings__linktext">
        <span className="ui-settings__label">{label}</span>
        {hint ? <small>{hint}</small> : null}
      </span>
      {dot ? <span className="ui-settings__dot" aria-label={dotLabel} /> : null}
      <ChevronRight size={18} aria-hidden="true" className="ui-settings__chev" />
    </button>
  );
}

/** − value + : a number nudged in steps (text size and the like). */
export function Stepper({
  value,
  label,
  decreaseLabel,
  increaseLabel,
  onDecrease,
  onIncrease,
  canDecrease = true,
  canIncrease = true,
}: {
  value: ReactNode;
  label: string;
  decreaseLabel: string;
  increaseLabel: string;
  onDecrease: () => void;
  onIncrease: () => void;
  canDecrease?: boolean;
  canIncrease?: boolean;
}) {
  return (
    <div className="ui-stepper" role="group" aria-label={label}>
      <button type="button" onClick={onDecrease} disabled={!canDecrease} aria-label={decreaseLabel}>
        <Minus size={16} aria-hidden="true" />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={onIncrease} disabled={!canIncrease} aria-label={increaseLabel}>
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export type PillOption<T extends string> = { value: T; label: string; hint?: string; preview?: ReactNode };

/** A few choices as pills (radio buttons underneath), each with an optional small preview such as a glyph. */
export function ChoicePills<T extends string>({ name, label, options, value, onPick }: { name: string; label: string; options: Array<PillOption<T>>; value: T; onPick: (value: T) => void }) {
  return (
    <div className="ui-pills" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <label key={o.value} className={o.value === value ? "active" : undefined} title={o.hint}>
          <input type="radio" name={name} checked={o.value === value} onChange={() => onPick(o.value)} />
          {o.preview ? <span className="ui-pills__preview" aria-hidden="true">{o.preview}</span> : null}
          <span className="ui-pills__label">{o.label}</span>
        </label>
      ))}
    </div>
  );
}
