---
{
  "title": "Transaction costs and slippage",
  "summary": "How much fees, taxes, the spread and slippage take from one buy-and-sell, and how they pile up with every trade."
}
---
## Why bother?

You bought at 10,000 won and sold at 10,000 won. Did you break even?

No. Backtests and back-of-the-envelope math usually assume you trade "at the price you saw". In reality, buying right away means paying the higher price a seller asked, paying fees and taxes, and, if your order is big, buying at worse prices too. One trade's cost looks small, but trade often and it can take most of your return. A return before costs is a number you can never actually collect.

## Names first

- **Explicit cost**: costs with a stated amount, such as commissions and taxes.
- **Bid-ask spread**: the gap between the highest buy quote and the lowest sell quote. Buy and sell at once and you lose this much.
- **Slippage**: the difference between the price you saw when deciding and your actual average fill price. It grows when you order more than the first quote's quantity.
- **Market impact**: your own order moving the price. Bigger orders move it more.
- **Implementation shortfall**: the difference between "trading on paper at the decision price" and what actually happened. Perold (1988) proposed it; it captures all the costs above, plus the opportunity cost of what never got filled, in one number.

Think of a currency exchange booth. Buy dollars and sell them straight back, and even if the rate hasn't moved you get back less, by the gap between their buying and selling prices.

## Step by step

All numbers below are **assumed values to show the arithmetic** (a 0.02% fee each way, a 0.2% tax on sales). Check real tax rates on the tax page and your broker's notices.

Starting point: you see a mid price of 10,000 won and decide to buy 1,000 shares. The order book looks like this.

| Ask (you buy) | Quantity | Bid (you sell) | Quantity |
|---|---|---|---|
| 10,010 | 600 | 9,990 | 600 |
| 10,020 | 400 | 9,980 | 400 |

1. **Market buy**: 600 shares at 10,010 won and the remaining 400 at 10,020. The average is 10,014 won.
2. Add the **fee** and you know what you paid.
3. With the price not moving at all, **market sell** at once: 600 at 9,990 and 400 at 9,980. The average is 9,986 won.
4. Take off the **fee and tax** and you know what you received.

```python
qty = 1000
asks = [(10010, 600), (10020, 400)]   # sell quotes: (price, quantity) — taken when you buy
bids = [(9990, 600), (9980, 400)]     # buy quotes: (price, quantity) — taken when you sell
mid = 10000                           # mid price seen when deciding
fee = 0.0002                          # fee 0.02% (assumed, each way)
tax = 0.002                           # tax on sales 0.2% (assumed)

def fill(book, n):
    cost = 0
    for price, size in book:
        take = min(n, size)
        cost += price * take
        n -= take
    return cost

buy = fill(asks, qty)
sell = fill(bids, qty)
paid = buy * (1 + fee)
got = sell * (1 - fee - tax)
paper = mid * qty
print(f"average buy {buy / qty:.0f} won, average sell {sell / qty:.0f} won")
print(f"paid {paid:,.0f} won, received {got:,.0f} won, loss {paid - got:,.0f} won")
print(f"round trip = {(paid - got) / paper:.3%} of the decision amount")
print(f"  spread + slippage {(buy - sell) / paper:.3%}, fees {(buy + sell) * fee / paper:.3%}, tax {sell * tax / paper:.3%}")
c = (paid - got) / paper
for n in (12, 50, 250):
    print(f"{n} round trips a year: total cost {c * n:.1%}")
```

Output

```text
average buy 10014 won, average sell 9986 won
paid 10,016,003 won, received 9,964,031 won, loss 51,972 won
round trip = 0.520% of the decision amount
  spread + slippage 0.280%, fees 0.040%, tax 0.200%
12 round trips a year: total cost 6.2%
50 round trips a year: total cost 26.0%
250 round trips a year: total cost 129.9%
```

The price never moved, yet 0.52% is gone. The last three lines simply multiply the round-trip cost by the number of trips. At one round trip a day (about 250 a year), a rule must earn more than its whole capital each year just to break even.

Now watch that 0.52% eat a strategy's six trades one at a time. The returns before costs are made up for the example.

