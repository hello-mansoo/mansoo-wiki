---
{
  "title": "Machine learning",
  "summary": "People choose the shape of the rule; example data chooses the numbers inside it."
}
---
## Why bother?

Could a person write every rule a spam filter needs, one by one?

"Contains *free*: spam." "Contains *winner*: spam." The list never ends, and senders learn to dodge it.

Machine learning turns this around. People decide only **the shape of the rule** and **how to measure being wrong**. Example data picks the numbers that go inside the shape. Large language models (LLMs) work the same way; the shape is far bigger (billions of numbers) and the data is text.

## Names first

- **Machine learning**: choosing the numbers inside a rule from data instead of writing them by hand.
- **Model**: a rule that turns an input into an output. On this page it is one line, y = w × x.
- **Parameter**: a number inside the model that training decides. Here there is just w, also called a weight.
- **Training**: looking at data to choose the parameters.
- **Loss**: a number for how wrong the model is. Here we use the mean squared error (MSE): square each "prediction − answer" and take the average.
- **Supervised learning**: learning from inputs paired with answers (labels). Finding structure without answers is unsupervised learning.
- **Training set · test set**: the data used to choose the parameters, and the data used only afterwards to grade the choice.
- **Generalization**: doing well on new inputs that were not used in training. Fitting the training data but failing on new data is **overfitting**.

The Deep Learning textbook (§5.1) quotes Mitchell (1997): "A program learns if its performance P at task T improves with experience E." Below, T is guessing weights, E is the three training pairs, and P is the error.

Think of exams: the training set is past papers, the test set is the real exam. A student who memorized the past answers (overfitting) gets stuck on a new question.

## Step by step

Let's guess the total weight y (kg) from the number of parcels x. Call the weight of one parcel w; the model is y = w × x. The scale is a little noisy, so the numbers are not perfectly round.

| Set | x (parcels) | y (weight) |
|---|---|---|
| training | 1 | 2.1 |
| training | 2 | 3.9 |
| training | 3 | 6.2 |
| test (hidden) | 4 | 8.1 |

We don't know w yet. The candidates are 1.0, 1.5, 2.0 and 2.5. One rule: **measure each candidate's mean squared error on the training set and keep the smallest.** The test set comes out only after the choice is made.

By hand, candidate 2.0 predicts 2, 4, 6, so the errors are −0.1, 0.1, −0.2. Squared: 0.01, 0.01, 0.04; average **0.02**.

