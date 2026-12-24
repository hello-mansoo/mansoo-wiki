---
{
  "title": "The current account and the exchange rate",
  "summary": "A surplus strengthens the won only if the dollars earned are sold for won; if they go straight back out as foreign investment, they don't."
}
---
## Why bother?

"The current account surplus is the biggest ever, so why is the won weak?"

The common model is "surplus = lots of dollars coming in = a stronger won". For that to hold, the dollars coming in have to be turned into won on the currency market. If they go back out as foreign stocks or dollar deposits, they barely touch the rate. You have to read **both sides** of the balance of payments, the current account and the financial account, to answer the question.

## Names first

- **Balance of payments (BOP)**: the record of all transactions between a country's residents and non-residents over a period. It follows the sixth edition of the International Monetary Fund's (IMF) balance of payments manual (BPM6).
- **Current account**: goods balance (exports − imports) + services balance + primary income (dividends, interest, wages) + secondary income (transfers with nothing given back, such as remittances).
- **Financial account**: the increase in residents' foreign assets minus the increase in their foreign liabilities. It's split into direct investment, portfolio investment, derivatives, other investment (deposits and loans) and reserve assets. A plus means net foreign assets grew.
- **Balance of payments identity**: apart from errors, `current account ≈ financial account (+ a small capital account)`. Dollars earned always end up held abroad in some form.

Think of a salary and your accounts. Even with a big salary coming in (a current account surplus), if you move it straight into a foreign-currency savings account or foreign stocks (the financial account), the won you actually spend (dollars sold on the currency market) doesn't grow.

## Step by step

An invented year of transactions (in units of $100 million; not real statistics). All three numbers start at 0. "Market net supply" is dollars sold on the currency market minus dollars bought there. Four transactions happen in turn.

