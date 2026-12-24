---
{
  "title": "Indexes and ETFs: weighting, NAV and tracking error",
  "summary": "An index folds many stock prices into one number; an ETF is a listed fund run to follow that number."
}
---
## Why bother?

"The market rose 1% today." There are thousands of stocks. What exactly rose 1%?

Nobody can watch them all, so an **index**, many prices folded into one number by a fixed rule, becomes the yardstick. But an index is a number, and you can't buy a number. Buying its hundreds of stocks yourself, in the right weights, costs a lot and needs constant re-weighting. An **ETF** lists a fund that does this for you on the exchange like a stock, so one share gives you a little of the whole index. The index is also the benchmark you compare your own results with.

## Names first

- **Index**: one number that sums up many prices by a rule. A base date is set to a base value such as 100 or 1,000, and later changes are recorded as ratios.
- **Market-cap weighted**: each stock counts in proportion to its market cap (price × shares). Most major indexes work this way.
- **Price-weighted**: the stock prices themselves are averaged, so high-priced stocks move it most.
- **ETF (exchange-traded fund)**: a fund run to follow an index and listed on an exchange. Legally it is a collective investment scheme (a fund).
- **Net asset value (NAV)**: what the assets behind one ETF share are worth. The trading price moves around it.
- **Premium/discount**: the gap between market price and NAV, divided by NAV.
- **Creation/redemption**: an authorized participant (AP) hands in a basket of stocks and gets new ETF shares (creation), or hands in ETF shares and gets the basket back (redemption). It happens only in fixed lots (creation units, CU).
- **Liquidity provider (LP)**: a broker contracted to post buy and sell quotes when the spread gets too wide.
- **Expense ratio**: the fund manager's yearly fee, taken out of net assets a little each day.
- **Tracking difference and tracking error**: the gap in cumulative return over a period, and how unevenly the daily return gaps bounce around (their standard deviation).

Think of an index as **a price list for a shopping basket**, and an ETF as **that whole basket, bought in bulk and sold in small packs**.

## Step by step

We build an index from three made-up stocks, A, B and C. Their base-day market caps are 10, 20 and 10 billion won, so the 40 billion total is set to index 100. The next day, their prices change one at a time.

