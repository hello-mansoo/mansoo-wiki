// Binary search: one picture per middle cell looked at.
import { T } from "../helpers.ts";
import type { SketchFrame, SketchTone } from "../model.ts";
import type { ArrayAlgorithm, Cell } from "./board.ts";

export const binarySearch: ArrayAlgorithm = {
  needsTarget: true,
  needsAscending: true,
  run({ lang, values, target, draw, header }) {
    const n = values.length;
    const frames: SketchFrame[] = [];
    let lo = 0;
    let hi = n - 1;
    const goal = header(T(lang, `찾는 값: ${target}`, `looking for ${target}`), `goal${target}${lang}`);
    const out = (a: number, b: number) => Object.fromEntries(values.map((_, i) => [i, i < a || i > b ? { tone: "done" } : {}])) as Record<number, Cell>;
    frames.push({
      els: draw(values, out(lo, hi), [{ id: "lo", i: lo, label: "lo", tone: "blue", below: true }, { id: "hi", i: hi, label: "hi", tone: "blue", below: true }], [], [goal]),
      title: T(lang, "출발", "start"),
      note: T(lang, `정렬된 칸에서 찾는 값(==${target}==)을 찾아요. 처음엔 **0번~${hi}번** 전체가 후보예요.`, `Find ==${target}== in sorted cells. At first every cell, **0 to ${hi}**, is a candidate.`),
      state: `lo=${lo} hi=${hi}`,
    });
    const mids: number[] = [];
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      mids.push(mid);
      const v = values[mid];
      let note = T(lang, `가운데 **${mid}번** 칸(${v})을 봐요. `, `Look at the middle, cell **${mid}** (${v}). `);
      const ptrs = () => [{ id: "lo", i: Math.min(lo, n - 1), label: "lo", tone: "blue" as SketchTone, below: true }, { id: "hi", i: Math.max(hi, 0), label: "hi", tone: "blue" as SketchTone, below: true }, { id: `mid${mid}`, i: mid, label: "mid", tone: "red" as SketchTone }];
      if (v === target) {
        const cells = out(lo, hi);
        cells[mid] = { tone: "yellow", strong: true };
        note += T(lang, `찾았어요! ==${mid}번 칸==이에요.`, `Found it: ==cell ${mid}==.`);
        frames.push({ els: draw(values, cells, ptrs(), [mid], [goal]), title: `mid = ${mid}`, note, state: `lo=${lo} mid=${mid} hi=${hi}` });
        lo = hi + 1;
        break;
      }
      if (v < target) {
        note += T(lang, `${v} < ${target}이라 왼쪽 절반은 볼 필요가 없어요. ==lo를 ${mid + 1}로== 옮겨요.`, `${v} < ${target}, so the left half can go. Move ==lo to ${mid + 1}==.`);
        lo = mid + 1;
      } else {
        note += T(lang, `${v} > ${target}이라 오른쪽 절반은 볼 필요가 없어요. ==hi를 ${mid - 1}로== 옮겨요.`, `${v} > ${target}, so the right half can go. Move ==hi to ${mid - 1}==.`);
        hi = mid - 1;
      }
      if (lo > hi) note += " " + T(lang, "후보가 하나도 안 남았어요. 없어요!", "No candidates left. Not there!");
      // Drawn after the move: the half that went is grayed, lo/hi already sit where the note says.
      const cells = out(lo, hi);
      cells[mid] = { tone: "yellow", strong: true };
      frames.push({ els: draw(values, cells, ptrs(), [mid], [goal]), title: `mid = ${mid}`, note, state: `lo=${lo} hi=${hi}` });
    }
    for (let i = 0; i < frames.length - 1; i++) {
      const range = /lo=(-?\d+).*hi=(-?\d+)/.exec(frames[i].state!)!;
      const [a, b] = [Number(range[1]), Number(range[2])];
      frames[i].guess = {
        ask: T(lang, "다음에 볼 가운데 칸은 몇 번일까요?", "Which cell is the next middle?"),
        choices: values.map((_, k) => String(k)).filter((k) => Number(k) >= a && Number(k) <= b),
        answer: [String(mids[i])],
        multi: false,
      };
    }
    return frames;
  },
};
