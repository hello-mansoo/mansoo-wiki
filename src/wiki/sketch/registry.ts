import { array, type ArraySpec } from "./array/index.ts";
import { frames, type FramesSpec } from "./frames.ts";
import { graph, type GraphSpec } from "./graph/index.ts";
import type { SketchKind } from "./model.ts";

/** Every kind may carry a caption, shown under the picture as "그림 N. caption", as in a textbook. */
export type SketchSpec = (GraphSpec | ArraySpec | FramesSpec) & { caption?: string };

/** Every kind of picture. A kind in SketchSpec but not here (or the other way round) does not compile. */
export const SKETCH_KINDS: { [K in SketchSpec["kind"]]: SketchKind<Extract<SketchSpec, { kind: K }>> } = { graph, array, frames };
