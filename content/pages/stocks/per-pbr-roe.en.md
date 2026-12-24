---
{
  "title": "P/B = P/E × ROE",
  "summary": "Price-to-book is price-to-earnings times return on equity: an identity you get by multiplying by 1, plus a model of how ROE sets P/B."
}
---
## Why bother?

"A company trading at half its book value must be cheap, right?" "Two companies are priced the same relative to profit; why are they priced differently relative to their books?"

Learn the price-to-earnings ratio (P/E), the price-to-book ratio (P/B) and return on equity (ROE) separately and they look like three unrelated ratios, so you can't answer these questions. In fact, P/B is P/E times ROE. With that one line you can tell whether a low P/B comes from "a low price for the profit" (low P/E) or from "weak earning power on equity" (low ROE).

One step further, you can explain "how high must ROE be for P/B to exceed 1?" That part needs a model, not an identity, so we'll keep the two apart.

## Names first

- **Price-to-earnings ratio (P/E)**: share price ÷ earnings per share (EPS). Korean sources write PER.
- **Price-to-book ratio (P/B)**: share price ÷ book value per share (BPS). Korean sources write PBR.
- **Return on equity (ROE)**: net income ÷ equity = EPS ÷ BPS.
- **Identity**: an equation that always holds just from the definitions. It says nothing about what causes what.
- **Required return**: the yearly return shareholders expect. Written r in formulas; the examples assume 9%.
- **Growth rate**: how fast profit and equity grow each year. Written g in formulas; the examples assume 2% for the long run.
- **Residual income**: net income − equity × required return. What the company earned beyond what shareholders required.

Think of **speed × time = distance**. To know whether a short distance comes from going slowly or from too little time, you split the product. Split P/B into P/E and ROE and you see which side is low.

## Where we start

The **made-up example company, Gana Electronics**, with 10 million shares.

| Item | Whole company | Per share |
|---|---|---|
| Price | market cap 300 billion won | share price 30,000 won |
| Profit | net income 25 billion | EPS 2,500 won |
| Equity | 200 billion | BPS 20,000 won |

From these numbers, P/B = 30,000 ÷ 20,000 = 1.5.

## Step by step

One rule. Regroup the P/B formula **using only moves that don't change its value**: multiplying by 1 and changing the order of a product are such moves.

