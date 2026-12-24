---
{
  "title": "Rebalancing (constant mix vs buy-and-hold)",
  "summary": "Trading the weights that prices have pushed off target back to the target weights you set."
}
---
## Why bother?

You start with 60% stocks and 40% bonds. If stocks rise 30% in a year, what happens to the weights?

Stocks go past 65%. Without noticing, you're carrying more risk than you signed up for. Rebalancing puts the weights back to the target, so **the size of your risk stays what you agreed to at the start**. It's also a trade that "sells a little of what rose and buys a little of what fell", so depending on how markets move, it affects returns too.

## Names first

- **Asset allocation**: deciding what share of your money goes into assets such as stocks and bonds.
- **Target weight**: the share set for each asset. Here, 60% stocks and 40% bonds.
- **Rebalancing**: trading the actual weights back to the target weights.
- **Constant mix**: going back to the target weights at every set interval.
- **Buy-and-hold**: buying at the starting weights and then doing nothing.

Think of keeping a car in its lane. When the car drifts a little, you turn the wheel back a little. The lane is the target weight; turning the wheel back is rebalancing.

## Step by step

An example (assumed). Split 10 million won into 6 million in stocks and 4 million in bonds. Bonds earn +3% every year; stocks swing +30%, −20%, +30%, −20%. One account is left alone; the other is put back to 60:40 every year. Amounts are in units of 10,000 won (so 600 means 6 million won), and costs and taxes are zero.

