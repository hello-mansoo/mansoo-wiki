---
{
  "title": "The veil of ignorance and justice",
  "summary": "Which rules would you choose if you didn't know which seat in society would be yours? This is how John Rawls looks for justice."
}
---
## Why bother?

Two people share a cake. One cuts, and the other picks first. The one who cuts will take great care to make the pieces equal. Kindness isn't needed. They simply **don't know which piece will be theirs**.

It is hard to do this with the rules of a society. When people talk about how much tax to collect, those who earn a lot and those who earn little say different things, because everyone knows their own seat.

In A Theory of Justice (1971), John Rawls stretched the cake trick to a whole society. **Which rules would you choose if you didn't know which seat you would get?**

## Names first

- **Original position**: an imagined meeting where people choose the rules of the society they will live in. It never took place. It is a thought experiment.
- **Veil of ignorance**: the cloth that hides facts about yourself at that meeting. It hides whether you are rich or poor, your sex and race, your talents, and even what you hold dear. General knowledge about people and societies stays.
- **Maximin**: look at the **worst case** of each option and choose the option whose worst case is best.
- **Difference principle**: inequality is acceptable only if it also benefits those who are worst off.

Rawls argued that two principles would come out of this meeting.

1. Everyone has the same basic liberties, such as freedom of conscience and the right to vote.
2. Inequalities must meet two conditions. The better positions must be open to all under **fair equality of opportunity**, and the inequalities must be **to the greatest benefit of the least advantaged**.

The first comes before the second. Liberty can't be cut in return for more money.

## Where we start

A small village is choosing a rule for sharing rice. (The village and its numbers are made up.) One person needs 8 bags to get through the winter.

| Rule | Top seat | Middle seat | Bottom seat |
|---|---|---|---|
| A: the same for all | 10 | 10 | 10 |
| B: more for more work, with care for the bottom | 24 | 18 | 12 |
| C: most of it to the top | 60 | 15 | 3 |

The totals differ from rule to rule. We assume that people grow more when more work brings more rice.

::: assume
Rice stands in for the things that are useful to anyone, such as liberty, opportunity and income. Rawls's meeting doesn't share out rice once; it chooses the **principles** of a society. We also take it that basic liberties are already equal for all. So this table shows only the last part of the second principle.
:::

## Step by step

The veil hides one fact at a time. Watch how the chosen rule changes.