::: sketch
```json
{"caption": "P/B = P/E × ROE, built step by step with Gana Electronics' (made-up) numbers", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start from P/B", "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "P/B = price ÷ BPS", "size": 24}, {"id": "f1n", "type": "box", "x": 40, "y": 110, "w": 210, "h": 50, "label": "price 30,000", "size": 22}, {"id": "f1l", "type": "line", "x": 40, "y": 170, "x2": 250, "y2": 170}, {"id": "f1d", "type": "box", "x": 40, "y": 180, "w": 210, "h": 50, "label": "BPS 20,000", "size": 22}, {"id": "eq", "type": "text", "x": 270, "y": 170, "label": "= 1.5", "tone": "blue", "size": 28}], "note": "Gana Electronics' P/B: the price, 30,000 won, divided by book value per share (**BPS**), 20,000, is ==1.5==. Now we'll reshape this formula without ever changing its value.", "guess": {"ask": "What can you multiply by without changing the value?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "Multiply by 1", "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "multiply by 1: EPS ÷ EPS = 1", "tone": "red", "size": 24}, {"id": "x", "type": "text", "x": 262, "y": 170, "label": "×", "size": 30}, {"id": "f2n", "type": "box", "x": 300, "y": 110, "w": 210, "h": 50, "label": "EPS 2,500", "tone": "red", "size": 22}, {"id": "f2l", "type": "line", "x": 300, "y": 170, "x2": 510, "y2": 170}, {"id": "f2d", "type": "box", "x": 300, "y": 180, "w": 210, "h": 50, "label": "EPS 2,500", "tone": "red", "size": 22}, {"id": "eq", "type": "text", "x": 540, "y": 170, "label": "= 1.5", "tone": "blue", "size": 28}], "note": "Multiplying any number by 1 leaves it unchanged. We write 1 as **EPS ÷ EPS** (2,500 ÷ 2,500) and multiply. Why EPS of all things? The next frames show it. The value is still 1.5.", "guess": {"ask": "Swap the two bottoms. The value?", "choices": ["grows", "stays the same", "shrinks"], "answer": ["stays the same"]}}, {"title": "Swap the bottoms", "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "swap the two bottoms", "tone": "red", "size": 24}, {"id": "f1d", "type": "box", "x": 40, "y": 180, "w": 210, "h": 50, "label": "EPS 2,500", "tone": "red", "size": 22}, {"id": "f2n", "type": "box", "x": 300, "y": 110, "w": 210, "h": 50, "label": "EPS 2,500", "size": 22}, {"id": "f2d", "type": "box", "x": 300, "y": 180, "w": 210, "h": 50, "label": "BPS 20,000", "tone": "red", "size": 22}], "note": "In a product, order doesn't matter, so we swap the two bottoms. Now the first piece is **price ÷ EPS** and the second **EPS ÷ BPS**. The value is still 1.5.", "guess": {"ask": "What is the first piece, price ÷ EPS, called?", "choices": ["P/E", "ROE", "BPS"], "answer": ["P/E"]}}, {"title": "Name the pieces", "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "name the two pieces", "tone": "red", "size": 24}, {"id": "f1d", "type": "box", "x": 40, "y": 180, "w": 210, "h": 50, "label": "EPS 2,500", "size": 22}, {"id": "f2d", "type": "box", "x": 300, "y": 180, "w": 210, "h": 50, "label": "BPS 20,000", "size": 22}, {"id": "n1", "type": "text", "x": 74, "y": 268, "label": "P/E = 12", "tone": "blue", "size": 24}, {"id": "n2", "type": "text", "x": 320, "y": 268, "label": "ROE = 12.5%", "tone": "blue", "size": 24}, {"id": "c1", "type": "text", "x": 30, "y": 318, "label": "EPS ÷ BPS = (25 bn ÷ 10 m shares) ÷ (200 bn ÷ 10 m shares)", "size": 18}, {"id": "c2", "type": "text", "x": 30, "y": 352, "label": "the share count cancels → 25 bn ÷ 200 bn = 12.5%", "tone": "red", "size": 20}], "note": "The first piece, price ÷ EPS, is the ==P/E of 12==. In the second, EPS ÷ BPS, the \"÷ 10 million shares\" on top and bottom cancels, leaving net income ÷ equity: ==ROE of 12.5%==. That's why we picked EPS.", "guess": {"ask": "12 × 12.5% = ?", "choices": ["1.2", "1.5", "15"], "answer": ["1.5"]}}, {"title": "Check", "remove": ["c2"], "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "multiply to check", "tone": "red", "size": 24}, {"id": "c1", "type": "text", "x": 30, "y": 330, "label": "P/E × ROE = 12 × 0.125 = 1.5 = P/B", "tone": "red", "size": 26}], "note": "Multiply the pieces: 12 × 0.125 = 1.5, the same as the starting P/B. Of course: we never did anything that changes a value. So **P/B = P/E × ROE** is an identity that always holds.", "guess": {"ask": "P/E stays 12, ROE drops to 6.25%. P/B?", "choices": ["0.75", "1.5", "3"], "answer": ["0.75"]}}, {"title": "ROE halved", "remove": ["f1n", "f1l", "f1d", "x", "f2n", "f2l", "f2d", "eq", "n1", "n2", "c1"], "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "same P/E, ROE halved", "tone": "red", "size": 24}, {"id": "r1", "type": "text", "x": 40, "y": 130, "label": "P/E 12 × ROE 12.5% = P/B 1.5", "tone": "gray", "size": 26}, {"id": "r2", "type": "text", "x": 40, "y": 200, "label": "P/E 12 × ROE 6.25% = P/B 0.75", "tone": "red", "size": 26}, {"id": "r3", "type": "text", "x": 40, "y": 280, "label": "not cheap by P/E, yet P/B is below 1", "size": 22}], "note": "Keep the P/E at 12 and halve the ROE to 6.25%: P/B becomes ==0.75==. Priced against profit it isn't cheap at all, yet P/B falls below 1. **A low P/B can come from ROE, not from price**.", "guess": {"ask": "A bank (made-up) with P/E 5 and ROE 8%. P/B?", "choices": ["0.4", "4", "13"], "answer": ["0.4"]}}, {"title": "Three companies", "remove": ["r1", "r2", "r3"], "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "one product, three companies (all made-up)", "size": 24}, {"id": "th0", "type": "text", "x": 40, "y": 100, "label": "company", "tone": "mute", "size": 20}, {"id": "th1", "type": "text", "x": 300, "y": 100, "label": "P/E", "tone": "mute", "size": 20}, {"id": "th2", "type": "text", "x": 400, "y": 100, "label": "ROE", "tone": "mute", "size": 20}, {"id": "th3", "type": "text", "x": 510, "y": 100, "label": "P/B", "tone": "mute", "size": 20}, {"id": "t00", "type": "text", "x": 40, "y": 150, "label": "Gana Electronics", "size": 24}, {"id": "t01", "type": "text", "x": 300, "y": 150, "label": "12", "size": 24}, {"id": "t02", "type": "text", "x": 400, "y": 150, "label": "12.5%", "size": 24}, {"id": "t03", "type": "text", "x": 510, "y": 150, "label": "1.5", "size": 24}, {"id": "t10", "type": "text", "x": 40, "y": 206, "label": "Maba Bank", "tone": "blue", "size": 24}, {"id": "t11", "type": "text", "x": 300, "y": 206, "label": "5", "tone": "blue", "size": 24}, {"id": "t12", "type": "text", "x": 400, "y": 206, "label": "8%", "tone": "blue", "size": 24}, {"id": "t13", "type": "text", "x": 510, "y": 206, "label": "0.4", "tone": "blue", "size": 24}, {"id": "t20", "type": "text", "x": 40, "y": 262, "label": "Dara Soft", "tone": "red", "size": 24}, {"id": "t21", "type": "text", "x": 300, "y": 262, "label": "40", "tone": "red", "size": 24}, {"id": "t22", "type": "text", "x": 400, "y": 262, "label": "25%", "tone": "red", "size": 24}, {"id": "t23", "type": "text", "x": 510, "y": 262, "label": "10", "tone": "red", "size": 24}, {"id": "tf", "type": "text", "x": 40, "y": 330, "label": "P/E × ROE = P/B", "size": 22}], "note": "Three made-up companies. Maba Bank's P/B of 0.4 comes from a low P/E (5) and a low ROE (8%) together; Dara Soft's P/B of 10 from a high P/E (40) and a high ROE (25%) together. Faced with a low P/B, first ask **which piece is low**."}]}
```
:::