::: sketch
```json
{"caption": "Two 60:40 accounts (made-up): left alone vs put back to 60:40 every year (units of 10,000 won)", "kind": "frames", "width": 860, "height": 440, "frames": [{"title": "start", "add": [{"id": "base", "type": "line", "x": 36, "y": 390, "x2": 384, "y2": 390}, {"id": "lh", "type": "text", "x": 75.8, "y": 414, "label": "left alone", "size": 18}, {"id": "lr", "type": "text", "x": 235.3, "y": 414, "label": "60:40 yearly", "size": 18}, {"id": "hs", "type": "box", "x": 56, "y": 240, "w": 134, "h": 150, "label": "stock 600.0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "hb", "type": "box", "x": 56, "y": 140, "w": 134, "h": 100, "label": "bond 400.0", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "hw", "type": "text", "x": 66.6, "y": 122, "label": "stock 60.0%", "size": 19}, {"id": "rs", "type": "box", "x": 226, "y": 240, "w": 134, "h": 150, "label": "stock 600.0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rb", "type": "box", "x": 226, "y": 140, "w": 134, "h": 100, "label": "bond 400.0", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rw", "type": "text", "x": 236.6, "y": 122, "label": "stock 60.0%", "size": 19}, {"id": "p0", "type": "text", "x": 420, "y": 90, "label": "start: stock 600, bond 400", "size": 20}], "note": "Both accounts start with 600 in stock and 400 in bonds: ==60% stock==.", "guess": {"ask": "Stock +30%, bonds +3%. Stock weight if left alone?", "choices": ["60.0%", "65.4%", "78.0%"], "answer": ["65.4%"]}}, {"title": "year 1: +30%", "add": [{"id": "hs", "type": "box", "x": 56, "y": 195, "w": 134, "h": 195, "label": "stock 780.0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "hb", "type": "box", "x": 56, "y": 92, "w": 134, "h": 103, "label": "bond 412.0", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "hw", "type": "text", "x": 66.6, "y": 74, "label": "stock 65.4%", "size": 19}, {"id": "rs", "type": "box", "x": 226, "y": 211.2, "w": 134, "h": 178.8, "label": "stock 715.2", "tone": "red", "fill": "hachure", "size": 18}, {"id": "rb", "type": "box", "x": 226, "y": 92, "w": 134, "h": 119.2, "label": "bond 476.8", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rw", "type": "text", "x": 236.6, "y": 74, "label": "stock 60.0%", "size": 19}, {"id": "p0", "type": "text", "x": 420, "y": 90, "label": "year 1: stock +30%, bond +3%", "size": 20}, {"id": "p1", "type": "text", "x": 420, "y": 134, "label": "after the move: stock 65.4%", "size": 20}, {"id": "p2", "type": "text", "x": 420, "y": 178, "label": "sell 64.8 of stock, buy bonds", "tone": "red", "size": 20}, {"id": "p3", "type": "text", "x": 420, "y": 232, "label": "total, left alone 1,192.0", "size": 19}, {"id": "p4", "type": "text", "x": 420, "y": 270, "label": "total, 60:40 1,192.0", "size": 19}], "note": "Stocks rise 30% to 780. In the account left alone, stock is now **65.4%**. The other account ==sells 64.8 of stock== to get back to 60%.", "guess": {"ask": "Stocks fall 20%. The rebalanced account...?", "choices": ["sells stock", "buys stock", "does nothing"], "answer": ["buys stock"]}}, {"title": "year 2: −20%", "add": [{"id": "hs", "type": "box", "x": 56, "y": 234, "w": 134, "h": 156, "label": "stock 624.0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "hb", "type": "box", "x": 56, "y": 127.9, "w": 134, "h": 106.1, "label": "bond 424.4", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "hw", "type": "text", "x": 66.6, "y": 109.9, "label": "stock 59.5%", "size": 19}, {"id": "rs", "type": "box", "x": 226, "y": 230.5, "w": 134, "h": 159.5, "label": "stock 638.0", "tone": "red", "fill": "hachure", "size": 18}, {"id": "rb", "type": "box", "x": 226, "y": 124.2, "w": 134, "h": 106.3, "label": "bond 425.3", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rw", "type": "text", "x": 236.6, "y": 106.2, "label": "stock 60.0%", "size": 19}, {"id": "p0", "type": "text", "x": 420, "y": 90, "label": "year 2: stock -20%, bond +3%", "size": 20}, {"id": "p1", "type": "text", "x": 420, "y": 134, "label": "after the move: stock 53.8%", "size": 20}, {"id": "p2", "type": "text", "x": 420, "y": 178, "label": "sell bonds, buy 65.8 of stock", "tone": "red", "size": 20}, {"id": "p3", "type": "text", "x": 420, "y": 232, "label": "total, left alone 1,048.4", "size": 19}, {"id": "p4", "type": "text", "x": 420, "y": 270, "label": "total, 60:40 1,063.3", "size": 19}], "note": "Stocks fall 20%. The account left alone is back to 59.5%. The rebalanced one dropped to 53.8%, so it ==buys 65.8 of stock back==. It buys cheaply in the down year what it sold in the up year.", "guess": {"ask": "+30% again. The rebalanced account...?", "choices": ["sells stock", "buys stock"], "answer": ["sells stock"]}}, {"title": "year 3: +30%", "add": [{"id": "hs", "type": "box", "x": 56, "y": 187.2, "w": 134, "h": 202.8, "label": "stock 811.2", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "hb", "type": "box", "x": 56, "y": 77.9, "w": 134, "h": 109.3, "label": "bond 437.1", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "hw", "type": "text", "x": 66.6, "y": 59.9, "label": "stock 65.0%", "size": 19}, {"id": "rs", "type": "box", "x": 226, "y": 199.9, "w": 134, "h": 190.1, "label": "stock 760.4", "tone": "red", "fill": "hachure", "size": 18}, {"id": "rb", "type": "box", "x": 226, "y": 73.1, "w": 134, "h": 126.7, "label": "bond 507.0", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rw", "type": "text", "x": 236.6, "y": 55.1, "label": "stock 60.0%", "size": 19}, {"id": "p0", "type": "text", "x": 420, "y": 90, "label": "year 3: stock +30%, bond +3%", "size": 20}, {"id": "p1", "type": "text", "x": 420, "y": 134, "label": "after the move: stock 65.4%", "size": 20}, {"id": "p2", "type": "text", "x": 420, "y": 178, "label": "sell 68.9 of stock, buy bonds", "tone": "red", "size": 20}, {"id": "p3", "type": "text", "x": 420, "y": 232, "label": "total, left alone 1,248.3", "size": 19}, {"id": "p4", "type": "text", "x": 420, "y": 270, "label": "total, 60:40 1,267.4", "size": 19}], "note": "+30% again. The lone account is 65.0% stock, the rebalanced one 65.4%, so it ==sells 68.9==. Totals: 1,248.3 left alone, 1,267.4 rebalanced.", "guess": {"ask": "After four years, which has more?", "choices": ["left alone", "rebalanced", "the same"], "answer": ["rebalanced"]}}, {"title": "year 4: −20%", "add": [{"id": "hs", "type": "box", "x": 56, "y": 227.8, "w": 134, "h": 162.2, "label": "stock 649.0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "hb", "type": "box", "x": 56, "y": 115.2, "w": 134, "h": 112.6, "label": "bond 450.2", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "hw", "type": "text", "x": 66.6, "y": 97.2, "label": "stock 59.0%", "size": 19}, {"id": "rs", "type": "box", "x": 226, "y": 220.4, "w": 134, "h": 169.6, "label": "stock 678.3", "tone": "red", "fill": "hachure", "size": 18}, {"id": "rb", "type": "box", "x": 226, "y": 107.4, "w": 134, "h": 113.1, "label": "bond 452.2", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rw", "type": "text", "x": 236.6, "y": 89.4, "label": "stock 60.0%", "size": 19}, {"id": "p0", "type": "text", "x": 420, "y": 90, "label": "year 4: stock -20%, bond +3%", "size": 20}, {"id": "p1", "type": "text", "x": 420, "y": 134, "label": "after the move: stock 53.8%", "size": 20}, {"id": "p2", "type": "text", "x": 420, "y": 178, "label": "sell bonds, buy 70.0 of stock", "tone": "red", "size": 20}, {"id": "p3", "type": "text", "x": 420, "y": 232, "label": "total, left alone 1,099.2", "size": 19}, {"id": "p4", "type": "text", "x": 420, "y": 270, "label": "total, 60:40 1,130.5", "size": 19}], "note": "−20% again. The rebalanced account ==buys 70.0== to get back to 60%. After four years the totals are **1,099.2** left alone and **1,130.5** rebalanced.", "guess": {"ask": "If stocks rose 20% every year, which ends higher?", "choices": ["left alone", "rebalanced"], "answer": ["left alone"]}}, {"title": "summary", "add": [{"id": "rs", "type": "box", "x": 226, "y": 220.4, "w": 134, "h": 169.6, "label": "stock 678.3", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p0", "type": "text", "x": 420, "y": 90, "label": "choppy stock, after 4 years", "size": 20}, {"id": "p1", "type": "text", "x": 420, "y": 134, "label": "alone 1,099.2, 60:40 1,130.5", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 420, "y": 190, "label": "steady +20% stock instead", "size": 20}, {"id": "p3", "type": "text", "x": 420, "y": 234, "label": "alone 1,694.4, 60:40 1,642.0", "tone": "blue", "size": 20}, {"id": "p4", "type": "text", "x": 420, "y": 278, "label": "but alone ends 73.4% stock", "size": 19}], "note": "On the choppy path, rebalancing ended ==31.4 ahead==. But if stocks rise steadily, the lone account ends higher (1,694.4), while its stock weight grows to **73.4%**. Rebalancing is really about keeping the weights, that is, the risk."}]}
```
:::

