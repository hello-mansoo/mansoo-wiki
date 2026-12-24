---
{
  "title": "Dividends and total return",
  "summary": "The return a shareholder actually got: price change plus dividends, plus what reinvesting them earned."
}
---
## Why bother?

A stock chart rose 5% over a year. Did the people holding it make 5%?

If they got dividends, they made more. When a company pays a dividend, that much of its assets leaves the company, so on the day the right to the dividend ends (the ex-dividend day) the price usually drops. That means **on price alone, the more a company pays in dividends, the worse its performance looks**. What shareholders really got is the price change + the dividends + what reinvesting those dividends earned. Skip that and you can't fairly compare dividend stocks with growth stocks, or a fund with a price index.

## Names first

- **Price return**: the return from the price change alone.
- **Total return**: the price change plus dividends and their reinvestment.
- **Ex-dividend**: from this day on, buyers don't get the coming dividend. In theory the price drops by that much.
- **Dividend reinvestment**: using the dividend to buy more of the same stock.
- **Total return index**: an index computed as if the dividends of its stocks were reinvested. S&P Dow Jones Indices' methodology separates price indices, total return indices, and net total return indices, which subtract withholding tax (tax taken out of dividends at the source).

Think of an apple tree. The tree's price rose a little, and you picked apples every year. Look only at the tree's price and you've left the apples out. Sell the apples and buy more saplings, and next year there are more apples.

## Step by step

These numbers are made up for the example (not a real stock). You buy 100 shares at 30,000 won. The dividend is 1,000 won a share, and we **assume** the price drops by exactly the dividend to 29,000 won on the ex-dividend day. A year later the price is 31,500 won.