::: sketch
```json
{"kind": "frames", "caption": "Three rules for sharing rice: the choice changes as the veil hides each fact", "width": 640, "height": 300, "frames": [{"title": "when I know my seat", "note": "If I sit at the top I choose ==C==, which gives me 60 bags. I hardly notice the 3 bags at the bottom.", "add": [{"id": "l0", "type": "box", "x": 12, "y": 134, "w": 72, "h": 44, "label": "A", "tone": "ink", "size": 18}, {"id": "l1", "type": "box", "x": 12, "y": 188, "w": 72, "h": 44, "label": "B", "tone": "ink", "size": 18}, {"id": "l2", "type": "box", "x": 12, "y": 242, "w": 72, "h": 44, "label": "C", "tone": "ink", "size": 18}, {"id": "s0", "type": "text", "x": 102, "y": 118, "label": "top", "tone": "gray", "size": 16}, {"id": "s1", "type": "text", "x": 212, "y": 118, "label": "middle", "tone": "gray", "size": 16}, {"id": "s2", "type": "text", "x": 322, "y": 118, "label": "bottom", "tone": "gray", "size": 16}, {"id": "st", "type": "text", "x": 14, "y": 26, "label": "Known: my seat is at the top", "tone": "ink", "size": 18}, {"id": "rc", "type": "text", "x": 446, "y": 118, "label": "my share", "tone": "gray", "size": 16}, {"id": "c00", "type": "box", "x": 96, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c01", "type": "box", "x": 206, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c02", "type": "box", "x": 316, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "r0", "type": "box", "x": 440, "y": 134, "w": 188, "h": 44, "label": "10", "tone": "gray", "size": 17}, {"id": "c10", "type": "box", "x": 96, "y": 188, "w": 98, "h": 44, "label": "24", "tone": "ink", "size": 18}, {"id": "c11", "type": "box", "x": 206, "y": 188, "w": 98, "h": 44, "label": "18", "tone": "ink", "size": 18}, {"id": "c12", "type": "box", "x": 316, "y": 188, "w": 98, "h": 44, "label": "12", "tone": "ink", "size": 18}, {"id": "r1", "type": "box", "x": 440, "y": 188, "w": 188, "h": 44, "label": "24", "tone": "gray", "size": 17}, {"id": "c20", "type": "box", "x": 96, "y": 242, "w": 98, "h": 44, "label": "60", "tone": "yellow", "size": 18, "fill": "solid"}, {"id": "c21", "type": "box", "x": 206, "y": 242, "w": 98, "h": 44, "label": "15", "tone": "ink", "size": 18}, {"id": "c22", "type": "box", "x": 316, "y": 242, "w": 98, "h": 44, "label": "3", "tone": "ink", "size": 18}, {"id": "r2", "type": "box", "x": 440, "y": 242, "w": 188, "h": 44, "label": "60", "tone": "yellow", "size": 17, "fill": "solid"}], "guess": {"ask": "What will a person choose who knows they sit at the bottom?", "choices": ["A", "B", "C"], "answer": ["B"]}}, {"title": "when all know their seats", "note": "Each seat picked the rule that gives it the most. The answers split **by seat**, so there is no agreement.", "add": [{"id": "st", "type": "text", "x": 14, "y": 26, "label": "Known: everyone knows their own seat", "tone": "ink", "size": 18}, {"id": "rc", "type": "text", "x": 446, "y": 118, "label": "who picks it", "tone": "gray", "size": 16}, {"id": "c00", "type": "box", "x": 96, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c01", "type": "box", "x": 206, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c02", "type": "box", "x": 316, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "r0", "type": "box", "x": 440, "y": 134, "w": 188, "h": 44, "label": "nobody", "tone": "gray", "size": 17}, {"id": "c10", "type": "box", "x": 96, "y": 188, "w": 98, "h": 44, "label": "24", "tone": "ink", "size": 18}, {"id": "c11", "type": "box", "x": 206, "y": 188, "w": 98, "h": 44, "label": "18", "tone": "yellow", "size": 18, "fill": "solid"}, {"id": "c12", "type": "box", "x": 316, "y": 188, "w": 98, "h": 44, "label": "12", "tone": "yellow", "size": 18, "fill": "solid"}, {"id": "r1", "type": "box", "x": 440, "y": 188, "w": 188, "h": 44, "label": "middle, bottom", "tone": "gray", "size": 17}, {"id": "c20", "type": "box", "x": 96, "y": 242, "w": 98, "h": 44, "label": "60", "tone": "yellow", "size": 18, "fill": "solid"}, {"id": "c21", "type": "box", "x": 206, "y": 242, "w": 98, "h": 44, "label": "15", "tone": "ink", "size": 18}, {"id": "c22", "type": "box", "x": 316, "y": 242, "w": 98, "h": 44, "label": "3", "tone": "ink", "size": 18}, {"id": "r2", "type": "box", "x": 440, "y": 242, "w": 188, "h": 44, "label": "top", "tone": "gray", "size": 17}]}, {"title": "my seat is hidden", "note": "I don't know my seat, but I know how many people sit where. So I can work out averages, and I might bet on ==C==, which has the highest.", "add": [{"id": "nl", "type": "text", "x": 14, "y": 85, "label": "people", "tone": "gray", "size": 16}, {"id": "st", "type": "text", "x": 14, "y": 26, "label": "My own seat is hidden", "tone": "ink", "size": 18}, {"id": "rc", "type": "text", "x": 446, "y": 118, "label": "average", "tone": "gray", "size": 16}, {"id": "n0", "type": "box", "x": 96, "y": 68, "w": 98, "h": 34, "label": "6", "tone": "gray", "size": 16}, {"id": "n1", "type": "box", "x": 206, "y": 68, "w": 98, "h": 34, "label": "3", "tone": "gray", "size": 16}, {"id": "n2", "type": "box", "x": 316, "y": 68, "w": 98, "h": 34, "label": "1", "tone": "gray", "size": 16}, {"id": "c00", "type": "box", "x": 96, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c01", "type": "box", "x": 206, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c02", "type": "box", "x": 316, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "r0", "type": "box", "x": 440, "y": 134, "w": 188, "h": 44, "label": "10", "tone": "gray", "size": 17}, {"id": "c10", "type": "box", "x": 96, "y": 188, "w": 98, "h": 44, "label": "24", "tone": "ink", "size": 18}, {"id": "c11", "type": "box", "x": 206, "y": 188, "w": 98, "h": 44, "label": "18", "tone": "ink", "size": 18}, {"id": "c12", "type": "box", "x": 316, "y": 188, "w": 98, "h": 44, "label": "12", "tone": "ink", "size": 18}, {"id": "r1", "type": "box", "x": 440, "y": 188, "w": 188, "h": 44, "label": "21", "tone": "gray", "size": 17}, {"id": "c20", "type": "box", "x": 96, "y": 242, "w": 98, "h": 44, "label": "60", "tone": "ink", "size": 18}, {"id": "c21", "type": "box", "x": 206, "y": 242, "w": 98, "h": 44, "label": "15", "tone": "ink", "size": 18}, {"id": "c22", "type": "box", "x": 316, "y": 242, "w": 98, "h": 44, "label": "3", "tone": "ink", "size": 18}, {"id": "r2", "type": "box", "x": 440, "y": 242, "w": 188, "h": 44, "label": "40.8", "tone": "yellow", "size": 17, "fill": "solid"}], "guess": {"ask": "With 1 at the top, 1 in the middle and 8 at the bottom, which average is highest?", "choices": ["A", "B", "C"], "answer": ["B"]}}, {"title": "other head counts", "note": "Only the head counts changed, and the order of the averages flipped. C falls from 40.8 to **9.9**. Without head counts you can't lean on the average.", "add": [{"id": "st", "type": "text", "x": 14, "y": 26, "label": "What if the head counts were different?", "tone": "ink", "size": 18}, {"id": "rc", "type": "text", "x": 446, "y": 118, "label": "average", "tone": "gray", "size": 16}, {"id": "n0", "type": "box", "x": 96, "y": 68, "w": 98, "h": 34, "label": "1", "tone": "gray", "size": 16}, {"id": "n1", "type": "box", "x": 206, "y": 68, "w": 98, "h": 34, "label": "1", "tone": "gray", "size": 16}, {"id": "n2", "type": "box", "x": 316, "y": 68, "w": 98, "h": 34, "label": "8", "tone": "gray", "size": 16}, {"id": "c00", "type": "box", "x": 96, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c01", "type": "box", "x": 206, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c02", "type": "box", "x": 316, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "r0", "type": "box", "x": 440, "y": 134, "w": 188, "h": 44, "label": "10", "tone": "gray", "size": 17}, {"id": "c10", "type": "box", "x": 96, "y": 188, "w": 98, "h": 44, "label": "24", "tone": "ink", "size": 18}, {"id": "c11", "type": "box", "x": 206, "y": 188, "w": 98, "h": 44, "label": "18", "tone": "ink", "size": 18}, {"id": "c12", "type": "box", "x": 316, "y": 188, "w": 98, "h": 44, "label": "12", "tone": "ink", "size": 18}, {"id": "r1", "type": "box", "x": 440, "y": 188, "w": 188, "h": 44, "label": "13.8", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "c20", "type": "box", "x": 96, "y": 242, "w": 98, "h": 44, "label": "60", "tone": "ink", "size": 18}, {"id": "c21", "type": "box", "x": 206, "y": 242, "w": 98, "h": 44, "label": "15", "tone": "ink", "size": 18}, {"id": "c22", "type": "box", "x": 316, "y": 242, "w": 98, "h": 44, "label": "3", "tone": "ink", "size": 18}, {"id": "r2", "type": "box", "x": 440, "y": 242, "w": 188, "h": 44, "label": "9.9", "tone": "red", "size": 17, "fill": "solid"}], "guess": {"ask": "What can you still tell if you know nothing about head counts?", "choices": ["each rule's average", "each lowest share"], "answer": ["each lowest share"]}}, {"title": "head counts hidden too", "note": "All that is left is what each seat gets. The bottom seat under C gets **3 bags**, too few for a winter that takes 8. The rule with the highest lowest share is ==B==.", "add": [{"id": "st", "type": "text", "x": 14, "y": 26, "label": "The head counts are hidden too", "tone": "ink", "size": 18}, {"id": "rc", "type": "text", "x": 446, "y": 118, "label": "lowest share", "tone": "gray", "size": 16}, {"id": "n0", "type": "box", "x": 96, "y": 68, "w": 98, "h": 34, "label": "?", "tone": "mute", "size": 16, "fill": "hachure"}, {"id": "n1", "type": "box", "x": 206, "y": 68, "w": 98, "h": 34, "label": "?", "tone": "mute", "size": 16, "fill": "hachure"}, {"id": "n2", "type": "box", "x": 316, "y": 68, "w": 98, "h": 34, "label": "?", "tone": "mute", "size": 16, "fill": "hachure"}, {"id": "c00", "type": "box", "x": 96, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c01", "type": "box", "x": 206, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c02", "type": "box", "x": 316, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "r0", "type": "box", "x": 440, "y": 134, "w": 188, "h": 44, "label": "10", "tone": "gray", "size": 17}, {"id": "c10", "type": "box", "x": 96, "y": 188, "w": 98, "h": 44, "label": "24", "tone": "ink", "size": 18}, {"id": "c11", "type": "box", "x": 206, "y": 188, "w": 98, "h": 44, "label": "18", "tone": "ink", "size": 18}, {"id": "c12", "type": "box", "x": 316, "y": 188, "w": 98, "h": 44, "label": "12", "tone": "blue", "size": 18, "fill": "solid"}, {"id": "r1", "type": "box", "x": 440, "y": 188, "w": 188, "h": 44, "label": "12", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "c20", "type": "box", "x": 96, "y": 242, "w": 98, "h": 44, "label": "60", "tone": "ink", "size": 18}, {"id": "c21", "type": "box", "x": 206, "y": 242, "w": 98, "h": 44, "label": "15", "tone": "ink", "size": 18}, {"id": "c22", "type": "box", "x": 316, "y": 242, "w": 98, "h": 44, "label": "3", "tone": "red", "size": 18, "fill": "solid"}, {"id": "r2", "type": "box", "x": 440, "y": 242, "w": 188, "h": 44, "label": "3", "tone": "red", "size": 17, "fill": "solid"}]}, {"title": "lifting the veil", "note": "Every seat has more than under equal shares. **The bottom seat too** has gained 2 bags. This is the kind of gap the difference principle allows.", "remove": ["nl", "n0", "n1", "n2"], "add": [{"id": "st", "type": "text", "x": 14, "y": 26, "label": "The veil is lifted", "tone": "ink", "size": 18}, {"id": "rc", "type": "text", "x": 446, "y": 118, "label": "compared with rule A", "tone": "gray", "size": 16}, {"id": "c00", "type": "box", "x": 96, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c01", "type": "box", "x": 206, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "c02", "type": "box", "x": 316, "y": 134, "w": 98, "h": 44, "label": "10", "tone": "ink", "size": 18}, {"id": "r0", "type": "box", "x": 440, "y": 134, "w": 188, "h": 44, "label": "0 · 0 · 0", "tone": "gray", "size": 17}, {"id": "c10", "type": "box", "x": 96, "y": 188, "w": 98, "h": 44, "label": "24", "tone": "blue", "size": 18, "fill": "solid"}, {"id": "c11", "type": "box", "x": 206, "y": 188, "w": 98, "h": 44, "label": "18", "tone": "blue", "size": 18, "fill": "solid"}, {"id": "c12", "type": "box", "x": 316, "y": 188, "w": 98, "h": 44, "label": "12", "tone": "blue", "size": 18, "fill": "solid"}, {"id": "r1", "type": "box", "x": 440, "y": 188, "w": 188, "h": 44, "label": "+14 · +8 · +2", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "c20", "type": "box", "x": 96, "y": 242, "w": 98, "h": 44, "label": "60", "tone": "ink", "size": 18}, {"id": "c21", "type": "box", "x": 206, "y": 242, "w": 98, "h": 44, "label": "15", "tone": "ink", "size": 18}, {"id": "c22", "type": "box", "x": 316, "y": 242, "w": 98, "h": 44, "label": "3", "tone": "ink", "size": 18}, {"id": "r2", "type": "box", "x": 440, "y": 242, "w": 188, "h": 44, "label": "+50 · +5 · −7", "tone": "gray", "size": 17}]}]}
```
:::