::: sketch
```json
{"caption": "A cap-weighted index of three made-up stocks, moving with each price change", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Base day", "add": [{"id": "hd", "type": "text", "x": 24, "y": 30, "label": "cap-weighted: bar = market cap (100m won)", "size": 20}, {"id": "nga", "type": "box", "x": 24, "y": 70, "w": 56, "h": 50, "label": "A", "size": 22}, {"id": "bga", "type": "box", "x": 96, "y": 70, "w": 150, "h": 50, "tone": "blue", "fill": "hachure"}, {"id": "tga", "type": "text", "x": 258, "y": 95, "label": "100 (25.0%)", "size": 20}, {"id": "nna", "type": "box", "x": 24, "y": 142, "w": 56, "h": 50, "label": "B", "size": 22}, {"id": "bna", "type": "box", "x": 96, "y": 142, "w": 300, "h": 50, "tone": "blue", "fill": "hachure"}, {"id": "tna", "type": "text", "x": 408, "y": 167, "label": "200 (50.0%)", "size": 20}, {"id": "nda", "type": "box", "x": 24, "y": 214, "w": 56, "h": 50, "label": "C", "size": 22}, {"id": "bda", "type": "box", "x": 96, "y": 214, "w": 150, "h": 50, "tone": "blue", "fill": "hachure"}, {"id": "tda", "type": "text", "x": 258, "y": 239, "label": "100 (25.0%)", "size": 20}, {"id": "sum", "type": "text", "x": 24, "y": 300, "label": "total 400 ÷ base 400 × 100", "size": 21}, {"id": "idx", "type": "text", "x": 24, "y": 344, "label": "index = 100.00", "tone": "blue", "size": 26}], "note": "On the base day the market caps are 10 bn (A), 20 bn (B) and 10 bn won (C). Bars are in units of 100 million won. The total of 40 bn is set to ==index 100==. In brackets: each stock's weight.", "guess": {"ask": "A rises 10%. Where does the index go?", "choices": ["101.00", "102.50", "110.00"], "answer": ["102.50"]}}, {"title": "A +10%", "add": [{"id": "nga", "type": "box", "x": 24, "y": 70, "w": 56, "h": 50, "label": "A", "tone": "red", "size": 22}, {"id": "bga", "type": "box", "x": 96, "y": 70, "w": 165, "h": 50, "tone": "red", "fill": "hachure"}, {"id": "tga", "type": "text", "x": 273, "y": 95, "label": "110 (26.8%) +10%", "tone": "red", "size": 20}, {"id": "tna", "type": "text", "x": 408, "y": 167, "label": "200 (48.8%)", "size": 20}, {"id": "tda", "type": "text", "x": 258, "y": 239, "label": "100 (24.4%)", "size": 20}, {"id": "sum", "type": "text", "x": 24, "y": 300, "label": "total 410 ÷ base 400 × 100", "size": 21}, {"id": "idx", "type": "text", "x": 24, "y": 344, "label": "index = 102.50", "tone": "red", "size": 26}], "note": "A rises 10% to 11 bn. Its weight was 25%, so the index rises 10% × 25% = **2.5**, to ==102.50==.", "guess": {"ask": "B falls 2%. Does the index rise or fall?", "choices": ["rise", "fall"], "answer": ["fall"]}}, {"title": "B −2%", "add": [{"id": "nga", "type": "box", "x": 24, "y": 70, "w": 56, "h": 50, "label": "A", "size": 22}, {"id": "bga", "type": "box", "x": 96, "y": 70, "w": 165, "h": 50, "tone": "blue", "fill": "hachure"}, {"id": "tga", "type": "text", "x": 273, "y": 95, "label": "110 (27.1%)", "size": 20}, {"id": "nna", "type": "box", "x": 24, "y": 142, "w": 56, "h": 50, "label": "B", "tone": "red", "size": 22}, {"id": "bna", "type": "box", "x": 96, "y": 142, "w": 294, "h": 50, "tone": "red", "fill": "hachure"}, {"id": "tna", "type": "text", "x": 402, "y": 167, "label": "196 (48.3%) −2%", "tone": "red", "size": 20}, {"id": "tda", "type": "text", "x": 258, "y": 239, "label": "100 (24.6%)", "size": 20}, {"id": "sum", "type": "text", "x": 24, "y": 300, "label": "total 406 ÷ base 400 × 100", "size": 21}, {"id": "idx", "type": "text", "x": 24, "y": 344, "label": "index = 101.50", "tone": "red", "size": 26}], "note": "B falls 2% to 19.6 bn. It has the biggest weight (about 49%), so the index drops by 1 to ==101.50==."}, {"title": "C +5%", "add": [{"id": "tga", "type": "text", "x": 273, "y": 95, "label": "110 (26.8%)", "size": 20}, {"id": "nna", "type": "box", "x": 24, "y": 142, "w": 56, "h": 50, "label": "B", "size": 22}, {"id": "bna", "type": "box", "x": 96, "y": 142, "w": 294, "h": 50, "tone": "blue", "fill": "hachure"}, {"id": "tna", "type": "text", "x": 402, "y": 167, "label": "196 (47.7%)", "size": 20}, {"id": "nda", "type": "box", "x": 24, "y": 214, "w": 56, "h": 50, "label": "C", "tone": "red", "size": 22}, {"id": "bda", "type": "box", "x": 96, "y": 214, "w": 157.5, "h": 50, "tone": "red", "fill": "hachure"}, {"id": "tda", "type": "text", "x": 265.5, "y": 239, "label": "105 (25.5%) +5%", "tone": "red", "size": 20}, {"id": "sum", "type": "text", "x": 24, "y": 300, "label": "total 411 ÷ base 400 × 100", "size": 21}, {"id": "idx", "type": "text", "x": 24, "y": 344, "label": "index = 102.75", "tone": "red", "size": 26}], "note": "C rises 5% to 10.5 bn. Total 41.1 bn ÷ 40 bn × 100 = ==102.75==. That is the cap-weighted index's day.", "guess": {"ask": "Averaging prices instead, the index is ... 102.75?", "choices": ["above", "below"], "answer": ["below"]}}, {"title": "Re-scored by price", "add": [{"id": "hd", "type": "text", "x": 24, "y": 30, "label": "price-weighted: bar = next-day price (won)", "size": 20}, {"id": "bga", "type": "box", "x": 96, "y": 70, "w": 66, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "tga", "type": "text", "x": 174, "y": 95, "label": "10,000 → 11,000", "size": 20}, {"id": "bna", "type": "box", "x": 96, "y": 142, "w": 294, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "tna", "type": "text", "x": 402, "y": 167, "label": "50,000 → 49,000", "tone": "red", "size": 20}, {"id": "nda", "type": "box", "x": 24, "y": 214, "w": 56, "h": 50, "label": "C", "size": 22}, {"id": "bda", "type": "box", "x": 96, "y": 214, "w": 12.6, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "tda", "type": "text", "x": 120.6, "y": 239, "label": "2,000 → 2,100", "size": 20}, {"id": "sum", "type": "text", "x": 24, "y": 300, "label": "average price 20,666.67 → 20,700.00", "size": 21}, {"id": "idx", "type": "text", "x": 24, "y": 344, "label": "index = 100.16 (cap-weighted: 102.75)", "tone": "red", "size": 26}], "note": "Score the same day by averaging prices and you get **100.16**. B's −1,000 on a 50,000 price cancels A's +1,000 on a 10,000 price. Different rules make the same market ==look different==."}]}
```
:::

Bar length is market cap, and the bracket shows the stock's weight in the index. Red marks what this event changed.

Then we compare an ETF that follows this index over five days.

