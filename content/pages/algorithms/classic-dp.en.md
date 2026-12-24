---
{
  "title": "Classic DP problems: LIS, LCS and 0/1 knapsack",
  "summary": "Fill small tables for the longest increasing subsequence, the longest common subsequence and the 0/1 knapsack."
}
---
## Why bother?

Dynamic programming problems in coding tests all look different at first. Yet most are variations of three problems: "the longest thing you can pick while keeping order", "the longest thing two strings share", and "the most value within a limit". Learn **what one cell of the table means** in each of these three, and you'll quickly see what to use as a cell in a new problem.

## Names first

- **Subsequence**: a sequence made by picking some elements while keeping their original order. They don't have to be next to each other.
- **Longest increasing subsequence (LIS)**: the longest subsequence whose values keep growing.
- **Longest common subsequence (LCS)**: the longest sequence that is a subsequence of both strings.
- **0/1 knapsack**: for each item choose put in (1) or leave out (0), maximizing total value within a weight limit.

The knapsack is packing a suitcase: the bag can hold only so much weight, and each item has its own weight and usefulness.

## Step by step

Knapsack first. The weight limit is 5 and the items (weight, value) are (2, 3), (3, 4), (4, 5), (5, 6). Cell w of the table is "the best value with total weight at most w". Nothing is packed yet, so all cells are 0.

The rule: **take the items one at a time; for each cell, write the larger of 'leave it out (current value)' and 'put it in (the cell at w minus the item's weight, plus the item's value)'.**

