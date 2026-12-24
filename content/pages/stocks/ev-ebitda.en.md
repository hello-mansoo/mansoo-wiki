---
{
  "title": "EV/EBITDA",
  "summary": "The price of the whole company, debt included, divided by operating results that don't depend on debt."
}
---
## Why bother?

What would it cost to buy a whole company? Just the price of all its shares (the market cap)?

No. Whoever buys the whole company buys not just the shares but also takes on the debt, and gets the cash in the company's safe. The P/E ratio divides the shareholders' piece (market cap) by the shareholders' profit (net income), so how much the company borrowed changes its interest cost and therefore its P/E. Divide the "whole-company price" by operating results that don't depend on debt, and companies with different debt levels can be compared on one yardstick. That is EV/EBITDA.

## Names first

- **Enterprise value (EV)**: market cap + debt − cash. A rough figure for what you'd actually pay to buy the whole company.
- **Interest-bearing debt**: borrowing that carries interest. Debts that arise from running the business, such as unpaid supplier bills, are usually left out.
- **EBITDA (earnings before interest, taxes, depreciation and amortization)**: profit before interest, tax, depreciation and amortization are taken out. Here it is operating profit + depreciation.
- **Capital expenditure (capex)**: money spent buying factories and equipment. EBITDA does not subtract it.

Think of EV as **the price of a house with a mortgage on it**. You pay the owner (market cap), you also have to pay off the remaining loan (debt), and any cash left in the house becomes yours, so you subtract it.

## Step by step

Here are the numbers for **Gana Electronics, a made-up example company** (not a real one): market cap 300 billion won, debt 80 billion, cash 30 billion, operating profit 30 billion, depreciation 10 billion, capex 15 billion. We stack up EV and count how many EBITDAs fit inside it.

