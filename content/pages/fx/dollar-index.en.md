---
{
  "title": "The U.S. Dollar Index (DXY)",
  "summary": "An index of the dollar's value: a weighted geometric average against six advanced-economy currencies. The won isn't one of them."
}
---
## Why bother?

Won per dollar went from 1,400 to 1,470. Is that 5% "the won alone getting weaker", or "the dollar getting stronger against everything"?

The answer changes the story. If it's the won alone, look for causes in Korea; if it's broad dollar strength, look at US interest rates or a global flight from risk. The dollar index shows the dollar's side as one number, so it's where that question starts.

## Names first

- **Dollar index (ICE U.S. Dollar Index, DXY)**: the US dollar's value as a **weighted geometric average** against six currencies: the euro, yen, pound, Canadian dollar, Swedish krona and Swiss franc. March 1973 is set to 100. When the number rises, the dollar is stronger.
- **Weight**: euro 57.6%, yen 13.6%, pound 11.9%, Canadian dollar 9.1%, krona 4.2%, Swiss franc 3.6%. ICE's documentation says these weights haven't changed since the index was created.
- **Geometric mean**: an average made by multiplying values instead of adding them. Here each rate is raised to the power of its weight, the results are multiplied, and the product is multiplied by the constant 50.14348112.
- **Nominal broad dollar index**: a wider dollar index the US Federal Reserve (the Fed) builds from trade shares. It does include the won; the won's 2026 weight is 3.621% (Fed H.10 weights table).

Think of it as the dollar's "class average" score. Except the class has only six students, and one of them, the euro, counts for more than half the grade.

## Step by step

All six rates are **made up**. Each is written as "how many units of that currency one dollar buys". We start with euro 1/1.10, yen 150, pound 1/1.30, Canadian dollar 1.38, krona 10.5 and Swiss franc 0.88. Then we weaken one currency at a time by 5% against the dollar.