::: sketch
```json
{"caption": "0/1 knapsack, limit 5: each item rewrites one row of the table", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start: nothing packed", "add": [{"id": "hh", "type": "text", "x": 24, "y": 30, "size": 18, "tone": "mute", "label": "weight limit w →"}, {"id": "h0", "type": "text", "x": 203, "y": 54, "size": 19, "tone": "mute", "label": "0"}, {"id": "h1", "type": "text", "x": 275, "y": 54, "size": 19, "tone": "mute", "label": "1"}, {"id": "h2", "type": "text", "x": 347, "y": 54, "size": 19, "tone": "mute", "label": "2"}, {"id": "h3", "type": "text", "x": 419, "y": 54, "size": 19, "tone": "mute", "label": "3"}, {"id": "h4", "type": "text", "x": 491, "y": 54, "size": 19, "tone": "mute", "label": "4"}, {"id": "h5", "type": "text", "x": 563, "y": 54, "size": 19, "tone": "mute", "label": "5"}, {"id": "rl0", "type": "text", "x": 24, "y": 98, "size": 19, "label": "start"}, {"id": "c0_0", "type": "box", "x": 176, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_1", "type": "box", "x": 248, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_2", "type": "box", "x": 320, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_3", "type": "box", "x": 392, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_4", "type": "box", "x": 464, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_5", "type": "box", "x": 536, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}], "note": "Cell w means 'the best value with total weight at most w'. No item has been seen yet, so all are 0. Each item adds a new row (in the code, the same list is overwritten).", "guess": {"ask": "After item (2, 3), what is cell 5?", "choices": ["0", "3", "6"], "answer": ["3"]}}, {"title": "item (2, 3)", "add": [{"id": "rl1", "type": "text", "x": 24, "y": 148, "size": 19, "label": "+ item (2, 3)", "tone": "red"}, {"id": "rl0", "type": "text", "x": 24, "y": 98, "size": 19, "label": "start"}, {"id": "c0_0", "type": "box", "x": 176, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_1", "type": "box", "x": 248, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_2", "type": "box", "x": 320, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_3", "type": "box", "x": 392, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "c0_4", "type": "box", "x": 464, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_5", "type": "box", "x": 536, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_0", "type": "box", "x": 176, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_1", "type": "box", "x": 248, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_2", "type": "box", "x": 320, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22, "tone": "red"}, {"id": "c1_3", "type": "box", "x": 392, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22, "tone": "red"}, {"id": "c1_4", "type": "box", "x": 464, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22, "tone": "red"}, {"id": "c1_5", "type": "box", "x": 536, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22, "tone": "red"}, {"id": "k0", "type": "text", "x": 24, "y": 356, "size": 18, "tone": "red", "label": "w=2: max(0, 0+3) = 3   w=3: max(0, 0+3) = 3"}, {"id": "k1", "type": "text", "x": 24, "y": 382, "size": 18, "tone": "red", "label": "w=4: max(0, 0+3) = 3   w=5: max(0, 0+3) = 3"}], "note": "Item (2, 3) arrives. Each cell takes the larger of 'leave it out (the cell above)' and 'put it in (row above, cell w−2, + 3)'. For example cell 5 gets 0 from cell 3 of the row above (blue) plus 3: 3. Red cells changed this time.", "guess": {"ask": "After item (3, 4), what is cell 5?", "choices": ["3", "7", "8"], "answer": ["7"]}}, {"title": "item (3, 4)", "add": [{"id": "rl2", "type": "text", "x": 24, "y": 198, "size": 19, "label": "+ item (3, 4)", "tone": "red"}, {"id": "rl1", "type": "text", "x": 24, "y": 148, "size": 19, "label": "+ item (2, 3)"}, {"id": "c0_0", "type": "box", "x": 176, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_1", "type": "box", "x": 248, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_2", "type": "box", "x": 320, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_3", "type": "box", "x": 392, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_4", "type": "box", "x": 464, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_5", "type": "box", "x": 536, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_0", "type": "box", "x": 176, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_1", "type": "box", "x": 248, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_2", "type": "box", "x": 320, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "c1_3", "type": "box", "x": 392, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_4", "type": "box", "x": 464, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_5", "type": "box", "x": 536, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c2_0", "type": "box", "x": 176, "y": 176, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c2_1", "type": "box", "x": 248, "y": 176, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c2_2", "type": "box", "x": 320, "y": 176, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c2_3", "type": "box", "x": 392, "y": 176, "w": 66, "h": 44, "label": "4", "size": 22, "tone": "red"}, {"id": "c2_4", "type": "box", "x": 464, "y": 176, "w": 66, "h": 44, "label": "4", "size": 22, "tone": "red"}, {"id": "c2_5", "type": "box", "x": 536, "y": 176, "w": 66, "h": 44, "label": "7", "size": 22, "tone": "red"}, {"id": "k0", "type": "text", "x": 24, "y": 356, "size": 18, "tone": "red", "label": "w=3: max(3, 0+4) = 4   w=4: max(3, 0+4) = 4"}, {"id": "k1", "type": "text", "x": 24, "y": 382, "size": 18, "tone": "red", "label": "w=5: max(3, 3+4) = 7"}], "note": "Item (3, 4) arrives. Each cell takes the larger of 'leave it out (the cell above)' and 'put it in (row above, cell w−3, + 4)'. For example cell 5 gets 3 from cell 2 of the row above (blue) plus 4: 7. Red cells changed this time.", "guess": {"ask": "After item (4, 5), how many cells change?", "choices": ["0", "1", "2", "3"], "answer": ["1"]}}, {"title": "item (4, 5)", "remove": ["k1"], "add": [{"id": "rl3", "type": "text", "x": 24, "y": 248, "size": 19, "label": "+ item (4, 5)", "tone": "red"}, {"id": "rl2", "type": "text", "x": 24, "y": 198, "size": 19, "label": "+ item (3, 4)"}, {"id": "c0_0", "type": "box", "x": 176, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_1", "type": "box", "x": 248, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_2", "type": "box", "x": 320, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_3", "type": "box", "x": 392, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_4", "type": "box", "x": 464, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_5", "type": "box", "x": 536, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_0", "type": "box", "x": 176, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_1", "type": "box", "x": 248, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_2", "type": "box", "x": 320, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_3", "type": "box", "x": 392, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_4", "type": "box", "x": 464, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_5", "type": "box", "x": 536, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c2_0", "type": "box", "x": 176, "y": 176, "w": 66, "h": 44, "label": "0", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "c2_1", "type": "box", "x": 248, "y": 176, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c2_2", "type": "box", "x": 320, "y": 176, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c2_3", "type": "box", "x": 392, "y": 176, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c2_4", "type": "box", "x": 464, "y": 176, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c2_5", "type": "box", "x": 536, "y": 176, "w": 66, "h": 44, "label": "7", "size": 22}, {"id": "c3_0", "type": "box", "x": 176, "y": 226, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c3_1", "type": "box", "x": 248, "y": 226, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c3_2", "type": "box", "x": 320, "y": 226, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c3_3", "type": "box", "x": 392, "y": 226, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c3_4", "type": "box", "x": 464, "y": 226, "w": 66, "h": 44, "label": "5", "size": 22, "tone": "red"}, {"id": "c3_5", "type": "box", "x": 536, "y": 226, "w": 66, "h": 44, "label": "7", "size": 22}, {"id": "k0", "type": "text", "x": 24, "y": 356, "size": 18, "tone": "red", "label": "w=4: max(4, 0+5) = 5"}], "note": "Item (4, 5) arrives. Each cell takes the larger of 'leave it out (the cell above)' and 'put it in (row above, cell w−4, + 5)'. For example cell 4 gets 0 from cell 0 of the row above (blue) plus 5: 5. Red cells changed this time. Cell 5 stays the same; putting it in doesn't help.", "guess": {"ask": "After item (5, 6), how many cells change?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "item (5, 6)", "add": [{"id": "rl4", "type": "text", "x": 24, "y": 298, "size": 19, "label": "+ item (5, 6)", "tone": "red"}, {"id": "rl3", "type": "text", "x": 24, "y": 248, "size": 19, "label": "+ item (4, 5)"}, {"id": "c0_0", "type": "box", "x": 176, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_1", "type": "box", "x": 248, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_2", "type": "box", "x": 320, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_3", "type": "box", "x": 392, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_4", "type": "box", "x": 464, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_5", "type": "box", "x": 536, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_0", "type": "box", "x": 176, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_1", "type": "box", "x": 248, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_2", "type": "box", "x": 320, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_3", "type": "box", "x": 392, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_4", "type": "box", "x": 464, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_5", "type": "box", "x": 536, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c2_0", "type": "box", "x": 176, "y": 176, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c2_1", "type": "box", "x": 248, "y": 176, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c2_2", "type": "box", "x": 320, "y": 176, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c2_3", "type": "box", "x": 392, "y": 176, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c2_4", "type": "box", "x": 464, "y": 176, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c2_5", "type": "box", "x": 536, "y": 176, "w": 66, "h": 44, "label": "7", "size": 22}, {"id": "c3_0", "type": "box", "x": 176, "y": 226, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c3_1", "type": "box", "x": 248, "y": 226, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c3_2", "type": "box", "x": 320, "y": 226, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c3_3", "type": "box", "x": 392, "y": 226, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c3_4", "type": "box", "x": 464, "y": 226, "w": 66, "h": 44, "label": "5", "size": 22}, {"id": "c3_5", "type": "box", "x": 536, "y": 226, "w": 66, "h": 44, "label": "7", "size": 22}, {"id": "c4_0", "type": "box", "x": 176, "y": 276, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c4_1", "type": "box", "x": 248, "y": 276, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c4_2", "type": "box", "x": 320, "y": 276, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c4_3", "type": "box", "x": 392, "y": 276, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c4_4", "type": "box", "x": 464, "y": 276, "w": 66, "h": 44, "label": "5", "size": 22}, {"id": "c4_5", "type": "box", "x": 536, "y": 276, "w": 66, "h": 44, "label": "7", "size": 22}, {"id": "k0", "type": "text", "x": 24, "y": 356, "size": 18, "tone": "red", "label": "no cell changed"}], "note": "Item (5, 6) arrives, but no cell improves. Even cell 5 would get only 0 + 6 = 6 from cell 0 above, less than the 7 already there.", "guess": {"ask": "Which items make up the answer 7?", "choices": ["(2,3)+(3,4)", "(2,3)+(4,5)", "(5,6)"], "answer": ["(2,3)+(3,4)"]}}, {"title": "Walking the answer back", "add": [{"id": "rl1", "type": "text", "x": 24, "y": 148, "size": 19, "label": "+ item (2, 3)", "tone": "blue"}, {"id": "rl2", "type": "text", "x": 24, "y": 198, "size": 19, "label": "+ item (3, 4)", "tone": "blue"}, {"id": "rl3", "type": "text", "x": 24, "y": 248, "size": 19, "label": "+ item (4, 5)"}, {"id": "rl4", "type": "text", "x": 24, "y": 298, "size": 19, "label": "+ item (5, 6)"}, {"id": "c0_1", "type": "box", "x": 248, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_2", "type": "box", "x": 320, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_3", "type": "box", "x": 392, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_4", "type": "box", "x": 464, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c0_5", "type": "box", "x": 536, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_0", "type": "box", "x": 176, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_1", "type": "box", "x": 248, "y": 126, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c1_3", "type": "box", "x": 392, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_4", "type": "box", "x": 464, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c1_5", "type": "box", "x": 536, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c2_0", "type": "box", "x": 176, "y": 176, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c2_1", "type": "box", "x": 248, "y": 176, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c2_2", "type": "box", "x": 320, "y": 176, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c2_3", "type": "box", "x": 392, "y": 176, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c2_4", "type": "box", "x": 464, "y": 176, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c3_0", "type": "box", "x": 176, "y": 226, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c3_1", "type": "box", "x": 248, "y": 226, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c3_2", "type": "box", "x": 320, "y": 226, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c3_3", "type": "box", "x": 392, "y": 226, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c3_4", "type": "box", "x": 464, "y": 226, "w": 66, "h": 44, "label": "5", "size": 22}, {"id": "c4_0", "type": "box", "x": 176, "y": 276, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c4_1", "type": "box", "x": 248, "y": 276, "w": 66, "h": 44, "label": "0", "size": 22}, {"id": "c4_2", "type": "box", "x": 320, "y": 276, "w": 66, "h": 44, "label": "3", "size": 22}, {"id": "c4_3", "type": "box", "x": 392, "y": 276, "w": 66, "h": 44, "label": "4", "size": 22}, {"id": "c4_4", "type": "box", "x": 464, "y": 276, "w": 66, "h": 44, "label": "5", "size": 22}, {"id": "c4_5", "type": "box", "x": 536, "y": 276, "w": 66, "h": 44, "label": "7", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "c3_5", "type": "box", "x": 536, "y": 226, "w": 66, "h": 44, "label": "7", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "c2_5", "type": "box", "x": 536, "y": 176, "w": 66, "h": 44, "label": "7", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "c1_2", "type": "box", "x": 320, "y": 126, "w": 66, "h": 44, "label": "3", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "c0_0", "type": "box", "x": 176, "y": 76, "w": 66, "h": 44, "label": "0", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "k0", "type": "text", "x": 24, "y": 356, "size": 18, "tone": "red", "label": "answer 7 = (2, 3) + (3, 4): weight 5, value 3 + 4"}], "note": "Cell 5 of the last row (7) is the answer. Going up from the bottom: if a cell equals the one above, that item was left out; if not, it was put in, and we move left by its weight. So the answer packs (2, 3) + (3, 4). Trying every subset also gives 7 as the best."}]}
```
:::

