---
{
  "title": "Parametric search (binary search on the answer)",
  "summary": "If you can check \"does x work?\", halve the range of possible answers until you hit the boundary."
}
---
## Why bother?

"Six jobs must be done in order within 3 days. What is the smallest amount of work per day that makes it?" That is hard to compute directly. But the reverse, **"does 6 per day get it done in 3 days?", is easy to check**: just pack the jobs from the front. With a billion candidates you can't check them one by one, but if the yes/no answer flips only once along the candidates, binary search needs only about 30 checks. The trick is to turn "what is the smallest value?" into "does this value work?".

## Names first

- **Parametric search**: put a candidate answer x on the table and binary-search the boundary of "does x work?". Coding-test folks also call it binary search on the answer.
- **Optimization problem**: asks for the smallest (or largest) value.
- **Decision problem**: a yes/no question like "does this value work?". The `ok(C)` function below solves one.
- **Monotonicity**: as the candidate grows, the answer flips "no → yes" exactly once and never flips back. You need this to throw away half.

Think of finding your shoe size. If 250 is too big, there's no point trying 255 or 260. One try throws away half the candidates.

## Step by step

Jobs `[3, 2, 2, 4, 1, 4]`, deadline 3 days. The answer (daily capacity C) must be at least the biggest job (4), and the total (16) finishes everything in one day. So we start with the left end lo = 4 and the right end hi = 16. One event is "check one middle value, mid".