::: sketch
```json
{"caption": "The six dollar index weights add up to 100%. Weaken one currency at a time by 5%: how far does the index move?", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "Stacking the weights", "add": [{"id": "h0", "type": "text", "x": 30, "y": 44, "label": "currency", "tone": "mute", "size": 18}, {"id": "h1", "type": "text", "x": 170, "y": 44, "label": "weight", "tone": "mute", "size": 18}, {"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "euro", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "size": 18}, {"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "yen", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "size": 18}, {"id": "nGBP", "type": "text", "x": 30, "y": 170, "label": "pound", "size": 19}, {"id": "bGBP", "type": "box", "x": 170, "y": 158, "w": 54.7, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wGBP", "type": "text", "x": 232.7, "y": 170, "label": "11.9%", "size": 18}, {"id": "nCAD", "type": "text", "x": 30, "y": 208, "label": "Canadian $", "size": 19}, {"id": "bCAD", "type": "box", "x": 170, "y": 196, "w": 41.9, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wCAD", "type": "text", "x": 219.9, "y": 208, "label": "9.1%", "size": 18}, {"id": "nSEK", "type": "text", "x": 30, "y": 246, "label": "krona", "size": 19}, {"id": "bSEK", "type": "box", "x": 170, "y": 234, "w": 19.3, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wSEK", "type": "text", "x": 197.3, "y": 246, "label": "4.2%", "size": 18}, {"id": "nCHF", "type": "text", "x": 30, "y": 284, "label": "Swiss franc", "size": 19}, {"id": "bCHF", "type": "box", "x": 170, "y": 272, "w": 16.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wCHF", "type": "text", "x": 194.6, "y": 284, "label": "3.6%", "size": 18}, {"id": "sep", "type": "line", "x": 20, "y": 320, "x2": 620, "y2": 320, "tone": "mute"}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "the weights add up to 100.0%", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "the euro alone is over half", "size": 22}], "note": "DXY is built from six currencies. The weights are euro 57.6, yen 13.6, pound 11.9, Canadian dollar 9.1, krona 4.2 and Swiss franc 3.6%, and they add up to ==100.0%==. **The euro alone is over half.**"}, {"title": "Start: DXY 102.89", "add": [{"id": "h2", "type": "text", "x": 520, "y": 44, "label": "per $1", "tone": "mute", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9091", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "150.00", "size": 18}, {"id": "rGBP", "type": "text", "x": 520, "y": 170, "label": "0.7692", "size": 18}, {"id": "rCAD", "type": "text", "x": 520, "y": 208, "label": "1.3800", "size": 18}, {"id": "rSEK", "type": "text", "x": 520, "y": 246, "label": "10.50", "size": 18}, {"id": "rCHF", "type": "text", "x": 520, "y": 284, "label": "0.8800", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "DXY = 50.14348112 × product of (rate ^ weight)", "tone": "blue", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "= 102.89", "tone": "blue", "size": 22}], "note": "The numbers on the right are invented 'per dollar' rates. Raise each rate to its weight, multiply them all, times the constant, and you get the starting ==DXY 102.89==.", "guess": {"ask": "Only the euro weakens 5%. DXY moves…", "choices": ["+0.18%", "+2.85%", "+5.00%"], "answer": ["+2.85%"]}}, {"title": "Only the euro −5%", "add": [{"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "euro", "tone": "red", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "tone": "red", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9545", "tone": "red", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "1.05 ^ 0.576 = 1.0285", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "DXY 105.82 (+2.85%)", "tone": "red", "size": 22}], "note": "Only the euro weakens 5% against the dollar. One dollar buys 5% more euros, **0.9091 → 0.9545**. The index rises by 1.05 to the power 0.576: ==+2.85%==.", "guess": {"ask": "The same 5%, but only the yen?", "choices": ["+0.67%", "+2.85%", "+5.00%"], "answer": ["+0.67%"]}}, {"title": "Only the yen −5%", "add": [{"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "euro", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9091", "size": 18}, {"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "yen", "tone": "red", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "tone": "red", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "157.50", "tone": "red", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "1.05 ^ 0.136 = 1.0067", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "DXY 103.58 (+0.67%)", "tone": "red", "size": 22}], "note": "Now only the yen weakens 5% (150 → 157.5). Its weight is 13.6%, so the index rises only ==+0.67%==. The same 5%, less than a quarter of the euro's effect."}, {"title": "Only the franc −5%", "add": [{"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "yen", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "150.00", "size": 18}, {"id": "nCHF", "type": "text", "x": 30, "y": 284, "label": "Swiss franc", "tone": "red", "size": 19}, {"id": "bCHF", "type": "box", "x": 170, "y": 272, "w": 16.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wCHF", "type": "text", "x": 194.6, "y": 284, "label": "3.6%", "tone": "red", "size": 18}, {"id": "rCHF", "type": "text", "x": 520, "y": 284, "label": "0.9240", "tone": "red", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "1.05 ^ 0.036 = 1.0018", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "DXY 103.07 (+0.18%)", "tone": "red", "size": 22}], "note": "Only the Swiss franc, weight 3.6%: **+0.18%**. A currency's weight is exactly how sensitive the index is to it.", "guess": {"ask": "All six weaken 5%?", "choices": ["+2.85%", "+5.00%", "+30.00%"], "answer": ["+5.00%"]}}, {"title": "All six −5%", "add": [{"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "euro", "tone": "red", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "tone": "red", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9545", "tone": "red", "size": 18}, {"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "yen", "tone": "red", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "tone": "red", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "157.50", "tone": "red", "size": 18}, {"id": "nGBP", "type": "text", "x": 30, "y": 170, "label": "pound", "tone": "red", "size": 19}, {"id": "bGBP", "type": "box", "x": 170, "y": 158, "w": 54.7, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wGBP", "type": "text", "x": 232.7, "y": 170, "label": "11.9%", "tone": "red", "size": 18}, {"id": "rGBP", "type": "text", "x": 520, "y": 170, "label": "0.8077", "tone": "red", "size": 18}, {"id": "nCAD", "type": "text", "x": 30, "y": 208, "label": "Canadian $", "tone": "red", "size": 19}, {"id": "bCAD", "type": "box", "x": 170, "y": 196, "w": 41.9, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wCAD", "type": "text", "x": 219.9, "y": 208, "label": "9.1%", "tone": "red", "size": 18}, {"id": "rCAD", "type": "text", "x": 520, "y": 208, "label": "1.4490", "tone": "red", "size": 18}, {"id": "nSEK", "type": "text", "x": 30, "y": 246, "label": "krona", "tone": "red", "size": 19}, {"id": "bSEK", "type": "box", "x": 170, "y": 234, "w": 19.3, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wSEK", "type": "text", "x": 197.3, "y": 246, "label": "4.2%", "tone": "red", "size": 18}, {"id": "rSEK", "type": "text", "x": 520, "y": 246, "label": "11.03", "tone": "red", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "the weights sum to 1, so 1.05 ^ 1 = 1.05", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "DXY 108.04 (+5.00%)", "tone": "red", "size": 22}], "note": "All six weaken 5%. The weights sum to 100%, so the index moves exactly ==+5.00%==. This is the dollar getting stronger 'across the board'.", "guess": {"ask": "Won per $ +5%, DXY +3%. The won's own part is about…", "choices": ["+1.94%", "+5.00%", "+8.15%"], "answer": ["+1.94%"]}}, {"title": "The won's own part", "add": [{"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "euro", "tone": "gray", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "tone": "gray", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9091", "tone": "gray", "size": 18}, {"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "yen", "tone": "gray", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "tone": "gray", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "150.00", "tone": "gray", "size": 18}, {"id": "nGBP", "type": "text", "x": 30, "y": 170, "label": "pound", "tone": "gray", "size": 19}, {"id": "bGBP", "type": "box", "x": 170, "y": 158, "w": 54.7, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wGBP", "type": "text", "x": 232.7, "y": 170, "label": "11.9%", "tone": "gray", "size": 18}, {"id": "rGBP", "type": "text", "x": 520, "y": 170, "label": "0.7692", "tone": "gray", "size": 18}, {"id": "nCAD", "type": "text", "x": 30, "y": 208, "label": "Canadian $", "tone": "gray", "size": 19}, {"id": "bCAD", "type": "box", "x": 170, "y": 196, "w": 41.9, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wCAD", "type": "text", "x": 219.9, "y": 208, "label": "9.1%", "tone": "gray", "size": 18}, {"id": "rCAD", "type": "text", "x": 520, "y": 208, "label": "1.3800", "tone": "gray", "size": 18}, {"id": "nSEK", "type": "text", "x": 30, "y": 246, "label": "krona", "tone": "gray", "size": 19}, {"id": "bSEK", "type": "box", "x": 170, "y": 234, "w": 19.3, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wSEK", "type": "text", "x": 197.3, "y": 246, "label": "4.2%", "tone": "gray", "size": 18}, {"id": "rSEK", "type": "text", "x": 520, "y": 246, "label": "10.50", "tone": "gray", "size": 18}, {"id": "nCHF", "type": "text", "x": 30, "y": 284, "label": "Swiss franc", "tone": "gray", "size": 19}, {"id": "bCHF", "type": "box", "x": 170, "y": 272, "w": 16.6, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wCHF", "type": "text", "x": 194.6, "y": 284, "label": "3.6%", "tone": "gray", "size": 18}, {"id": "rCHF", "type": "text", "x": 520, "y": 284, "label": "0.8800", "tone": "gray", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "won per $ +5%, DXY +3% (invented)", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "won's own part ≈ 1.05 ÷ 1.03 − 1 = +1.94%", "tone": "red", "size": 22}], "note": "The won isn't among the six. If over the same period won per dollar rose 5% and DXY 3%, then 1.05 ÷ 1.03 − 1 ≈ **+1.94%** is a candidate for 'something about the won'. It's only an approximation."}]}
```
:::