When people knew their seats, they chose different rules. Once everything is hidden, **anyone would choose the same one**. That is the veil's job. Even without caring for others, you look after every seat, because any of them may be yours.

But why wasn't "the same for all" the answer? Let inequality grow one step at a time and you will see.

::: sketch
```json
{"kind": "frames", "caption": "Letting inequality grow step by step: the average and the lowest seat", "width": 640, "height": 330, "frames": [{"title": "the same for all", "note": "The numbers underneath are the shares of the top, middle and bottom seats. Everyone has 10 bags, so the average is 10.", "add": [{"id": "k1", "type": "box", "x": 22, "y": 16, "w": 18, "h": 18, "tone": "gray", "fill": "solid"}, {"id": "k1t", "type": "text", "x": 48, "y": 26, "label": "average", "tone": "gray", "size": 16}, {"id": "k2", "type": "box", "x": 150, "y": 16, "w": 18, "h": 18, "tone": "blue", "fill": "solid"}, {"id": "k2t", "type": "text", "x": 176, "y": 26, "label": "lowest seat", "tone": "blue", "size": 16}, {"id": "g", "type": "line", "x": 14, "y": 252, "x2": 626, "y2": 252, "tone": "gray"}, {"id": "a0", "type": "box", "x": 22, "y": 196.0, "w": 46, "h": 56.0, "tone": "gray", "fill": "solid"}, {"id": "b0", "type": "box", "x": 74, "y": 196.0, "w": 46, "h": 56.0, "tone": "blue", "fill": "solid"}, {"id": "an0", "type": "text", "x": 35.8, "y": 183.0, "label": "10", "tone": "gray", "size": 17}, {"id": "bn0", "type": "text", "x": 87.8, "y": 183.0, "label": "10", "tone": "blue", "size": 17}, {"id": "x0", "type": "text", "x": 38.2, "y": 272, "label": "10·10·10", "tone": "ink", "size": 16}]}, {"title": "a small gap", "note": "When more work brings more rice, the harvest grows. The lowest seat also rises, from 10 to ==11==.", "add": [{"id": "a1", "type": "box", "x": 144, "y": 179.2, "w": 46, "h": 72.8, "tone": "gray", "fill": "solid"}, {"id": "b1", "type": "box", "x": 196, "y": 190.4, "w": 46, "h": 61.599999999999994, "tone": "blue", "fill": "solid"}, {"id": "an1", "type": "text", "x": 157.8, "y": 166.2, "label": "13", "tone": "gray", "size": 17}, {"id": "bn1", "type": "text", "x": 209.8, "y": 177.4, "label": "11", "tone": "blue", "size": 17}, {"id": "x1", "type": "text", "x": 160.2, "y": 272, "label": "15·13·11", "tone": "ink", "size": 16}]}, {"title": "one more step", "note": "The lowest seat has reached ==12==. The gap is wider, but the bottom has risen with it.", "add": [{"id": "a2", "type": "box", "x": 266, "y": 151.2, "w": 46, "h": 100.8, "tone": "gray", "fill": "solid"}, {"id": "b2", "type": "box", "x": 318, "y": 184.8, "w": 46, "h": 67.19999999999999, "tone": "blue", "fill": "solid"}, {"id": "an2", "type": "text", "x": 279.8, "y": 138.2, "label": "18", "tone": "gray", "size": 17}, {"id": "bn2", "type": "text", "x": 331.8, "y": 171.8, "label": "12", "tone": "blue", "size": 17}, {"id": "x2", "type": "text", "x": 282.2, "y": 272, "label": "24·18·12", "tone": "ink", "size": 16}], "guess": {"ask": "The next step is 40·20·9. Will the difference principle allow it?", "choices": ["it allows it", "it stops"], "answer": ["it stops"]}}, {"title": "another step", "note": "The average grew to 23, but the lowest seat fell to **9**. From here on, the top gains while the bottom loses.", "add": [{"id": "a3", "type": "box", "x": 388, "y": 123.20000000000002, "w": 46, "h": 128.79999999999998, "tone": "gray", "fill": "solid"}, {"id": "b3", "type": "box", "x": 440, "y": 201.6, "w": 46, "h": 50.4, "tone": "red", "fill": "solid"}, {"id": "an3", "type": "text", "x": 401.8, "y": 110.20000000000002, "label": "23", "tone": "gray", "size": 17}, {"id": "bn3", "type": "text", "x": 458.4, "y": 188.6, "label": "9", "tone": "red", "size": 17}, {"id": "x3", "type": "text", "x": 408.3, "y": 272, "label": "40·20·9", "tone": "ink", "size": 16}], "guess": {"ask": "Next comes 60·15·3. What happens to the average?", "choices": ["it goes up", "it stays", "it goes down"], "answer": ["it goes up"]}}, {"title": "to the end", "note": "The average is highest here, at 26. The lowest seat has **3**.", "add": [{"id": "a4", "type": "box", "x": 510, "y": 106.4, "w": 46, "h": 145.6, "tone": "gray", "fill": "solid"}, {"id": "b4", "type": "box", "x": 562, "y": 235.2, "w": 46, "h": 16.799999999999997, "tone": "red", "fill": "solid"}, {"id": "an4", "type": "text", "x": 523.8, "y": 93.4, "label": "26", "tone": "gray", "size": 17}, {"id": "bn4", "type": "text", "x": 580.4, "y": 222.2, "label": "3", "tone": "red", "size": 17}, {"id": "x4", "type": "text", "x": 530.3, "y": 272, "label": "60·15·3", "tone": "ink", "size": 16}]}, {"title": "where the two rules stop", "note": "The difference principle stops at ==24·18·12==, where the lowest seat is highest. If you treat every seat as equally likely and choose by average, you go on to ==60·15·3==.", "add": [{"id": "dp", "type": "box", "x": 219, "y": 288, "w": 192, "h": 34, "label": "difference principle", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "ar", "type": "box", "x": 490, "y": 288, "w": 138, "h": 34, "label": "average rule", "tone": "yellow", "size": 17, "fill": "solid"}]}]}
```
:::

