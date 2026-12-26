import { wikiSketchSource } from "../wikiDomain";
import { WikiSketch, WikiSketchPrint } from "../WikiFigure";
import { useBlockPage, type BlockProps } from "./block";

/** One hand-drawn step picture: stepped by hand on screen, every step side by side on paper. */
export function Sketch({ node }: BlockProps) {
  const { lang, figure, textScale, figures, print } = useBlockPage();
  const Picture = print ? WikiSketchPrint : WikiSketch;
  return <Picture source={wikiSketchSource(node)} figureNo={figures.get(node) ?? 1} lang={lang} figure={figure} textScale={textScale} />;
}