::: sketch
```json
{"caption": "An invented year: how four transactions move market net supply, the current and financial accounts ($100m)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start", "add": [{"id": "ev", "type": "text", "x": 24, "y": 40, "label": "start: all zero", "size": 21}, {"id": "zero", "type": "line", "x": 224, "y": 80, "x2": 224, "y2": 290, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 312, "x2": 620, "y2": 312, "tone": "mute"}, {"id": "rl0", "type": "text", "x": 24, "y": 119, "label": "market net supply", "size": 19}, {"id": "rl1", "type": "text", "x": 24, "y": 185, "label": "current account", "size": 19}, {"id": "rl2", "type": "text", "x": 24, "y": 251, "label": "financial account", "size": 19}, {"id": "v0", "type": "text", "x": 234, "y": 119, "label": "0", "size": 21}, {"id": "v1", "type": "text", "x": 234, "y": 185, "label": "0", "size": 21}, {"id": "v2", "type": "text", "x": 234, "y": 251, "label": "0", "size": 21}, {"id": "ck", "type": "text", "x": 24, "y": 344, "label": "0 − 0 = 0   (current − financial = market)", "size": 19}], "note": "The year starts with all three numbers at 0. **Market net supply** is dollars sold on the currency market minus dollars bought there.", "guess": {"ask": "Exporters sell 570 of 600 for won. Market net supply becomes…", "choices": ["+30", "+570", "+600"], "answer": ["+570"]}}, {"title": "Export earnings", "add": [{"id": "ev", "type": "text", "x": 24, "y": 40, "label": "① 570 of 600 export dollars sold", "tone": "red", "size": 21}, {"id": "b0", "type": "box", "x": 224, "y": 100, "w": 313.5, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 547.5, "y": 119, "label": "+570", "tone": "red", "size": 21}, {"id": "b1", "type": "box", "x": 224, "y": 166, "w": 330, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 564, "y": 185, "label": "+600", "tone": "red", "size": 21}, {"id": "b2", "type": "box", "x": 224, "y": 232, "w": 16.5, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 250.5, "y": 251, "label": "+30", "tone": "red", "size": 21}, {"id": "ck", "type": "text", "x": 24, "y": 344, "label": "600 − 30 = 570   (current − financial = market)", "size": 19}], "note": "Exporters earn 600, sell **570 for won** and keep 30 as dollar deposits. Current account +600, market net supply +570, and the financial account ==+30== for the deposits.", "guess": {"ask": "Importers pay 500. The current account becomes…", "choices": ["+100", "+600", "+1,100"], "answer": ["+100"]}}, {"title": "Import bills", "add": [{"id": "ev", "type": "text", "x": 24, "y": 40, "label": "② 500 paid for imports", "tone": "red", "size": 21}, {"id": "b0", "type": "box", "x": 224, "y": 100, "w": 38.5, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 272.5, "y": 119, "label": "+70", "tone": "red", "size": 21}, {"id": "b1", "type": "box", "x": 224, "y": 166, "w": 55, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 289, "y": 185, "label": "+100", "tone": "red", "size": 21}, {"id": "b2", "type": "box", "x": 224, "y": 232, "w": 16.5, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 250.5, "y": 251, "label": "+30", "tone": "blue", "size": 21}, {"id": "ck", "type": "text", "x": 24, "y": 344, "label": "100 − 30 = 70   (current − financial = market)", "size": 19}], "note": "Importers pay 500. The current account is now **+100** and market net supply **+70**. Stop here and 70 dollars are left on the market: ==pressure toward a stronger won==.", "guess": {"ask": "Residents buy 80 of foreign stocks. Market net supply becomes…", "choices": ["+150", "+70", "−10"], "answer": ["−10"]}}, {"title": "Foreign stocks", "add": [{"id": "ev", "type": "text", "x": 24, "y": 40, "label": "③ residents buy 80 abroad", "tone": "red", "size": 21}, {"id": "b0", "type": "box", "x": 218.5, "y": 100, "w": 5.5, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 234, "y": 119, "label": "−10", "tone": "red", "size": 21}, {"id": "b1", "type": "box", "x": 224, "y": 166, "w": 55, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 289, "y": 185, "label": "+100", "tone": "blue", "size": 21}, {"id": "b2", "type": "box", "x": 224, "y": 232, "w": 60.5, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 294.5, "y": 251, "label": "+110", "tone": "red", "size": 21}, {"id": "ck", "type": "text", "x": 24, "y": 344, "label": "100 − 110 = −10   (current − financial = market)", "size": 19}], "note": "Residents buy 80 of foreign stocks. The current account doesn't move, but market net supply drops to **−10** and the financial account grows to ==+110==.", "guess": {"ask": "Foreigners buy 10 of Korean bonds. Market net supply becomes…", "choices": ["−20", "0", "+20"], "answer": ["0"]}}, {"title": "Foreigners' bonds", "remove": ["b0"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 40, "label": "④ foreigners buy 10 of bonds", "tone": "red", "size": 21}, {"id": "v0", "type": "text", "x": 234, "y": 119, "label": "0", "tone": "red", "size": 21}, {"id": "b2", "type": "box", "x": 224, "y": 232, "w": 55, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 289, "y": 251, "label": "+100", "tone": "red", "size": 21}, {"id": "ck", "type": "text", "x": 24, "y": 344, "label": "100 − 100 = 0   (current − financial = market)", "size": 19}], "note": "Foreigners buy 10 of Korean bonds. Foreign liabilities rise, so the financial account falls to **+100**, and market net supply is ==0==."}, {"title": "Summary", "add": [{"id": "ev", "type": "text", "x": 24, "y": 40, "label": "year end", "size": 21}, {"id": "v0", "type": "text", "x": 234, "y": 119, "label": "0", "tone": "blue", "size": 21}, {"id": "b2", "type": "box", "x": 224, "y": 232, "w": 55, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 289, "y": 251, "label": "+100", "tone": "blue", "size": 21}, {"id": "ck", "type": "text", "x": 24, "y": 344, "label": "surplus 100 = deposits 30 + stocks 80 − foreigners 10", "tone": "blue", "size": 19}, {"id": "ck2", "type": "text", "x": 24, "y": 378, "label": "no dollars left on the market: no pressure", "tone": "blue", "size": 19}], "note": "The whole surplus of 100 went into foreign assets: deposits 30 + foreign stocks 80 − foreign investment 10 = 100. So **a surplus, yet zero dollars left on the market**."}]}
```
:::

The three bars are running totals of market net supply, the current account and the financial account. A red bar is one this transaction changed, and the bottom line shows that, at every moment, "current account − financial account" equals market net supply.