The difference principle stops where the lowest seat **can rise no further**. A rule that watches the average goes all the way. They stop at different places because they watch different numbers.

## Why it works

Rawls had reasons for looking at the worst case.

1. At the meeting you have **no basis for guessing** which seat is likely to be yours, so it is hard to trust an average.
2. You choose **only once**. There is no next round to make up for it.
3. The bad outcomes may be **impossible to live with**, such as losing your freedom or not surviving the winter.

Only when all three come together, he said, is it right to be this careful. It is a bit like buying home insurance without knowing how likely a fire is. Rawls also wrote plainly that looking only at the worst case is not a good rule in general.

::: why
There is one more reason. After the meeting, people **have to live** by the rule they chose. A rule that says "put up with it, since the total grows" is hard to keep for whoever ends up at the bottom. Rawls thought that you shouldn't make an agreement you won't be able to keep. He called this the "strains of commitment".
:::

## Where it breaks

There are well-known objections, and each one knocks on a different premise.

**John Harsanyi: why not the average?** If you know nothing about which seat you will get, he said, the rational thing is to treat every seat as equally likely. Then you would choose the rule with the highest average. Looking only at the worst case is far too timid. One can ask whether it is right to give up 100 bags for everyone else to protect a single bag at the bottom.

- The answer from Rawls's side: this isn't timidity. You can't stake your freedom for life on "equally likely" when nothing supports that guess.

