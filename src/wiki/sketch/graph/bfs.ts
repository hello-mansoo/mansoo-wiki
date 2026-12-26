// Breadth-first search: one picture per dot taken from the front of the line.
import { marks, T } from "../helpers.ts";
import type { SketchFrame } from "../model.ts";
import type { GraphAlgorithm, GraphState } from "./board.ts";

export const bfs: GraphAlgorithm = {
  weighted: false,
  run({ lang, ids, start, neighbours, draw }) {
    const frames: SketchFrame[] = [];
    const dist: Record<string, number> = { [start]: 0 };
    const queue = [start];
    const tree: Array<[string, string]> = [];
    const done: string[] = [];
    const fillOf = () => Object.fromEntries(Object.keys(dist).map((k) => [k, done.includes(k) ? "done" : "queued"])) as GraphState["fill"];
    const labels = () => Object.fromEntries(Object.entries(dist).map(([k, v]) => [k, String(v)]));
    const strip = () => queue.map((id) => ({ id, text: id }));
    const state = () => `${T(lang, "줄", "queue")}: [${queue.join(", ")}]   ${T(lang, "거리표", "dist")}: {${Object.entries(dist).map(([k, v]) => `${k}: ${v}`).join(", ")}}`;
    const knownAt: string[][] = [[start]];
    const first: GraphState = { cur: null, label: labels(), fill: fillOf(), tree: [], strip: strip(), news: [start] };
    frames.push({
      els: draw(first, T(lang, "줄(큐)", "Queue"), "queue"),
      title: T(lang, "출발", "start"),
      note: T(lang, `출발점(**${start}**)을 줄에 세우고, 거리표에 ==${start}: 0걸음==을 적어요.`, `Put the start, **${start}**, in line and write ==${start}: 0 steps== in the table.`),
      state: state(),
    });
    while (queue.length) {
      const cur = queue.shift()!;
      const news: string[] = [];
      const seen: string[] = [];
      for (const { to } of neighbours.get(cur)!) {
        if (to in dist) seen.push(to);
        else {
          dist[to] = dist[cur] + 1;
          tree.push([cur, to]);
          queue.push(to);
          news.push(to);
        }
      }
      done.push(cur);
      const d = dist[cur] + 1;
      let note = T(lang, `줄 맨 앞 칸(**${cur}**)을 꺼내요.`, `Take **${cur}** from the front of the line.`);
      if (news.length) note += " " + T(lang, `처음 보는 이웃(${marks(news)})에 ==${d}걸음==을 적고 줄 맨 뒤에 세워요.`, `New neighbors ${marks(news)} get ==${d} step${d > 1 ? "s" : ""}== and join the back.`);
      if (seen.length) note += " " + T(lang, `이미 거리표에 있는 이웃(${seen.join(", ")})은 건너뛰어요.`, `${seen.join(", ")} ${seen.length > 1 ? "are" : "is"} already in the table, so skip.`);
      if (!news.length && !seen.length) note += " " + T(lang, "이웃이 없어요.", "No neighbors.");
      if (!queue.length) note += " " + T(lang, "줄이 비었어요. 끝!", "The line is empty. Done!");
      knownAt.push(Object.keys(dist));
      frames.push({
        els: draw({ cur, label: labels(), fill: fillOf(), tree: [...tree], strip: strip(), out: cur, news }, T(lang, "줄(큐)", "Queue"), "queue"),
        title: T(lang, `${cur} 꺼냄`, `take ${cur}`),
        note,
        state: state(),
      });
    }
    // Guess before each step: which nodes get a distance next.
    for (let i = 0; i < frames.length - 1; i++) {
      const known = new Set(knownAt[i]);
      const after = new Set(knownAt[i + 1]);
      const answer = ids.filter((id) => after.has(id) && !known.has(id));
      frames[i].guess = {
        ask: T(lang, "다음 그림에서 새로 거리가 적힐 칸은? 여러 개 골라도 돼요.", "Which dots get a distance in the next picture? Pick any."),
        choices: [...ids.filter((id) => !known.has(id)), T(lang, "없음", "none")],
        answer: answer.length ? answer : [T(lang, "없음", "none")],
        multi: true,
      };
    }
    return frames;
  },
};
