---
{
  "title": "Price-to-earnings ratio (P/E)",
  "summary": "Price ÷ EPS: how many times a year's profit you pay, which is how many years of profit you are buying."
}
---
## Why bother?

A share costs 30,000 won. Is that expensive or cheap?

The price alone can't tell you. At 30,000 won, a company earning 3,000 won a year per share and one earning 300 won are completely different. With the first you pay 10 years of profit; with the second, 100 years.

The price-to-earnings ratio (P/E) divides price by **one year's profit**, turning it into "how many won do I pay for each won of profit". That puts companies of different sizes and price levels, and the same company at different times, on one yardstick.

## Names first

- **Price-to-earnings ratio (P/E)**: share price ÷ earnings per share (EPS). For the whole company, market cap ÷ net income. It is a multiple ("12 times"). Korean sources call it PER.
- **Market capitalization**: share price × number of shares, the money it would take to buy the whole company at today's price.
- **Earnings yield**: EPS ÷ price = 1 ÷ P/E. "If I buy at this price, what percent of the price comes back as profit each year?"
- **Trailing P/E**: P/E using the last year of reported profit (usually the sum of the last four quarters).
- **Forward P/E**: P/E using analysts' forecast for next year's profit. If the forecast is wrong, so is the ratio.
- **Required return**: the yearly return shareholders expect for bearing this risk. This wiki's examples assume 9%.

Think of it as **the price of buying a whole shop**. Paying 12 for a shop that earns 1 a year means "paying 12 years of profit up front". Buying one share is buying a tiny slice of a company, so the arithmetic is the same.

## Where we start

The picture uses **an example shop**: it earns 1 a year (in units of 100 million won) and costs 12.

The code uses this wiki's **made-up example company, Gana Electronics**.

| Item | Value |
|---|---|
| Share price | 30,000 won |
| Reported EPS | 2,500 won (includes a land-sale gain) |
| Adjusted EPS | 2,100 won (without the one-off) |
| P/E | 30,000 ÷ 2,500 = 12.0 |
| Market cap ÷ net income | 300 bn ÷ 25 bn = 12.0 (the same) |

The shop and Gana Electronics both have a P/E of 12. Only the size of the numbers differs; the meaning is the same.

## Step by step

The rule is **P/E = price ÷ one year's profit**. Put a year's profit in one box, then count how many boxes it takes to fill the price.

