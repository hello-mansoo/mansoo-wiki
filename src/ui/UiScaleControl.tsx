import { useRef, useState, useSyncExternalStore } from "react";
import { useWikiWords } from "@/wiki/wikiWords";
import { Popover } from "./Popover";
import { Stepper } from "./Settings";
import { getUiScaleState, setUiScale, stepUiScale, subscribeUiScale } from "./uiScale";

const first = getUiScaleState();
export function useUiScale() {
  return useSyncExternalStore(subscribeUiScale, getUiScaleState, () => first);
}

/** Top bar "가" button: A− / A+ for every screen, remembered on this device only. */
export function UiScaleControl() {
  const words = useWikiWords();
  const { sheet } = words;
  const anchor = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const { scale, steps } = useUiScale();
  const index = steps.indexOf(scale);
  const percent = `${Math.round(scale * 100)}%`;
  return (
    <>
      <button
        ref={anchor}
        type="button"
        className="ui-scale-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={words.scale.size(percent)}
        title={words.scale.size(percent)}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">가</span>
      </button>
      <Popover open={open} onClose={() => setOpen(false)} anchorRef={anchor} title={sheet.textSize} closeLabel={words.scale.close} className="ui-scale-popover">
        <div className="ui-scale-panel">
          <div className="ui-scale-panel__row">
            <Stepper
              label={sheet.textSize}
              value={percent}
              decreaseLabel={sheet.smaller}
              increaseLabel={sheet.larger}
              onDecrease={() => stepUiScale(-1)}
              onIncrease={() => stepUiScale(1)}
              canDecrease={index > 0}
              canIncrease={index < steps.length - 1}
            />
          </div>
          <div className="ui-scale-panel__steps" aria-hidden="true">
            {steps.map((step) => (
              <span key={step} className={step === scale ? "active" : undefined}>
                {Math.round(step * 100)}
              </span>
            ))}
          </div>
          <div className="ui-scale-panel__foot">
            <span>{words.scale.device}</span>
            <button type="button" className="ui-scale-panel__reset" onClick={() => setUiScale(1)} disabled={scale === 1}>
              {words.scale.reset}
            </button>
          </div>
        </div>
      </Popover>
    </>
  );
}
