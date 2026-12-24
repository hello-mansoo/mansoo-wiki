---
{
  "title": "Price-to-book ratio (P/B)",
  "summary": "Price ÷ BPS: how many won the market pays for each won of shareholders' equity on the books."
}
---
## Why bother?

The news says "undervalued: trading below its book value". What does "cheaper than the books" mean, and does it really mean cheap?

The price-to-earnings ratio (P/E) measures price against profit. But profit swings from year to year, and with a loss you can't use it at all. Then you can ask a different question: "How many times the shareholders' equity on the company's books is the market price?" That puts loss-making companies and companies with bumpy profits on the same yardstick.

The price-to-book ratio (P/B) is the multiple that answers this question. It's used most in industries like banking and insurance, where most assets are financial and book values sit close to market values.

## Names first

- **Price-to-book ratio (P/B)**: share price ÷ book value per share (BPS). For the whole company, market cap ÷ equity (net assets). Korean sources call it PBR.
- **Book value**: the equity on the balance sheet, assets minus liabilities.
- **Book value per share (BPS)**: equity ÷ number of shares. One share's piece of the books.
- **Book-to-market (B/M)**: the inverse of P/B, the form research papers often use.
- **Impairment loss**: when what an asset can still bring in falls below its book amount, the books are cut and the cut is booked as a loss. Equity shrinks by the same amount.
- **Return on equity (ROE)**: net income ÷ equity. How much one won of shareholders' equity earns in a year.
- **Required return (cost of equity)**: the yearly return shareholders expect for trusting the company with their money. The examples assume 9%.

Think of **buying a second-hand shop together with its books**. The books say "goods and cash in the shop, minus debts, come to 2". If you pay 3 for the shop, you pay 1.5 times the books. The difference is a price for how well the shop will earn on that book amount.

## Where we start

Year-end numbers of the **made-up example company, Gana Electronics**.

| Item | Value |
|---|---|
| Share price | 30,000 won |
| Equity / shares | 200 billion won / 10 million |
| BPS | 200 billion ÷ 10 million = 20,000 won |
| P/B | 30,000 ÷ 20,000 = 1.5 |

## Step by step

The rule is **P/B = price ÷ BPS, with BPS = equity ÷ shares**. So P/B reacts both to events on the price side and to events on the books side. Let's stack five made-up events one after another.

