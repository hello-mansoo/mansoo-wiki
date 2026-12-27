/**
 * The text sizes a reader can choose, and where each fits: on a computer only those in `zoom`, on a phone or tablet only
 * those that leave the page `narrowest` pixels wide. Used before the first paint (bootScript.ts) and after (src/ui/uiScale.ts).
 */
export const TEXT_SIZES = { steps: [0.85, 0.9, 1, 1.1, 1.2, 1.3], zoom: [0.9, 1.2], narrowest: 320 } as const;