**Robert Nozick: who grew the rice?** In a book published in 1974, Nozick asked us to look at the **history** behind the shares instead of their **shape**. If things were justly acquired and justly passed on, the result is just. Suppose a million people gladly pay 25 cents each to watch the basketball player Wilt Chamberlain. He ends up with 250,000 dollars. Nobody did anything wrong, yet the original pattern is gone. To keep the pattern you would have to keep interfering with people's free choices. He added that if talented people may have more only so far as it helps others, they are being used as tools.

- The answer from Rawls's side: the difference principle doesn't ask us to fit shares to a fixed pattern. Shares are fair when they come out of people really working and dealing under fair rules.
- There is a question for Nozick as well. What does it take to acquire land **justly** when it belonged to nobody? He said that the principle is complicated and did not spell it out.

::: edge
A common misreading goes: "Look at the worst case, and the difference principle follows at once." Rawls later said that this shortcut isn't enough. There is another possible rule: guarantee everyone a decent minimum, and raise the average above it. Against that rule he appealed to **reciprocity**, the idea that the gains of those who have more should go together with the gains of those who have less.
:::

- **"Can you choose at all if you don't know who you are?"** Some argue that if even your deepest values are hidden, you have nothing to choose with. Michael Sandel and Alasdair MacIntyre raised this question.