The upper and lower boxes are the top and bottom of each fraction. Red boxes changed in this frame; the blue "= 1.5" shows the value staying the same in every frame.

Let's check the same product in code, then compute what the "model" says too. The model is explained under "Why it works".

```python
price, eps, bps = 30_000, 2_500, 20_000          # Gana Electronics (made-up)
per, roe = price / eps, eps / bps
print("P/B directly:", price / bps, "| P/E x ROE:", per, "x", roe, "=", per * roe)

for name, p, r in [("Gana", 12, 0.125), ("Maba Bank (made-up)", 5, 0.08), ("Dara Soft (made-up)", 40, 0.25), ("Gana, ROE halved", 12, 0.0625)]:
    print(f"{name:20s} P/E {p:>4} x ROE {r:6.2%} = P/B {p * r:.2f}")

r_req = 0.09                                     # assumed required return
print("\nmodel: P/B = (ROE - g) / (r - g), P/E (next year's profit) = (1 - g/ROE) / (r - g)")
for roe_m in (0.06, 0.09, 0.125):
    row = []
    for g in (0.0, 0.02, 0.04):
        pbr_m = (roe_m - g) / (r_req - g)
        per_m = (1 - g / roe_m) / (r_req - g)
        row.append(f"g={g:.0%}: P/B {pbr_m:.2f} P/E {per_m:.1f}")
    print(f"ROE {roe_m:5.1%} | " + " | ".join(row))
print("share that can be paid out at g=2%, 1 - g/ROE =", round(1 - 0.02 / 0.125, 2))
```