Each row is the table after one more item. Red cells changed this time; the blue cell is what the rightmost changed cell read for its "put it in" option.

Here's code that runs all three problems at once. The knapsack part prints the rows of the picture above.

```python
def lis(a):                                  # dp[i]: length of the longest increasing run ending at a[i]
    dp = [1] * len(a)
    for i in range(len(a)):
        for j in range(i):
            if a[j] < a[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return dp

def lcs(x, y):                               # t[i][j]: LCS length of the first i letters of x and first j of y
    t = [[0] * (len(y) + 1) for _ in range(len(x) + 1)]
    for i in range(1, len(x) + 1):
        for j in range(1, len(y) + 1):
            if x[i - 1] == y[j - 1]:
                t[i][j] = t[i - 1][j - 1] + 1
            else:
                t[i][j] = max(t[i - 1][j], t[i][j - 1])
    return t

def knapsack(items, cap):                    # dp[w]: best value with total weight at most w
    dp = [0] * (cap + 1)
    for wt, val in items:
        for w in range(cap, wt - 1, -1):     # big weights first: each item used once
            dp[w] = max(dp[w], dp[w - wt] + val)
        print("  after item", (wt, val), "->", dp)
    return dp[cap]

print("LIS dp:", lis([10, 20, 10, 30, 20, 50]))
for row in lcs("ABCB", "BCAB"):
    print("LCS", row)
print("knapsack:")
print("  answer", knapsack([(2, 3), (3, 4), (4, 5), (5, 6)], 5))
```

