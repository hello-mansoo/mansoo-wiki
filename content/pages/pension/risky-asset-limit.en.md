---
{
  "title": "Risky asset limit in retirement pensions",
  "summary": "Risky assets in a retirement pension may make up at most 70% of the balance, and some diversified products are left out of the calculation."
}
---
## Why bother?

You want to put your whole IRP into a stock fund. Why does the order get blocked?

A retirement pension is money for old age, so a big loss leaves too little time to rebuild it. The law therefore keeps DB, DC and IRP balances from piling into risky assets such as stocks by setting **a ceiling of 70%**. At the same time, products that already spread their risk internally are left out of the calculation, so the rule does not end up merely over-cautious.

## Names first

- **Risky asset**: an investment, such as a stock fund, whose price can move a lot and which counts against the cap. The regulation decides what counts, not the product's name.
- **Aggregate limit**: the largest share that may go into risky assets: 70% of the employer's total balance for DB, and 70% of each member's total balance for DC and IRP (Employee Retirement Benefit Security Act Enforcement Rule art. 10(1)).
- **Investments left out of the calculation**: principal-and-interest guaranteed products, bond-mixed funds that may hold less than 50% in stocks, money market funds (MMF), and for DC and IRP, qualified TDFs and approved default options, among others (Retirement Pension Supervisory Regulation art. 11(1)). These do not hit the cap even at 100% of the balance.
- **What cannot be held at all**: in DC and IRP, single company shares bought directly, stock-linked bonds such as convertible bonds, private funds and so on (same article, (2)). Funds whose derivative risk exposure exceeds 40% of their assets (leveraged and inverse ETFs, for example) are taken off the list of securities that may be held (art. 9(1)).

As an analogy, the 70% cap is a mark drawn on a jug. You can pour risky assets in only up to the mark, while products left out of the calculation go into a separate compartment.

## Step by step

Follow a made-up IRP balance of 10,000,000 won. At first it is all cash.

::: sketch
```json
{"caption": "The 70% risky-asset cap on an IRP of 1,000: the line sits at 70% of the whole balance (unit: 10,000 won)", "kind": "frames", "width": 720, "height": 420, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "IRP of 1,000 · all cash so far", "tone": "red"}, {"id": "sh", "type": "text", "x": 24, "y": 66, "label": "risky share 0%", "size": 22}, {"id": "s2", "type": "box", "x": 30, "y": 170, "w": 550, "h": 64, "label": "cash 1,000", "size": 18}, {"id": "cap", "type": "line", "x": 415, "y": 140, "x2": 415, "y2": 264, "tone": "red"}, {"id": "capt", "type": "text", "x": 375, "y": 282, "label": "70% line = 700", "tone": "red", "size": 18}], "note": "A made-up IRP holds **1,000** in cash. The bar is the whole balance, and the red vertical line sits at 70% of it. Risky assets must not go past that line."}, {"title": "ETF 700", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Buy 700 of a stock ETF", "tone": "red"}, {"id": "sh", "type": "text", "x": 24, "y": 66, "label": "risky share 70%", "size": 22}, {"id": "s0", "type": "box", "x": 30, "y": 170, "w": 385, "h": 64, "label": "stock ETF 700", "tone": "red", "fill": "hachure", "size": 18}, {"id": "s2", "type": "box", "x": 415, "y": 170, "w": 165, "h": 64, "label": "cash 300", "size": 18}], "note": "Buy **700** of a stock ETF. The risky share is 700 ÷ 1,000 = ==70%==, right on the line.", "guess": {"ask": "What if you buy 100 more of the ETF?", "choices": ["allowed", "refused"], "answer": ["refused"]}}, {"title": "100 more ETF?", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Try to buy 100 more of the ETF", "tone": "red"}, {"id": "try", "type": "box", "x": 415, "y": 100, "w": 64, "h": 44, "label": "+100", "tone": "red", "fill": "hachure", "size": 18}, {"id": "tryt", "type": "text", "x": 24, "y": 330, "label": "+100 → 800 ÷ 1,000 = 80% → refused", "tone": "red", "size": 20}], "note": "Buying 100 more ETF would make it 800 ÷ 1,000 = **80%**. An instruction that goes past 70% is ==refused==."}, {"title": "qualified TDF 300", "remove": ["s2", "try", "tryt"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Buy a qualified TDF with the 300 left", "tone": "red"}, {"id": "s1", "type": "box", "x": 415, "y": 170, "w": 165, "h": 64, "label": "TDF 300", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "okt", "type": "text", "x": 24, "y": 330, "label": "the TDF is left out of the cap", "size": 20}], "note": "The 300 left buys a **qualified TDF**. A qualified TDF is left out of the risky-asset calculation, so risky assets stay at 700 and the share stays ==70%==.", "guess": {"ask": "A year later, ETF +20% and TDF +10%: the risky share is…", "choices": ["70%", "about 71.8%", "80%"], "answer": ["about 71.8%"]}}, {"title": "a year later", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "A year later · ETF +20%, TDF +10%", "tone": "red"}, {"id": "sh", "type": "text", "x": 24, "y": 66, "label": "risky share 71.8%", "size": 22}, {"id": "s0", "type": "box", "x": 30, "y": 170, "w": 462, "h": 64, "label": "stock ETF 840", "tone": "red", "fill": "hachure", "size": 18}, {"id": "s1", "type": "box", "x": 492, "y": 170, "w": 181.5, "h": 64, "label": "TDF 330", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "cap", "type": "line", "x": 480.5, "y": 140, "x2": 480.5, "y2": 264, "tone": "red"}, {"id": "capt", "type": "text", "x": 440.5, "y": 282, "label": "70% line = 819", "tone": "red", "size": 18}, {"id": "okt", "type": "text", "x": 24, "y": 330, "label": "over by price moves: not a breach · no more buying", "size": 20}], "note": "A year later the ETF is up 20% to 840 and the TDF up 10% to 330. The whole is 1,170, so the 70% line moves to 819. The risky share is 840 ÷ 1,170 = ==about 71.8%==. Going over through price moves is not a breach, but an instruction to **buy more** risky assets is blocked."}]}
```
:::