Output

```text
P/B directly: 1.5 | P/E x ROE: 12.0 x 0.125 = 1.5
Gana                 P/E   12 x ROE 12.50% = P/B 1.50
Maba Bank (made-up)  P/E    5 x ROE  8.00% = P/B 0.40
Dara Soft (made-up)  P/E   40 x ROE 25.00% = P/B 10.00
Gana, ROE halved     P/E   12 x ROE  6.25% = P/B 0.75

model: P/B = (ROE - g) / (r - g), P/E (next year's profit) = (1 - g/ROE) / (r - g)
ROE  6.0% | g=0%: P/B 0.67 P/E 11.1 | g=2%: P/B 0.57 P/E 9.5 | g=4%: P/B 0.40 P/E 6.7
ROE  9.0% | g=0%: P/B 1.00 P/E 11.1 | g=2%: P/B 1.00 P/E 11.1 | g=4%: P/B 1.00 P/E 11.1
ROE 12.5% | g=0%: P/B 1.39 P/E 11.1 | g=2%: P/B 1.50 P/E 12.0 | g=4%: P/B 1.70 P/E 13.6
share that can be paid out at g=2%, 1 - g/ROE = 0.84
```

## Why it works

The identity only says "this always holds". **Why companies with higher ROE have higher P/B** needs a model. The simplest one goes like this.

1. A share price is future dividends discounted at the required return. If dividends grow by the growth rate every year, price = next year's dividend ÷ (r − g). This is the Gordon growth model.
2. Next year's profit = ROE × today's equity.
3. To grow at g, the company must reinvest g ÷ ROE of its profit (assuming new money earns the same ROE). So the share it can pay out is 1 − g ÷ ROE.
4. Put 1–3 together: price = equity × (ROE − g) ÷ (r − g). So **P/B = (ROE − g) ÷ (r − g)**, and P/E on next year's profit = (1 − g ÷ ROE) ÷ (r − g). Divide one by the other and you get ROE back, so the model agrees with the identity.
5. Plug in Gana Electronics (ROE 12.5%, r 9%, g 2%) and you get P/B 1.50 and P/E 12.0, matching the market price.

The table in the code shows three things.

- **When ROE equals r**, P/B is 1 and P/E is 11.1 whatever the growth. Money that earns exactly what's required adds no value by being put to work at larger scale.
- **When ROE is above r**, more growth raises P/B and P/E.
- **When ROE is below r**, more growth actually lowers P/B and P/E. Growing a business that earns less than required destroys value.

::: why
P/B carries "how far ROE exceeds r". P/E adds "how long and how much that excess grows". That's why ROE comes first when you explain P/B.
:::

## What this assumes

::: assume
The identity P/B = P/E × ROE holds with no assumptions when the three ratios are measured at the same time on the same basis. The model, by contrast, assumes three things. First, ROE, r and g stay fixed forever. Second, newly invested money earns the same ROE. Third, only g ÷ ROE of profit is reinvested and the rest goes back to shareholders. Gana Electronics was said to pay out only 40% of its profit, yet the model says 84% could be paid out. Numbers matching the market price don't make the model's assumptions true.
:::

**Does real data agree?**

The identity nearly holds in real data too. Using the 2014–2023 ten-year averages in a Financial Services Commission report (2024-02-26, citing Bloomberg), compute P/E × ROE and compare it with the published P/B.

```python
data = {   # 2014-2023 10-year averages, FSC value-up plan (2024-02-26) table 1, source Bloomberg
    "Korea": (14.16, 7.98, 1.04), "US": (21.78, 14.85, 3.64), "Japan": (16.86, 8.34, 1.40),
    "EM average": (14.32, 11.08, 1.58), "DM average": (19.69, 11.55, 2.50),
}
for k, (per, roe, pbr) in data.items():
    print(f"{k:11s} P/E {per:5.2f} x ROE {roe:5.2f}% = {per * roe / 100:.2f}  | published P/B {pbr:.2f}")
```

Output