## Compared with

:::: compare
::: col
**Looking at the shape of the result**

- Equality: there should be no gaps
- Average: the average should be as high as possible
- Difference principle: the lowest seat should be as high as possible
:::
::: col
**Looking at the path that led there**

- Nozick: it is enough that things were justly acquired and passed on
- How wide the gaps have become is not the question
:::
::::

- **Sharing a cake** is similar, with one difference. A cake has a fixed size, so equal pieces are the answer. The amount of rice **grows or shrinks with the rule**, and that leaves room for some inequality.
- **Marginal thinking** uses the same method. Ask "one more step?" and stop just before the number you are watching goes down.
- **In game theory** the players know their own payoffs and compete. Behind the veil nobody knows their own share, so there is nothing to compete over.

## Check yourself

::: check
One rule gives top, middle and bottom 40, 20 and 9. Another gives 24, 18 and 12. Which does the difference principle choose, and which has the higher average if each seat has the same number of people?

The difference principle chooses 24, 18, 12, because the bottom gets 12 instead of 9. The averages are 23 for 40, 20, 9 and 18 for 24, 18, 12, so the first is higher.
:::

::: check
How does the difference principle differ from "give everyone the same"?

It allows gaps if the bottom seat gains from them too. It prefers 24, 18, 12 to 10, 10, 10 because even the lowest seat rises from 10 to 12.
:::

::: check
Which part of Rawls's idea does Harsanyi knock on, and which part does Nozick?

Harsanyi accepts the veil and questions the **method of choosing** behind it. Nozick questions the **whole exercise** of hiding the seats and picking a shape, because the veil also hides who acquired what, and how.
:::

::: check
Pick a rule you live by at home, at school or at work. Would you keep it if you didn't know which position you would be in?

Sharing housework, duty rosters and holiday dates work well. First find the person in the worst position, then suppose it could be you. If you now want to change the rule, it seemed fine until now because you knew your own seat.
:::
