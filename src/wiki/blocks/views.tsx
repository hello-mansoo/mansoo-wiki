// What each `:::` block looks like. Its other half, where the block may sit and what it may hold, is in model/blockRules.ts.
import type { BlockProps, BlockView } from "./block";
import { callout } from "./callout";
import { Check } from "./Check";
import { Compare } from "./Compare";
import { Fold } from "./Fold";
import { Predict } from "./Predict";
import type { WikiBlockName } from "../model/blockRules";
import { Sketch } from "./Sketch";
import { Steps } from "./Steps";

/** Drawn by the block around it, which reads its children itself. On its own it is just what is written inside. */
const Inside = ({ node, render }: BlockProps) => render(node.children);

/** One view per name in BLOCK_RULES: a missing or an extra one does not compile. */
export const BLOCK_VIEWS: Record<WikiBlockName, BlockView> = {
  steps: Steps,
  step: Inside,
  predict: Predict,
  check: Check,
  compare: Compare,
  col: Inside,
  why: callout({ ko: "이유", en: "Why" }),
  edge: callout({ ko: "경계", en: "Careful" }),
  assume: callout({ ko: "가정", en: "Assumption" }),
  sketch: Sketch,
  fold: Fold,
};