Bar length is the weight, and the number on the right is the "per dollar" rate. The red row is the currency that changed in this step, and the bottom shows the DXY at that moment.

```python
C = 50.14348112                      # the constant ICE publishes
W = {"EUR": 0.576, "JPY": 0.136, "GBP": 0.119, "CAD": 0.091, "SEK": 0.042, "CHF": 0.036}
# how many units of foreign money one dollar buys (foreign per dollar). All invented
per_usd = {"EUR": 1 / 1.10, "JPY": 150.0, "GBP": 1 / 1.30, "CAD": 1.38, "SEK": 10.5, "CHF": 0.88}

def dxy(r):
    v = C
    for k, w in W.items():
        v *= r[k] ** w                 # weighted geometric mean
    return v

base = dxy(per_usd)
print(f"start DXY: {base:.2f}")
for k in ("EUR", "JPY", "CHF"):
    r = dict(per_usd); r[k] *= 1.05      # only this currency weakens 5% (a dollar buys 5% more)
    print(f"only {k} 5% weaker: DXY {dxy(r):.2f} ({dxy(r)/base-1:+.2%})")
r = {k: v * 1.05 for k, v in per_usd.items()}
print(f"all six 5% weaker: DXY {dxy(r):.2f} ({dxy(r)/base-1:+.2%})")
# split a won-dollar move into 'the dollar overall' and 'the won itself' (invented)
dxy_chg, usdkrw_chg = 0.03, 0.05
print(f"won's own part ≈ {(1+usdkrw_chg)/(1+dxy_chg)-1:+.2%}")
```