::: sketch
```json
{"caption": "A 0.52% round-trip cost eats a strategy's six trades one by one (gross returns are an example)", "kind": "frames", "width": 880, "height": 420, "frames": [{"title": "cost of one round trip", "add": [{"id": "cs0", "type": "box", "x": 150, "y": 276, "w": 90, "h": 84, "tone": "blue", "fill": "hachure"}, {"id": "cl0", "type": "text", "x": 262, "y": 318, "label": "spread + slippage 0.28%", "size": 19}, {"id": "cs1", "type": "box", "x": 150, "y": 264, "w": 90, "h": 12, "tone": "red", "fill": "hachure"}, {"id": "cl1", "type": "text", "x": 262, "y": 270, "label": "fees 0.04%", "size": 19}, {"id": "cs2", "type": "box", "x": 150, "y": 204.1, "w": 90, "h": 59.9, "tone": "mute", "fill": "hachure"}, {"id": "cl2", "type": "text", "x": 262, "y": 234, "label": "tax 0.20% (assumed)", "size": 19}, {"id": "ct", "type": "text", "x": 150, "y": 178.1, "label": "round trip 0.52%", "tone": "red", "size": 22}], "note": "In the order-book example above, buying and selling at once loses ==0.52%==: spread and slippage 0.28%, fees 0.04%, tax 0.20% (assumed). This cost comes back **on every trade**.", "guess": {"ask": "A trade makes +1.00% before costs. After?", "choices": ["+1.00%", "+0.48%", "−0.52%"], "answer": ["+0.48%"]}}, {"title": "trade 1", "remove": ["cs0", "cl0", "cs1", "cl1", "cs2", "cl2", "ct"], "add": [{"id": "ax", "type": "line", "x": 70, "y": 354, "x2": 554, "y2": 354, "tone": "mute"}, {"id": "ref", "type": "line", "x": 70, "y": 241, "x2": 554, "y2": 241, "tone": "mute"}, {"id": "refl", "type": "text", "x": 20, "y": 241, "label": "100", "tone": "mute", "size": 18}, {"id": "x0", "type": "text", "x": 65.2, "y": 376, "label": "start", "tone": "mute", "size": 18}, {"id": "x1", "type": "text", "x": 158.4, "y": 376, "label": "1", "tone": "red", "size": 18}, {"id": "ga1", "type": "line", "x": 90, "y": 241, "x2": 164, "y2": 179}, {"id": "na1", "type": "line", "x": 90, "y": 241, "x2": 164, "y2": 211.2, "tone": "blue"}, {"id": "gd0", "type": "circle", "x": 90, "y": 241, "r": 4, "fill": "solid"}, {"id": "nd0", "type": "circle", "x": 90, "y": 241, "r": 4, "tone": "blue", "fill": "solid"}, {"id": "gd1", "type": "circle", "x": 164, "y": 179, "r": 6, "fill": "solid"}, {"id": "nd1", "type": "circle", "x": 164, "y": 211.2, "r": 6, "tone": "red", "fill": "solid"}, {"id": "gl", "type": "text", "x": 178, "y": 179, "label": "101.00", "size": 19}, {"id": "nl", "type": "text", "x": 178, "y": 211.2, "label": "100.48", "tone": "blue", "size": 19}, {"id": "r0", "type": "text", "x": 650, "y": 60, "label": "trade 1", "size": 22}, {"id": "r1", "type": "text", "x": 650, "y": 96, "label": "before +1.00%", "size": 19}, {"id": "r2", "type": "text", "x": 650, "y": 132, "label": "after +0.48%", "tone": "red", "size": 19}, {"id": "lg", "type": "text", "x": 650, "y": 210, "label": "before costs", "size": 18}, {"id": "lgl", "type": "line", "x": 610, "y": 210, "x2": 640, "y2": 210}, {"id": "ln", "type": "text", "x": 650, "y": 244, "label": "after costs", "tone": "blue", "size": 18}, {"id": "lnl", "type": "line", "x": 610, "y": 244, "x2": 640, "y2": 244, "tone": "blue"}], "note": "Trade 1 makes +1.00% before costs. Take off 0.52% and only ==+0.48%== is left: nearly half the gain goes to costs.", "guess": {"ask": "A −0.50% trade before costs. After?", "choices": ["−0.50%", "−0.02%", "−1.02%"], "answer": ["−1.02%"]}}, {"title": "trade 2", "add": [{"id": "x1", "type": "text", "x": 158.4, "y": 376, "label": "1", "tone": "mute", "size": 18}, {"id": "x2", "type": "text", "x": 232.4, "y": 376, "label": "2", "tone": "red", "size": 18}, {"id": "ga2", "type": "line", "x": 164, "y": 179, "x2": 238, "y2": 210.3}, {"id": "na2", "type": "line", "x": 164, "y": 211.2, "x2": 238, "y2": 274.7, "tone": "blue"}, {"id": "gd1", "type": "circle", "x": 164, "y": 179, "r": 4, "fill": "solid"}, {"id": "nd1", "type": "circle", "x": 164, "y": 211.2, "r": 4, "tone": "blue", "fill": "solid"}, {"id": "gd2", "type": "circle", "x": 238, "y": 210.3, "r": 6, "fill": "solid"}, {"id": "nd2", "type": "circle", "x": 238, "y": 274.7, "r": 6, "tone": "red", "fill": "solid"}, {"id": "gl", "type": "text", "x": 252, "y": 210.3, "label": "100.50", "size": 19}, {"id": "nl", "type": "text", "x": 252, "y": 274.7, "label": "99.46", "tone": "blue", "size": 19}, {"id": "r0", "type": "text", "x": 650, "y": 60, "label": "trade 2", "size": 22}, {"id": "r1", "type": "text", "x": 650, "y": 96, "label": "before −0.50%", "size": 19}, {"id": "r2", "type": "text", "x": 650, "y": 132, "label": "after −1.02%", "tone": "red", "size": 19}], "note": "Trade 2 is −0.50%. With costs it becomes **−1.02%**: losing trades pay the same cost. The after-cost account dips below 100 for the first time."}, {"title": "trade 3", "add": [{"id": "x2", "type": "text", "x": 232.4, "y": 376, "label": "2", "tone": "mute", "size": 18}, {"id": "x3", "type": "text", "x": 306.4, "y": 376, "label": "3", "tone": "red", "size": 18}, {"id": "ga3", "type": "line", "x": 238, "y": 210.3, "x2": 312, "y2": 160.5}, {"id": "na3", "type": "line", "x": 238, "y": 274.7, "x2": 312, "y2": 257.4, "tone": "blue"}, {"id": "gd2", "type": "circle", "x": 238, "y": 210.3, "r": 4, "fill": "solid"}, {"id": "nd2", "type": "circle", "x": 238, "y": 274.7, "r": 4, "tone": "blue", "fill": "solid"}, {"id": "gd3", "type": "circle", "x": 312, "y": 160.5, "r": 6, "fill": "solid"}, {"id": "nd3", "type": "circle", "x": 312, "y": 257.4, "r": 6, "tone": "red", "fill": "solid"}, {"id": "gl", "type": "text", "x": 326, "y": 160.5, "label": "101.30", "size": 19}, {"id": "nl", "type": "text", "x": 326, "y": 257.4, "label": "99.73", "tone": "blue", "size": 19}, {"id": "r0", "type": "text", "x": 650, "y": 60, "label": "trade 3", "size": 22}, {"id": "r1", "type": "text", "x": 650, "y": 96, "label": "before +0.80%", "size": 19}, {"id": "r2", "type": "text", "x": 650, "y": 132, "label": "after +0.28%", "tone": "red", "size": 19}], "note": "It made +0.80%, but only +0.28% after costs. The gap between the lines widens by ==0.52%== per trade.", "guess": {"ask": "A +0.30% trade: profit after costs?", "choices": ["profit", "loss"], "answer": ["loss"]}}, {"title": "trade 4", "add": [{"id": "x3", "type": "text", "x": 306.4, "y": 376, "label": "3", "tone": "mute", "size": 18}, {"id": "x4", "type": "text", "x": 380.4, "y": 376, "label": "4", "tone": "red", "size": 18}, {"id": "ga4", "type": "line", "x": 312, "y": 160.5, "x2": 386, "y2": 141.7}, {"id": "na4", "type": "line", "x": 312, "y": 257.4, "x2": 386, "y2": 271, "tone": "blue"}, {"id": "gd3", "type": "circle", "x": 312, "y": 160.5, "r": 4, "fill": "solid"}, {"id": "nd3", "type": "circle", "x": 312, "y": 257.4, "r": 4, "tone": "blue", "fill": "solid"}, {"id": "gd4", "type": "circle", "x": 386, "y": 141.7, "r": 6, "fill": "solid"}, {"id": "nd4", "type": "circle", "x": 386, "y": 271, "r": 6, "tone": "red", "fill": "solid"}, {"id": "gl", "type": "text", "x": 400, "y": 141.7, "label": "101.60", "size": 19}, {"id": "nl", "type": "text", "x": 400, "y": 271, "label": "99.51", "tone": "blue", "size": 19}, {"id": "r0", "type": "text", "x": 650, "y": 60, "label": "trade 4", "size": 22}, {"id": "r1", "type": "text", "x": 650, "y": 96, "label": "before +0.30%", "size": 19}, {"id": "r2", "type": "text", "x": 650, "y": 132, "label": "after −0.22%", "tone": "red", "size": 19}], "note": "A +0.30% trade is **−0.22%** after costs. A trade that earns less than the cost loses money even when it wins."}, {"title": "trade 5", "add": [{"id": "x4", "type": "text", "x": 380.4, "y": 376, "label": "4", "tone": "mute", "size": 18}, {"id": "x5", "type": "text", "x": 454.4, "y": 376, "label": "5", "tone": "red", "size": 18}, {"id": "ga5", "type": "line", "x": 386, "y": 141.7, "x2": 460, "y2": 166.9}, {"id": "na5", "type": "line", "x": 386, "y": 271, "x2": 460, "y2": 327.7, "tone": "blue"}, {"id": "gd4", "type": "circle", "x": 386, "y": 141.7, "r": 4, "fill": "solid"}, {"id": "nd4", "type": "circle", "x": 386, "y": 271, "r": 4, "tone": "blue", "fill": "solid"}, {"id": "gd5", "type": "circle", "x": 460, "y": 166.9, "r": 6, "fill": "solid"}, {"id": "nd5", "type": "circle", "x": 460, "y": 327.7, "r": 6, "tone": "red", "fill": "solid"}, {"id": "gl", "type": "text", "x": 474, "y": 166.9, "label": "101.20", "size": 19}, {"id": "nl", "type": "text", "x": 474, "y": 327.7, "label": "98.60", "tone": "blue", "size": 19}, {"id": "r0", "type": "text", "x": 650, "y": 60, "label": "trade 5", "size": 22}, {"id": "r1", "type": "text", "x": 650, "y": 96, "label": "before −0.40%", "size": 19}, {"id": "r2", "type": "text", "x": 650, "y": 132, "label": "after −0.92%", "tone": "red", "size": 19}], "note": "−0.40% plus costs is −0.92%. The gap keeps widening.", "guess": {"ask": "After six trades, the after-cost account vs 100?", "choices": ["above", "below"], "answer": ["below"]}}, {"title": "trade 6", "add": [{"id": "x5", "type": "text", "x": 454.4, "y": 376, "label": "5", "tone": "mute", "size": 18}, {"id": "x6", "type": "text", "x": 528.4, "y": 376, "label": "6", "tone": "red", "size": 18}, {"id": "ga6", "type": "line", "x": 460, "y": 166.9, "x2": 534, "y2": 110.5}, {"id": "na6", "type": "line", "x": 460, "y": 327.7, "x2": 534, "y2": 304.5, "tone": "blue"}, {"id": "gd5", "type": "circle", "x": 460, "y": 166.9, "r": 4, "fill": "solid"}, {"id": "nd5", "type": "circle", "x": 460, "y": 327.7, "r": 4, "tone": "blue", "fill": "solid"}, {"id": "gd6", "type": "circle", "x": 534, "y": 110.5, "r": 6, "fill": "solid"}, {"id": "nd6", "type": "circle", "x": 534, "y": 304.5, "r": 6, "tone": "red", "fill": "solid"}, {"id": "gl", "type": "text", "x": 548, "y": 110.5, "label": "102.11", "size": 19}, {"id": "nl", "type": "text", "x": 548, "y": 304.5, "label": "98.97", "tone": "blue", "size": 19}, {"id": "r0", "type": "text", "x": 650, "y": 60, "label": "trade 6", "size": 22}, {"id": "r1", "type": "text", "x": 650, "y": 96, "label": "before +0.90%", "size": 19}, {"id": "r2", "type": "text", "x": 650, "y": 132, "label": "after +0.38%", "tone": "red", "size": 19}], "note": "The last trade makes +0.90%. The account before costs is at ==102.11==, after costs at **98.97**."}, {"title": "summary", "add": [{"id": "x6", "type": "text", "x": 528.4, "y": 376, "label": "6", "tone": "mute", "size": 18}, {"id": "gd6", "type": "circle", "x": 534, "y": 110.5, "r": 4, "fill": "solid"}, {"id": "nd6", "type": "circle", "x": 534, "y": 304.5, "r": 4, "tone": "blue", "fill": "solid"}, {"id": "r0", "type": "text", "x": 650, "y": 60, "label": "before +2.11%", "size": 19}, {"id": "r1", "type": "text", "x": 650, "y": 96, "label": "after −1.03%", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 650, "y": 132, "label": "costs 0.52 pp × 6", "size": 19}], "note": "The rule itself made +2.1% over six trades; after costs it's ==−1.0%==. Six costs took about 3 pp. At one round trip a day, costs alone come to about 130% a year."}]}
```
:::

