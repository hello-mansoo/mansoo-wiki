---
{
  "title": "Neural networks and the perceptron",
  "summary": "Stack weighted sums and bending functions in layers, and you can express rules that no single straight line can split."
}
---
## Why bother?

Picture a stairway light with a switch at the top and one at the bottom. You want the light on when exactly one switch is up. Can you mimic that rule with nothing but multiplying and adding?

The y = w × x from the machine learning page fits only straight-line relationships. Real rules are often bent, like "1 when exactly one of the two is true". A neural network stacks a small part, **weighted sum → bend**, in layers, and that lets it express such rules. Most of a large language model's (LLM's) billions of parameters are weights in parts like this.

## Names first

- **Neural network**: a model made of weighted sums and activation functions joined layer after layer.
- **Weighted sum**: multiply each input by its weight, add them up, then add a bias. With two inputs, z = w1·x1 + w2·x2 + b.
- **Activation function**: a function that bends the weighted sum. The step function gives 1 if z is above 0 and 0 otherwise. ReLU (Rectified Linear Unit) is max(0, z): it just cuts negatives to 0.
- **Perceptron**: a model with one weighted sum and one step function (Rosenblatt, 1958).
- **Perceptron learning rule**: when wrong, set w ← w + (answer − prediction) × x and b ← b + (answer − prediction); when right, change nothing. The arrow means "take the value on the right as the new value".
- **Epoch**: one full pass over the training data.
- **Hidden layer**: a layer between input and output. A network with hidden layers is a multi-layer perceptron (MLP).
- **Forward pass**: computing the layers in order, from input to output.

A perceptron is like laying a ruler on paper and drawing one straight line. A hidden layer folds the paper first.

## Step by step

We look at two rules that take two inputs (0 or 1) and give 0 or 1. AND is 1 only when both are 1. XOR (exclusive or) is 1 when exactly one is 1. The stairway light is XOR.

| Input (x1, x2) | (0, 0) | (0, 1) | (1, 0) | (1, 1) |
|---|---|---|---|---|
| AND | 0 | 0 | 0 | 1 |
| XOR | 0 | 1 | 1 | 0 |

The perceptron starts at w = [0, 0], b = 0. One rule: **feed the four inputs in order and fix w and b with the learning rule every time it is wrong.** Its decision boundary is the line w1·x1 + w2·x2 + b = 0.

