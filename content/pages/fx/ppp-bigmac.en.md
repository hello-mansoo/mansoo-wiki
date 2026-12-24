---
{
  "title": "Purchasing power parity and the Big Mac index",
  "summary": "Find a 'fair' exchange rate from the rule that the same thing should cost the same everywhere, and see why it fits short periods badly."
}
---
## Why bother?

"The won is cheap (undervalued)" or "expensive (overvalued)": compared with what?

To say that, you need a reference rate to compare against. Purchasing power parity looks for it in **the prices of things**: the "fair" rate is the one that makes the same item cost the same in both countries. The Big Mac index shows the idea with a single hamburger. You also need to know that this yardstick explains almost nothing about rate moves over a few months, or you'll misuse it.

## Names first

- **Law of one price**: with no shipping costs or tariffs, the same item should cost the same in every country (measured in one currency). The logic is that buying cheap in one place and selling dear in another closes any gap.
- **Absolute purchasing power parity (PPP)**: the law of one price applied to the whole price level. The PPP rate = Korean prices ÷ US prices.
- **Relative PPP**: applied to **changes** rather than levels. The rate's change ≈ the gap between the two countries' inflation rates.
- **Big Mac index**: an index The Economist publishes twice a year (January and July data). It works out PPP rates from the price of one McDonald's Big Mac in each country.
- **Half-life**: how long it takes for a deviation from PPP to shrink by half.

Think of comparing prices for an online purchase from abroad. If the same sneakers were much cheaper in Korea, someone would buy them in Korea and sell them in the US, and the gap would shrink. The law of one price says that kind of arbitrage lines prices up.

## Step by step

We use the Korea and US rows dated 2026-07-01 in The Economist's source data. We start from a Korean Big Mac at 5,700 won, a US Big Mac at $6.22, and an actual rate of 1,485.9 won per dollar. The inflation rates in the last forecast (Korea 2%, US 3%) are made up.

