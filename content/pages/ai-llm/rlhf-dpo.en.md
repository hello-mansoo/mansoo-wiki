---
{
  "title": "RLHF · reward model · DPO (preference optimization)",
  "summary": "Use people's 'this answer is better' comparisons to train a reward model and do reinforcement learning (RLHF), or learn from them directly (DPO)."
}
---
## Why bother?

Which is easier: writing a good answer from scratch, or picking the better of two answers? Picking, by far. And a pick also says "this one is worse", which supervised fine-tuning (SFT) can't use, since it only imitates one model answer.

InstructGPT (Ouyang et al., 2022) refined models with this kind of comparison data, and reports that in human evaluations people preferred the answers of the 1.3-billion-parameter InstructGPT to those of the 175-billion-parameter GPT-3 (Abstract). **RLHF (Reinforcement Learning from Human Feedback)** and **DPO (Direct Preference Optimization)** are two ways to put this comparison information into a model.

## Names first

- **Preference data**: for one prompt x, a pair of answers: the one a person picked (y_w, "win") and the one they didn't (y_l, "lose").
- **Reward model (RM)**: a model that takes (prompt, answer) and gives one score r.
- **Sigmoid σ**: the function 1/(1 + e^−z), which turns a real number z into a value between 0 and 1. e is the base of the natural log, about 2.718.
- **Bradley-Terry model**: the assumption that "the probability the picked answer wins = σ(r_w − r_l)".
- **PPO (Proximal Policy Optimization)**: the reinforcement learning method InstructGPT used. It nudges the model (the policy) toward higher reward, a little at a time.
- **Reference model (π_ref)**: a model held fixed for comparison, usually the SFT model. The model being trained is written π.
- **KL penalty**: points taken off when the model in training drifts too far from the reference model. β sets its strength.

Think of the reward model as a scorer that studied a panel of judges who only ever said "this dish beats that one", until it learned to give every dish a score.

## Step by step

**RLHF (InstructGPT §3.1).** Two steps follow step 1, SFT.

- Step 2: labelers rank 4 to 9 answers to a prompt; the rankings are broken into pairwise comparisons to train the reward model. The loss is −log σ(r(x, y_w) − r(x, y_l)) (Eq. 1). The reward-model data has about 33 thousand training prompts (§3.2).
- Step 3: using the reward model's score as the reward, the SFT model is trained with PPO. A per-token KL penalty from the SFT model is added so the policy can't just exploit holes in the reward model (§3.5). The PPO data is about 31 thousand API prompts.

**DPO (Rafailov et al., 2023).** No separate reward model: the language model is trained straight from preference pairs. The loss is (Eq. 7):

`−log σ( β · [ (log π(y_w|x) − log π_ref(y_w|x)) − (log π(y_l|x) − log π_ref(y_l|x)) ] )`

In words: take "how much the chosen answer's probability rose versus the reference model", subtract "how much the rejected answer's rose"; the bigger that is, the smaller the loss. The paper says this solves the same problem as RLHF with "a simple classification loss", with no need to sample from the language model during training (Abstract).

We start with one preference pair and the log-probabilities the reference model gave the two answers. Let's follow the loss as the policy's log-probabilities change.

