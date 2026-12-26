// Depth-first search: one picture per dot entered or left.
import { T } from "../helpers.ts";
import type { SketchFrame } from "../model.ts";
import type { GraphAlgorithm, GraphState } from "./board.ts";

export const dfs: GraphAlgorithm = {
  weighted: false,
  run({ lang, ids, start, neighbours, draw }) {
    const frames: SketchFrame[] = [];
    const order: Record<string, number> = {};
    const path: string[] = [];
    const tree: Array<[string, string]> = [];
    const done: string[] = [];
    const visitOrder: string[] = [];
    const events: Array<{ type: "enter" | "leave"; node: string; from?: string }> = [];
    const visit = (v: string, from?: string) => {
      events.push({ type: "enter", node: v, from });
      order[v] = Object.keys(order).length + 1;
      for (const { to } of neighbours.get(v)!) if (!(to in order)) visit(to, v);
      events.push({ type: "leave", node: v });
    };
    visit(start);
    const seenOrder: Record<string, number> = {};
    const fillNow = () => Object.fromEntries([...visitOrder.map((k) => [k, done.includes(k) ? "done" : "queued"])]) as GraphState["fill"];
    const strip = () => path.map((id) => ({ id, text: id }));
    const state = () => `${T(lang, "지금 경로", "path")}: [${path.join(" → ")}]   ${T(lang, "방문 순서", "visit order")}: ${visitOrder.join(", ")}`;
    events.forEach((ev, k) => {
      let note: string;
      let news: string[] = [];
      if (ev.type === "enter") {
        seenOrder[ev.node] = Object.keys(seenOrder).length + 1;
        visitOrder.push(ev.node);
        path.push(ev.node);
        if (ev.from) tree.push([ev.from, ev.node]);
        news = [ev.node];
        note = k === 0
          ? T(lang, `출발점(**${ev.node}**)에 들어가요. ==1번째== 방문이에요.`, `Enter the start, **${ev.node}**. That's visit ==1==.`)
          : T(lang, `**${ev.from}**의 이웃 중 아직 안 간 칸(==${ev.node}==)으로 바로 들어가요. ${seenOrder[ev.node]}번째 방문이에요.`, `From **${ev.from}**, dive straight into unvisited ==${ev.node}==. Visit ${seenOrder[ev.node]}.`);
      } else {
        path.pop();
        done.push(ev.node);
        const back = path[path.length - 1];
        note = back
          ? T(lang, `**${ev.node}**에서 더 갈 곳이 없어요. 앞 칸(==${back}==)으로 되돌아가요.`, `Nothing left to visit from **${ev.node}**. Back up to ==${back}==.`)
          : T(lang, `**${ev.node}**에서도 더 갈 곳이 없어요. 경로가 비었어요. 끝!`, `Done with **${ev.node}**. The path is empty. Done!`);
      }
      const label = Object.fromEntries(Object.entries(seenOrder).map(([n, o]) => [n, String(o)]));
      frames.push({
        els: draw({ cur: ev.node, label, fill: fillNow(), tree: [...tree], strip: strip(), out: ev.type === "leave" ? ev.node : undefined, news }, T(lang, "경로(스택)", "Path (stack)"), "stack"),
        title: ev.type === "enter" ? T(lang, `${ev.node} 들어감`, `enter ${ev.node}`) : T(lang, `${ev.node}에서 돌아옴`, `leave ${ev.node}`),
        note,
        state: state(),
      });
    });
    for (let i = 0; i < frames.length - 1; i++) {
      const ev = events[i + 1];
      const visited = new Set(visitOrder.slice(0, events.slice(0, i + 1).filter((e) => e.type === "enter").length));
      const back = T(lang, "되돌아가기", "back up");
      frames[i].guess = {
        ask: T(lang, "다음엔 어디로 갈까요?", "Where next?"),
        choices: [...ids.filter((id) => !visited.has(id)), back],
        answer: [ev.type === "enter" ? ev.node : back],
        multi: false,
      };
    }
    return frames;
  },
};