::: sketch
```json
{"caption": "One Big Mac converted to dollars and compared, then the PPP rate vs the actual rate, then the actual record", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "Two Big Macs", "add": [{"id": "rate", "type": "text", "x": 30, "y": 30, "label": "actual rate: $1 = 1,485.9 won", "tone": "mute", "size": 19}, {"id": "bK", "type": "box", "x": 120, "y": 150, "w": 150, "h": 70, "label": "5,700 won", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "bU", "type": "box", "x": 360, "y": 150, "w": 150, "h": 70, "label": "$6.22", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "qq", "type": "text", "x": 304, "y": 186, "label": "≠", "tone": "red", "size": 30}, {"id": "qt", "type": "text", "x": 239, "y": 250, "label": "different units", "tone": "red", "size": 19}, {"id": "sep", "type": "line", "x": 20, "y": 352, "x2": 620, "y2": 352, "tone": "mute"}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "Korea 5,700 won, US $6.22", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "won and dollars can't be compared as they are", "size": 19}], "note": "In July 2026 a Korean Big Mac cost **5,700 won** and an American one **$6.22**. Won and dollars are different units, so you can't yet tell which is cheaper.", "guess": {"ask": "At the actual rate, what does the Korean Big Mac cost in dollars?", "choices": ["$3.84", "$5.70", "$6.22"], "answer": ["$3.84"]}}, {"title": "Into dollars", "remove": ["qq", "qt"], "add": [{"id": "base", "type": "line", "x": 60, "y": 320, "x2": 580, "y2": 320, "tone": "mute"}, {"id": "bK", "type": "box", "x": 120, "y": 184.3, "w": 150, "h": 135.7, "label": "$3.84", "tone": "red", "fill": "hachure", "size": 22}, {"id": "bU", "type": "box", "x": 360, "y": 100, "w": 150, "h": 220, "label": "$6.22", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "capK", "type": "text", "x": 124.6, "y": 338, "label": "Korean Big Mac", "size": 19}, {"id": "capU", "type": "text", "x": 384.8, "y": 338, "label": "US Big Mac", "size": 19}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "5,700 ÷ 1,485.9 = $3.84", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "now both are in dollars", "tone": "red", "size": 19}], "note": "Convert the Korean burger at the actual 1,485.9 won per dollar: 5,700 ÷ 1,485.9 = ==$3.84==. Bar heights are proportional to dollar prices.", "guess": {"ask": "By the Big Mac yardstick, the won is…", "choices": ["overvalued", "fairly valued", "undervalued"], "answer": ["undervalued"]}}, {"title": "How much cheaper", "add": [{"id": "gl", "type": "line", "x": 183, "y": 100, "x2": 360, "y2": 100, "tone": "red"}, {"id": "ga", "type": "arrow", "x": 195, "y": 100, "x2": 195, "y2": 180.3, "tone": "red"}, {"id": "gt", "type": "text", "x": 205, "y": 142.2, "label": "−38.3%", "tone": "red", "size": 22}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "3.84 ÷ 6.22 − 1 = −38.3%", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "the won is undervalued by the Big Mac", "tone": "red", "size": 19}], "note": "The Korean Big Mac is 3.84 ÷ 6.22 − 1 = **−38.3%** cheaper than the American one. By the Big Mac yardstick, ==the won is undervalued==.", "guess": {"ask": "Which rate makes both burgers cost the same?", "choices": ["916.4", "1,485.9", "5,700"], "answer": ["916.4"]}}, {"title": "The PPP rate", "remove": ["base", "bK", "bU", "capK", "capU", "gl", "ga", "gt"], "add": [{"id": "nl", "type": "arrow", "x": 50, "y": 220, "x2": 596, "y2": 220, "tone": "mute"}, {"id": "nt800", "type": "text", "x": 40, "y": 248, "label": "800", "tone": "mute", "size": 18}, {"id": "nt1200", "type": "text", "x": 300, "y": 248, "label": "1,200", "tone": "mute", "size": 18}, {"id": "nt1600", "type": "text", "x": 560, "y": 248, "label": "1,600", "tone": "mute", "size": 18}, {"id": "nk800", "type": "line", "x": 60, "y": 212, "x2": 60, "y2": 228, "tone": "mute"}, {"id": "nk1200", "type": "line", "x": 320, "y": 212, "x2": 320, "y2": 228, "tone": "mute"}, {"id": "nk1600", "type": "line", "x": 580, "y": 212, "x2": 580, "y2": 228, "tone": "mute"}, {"id": "np", "type": "circle", "x": 135.7, "y": 220, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "npt", "type": "text", "x": 95.7, "y": 180, "label": "Big Mac PPP 916.4", "tone": "blue", "size": 20}, {"id": "nf", "type": "circle", "x": 505.8, "y": 220, "r": 8, "tone": "red", "fill": "solid"}, {"id": "nft", "type": "text", "x": 355.8, "y": 180, "label": "actual 1,485.9", "tone": "red", "size": 20}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "5,700 ÷ 6.22 = 916.4 won", "tone": "blue", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "the rate that makes both burgers cost the same", "tone": "blue", "size": 19}], "note": "The rate that makes the two burgers cost the same is 5,700 ÷ 6.22 = **916.4 won**. That's the Big Mac PPP rate, and the actual 1,485.9 sits ==far above it==.", "guess": {"ask": "Inflation KR 2%, US 3%. Relative PPP says the rate will…", "choices": ["rise", "stay", "fall"], "answer": ["fall"]}}, {"title": "Relative PPP, 3 years", "remove": ["nl", "nt800", "nt1200", "nt1600", "nk800", "nk1200", "nk1600", "np", "npt", "nf", "nft"], "add": [{"id": "pax", "type": "arrow", "x": 70, "y": 300, "x2": 590, "y2": 300, "tone": "mute"}, {"id": "pp0", "type": "circle", "x": 110, "y": 128, "r": 7, "fill": "solid"}, {"id": "pv0", "type": "text", "x": 76, "y": 102, "label": "1,485.9", "size": 19}, {"id": "py0", "type": "text", "x": 86, "y": 322, "label": "now", "tone": "mute", "size": 18}, {"id": "pp1", "type": "circle", "x": 250, "y": 172.4, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "pv1", "type": "text", "x": 216, "y": 146.4, "label": "1,471.5", "tone": "blue", "size": 19}, {"id": "py1", "type": "text", "x": 226, "y": 322, "label": "+1 yr", "tone": "mute", "size": 18}, {"id": "ps1", "type": "line", "x": 118, "y": 128, "x2": 242, "y2": 172.4, "tone": "blue"}, {"id": "pp2", "type": "circle", "x": 390, "y": 216.3, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "pv2", "type": "text", "x": 356, "y": 190.3, "label": "1,457.2", "tone": "blue", "size": 19}, {"id": "py2", "type": "text", "x": 366, "y": 322, "label": "+2 yrs", "tone": "mute", "size": 18}, {"id": "ps2", "type": "line", "x": 258, "y": 172.4, "x2": 382, "y2": 216.3, "tone": "blue"}, {"id": "pp3", "type": "circle", "x": 530, "y": 259.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "pv3", "type": "text", "x": 496, "y": 233.9, "label": "1,443.0", "tone": "red", "size": 19}, {"id": "py3", "type": "text", "x": 506, "y": 322, "label": "+3 yrs", "tone": "mute", "size": 18}, {"id": "ps3", "type": "line", "x": 398, "y": 216.3, "x2": 522, "y2": 259.9, "tone": "blue"}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "each year × 1.02 ÷ 1.03 (invented inflation)", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "forecast in 3 years: 1,443.0", "tone": "red", "size": 19}], "note": "Relative PPP predicts the rate falls each year by the amount Korean prices rise less: 1,471.5 → 1,457.2 → ==1,443.0==. It's only a forecast.", "guess": {"ask": "What really happened to undervaluation in 2021–2026?", "choices": ["it shrank", "it held", "it grew"], "answer": ["it grew"]}}, {"title": "The actual record", "remove": ["rate", "pax", "pp0", "pv0", "py0", "pp1", "pv1", "py1", "ps1", "pp2", "pv2", "py2", "ps2", "pp3", "pv3", "py3", "ps3"], "add": [{"id": "hh", "type": "text", "x": 30, "y": 34, "label": "won valuation vs the dollar (%)", "tone": "mute", "size": 18}, {"id": "h0", "type": "line", "x": 60, "y": 100, "x2": 590, "y2": 100, "tone": "mute"}, {"id": "hb0", "type": "box", "x": 90, "y": 100, "w": 90, "h": 80.5, "tone": "blue", "fill": "hachure"}, {"id": "hv0", "type": "text", "x": 102, "y": 200.5, "label": "−16.1", "tone": "blue", "size": 20}, {"id": "hd0", "type": "text", "x": 96, "y": 80, "label": "2021-01", "tone": "mute", "size": 18}, {"id": "hb1", "type": "box", "x": 220, "y": 100, "w": 90, "h": 134.5, "tone": "blue", "fill": "hachure"}, {"id": "hv1", "type": "text", "x": 232, "y": 254.5, "label": "−26.9", "tone": "blue", "size": 20}, {"id": "hd1", "type": "text", "x": 226, "y": 80, "label": "2023-07", "tone": "mute", "size": 18}, {"id": "hb2", "type": "box", "x": 350, "y": 100, "w": 90, "h": 168.5, "tone": "blue", "fill": "hachure"}, {"id": "hv2", "type": "text", "x": 362, "y": 288.5, "label": "−33.7", "tone": "blue", "size": 20}, {"id": "hd2", "type": "text", "x": 356, "y": 80, "label": "2025-07", "tone": "mute", "size": 18}, {"id": "hb3", "type": "box", "x": 480, "y": 100, "w": 90, "h": 191.5, "tone": "red", "fill": "hachure"}, {"id": "hv3", "type": "text", "x": 492, "y": 311.5, "label": "−38.3", "tone": "red", "size": 20}, {"id": "hd3", "type": "text", "x": 486, "y": 80, "label": "2026-07", "tone": "mute", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "The Economist data: undervaluation grew for 5+ years", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "it doesn't snap back toward PPP", "tone": "red", "size": 19}], "note": "The actual record went the other way. Korea's Big Mac valuation went −16.1% → −26.9% → −33.7% → **−38.3%**: undervaluation ==grew for more than five years==. PPP explains short-run rates poorly."}]}
```
:::