::: sketch
```json
{"caption": "Buy a shop (an example) earning 1 a year for 12: how many years of profit are you paying?", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "Start", "add": [{"id": "shop", "type": "box", "x": 30, "y": 40, "w": 176, "h": 96, "label": "example shop", "size": 22}, {"id": "base", "type": "line", "x": 30, "y": 392, "x2": 610, "y2": 392, "tone": "gray"}, {"id": "profit", "type": "box", "x": 220, "y": 58, "w": 198, "h": 60, "label": "profit 1/yr", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "A shop earning 1 a year. What would you pay?", "size": 22}], "note": "A neighborhood shop earns **1** a year (amounts in units of 100 million won; an example). If you bought the whole shop, how much would you pay? Buying one share is buying a tiny slice of a company, so the arithmetic is the same.", "guess": {"ask": "Pay 12; profit is 1 a year. How many years to pay it back?", "choices": ["1 year", "12 years", "120 years"], "answer": ["12 years"]}}, {"title": "P/E 12 = 12 years", "add": [{"id": "tag", "type": "box", "x": 432, "y": 58, "w": 176, "h": 60, "label": "price 12", "tone": "red", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "P/E = 12 ÷ 1 = 12", "tone": "red", "size": 26}, {"id": "y0", "type": "box", "x": 34, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 48.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y1", "type": "box", "x": 81, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 95.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y2", "type": "box", "x": 128, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 142.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y3", "type": "box", "x": 175, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 189.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y4", "type": "box", "x": 222, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 236.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y5", "type": "box", "x": 269, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 283.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y6", "type": "box", "x": 316, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 330.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y7", "type": "box", "x": 363, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v7", "type": "text", "x": 377.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y8", "type": "box", "x": 410, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v8", "type": "text", "x": 424.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y9", "type": "box", "x": 457, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v9", "type": "text", "x": 471.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y10", "type": "box", "x": 504, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v10", "type": "text", "x": 518.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y11", "type": "box", "x": 551, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v11", "type": "text", "x": 565.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "sum", "type": "text", "x": 40, "y": 226, "label": "12 bars of 1 = 12 years of profit", "size": 20}], "note": "If the shop costs 12, you need **12** boxes of 1 to pay it back. Price divided by a year's profit, this 12, is the ==P/E of 12==. If profit stays the same, it means \"paying 12 years of profit up front\".", "guess": {"ask": "If profit grows 8% a year, when does the sum pass 12?", "choices": ["12 years", "9 years", "6 years"], "answer": ["9 years"]}}, {"title": "If profit grows", "remove": ["y9", "v9", "y10", "v10", "y11", "v11"], "add": [{"id": "tag", "type": "box", "x": 432, "y": 58, "w": 176, "h": 60, "label": "price 12", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "profit grows 8% a year: 9 years", "tone": "red", "size": 26}, {"id": "y0", "type": "box", "x": 40, "y": 322, "w": 52, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 60.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y1", "type": "box", "x": 102, "y": 316.4, "w": 52, "h": 75.6, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 108.6, "y": 302.4, "label": "1.08", "tone": "blue", "size": 18}, {"id": "y2", "type": "box", "x": 164, "y": 310.4, "w": 52, "h": 81.6, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 170.6, "y": 296.4, "label": "1.17", "tone": "blue", "size": 18}, {"id": "y3", "type": "box", "x": 226, "y": 303.8, "w": 52, "h": 88.2, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 232.6, "y": 289.8, "label": "1.26", "tone": "blue", "size": 18}, {"id": "y4", "type": "box", "x": 288, "y": 296.8, "w": 52, "h": 95.2, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 294.6, "y": 282.8, "label": "1.36", "tone": "blue", "size": 18}, {"id": "y5", "type": "box", "x": 350, "y": 289.1, "w": 52, "h": 102.9, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 356.6, "y": 275.1, "label": "1.47", "tone": "blue", "size": 18}, {"id": "y6", "type": "box", "x": 412, "y": 280.9, "w": 52, "h": 111.1, "tone": "blue", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 418.6, "y": 266.9, "label": "1.59", "tone": "blue", "size": 18}, {"id": "y7", "type": "box", "x": 474, "y": 272, "w": 52, "h": 120, "tone": "blue", "fill": "hachure"}, {"id": "v7", "type": "text", "x": 480.6, "y": 258, "label": "1.71", "tone": "blue", "size": 18}, {"id": "y8", "type": "box", "x": 536, "y": 262.4, "w": 52, "h": 129.6, "tone": "blue", "fill": "hachure"}, {"id": "v8", "type": "text", "x": 542.6, "y": 248.4, "label": "1.85", "tone": "blue", "size": 18}, {"id": "sum", "type": "text", "x": 40, "y": 226, "label": "sum of 9 years 12.49 ≥ 12", "size": 20}], "note": "If profit grows 8% a year, the boxes get bigger and pass 12 in **9 years**. So someone who believes in growth can pay more than 12 for the same profit of 1. ==The first explanation for a high P/E is expected growth==.", "guess": {"ask": "This year only, profit falls to 0.5. This year's P/E?", "choices": ["6", "12", "24"], "answer": ["24"]}}, {"title": "If profit dips", "remove": ["v0", "v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"], "add": [{"id": "profit", "type": "box", "x": 220, "y": 58, "w": 198, "h": 60, "label": "profit 0.5/yr", "tone": "red", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "this year's P/E = 12 ÷ 0.5 = 24", "tone": "red", "size": 26}, {"id": "y0", "type": "box", "x": 34, "y": 357, "w": 36, "h": 35, "tone": "red", "fill": "hachure"}, {"id": "y1", "type": "box", "x": 78, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y2", "type": "box", "x": 122, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y3", "type": "box", "x": 166, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y4", "type": "box", "x": 210, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y5", "type": "box", "x": 254, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y6", "type": "box", "x": 298, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y7", "type": "box", "x": 342, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y8", "type": "box", "x": 386, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y9", "type": "box", "x": 430, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y10", "type": "box", "x": 474, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y11", "type": "box", "x": 518, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y12", "type": "box", "x": 562, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "sum", "type": "text", "x": 40, "y": 226, "label": "if profit is back to 1 next year: 13 years", "size": 20}], "note": "This year only, roadworks cut profit to 0.5 (red box). The price hasn't changed, so this year's P/E jumps to **24**. But if profit returns to 1 next year, the price is paid back in 13 years. ==The second explanation for a high P/E is a temporary dip in profit==.", "guess": {"ask": "Profit is −0.2 (a loss). P/E?", "choices": ["−60", "60", "meaningless"], "answer": ["meaningless"]}}, {"title": "If it loses money", "remove": ["y1", "y2", "y3", "y4", "y5", "y6", "y7", "y8", "y9", "y10", "y11", "y12"], "add": [{"id": "profit", "type": "box", "x": 220, "y": 58, "w": 198, "h": 60, "label": "profit −0.2/yr", "tone": "red", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "P/E = 12 ÷ (−0.2) → meaningless", "tone": "red", "size": 26}, {"id": "sum", "type": "text", "x": 40, "y": 226, "label": "no profit, no 'years of profit' to count", "size": 20}, {"id": "y0", "type": "box", "x": 34, "y": 392, "w": 40, "h": 14, "tone": "red", "fill": "hachure"}], "note": "If the shop loses money, profit is −0.2 and the P/E turns negative. A negative P/E does not mean \"very cheap\". It means you can't count years of profit, so tables usually leave it blank."}, {"title": "Wrap-up", "remove": ["sum", "y0"], "add": [{"id": "profit", "type": "box", "x": 220, "y": 58, "w": 198, "h": 60, "label": "profit 1/yr", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "Gana Electronics (made-up) is the same sum", "size": 22}, {"id": "l1", "type": "text", "x": 40, "y": 236, "label": "market cap 300 bn ÷ net income 25 bn = 12", "tone": "blue", "size": 22}, {"id": "l2", "type": "text", "x": 40, "y": 280, "label": "price 30,000 ÷ EPS 2,500 = 12", "tone": "blue", "size": 22}, {"id": "l3", "type": "text", "x": 40, "y": 336, "label": "High P/E = growth hopes? Or a dip in profit?", "tone": "red", "size": 22}], "note": "Gana Electronics (made-up) works the same way. The price of the whole company (market cap 300 billion won) divided by a year's net income (25 billion) is 12; price per share ÷ EPS is also 12. When a P/E looks high, ask first: **growth hopes, or a temporary dip in profit?**"}]}
```
:::

