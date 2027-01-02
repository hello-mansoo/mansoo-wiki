# Design

Calm, bright and quiet, so the explanation is the loudest thing on the page. White surfaces on a pale blue-grey ground, one blue, and an alpaca who reads along.

## Principles

1. **The reader sets the pace.** Figures move only when the reader moves them. Nothing plays by itself.
2. **Show what changed.** Each step highlights the difference from the one before.
3. **One accent.** Blue means "you can act here" or "you are here". It is not decoration.
4. **Tools stay out of the way.** Settings open in a sheet, page tools float at the edge, the text keeps the middle.
5. **Same on every screen.** Phone, foldable, tablet and desktop get the same features, arranged differently.

## How a page teaches

Every page follows one order, so a reader always knows where they are.

| | Section | The question it answers |
|---|---|---|
| 1 | Why bother? | What goes wrong without this? |
| 2 | Names first | What is it officially called, in one line? |
| 3 | Where we start | What is stored before anything happens? |
| 4 | Step by step | What does each event change? |
| 5 | Why it works | Why does the rule have this shape? |
| 6 | Where it breaks | Which input or assumption defeats it? |
| 7 | Compared with | How is it like something already known? |
| 8 | Check yourself | Can I explain or rebuild it without looking? |

A page may fold 3 into 4 or skip 7 when it adds nothing.

The official term comes before any analogy, and an example's result is something that was actually run.

## Colour

Tokens live in `src/styles/tokens.css`. Use the token, not the hex value. The site is light only.

| Role | Token | Value |
|---|---|---|
| Ground | `--ui-bg` | `#f6f8fb` |
| Surface | `--ui-surface` | `#ffffff` |
| Quiet surface | `--ui-surface-soft` | `#f1f5f9` |
| Text | `--ui-text` | `#111827` |
| Secondary text | `--ui-muted` | `#5f6b7a` |
| Border | `--ui-border` | `#dbe3ee` |
| Accent | `--ui-accent` | `#3182f6` |
| Accent ground | `--ui-accent-soft` | `#e9f0ff` |
| Good · careful · wrong | `--ui-success` · `--ui-warning` · `--ui-danger` | `#12805c` · `#a15c00` · `#be123c` |

**A link in the text** keeps the colour of the words around it. A thin line under it and a small sign before it say that it is a link and where it leads: a page here, GitHub, a video, another site. Body text and the list of sources both draw it with `src/wiki/parts/TextLink.tsx`. The résumé on the blog has the same look.

## Type

- Three weights: 400 for text, 600 for emphasis, 700 for titles.
- Readers choose the article font: the system sans-serif (default), Nanum Myeongjo or Nanum Pen Script. A font is downloaded only when chosen.
- Text size is a setting (A− / A+) and scales the whole layout. Check a new screen at the smallest and the largest size.

| Token | Size | Use |
|---|---|---|
| `--ui-font-display` | 22 | Section headings |
| `--ui-font-title` | 17 | Card and sheet titles |
| `--ui-font-lede` | 14.5 | Lead text, figure notes |
| `--ui-font-body` | 13.5 | Interface text |
| `--ui-font-caption` | 12 | Labels |

## Space and shape

- Spacing steps: 4, 8, 12, 16.
- Corners: 8 for controls, 12 for cards, 14 for sections, 18 for sheets.
- Touch targets are 44 px, even where the drawing is smaller.

## Layout

The wiki reacts to **its own width** (CSS container queries), not the window's.

| Width | Layout |
|---|---|
| under 600 | One column. Tools in a floating bar at the bottom |
| 600 and up | Topic cards and comparisons side by side. The tools at the top carry their names |
| 1024 and up | The contents stay open on the left |
| 1360 and up | A third column on the right for the page's own outline |

## Parts

Reuse these before making a new one. They hold no text of their own; the caller passes it in the reader's language.

| Part | Use it for |
|---|---|
| `Drawer` (sheet) | Settings and short tasks that should not leave the page |
| `SettingsSection`, `SettingsGroup`, rows | Anything a reader can change |
| `SegmentedControl` | Two to four choices, all visible |
| `FloatingToolbar` | Tools that belong to the current screen. Give each a short `text`: a bare icon is only for a phone, where there is no room for a name |
| The way back (`src/ui/goBack.ts`) | A round piece of glass in the alpaca's place on every page but the home. Back to where the reader was on this site, over the headings they looked up; for whoever came straight to a page, to its topic |
| `Dialog` | Something large over the page: search, the list of downloaded pages |
| `Popover` | A small answer next to what was pressed: text size, downloads, languages. On a phone it is a sheet. A choice or an action on a line of its own is a `ui-popover__row` |

## Figures

A figure is data, a list of states, drawn in one of two styles the reader picks: **lecture** (clean lines) or **hand** (a whiteboard sketch).

| Colour | Meaning |
|---|---|
| Yellow | Waiting its turn |
| Red | Happening now |
| Blue | Settled: the path or value we keep |
| Pale grey | Finished |

Every figure can be stepped by hand, shows all its steps at once underneath, and describes each step in words.

## The alpaca

- Drawn once, in `src/alpaca/draw.ts`. The logo, cover, 404 page, favicon and share image all come from that file; run `npm run images` after changing it.
- Cream wool, a brown outline, a blue scarf. The scarf is what makes it recognisable when it is small.
- It appears where a reader arrives, waits or gets lost, and brings the news of a new version. It does not sit inside an explanation.

## The installed app

The icon, the name and the first picture are taken by the phone on the day the wiki is put on the home screen. No page can change them, and no button could. Everything else is new after a reload.

| Put on | A new icon | What the wiki does |
|---|---|---|
| Android | The phone looks about once a day and changes it while charging on Wi-Fi | Says once that it will |
| iPhone, iPad | Only when the app is removed and added again, which also deletes the reader's notes and downloads | Says so once, and that the old one works just as well |
| A computer | The browser asks or changes it itself | Nothing |

The app opens at `/?app=1`; the page keeps that number and takes it out of the address. When you change the icon, the name or the colour, raise `LOOK` in `src/lib/appLook.ts`: a test stops you if you forget. Apps with a smaller number are told in the place of the news of a new version (`src/wiki/reader/appLook.ts`).

## Before you finish a screen

- [ ] Korean and English both fit, including the longest label
- [ ] Phone (about 360 and 412), unfolded foldable, tablet and desktop; no sideways scroll
- [ ] Works by keyboard, and the focus ring is visible
- [ ] Loading, empty and error states exist
- [ ] Respects reduced motion and reduced transparency
- [ ] No new colour, size or shadow outside the tokens
