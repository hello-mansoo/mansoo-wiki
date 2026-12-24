---
{
  "title": "Current account (balance of payments)",
  "summary": "Everything a country sold, bought, earned and sent abroad in a year, added up. It always equals national saving minus investment."
}
---
## Why bother?

Headlines like "current account surplus streak continues" or "current account swings to deficit" sound like a national report card. So is a surplus always good and a deficit always bad?

The current account adds up, over a year, what a country sold to and bought from the rest of the world, and what it earned there and sent there. The same number also tells you **whether the country spent less than it earned**, that is, whether saving exceeded investment. You need both faces to follow stories about exchange rates, foreign reserves and currency crises.

## Names first

The Bank of Korea compiles the balance of payments following the International Monetary Fund's (IMF) manual, sixth edition (BPM6). The current account has four parts.

- **Goods**: exports minus imports of things. Chips, cars and crude oil go here.
- **Services**: exports minus imports of services such as transport, travel, royalties and construction.
- **Primary income**: investment income (dividends, interest) and wages paid across the border.
- **Secondary income**: money that moves with nothing in return, such as aid and remittances to family abroad.
- **Current account**: the sum of the four.
- **Gross domestic product (GDP)**: the value of everything newly produced inside the country in a year.
- **Financial account**: changes in foreign financial assets and liabilities: shares, bonds, loans, deposits. Foreign currency earned by a surplus ends up here as some foreign asset that grew.
- **National saving**: the income a country's residents can spend, minus private consumption and government consumption.

Think of a household budget: the current account is **money in minus money out over a year**. Whatever is left has to be parked somewhere, and the record of where is the financial account.

## Step by step

Say a country had just five transactions with the rest of the world in a year. At the start every balance is 0. One rule: **add money that comes in, subtract money that goes out, and write each transaction under the right part.**