The first three frames convert both burgers into one unit (dollars) and compare them. The fourth puts the PPP rate and the actual rate on one line, the fifth shows relative PPP's three-year forecast, and the last shows the actual record from The Economist's source data.

```python
# The Economist Big Mac index source data, 2026-07-01 rows (Korea, US)
kr_won, us_usd, fx = 5700, 6.22, 1485.9      # Korean price (won), US price ($), actual rate

ppp = kr_won / us_usd                        # the rate that makes the two burgers cost the same
kr_in_usd = kr_won / fx                      # the Korean burger in dollars at the actual rate
print(f"Big Mac PPP rate: {ppp:,.1f} won")
print(f"Korean Big Mac in dollars: ${kr_in_usd:.2f}")
print(f"won over(+)/under(-) valued: {kr_in_usd / us_usd - 1:+.1%}")

# Relative PPP: the rate moves by the inflation gap (invented inflation rates)
pi_kr, pi_us = 0.02, 0.03
s = fx
for year in range(1, 4):
    s *= (1 + pi_kr) / (1 + pi_us)
    print(f"relative PPP forecast after {year} year(s): {s:,.1f} won")
```

Output

```text
Big Mac PPP rate: 916.4 won
Korean Big Mac in dollars: $3.84
won over(+)/under(-) valued: -38.3%
relative PPP forecast after 1 year(s): 1,471.5 won
relative PPP forecast after 2 year(s): 1,457.2 won
relative PPP forecast after 3 year(s): 1,443.0 won
```