::: sketch
```json
{"caption": "The DPO loss (β = 0.1) on one preference pair as the policy's log-probabilities change", "kind": "frames", "width": 820, "height": 470, "frames": [{"title": "preference pair", "add": [{"id": "px", "type": "text", "x": 24, "y": 40, "label": "prompt x: describe a cat in one line", "size": 20}, {"id": "yw", "type": "box", "x": 24, "y": 70, "w": 640, "h": 48, "label": "y_w (chosen): a soft-furred animal that loves naps", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "yl", "type": "box", "x": 24, "y": 136, "w": 640, "h": 48, "label": "y_l (rejected): I don't know", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "pn", "type": "text", "x": 24, "y": 230, "label": "a person picked y_w over y_l", "size": 19}], "note": "One pair of preference data: two answers to the same prompt, and a person picked **y_w**. DPO trains the language model directly from this comparison alone."}, {"title": "reference model", "remove": ["yw", "yl", "pn"], "add": [{"id": "hc0", "type": "text", "x": 250, "y": 74, "label": "reference", "size": 18}, {"id": "hr0", "type": "text", "x": 24, "y": 136, "label": "chosen y_w", "tone": "blue", "size": 19}, {"id": "hr1", "type": "text", "x": 24, "y": 196, "label": "rejected y_l", "tone": "gray", "size": 19}, {"id": "hlog", "type": "text", "x": 24, "y": 74, "label": "log-prob", "size": 18}, {"id": "ref0", "type": "box", "x": 250, "y": 116, "w": 112, "h": 40, "label": "−12", "size": 19}, {"id": "ref1", "type": "box", "x": 250, "y": 176, "w": 112, "h": 40, "label": "−11", "size": 19}, {"id": "rn", "type": "text", "x": 24, "y": 262, "label": "the reference (SFT) model gives the", "size": 19}, {"id": "rn2", "type": "text", "x": 24, "y": 296, "label": "rejected answer a bit more (−11 > −12)", "size": 19}, {"id": "rb", "type": "text", "x": 24, "y": 350, "label": "β = 0.1", "size": 19}], "note": "The reference model (usually the SFT model) gives the two answers log-probabilities −12 and −11. It actually finds ==the rejected answer slightly more== likely. We set β to 0.1.", "guess": {"ask": "If the policy equals the reference, the loss is?", "choices": ["0", "0.693", "1"], "answer": ["0.693"]}}, {"title": "start", "remove": ["rn", "rn2", "rb"], "add": [{"id": "hc1", "type": "text", "x": 400, "y": 74, "label": "policy", "size": 18}, {"id": "hc2", "type": "text", "x": 550, "y": 74, "label": "vs reference", "size": 18}, {"id": "pol0", "type": "box", "x": 400, "y": 116, "w": 112, "h": 40, "label": "−12", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "chg0", "type": "box", "x": 550, "y": 116, "w": 112, "h": 40, "label": "0", "size": 19}, {"id": "pol1", "type": "box", "x": 400, "y": 176, "w": 112, "h": 40, "label": "−11", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "chg1", "type": "box", "x": 550, "y": 176, "w": 112, "h": 40, "label": "0", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 262, "label": "margin = (0) − (0) = 0", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 302, "label": "β × margin = 0.1 × 0 = 0.0", "size": 19}, {"id": "f3", "type": "text", "x": 24, "y": 342, "label": "σ(0.0) = 0.500", "size": 19}, {"id": "f4", "type": "text", "x": 24, "y": 382, "label": "loss = −log σ = 0.693", "tone": "red", "size": 21}, {"id": "pax", "type": "arrow", "x": 540, "y": 410, "x2": 800, "y2": 410, "tone": "gray"}, {"id": "pay", "type": "arrow", "x": 602.5, "y": 410, "x2": 602.5, "y2": 230, "tone": "gray"}, {"id": "pyl", "type": "text", "x": 610.5, "y": 236, "label": "loss", "size": 18}, {"id": "pxl", "type": "text", "x": 690, "y": 434, "label": "β×margin", "size": 18}, {"id": "pt0", "type": "text", "x": 597.5, "y": 432, "label": "0", "size": 18}, {"id": "pt1", "type": "text", "x": 660.0, "y": 432, "label": "1", "size": 18}, {"id": "cv0", "type": "line", "x": 540.0, "y": 259.9, "x2": 555.6, "y2": 280.1, "tone": "blue"}, {"id": "cv1", "type": "line", "x": 555.6, "y": 280.1, "x2": 571.2, "y2": 298.7, "tone": "blue"}, {"id": "cv2", "type": "line", "x": 571.2, "y": 298.7, "x2": 586.9, "y2": 315.6, "tone": "blue"}, {"id": "cv3", "type": "line", "x": 586.9, "y": 315.6, "x2": 602.5, "y2": 330.8, "tone": "blue"}, {"id": "cv4", "type": "line", "x": 602.5, "y": 330.8, "x2": 618.1, "y2": 344.2, "tone": "blue"}, {"id": "cv5", "type": "line", "x": 618.1, "y": 344.2, "x2": 633.8, "y2": 355.8, "tone": "blue"}, {"id": "cv6", "type": "line", "x": 633.8, "y": 355.8, "x2": 649.4, "y2": 365.8, "tone": "blue"}, {"id": "cv7", "type": "line", "x": 649.4, "y": 365.8, "x2": 665.0, "y2": 374.2, "tone": "blue"}, {"id": "cv8", "type": "line", "x": 665.0, "y": 374.2, "x2": 680.6, "y2": 381.2, "tone": "blue"}, {"id": "cv9", "type": "line", "x": 680.6, "y": 381.2, "x2": 696.2, "y2": 387.0, "tone": "blue"}, {"id": "cv10", "type": "line", "x": 696.2, "y": 387.0, "x2": 711.9, "y2": 391.7, "tone": "blue"}, {"id": "cv11", "type": "line", "x": 711.9, "y": 391.7, "x2": 727.5, "y2": 395.5, "tone": "blue"}, {"id": "cv12", "type": "line", "x": 727.5, "y": 395.5, "x2": 743.1, "y2": 398.5, "tone": "blue"}, {"id": "cv13", "type": "line", "x": 743.1, "y": 398.5, "x2": 758.8, "y2": 401.0, "tone": "blue"}, {"id": "cv14", "type": "line", "x": 758.8, "y": 401.0, "x2": 774.4, "y2": 402.9, "tone": "blue"}, {"id": "cv15", "type": "line", "x": 774.4, "y": 402.9, "x2": 790.0, "y2": 404.4, "tone": "blue"}, {"id": "pp0", "type": "box", "x": 596.5, "y": 324.8, "w": 12, "h": 12, "tone": "red", "fill": "solid"}], "note": "If the policy starts identical to the reference, both changes are 0, so the margin is 0. σ(0) = 0.5, so the loss is **0.693** (= log 2).", "guess": {"ask": "Chosen +2, rejected −2: the margin is?", "choices": ["0", "+2", "+4"], "answer": ["+4"]}}, {"title": "one step", "add": [{"id": "pol0", "type": "box", "x": 400, "y": 116, "w": 112, "h": 40, "label": "−10", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "chg0", "type": "box", "x": 550, "y": 116, "w": 112, "h": 40, "label": "+2", "tone": "red", "fill": "hachure", "size": 19}, {"id": "pol1", "type": "box", "x": 400, "y": 176, "w": 112, "h": 40, "label": "−13", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "chg1", "type": "box", "x": 550, "y": 176, "w": 112, "h": 40, "label": "−2", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 262, "label": "margin = (+2) − (−2) = +4", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 302, "label": "β × margin = 0.1 × 4 = 0.4", "size": 19}, {"id": "f3", "type": "text", "x": 24, "y": 342, "label": "σ(0.4) = 0.599", "size": 19}, {"id": "f4", "type": "text", "x": 24, "y": 382, "label": "loss = −log σ = 0.513", "tone": "red", "size": 21}, {"id": "pp0", "type": "box", "x": 596.5, "y": 324.8, "w": 12, "h": 12, "fill": "solid"}, {"id": "pp1", "type": "box", "x": 621.5, "y": 345.4, "w": 12, "h": 12, "tone": "red", "fill": "solid"}], "note": "One step later the policy has raised the chosen answer by 2 and lowered the rejected one by 2. The margin is **+4**, times β is 0.4, and the loss falls to 0.513. The dot on the curve moves ==down and to the right==."}, {"title": "two steps", "add": [{"id": "pol0", "type": "box", "x": 400, "y": 116, "w": 112, "h": 40, "label": "−8", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "chg0", "type": "box", "x": 550, "y": 116, "w": 112, "h": 40, "label": "+4", "tone": "red", "fill": "hachure", "size": 19}, {"id": "pol1", "type": "box", "x": 400, "y": 176, "w": 112, "h": 40, "label": "−16", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "chg1", "type": "box", "x": 550, "y": 176, "w": 112, "h": 40, "label": "−5", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 262, "label": "margin = (+4) − (−5) = +9", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 302, "label": "β × margin = 0.1 × 9 = 0.9", "size": 19}, {"id": "f3", "type": "text", "x": 24, "y": 342, "label": "σ(0.9) = 0.711", "size": 19}, {"id": "f4", "type": "text", "x": 24, "y": 382, "label": "loss = −log σ = 0.341", "tone": "red", "size": 21}, {"id": "pp1", "type": "box", "x": 621.5, "y": 345.4, "w": 12, "h": 12, "fill": "solid"}, {"id": "pp2", "type": "box", "x": 652.8, "y": 365.0, "w": 12, "h": 12, "tone": "red", "fill": "solid"}], "note": "Further on: +4 and −5, a margin of **+9**. The loss is 0.341. A bigger margin means a smaller loss, but the curve ==flattens out==, so each gain is smaller.", "guess": {"ask": "Raise both answers by the same 2. The loss?", "choices": ["goes down", "stays 0.693", "goes up"], "answer": ["stays 0.693"]}}, {"title": "raise both", "add": [{"id": "pol0", "type": "box", "x": 400, "y": 116, "w": 112, "h": 40, "label": "−10", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "chg0", "type": "box", "x": 550, "y": 116, "w": 112, "h": 40, "label": "+2", "tone": "red", "fill": "hachure", "size": 19}, {"id": "pol1", "type": "box", "x": 400, "y": 176, "w": 112, "h": 40, "label": "−9", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "chg1", "type": "box", "x": 550, "y": 176, "w": 112, "h": 40, "label": "+2", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 262, "label": "margin = (+2) − (+2) = 0", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 302, "label": "β × margin = 0.1 × 0 = 0.0", "size": 19}, {"id": "f3", "type": "text", "x": 24, "y": 342, "label": "σ(0.0) = 0.500", "size": 19}, {"id": "f4", "type": "text", "x": 24, "y": 382, "label": "loss = −log σ = 0.693", "tone": "red", "size": 21}, {"id": "pp0", "type": "box", "x": 596.5, "y": 324.8, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pp2", "type": "box", "x": 652.8, "y": 365.0, "w": 12, "h": 12, "fill": "solid"}], "note": "What if both answers go up ==by the same 2==? The margin is (+2) − (+2) = 0, and the loss is back to **0.693**. DPO looks not at how big the probabilities are, only at ==how far apart the two answers move==."}]}
```
:::