The bar is the whole balance (unit: 10,000 won). Red is risky assets, blue is the qualified TDF left out of the cap, and the outlined part is cash. The red vertical line sits at 70% of the whole, so when the balance grows, the line moves right with it.

Let's check the share calculation in code.

```python
# Unit: 10,000 won. A made-up IRP. Risky share = risky assets / whole balance (products left out of the cap still count in the whole).
def risky_share(risky, total):
    return risky / total

def can_buy_risky(risky, total, amount):
    return (risky + amount) / total <= 0.70     # paid from cash or by selling something else, so the whole balance stays the same

print(f"ETF 700, whole 1,000: {risky_share(700, 1000):.1%}")
print("Can it buy 100 more ETF:", can_buy_risky(700, 1000, 100))
etf, tdf = 700 * 1.20, 300 * 1.10              # a year later: ETF +20%, qualified TDF +10%
print(f"A year later ETF {etf:g}, TDF {tdf:g}: {risky_share(etf, etf + tdf):.1%}")
print("Can it buy 10 more ETF now:", can_buy_risky(etf, etf + tdf, 10))
```

Output

```text
ETF 700, whole 1,000: 70.0%
Can it buy 100 more ETF: False
A year later ETF 840, TDF 330: 71.8%
Can it buy 10 more ETF now: False
```

Going over 70% through price moves, as at the end, is not treated as a breach. The financial company must tell the member right away (Retirement Pension Supervisory Regulation art. 13(2)). But since the share is already above 70%, an instruction to buy more risky assets hits the cap.

## Why it works

1. If retirement money piles into one kind of asset, a fall in that one asset decides the whole result.
2. Keeping at least 30% in lower-risk assets makes the worst-case loss smaller.
3. TDFs and bond-mixed funds already limit their risky share inside the product; counting them inside the 70% as well would limit the same risk twice. So products that meet set standards are left out.
4. Leveraged products multiply losses even while tracking the same index, and depending on the path can do worse than the index itself. Instead of allowing such funds within the cap, the regulation removes them from what may be held, using derivative risk exposure as the test.

## Where it breaks

- **Pension savings accounts are outside this rule.** They are pension accounts under the Income Tax Act, not under the pension act.
- **"Risky asset" is set by the regulation, not by the product's name.** A fund called "mixed" still counts as risky if it may hold 50% or more in stocks.
- **The exclusions for qualified TDFs and default options apply only to DC and IRP** (art. 11(1), proviso).
- **Securities issued by the employer's affiliates** are capped separately at 20% for DC and 30% for IRP, and DB plans may not hold them (art. 10(3)).

## Check yourself

::: check
An IRP of 1,000 holds 700 in a stock fund and 300 in a bond-mixed fund that may hold up to 40% in stocks. Does it break the cap?

No. A bond-mixed fund that may hold less than 50% in stocks is left out of the calculation, so risky assets are the stock fund's 700, a share of 70%.
:::

::: check
An IRP's risky share has risen to 75% because prices went up. Say what it can and cannot do.

Going over through price moves is not a breach, so it can stay as it is. But an instruction to buy more risky assets would exceed the cap, so it cannot; to lower the share, sell some or add more of the products left out of the calculation.
:::

::: check
Work it out without looking. In an IRP of 2,000, how much risky assets can it hold at most? What if it already holds 500 of a qualified TDF?

The 70% line is 2,000 × 70% = 1,400. A qualified TDF is left out of the calculation, so even with 500 in the TDF it can still hold up to 1,400 in risky assets (if money is left to buy them).
:::