::: sketch
```json
{"caption": "Measure the training error of each candidate w, pick the smallest, then test on the hidden point", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "start", "add": [{"id": "ax", "type": "line", "x": 72, "y": 340, "x2": 342, "y2": 340}, {"id": "ay", "type": "line", "x": 72, "y": 340, "x2": 72, "y2": 56}, {"id": "axl", "type": "text", "x": 150, "y": 394, "label": "boxes x", "size": 18}, {"id": "ayl", "type": "text", "x": 22, "y": 36, "label": "weight y (kg)", "size": 18}, {"id": "tx1", "type": "text", "x": 129, "y": 356, "label": "1", "size": 18}, {"id": "tx2", "type": "text", "x": 191, "y": 356, "label": "2", "size": 18}, {"id": "tx3", "type": "text", "x": 253, "y": 356, "label": "3", "size": 18}, {"id": "tx4", "type": "text", "x": 315, "y": 356, "label": "4", "size": 18}, {"id": "ty2", "type": "text", "x": 40, "y": 288, "label": "2", "size": 18}, {"id": "ty4", "type": "text", "x": 40, "y": 236, "label": "4", "size": 18}, {"id": "ty6", "type": "text", "x": 40, "y": 184, "label": "6", "size": 18}, {"id": "ty8", "type": "text", "x": 40, "y": 132, "label": "8", "size": 18}, {"id": "pt0", "type": "circle", "x": 134, "y": 285.4, "r": 7, "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 196, "y": 238.6, "r": 7, "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 258, "y": 178.8, "r": 7, "fill": "solid"}, {"id": "hid", "type": "circle", "x": 320, "y": 129.4, "r": 7, "tone": "gray", "fill": "hachure"}, {"id": "hidl", "type": "text", "x": 212, "y": 95.4, "label": "x = 4 (hidden)", "tone": "gray", "size": 18}, {"id": "th0", "type": "text", "x": 392, "y": 76, "label": "candidate w", "size": 18}, {"id": "th1", "type": "text", "x": 500, "y": 76, "label": "error", "size": 18}, {"id": "tw0", "type": "text", "x": 406, "y": 116, "label": "1.0", "size": 20}, {"id": "te0", "type": "text", "x": 500, "y": 116, "label": "?", "size": 20}, {"id": "tw1", "type": "text", "x": 406, "y": 156, "label": "1.5", "size": 20}, {"id": "te1", "type": "text", "x": 500, "y": 156, "label": "?", "size": 20}, {"id": "tw2", "type": "text", "x": 406, "y": 196, "label": "2.0", "size": 20}, {"id": "te2", "type": "text", "x": 500, "y": 196, "label": "?", "size": 20}, {"id": "tw3", "type": "text", "x": 406, "y": 236, "label": "2.5", "size": 20}, {"id": "te3", "type": "text", "x": 500, "y": 236, "label": "?", "size": 20}], "note": "Three training points. Scale noise keeps them off a single straight line. The gray point (x = 4) is ==held back for testing==, so it is not used while choosing.", "guess": {"ask": "Is the line for candidate 1.0 above or below the points?", "choices": ["above", "below", "through them"], "answer": ["below"]}}, {"title": "candidate 1.0", "add": [{"id": "tw0", "type": "text", "x": 406, "y": 116, "label": "1.0", "tone": "red", "size": 20}, {"id": "te0", "type": "text", "x": 500, "y": 116, "label": "5.020", "tone": "red", "size": 20}, {"id": "mline", "type": "line", "x": 72, "y": 340, "x2": 338.6, "y2": 228.2, "tone": "blue"}, {"id": "res0", "type": "line", "x": 134, "y": 285.4, "x2": 134, "y2": 314.0, "tone": "red"}, {"id": "res1", "type": "line", "x": 196, "y": 238.6, "x2": 196, "y2": 288.0, "tone": "red"}, {"id": "res2", "type": "line", "x": 258, "y": 178.8, "x2": 258, "y2": 262.0, "tone": "red"}], "note": "Candidate **1.0**. The line runs well below the points, so the red errors are long. Errors −1.1, −1.9, −3.2, squared and averaged, give a training error of ==5.020==."}, {"title": "candidate 1.5", "add": [{"id": "tw0", "type": "text", "x": 406, "y": 116, "label": "1.0", "size": 20}, {"id": "te0", "type": "text", "x": 500, "y": 116, "label": "5.020", "size": 20}, {"id": "tw1", "type": "text", "x": 406, "y": 156, "label": "1.5", "tone": "red", "size": 20}, {"id": "te1", "type": "text", "x": 500, "y": 156, "label": "1.353", "tone": "red", "size": 20}, {"id": "mline", "type": "line", "x": 72, "y": 340, "x2": 338.6, "y2": 172.3, "tone": "blue"}, {"id": "res0", "type": "line", "x": 134, "y": 285.4, "x2": 134, "y2": 301.0, "tone": "red"}, {"id": "res1", "type": "line", "x": 196, "y": 238.6, "x2": 196, "y2": 262.0, "tone": "red"}, {"id": "res2", "type": "line", "x": 258, "y": 178.8, "x2": 258, "y2": 223.0, "tone": "red"}], "note": "Candidate **1.5**. The line moves closer, the errors shrink to −0.6, −0.9, −1.7, and the training error is ==1.353==.", "guess": {"ask": "What is the training error for candidate 2.0?", "choices": ["0.020", "0.200", "1.020"], "answer": ["0.020"]}}, {"title": "candidate 2.0", "add": [{"id": "tw1", "type": "text", "x": 406, "y": 156, "label": "1.5", "size": 20}, {"id": "te1", "type": "text", "x": 500, "y": 156, "label": "1.353", "size": 20}, {"id": "tw2", "type": "text", "x": 406, "y": 196, "label": "2.0", "tone": "red", "size": 20}, {"id": "te2", "type": "text", "x": 500, "y": 196, "label": "0.020", "tone": "red", "size": 20}, {"id": "mline", "type": "line", "x": 72, "y": 340, "x2": 332.4, "y2": 121.6, "tone": "blue"}, {"id": "res0", "type": "line", "x": 134, "y": 285.4, "x2": 134, "y2": 288.0, "tone": "red"}, {"id": "res1", "type": "line", "x": 196, "y": 238.6, "x2": 196, "y2": 236.0, "tone": "red"}, {"id": "res2", "type": "line", "x": 258, "y": 178.8, "x2": 258, "y2": 184.0, "tone": "red"}], "note": "Candidate **2.0**. The errors are only −0.1, 0.1, −0.2, so the red lines almost vanish. Training error ==0.020==."}, {"title": "candidate 2.5", "add": [{"id": "tw2", "type": "text", "x": 406, "y": 196, "label": "2.0", "size": 20}, {"id": "te2", "type": "text", "x": 500, "y": 196, "label": "0.020", "size": 20}, {"id": "tw3", "type": "text", "x": 406, "y": 236, "label": "2.5", "tone": "red", "size": 20}, {"id": "te3", "type": "text", "x": 500, "y": 236, "label": "1.020", "tone": "red", "size": 20}, {"id": "mline", "type": "line", "x": 72, "y": 340, "x2": 280.3, "y2": 121.6, "tone": "blue"}, {"id": "res0", "type": "line", "x": 134, "y": 285.4, "x2": 134, "y2": 275.0, "tone": "red"}, {"id": "res1", "type": "line", "x": 196, "y": 238.6, "x2": 196, "y2": 210.0, "tone": "red"}, {"id": "res2", "type": "line", "x": 258, "y": 178.8, "x2": 258, "y2": 145.0, "tone": "red"}], "note": "Candidate **2.5**. Now the line passes above the points and every error is positive: 0.4, 1.1, 1.3. Squaring punishes either sign: ==1.020==.", "guess": {"ask": "Which candidate gets picked?", "choices": ["1.0", "1.5", "2.0", "2.5"], "answer": ["2.0"]}}, {"title": "pick", "remove": ["res0", "res1", "res2"], "add": [{"id": "tw3", "type": "text", "x": 406, "y": 236, "label": "2.5", "size": 20}, {"id": "te3", "type": "text", "x": 500, "y": 236, "label": "1.020", "size": 20}, {"id": "pick", "type": "box", "x": 382, "y": 178, "w": 226, "h": 36, "tone": "blue"}, {"id": "mline", "type": "line", "x": 72, "y": 340, "x2": 332.4, "y2": 121.6, "tone": "blue"}], "note": "Pick the smallest training error: **w = 2.0**. Training ends here. The hidden point still has not been looked at.", "guess": {"ask": "What does it predict for the hidden x = 4?", "choices": ["8.0", "8.1", "10.0"], "answer": ["8.0"]}}, {"title": "test on the hidden point", "add": [{"id": "hidl", "type": "text", "x": 220, "y": 95.4, "label": "actual 8.1", "tone": "gray", "size": 18}, {"id": "pred", "type": "circle", "x": 320, "y": 132.0, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "s1", "type": "text", "x": 386, "y": 292, "label": "x = 4: predict 8.0", "tone": "blue", "size": 20}, {"id": "s2", "type": "text", "x": 386, "y": 326, "label": "actual 8.1 · error 0.01", "tone": "blue", "size": 18}, {"id": "s3", "type": "text", "x": 386, "y": 362, "label": "memorizing: no answer", "tone": "red", "size": 18}], "note": "Only now do we bring out the hidden point. Prediction **8.0**, actual 8.1, so the test error is ==0.01==. The memorizing approach never saw x = 4, so it has no answer."}]}
```
:::