The "vs reference" column shows how much the policy changed each answer's log-probability. The curve at the bottom right is the loss −log σ(z); the red dot is the current loss.

```python
import math

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

for r_w, r_l in [(1.0, 0.2), (0.2, 1.0), (3.0, 0.0)]:          # reward-model scores
    print(f"r_w={r_w}, r_l={r_l}: P(chosen wins)={sigmoid(r_w - r_l):.3f}, loss={-math.log(sigmoid(r_w - r_l)):.3f}")

beta = 0.1
ref_w, ref_l = -12.0, -11.0          # log-probabilities the reference (SFT) model gave the two answers
for logp_w, logp_l in [(-12.0, -11.0), (-10.0, -13.0), (-8.0, -16.0), (-10.0, -9.0)]:
    margin = (logp_w - ref_w) - (logp_l - ref_l)
    loss = -math.log(sigmoid(beta * margin))
    print(f"policy logp_w={logp_w}, logp_l={logp_l}: margin {margin:+.1f} -> DPO loss {loss:.3f}")
```

Output

```text
r_w=1.0, r_l=0.2: P(chosen wins)=0.690, loss=0.371
r_w=0.2, r_l=1.0: P(chosen wins)=0.310, loss=1.171
r_w=3.0, r_l=0.0: P(chosen wins)=0.953, loss=0.049
policy logp_w=-12.0, logp_l=-11.0: margin +0.0 -> DPO loss 0.693
policy logp_w=-10.0, logp_l=-13.0: margin +4.0 -> DPO loss 0.513
policy logp_w=-8.0, logp_l=-16.0: margin +9.0 -> DPO loss 0.341
policy logp_w=-10.0, logp_l=-9.0: margin +0.0 -> DPO loss 0.693
```

