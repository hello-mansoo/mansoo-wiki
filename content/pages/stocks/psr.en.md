---
{
  "title": "Price-to-sales ratio (P/S, PSR)",
  "summary": "Market cap ÷ sales: how many won you pay for one won of a company's yearly sales."
}
---
## Why bother?

This company lost money again this year. You can't even compute a P/E. So is its stock expensive?

The P/E ratio divides by net income. A loss-making company has negative net income, so its P/E means nothing, and a company whose profits swing from year to year has a P/E that swings with them. Sales are nearly always positive and less affected by accounting choices such as one-off gains or depreciation methods. So people use the price-to-sales ratio (P/S): "how many won am I paying now for one won of sales?" But read it without the share of sales that becomes profit (the net margin) and you'll misread it.

## Names first

- **Revenue (sales)**: the total money a company received for its goods and services. The top line of the income statement.
- **Market capitalization**: share price × shares. The market's price for the shareholders' whole piece.
- **Sales per share (SPS)**: sales ÷ shares.
- **Price-to-sales ratio (P/S, PSR)**: market cap ÷ sales. The same number comes out of price ÷ sales per share.
- **Net profit margin**: net income ÷ sales. How much of each won of sales is left for shareholders.

Think of P/S as **a shop's price divided by its yearly takings**. Big takings with nothing left over still make it an expensive shop.

## Step by step

Here is **Gana Electronics, a made-up example company** (not a real one): price 30,000 won, 10 million shares, sales of 250 billion won and net income of 25 billion. First we find P/S; then we keep P/S fixed, change only the margin, and watch the P/E.

::: sketch
```json
{"caption": "Gana Electronics (made-up): market cap, sales, and the net-income slice inside sales (billions of won)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "P/S", "add": [{"id": "lc", "type": "text", "x": 24, "y": 86, "label": "market cap", "size": 20}, {"id": "bc", "type": "box", "x": 150, "y": 60, "w": 450, "h": 52, "label": "300 bn", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ls", "type": "text", "x": 24, "y": 166, "label": "sales", "size": 20}, {"id": "bs", "type": "box", "x": 150, "y": 140, "w": 375, "h": 52, "label": "250 bn", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "psr", "type": "text", "x": 24, "y": 258, "label": "P/S = 300 ÷ 250 = 1.2", "tone": "red", "size": 24}], "note": "Market cap is 30,000 won × 10 million shares = 300 billion won; sales are 250 billion. Market cap ÷ sales = ==P/S of 1.2==. You pay 1.2 won for each won of sales.", "guess": {"ask": "If net income is 10% of sales, what is P/E?", "choices": ["1.2", "12", "120"], "answer": ["12"]}}, {"title": "Net-income slice and P/E", "add": [{"id": "psr", "type": "text", "x": 24, "y": 258, "label": "P/S = 300 ÷ 250 = 1.2", "tone": "blue", "size": 24}, {"id": "bn", "type": "box", "x": 150, "y": 140, "w": 37.5, "h": 52, "tone": "red", "fill": "solid"}, {"id": "ln", "type": "text", "x": 150, "y": 214, "label": "net income 25 bn = 10% of sales", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 304, "label": "P/E = 300 ÷ 25 = 12", "tone": "red", "size": 24}, {"id": "link", "type": "text", "x": 24, "y": 350, "label": "P/S 1.2 = P/E 12 × 10%", "size": 22}], "note": "Of the 250 billion in sales, 25 billion is left as net income after every cost: 10% of sales (the red slice). Market cap over that slice is **P/E 12**. So ==P/S 1.2 = P/E 12 × 10%==.", "guess": {"ask": "If the margin drops to 5%, P/E?", "choices": ["6", "12", "24"], "answer": ["24"]}}, {"title": "If the margin were 5%", "add": [{"id": "bn", "type": "box", "x": 150, "y": 140, "w": 18.8, "h": 52, "tone": "red", "fill": "solid"}, {"id": "ln", "type": "text", "x": 150, "y": 214, "label": "net income 12.5 bn = 5% of sales", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 304, "label": "P/E = 300 ÷ 12.5 = 24", "tone": "red", "size": 24}, {"id": "link", "type": "text", "x": 24, "y": 350, "label": "P/S 1.2 = P/E 24 × 5%", "size": 22}], "note": "Keep the price and sales, but suppose only 5% of sales were kept: net income would be 12.5 billion. The red slice halves and ==P/E becomes 24==. P/S is still 1.2.", "guess": {"ask": "And with a 15% margin, P/E?", "choices": ["8", "18", "36"], "answer": ["8"]}}, {"title": "If the margin were 15%", "add": [{"id": "bn", "type": "box", "x": 150, "y": 140, "w": 56.2, "h": 52, "tone": "red", "fill": "solid"}, {"id": "ln", "type": "text", "x": 150, "y": 214, "label": "net income 37.5 bn = 15% of sales", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 304, "label": "P/E = 300 ÷ 37.5 = 8", "tone": "red", "size": 24}, {"id": "link", "type": "text", "x": 24, "y": 350, "label": "P/S 1.2 = P/E 8 × 15%", "size": 22}], "note": "If instead 15% were kept, net income would be 37.5 billion and ==P/E 8==. The same P/S of 1.2 can mean up to three times the price on earnings, depending on how well sales turn into profit.", "guess": {"ask": "Take out the one-off gain. P/S?", "choices": ["goes up", "stays", "goes down"], "answer": ["stays"]}}, {"title": "Without the one-off", "add": [{"id": "bn", "type": "box", "x": 150, "y": 140, "w": 31.5, "h": 52, "tone": "red", "fill": "solid"}, {"id": "ln", "type": "text", "x": 150, "y": 214, "label": "net income 21 bn = 8.4% of sales", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 304, "label": "P/E = 300 ÷ 21 = 14.29", "tone": "red", "size": 24}, {"id": "link", "type": "text", "x": 24, "y": 350, "label": "P/S 1.2 = P/E 14.29 × 8.4%", "size": 22}], "note": "Back to the real Gana Electronics: take out the one-off land gain (4 billion after tax) and net income is 21 billion. **P/E moves from 12 to 14.29**, but sales haven't changed, so ==P/S stays at 1.2==."}]}
```
:::