::: sketch
```json
{"caption": "The perceptron's line moves each epoch until it splits AND; XOR splits only after a hidden layer folds it", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "AND: start", "add": [{"id": "axx", "type": "line", "x": 40.0, "y": 322.5, "x2": 415.0, "y2": 322.5, "tone": "gray"}, {"id": "axy", "type": "line", "x": 127.5, "y": 410.0, "x2": 127.5, "y2": 47.5, "tone": "gray"}, {"id": "axxl", "type": "text", "x": 385.0, "y": 344.5, "label": "x1", "size": 18}, {"id": "axyl", "type": "text", "x": 137.5, "y": 51.5, "label": "x2", "size": 18}, {"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 252.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt3", "type": "circle", "x": 252.5, "y": 197.5, "r": 15, "label": "1", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pn", "type": "text", "x": 440, "y": 56, "label": "AND", "size": 24}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [0, 0], b = 0", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "before training", "size": 20}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "no line → all 0", "size": 18}], "note": "AND is 1 only at (1, 1). With w and b all 0 the weighted sum is always 0, and the step function gives 1 ==only above 0==, so all four points are predicted 0. Only (1, 1) is wrong.", "guess": {"ask": "What is w after epoch 1?", "choices": ["[0, 1]", "[1, 1]", "[2, 1]"], "answer": ["[1, 1]"]}}, {"title": "AND: epoch 1", "remove": ["px0"], "add": [{"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 252.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt3", "type": "circle", "x": 252.5, "y": 197.5, "r": 15, "label": "1", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [1, 1], b = 1", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "epoch 1: 1 wrong", "size": 20}, {"id": "bnd", "type": "line", "x": 40.0, "y": 360.0, "x2": 90.0, "y2": 410.0}, {"id": "side", "type": "arrow", "x": 87.5, "y": 407.5, "x2": 120.0, "y2": 375.0}, {"id": "sidel", "type": "text", "x": 128.0, "y": 375.0, "label": "1 side", "size": 18}], "note": "It missed (1, 1), so w and b each gained 1 (**w = [1, 1], b = 1**). Now every weighted sum is above 0, the line is pushed into the bottom-left corner, and ==all four points are predicted 1==."}, {"title": "AND: epoch 2", "add": [{"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [2, 1], b = 0", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "epoch 2: 3 wrong", "size": 20}, {"id": "bnd", "type": "line", "x": 40.0, "y": 147.5, "x2": 171.2, "y2": 410.0}, {"id": "side", "type": "arrow", "x": 46.6, "y": 160.6, "x2": 87.7, "y2": 140.0}, {"id": "sidel", "type": "text", "x": 95.7, "y": 140.0, "label": "1 side", "size": 18}], "note": "This epoch fixed 3 mistakes, giving **w = [2, 1], b = 0**. The line passes through (0, 0). A point on the line has a weighted sum of 0, so it is predicted 0."}, {"title": "AND: epoch 3", "add": [{"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [2, 1], b = −1", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "epoch 3: 3 wrong", "size": 20}, {"id": "bnd", "type": "line", "x": 233.7, "y": 410.0, "x2": 52.5, "y2": 47.5}, {"id": "side", "type": "arrow", "x": 97.8, "y": 138.1, "x2": 138.9, "y2": 117.5}, {"id": "sidel", "type": "text", "x": 146.9, "y": 117.5, "label": "1 side", "size": 18}], "note": "**b = −1** shifts the line up and right. (0, 1) sits on the line, so it is correctly 0; (1, 0) is still wrongly 1."}, {"title": "AND: epoch 4", "add": [{"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [2, 2], b = −1", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "epoch 4: 2 wrong", "size": 20}, {"id": "bnd", "type": "line", "x": 40.0, "y": 172.5, "x2": 277.5, "y2": 410.0}, {"id": "side", "type": "arrow", "x": 265.6, "y": 398.1, "x2": 298.1, "y2": 365.6}, {"id": "sidel", "type": "text", "x": 306.1, "y": 365.6, "label": "1 side", "size": 18}], "note": "**w = [2, 2], b = −1**. The line tilts, and now (0, 1) and (1, 0) are both wrong. This epoch had 2 mistakes.", "guess": {"ask": "After epoch 5, how many points are predicted wrong?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "AND: epochs 5-6", "add": [{"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 252.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [2, 1], b = −2", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "epoch 5: 1 wrong", "size": 20}, {"id": "bnd", "type": "line", "x": 296.2, "y": 410.0, "x2": 115.0, "y2": 47.5}, {"id": "side", "type": "arrow", "x": 154.9, "y": 127.2, "x2": 196.0, "y2": 106.6}, {"id": "sidel", "type": "text", "x": 204.0, "y": 106.6, "label": "1 side", "size": 18}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "epoch 6: 0 wrong", "tone": "blue", "size": 18}, {"id": "px1", "type": "text", "x": 440, "y": 232, "label": "→ training stops", "tone": "blue", "size": 18}], "note": "At **w = [2, 1], b = −2** ==all four points are right==. (1, 0) sits on the line, so it is 0. Epoch 6 makes no mistakes, so training stops.", "guess": {"ask": "Will the same rule stop on XOR?", "choices": ["it stops", "it never stops"], "answer": ["it never stops"]}}, {"title": "XOR: epoch 4", "remove": ["px1"], "add": [{"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "1", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 252.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt3", "type": "circle", "x": 252.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pn", "type": "text", "x": 440, "y": 56, "label": "XOR", "size": 24}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [−1, 0], b = 1", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "epoch 4: 4 wrong", "size": 20}, {"id": "bnd", "type": "line", "x": 252.5, "y": 410.0, "x2": 252.5, "y2": 47.5}, {"id": "side", "type": "arrow", "x": 252.5, "y": 123.6, "x2": 206.5, "y2": 123.6}, {"id": "sidel", "type": "text", "x": 137.6, "y": 123.6, "label": "1 side", "size": 18}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "this line: 2 wrong", "tone": "red", "size": 18}], "note": "On XOR the same rule makes 2, 3, 4, 4 mistakes per epoch. Even the current line (**w = [−1, 0], b = 1**) leaves two points red. The 1s and 0s ==sit on opposite diagonals==, so no straight line can split them.", "guess": {"ask": "Where does (0, 1) go after the hidden layer?", "choices": ["(0, 1)", "(1, 0)", "(2, 1)"], "answer": ["(1, 0)"]}}, {"title": "the hidden layer folds", "remove": ["bnd", "side", "sidel"], "add": [{"id": "axxl", "type": "text", "x": 385.0, "y": 344.5, "label": "h1", "size": 18}, {"id": "axyl", "type": "text", "x": 137.5, "y": 51.5, "label": "h2", "size": 18}, {"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 236.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 268.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "fill": "solid"}, {"id": "pt3", "type": "circle", "x": 377.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "fill": "solid"}, {"id": "mv1", "type": "arrow", "x": 127.5, "y": 197.5, "x2": 224.7, "y2": 308.9, "tone": "gray"}, {"id": "mv3", "type": "arrow", "x": 252.5, "y": 197.5, "x2": 359.5, "y2": 197.5, "tone": "gray"}, {"id": "pn", "type": "text", "x": 440, "y": 56, "label": "hidden layer", "size": 24}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "h1 = ReLU(x1+x2)", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "h2 = ReLU(x1+x2−1)", "size": 20}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "(0,1), (1,0) → (1, 0)", "size": 18}, {"id": "px1", "type": "text", "x": 440, "y": 232, "label": "(1,1) → (2, 1)", "size": 18}], "note": "The hidden layer moves the points. Across is h1 = ReLU(x1 + x2), up is h2 = ReLU(x1 + x2 − 1). **(0, 1) and (1, 0) land on the same spot, (1, 0)**, and (1, 1) moves to (2, 1). The two stacked points are drawn slightly apart so you can see both."}, {"title": "the output layer splits", "remove": ["mv1", "mv3", "px1"], "add": [{"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "fill": "solid", "tone": "blue"}, {"id": "pt1", "type": "circle", "x": 236.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "fill": "solid", "tone": "blue"}, {"id": "pt2", "type": "circle", "x": 268.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "fill": "solid", "tone": "blue"}, {"id": "pt3", "type": "circle", "x": 377.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "fill": "solid", "tone": "blue"}, {"id": "bnd", "type": "line", "x": 40.0, "y": 397.5, "x2": 415.0, "y2": 210.0}, {"id": "side", "type": "arrow", "x": 88.8, "y": 373.1, "x2": 109.4, "y2": 414.2}, {"id": "sidel", "type": "text", "x": 117.4, "y": 414.2, "label": "1 side", "size": 18}, {"id": "pn", "type": "text", "x": 440, "y": 56, "label": "output layer", "size": 24}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "y = h1 − 2·h2", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "outputs 0, 1, 1, 0", "size": 20}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "one line separates them", "tone": "blue", "size": 18}], "note": "The output y = h1 − 2·h2 is 0, 1, 1, 0 for the four inputs. A line at 0.5 ==now splits the 1s from the 0s==. Fold the paper first, then use the ruler."}]}
```
:::