::: sketch
```json
{"caption": "Gana Electronics (made-up): building enterprise value and counting the EBITDAs inside it (billions of won)", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "Market cap", "add": [{"id": "mc", "type": "box", "x": 24, "y": 74, "w": 375, "h": 50, "label": "market cap 300", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 300, "label": "this counts only the shareholders' piece", "size": 20}], "note": "Buying every share costs the market cap, 300 billion won. But that ==counts only the shareholders' piece==.", "guess": {"ask": "Take on 80 bn of debt. Price of the whole company?", "choices": ["220 bn", "300 bn", "380 bn"], "answer": ["380 bn"]}}, {"title": "+ debt", "remove": ["f1"], "add": [{"id": "db", "type": "box", "x": 399, "y": 74, "w": 100, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 399, "y": 58, "label": "+ debt 80", "tone": "red", "size": 19}], "note": "Buy the whole company and you take on its 80 billion of debt too. Add the lenders' piece (yellow) and it's **380 billion**.", "guess": {"ask": "Subtract 30 bn of cash. EV?", "choices": ["330 bn", "350 bn", "410 bn"], "answer": ["350 bn"]}}, {"title": "− cash = EV", "add": [{"id": "dbl", "type": "text", "x": 399, "y": 58, "label": "+ debt 80", "size": 19}, {"id": "cs", "type": "box", "x": 461.5, "y": 136, "w": 37.5, "h": 30, "fill": "hachure"}, {"id": "csl", "type": "text", "x": 509, "y": 151, "label": "− cash 30", "tone": "red", "size": 19}, {"id": "evl", "type": "line", "x": 24, "y": 196, "x2": 461.5, "y2": 196, "label": "EV = 350", "tone": "red", "size": 21}], "note": "The 30 billion of cash in the company's safe can pay down debt right away, so subtract it. 300 + 80 − 30 = ==EV of 350 billion==.", "guess": {"ask": "Divide by EBITDA of 40. EV/EBITDA?", "choices": ["7.5", "8.75", "11.67"], "answer": ["8.75"]}}, {"title": "Divide by EBITDA", "add": [{"id": "csl", "type": "text", "x": 509, "y": 151, "label": "− cash 30", "size": 19}, {"id": "evl", "type": "line", "x": 24, "y": 196, "x2": 461.5, "y2": 196, "label": "EV = 350", "tone": "blue", "size": 21}, {"id": "evb", "type": "box", "x": 24, "y": 222, "w": 437.5, "h": 44, "tone": "blue", "fill": "hachure"}, {"id": "t1", "type": "line", "x": 74, "y": 226, "x2": 74, "y2": 262}, {"id": "t2", "type": "line", "x": 124, "y": 226, "x2": 124, "y2": 262}, {"id": "t3", "type": "line", "x": 174, "y": 226, "x2": 174, "y2": 262}, {"id": "t4", "type": "line", "x": 224, "y": 226, "x2": 224, "y2": 262}, {"id": "t5", "type": "line", "x": 274, "y": 226, "x2": 274, "y2": 262}, {"id": "t6", "type": "line", "x": 324, "y": 226, "x2": 324, "y2": 262}, {"id": "t7", "type": "line", "x": 374, "y": 226, "x2": 374, "y2": 262}, {"id": "t8", "type": "line", "x": 424, "y": 226, "x2": 424, "y2": 262}, {"id": "cnt", "type": "text", "x": 471.5, "y": 244, "label": "8.75 blocks", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 300, "label": "EBITDA = op. profit 30 + D&A 10 = 40", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 340, "label": "EV/EBITDA = 350 ÷ 40 = 8.75", "tone": "red", "size": 22}], "note": "EBITDA is operating profit 30 + depreciation 10 = 40. Cut the EV bar into blocks of 40 and you get ==8.75 blocks==. That's EV/EBITDA of 8.75.", "guess": {"ask": "Borrow 60 bn to buy back shares. EV?", "choices": ["grows", "stays", "shrinks"], "answer": ["stays"]}}, {"title": "Borrow to buy back", "add": [{"id": "mc", "type": "box", "x": 24, "y": 74, "w": 300, "h": 50, "label": "market cap 240", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "mcl", "type": "text", "x": 24, "y": 58, "label": "market cap 300 → 240", "tone": "red", "size": 19}, {"id": "db", "type": "box", "x": 324, "y": 74, "w": 175, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 324, "y": 58, "label": "+ debt 140", "tone": "red", "size": 19}, {"id": "cnt", "type": "text", "x": 471.5, "y": 244, "label": "8.75 blocks", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 340, "label": "EV/EBITDA = 350 ÷ 40 = 8.75", "tone": "blue", "size": 22}, {"id": "f3", "type": "text", "x": 24, "y": 380, "label": "P/E moves 12 → 10.91", "tone": "red", "size": 21}], "note": "Borrow 60 billion to buy back and cancel 2 million shares at 30,000: market cap shrinks to 240 and debt grows to 140. Blue shrinks by what yellow gains, so ==EV stays at 350==. The P/E, though, moves **from 12 to 10.91**.", "guess": {"ask": "With capex of 35, EV ÷ (EBITDA − capex)?", "choices": ["8.75x", "14x", "70x"], "answer": ["70x"]}}, {"title": "If capex is big", "remove": ["mcl", "evb", "t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "cnt"], "add": [{"id": "mc", "type": "box", "x": 24, "y": 74, "w": 375, "h": 50, "label": "market cap 300", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "db", "type": "box", "x": 399, "y": 74, "w": 100, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 399, "y": 58, "label": "+ debt 80", "size": 19}, {"id": "fcf", "type": "box", "x": 24, "y": 222, "w": 6.2, "h": 44, "tone": "red", "fill": "solid"}, {"id": "fcl", "type": "text", "x": 40.2, "y": 244, "label": "EBITDA − capex 35 = 5 bn", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 300, "label": "capex 15: 350 ÷ 25 = 14x", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 340, "label": "capex 35: 350 ÷ 5 = 70x", "tone": "red", "size": 22}, {"id": "f3", "type": "text", "x": 24, "y": 380, "label": "EV/EBITDA is 8.75 for both", "size": 21}], "note": "EBITDA doesn't subtract capex. If Gana Electronics spent 35 instead of 15 on equipment, only 5 (the red block) would be left. EV/EBITDA is the same 8.75, but on the cash left over it's ==70 times==."}]}
```
:::