Output

```text
start DXY: 102.89
only EUR 5% weaker: DXY 105.82 (+2.85%)
only JPY 5% weaker: DXY 103.58 (+0.67%)
only CHF 5% weaker: DXY 103.07 (+0.18%)
all six 5% weaker: DXY 108.04 (+5.00%)
won's own part ≈ +1.94%
```

The same 5% weakening moved the index +2.85% for the euro but only +0.18% for the Swiss franc. Each weight becomes the index's sensitivity to that currency.

## Why it works

1. In a geometric mean, when a rate becomes 1.05 times as large, the index becomes 1.05 to the power of the weight. For the euro, 1.05^0.576 ≈ 1.0285, so +2.85%.
2. Because everything is multiplied, the size of each rate's unit (150 for the yen, 0.88 for the franc) doesn't distort the result. Only each currency's **rate of change** counts, scaled by its weight.
3. The weights add up to 100%, so if all six move by the same 5%, the index moves by exactly 5%.

## What this assumes

::: assume
Dividing the won-dollar move by DXY to get "the won's own part" assumes DXY stands for "the dollar overall". In reality the leftover also contains whatever the won shares with the yuan and other Asian currencies.
:::

- **To check against data**: this page doesn't test the split on a real period. It's better to compare again with an index that includes the won, such as the Fed's broad dollar index (won weight 3.621%) or the effective exchange rates of the Bank for International Settlements (BIS).
- **Another explanation**: if won per dollar rose more than DXY, it may be a weakness of the won alone, or it may be all the Asian currencies that move with the won getting weaker together. DXY has none of them, so it can't tell the two apart.

## Where it breaks

- **It's close to "the dollar against the euro".** With the euro at 57.6%, any wobble in the euro moves the index a lot. Today's major US trading currencies such as the won, the yuan and the Mexican peso aren't in it.
- **The weights are from 1973.** According to ICE, DXY's weights haven't changed since it was created. They differ a lot from how the US trades today.
- **The level itself means little.** Numbers like 100 or 105 are just ratios to March 1973. Read changes, not levels.

## Check yourself

::: check
If the euro weakens 10% against the dollar and everything else stays put, by roughly how much does DXY rise?

1.10 to the power 0.576 ≈ 1.0564, so about 5.6%.
:::

::: check
Won per dollar rose 3% while DXY rose 6% over the same period. Was the won stronger or weaker than the other currencies?

Relatively stronger. While the dollar gained 6% on the six currencies, it gained only 3% on the won, so the won weakened less than they did.
:::

::: check
Rebuild it without looking: write a function that takes a dictionary of weights and a dictionary of "foreign per dollar" rates and returns DXY. Why multiply instead of add?

Multiply the constant `C` by each currency's `rate ** weight`. Multiplying makes each currency's rate of change feed into the index's rate of change by its weight, so the size of the rate's unit (150 for the yen, 0.88 for the franc) doesn't distort the result.
:::