The number in each circle is the answer. Blue means the current line gets that point right, red means wrong. The arrow shows which side of the line means 1. A point sitting on the line has z = 0, so it is predicted 0.

Here it is in code.

```python
def step(z):                     # step activation: 1 if above 0
    return 1 if z > 0 else 0

def train_perceptron(data, epochs):
    w, b = [0, 0], 0             # start: weights 0, bias 0
    for epoch in range(1, epochs + 1):
        mistakes = 0
        for (x1, x2), y in data:
            pred = step(w[0] * x1 + w[1] * x2 + b)
            err = y - pred       # 0 if right, +1 or -1 if wrong
            if err:
                mistakes += 1
                w = [w[0] + err * x1, w[1] + err * x2]
                b = b + err
        print(f"  epoch {epoch}: {mistakes} wrong, w={w}, b={b}")
        if mistakes == 0:
            break

AND = [((0, 0), 0), ((0, 1), 0), ((1, 0), 0), ((1, 1), 1)]
XOR = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
print("AND"); train_perceptron(AND, 10)
print("XOR"); train_perceptron(XOR, 4)
```

Output

```text
AND
  epoch 1: 1 wrong, w=[1, 1], b=1
  epoch 2: 3 wrong, w=[2, 1], b=0
  epoch 3: 3 wrong, w=[2, 1], b=-1
  epoch 4: 2 wrong, w=[2, 2], b=-1
  epoch 5: 1 wrong, w=[2, 1], b=-2
  epoch 6: 0 wrong, w=[2, 1], b=-2
XOR
  epoch 1: 2 wrong, w=[-1, 0], b=0
  epoch 2: 3 wrong, w=[-1, 0], b=1
  epoch 3: 4 wrong, w=[-1, 0], b=1
  epoch 4: 4 wrong, w=[-1, 0], b=1
```