```text
Korea       P/E 14.16 x ROE  7.98% = 1.13  | published P/B 1.04
US          P/E 21.78 x ROE 14.85% = 3.23  | published P/B 3.64
Japan       P/E 16.86 x ROE  8.34% = 1.41  | published P/B 1.40
EM average  P/E 14.32 x ROE 11.08% = 1.59  | published P/B 1.58
DM average  P/E 19.69 x ROE 11.55% = 2.27  | published P/B 2.50
```

Japan and emerging markets match almost exactly; Korea, the US and developed markets are a little off. That's because each ratio was **averaged separately** over the ten years, and the average of a product is not the product of the averages. How loss-making companies were handled in each market-wide ratio may also differ.

- **ROE is tied to P/B**: Penman (1996) reported that differences in ROE show up in differences in P/B but, outside the extremes, not in P/E, and that P/E relates more to later earnings growth. The CFA Institute's summary likewise says P/B measures future ROE better than P/E does. That fits the reading in "Why it works".

**Other explanations exist.**

- **Same discount rate, different answer**: the discounted cash flow page uses the same 9% and 2% and gets about 21,531 won per share. It starts from actual free cash flow of 13 billion won (what's left after growth investment), while this model treats 84% of the 25 billion profit as the shareholders'. A model's answer depends heavily on how it counts "cash that actually comes back to shareholders".
- **A low P/B has more than one cause**: the product only shows which piece, P/E or ROE, is low. Why that piece is low needs another story: risk, growth prospects, a temporary change in profit.

## Where it breaks

- **Losses**: with negative EPS, P/E loses its meaning. The product still works (negative × negative), but you can't interpret it.
- **Negative equity**: BPS and ROE both lose their meaning.
- **Mixed definitions break the equals sign**: compute ROE on average equity and BPS on year-end equity, or EPS on weighted-average shares and BPS on year-end shares, and P/E × ROE won't exactly equal P/B. Mixing a forward P/E (forecast profit) with a trailing ROE (past profit) does the same.
- **An identity doesn't name causes**: raising ROE through buybacks or debt raises P/B as long as P/E holds. But if the extra risk makes the market cut P/E, P/B may stay flat or fall.
- **The model's denominator**: as r − g nears 0, the value explodes. No company grows at r forever, so g is set below the growth of the whole economy.

## Compared with

:::: compare
::: col
**Identity P/B = P/E × ROE**

Comes straight from the definitions. No assumptions, always true. But it says nothing about "what moves what".
:::
::: col
**Model P/B = (ROE − g) ÷ (r − g)**

Needs assumptions about discounting, growth and reinvestment. It can be wrong, but it explains a cause: "worth more than book only when ROE beats r".
:::
::::

It has the same shape as units cancelling in physics, km/h × h = km. In EPS ÷ BPS, "÷ number of shares" cancels top and bottom, leaving ROE, a ratio for the whole company. Just checking the units tells you whether a formula can be right.

## Check yourself

::: check
Without looking, derive P/B = P/E × ROE from scratch. At which step does the share count disappear?

P/B = price ÷ BPS = (price ÷ BPS) × (EPS ÷ EPS) = (price ÷ EPS) × (EPS ÷ BPS) = P/E × (EPS ÷ BPS). In the last piece, EPS = net income ÷ shares and BPS = equity ÷ shares, so the share count cancels and leaves net income ÷ equity: ROE.
:::

::: check
Two companies both trade at a P/B of 0.6. A has P/E 4 and ROE 15%; B has P/E 12 and ROE 5%. In your own words, what causes each low P/B?

A earns well on its equity (ROE 15%) but its profit is priced low (P/E 4). B's price is ordinary for its profit (P/E 12), but its earning power on equity is weak (ROE 5%). Same 0.6, but B's low P/B is closer to "earns less than required" than to "cheap".
:::

::: check
With a 9% required return, a company with ROE 6% reinvests more to raise growth from 2% to 4%. What happens to its P/B in the model, and why?

It falls from 0.57 to 0.40. Growing a business whose ROE (6%) is below the required return (9%) ties up more of shareholders' money in something that earns less than the 9% they could get elsewhere.
:::