```python
# An invented year of transactions ($100 million). + puts dollars on the market (supply), - takes them (demand)
events = [
    ("exporters convert 570 of 600 earned", +570, +600, 30),   # 30 kept as dollar deposits
    ("importers pay 500",                   -500, -500, 0),
    ("residents buy 80 of foreign stocks",  -80,  0,    80),
    ("foreigners buy 10 of Korean bonds",   +10,  0,    -10),
]
market = ca = fa = 0   # market net supply, current account, financial account (net foreign asset increase)
for name, m, c, f in events:
    market += m; ca += c; fa += f
    print(f"{name} | market net supply {market:+} | current account {ca:+} | financial account {fa:+}")
print("current account - financial account =", ca - fa)
```

Output

```text
exporters convert 570 of 600 earned | market net supply +570 | current account +600 | financial account +30
importers pay 500 | market net supply +70 | current account +100 | financial account +30
residents buy 80 of foreign stocks | market net supply -10 | current account +100 | financial account +110
foreigners buy 10 of Korean bonds | market net supply +0 | current account +100 | financial account +100
current account - financial account = 0
```

1. **Exporters convert 570 of the 600 they earned into won.** The 30 kept as dollar deposits is a rise in foreign assets (foreign-currency deposits), so it shows up in the financial account.
2. **Importers pay 500.** Stop here and 70 dollars are left on the market, pushing the won stronger. That's the picture the common model draws.
3. **Residents buy 80 of foreign stocks.** The current account doesn't change, yet the market is now 10 dollars short.
4. **Foreigners buy 10 of Korean bonds.** The whole surplus of 100 has gone into foreign assets (deposits 30 + foreign stocks 80 − foreign investment 10), so market net supply is 0. A surplus, and no pressure on the rate.

## What this assumes

::: assume
The "surplus → stronger won" model assumes the dollars earned are converted into won on the currency market. The identity (current account ≈ financial account) only shows where those dollars ended up; it doesn't decide cause and effect.
:::

- **Real data (Bank of Korea ECOS, retrieved 2026-12-21)**: the current account surplus was $32.53 billion in 2023, $99.97 billion in 2024 and $123.05 billion in 2025. Over the same years the annual average won-dollar rate went 1,305.41 → 1,363.98 → 1,422.22, up about 4% a year (a weaker won). The surplus grew while the won weakened.
- **Where did those dollars go?** In the same table the financial account was $99.60 billion in 2024 and $124.29 billion in 2025, almost the same as the current account. In 2025, residents' foreign portfolio investment (asset increase) was $140.28 billion and outward direct investment $41.23 billion. More money left to buy foreign assets than the surplus brought in.
- **Another explanation**: the current account is a result of the exchange rate as well as a cause. A weak won makes exports more price-competitive and can enlarge the surplus. And from the view "current account = national saving − domestic investment", a surplus is saving not used at home flowing abroad. Either way, the size of the surplus alone can't tell you which way the rate will go.

## Where it breaks

- **Look at how a deficit is financed.** The danger is less the deficit itself than funding it with short-term foreign-currency debt. Korea ran a current account deficit of $24.46 billion in 1996 (ECOS, BPM6 basis) and then hit the 1997 currency crisis.
- **Quarterly and monthly numbers wobble.** Months when dividend payments bunch up show temporary deficits. Calling a trend from one month is a mistake.
- **The statistics get revised.** Balance of payments figures are revised later. The numbers above are as of the retrieval date, and the switch from BPM5 to BPM6 means they can differ from old news reports.

## Check yourself

::: check
Using the words "financial account", explain how a $10 billion current account surplus can come with zero net supply on the currency market.

If all $10 billion earned goes straight into foreign assets such as foreign stocks and dollar deposits (financial account +$10 billion), no dollars are left to be turned into won on the market.
:::

::: check
In 2024–2025 the surplus grew but the won weakened. What does the data point to? Give one other explanation too.

Residents' foreign portfolio and direct investment sent out more dollars than the surplus brought in. Another explanation is causation running the other way: the weak won made the surplus bigger.
:::

::: check
Rebuild it without looking: write code that records each transaction as three numbers (market net supply, current account, financial account) and check at the end that current account − financial account is 0.

Keep each transaction as a tuple of three numbers and add them up. Dollars kept from export earnings and foreign investment add to the financial account; foreigners' investment subtracts from it.
:::