AND stops at epoch 6. For XOR, running the same code for 1,000 epochs never brought one epoch's mistakes below 2.

Add one hidden layer and XOR is solved. The weights below are the solution given in the Deep Learning textbook, §6.1.

```python
def relu(z):
    return max(0, z)

W = [[1, 1], [1, 1]]   # 2 inputs → 2 hidden
c = [0, -1]
w = [1, -2]            # 2 hidden → 1 output
b = 0

for x1, x2 in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    z = [x1 * W[0][j] + x2 * W[1][j] + c[j] for j in range(2)]  # weighted sums
    h = [relu(v) for v in z]                                     # activation
    y = h[0] * w[0] + h[1] * w[1] + b
    print(f"input ({x1},{x2}) → sums {z} → ReLU {h} → output {y}")
```

Output

```text
input (0,0) → sums [0, -1] → ReLU [0, 0] → output 0
input (0,1) → sums [1, 0] → ReLU [1, 0] → output 1
input (1,0) → sums [1, 0] → ReLU [1, 0] → output 1
input (1,1) → sums [2, 1] → ReLU [2, 1] → output 0
```

## Why it works

1. A perceptron's decision boundary, w1·x1 + w2·x2 + b = 0, is **one straight line** on the plane.
2. XOR's 1-points (0, 1), (1, 0) and 0-points (0, 0), (1, 1) sit on opposite diagonals. No straight line splits them into two groups, so the rule keeps fixing forever.
3. The hidden layer moves the points. (0, 1) and (1, 0) land on the same spot, (1, 0), and (1, 1) moves to (2, 1). The output layer multiplies the second unit by −2, pulling (1, 1)'s output down to 2 − 2 = 0. Fold the paper, then draw the line.
4. Without an activation function, stacking layers is pointless. Like 3 × (2 × x) = 6 × x, two straight-line functions in a row make one straight-line function.

## Where it breaks

- **When the perceptron rule stops**: only on data a straight line can split. Minsky and Papert (1969) laid out limits like XOR.
- **Choosing hidden weights**: the solution above was set by hand in the textbook. The step function's slope is 0 almost everywhere, so hidden layers can't learn from slopes. In practice we use functions like ReLU and learn with gradient descent and backpropagation.
- **Where ReLU is 0**: when the weighted sum is negative, both the output and the slope are 0. A unit that is negative for every input stops learning.

::: fold
**If you know JavaScript**

ReLU is one line, `Math.max(0, z)`. A layer is a `map` that gives each unit its weighted sum, built from `reduce`-style multiply-and-add. Here is the XOR network, shortened.

```javascript
const relu = (z) => Math.max(0, z);
for (const [x1, x2] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
  const h = [relu(x1 + x2), relu(x1 + x2 - 1)];   // two hidden units
  console.log(x1, x2, "→", h[0] - 2 * h[1]);
}
```

Output

```text
0 0 → 0
0 1 → 1
1 0 → 1
1 1 → 0
```
:::

## Check yourself

::: check
Explain, using the word "line", why a perceptron can never get XOR right.

Its decision boundary is a single straight line, and XOR's 1-points and 0-points sit on opposite diagonals, so no line splits them into two groups.
:::

::: check
If you drop ReLU from the XOR network and use the weighted sums directly, which input goes wrong?

(1, 1) still has hidden values [2, 1] and output 0. But (0, 0) now has hidden values [0, −1], so the output is 0×1 + (−1)×(−2) = 2. Without ReLU cutting −1 to 0, (0, 0) is wrong.
:::

::: check
Without looking, trace epoch 1 of the AND perceptron by hand. Where is the first mistake?

(0, 0), (0, 1) and (1, 0) have weighted sum 0, so they are predicted 0, which is right. (1, 1) is predicted 0 but the answer is 1, the first mistake. So w becomes [1, 1] and b becomes 1.
:::