::: sketch
```json
{"caption": "Gana Electronics (made-up): book value per share and the share price side by side on one scale", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Start", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "P/B = 30,000 ÷ 20,000 = 1.500", "tone": "blue", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "equity 200 bn won", "size": 21}, {"id": "sh", "type": "text", "x": 30, "y": 190, "label": "shares 10 m", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 20,000 won", "size": 21}, {"id": "base", "type": "line", "x": 366, "y": 366, "x2": 626, "y2": 366, "tone": "gray"}, {"id": "bbar", "type": "box", "x": 384, "y": 212.7, "w": 108, "h": 153.3, "label": "20,000", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "pbar", "type": "box", "x": 508, "y": 136, "w": 108, "h": 230, "label": "30,000", "fill": "hachure", "size": 20}, {"id": "one", "type": "line", "x": 384, "y": 212.7, "x2": 616, "y2": 212.7, "tone": "gray"}, {"id": "cb", "type": "text", "x": 378, "y": 392, "label": "BPS (book)", "size": 18}, {"id": "cp", "type": "text", "x": 536, "y": 392, "label": "price", "size": 18}], "note": "The blue bar is book value per share (**BPS**): equity of 200 billion won ÷ 10 million shares = 20,000 won. The other bar is the price, 30,000. Price ÷ BPS = ==P/B of 1.5==. The gray line marks the BPS height.", "guess": {"ask": "It earns 25 bn and pays out 10 bn; price unchanged. P/B?", "choices": ["goes up", "stays", "goes down"], "answer": ["goes down"]}}, {"title": "A year of profit kept", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "P/B = 30,000 ÷ 21,500 = 1.395", "tone": "red", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "equity 215 bn won", "tone": "red", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 21,500 won", "tone": "red", "size": 21}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "profit 25 bn − dividend 10 bn → equity +15 bn", "tone": "red", "size": 20}, {"id": "bbar", "type": "box", "x": 384, "y": 201.2, "w": 108, "h": 164.8, "label": "21,500", "tone": "red", "fill": "hachure", "size": 20}, {"id": "one", "type": "line", "x": 384, "y": 201.2, "x2": 616, "y2": 201.2, "tone": "gray"}], "note": "Over a year the company earned 25 billion and paid 10 billion in dividends. The other 15 billion stays in equity, so BPS rises to **21,500**. The price hasn't moved, yet ==P/B falls to 1.395==.", "guess": {"ask": "It buys back 0.5 m shares at 30,000. P/B?", "choices": ["goes up", "goes down"], "answer": ["goes up"]}}, {"title": "Share buyback", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "P/B = 30,000 ÷ 21,052.6 = 1.425", "tone": "red", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "equity 200 bn won", "tone": "red", "size": 21}, {"id": "sh", "type": "text", "x": 30, "y": 190, "label": "shares 9.5 m", "tone": "red", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 21,052.6 won", "tone": "red", "size": 21}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "buy back 0.5 m shares × 30,000 → −15 bn", "tone": "red", "size": 20}, {"id": "bbar", "type": "box", "x": 384, "y": 204.6, "w": 108, "h": 161.4, "label": "21,052.6", "tone": "red", "fill": "hachure", "size": 20}, {"id": "one", "type": "line", "x": 384, "y": 204.6, "x2": 616, "y2": 204.6, "tone": "gray"}], "note": "The company buys back 0.5 million shares at 30,000 and cancels them. Equity falls by 15 billion and shares to 9.5 million, so BPS is **21,052.6**. It paid more than BPS (21,500) per share, so each share's book piece shrinks and ==P/B rises to 1.425==.", "guess": {"ask": "A 30 bn impairment, price unchanged. P/B?", "choices": ["goes up", "goes down"], "answer": ["goes up"]}}, {"title": "Impairment", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "P/B = 30,000 ÷ 17,894.7 = 1.676", "tone": "red", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "equity 170 bn won", "tone": "red", "size": 21}, {"id": "sh", "type": "text", "x": 30, "y": 190, "label": "shares 9.5 m", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 17,894.7 won", "tone": "red", "size": 21}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "impairment 30 bn → equity −30 bn", "tone": "red", "size": 20}, {"id": "bbar", "type": "box", "x": 384, "y": 228.8, "w": 108, "h": 137.2, "label": "17,894.7", "tone": "red", "fill": "hachure", "size": 20}, {"id": "one", "type": "line", "x": 384, "y": 228.8, "x2": 616, "y2": 228.8, "tone": "gray"}], "note": "A factory lost value, so **30 billion won** is cut from the books (an impairment). No cash moved, but BPS falls to 17,894.7 and ==P/B becomes 1.676==. One accounting event makes the stock look \"more expensive\".", "guess": {"ask": "The price falls 40%. P/B is about?", "choices": ["0.6", "1.0", "1.7"], "answer": ["1.0"]}}, {"title": "Market slump", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "P/B = 18,000 ÷ 17,894.7 = 1.006", "tone": "red", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "equity 170 bn won", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 17,894.7 won", "size": 21}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "market slump: price 30,000 → 18,000", "tone": "red", "size": 20}, {"id": "bbar", "type": "box", "x": 384, "y": 228.8, "w": 108, "h": 137.2, "label": "17,894.7", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "pbar", "type": "box", "x": 508, "y": 228, "w": 108, "h": 138, "label": "18,000", "tone": "red", "fill": "hachure", "size": 20}], "note": "A market slump cuts the price 40% to 18,000. The books are unchanged, so ==P/B is 1.006==, almost exactly 1. The top of the price bar nearly touches the gray line (the BPS height).", "guess": {"ask": "At a price of 15,000, is P/B above or below 1?", "choices": ["above", "below"], "answer": ["below"]}}, {"title": "Price 15,000", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "P/B = 15,000 ÷ 17,894.7 = 0.838", "tone": "red", "size": 26}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "price 15,000", "tone": "red", "size": 20}, {"id": "pbar", "type": "box", "x": 508, "y": 251, "w": 108, "h": 115, "label": "15,000", "tone": "red", "fill": "hachure", "size": 20}, {"id": "below", "type": "text", "x": 30, "y": 290, "label": "price is below book per share", "tone": "red", "size": 20}], "note": "The price falls to 15,000. ==P/B is 0.838==, below 1. By the books, selling the assets, paying the debts and handing out the rest would give more than the price. Why would the market still pay this? See \"Why it works\"."}]}
```
:::

The two bars share one scale. The left one is book value per share (BPS), the right one the price, and the gray line marks the BPS height. If the price bar rises above the line, P/B is above 1. Red marks numbers this event changed.

Here is the same process in code. Amounts are in units of 100 million won, the way Korean statements write them.

```python
EOK = 100_000_000
price, equity, shares = 30_000, 2000, 10_000_000      # Gana Electronics (made-up): won, 100m won, shares

def show(step):
    bps = equity * EOK / shares
    print(f"{step:34s} price {price:>6} BPS {bps:>9.1f} P/B {price / bps:.3f}")

show("1 start")
equity += 250 - 100; show("2 a year on (profit 250, div 100)")
equity -= 150; shares -= 500_000; show("3 buy back 0.5 m shares")
equity -= 300; show("4 impairment of 300")
price = int(price * 0.6); show("5 market slump -40%")
price = 15_000; show("6 price 15,000")
```

Output