The reward model behaves the same way: when its scores are in the opposite order to the person's pick (second line), the loss is large. And as the last line shows, raising both answers equally leaves the DPO loss unchanged.

## Why it works

1. If the chance of picking one of two answers is σ(score difference), adding the same amount to both scores doesn't change it. So the loss only sees the difference.
2. −log σ(z) shrinks as z grows but flattens out near 0. A pair that is already well separated has a small gradient and moves the weights less.
3. DPO doesn't learn that "score" separately; it uses β × (change in log-probability versus the reference) in its place. That is how it gets by with one classification loss, without a reward model or a reinforcement learning step.
4. Because it measures change versus the reference, β controls how far the policy strays from the reference.

## Where it breaks

- **The reward model has holes**: it only approximates human judgment. Push its score to the limit and answers people don't want can score high, so InstructGPT ties the policy near the SFT model with a KL penalty.
- **What β means**: in DPO, a large β makes the loss swing on small differences from the reference model. The paper describes β as controlling how far the policy deviates from the reference policy.
- **Performance can drop**: InstructGPT reports performance drops on public natural language processing (NLP) datasets after RLHF, and reduces them with PPO-ptx, which mixes in pretraining gradients (§3.5).
- **Preferred is not correct**: nothing guarantees the answer labelers picked is factually right. The model learns the biases in the preference data too.

## Check yourself

::: check
In the reward-model loss, what happens if both scores r_w and r_l go up by 10? Why?

Nothing changes. The loss depends only on the difference r_w − r_l. Because of this, InstructGPT separately sets the reward's zero point before reinforcement learning.
:::

::: check
Explain, by counting stages, why DPO is called simpler than RLHF.

RLHF trains a reward model, then runs reinforcement learning on that reward (sampling from its own answers as it goes). DPO trains the language model directly with one classification loss on preference pairs.
:::

::: check
Recompute it without looking: the reference gives −12 and −11, the policy gives −11 and −12. What is the DPO loss (β = 0.1)?

The changes are +1 and −1, so the margin is +2, and times β it is 0.2. σ(0.2) ≈ 0.550, so the loss is about 0.598.
:::
