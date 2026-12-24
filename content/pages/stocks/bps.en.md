---
{
  "title": "Book value per share (BPS)",
  "summary": "Book equity (assets minus liabilities) divided by the number of shares: the accounting piece sitting in one share."
}
---
## Why bother?

This company lost money this year. Profit can't price it, so what can?

Earnings per share (EPS) is one year's result, so it swings from year to year and turns negative in a loss. Even then you can still ask: "on the books, how much have shareholders built up in this company so far?" Book value per share (BPS) turns the balance sheet's equity into a per-share figure, a second reference point you can set beside the share price.

## Names first

- **Equity (net assets)**: assets − liabilities. The book amount left for shareholders after every debt is paid.
- **Book value**: the amount written on the balance sheet. It differs from market value.
- **Book value per share (BPS)**: equity ÷ shares. With subsidiaries, it uses the equity belonging to the parent's owners (leaving out non-controlling interests), and treasury shares are usually taken out of the count.
- **Share buyback**: the company buys its own shares. If it cancels them, the share count falls.
- **Capital impairment**: losses have eaten into equity. When equity falls below zero it is called complete capital impairment.

Think of BPS as **a club's savings balance divided by the number of members**. It grows as dues pile up, shrinks when money is handed back, and changes when members join or leave.

## Step by step

The made-up company **Gana Electronics** (10 million shares) opens the year with equity of 185 billion won, so BPS is 18,500 won. Over the year profit piles up and dividends go out. Then, from the year-end state, we try each "what if" separately. One rule: **BPS = equity ÷ shares.**

::: sketch
```json
{"caption": "Gana Electronics (made-up): equity ÷ shares = BPS, through a year and three what-ifs", "kind": "frames", "width": 640, "height": 390, "frames": [{"title": "Opening", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "Opening: equity 185 bn won, 10 m shares", "size": 21}, {"id": "leq", "type": "text", "x": 24, "y": 89, "label": "equity", "size": 20}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 249.3, "h": 46, "fill": "hachure"}, {"id": "veq", "type": "text", "x": 401.3, "y": 89, "label": "185 bn", "size": 20}, {"id": "lsh", "type": "text", "x": 24, "y": 169, "label": "shares", "size": 20}, {"id": "bsh", "type": "box", "x": 140, "y": 146, "w": 281.8, "h": 46, "fill": "hachure"}, {"id": "vsh", "type": "text", "x": 433.8, "y": 169, "label": "10 m", "size": 20}, {"id": "lbps", "type": "text", "x": 24, "y": 249, "label": "BPS", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 273.1, "h": 46, "tone": "blue", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 425.1, "y": 249, "label": "18,500 won", "size": 21}], "note": "Equity of 185 billion won over 10 million shares gives ==BPS of 18,500 won==. From the top, the bars are the top of the fraction, the bottom, and the result.", "guess": {"ask": "Net income of 25 bn stays in. BPS?", "choices": ["18,500", "21,000", "25,000"], "answer": ["21,000"]}}, {"title": "Net income", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "Net income of 25 bn stays in equity", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 283, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 435, "y": 89, "label": "210 bn", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 310, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 462, "y": 249, "label": "21,000 won", "tone": "red", "size": 21}], "note": "The year's profit of 25 billion stays in equity, now 210 billion. The share count hasn't changed, so BPS grows to **21,000 won**."}, {"title": "Dividends", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "Dividends of 10 bn go out", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 269.6, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 421.6, "y": 89, "label": "200 bn", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 295.2, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 447.2, "y": 249, "label": "20,000 won", "tone": "red", "size": 21}, {"id": "ref", "type": "line", "x": 435.2, "y": 216, "x2": 435.2, "y2": 282, "tone": "gray"}, {"id": "reflab", "type": "text", "x": 140, "y": 306, "label": "gray line = year-end BPS 20,000", "tone": "gray", "size": 18}], "note": "Dividends of 10 billion go out to shareholders: equity is 200 billion and ==BPS is 20,000 won==. This is the year-end state. From here we try each what-if separately.", "guess": {"ask": "Buy back shares at 30,000, above BPS. BPS?", "choices": ["goes up", "stays", "goes down"], "answer": ["goes down"]}}, {"title": "What if: buyback", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "What if: buy back 0.5 m shares at 30,000", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 249.3, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 401.3, "y": 89, "label": "185 bn", "tone": "red", "size": 20}, {"id": "bsh", "type": "box", "x": 140, "y": 146, "w": 267.7, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vsh", "type": "text", "x": 419.7, "y": 169, "label": "9.5 m", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 287.5, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 447.2, "y": 249, "label": "19,473.7 won", "tone": "red", "size": 21}, {"id": "verdict", "type": "text", "x": 24, "y": 350, "label": "below 20,000", "tone": "red", "size": 22}], "note": "Buy back 0.5 million shares at 30,000 and cancel them: equity falls by 15 billion and 9.5 million shares remain. Buying **above** BPS (20,000) pulls BPS down to ==19,473.7 won==.", "guess": {"ask": "Issue new shares at 30,000, above BPS. BPS?", "choices": ["goes up", "stays", "goes down"], "answer": ["goes up"]}}, {"title": "What if: issue at 30,000", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "What if: issue 1 m new shares at 30,000", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 310, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 462, "y": 89, "label": "230 bn", "tone": "red", "size": 20}, {"id": "bsh", "type": "box", "x": 140, "y": 146, "w": 310, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vsh", "type": "text", "x": 462, "y": 169, "label": "11 m", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 308.7, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 460.7, "y": 249, "label": "20,909.1 won", "tone": "red", "size": 21}, {"id": "verdict", "type": "text", "x": 24, "y": 350, "label": "above 20,000", "tone": "red", "size": 22}], "note": "Back at year end, sell 1 million new shares at 30,000: equity is 230 billion and there are 11 million shares. Selling **above** BPS lifts it to ==20,909.1 won==.", "guess": {"ask": "Issue new shares at 15,000, below BPS. BPS?", "choices": ["goes up", "stays", "goes down"], "answer": ["goes down"]}}, {"title": "What if: issue at 15,000", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "What if: issue 1 m new shares at 15,000", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 289.8, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 441.8, "y": 89, "label": "215 bn", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 288.5, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 447.2, "y": 249, "label": "19,545.5 won", "tone": "red", "size": 21}, {"id": "verdict", "type": "text", "x": 24, "y": 350, "label": "below 20,000", "tone": "red", "size": 22}], "note": "Sell the same 1 million at 15,000 and only 15 billion comes in. Selling **below** BPS drags it to ==19,545.5 won==. Existing shareholders' book piece really is diluted."}]}
```
:::