::: sketch
```json
{"caption": "Jobs [3, 2, 2, 4, 1, 4] within 3 days: halving the range for the daily capacity", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Start", "add": [{"id": "lj", "type": "text", "x": 24, "y": 85.0, "size": 20, "tone": "mute", "label": "jobs"}, {"id": "lc", "type": "text", "x": 24, "y": 270.0, "size": 20, "tone": "mute", "label": "C"}, {"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j2", "type": "box", "x": 180, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j3", "type": "box", "x": 230, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "j4", "type": "box", "x": 280, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "j5", "type": "box", "x": 330, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "label": "Deadline 3 days: smallest daily capacity C?"}, {"id": "plo", "type": "text", "x": 84.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 566.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "rng", "type": "text", "x": 80, "y": 210, "size": 19, "tone": "mute", "label": "candidates 4~16: at least the biggest job, at most the total"}], "note": "Six jobs, in order, at most C per day, done within 3 days. The answer is at least the biggest job (4) and at most the total (16), so the candidates are 4~16.", "guess": {"ask": "Which middle value (mid) do we try first?", "choices": ["8", "10", "12"], "answer": ["10"]}}, {"title": "mid = 10", "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j2", "type": "box", "x": 180, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d0", "type": "text", "x": 122.0, "y": 128, "size": 18, "tone": "mute", "label": "day 1: 7"}, {"id": "j3", "type": "box", "x": 250, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "j4", "type": "box", "x": 300, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "j5", "type": "box", "x": 350, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d1", "type": "text", "x": 292.0, "y": 128, "size": 18, "tone": "mute", "label": "day 2: 9"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "red"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "pmid", "type": "text", "x": 320.0, "y": 232, "size": 19, "tone": "red", "label": "mid"}, {"id": "plo", "type": "text", "x": 84.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 326.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "blue", "label": "C = 10: 2 days → works"}], "note": "mid = 10. Packing from the front gives daily loads 7 / 9: 2 days, so it ==works==. Then every capacity above 10 works too. The answer is at most 10: move hi down to 10.", "remove": ["rng"], "guess": {"ask": "lo = 4, hi = 10. Next mid?", "choices": ["6", "7", "8"], "answer": ["7"]}}, {"title": "mid = 7", "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j2", "type": "box", "x": 180, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d0", "type": "text", "x": 122.0, "y": 128, "size": 18, "tone": "mute", "label": "day 1: 7"}, {"id": "j3", "type": "box", "x": 250, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "j4", "type": "box", "x": 300, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "d1", "type": "text", "x": 267.0, "y": 128, "size": 18, "tone": "mute", "label": "day 2: 5"}, {"id": "j5", "type": "box", "x": 370, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d2", "type": "text", "x": 362.0, "y": 128, "size": 18, "tone": "mute", "label": "day 3: 4"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19, "tone": "red"}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "pmid", "type": "text", "x": 200.0, "y": 232, "size": 19, "tone": "red", "label": "mid"}, {"id": "plo", "type": "text", "x": 84.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 206.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "blue", "label": "C = 7: 3 days → works"}], "note": "mid = 7. Packing from the front gives daily loads 7 / 5 / 4: 3 days, so it ==works==. Then every capacity above 7 works too. The answer is at most 7: move hi down to 7.", "guess": {"ask": "lo = 4, hi = 7. Next mid?", "choices": ["4", "5", "6"], "answer": ["5"]}}, {"title": "mid = 5", "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d0", "type": "text", "x": 97.0, "y": 128, "size": 18, "tone": "mute", "label": "day 1: 5"}, {"id": "j2", "type": "box", "x": 200, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d1", "type": "text", "x": 192.0, "y": 128, "size": 18, "tone": "mute", "label": "day 2: 2"}, {"id": "j3", "type": "box", "x": 270, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "j4", "type": "box", "x": 320, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "d2", "type": "text", "x": 287.0, "y": 128, "size": 18, "tone": "mute", "label": "day 3: 5"}, {"id": "j5", "type": "box", "x": 390, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d3", "type": "text", "x": 382.0, "y": 128, "size": 18, "tone": "mute", "label": "day 4: 4"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19, "tone": "gray"}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19, "tone": "red"}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "pmid", "type": "text", "x": 120.0, "y": 232, "size": 19, "tone": "red", "label": "mid"}, {"id": "plo", "type": "text", "x": 164.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 206.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "red", "label": "C = 5: 4 days → fails"}], "note": "mid = 5. Daily loads 5 / 2 / 5 / 4 take 4 days, so it **fails**. Then nothing at or below 5 works. The answer is above 5: move lo up to 6.", "guess": {"ask": "Next mid = 6. Does it work?", "choices": ["works", "fails"], "answer": ["works"]}}, {"title": "mid = 6", "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d0", "type": "text", "x": 97.0, "y": 128, "size": 18, "tone": "mute", "label": "day 1: 5"}, {"id": "j2", "type": "box", "x": 200, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j3", "type": "box", "x": 250, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d1", "type": "text", "x": 217.0, "y": 128, "size": 18, "tone": "mute", "label": "day 2: 6"}, {"id": "j4", "type": "box", "x": 320, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "j5", "type": "box", "x": 370, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d2", "type": "text", "x": 337.0, "y": 128, "size": 18, "tone": "mute", "label": "day 3: 5"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19, "tone": "gray"}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19, "tone": "gray"}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19, "tone": "red"}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "pmid", "type": "text", "x": 160.0, "y": 232, "size": 19, "tone": "red", "label": "mid"}, {"id": "plo", "type": "text", "x": 164.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 166.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "blue", "label": "C = 6: 3 days → works"}], "note": "mid = 6. Packing from the front gives daily loads 5 / 6 / 5: 3 days, so it ==works==. Then every capacity above 6 works too. The answer is at most 6: move hi down to 6.", "remove": ["d3"], "guess": {"ask": "lo and hi have met. The answer?", "choices": ["5", "6", "7"], "answer": ["6"]}}, {"title": "answer 6", "remove": ["pmid"], "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3", "tone": "blue"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2", "tone": "blue"}, {"id": "d0", "type": "text", "x": 97.0, "y": 128, "size": 18, "tone": "mute", "label": "day 1: 5"}, {"id": "j2", "type": "box", "x": 200, "y": 64, "w": 44, "h": 42, "label": "2", "tone": "blue"}, {"id": "j3", "type": "box", "x": 250, "y": 64, "w": 44, "h": 42, "label": "4", "tone": "blue"}, {"id": "d1", "type": "text", "x": 217.0, "y": 128, "size": 18, "tone": "mute", "label": "day 2: 6"}, {"id": "j4", "type": "box", "x": 320, "y": 64, "w": 44, "h": 42, "label": "1", "tone": "blue"}, {"id": "j5", "type": "box", "x": 370, "y": 64, "w": 44, "h": 42, "label": "4", "tone": "blue"}, {"id": "d2", "type": "text", "x": 337.0, "y": 128, "size": 18, "tone": "mute", "label": "day 3: 5"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19, "tone": "gray"}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19, "tone": "gray"}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19, "tone": "blue", "fill": "solid"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "blue", "label": "smallest daily capacity = 6  (4 checks)"}], "note": "It stops at lo = hi = 6. Only 4 checks instead of all 13 candidates, because the line splits exactly once: 'fails … | works …'."}]}
```
:::

The top shows how that capacity splits the jobs into days; the bottom is the line of candidates. Blue cells are known to work, gray ones are known to fail, and red is the mid being checked.