::: sketch
```json
{"caption": "100 shares bought at 30,000 won (made-up): ex-dividend, reinvesting, and the account a year later", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "start", "add": [{"id": "base", "type": "line", "x": 48, "y": 370, "x2": 200, "y2": 370}, {"id": "acl", "type": "text", "x": 89.3, "y": 394, "label": "account", "size": 18}, {"id": "stk", "type": "box", "x": 64, "y": 142.7, "w": 120, "h": 227.3, "tone": "blue", "fill": "hachure"}, {"id": "h0", "type": "text", "x": 260, "y": 70, "label": "shares", "size": 18}, {"id": "v0", "type": "text", "x": 420, "y": 70, "label": "100", "size": 21}, {"id": "h1", "type": "text", "x": 260, "y": 114, "label": "price", "size": 18}, {"id": "v1", "type": "text", "x": 420, "y": 114, "label": "30,000 won", "size": 21}, {"id": "h2", "type": "text", "x": 260, "y": 158, "label": "cash", "size": 18}, {"id": "v2", "type": "text", "x": 420, "y": 158, "label": "0 won", "size": 21}, {"id": "h3", "type": "text", "x": 260, "y": 202, "label": "account value", "size": 18}, {"id": "v3", "type": "text", "x": 420, "y": 202, "label": "3,000,000 won", "size": 21}], "note": "You bought 100 shares at 30,000 won. The account is worth **3,000,000 won**, all of it in shares.", "guess": {"ask": "Account value after the ex-dividend day?", "choices": ["2,900,000", "3,000,000", "3,100,000"], "answer": ["3,000,000"]}}, {"title": "ex-dividend", "add": [{"id": "stk", "type": "box", "x": 64, "y": 150.3, "w": 120, "h": 219.7, "tone": "blue", "fill": "hachure"}, {"id": "cash", "type": "box", "x": 64, "y": 142.7, "w": 120, "h": 7.6, "tone": "yellow", "fill": "solid"}, {"id": "capl", "type": "text", "x": 104.2, "y": 126.7, "label": "cash", "size": 18}, {"id": "v1", "type": "text", "x": 420, "y": 114, "label": "29,000 won", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 420, "y": 158, "label": "100,000 won", "tone": "red", "size": 21}], "note": "Ex-dividend day. The price drops by the dividend to **29,000 won**, but 1,000 won a share comes in: ==100,000 won of cash==. The account is still worth 3,000,000 won.", "guess": {"ask": "100,000 won buys how many 29,000 shares?", "choices": ["3.333", "3.448", "4"], "answer": ["3.448"]}}, {"title": "reinvest", "add": [{"id": "cash", "type": "box", "x": 64, "y": 142.7, "w": 120, "h": 7.6, "tone": "red", "fill": "solid"}, {"id": "capl", "type": "text", "x": 76.8, "y": 126.7, "label": "new shares", "tone": "red", "size": 18}, {"id": "v0", "type": "text", "x": 420, "y": 70, "label": "103.448", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 420, "y": 114, "label": "29,000 won", "size": 21}, {"id": "v2", "type": "text", "x": 420, "y": 158, "label": "0 won", "tone": "red", "size": 21}], "note": "Spend the 100,000 won on shares at 29,000 and you get **3.448 more**. You now hold ==103.448 shares== and no cash.", "guess": {"ask": "At 31,500 a year later, reinvested total return?", "choices": ["+5.00%", "+8.33%", "+8.62%"], "answer": ["+8.62%"]}}, {"title": "a year later", "remove": ["cash", "capl"], "add": [{"id": "stk", "type": "box", "x": 64, "y": 123.1, "w": 120, "h": 246.9, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 420, "y": 70, "label": "103.448", "size": 21}, {"id": "v1", "type": "text", "x": 420, "y": 114, "label": "31,500 won", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 420, "y": 158, "label": "0 won", "size": 21}, {"id": "v3", "type": "text", "x": 420, "y": 202, "label": "3,258,621 won", "tone": "red", "size": 21}, {"id": "r0", "type": "text", "x": 260, "y": 268, "label": "price return +5.00%", "size": 20}, {"id": "r1", "type": "text", "x": 260, "y": 306, "label": "with dividend, not reinvested +8.33%", "size": 20}, {"id": "r2", "type": "text", "x": 260, "y": 344, "label": "total return, reinvested +8.62%", "tone": "red", "size": 20}], "note": "A year later the price is **31,500 won**. On price alone that's +5.00%; holding the dividend as cash gives +8.33%; reinvesting it gives ==+8.62%==.", "guess": {"ask": "After 10 years, total vs price-only?", "choices": ["about the same", "a bit bigger", "much bigger"], "answer": ["much bigger"]}}, {"title": "over 10 years", "remove": ["acl", "stk", "h0", "v0", "h1", "v1", "h2", "v2", "h3", "v3", "r0", "r1", "r2"], "add": [{"id": "base", "type": "line", "x": 40, "y": 370, "x2": 360, "y2": 370, "tone": "mute"}, {"id": "tenh", "type": "text", "x": 40, "y": 44, "label": "10 years (assume price +5%, 3% dividend reinvested)", "size": 19}, {"id": "tb0", "type": "box", "x": 70, "y": 184, "w": 110, "h": 186, "tone": "blue", "fill": "hachure"}, {"id": "tv0", "type": "text", "x": 80.8, "y": 166, "label": "+62.89%", "tone": "blue", "size": 21}, {"id": "tl0", "type": "text", "x": 77.8, "y": 394, "label": "price only", "size": 18}, {"id": "tb1", "type": "box", "x": 220, "y": 120, "w": 110, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "tv1", "type": "text", "x": 224.3, "y": 102, "label": "+118.91%", "tone": "red", "size": 21}, {"id": "tl1", "type": "text", "x": 250.2, "y": 394, "label": "total", "size": 18}, {"id": "one", "type": "line", "x": 50, "y": 255.8, "x2": 350, "y2": 255.8, "tone": "mute"}, {"id": "onel", "type": "text", "x": 372, "y": 255.8, "label": "start = 1", "tone": "mute", "size": 18}], "note": "Assume the price rises 5% a year and a 3% dividend is reinvested every year. After 10 years price alone is **+62.89%**, total return ==+118.91%==. Dividends earn dividends, so the gap widens."}]}
```
:::