The black line is the account before costs and the blue line the account with 0.52% taken off each trade. Both start at 100.

```python
gross = [1.0, -0.5, 0.8, 0.3, -0.4, 0.9]   # six trades' returns before costs (%), an example
cost = 0.52                                  # the round-trip cost found above (%)
a = b = 100.0
for i, g in enumerate(gross, 1):
    a *= 1 + g / 100
    b *= 1 + (g - cost) / 100
    print(f"trade {i}: before {g:+.2f}% -> {a:6.2f} | after {g - cost:+.2f}% -> {b:6.2f}")
```

Output

```text
trade 1: before +1.00% -> 101.00 | after +0.48% -> 100.48
trade 2: before -0.50% -> 100.50 | after -1.02% ->  99.46
trade 3: before +0.80% -> 101.30 | after +0.28% ->  99.73
trade 4: before +0.30% -> 101.60 | after -0.22% ->  99.51
trade 5: before -0.40% -> 101.20 | after -0.92% ->  98.60
trade 6: before +0.90% -> 102.11 | after +0.38% ->  98.97
```

## Why it works

1. In a market with a counterparty, buying right away means accepting the price set by someone who's waiting (the side with a limit order). The spread is the price of not waiting.
2. Each quote holds a set quantity, so a big order has to reach down to the next quote. That's why slippage depends on order size and how thick the book is, and why the same rule costs more as the money grows.
3. Costs come out of winning and losing trades alike. So they come straight off the expected value per trade and push up the breakeven win rate.