The left bar is the account left alone; the right bar is the account put back to 60:40 every year. Blue is stock, gray is bonds, and the number on top is the stock weight.

Now run the same thing for two paths: the choppy stock and a stock that rises steadily (+20% a year).

```python
def simulate(stock_returns, bond_return, rebalance):
    s, b = 600.0, 400.0                     # units of 10,000 won: stock 600, bond 400 (60:40)
    for year, r in enumerate(stock_returns, 1):
        s *= 1 + r
        b *= 1 + bond_return
        line = f"  year {year} stock {r:+.0%}: stock {s:6.1f} bond {b:6.1f} (stock {s / (s + b):.1%})"
        if rebalance:
            total = s + b
            line += f" -> stock {total * 0.6 - s:+.1f}"
            s, b = total * 0.6, total * 0.4
        print(line)
    return s + b

paths = {"choppy stock": [0.30, -0.20, 0.30, -0.20], "steadily rising stock": [0.20, 0.20, 0.20, 0.20]}
for name, path in paths.items():
    for reb in (False, True):
        print(name, "| back to 60:40 every year" if reb else "| left alone")
        print(f"  final {simulate(path, 0.03, reb):.1f}")
```

Output

```text
choppy stock | left alone
  year 1 stock +30%: stock  780.0 bond  412.0 (stock 65.4%)
  year 2 stock -20%: stock  624.0 bond  424.4 (stock 59.5%)
  year 3 stock +30%: stock  811.2 bond  437.1 (stock 65.0%)
  year 4 stock -20%: stock  649.0 bond  450.2 (stock 59.0%)
  final 1099.2
choppy stock | back to 60:40 every year
  year 1 stock +30%: stock  780.0 bond  412.0 (stock 65.4%) -> stock -64.8
  year 2 stock -20%: stock  572.2 bond  491.1 (stock 53.8%) -> stock +65.8
  year 3 stock +30%: stock  829.3 bond  438.1 (stock 65.4%) -> stock -68.9
  year 4 stock -20%: stock  608.4 bond  522.2 (stock 53.8%) -> stock +70.0
  final 1130.5
steadily rising stock | left alone
  year 1 stock +20%: stock  720.0 bond  412.0 (stock 63.6%)
  year 2 stock +20%: stock  864.0 bond  424.4 (stock 67.1%)
  year 3 stock +20%: stock 1036.8 bond  437.1 (stock 70.3%)
  year 4 stock +20%: stock 1244.2 bond  450.2 (stock 73.4%)
  final 1694.4
steadily rising stock | back to 60:40 every year
  year 1 stock +20%: stock  720.0 bond  412.0 (stock 63.6%) -> stock -40.8
  year 2 stock +20%: stock  815.0 bond  466.4 (stock 63.6%) -> stock -46.2
  year 3 stock +20%: stock  922.6 bond  527.9 (stock 63.6%) -> stock -52.3
  year 4 stock +20%: stock 1044.4 bond  597.6 (stock 63.6%) -> stock -59.2
  final 1642.0
```