```python
works = [3, 2, 2, 4, 1, 4]        # jobs in order, at most C per day, within D days
D = 3

def ok(C):                        # can capacity C finish within D days?
    days, cur = 1, 0
    for w in works:
        if cur + w > C:           # does not fit today: start the next day
            days += 1
            cur = 0
        cur += w
    return days <= D

print([(C, ok(C)) for C in range(4, 9)])
lo, hi = max(works), sum(works)   # the answer must be in here: 4..16
while lo < hi:
    mid = (lo + hi) // 2
    print(f"lo={lo:>2} hi={hi:>2} mid={mid:>2} ok={ok(mid)}")
    if ok(mid):
        hi = mid                  # works: the answer is at most mid
    else:
        lo = mid + 1              # fails: the answer is above mid
print("smallest daily capacity:", lo)
```

Output

```text
[(4, False), (5, False), (6, True), (7, True), (8, True)]
lo= 4 hi=16 mid=10 ok=True
lo= 4 hi=10 mid= 7 ok=True
lo= 4 hi= 7 mid= 5 ok=False
lo= 6 hi= 7 mid= 6 ok=True
smallest daily capacity: 6
```

The first line is the monotonicity: 4 and 5 fail, and from 6 on everything works. Capacity 6 gives [3, 2] / [2, 4] / [1, 4], three days; capacity 5 gives [3, 2] / [2] / [4, 1] / [4], four days. So the boundary is 6.

It works in the other direction too. Cut sticks of 10, 15 and 20 into equal length L to get at least 7 pieces: the smaller L, the more pieces. Now we want "the largest L that works", so on success lo = mid, on failure hi = mid − 1, and mid rounds up.

```python
sticks, K = [10, 15, 20], 7       # cut into equal length L, at least K pieces
lo, hi = 1, max(sticks)
while lo < hi:
    mid = (lo + hi + 1) // 2      # looking for the largest: round up
    if sum(s // mid for s in sticks) >= K:
        lo = mid                  # works: the answer is at least mid
    else:
        hi = mid - 1
print("longest L:", lo, "pieces:", sum(s // lo for s in sticks))
```

Output

```text
longest L: 5 pieces: 9
```

## Why it works

1. With a monotone check, the candidate line splits exactly once: "fail … fail | work … work".
2. If mid works, everything bigger works too, so the answer is at most mid. If mid fails, everything at or below it fails, so the answer is above mid. Either way half goes.
3. So the number of checks is log₂(range). Even for a range of a billion, log₂(10⁹) ≈ 29.9, about 30 checks.

## Where it breaks

- **No monotonicity, no method**: if 5 works, 6 fails and 7 works again, there's no reason to drop a half. Before using it, say out loud: "does a bigger candidate make it easier (or harder)?"
- **Pick a safe range**: hi must surely work, and lo must be the smallest value that could be the answer. Above, lo is the biggest job (4) because anything smaller can't even fit that job.
- **Round up when looking for the largest**: with `lo = mid`, rounding mid down makes mid stay at lo forever once lo and hi are 1 apart. You need the round-up `(lo + hi + 1) // 2`.
- **Cost**: an O(N) check makes the whole thing O(N log range). With N = 1,000,000 and a range of a billion, that's about 1,000,000 × 30 = 30 million steps, tight for Python. Keep the check light.
- **Real-number answers**: instead of `lo < hi`, loop a fixed number of times (say 100).

## Compared with

Binary search finds a boundary among the cells of a sorted array; parametric search finds it along the line of candidate answers. There's no array, but lo, hi and mid move exactly the same way. It pairs with greedy, too: "pack from the front as much as fits" inside the check is a greedy step.

::: fold
**If you know JavaScript**

- Same procedure. But for large ranges `(lo + hi) >> 1` can be cut to 32 bits and go wrong, so use `Math.floor((lo + hi) / 2)`.
- There's no integer division `//`, so count pieces with `Math.floor(s / mid)`.
:::

## Check yourself

::: check
Same jobs, but a 2-day deadline. What is the smallest daily capacity? Work it out with the check function.

9. With 8, the first day takes [3, 2, 2] (7), the second [4, 1] (5), and the last 4 would make 9 > 8, so a third day is needed: fail. With 9, [3, 2, 2] / [4, 1, 4] takes 2 days: works. Checking 4..11 gives False up to 8 and True from 9.
:::

::: check
Why is "make the busiest day as light as possible" (minimize the maximum) a sign for parametric search? Explain it in your own words.

Turn it into the decision "can the busiest day be at most C?". As C grows it only gets easier, so the answer is monotone.
:::

::: check
Rebuild it without looking: cover the picture and redraw, from lo = 4 and hi = 16, how mid moves 10 → 7 → 5 → 6.

10 and 7 work, so hi drops to 10, then 7. 5 fails, so lo rises to 6. 6 works, hi becomes 6, and it stops at lo = hi = 6.
:::
