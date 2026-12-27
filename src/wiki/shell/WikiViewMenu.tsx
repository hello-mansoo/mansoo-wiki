import { CloudDownload } from "lucide-react";
import { READING_FONTS } from "@/lib/readingFonts";
import { useUiScale } from "@/ui/UiScaleControl";
import { Drawer } from "@/ui/Drawer";
import { SegmentedControl } from "@/ui/SegmentedControl";
import { ChoicePills, SettingsGroup, SettingsLink, SettingsRow, SettingsSection, Stepper, type PillOption } from "@/ui/Settings";
import { stepUiScale } from "@/ui/uiScale";
import { setWikiView, type WikiFigure, type WikiFont, type WikiLang, type WikiView } from "../reader/wikiView";
import { useWikiWords } from "../reader/wikiWords";

const FONT_VALUES = Object.keys(READING_FONTS) as WikiFont[];
const FIGURE_VALUES: WikiFigure[] = ["lecture", "hand"];

function FigureGlyph({ hand }: { hand: boolean }) {
  return (
    <svg className={`wiki-settings__figure${hand ? " wiki-settings__figure--hand" : ""}`} viewBox="0 0 44 16">
      <circle cx="7" cy="8" r="5" />
      <line x1="12" y1="8" x2="30" y2="8" />
      <rect x="30" y="3" width="10" height="10" rx="2" />
    </svg>
  );
}

/** One place for how the whole wiki reads: language, text size, font, figures and the offline copy. */
export function WikiSettingsSheet({ view, open, onClose, onOffline, offlineNews }: { view: WikiView; open: boolean; onClose: () => void; onOffline: () => void; offlineNews: boolean }) {
  const S = useWikiWords().sheet;
  const { scale, steps } = useUiScale();
  const index = steps.indexOf(scale);
  const fonts: Array<PillOption<WikiFont>> = FONT_VALUES.map((value) => ({
    value,
    label: S.fonts[value][0],
    hint: S.fonts[value][1],
    preview: (
      <span className="wiki-settings__glyph" data-wiki-font={value}>
        가
      </span>
    ),
  }));
  const figures: Array<PillOption<WikiFigure>> = FIGURE_VALUES.map((value) => ({ value, label: S.figures[value][0], hint: S.figures[value][1], preview: <FigureGlyph hand={value === "hand"} /> }));
  return (
    <Drawer open={open} title={S.title} onClose={onClose} closeLabel={S.close} variant="sheet" className="wiki-sheet">
      <div className="ui-settings">
        <SettingsSection id="wiki-settings-lang" title={S.language} caption={S.languageHint}>
          <SegmentedControl<"auto" | WikiLang>
            ariaLabel={S.language}
            fullWidth
            size="large"
            options={[
              { value: "auto", label: S.auto },
              { value: "ko", label: S.korean },
              { value: "en", label: "English" },
            ]}
            value={view.lang ?? "auto"}
            onChange={(v) => setWikiView({ lang: v === "auto" ? null : v })}
          />
        </SettingsSection>

        <SettingsSection id="wiki-settings-read" title={S.reading}>
          <SettingsGroup>
            <SettingsRow label={S.textSize}>
              <Stepper
                label={S.textSize}
                value={`${Math.round(scale * 100)}%`}
                decreaseLabel={S.smaller}
                increaseLabel={S.larger}
                onDecrease={() => stepUiScale(-1)}
                onIncrease={() => stepUiScale(1)}
                canDecrease={index > 0}
                canIncrease={index < steps.length - 1}
              />
            </SettingsRow>
            <SettingsRow label={S.font} stack>
              <ChoicePills name="wiki-font" label={S.font} options={fonts} value={view.font} onPick={(font) => setWikiView({ font })} />
            </SettingsRow>
            <SettingsRow label={S.figure} stack>
              <ChoicePills name="wiki-figure" label={S.figure} options={figures} value={view.figure} onPick={(figure) => setWikiView({ figure })} />
            </SettingsRow>
          </SettingsGroup>
        </SettingsSection>

        <SettingsSection id="wiki-settings-device" title={S.device} caption={S.deviceOnly}>
          <SettingsGroup>
            <SettingsLink icon={<CloudDownload size={18} />} label={S.offline} hint={offlineNews ? S.offlineNews : S.offlineHint} dot={offlineNews} dotLabel={S.newContent} onClick={onOffline} />
          </SettingsGroup>
        </SettingsSection>
      </div>
    </Drawer>
  );
}