```text
1 start                            price  30000 BPS   20000.0 P/B 1.500
2 a year on (profit 250, div 100)  price  30000 BPS   21500.0 P/B 1.395
3 buy back 0.5 m shares            price  30000 BPS   21052.6 P/B 1.425
4 impairment of 300                price  30000 BPS   17894.7 P/B 1.676
5 market slump -40%                price  18000 BPS   17894.7 P/B 1.006
6 price 15,000                     price  15000 BPS   17894.7 P/B 0.838
```

## Why it works

Whether P/B is above or below 1 is the market's judgment of "how much will one won on the books earn from now on".

1. Say shareholders expect 9% a year (the required return) on each won of equity.
2. If the company earns exactly 9% on that won (ROE 9%), the won is worth exactly one won. P/B is 1.
3. If it earns 12.5%, it earns 3.5 percentage points more than required, so the market is willing to pay more than one won. P/B is above 1. Gana Electronics' starting P/B of 1.5 is this case.
4. If it earns only 6%, that won is worth less than a won. P/B is below 1.
5. So the 0.838 in the last frame reads as "the market thinks this company's future ROE will be below the required return, or doesn't trust the 170 billion won on the books". The page on P/E, P/B and ROE derives this relationship as a formula.

::: why
P/B is "what one won on the books sells for in the market". If that won earns more than the required return, it sells for more than a won; if less, for less.
:::

## What this assumes

::: assume
Talking about value with P/B assumes two things. First, book amounts roughly reflect what the assets are really worth. Second, companies account in similar ways. The more a company's value sits in intangibles that the books barely record, such as brands or research, the weaker the first assumption. Gana Electronics and its events are invented for the explanation.
:::

**Does real data agree?**

- **P/B carries future ROE.** Penman (1996) reported that differences in ROE show up in differences in P/B, but (outside the extremes) not in differences in P/E. The CFA Institute's summary likewise concludes that P/B, not swayed by current earnings, measures future ROE better than P/E does. That matches "Why it works" above.
- **Low P/B and later returns**: Fama and French (1992) reported that among US stocks in 1963–1990, stocks with a high book-to-market ratio, that is a low P/B, had higher average returns, and that size and B/M together explained differences in average returns well.
- **Korean data**: in a Financial Services Commission report (2024-02-26, citing Bloomberg), Korea's market P/B was 1.05 at the end of 2023 and averaged 1.04 over 2014–2023 (developed markets: 2.50). At the end of 2023, 65.8% of KOSPI-listed companies (526) traded below a P/B of 1. The same report named low capital efficiency (a 10-year average ROE of 7.98%) as one of the main causes of the discount.

**Other explanations exist.**

- **A reward for risk, or a pricing mistake?** Fama and French read the higher returns of low-P/B stocks as a reward for risk. Lakonishok, Shleifer and Vishny (1994) argued instead that they come from a pricing error, investors stretching past growth too far into the future, and that the evidence that value stocks are riskier is weak.
- **Korea's low P/B**: besides low ROE, governance and low dividends are also raised as explanations. One number can't tell you how much each matters.

## Where it breaks

- **Negative equity**: when debts exceed assets, BPS is negative and P/B loses its meaning.
- **Intangible-heavy companies**: a company whose research and brand barely appear on the books normally shows a high P/B. Judging it by a bank's yardstick goes wrong.
- **Heavy buybacks**: as in the third frame, buying back above BPS lowers BPS and raises P/B. Kept up for years, it can shrink equity so much that P/B becomes extreme.
- **Accounting events**: impairments and revaluations change BPS without any cash moving (the fourth frame).
- **Low P/B always means cheap?** If the market expects low future ROE, a low P/B can be a fair price. This is often called a value trap.

## Compared with

:::: compare
::: col
**P/E**

Price ÷ a year's profit. It can't be computed with a loss, and it carries a lot of growth expectation.
:::
::: col
**P/B**

Price ÷ accumulated equity. It works even with a loss, and it carries a lot about earning power on equity (ROE).
:::
::::

When the two ratios of one company tell different stories (say, a high P/E but a low P/B), the ROE that links them is low. The exact relationship is P/B = P/E × ROE.

## Check yourself

::: check
The price never moved, yet P/B fell from 1.5 to 1.395. What happened?

The profit not paid out (25 − 10 = 15 billion won) was added to equity, so BPS rose from 20,000 to 21,500. A bigger bottom made P/B fall.
:::

::: check
Someone sees a P/B of 0.8 and says "cheaper than the books, so it's a sure win". In your own words, what did they miss?

The market may expect future ROE below the required return, or may not trust the asset values on the books (inventory, receivables, equipment). If so, a low P/B can be a fair price.
:::

::: check
Recompute without looking. Equity 200 billion won, 10 million shares, price 24,000 won. What is P/B?

BPS is 200 billion ÷ 10 million = 20,000 won. P/B is 24,000 ÷ 20,000 = 1.2.
:::