Each blue box is one year of profit, all drawn to one scale (1 is always the same height). Red marks what changed in this frame. Counting boxes shows "how many years of profit you paid".

P/E is a ratio of two numbers, so it moves **when the price moves and when profit moves**. Let's apply made-up events to Gana Electronics one by one. The last three lines redo the box counting from the picture with the whole company's numbers.

```python
def per(price, eps):
    return round(price / eps, 2) if eps > 0 else "meaningless (loss)"

steps = [
    ("1 start",                  30_000, 2_500),
    ("2 one-off removed",        30_000, 2_100),
    ("3 price +20%",             36_000, 2_100),
    ("4 next year EPS +8%",      36_000, round(2_100 * 1.08)),
    ("5 slump: EPS half, price -25%", 27_000, round(2_100 * 1.08 / 2)),
    ("6 loss",                   27_000, -500),
]
for name, p, e in steps:
    print(f"{name:30s} price {p:>6} EPS {e:>6} P/E {per(p, e)}")

print("earnings yield (1 / P/E):", round(2_500 / 30_000 * 100, 2), "%")

def payback(cap, earnings):              # how many years until profit adds up to the market cap?
    years, total = 0, 0
    for e in earnings:
        years += 1; total += e
        if total >= cap:
            return years, round(total)

flat = [250] * 50                        # Gana Electronics: market cap 3,000, net income 250 (100m won, made-up)
grow = [250 * 1.08 ** k for k in range(50)]
dip = [125] + [250] * 49                 # profit halves this year only, back to normal next year
print("profit flat:", payback(3000, flat))
print("profit +8% a year:", payback(3000, grow))
print("halved this year only: P/E", 3000 / 125, "| actual payback", payback(3000, dip))
```

Output

```text
1 start                        price  30000 EPS   2500 P/E 12.0
2 one-off removed              price  30000 EPS   2100 P/E 14.29
3 price +20%                   price  36000 EPS   2100 P/E 17.14
4 next year EPS +8%            price  36000 EPS   2268 P/E 15.87
5 slump: EPS half, price -25%  price  27000 EPS   1134 P/E 23.81
6 loss                         price  27000 EPS   -500 P/E meaningless (loss)
earnings yield (1 / P/E): 8.33 %
profit flat: (12, 3000)
profit +8% a year: (9, 3122)
halved this year only: P/E 24.0 | actual payback (13, 3125)
```

Two things stand out. In step 2, the same company at the same price gives both P/E 12 and P/E 14.29: first check which EPS was used. In step 5, the price fell, yet P/E moved toward "looks expensive". The bottom (EPS) fell more than the top (price).

## Why it works

1. **As a multiple, it's a payback period.** A P/E of 12 means "if today's profit continues, it takes 12 years of profit to fill what you paid for the company". If profit grows 8% a year, it takes 9. So the more growth the market expects, the higher the P/E it accepts.
2. **Flipped, it's a yield.** An earnings yield of 8.33% is in the same unit as a bond's interest rate. When rates rise, there's pressure to pay less for the same profit, and a company with a higher required return (more risk) gets a lower P/E.
3. **Put the two forces together and you get one formula.** Using the dividend discount model, P/E takes the shape "share of profit that can be paid out ÷ (required return − growth rate)". A high P/E means high growth, a low required return, or both. The page on P/E, P/B and ROE follows this formula with Gana Electronics' numbers.
4. **The bottom is one year, so it wobbles.** Prices look ahead many years, but the P/E's denominator is one year's profit. If that year is unusually bad, P/E comes out high; if unusually good, low. The "if profit dips" frame of the picture is this case.