::: sketch
```json
{"caption": "Write the five transactions one by one and the current account comes to +31", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "start", "add": [{"id": "zero", "type": "line", "x": 250, "y": 66, "x2": 250, "y2": 352, "tone": "mute"}, {"id": "t0", "type": "text", "x": 244, "y": 54, "label": "0", "tone": "mute", "size": 18}, {"id": "t100", "type": "text", "x": 572, "y": 54, "label": "100", "tone": "mute", "size": 18}, {"id": "sep", "type": "line", "x": 20, "y": 304, "x2": 620, "y2": 304, "tone": "mute"}, {"id": "head", "type": "text", "x": 20, "y": 24, "label": "current account so far: 0", "size": 22}], "note": "A year with five transactions with the rest of the world. Nothing is written yet, so the current account is ==0==. A bar reaching right is money in; a bar reaching left is money out.", "guess": {"ask": "Export 100 worth of chips. Current account?", "choices": ["+100", "−100", "0"], "answer": ["+100"]}}, {"title": "chip exports", "add": [{"id": "head", "type": "text", "x": 20, "y": 24, "label": "current account so far: +100", "tone": "red", "size": 22}, {"id": "lab0", "type": "text", "x": 20, "y": 92, "label": "chip exports (goods)", "size": 18}, {"id": "bar0", "type": "box", "x": 250, "y": 77, "w": 340, "h": 30, "label": "+100", "tone": "red", "fill": "hachure", "size": 20}], "note": "The country sold 100 worth of chips. Money came in from abroad, so **goods +100**, and the current account is ==+100==.", "guess": {"ask": "Import 70 worth of oil. Current account?", "choices": ["+170", "+100", "+30"], "answer": ["+30"]}}, {"title": "oil imports", "add": [{"id": "head", "type": "text", "x": 20, "y": 24, "label": "current account so far: +30", "tone": "red", "size": 22}, {"id": "bar0", "type": "box", "x": 250, "y": 77, "w": 340, "h": 30, "label": "+100", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "con0", "type": "line", "x": 590, "y": 107, "x2": 590, "y2": 122, "tone": "mute"}, {"id": "lab1", "type": "text", "x": 20, "y": 137, "label": "oil imports (goods)", "size": 18}, {"id": "bar1", "type": "box", "x": 352, "y": 122, "w": 238, "h": 30, "label": "−70", "tone": "red", "fill": "hachure", "size": 20}], "note": "It bought 70 worth of crude oil. Money went out, so subtract it. Goods is 100 − 70 = **+30**, and the running total is ==+30==."}, {"title": "freight", "add": [{"id": "head", "type": "text", "x": 20, "y": 24, "label": "current account so far: +25", "tone": "red", "size": 22}, {"id": "bar1", "type": "box", "x": 352, "y": 122, "w": 238, "h": 30, "label": "−70", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "con1", "type": "line", "x": 352, "y": 152, "x2": 352, "y2": 167, "tone": "mute"}, {"id": "lab2", "type": "text", "x": 20, "y": 182, "label": "freight (services)", "size": 18}, {"id": "bar2", "type": "box", "x": 335, "y": 167, "w": 17, "h": 30, "tone": "red", "fill": "hachure", "size": 20}, {"id": "val2", "type": "text", "x": 360, "y": 182, "label": "−5 → +25", "tone": "red", "size": 18}], "note": "It paid 5 in freight to foreign ships. That is buying a service, so **services −5**, running total ==+25==. Goods plus services so far is the net exports counted in GDP.", "guess": {"ask": "Receive 8 in dividends. Running total?", "choices": ["+17", "+25", "+33"], "answer": ["+33"]}}, {"title": "dividends", "add": [{"id": "head", "type": "text", "x": 20, "y": 24, "label": "current account so far: +33", "tone": "red", "size": 22}, {"id": "bar2", "type": "box", "x": 335, "y": 167, "w": 17, "h": 30, "tone": "blue", "fill": "hachure", "size": 20}, {"id": "val2", "type": "text", "x": 360, "y": 182, "label": "−5 → +25", "tone": "blue", "size": 18}, {"id": "con2", "type": "line", "x": 335, "y": 197, "x2": 335, "y2": 212, "tone": "mute"}, {"id": "lab3", "type": "text", "x": 20, "y": 227, "label": "dividends (primary)", "size": 18}, {"id": "bar3", "type": "box", "x": 335, "y": 212, "w": 27.2, "h": 30, "tone": "red", "fill": "hachure", "size": 20}, {"id": "val3", "type": "text", "x": 370.2, "y": 227, "label": "+8 → +33", "tone": "red", "size": 18}], "note": "A subsidiary abroad sent home 8 in dividends. That is income from investing, so **primary income +8**, running total ==+33==.", "guess": {"ask": "Send 2 to family abroad. Current account?", "choices": ["+31", "+33", "+35"], "answer": ["+31"]}}, {"title": "remittance", "add": [{"id": "head", "type": "text", "x": 20, "y": 24, "label": "current account so far: +31", "tone": "red", "size": 22}, {"id": "bar3", "type": "box", "x": 335, "y": 212, "w": 27.2, "h": 30, "tone": "blue", "fill": "hachure", "size": 20}, {"id": "val3", "type": "text", "x": 370.2, "y": 227, "label": "+8 → +33", "tone": "blue", "size": 18}, {"id": "con3", "type": "line", "x": 362.2, "y": 242, "x2": 362.2, "y2": 257, "tone": "mute"}, {"id": "lab4", "type": "text", "x": 20, "y": 272, "label": "remittance (secondary)", "size": 18}, {"id": "bar4", "type": "box", "x": 355.4, "y": 257, "w": 6.8, "h": 30, "tone": "red", "fill": "hachure", "size": 20}, {"id": "val4", "type": "text", "x": 370.2, "y": 272, "label": "−2 → +31", "tone": "red", "size": 18}], "note": "Someone sent 2 to family abroad. Money left with nothing in return, so **secondary income −2**. All five are written: the running total is ==+31==."}, {"title": "total", "add": [{"id": "head", "type": "text", "x": 20, "y": 24, "label": "current account so far: +31", "size": 22}, {"id": "bar4", "type": "box", "x": 355.4, "y": 257, "w": 6.8, "h": 30, "tone": "blue", "fill": "hachure", "size": 20}, {"id": "val4", "type": "text", "x": 370.2, "y": 272, "label": "−2 → +31", "tone": "blue", "size": 18}, {"id": "labT", "type": "text", "x": 20, "y": 330, "label": "current account", "size": 20}, {"id": "barT", "type": "box", "x": 250, "y": 312, "w": 105.4, "h": 36, "label": "+31", "tone": "red", "fill": "hachure", "size": 20}, {"id": "si", "type": "text", "x": 20, "y": 384, "label": "saving 256 − investment 225 = 31", "tone": "red", "size": 20}], "note": "The four parts add up to a current account of ==+31==. That year national saving was 256 and domestic investment 225. **Saving − investment = 31**: foreign assets grew by the 31 left over."}]}
```
:::

