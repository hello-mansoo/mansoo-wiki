import { createContext, useContext, type ComponentType, type ReactNode } from "react";
import type { WikiNode } from "../wikiDomain";
import type { WikiFigure, WikiLang } from "../wikiView";

export type BlockNode = Extract<WikiNode, { kind: "block" }>;

/**
 * What a block's view gets: its place in the page, and `render` for whatever is written inside it. A view never imports
 * the page renderer or another block, so each one can be read, changed and tested alone.
 */
export type BlockProps = { node: BlockNode; render: (nodes: WikiNode[]) => ReactNode };
export type BlockView = ComponentType<BlockProps>;

/**
 * The page's language and figure look, plus which number each picture gets ("그림 N"). `print` lays the page out for a
 * PDF: every fold, step and answer open, every figure step side by side, no controls.
 */
export type BlockPage = { lang: WikiLang; figure: WikiFigure; textScale: number; figures: Map<WikiNode, number>; print: boolean };
export const BlockPageContext = createContext<BlockPage>({ lang: "ko", figure: "lecture", textScale: 1, figures: new Map(), print: false });
export const useBlockPage = () => useContext(BlockPageContext);
