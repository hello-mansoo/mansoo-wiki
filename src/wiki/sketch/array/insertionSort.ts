// Insertion sort: one picture per value dropped into the sorted part.
import { T } from "../helpers.ts";
import type { SketchFrame } from "../model.ts";
import type { ArrayAlgorithm, Cell } from "./board.ts";

export const insertionSort: ArrayAlgorithm = {
  needsTarget: false,
  needsAscending: false,
  run({ lang, values, draw }) {
    const n = values.length;
    const frames: SketchFrame[] = [];
    const arr = [...values];
    const sortedTo = (k: number) => Object.fromEntries(arr.map((_, i) => [i, i <= k ? { tone: "blue" as const } : {}])) as Record<number, Cell>;
    frames.push({
      els: draw(arr, sortedTo(0), [], []),
      title: T(lang, "출발", "start"),
      note: T(lang, "맨 앞 한 칸은 혼자라서 이미 **정렬된 부분**이에요. 파란 테두리가 정렬된 부분이에요.", "The first cell alone is already a **sorted part**. Blue outlines mark the sorted part."),
      state: `[${arr.join(", ")}]`,
    });
    const lands: number[] = [];
    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      const moved: number[] = [];
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        moved.push(arr[j]);
        j--;
      }
      arr[j + 1] = key;
      lands.push(j + 1);
      const cells = sortedTo(i);
      cells[j + 1] = { tone: "yellow", strong: true };
      const note = moved.length
        ? T(lang, `값(**${key}**)을 꺼내요. 왼쪽에서 이보다 큰 값(${moved.join(", ")})을 한 칸씩 오른쪽으로 밀고, ==${j + 1}번 칸==에 넣어요.`, `Pick up **${key}**. Shift the bigger ${moved.join(", ")} one cell right and drop it in ==cell ${j + 1}==.`)
        : T(lang, `값(**${key}**)은 왼쪽 칸들보다 작지 않아서 ==그 자리 그대로== 둬요.`, `**${key}** is not smaller than anything on its left, so it ==stays put==.`);
      frames.push({ els: draw(arr, cells, [{ id: `k${i}`, i: j + 1, label: "key", tone: "red" }], [j + 1]), title: T(lang, `${key} 넣기`, `insert ${key}`), note: i === n - 1 ? `${note} ${T(lang, "다 정렬됐어요!", "All sorted!")}` : note, state: `[${arr.join(", ")}]` });
    }
    for (let i = 0; i < frames.length - 1; i++) {
      frames[i].guess = {
        ask: T(lang, `다음 값은 몇 번 칸에 들어갈까요?`, "Which cell does the next value land in?"),
        choices: Array.from({ length: i + 2 }, (_, k) => String(k)),
        answer: [String(lands[i])],
        multi: false,
      };
    }
    return frames;
  },
};