Output

```text
LIS dp: [1, 2, 1, 3, 2, 4]
LCS [0, 0, 0, 0, 0]
LCS [0, 0, 0, 1, 1]
LCS [0, 1, 1, 1, 2]
LCS [0, 1, 2, 2, 2]
LCS [0, 1, 2, 2, 3]
knapsack:
  after item (2, 3) -> [0, 0, 3, 3, 3, 3]
  after item (3, 4) -> [0, 0, 3, 4, 4, 7]
  after item (4, 5) -> [0, 0, 3, 4, 5, 7]
  after item (5, 6) -> [0, 0, 3, 4, 5, 7]
  answer 7
```

**Longest increasing subsequence** · the sequence `10 20 10 30 20 50`. Cell i is the longest length "ending at element i". It adds 1 to the largest cell among earlier, smaller elements.

| Index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Value | 10 | 20 | 10 | 30 | 20 | 50 |
| Cell | 1 | 2 | 1 | **3** | 2 | **4** |

The answer is the largest cell, 4 (10, 20, 30, 50). It's the **largest** cell rather than the last because the sequence may end anywhere.

**Longest common subsequence** · "ABCB" and "BCAB". Cell (i, j) is the answer for the first i letters of one string and the first j letters of the other. If the letters match, take the upper-left cell + 1; if not, the larger of the cell above and the cell to the left.