On the choppy path, rebalancing every year ends with 1,130.5, more than leaving it alone (1,099.2). The stock sold in up years was bought back cheaply in down years. On the steady path it's the other way round: 1,642.0 against 1,694.4, because it kept trimming a stock that kept rising. But the account left alone ended up 73.4% in stocks, carrying more risk than at the start.

## Why it works

1. Rebalancing's rule is "sell what has grown in weight". A bigger weight means that asset rose relative to the other.
2. If the price comes back down after rising, you sold high; if it keeps rising, you sold too early.
3. So rebalancing's real purpose is not more return but **keeping the risk (the weights) steady**; the difference in returns is a side effect of the path.

::: assume
**Assumptions**: costs and taxes are zero, and you rebalance once a year at exact prices. The stock and bond paths are made up.

**Do real data agree?** Perold and Sharpe (1988) compared buy-and-hold, constant mix, and a strategy that cuts risky assets as they fall. They concluded that constant mix beats buy-and-hold in markets that swing without direction, and lags in markets with a lasting trend. The two paths above show exactly those two cases. That is an analysis of how the strategies behave. Which case was more common in real markets depends on the period, and this page did not check it against real price data.

**Another explanation**: the claim that "rebalancing always adds return" hides the assumption that "markets swing and come back". If rebalancing won over some period, that may be thanks to that period having lots of reversals rather than to rebalancing itself.
:::

## Where it breaks

- **Too often**: rebalance daily and trading costs can outweigh the gain. Set an interval (quarterly, yearly) or a band (only when a weight is more than ±5 percentage points off target).
- **Tax**: selling an asset that rose can be taxable. It depends on the account type, so check the tax pages.
- **Rebalance with new money**: instead of selling, put new money into the underweight asset first. You get back toward the target with fewer trades and less tax.

## Check yourself

::: check
Explain, in terms of "what gets sold and when", why rebalancing helps in choppy markets and hurts in trending ones.

You sell the asset whose weight grew, that is, the one that rose. If its price then comes back, you sold high and gain; if it keeps rising, you sold early what was about to rise further, and lose.
:::

::: check
On the steady path, rebalancing earned less. Why rebalance anyway?

Left alone, the stock weight grows from 60% to 73.4%, so you'd carry more downside risk than you chose. Rebalancing keeps the size of the risk as agreed.
:::

::: check
Redo it without looking: stock 600 and bond 400; a year later stocks are +30% and bonds +3%. How much stock must you sell to get back to 60:40?

Stock 780 and bond 412 make 1,192. The target for stock is 1,192 × 0.6 = 715.2, so sell 64.8 and buy bonds with it.
:::