Black circles are training data, the blue line is the current candidate's prediction, and red vertical lines are each point's error. The table on the right collects each candidate's training error. The gray dot is the test point, kept hidden until the end.

Here is the same thing in code.

```python
train = [(1, 2.1), (2, 3.9), (3, 6.2)]   # (parcels, weight) training data
test = [(4, 8.1)]                        # not looked at while choosing

def mse(w, data):                        # mean squared error
    return sum((w * x - y) ** 2 for x, y in data) / len(data)

candidates = [1.0, 1.5, 2.0, 2.5]
for w in candidates:
    print(f"w={w}: training error {mse(w, train):.3f}")

best = min(candidates, key=lambda w: mse(w, train))
print("chosen w:", best)
print("x=4 prediction:", best * 4, "actual:", test[0][1], "test error:", round(mse(best, test), 3))

memo = dict(train)                       # just memorize the table
print("memorizing x=2:", memo.get(2), "x=4:", memo.get(4, "unknown"))
```

Output

```text
w=1.0: training error 5.020
w=1.5: training error 1.353
w=2.0: training error 0.020
w=2.5: training error 1.020
chosen w: 2.0
x=4 prediction: 8.0 actual: 8.1 test error: 0.01
memorizing x=2: 3.9 x=4: unknown
```