How to read it: the actual rate (1,485.9) is far above the PPP rate (916.4). A dollar buys more Big Macs in Korea, so by the Big Mac yardstick the won is priced cheap. Relative PPP predicts that the currency of the country with lower inflation slowly strengthens.

## What this assumes

::: assume
Purchasing power parity assumes goods can be moved and sold freely across borders (small shipping costs, tariffs and rules) and that arbitrage closes price gaps. For an item like the Big Mac, with a lot of rent and wages mixed into its price, that assumption is weak.
:::

- **Data: the gap hasn't closed in years.** In the same source data, Korea's valuation against the dollar was −16.1% in 2021-01, −26.9% in 2023-07, −33.7% in 2025-07 and −38.3% in 2026-07. By the Big Mac measure, undervaluation grew for more than five years. That's hard to square with PPP pulling rates in over short periods.
- **Research**: Rogoff (1996) summed up the "purchasing power parity puzzle": real exchange rates drift back toward PPP very slowly. Cashin & McDermott (2003, IMF Staff Papers) put the consensus half-life at "three to five years". Over long spans rates come back somewhat, but as a forecasting tool for months or a few years it's weak.
- **Other explanations**: ① A Big Mac's price contains a lot of untraded rent and wages, so there's little reason for the law of one price to hold. ② In lower-income countries these non-traded costs tend to be cheaper, so their currencies tend to look "undervalued" (the Balassa–Samuelson effect). The Economist publishes a separate index adjusted for GDP per person for this reason. ③ Over short periods, rates are moved largely by capital flows and flights from risk.

## Where it breaks

- **One item isn't the whole price level.** Changes in Big Mac pricing or taxes move the index. Korea's price rising from 5,500 to 5,700 won in July 2026 is one example.
- **Some services can't be traded.** Haircuts and rent can't be moved between countries, so arbitrage can't line their prices up.
- **Tariffs, shipping and rules get in the way.** The more friction blocks the gap-closing trade, the worse PPP fits.
- **Undervalued doesn't mean "about to rise".** With half-lives of several years, betting on a rate's direction from an undervaluation signal is risky.

## Check yourself

::: check
A Korean Big Mac costs 6,000 won, an American one $6, and the actual rate is 1,400. What are the Big Mac PPP rate and the won's valuation?

The PPP rate is 1,000 won. The Korean burger costs 6,000 ÷ 1,400 ≈ $4.29, about 28.6% cheaper than in the US, so the won is undervalued.
:::

::: check
Under relative PPP, if Korean prices rise faster than US prices, which way does it predict the won-dollar number will move?

Up (a weaker won), because the won's buying power shrinks faster.
:::

::: check
Explain the more-than-five-year growth in the won's Big Mac undervaluation in two ways: once inside the PPP model, once outside it.

Inside: with a half-life of three to five years, five years may not be long enough. Outside: much of a Big Mac's price is non-traded service cost, so the law of one price has little reason to hold, and short-run rates are driven mainly by capital flows.
:::