The top bar is market cap, the bottom bar sales, and the red slice at the left of the sales bar is the part left as net income. Both bars use the same scale.

```python
BN = 1_000_000_000                # one billion won
price, shares = 30_000, 10_000_000
sales, net_income = 250, 25       # in billions of won

mcap = price * shares / BN        # market cap (billions of won)
sps = sales * BN / shares         # sales per share (won)
print("market cap:", mcap, "bn won")
print("P/S (cap / sales):", mcap / sales)
print("P/S (price / SPS):", price / sps, "/ SPS", sps, "won")
margin = net_income / sales
print("net margin:", margin, "-> P/E x margin =", round(12 * margin, 2))
for m in (0.05, 0.10, 0.15):
    print(f"P/S 1.2, margin {m:.0%} -> P/E {1.2 / m:.1f}")
```

Output

```text
market cap: 300.0 bn won
P/S (cap / sales): 1.2
P/S (price / SPS): 1.2 / SPS 25000.0 won
net margin: 0.1 -> P/E x margin = 1.2
P/S 1.2, margin 5% -> P/E 24.0
P/S 1.2, margin 10% -> P/E 12.0
P/S 1.2, margin 15% -> P/E 8.0
```

## Why it works

1. Market cap ÷ sales = (market cap ÷ net income) × (net income ÷ sales), because net income cancels out in the middle.
2. So **P/S = P/E × net margin**.
3. With the same P/S of 1.2, a 5% margin means a P/E of 24, and a 15% margin a P/E of 8. A low P/S alone doesn't make a stock cheap; you have to ask whether it's low because the company is weak at turning sales into profit.

::: assume
Calling a stock cheap or expensive on P/S assumes that the companies you compare have similar margins now or in the future. Real data lean the way the formula says. In Damodaran's January 2026 US industry data, system and application software had a P/S of 11.01 with a net margin of 25.49%, grocery and food retail 0.34 with 1.32%, and the whole market 3.07 with 9.74%. Industries with fatter margins had higher P/S. Some places need another explanation. In the same data, autos and trucks had a thin 1.29% margin yet a P/S of 3.34. That reads as a price built on expected growth or better future margins, not on today's margin.
:::

## Where it breaks

- **Loss-making companies**: P/S can be computed, but nothing guarantees those sales will ever become profit. P/S hides an assumption about what the margin will be.
- **Different industries**: don't line up the P/S of a thin-margin industry like retail with a fat-margin one like software. By the formula above, the margin gap shows up directly as a P/S gap.
- **Different debt**: the top, market cap, is the shareholders' piece, but sales are also made with equipment bought on borrowed money. Heavily indebted companies look cheap on P/S. Enterprise value (EV) ÷ sales narrows that gap.
- **How sales are counted**: a company that only brokers deals may book the whole transaction as sales, or only its fee, and the sales figure changes a lot. That call follows the principal-versus-agent test in IFRS 15, so check the notes.
- **Less swayed by one-off gains**: Gana Electronics' 5 billion land-sale gain is other income, not sales. Remove the one-off and the P/E moves from 12 to about 14.3, while the P/S stays at 1.2.

## Check yourself

::: check
Two companies both have a P/S of 1.2. One has a 5% net margin, the other 15%. What is each P/E, and why do they differ?

P/E = P/S ÷ margin, so 24 and 8. From the same sales, one keeps three times as much profit, so at the same price the other is three times as expensive on earnings.
:::

::: check
If Gana Electronics' price rose to 36,000 won, what would its P/S be? Work it out without looking.

Market cap becomes 360 billion won, so 360 ÷ 250 = 1.44.
:::

::: check
Explain in your own words, using the top and the bottom of the ratio, why a heavily indebted company shows a low P/S.

The bottom, sales, is produced with both shareholders' money and borrowed money, but the top, market cap, holds only the shareholders' piece. The top is smaller by the borrowed money, so the P/S looks low.
:::
