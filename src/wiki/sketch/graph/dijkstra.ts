// Dijkstra: settle the closest candidate, then try to shorten each neighbour through it. One picture per settled dot.
import { marks, T } from "../helpers.ts";
import type { SketchFrame } from "../model.ts";
import type { GraphAlgorithm, GraphState } from "./board.ts";

export const dijkstra: GraphAlgorithm = {
  weighted: true,
  run({ lang, ids, start, neighbours, draw }) {
    const frames: SketchFrame[] = [];
    const INF = Number.POSITIVE_INFINITY;
    const best: Record<string, number> = Object.fromEntries(ids.map((id) => [id, INF]));
    const parent: Record<string, string> = {};
    const fixed: string[] = [];
    best[start] = 0;
    const candidates = () => ids.filter((id) => !fixed.includes(id) && best[id] < INF).sort((a, b) => best[a] - best[b] || ids.indexOf(a) - ids.indexOf(b));
    const label = () => Object.fromEntries(ids.filter((id) => best[id] < INF).map((id) => [id, String(best[id])]));
    const fill = () => Object.fromEntries(ids.filter((id) => best[id] < INF).map((id) => [id, fixed.includes(id) ? "done" : "queued"])) as GraphState["fill"];
    const tree = () => Object.entries(parent).map(([c, p]) => [p, c] as [string, string]);
    const strip = () => candidates().map((id) => ({ id, text: `${id}:${best[id]}` }));
    const state = () => `${T(lang, "확정", "settled")}: [${fixed.join(", ")}]   ${T(lang, "후보", "candidates")}: {${candidates().map((id) => `${id}: ${best[id]}`).join(", ")}}`;
    frames.push({
      els: draw({ cur: null, label: label(), fill: fill(), tree: [], strip: strip(), news: [start] }, T(lang, "후보", "Candidates"), "list"),
      title: T(lang, "출발", "start"),
      note: T(lang, `출발점(**${start}**)까지의 비용은 ==0==이에요. 나머지는 아직 몰라요(∞, 무한대).`, `The cost to the start, **${start}**, is ==0==. Everything else is unknown (∞).`),
      state: state(),
    });
    for (;;) {
      const next = candidates()[0];
      if (next == null) break;
      fixed.push(next);
      const changed: string[] = [];
      for (const { to, w } of neighbours.get(next)!) {
        if (fixed.includes(to)) continue;
        if (best[next] + w < best[to]) {
          best[to] = best[next] + w;
          parent[to] = next;
          changed.push(to);
        }
      }
      let note = T(lang, `후보 중 가장 가까운 점(**${next}**, 비용 ${best[next]})을 확정해요.`, `Settle **${next}** (${best[next]}), the closest candidate.`);
      if (changed.length) note += " " + T(lang, `이 점을 거치면 더 싸지는 점(${marks(changed)})의 비용을 고쳐 적어요.`, `Going through ${next} is cheaper for ${marks(changed)}, so update them.`);
      else note += " " + T(lang, "더 싸지는 이웃이 없어요.", "No neighbor gets cheaper.");
      if (!candidates().length) note += " " + T(lang, "후보가 비었어요. 끝!", "No candidates left. Done!");
      frames.push({
        els: draw({ cur: next, label: label(), fill: fill(), tree: tree(), strip: strip(), out: next, news: changed }, T(lang, "후보", "Candidates"), "list"),
        title: T(lang, `${next} 확정`, `settle ${next}`),
        note,
        state: state(),
      });
    }
    for (let i = 0; i < frames.length - 1; i++) {
      const settledNext = fixed[i];
      frames[i].guess = {
        ask: T(lang, "다음에 확정될 점은?", "Which dot gets settled next?"),
        choices: ids.filter((id) => !fixed.slice(0, i).includes(id)),
        answer: [settledNext],
        multi: false,
      };
    }
    return frames;
  },
};