The bar on the left is the whole account. Blue is shares, yellow is cash in hand, and red marks what changed in this step.

```python
shares = 100.0          # shares bought at the start
buy = 30_000            # purchase price (won)
dps = 1_000             # dividend per share (won, before tax)
ex_price = 29_000       # price after the ex-dividend day (assumed: down by the dividend)
end = 31_500            # price a year later

start_value = shares * buy
cash = shares * dps                       # dividends received
price_ret = end / buy - 1
no_reinvest = (shares * end + cash) / start_value - 1
shares_after = shares + cash / ex_price   # buy back in at the ex-dividend price (fractions allowed)
reinvest = shares_after * end / start_value - 1
print(f"price return                {price_ret:+.2%}")
print(f"with dividend, no reinvest  {no_reinvest:+.2%}")
print(f"shares after reinvesting    {shares_after:.3f}")
print(f"total return (reinvested)   {reinvest:+.2%}")
```

Output

```text
price return                +5.00%
with dividend, no reinvest  +8.33%
shares after reinvesting    103.448
total return (reinvested)   +8.62%
```

Reinvesting comes out 0.29 percentage points ahead, because the 3.448 shares bought with the dividend also rose from 29,000 to 31,500 won. Small in one year, but it adds up when it repeats. Assume the price rises 5% a year and a 3% dividend is reinvested every year, and run it for 10 years.

```python
price_only, total = 1.0, 1.0
for year in range(10):
    price_only *= 1.05            # price alone, +5%
    total *= 1.05 * 1.03          # price +5% with a 3% dividend reinvested
print(f"10-year price return {price_only - 1:+.2%}")
print(f"10-year total return {total - 1:+.2%}")
```

Output

```text
10-year price return +62.89%
10-year total return +118.91%
```

## Why it works

1. When the price drops by 1,000 won on the ex-dividend day, 100,000 won arrives as cash, so the account is worth the same.
2. Use that cash to buy more shares, and the extra shares ride the next price move too.
3. So dividends compound into more dividends and more gains, and the longer the period, the wider the gap to the price return.

::: assume
**Assumptions**: the price drops by exactly the dividend on the ex-dividend day, taxes and fees are zero, and you can buy fractions like 3.448 shares. The 10-year run is a toy path where the price rises 5% and the dividend is 3% every single year.

**Do real data agree?** A paper by Elton, Gruber and Blake sums up that almost all research on ex-dividend days has found prices fall by less than the dividend. That only nudges the price you reinvest at; the conclusion that "price alone leaves the dividends out" stands.

**Another explanation**: the same paper describes two competing reasons for the smaller drop: the tax on dividends, or the details of how trading happens (market microstructure).
:::

## Where it breaks

- **Tax**: dividends are taxed, which leaves less to reinvest. Tax rates change, so check the dates on the stock tax page. That's why net total return indices, without withholding tax, exist.
- **Fractional shares**: the calculation above allows 3.448 shares. Often you can only buy whole shares, so some cash is left over.
- **Compare like with like**: a fund that reinvests dividends looks good next to a price index. Compare a total return with a total return index.
- **The price on the ex-dividend day**: that day the price also moves for countless other reasons. "It drops by the dividend" is only an average expectation.

## Check yourself

::: check
A high-dividend company's chart has gone sideways for years. Why is "its shareholders made nothing" a hasty conclusion?

Every ex-dividend day the price drops by about the dividend, so the dividends don't show on a price chart. The total return, counting dividends and reinvestment, can be positive.
:::

::: check
Without looking, recompute the example's total return with reinvestment. In what order does the state change?

On the ex-dividend day 100,000 won of cash appears → it buys 3.448 shares at 29,000, for 103.448 shares → a year later, times 31,500, that's about 3,258,621 won, and divided by the starting 3,000,000 won it's about +8.62%.
:::

::: check
Explain in your own words why the gap between price return and total return widens over time.

The extra shares bought with reinvested dividends earn the next dividends and the next price gains as well. That effect multiplies year after year; in the 10-year example it's +62.89% versus +118.91%.
:::
