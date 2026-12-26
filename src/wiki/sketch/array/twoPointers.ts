// Two pointers: one picture per sum looked at.
import { T } from "../helpers.ts";
import type { SketchFrame, SketchTone } from "../model.ts";
import type { ArrayAlgorithm, Cell } from "./board.ts";

export const twoPointers: ArrayAlgorithm = {
  needsTarget: true,
  needsAscending: true,
  run({ lang, values, target, draw, header }) {
    const n = values.length;
    const frames: SketchFrame[] = [];
    let l = 0;
    let r = n - 1;
    const goal = header(T(lang, `두 수의 합 = ${target}`, `pair summing to ${target}`), `goal${target}${lang}`);
    const moves: string[] = [];
    const ptrs = () => [{ id: "L", i: l, label: "L", tone: "blue" as SketchTone }, { id: "R", i: r, label: "R", tone: "red" as SketchTone }];
    const outside = () => Object.fromEntries(values.map((_, i) => [i, i < l || i > r ? { tone: "done" as const } : {}])) as Record<number, Cell>;
    frames.push({
      els: draw(values, outside(), ptrs(), [], [goal]),
      title: T(lang, "출발", "start"),
      note: T(lang, `L은 맨 왼쪽(가장 작은 값), R은 맨 오른쪽(가장 큰 값)에서 시작해요. 합이 ==${target}==인 두 칸을 찾아요.`, `L starts at the far left (smallest), R at the far right (largest). Find two cells adding up to ==${target}==.`),
      state: `L=${l} R=${r}`,
    });
    let found = false;
    while (l < r) {
      const sum = values[l] + values[r];
      const cells = outside();
      cells[l] = { tone: "yellow" };
      cells[r] = { tone: "yellow" };
      let note = T(lang, `${values[l]} + ${values[r]} = **${sum}**. `, `${values[l]} + ${values[r]} = **${sum}**. `);
      const was = { l, r };
      if (sum === target) {
        note += T(lang, `찾았어요! ==${l}번과 ${r}번== 칸이에요.`, `Found it: ==cells ${l} and ${r}==.`);
        found = true;
        moves.push("=");
      } else if (sum < target) {
        note += T(lang, `${target}보다 작아요. 합을 키우려면 ==L을 오른쪽으로== 한 칸.`, `Less than ${target}. To make it bigger, move ==L right==.`);
        l++;
        moves.push("L");
      } else {
        note += T(lang, `${target}보다 커요. 합을 줄이려면 ==R을 왼쪽으로== 한 칸.`, `More than ${target}. To make it smaller, move ==R left==.`);
        r--;
        moves.push("R");
      }
      const shown = found ? [{ id: "L", i: was.l, label: "L", tone: "blue" as SketchTone }, { id: "R", i: was.r, label: "R", tone: "red" as SketchTone }] : ptrs();
      if (!found && l >= r) note += " " + T(lang, "두 포인터가 만났어요. 그런 짝은 없어요.", "The pointers met. No such pair.");
      frames.push({ els: draw(values, cells, shown, [was.l, was.r], [goal]), title: `${T(lang, "합", "sum")} ${sum}`, note, state: `L=${l} R=${r}` });
      if (found) break;
    }
    const choice = { L: T(lang, "L이 오른쪽으로", "L moves right"), R: T(lang, "R이 왼쪽으로", "R moves left"), "=": T(lang, "찾음", "found") };
    for (let i = 0; i < frames.length - 1; i++) {
      frames[i].guess = { ask: T(lang, "이번 합을 보고 나면 어떻게 될까요?", "After this sum, what happens?"), choices: [choice.L, choice.R, choice["="]], answer: [choice[moves[i] as "L" | "R" | "="]], multi: false };
    }
    return frames;
  },
};