Each bar is one transaction. A bar reaching right is money in, a bar reaching left is money out, and the red bar is the one just written. Where a bar ends is the current account so far.

Here is the same sum in code, then the same answer again from saving and investment.

```python
flows = [("chip exports", "goods", +100), ("oil imports", "goods", -70),
         ("freight on foreign ships", "services", -5), ("dividends from a subsidiary", "primary income", +8),
         ("money sent to family", "secondary income", -2)]
totals, running = {}, 0
for name, account, amount in flows:
    totals[account] = totals.get(account, 0) + amount
    running += amount
    print(f"{name} {amount:+} → {account} {totals[account]:+}, so far {running:+}")
ca = sum(totals.values())

C, I, G = 600, 225, 150                          # private consumption, domestic investment, government consumption
NX = totals["goods"] + totals["services"]        # net exports
GDP = C + I + G + NX
income = GDP + totals["primary income"] + totals["secondary income"]   # income residents can spend
S = income - C - G                               # national saving
print(f"GDP {GDP}, spendable income {income}, saving {S}, investment {I}")
print(f"saving - investment = {S - I}, current account = {ca}")
```

Output

```text
chip exports +100 → goods +100, so far +100
oil imports -70 → goods +30, so far +30
freight on foreign ships -5 → services -5, so far +25
dividends from a subsidiary +8 → primary income +8, so far +33
money sent to family -2 → secondary income -2, so far +31
GDP 1000, spendable income 1006, saving 256, investment 225
saving - investment = 31, current account = 31
```

Goods +30 plus services −5 gives 25: that is the net exports counted in GDP. Add dividends +8 and the remittance −2 and the current account is **+31**.

Now look at it through saving and investment. Spendable income is GDP of 1,000 plus dividends of 8 minus the remittance of 2, which is 1,006. Take away private consumption of 600 and government consumption of 150 and national saving is 256, while domestic investment is 225. **Saving − investment = 31**, exactly the current account.

## Why it works

1. What a country produces (GDP) goes to consumption, investment, government spending, and abroad (net exports).
2. Add income earned abroad, subtract consumption and government consumption, and what is left is saving.
3. Rearrange and you get "saving − investment = net exports + income from abroad = current account". If what is left after spending is not all used for investment at home, the rest can only be lent abroad, that is, used to buy foreign assets.
4. So a surplus means "exports went well", and it also means "the country earned more than it spent and invested at home".

## What this assumes

::: assume
"Saving − investment = current account" is an accounting identity, so it always holds. But it says nothing about cause. Whether a surplus came from more saving or from less investment has to be worked out separately. Real statistics are built from countless transaction records, so the financial account, which in theory moves by exactly the current account, does not match it, and the gap is written in a separate line called "errors and omissions". The same surplus can be read as export strength or as weak domestic spending and investment that cut imports (a "recession surplus"). You can only tell them apart by looking at how exports and imports each moved.
:::

There is also the **twin deficits hypothesis**. National saving is private saving plus government saving, so a bigger budget deficit should worsen the current account. But if households save more to match the deficit (Ricardian equivalence), or investment moves too, the link weakens. In real data it holds in some countries and periods and not in others.

## Where it breaks

- **A surplus isn't always good.** Some surpluses come from too little investment for the future, and some deficits come from a fast-growing country borrowing abroad to invest.
- **Lasting deficits pile up debt.** If that debt is short-term and in foreign currency, a sudden outflow of foreign money becomes dangerous. The 1997 Asian financial crisis is the example.
- **It doesn't map straight onto the exchange rate.** If firms keep the dollars from a surplus abroad instead of converting them, or local investors buy lots of foreign shares, the won may not strengthen even with a big surplus.

## Check yourself

::: check
In the example, why are the current account (31) and "saving − investment" (31) the same? Explain it in your own words.

Residents saved 256 after spending, but only 225 went into investment at home. The remaining 31 was in effect lent abroad (foreign assets grew), and that is exactly how much more money came in from the rest of the world than went out: the current account.
:::

::: check
Sort these without looking: a foreign tourist's hotel bill in Korea, dividends a Korean investor receives on US shares, and foreign aid given for free. Which part does each go in?

The tourist's spending is services (travel), the US dividends are primary income, and the aid is secondary income.
:::

::: check
A surplus grew, but it turns out imports fell sharply. How could you read that?

Spending and investment at home may have weakened, so the country bought fewer raw materials and consumer goods. Unlike a surplus from strong exports, it can be a sign of a slowdown, which is why it is called a recession surplus.
:::