## Where it breaks

- **Dodging costs with limit orders**: you save the spread, but the price can run away and leave you unfilled. The profit or loss of the trade you missed is a cost that never shows up on a fee statement (implementation shortfall counts it).
- **Thinly traded stocks and hours**: the book is thin and the spread wide, so the same order slips much more. Take extra care right after the open, near the close, and in quiet after-hours trading.
- **Backtests that fill at the close**: assuming a perfect fill at the close sets spread and slippage to zero. At least subtract an assumed round-trip cost and recompute.
- **Simple sums are approximate**: multiplying by the count is an approximation. In reality the amount changes every trade, so costs compound.

## Check yourself

::: check
Name three reasons you lose money buying and selling at once even if the price doesn't move.

You buy at the ask and sell at the bid, losing the spread. Trading more than the first quote's quantity adds slippage. Fees and taxes come out.
:::

::: check
Why does the cost percentage differ when the same rule runs with 1 million won versus 1 billion won?

A bigger order reaches deeper into the book, so its average fill gets worse, and its market impact (your own order moving the price) grows too.
:::

::: check
Rebuild it without looking: write a function that takes a list of quotes (price, quantity) and an order size and returns the average fill price, then compare 600 and 1,000 shares.

Like `fill` above: starting from the best quote, take the smaller of what's left and that quote's quantity, and add up the money. 600 shares average 10,010 won; 1,000 shares average 10,014 won.
:::