```python
from math import prod
from statistics import stdev

shares = {"A": 1_000_000, "B": 400_000, "C": 5_000_000}         # shares outstanding
day0 = {"A": 10_000, "B": 50_000, "C": 2_000}                   # base-day prices
day1 = {"A": 11_000, "B": 49_000, "C": 2_100}                   # next-day prices

cap = lambda px: sum(px[k] * shares[k] for k in px)             # total market cap
print("cap-weighted index  :", round(100 * cap(day1) / cap(day0), 2))
avg = lambda px: sum(px.values()) / len(px)                     # plain average price
print("price-weighted index:", round(100 * avg(day1) / avg(day0), 2))

idx = [0.010, -0.005, 0.008, -0.012, 0.006]                      # index daily returns
etf = [0.0098, -0.0047, 0.0079, -0.0125, 0.0060]                 # ETF NAV daily returns
growth = lambda rs: prod(1 + r for r in rs) - 1                # compound them
print(f"5 days: index {growth(idx):.4%}, ETF {growth(etf):.4%}, tracking difference {growth(etf) - growth(idx):.4%}")
print(f"tracking error (sample std of daily gaps): {stdev([e - i for e, i in zip(etf, idx)]):.4%}")
print(f"0.5%/yr fee taken daily, index +10%: ETF {1.10 * (1 - 0.005 / 365) ** 365 - 1:.4%}")
```

Output

```text
cap-weighted index  : 102.75
price-weighted index: 100.16
5 days: index 0.6839%, ETF 0.6333%, tracking difference -0.0505%
tracking error (sample std of daily gaps): 0.0292%
0.5%/yr fee taken daily, index +10%: ETF 9.4514%
```

The manager tries to hold the stocks in index weights. Fees, dividend timing and imperfect baskets still make it drift a little each day. Over the five days above the gap is −0.05 percentage points.

**Creation and redemption** hold the ETF's price in place. If the ETF trades above NAV, an AP hands in a basket, receives new ETF shares and sells them in the market. If it trades below, the AP buys ETF shares and redeems them for the basket. These trades push the price back toward NAV. In the KRX's words, an ETF's price forms "close to the tracked index times a set ratio".

::: assume
"An ETF's price stays glued to its NAV" is an arbitrage model. It assumes APs can trade the basket and the ETF quickly and cheaply, and that the underlying prices are visible in real time. Petajisto (2017) reported that ETF prices can stray well away from NAV despite this mechanism. The gaps were typically within a band of about 200 bp (2 percentage points), wider for funds holding international or illiquid assets. There is another explanation: NAV itself may be a stale price from a closed foreign market, so the gap is partly an illusion. The same paper filtered that out by comparing similar ETFs with each other, and an average band of about 100 bp still remained.
:::

## Why it works

- **Why market-cap weighting is common**: buying the whole market as it is leaves you holding each stock at its market-cap weight. When prices move, the weights follow on their own, so there is little trading to re-weight.
- **Why tracking error is a standard deviation**: the cumulative gap (tracking difference) only says how far behind the fund fell. How uneven the daily gaps are must be measured by their spread, so ETFs can be compared.
- **Why create and redeem in kind**: swapping baskets of stocks instead of cash means the manager trades less in the market, which cuts costs and drift.

## Where it breaks

- **Fees are a tracking difference you can't avoid.** With a 0.5% yearly fee, an index year of +10% becomes about +9.45% for the ETF. Small fees still compound every year.
- **Thinly traded ETFs** have wide quotes. The KRX requires LPs to post quotes on both sides when the spread ratio exceeds the declared level, and to keep the closing premium/discount within 2% for domestic underlying assets and 5% for foreign ones.
- **ETFs on foreign indexes** can show bigger gaps during Korean hours, when the foreign market is closed and NAV can't be checked live, and currency moves add to them.
- **Leveraged and inverse ETFs** target a multiple of the *daily* return, so their return over a period is not that multiple of the index's.
- **Distributions**: when collected dividends are paid out, NAV drops by that amount that day. Compare with the index on total return, distributions included.
- **Trading hours**: the KRX after-market (16:00–20:00) excludes ETFs and ETNs.

## Check yourself

::: check
If B had 40,000 shares instead of 400,000, would the cap-weighted index end higher or lower? Say why first, then check with the code.

Higher. B's weight shrinks, so its 2% fall matters less, while A (+10%) and C (+5%) weigh more. The base becomes 22 bn and the next day 23.46 bn, about 106.64.
:::

::: check
An ETF trades 1% above its NAV. What trade makes an AP money, and where does that push the price?

The AP buys the basket, creates ETF shares, and sells them at the higher market price. The extra selling brings the ETF's price down toward NAV.
:::

::: check
Define tracking difference and tracking error in one sentence each. For an ETF whose only drift is its fee, what do the two look like?

Tracking difference is the gap in cumulative return over a period; tracking error is the standard deviation of the daily return gaps. If the same small fee is the only gap every day, the daily gap never changes, so tracking error is almost zero while tracking difference builds up negative by the fee.
:::