The choice is **w = 2.0**. On the hidden x = 4 it predicts 8.0, only 0.1 away from the real 8.1. Memorizing the table scores zero error on the training data but has no answer for the unseen x = 4.

## Why it works

1. Because of the scale noise, no w passes exactly through all three points. So we pick the one that is "least wrong".
2. The loss function defines "least wrong". Squaring stops + and − errors from cancelling, and punishes big errors more.
3. Training error also rewards memorizing. Only data left out of the choice (the test set) tells you about generalization.
4. Because the shape (y = w × x) is narrow, choosing a single number is enough to answer a new input. Memorizing has no shape.

## Where it breaks

- **Trying every candidate**: it worked because there is one parameter. With k parameters and 10 candidates each, you'd measure 10 multiplied by itself k times. That is why we use gradient descent.
- **The wrong shape**: if a fixed cart weight b is really added (y = w × x + b), no amount of data lets w alone fit it.
- **Inputs outside what was seen**: a rule learned on 1–3 parcels is not guaranteed for 100 parcels.
- **Skewed data**: collect only heavy parcels and w comes out heavy.
- **Correlation vs. causation**: the model finds patterns that move together; it does not tell you the cause.

## Compared with

:::: compare
::: col
**Ordinary programming**

```python
def predict(x):
    return 2.0 * x   # a person wrote 2.0
```
:::
::: col
**Machine learning**

```python
w = min(candidates, key=lambda w: mse(w, train))
predict = lambda x: w * x   # the data chose w
```
:::
::::

The code has the same shape. Only who sets the constant differs. In an LLM there are billions of such constants, and gradient descent chooses them.

::: fold
**If you know JavaScript**

Writing `const predict = (x) => 2.0 * x;` with 2.0 typed in is ordinary programming. Machine learning leaves that slot empty and picks the candidate with the smallest error, much like a `reduce`.

```javascript
const train = [[1, 2.1], [2, 3.9], [3, 6.2]];
const mse = (w) => train.reduce((s, [x, y]) => s + (w * x - y) ** 2, 0) / train.length;
const best = [1.0, 1.5, 2.0, 2.5].reduce((a, b) => (mse(b) < mse(a) ? b : a));
console.log(best, mse(best).toFixed(3));
```

Output

```text
2 0.020
```

Python prints 2.0 as `2.0`; JavaScript prints a number with nothing after the decimal point as `2`. The value is the same.
:::

## Check yourself

::: check
"Memorizing" has zero training error. Why is it still a bad model? Use the word generalization.

It is right only on the training data and cannot answer a new input (x = 4). A model exists to be right on new inputs (generalization), so zero training error alone is worthless.
:::

::: check
If the candidates were 1.9, 2.0 and 2.1, which would win? Work it out.

Training errors are 0.1 for 1.9, 0.02 for 2.0 and about 0.033 for 2.1, so 2.0 wins. The best value without a candidate list is "sum of x × y ÷ sum of x²" = 28.5 ÷ 14 ≈ 2.036, with an error of about 0.014.
:::

::: check
For a spam filter, what are Mitchell's T, P and E?

T is sorting mail into spam and not spam, P is the share of new mail sorted correctly, and E is a pile of mail people have already marked as spam or not.
:::