::: why
P/E measures "how many years of profit are inside the price". When it's large, either the market expects profit to grow, or this year's profit is smaller than usual.
:::

## What this assumes

::: assume
To call a stock "cheap" or "expensive" by its P/E, you assume three things. First, the profit in the denominator represents future profit. Second, the companies compared have similar risk and growth prospects. Third, their accounting is the same. The shop's and Gana Electronics' numbers are invented for the explanation.
:::

**Does real data agree?**

- **Low P/E and later returns**: Basu (1977) reported that among New York Stock Exchange stocks in 1957–1971, low-P/E groups returned more than high-P/E groups, even after adjusting for risk.
- **High P/Es contain temporary profit**: in Penman's (1996) data for 1968–1985, high-P/E groups did show higher later earnings growth. But Penman explained that future earnings growth depends largely on the current profit level, which is often transitory. The CFA Institute's summary therefore concludes that P/Es are "poor indicators of future growth". It also notes the reverse: for low-P/E firms whose profit was unusually high this year, profit tended to fall back the next year (the Molodovsky effect).
- **Whole-market level**: Campbell and Shiller (1998) found that when the market's price-to-earnings ratio strayed far from its historical average, it was mostly prices, not earnings, that later brought it back.
- **Korean data**: in a Financial Services Commission report (2024-02-26, citing Bloomberg), the 10-year average P/E for 2014–2023 was 14.16 for Korea, 21.78 for the US and 19.69 for developed markets on average. The same report notes that Korea's P/E was high at the end of 2023, 19.78, because "the denominator (net income) fell". A real case of P/E rising because profit fell, not because prices got expensive.

**Other explanations exist.**

- **Growth hopes vs a temporary dip**: the same P/E of 24 can belong to "a company about to grow a lot" or to "a company whose profit halved this year only". To tell them apart, look at several years of profit and at why profit fell.
- **The price of risk**: a low P/E may not be a market mistake but a fair price for higher risk (so a higher required return) or weaker growth prospects. Which explanation is right is still debated among researchers.

## Where it breaks

- **The cyclical trap**: at the top of a boom, profit is at its peak, so P/E looks low; at the bottom of a slump, profit is near zero, so P/E soars. In industries where profit swings widely, such as chips, steel and shipping, one year's P/E is hard to judge by.
- **Profit near zero**: a tiny denominator sends P/E into the hundreds. A big number then tells you nothing else.
- **Different industries**: a bank, whose assets are mostly financial, and a tech company, whose research spending is booked as a cost and shrinks reported profit, have different "normal" P/Es. Compare within an industry.
- **Forward P/E**: forecasts can lean optimistic, and when forecasts change, so does the ratio.
- **Which profit?**: sources differ on whether they divide by profit attributable to shareholders, consolidated profit or adjusted profit.

## Compared with

:::: compare
::: col
**P/E (profit-based)**

Compares price with profit earned over a year (a flow). It reflects how much the business earns, but it's hard to use when profit swings or turns negative.
:::
::: col
**P/B (book-based)**

Compares price with equity built up at one moment (a balance). It works even with a loss, but how much that equity earns must be checked separately.
:::
::::

You can also compare it with a bond. A bond's interest is fixed by contract. A stock's earnings yield exists only if the company actually earns it, and it changes every year. The same 8% carries different certainty.

## Check yourself

::: check
The price didn't move, but P/E fell from 15 to 10. What happened?

EPS grew 1.5 times. P/E = price ÷ EPS, so with the same top, the bottom became 15 ÷ 10 = 1.5 times bigger. The price didn't get cheaper; profit rose.
:::

::: check
Two companies both have a P/E of 24. For one the reason is growth hopes; for the other, a temporary dip in profit. In your own words, what would you look at to tell them apart?

Look at the last few years of profit. If profit has grown steadily and the price has run ahead of that growth, it's growth hopes. If profit fell sharply this year compared with usual, for a reason that will pass, such as roadworks or a one-time cost, it's a temporary dip. Like the shop in the picture: this year's P/E is 24, but if profit comes back, the price is paid back in 13 years.
:::

::: check
Rebuild it without looking: you buy a shop earning 2 a year for 30. What is the P/E, and what is the earnings yield?

P/E = 30 ÷ 2 = 15. The earnings yield is 1 ÷ 15 ≈ 6.67%. If profit stays the same, it takes 15 years to pay back.
:::