From the top: equity, share count, and BPS, the one divided by the other. Red marks what this event changed; the gray vertical line marks the year-end BPS of 20,000 won.

```python
EOK = 100_000_000
def bps(equity, shares):                      # equity in units of 100 million won
    return round(equity * EOK / shares, 1)

eq, sh = 1850, 10_000_000                     # Gana Electronics (made-up), opening
print("opening         :", bps(eq, sh))
eq += 250; print("+ net income 250:", bps(eq, sh))
eq -= 100; print("- dividends 100 :", bps(eq, sh))

print("buy back 0.5 m at 30,000:", bps(2000 - 150, sh - 500_000))
print("issue 1 m at 30,000     :", bps(2000 + 300, sh + 1_000_000))
print("issue 1 m at 15,000     :", bps(2000 + 150, sh + 1_000_000))
```

Output

```text
opening         : 18500.0
+ net income 250: 21000.0
- dividends 100 : 20000.0
buy back 0.5 m at 30,000: 19473.7
issue 1 m at 30,000     : 20909.1
issue 1 m at 15,000     : 19545.5
```

## Why it works

1. Profit is added to equity and dividends leave it. So BPS shows, per share, "what has been earned so far and kept".
2. Buy shares back **above BPS** (30,000 > 20,000) and the share of money that leaves (150 ÷ 2,000 = 7.5%) is bigger than the share of shares that disappear (5%), so BPS falls.
3. The other way round, selling new shares above BPS brings in more than an existing share's piece, so BPS rises; selling below BPS lowers it.
4. In one line: **any trade that changes the share count at a price different from BPS moves existing shareholders' BPS.** At exactly BPS, it stays put.

## Where it breaks

- **The books hold old prices.** Land bought 30 years ago may still sit at its purchase cost, far below what it could sell for now.
- **Some assets aren't on the books.** Value that was expensed rather than recorded as an asset, such as a brand or home-grown know-how, isn't in BPS. So BPS tends to understate tech and consumer-brand companies.
- **Some assets are worth less than the books say.** Unsellable inventory or receivables that won't be collected may not be worth their book amounts.
- **If equity is negative**, BPS is negative too, and every calculation built on it, such as P/B or ROE, loses its meaning.

## Check yourself

::: check
In your own words, explain the difference between EPS and BPS using "flow" and "balance".

EPS is the profit that flowed in over a year, per share; BPS is the equity piled up at one moment, year end, per share. Each year, the part of EPS not paid out as dividends is added to BPS.
:::

::: check
A company with BPS of 20,000 won buys back shares at 10,000 won. Does BPS rise or fall? Why?

It rises. Cancelling one share removes only 10,000 won of equity, but that share held 20,000 won of book value, so the remaining shares' pieces grow.
:::

::: check
Work it out without looking. Gana Electronics (equity 200 billion won, 10 million shares) issues 1 million new shares at 20,000 won. What is BPS?

Equity becomes 200 + 20 = 220 billion won over 11 million shares, so BPS stays at 20,000 won. Issuing at exactly BPS leaves BPS unchanged.
:::