Every bar uses the same scale (billions of won). Blue is the shareholders' piece, yellow the lenders' piece, and the small block below is the cash you subtract.

```python
mcap, debt, cash = 300, 80, 30              # billions of won
op_income, da, capex = 30, 10, 15

ev = mcap + debt - cash
ebitda = op_income + da
print("EV:", ev, "bn won / EBITDA:", ebitda, "bn won")
print("EV/EBITDA:", ev / ebitda)
print("EV/EBIT:", round(ev / op_income, 2))
print("EV/(EBITDA-capex):", ev / (ebitda - capex))

buyback = 60    # borrow 60 bn won, buy back 2 million shares at 30,000 and cancel them
new_mcap = (10_000_000 - 2_000_000) * 30_000 / 1_000_000_000
new_ev = new_mcap + (debt + buyback) - cash
print("after buyback cap:", new_mcap, "/ EV:", new_ev, "/ EV/EBITDA:", new_ev / ebitda)
new_ni = 25 - buyback * 0.05                    # 3 bn more interest, tax effect ignored
new_eps = new_ni * 1_000_000_000 / 8_000_000
print("after buyback EPS:", new_eps, "/ P/E:", round(30_000 / new_eps, 2))
```

Output

```text
EV: 350 bn won / EBITDA: 40 bn won
EV/EBITDA: 8.75
EV/EBIT: 11.67
EV/(EBITDA-capex): 14.0
after buyback cap: 240.0 / EV: 350.0 / EV/EBITDA: 8.75
after buyback EPS: 2750.0 / P/E: 10.91
```

## Why it works

1. The top and bottom must belong to **the same people**. EV is the shareholders' and the lenders' piece together.
2. So the bottom must be profit before anything is paid to lenders as interest. Net income comes after interest and belongs to shareholders only, which is why it pairs with market cap to make the P/E.
3. Depreciation is added back to wipe out differences in depreciation methods between companies. The one-off 5 billion land gain sits below operating profit, so it isn't in EBITDA either.

::: assume
Judging a stock cheap or dear on EV/EBITDA assumes that EBITDA stands for the cash the company makes, and that the companies compared have similar capex needs and growth prospects. Loughran and Wellman (2011) reported that this ratio (the enterprise multiple) strongly separates stock returns: a factor built on it earned a return premium of 5.28% a year. There is another explanation. The authors read the higher returns of low-multiple firms as payment for a higher discount rate (risk), but others see them as the result of the market mispricing those firms.
:::

## Where it breaks

- **Equipment-hungry companies**: EBITDA ignores capex. If Gana Electronics' capex were 35 billion, EBITDA − capex would be only 5 billion, and EV ÷ that is 70 times. At the same 8.75, a company that must keep buying equipment leaves far less cash for shareholders.
- **Negative or tiny EBITDA**: the multiple turns negative or runs into the hundreds, and comparing it means nothing.
- **Banks and insurers**: deposits and insurance liabilities are their "raw material", so debt can't be separated from operations. EV itself isn't well defined, and P/B is the usual measure.
- **Leases**: under IFRS 16 (in force since 2019), most leases are booked as right-of-use assets and lease liabilities, so lease payments become depreciation and interest. That makes EBITDA bigger. Put the lease liabilities in the top too, or the pair won't match.
- **Definitions differ by company**: EBITDA is not a line defined by accounting standards. When a company reports "adjusted EBITDA", check what it took out.

## Check yourself

::: check
If Gana Electronics used its 30 billion of cash to repay 30 billion of debt, what would happen to EV?

Market cap 300 + debt 50 − cash 0 = 350 billion won, unchanged. Cash and debt fell by the same amount together.
:::

::: check
Two companies both have EV/EBITDA of 8.75. Why might the one that spends 35 billion a year on equipment be the more expensive?

Take capex out of EBITDA and the cash left is 25 billion against 5 billion, five times less. You pay the same price but keep much less cash.
:::

::: check
What goes wrong if you divide market cap by EBITDA? Explain in your own words.

Market cap is the shareholders' piece, but EBITDA is before interest, so it mixes the shareholders' and lenders' pieces. The pair doesn't match, and the more debt a company has, the cheaper the multiple looks.
:::