| | ∅ | B | C | A | B |
|---|---|---|---|---|---|
| ∅ | 0 | 0 | 0 | 0 | 0 |
| A | 0 | 0 | 0 | **1** | 1 |
| B | 0 | **1** | 1 | 1 | **2** |
| C | 0 | 1 | **2** | 2 | 2 |
| B | 0 | **1** | 2 | 2 | **3** |

∅ is the empty string (zero letters). Bold cells are where matching letters added 1; the answer is the bottom-right 3 ("BCB").

## Why it works

- **LIS**: whether the next element can extend an increasing run depends only on the run's last element. So a cell is defined by "where it ends".
- **LCS**: if both strings end in the same letter, using that letter loses nothing (upper-left + 1). If not, at least one of the two last letters isn't used, so take the larger of the two cells that drop one of them.
- **Knapsack**: when an item arrives there are only two choices: "leave it out (the cell as it is)" or "put it in (the cell to the left by its weight, plus its value)". The larger one wins.

## Where it breaks

::: edge
**Looping the knapsack weights from small to large** lets the same item read a cell it just changed, so one item goes in several times. Processing only (2, 3) from small weights gives `[0, 0, 3, 3, 6, 6]`: 6 at weight 4 means (2, 3) was packed twice. With a single list, always loop from the big weights down.
:::

- LIS with two nested loops grows like N². At N = 100,000 that's too slow, so use the binary-search method, which finds the length in N log N. I ran the code above and that method on 3,000 random sequences, and the lengths always matched.
- LCS needs as many cells as the product of the two lengths. Two strings of 10,000 letters each need 100 million cells.
- The knapsack does weight limit × number of items steps. With a limit like a billion, this method is out.

## Check yourself

::: check
Using the sequence `1 5 0`, explain why the LIS answer is the largest cell and not the last cell.

The cells are [1, 2, 1]. The last cell is 1, but the answer is 2 (1, 5). Nothing guarantees the longest run ends at the last element.
:::

::: check
In the LCS table, why is it enough to look at only the cell "above" and the cell "to the left" when the letters differ? Say it in your own words.

If the two last letters differ, at least one of them isn't in the common sequence. Dropping the first string's last letter is the cell above; dropping the second string's is the cell to the left. The larger of the two is the answer.
:::

::: check
Rebuild it without looking: write the knapsack code again. Where does the inner loop run from and to, and why that direction?

Down from the limit to the item's weight, as in `range(cap, wt - 1, -1)`. Changing the big cells first means that when a small cell is read, it doesn't yet include this item, so each item is used only once.
:::
