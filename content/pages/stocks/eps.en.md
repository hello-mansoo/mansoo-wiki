---
{
  "title": "Earnings per share (EPS)",
  "summary": "A year's net income divided into one share's piece, so price and profit are measured per share."
}
---
## Why bother?

"Gana Electronics earned 25 billion won this year." So how much of that belongs to you, if you hold one share?

That sentence can't tell you. With 1 million shares, one share's piece is large; with 100 million shares, it's small. But a stock price is **the price of one share**. To set profit beside price, you must turn profit into one share's piece too.

Earnings per share (EPS) does that by dividing the company's whole net income by the number of shares. The price-to-earnings ratio (P/E), return on equity (ROE) and PEG (P/E divided by profit growth) all start from this number. Knowing how EPS is built and when it wobbles makes all of them easier.

## Names first

- **Net income**: what is left of a year's revenue after every cost and the corporate income tax.
- **Profit attributable to owners of the parent**: the part of group net income that belongs to this company's shareholders, after taking out the share of other shareholders in its subsidiaries (non-controlling interests). The international standard IAS 33 computes EPS from this profit.
- **Weighted average number of ordinary shares outstanding**: if the share count changes during the year, each count is weighted by how long it lasted, then averaged.
- **Basic EPS**: profit attributable to shareholders ÷ weighted average shares.
- **Diluted EPS**: divide again, this time counting things that could become shares later (stock options, convertible bonds) as if they already had. It is equal to or smaller than basic EPS.
- **Adjusted EPS**: EPS computed without one-time gains or losses. It is not defined by accounting standards; analysts make it.
- **Stock split**: cutting each share into several. The company and its profit don't change; only the share count grows.

Think of **pizza slices**. Net income is the whole pizza, the share count is the number of slices, and EPS is the size of one slice. Cut thinner slices (a split) and each slice shrinks, but the pizza is the same.

## Where we start

**Gana Electronics is a made-up example.** It has 10 million shares all year and no subsidiaries, so all of its net income belongs to its shareholders. Walking down its income statement from revenue to net income (in billions of won):

| Income statement line | Amount | Left over |
|---|---|---|
| Revenue | 250 | 250 |
| Cost of sales | −175 | 75 (gross profit) |
| Selling and admin costs | −45 | 30 (operating profit) |
| Interest paid / received | −4 / +1 | 27 |
| Gain on selling land (one-off) | +5 | 32 (profit before tax) |
| Income tax | −7 | 25 (net income) |

After interest and taxes, **25 billion won** is left for shareholders. Of that, the 5-billion land-sale gain happens only in the year the land is sold. Assume 1 billion of tax came with it, so it is 4 billion after tax. Say last year's net income was 20 billion won (also made up).

## Step by step

One rule: **profit belonging to shareholders ÷ the shares outstanding over that period.** Cut the profit bar into as many pieces as there are shares and look at one piece.

::: sketch
```json
{"caption": "Gana Electronics (made-up): net income divided by shares, then each share split into five", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Start", "add": [{"id": "hdr", "type": "text", "x": 40, "y": 40, "label": "Gana Electronics (made-up): one year's net income", "size": 20}, {"id": "bar", "type": "box", "x": 40, "y": 112, "w": 560, "h": 72, "tone": "blue", "fill": "hachure"}, {"id": "barlab", "type": "text", "x": 52, "y": 86, "label": "net income 25 billion won", "tone": "blue", "size": 21}, {"id": "c1", "type": "line", "x": 96, "y": 115, "x2": 96, "y2": 181, "tone": "gray"}, {"id": "c2", "type": "line", "x": 152, "y": 115, "x2": 152, "y2": 181, "tone": "gray"}, {"id": "c3", "type": "line", "x": 208, "y": 115, "x2": 208, "y2": 181, "tone": "gray"}, {"id": "c4", "type": "line", "x": 264, "y": 115, "x2": 264, "y2": 181, "tone": "gray"}, {"id": "c5", "type": "line", "x": 320, "y": 115, "x2": 320, "y2": 181, "tone": "gray"}, {"id": "c6", "type": "line", "x": 376, "y": 115, "x2": 376, "y2": 181, "tone": "gray"}, {"id": "c7", "type": "line", "x": 432, "y": 115, "x2": 432, "y2": 181, "tone": "gray"}, {"id": "c8", "type": "line", "x": 488, "y": 115, "x2": 488, "y2": 181, "tone": "gray"}, {"id": "c9", "type": "line", "x": 544, "y": 115, "x2": 544, "y2": 181, "tone": "gray"}, {"id": "sh", "type": "text", "x": 40, "y": 214, "label": "10 million shares · one cell = 1 million (10 cells)", "size": 20}, {"id": "eq", "type": "text", "x": 40, "y": 268, "label": "one share's piece = ?", "size": 24}], "note": "The blue bar is everything Gana Electronics earned in a year: **25 billion won** of net income. There are 10 million shares, so the bar is cut into 10 cells of 1 million shares each. How much belongs to someone holding one share?", "guess": {"ask": "Net income 25 bn won, 10 m shares. What is one share's piece (EPS)?", "choices": ["250 won", "2,500 won", "25,000 won"], "answer": ["2,500 won"]}}, {"title": "One share's piece = EPS", "add": [{"id": "one", "type": "box", "x": 40, "y": 112, "w": 56, "h": 72, "tone": "red", "fill": "solid"}, {"id": "eq", "type": "text", "x": 40, "y": 268, "label": "EPS = 25 bn ÷ 10 m shares = 2,500 won", "tone": "red", "size": 24}, {"id": "cell", "type": "text", "x": 40, "y": 316, "label": "one cell (1 m shares) = 2.5 bn won", "size": 20}], "note": "25 billion won ÷ 10 million shares = ==2,500 won per share==. That is earnings per share (EPS). One red cell (1 million shares) holds 2.5 billion won; divide that by a million and you get the same 2,500.", "guess": {"ask": "Remove a one-off gain of 4 bn won after tax. EPS?", "choices": ["2,100 won", "2,500 won", "2,900 won"], "answer": ["2,100 won"]}}, {"title": "Remove the one-off", "remove": ["one"], "add": [{"id": "oneoff", "type": "box", "x": 510.4, "y": 112, "w": 89.6, "h": 72, "tone": "gray", "fill": "solid"}, {"id": "offlab", "type": "text", "x": 430.4, "y": 86, "label": "one-off 4 bn", "tone": "gray", "size": 19}, {"id": "eq", "type": "text", "x": 40, "y": 268, "label": "adjusted EPS = 21 bn ÷ 10 m = 2,100 won", "tone": "red", "size": 24}, {"id": "cell", "type": "text", "x": 40, "y": 316, "label": "the land sale (4 bn after tax) won't repeat", "size": 20}], "note": "The 25 billion includes 4 billion won (after tax) from selling land, in gray. It won't come back next year, so without it the ==adjusted EPS is 2,100 won==. Accounting standards don't define this number; analysts make it.", "guess": {"ask": "Split each share into 5 (profit still 25 bn). EPS?", "choices": ["2,500 won", "500 won", "12,500 won"], "answer": ["500 won"]}}, {"title": "Split 1 share into 5", "remove": ["oneoff", "offlab"], "add": [{"id": "c1", "type": "line", "x": 51.2, "y": 115, "x2": 51.2, "y2": 181, "tone": "gray"}, {"id": "c2", "type": "line", "x": 62.4, "y": 115, "x2": 62.4, "y2": 181, "tone": "gray"}, {"id": "c3", "type": "line", "x": 73.6, "y": 115, "x2": 73.6, "y2": 181, "tone": "gray"}, {"id": "c4", "type": "line", "x": 84.8, "y": 115, "x2": 84.8, "y2": 181, "tone": "gray"}, {"id": "c5", "type": "line", "x": 96, "y": 115, "x2": 96, "y2": 181, "tone": "gray"}, {"id": "c6", "type": "line", "x": 107.2, "y": 115, "x2": 107.2, "y2": 181, "tone": "gray"}, {"id": "c7", "type": "line", "x": 118.4, "y": 115, "x2": 118.4, "y2": 181, "tone": "gray"}, {"id": "c8", "type": "line", "x": 129.6, "y": 115, "x2": 129.6, "y2": 181, "tone": "gray"}, {"id": "c9", "type": "line", "x": 140.8, "y": 115, "x2": 140.8, "y2": 181, "tone": "gray"}, {"id": "c10", "type": "line", "x": 152, "y": 115, "x2": 152, "y2": 181, "tone": "gray"}, {"id": "c11", "type": "line", "x": 163.2, "y": 115, "x2": 163.2, "y2": 181, "tone": "gray"}, {"id": "c12", "type": "line", "x": 174.4, "y": 115, "x2": 174.4, "y2": 181, "tone": "gray"}, {"id": "c13", "type": "line", "x": 185.6, "y": 115, "x2": 185.6, "y2": 181, "tone": "gray"}, {"id": "c14", "type": "line", "x": 196.8, "y": 115, "x2": 196.8, "y2": 181, "tone": "gray"}, {"id": "c15", "type": "line", "x": 208, "y": 115, "x2": 208, "y2": 181, "tone": "gray"}, {"id": "c16", "type": "line", "x": 219.2, "y": 115, "x2": 219.2, "y2": 181, "tone": "gray"}, {"id": "c17", "type": "line", "x": 230.4, "y": 115, "x2": 230.4, "y2": 181, "tone": "gray"}, {"id": "c18", "type": "line", "x": 241.6, "y": 115, "x2": 241.6, "y2": 181, "tone": "gray"}, {"id": "c19", "type": "line", "x": 252.8, "y": 115, "x2": 252.8, "y2": 181, "tone": "gray"}, {"id": "c20", "type": "line", "x": 264, "y": 115, "x2": 264, "y2": 181, "tone": "gray"}, {"id": "c21", "type": "line", "x": 275.2, "y": 115, "x2": 275.2, "y2": 181, "tone": "gray"}, {"id": "c22", "type": "line", "x": 286.4, "y": 115, "x2": 286.4, "y2": 181, "tone": "gray"}, {"id": "c23", "type": "line", "x": 297.6, "y": 115, "x2": 297.6, "y2": 181, "tone": "gray"}, {"id": "c24", "type": "line", "x": 308.8, "y": 115, "x2": 308.8, "y2": 181, "tone": "gray"}, {"id": "c25", "type": "line", "x": 320, "y": 115, "x2": 320, "y2": 181, "tone": "gray"}, {"id": "c26", "type": "line", "x": 331.2, "y": 115, "x2": 331.2, "y2": 181, "tone": "gray"}, {"id": "c27", "type": "line", "x": 342.4, "y": 115, "x2": 342.4, "y2": 181, "tone": "gray"}, {"id": "c28", "type": "line", "x": 353.6, "y": 115, "x2": 353.6, "y2": 181, "tone": "gray"}, {"id": "c29", "type": "line", "x": 364.8, "y": 115, "x2": 364.8, "y2": 181, "tone": "gray"}, {"id": "c30", "type": "line", "x": 376, "y": 115, "x2": 376, "y2": 181, "tone": "gray"}, {"id": "c31", "type": "line", "x": 387.2, "y": 115, "x2": 387.2, "y2": 181, "tone": "gray"}, {"id": "c32", "type": "line", "x": 398.4, "y": 115, "x2": 398.4, "y2": 181, "tone": "gray"}, {"id": "c33", "type": "line", "x": 409.6, "y": 115, "x2": 409.6, "y2": 181, "tone": "gray"}, {"id": "c34", "type": "line", "x": 420.8, "y": 115, "x2": 420.8, "y2": 181, "tone": "gray"}, {"id": "c35", "type": "line", "x": 432, "y": 115, "x2": 432, "y2": 181, "tone": "gray"}, {"id": "c36", "type": "line", "x": 443.2, "y": 115, "x2": 443.2, "y2": 181, "tone": "gray"}, {"id": "c37", "type": "line", "x": 454.4, "y": 115, "x2": 454.4, "y2": 181, "tone": "gray"}, {"id": "c38", "type": "line", "x": 465.6, "y": 115, "x2": 465.6, "y2": 181, "tone": "gray"}, {"id": "c39", "type": "line", "x": 476.8, "y": 115, "x2": 476.8, "y2": 181, "tone": "gray"}, {"id": "c40", "type": "line", "x": 488, "y": 115, "x2": 488, "y2": 181, "tone": "gray"}, {"id": "c41", "type": "line", "x": 499.2, "y": 115, "x2": 499.2, "y2": 181, "tone": "gray"}, {"id": "c42", "type": "line", "x": 510.4, "y": 115, "x2": 510.4, "y2": 181, "tone": "gray"}, {"id": "c43", "type": "line", "x": 521.6, "y": 115, "x2": 521.6, "y2": 181, "tone": "gray"}, {"id": "c44", "type": "line", "x": 532.8, "y": 115, "x2": 532.8, "y2": 181, "tone": "gray"}, {"id": "c45", "type": "line", "x": 544, "y": 115, "x2": 544, "y2": 181, "tone": "gray"}, {"id": "c46", "type": "line", "x": 555.2, "y": 115, "x2": 555.2, "y2": 181, "tone": "gray"}, {"id": "c47", "type": "line", "x": 566.4, "y": 115, "x2": 566.4, "y2": 181, "tone": "gray"}, {"id": "c48", "type": "line", "x": 577.6, "y": 115, "x2": 577.6, "y2": 181, "tone": "gray"}, {"id": "c49", "type": "line", "x": 588.8, "y": 115, "x2": 588.8, "y2": 181, "tone": "gray"}, {"id": "sh", "type": "text", "x": 40, "y": 214, "label": "50 million shares · one cell = 1 million (50 cells)", "tone": "red", "size": 20}, {"id": "eq", "type": "text", "x": 40, "y": 268, "label": "EPS = 25 bn ÷ 50 m shares = 500 won", "tone": "red", "size": 24}, {"id": "cell", "type": "text", "x": 40, "y": 316, "label": "price 30,000 → 6,000 · P/E 12 → 12", "size": 20}], "note": "The company splits each share into five (a **stock split**). The profit bar is the same, but it is now cut into 50 thin cells, so ==EPS becomes 500 won==. The price drops to about 6,000 too, so the P/E stays at 12.", "guess": {"ask": "Last year's EPS was 2,000. What is it on the split basis?", "choices": ["2,000 won", "400 won", "10,000 won"], "answer": ["400 won"]}}, {"title": "Restate last year", "remove": ["cell"], "add": [{"id": "sh", "type": "text", "x": 40, "y": 214, "label": "50 million shares · one cell = 1 million (50 cells)", "size": 20}, {"id": "eq", "type": "text", "x": 40, "y": 268, "label": "past EPS is restated on the new count", "size": 22}, {"id": "t1", "type": "text", "x": 40, "y": 316, "label": "last year EPS 2,000 → 400", "tone": "red", "size": 21}, {"id": "t2", "type": "text", "x": 40, "y": 352, "label": "this year EPS 2,500 → 500", "size": 21}, {"id": "t3", "type": "text", "x": 40, "y": 388, "label": "growth +25% → +25%, unchanged", "tone": "blue", "size": 21}], "note": "Compare last year's 2,000 with this year's 500 and profits seem to have collapsed. So the international standard (IAS 33) has past EPS **restated on the new share count**. Last year becomes 400, and the +25% growth is unchanged."}]}
```
:::

The blue bar is the whole year's net income; the gray lines cut it into cells of 1 million shares. Red text is the value just computed in that frame.

A share count that changes during the year, diluted EPS and a stock split all follow the same rule. The middle lines of the code below are "what if" cases. Net income stays at 25 billion; only the divisor changes. In the code, amounts are in units of 100 million won (one *eok*), the way Korean statements write them.

```python
EOK = 100_000_000                       # 100 million won (one "eok")
shares = 10_000_000                     # 10 million shares all year (Gana Electronics, made-up)
net_income = 250                        # in eok: 25 billion won
one_off, one_off_tax = 50, 10           # land-sale gain and its tax (assumed)

eps = net_income * EOK / shares
adj_eps = (net_income - (one_off - one_off_tax)) * EOK / shares
print("basic EPS:", eps, "won | adjusted EPS without the one-off:", adj_eps, "won")

w_avg = 10_000_000 * 6 / 12 + 12_000_000 * 6 / 12   # what if 2 million new shares were issued on July 1
print("weighted average shares:", w_avg, "-> EPS", round(net_income * EOK / w_avg, 1), "won / on year-end shares", round(net_income * EOK / 12_000_000, 1), "won")

options = 500_000                       # shares that could appear if options are exercised
print("diluted EPS:", round(net_income * EOK / (shares + options), 1), "won")

split, last_year = 5, 200               # what if each share were split into 5 / last year's net income (eok, made-up)
for name, ni in (("last year", last_year), ("this year", net_income)):
    print(f"{name} EPS: before split {ni * EOK / shares:,.0f} won -> split basis {ni * EOK / (shares * split):,.0f} won")
print("P/E: before split", 30_000 / eps, "| after split", (30_000 / split) / (eps / split))
```

Output

```text
basic EPS: 2500.0 won | adjusted EPS without the one-off: 2100.0 won
weighted average shares: 11000000.0 -> EPS 2272.7 won / on year-end shares 2083.3 won
diluted EPS: 2381.0 won
last year EPS: before split 2,000 won -> split basis 400 won
this year EPS: before split 2,500 won -> split basis 500 won
P/E: before split 12.0 | after split 12.0
```

## Why it works

1. **Why net income?** Lenders take their interest first and the government takes its tax. What's left after both belongs to shareholders.
2. **Why a weighted average?** Money from new shareholders who joined on July 1 worked for only the second half of the year. Dividing by the year-end count (12 million) as if they'd been there all year gives a too-small 2,083.3 won. Weighting each count by how long it lasted (11 million) lines the divisor up with the period that produced the profit.
3. **Why look at diluted EPS?** If options are exercised, more shares share the same profit. Diluted EPS shows in advance how far today's shareholders' piece could shrink.
4. **Why adjusted EPS?** Prices react to profit that will repeat. Taking out what won't repeat gets closer to "one share's piece we can expect next year too".
5. **Why restate past EPS?** A split just cuts the pizza thinner. Leave last year's 2,000 on the old share count, set it beside this year's 500, and profit seems to have fallen 75%. So IAS 33 requires EPS for every period shown to be restated on the new count after a split or bonus issue.

::: why
EPS is about matching "whose profit" with "which period's share count". The top is profit belonging to shareholders; the bottom is the shares that existed while that profit was made. If the two don't match, the number moves for reasons that have nothing to do with the business.
:::

## What this assumes

::: assume
Judging a company by EPS assumes three things. First, accounting net income is close to the real economic gain for shareholders. Second, this year's profit represents future years. Third, the share count fairly counts shareholders' claims. All of Gana Electronics' numbers are invented for the explanation.
:::

**Does real data agree?**

- **The first assumption doesn't always hold.** Sloan (1996) split earnings into a cash part and an accrual part (accounting adjustments that are not cash) and showed that the accrual part carries over to the next year less. He also reported that prices didn't reflect this right away, as if investors fixed on the earnings number itself. Gana Electronics brought in more cash from operations (28 billion) than its net income (25 billion), so by this yardstick its accruals are small.
- **That evidence changed over time.** Green, Hand and Soliman (2011) reported that in the US the returns from this accrual strategy disappeared and were no longer reliably positive on average. Their main explanation was the growth of hedge-fund money chasing it.
- **When the second assumption breaks, ratios swing.** A Financial Services Commission report (2024-02-26, citing Bloomberg) notes that Korea's market P/E was high at the end of 2023, 19.78, because "the denominator (net income) fell". Even with prices unchanged, lower EPS moves ratios like P/E a lot.

**Other explanations exist.** Rising EPS doesn't prove the business improved: buying back and cancelling shares raises EPS with the same profit. Falling EPS may come from a one-time cost. First ask whether the change came from the top (profit) or the bottom (share count), and whether it will repeat.

## Where it breaks

- **Losses**: negative net income means negative EPS, and then P/E has no meaning.
- **Buybacks**: with the same profit, fewer shares mean higher EPS. Check whether the business improved or the divisor shrank.
- **Splits and reverse splits**: as in the picture, when one share becomes five, EPS falls to a fifth. Always check that past numbers were restated on the same basis.
- **One quarter × 4**: multiplying a quarter that holds a one-off gain by four inflates a year's profit. That's why people use the sum of the last four quarters (trailing twelve months, TTM).
- **Cyclical industries**: EPS at the top of a boom is far above average. Judging the company on that single year goes wrong.

## Compared with

:::: compare
::: col
**Basic EPS**

Counts only the shares that exist now. 25 billion ÷ 10 million = 2,500 won: "one current shareholder's piece".
:::
::: col
**Diluted EPS**

Also counts what could become shares. 25 billion ÷ 10.5 million ≈ 2,381 won: "the piece once every possible share exists".
:::
::::

The closest everyday cousin is **GDP per person**. A country's total output divided by its population lets you compare countries of different sizes. EPS likewise divides a company's profit by its share count so companies of different sizes can be compared per share. The difference is that accounting standards fix the rules for counting the divisor (weighted average, dilution).

::: fold
**If you know JavaScript**

It has the same shape as a simple average like `total / arr.length`. The difference comes when the divisor changes during the period: then you need a time-weighted average, where each share count is multiplied by how long it lasted, so the divisor matches the period that produced the profit.

```javascript
const periods = [{ shares: 10_000_000, months: 6 }, { shares: 12_000_000, months: 6 }];
const wAvg = periods.reduce((s, p) => s + p.shares * p.months / 12, 0);
console.log(wAvg, (250e8 / wAvg).toFixed(1));
```

Output

```text
11000000 2272.7
```
:::

## Check yourself

::: check
Without looking, walk Gana Electronics' income statement down from revenue to EPS. On which line does the one-off gain come in?

250 − 175 = 75; minus 45 gives 30 (operating profit); minus 4 interest, plus 1, plus 5 gives 32 (profit before tax); minus 7 tax gives 25 (net income). Divided by 10 million shares, 2,500 won. The 5-billion land gain comes in below operating profit, on the way to profit before tax.
:::

::: check
Net income didn't change, but EPS rose 10%. Give two possible reasons.

That happens when the divisor, the share count, falls by about 9.1% (1 ÷ 1.1 ≈ 0.909). One way: the company bought back and cancelled shares, so the count really fell. Another: shares were merged (a reverse split) and the past EPS was compared without being restated, an illusion. Either way, the business itself is unchanged.
:::

::: check
On January 1 there were 10 million shares, and 4 million new shares were issued on October 1. If net income is 26 billion won, what is basic EPS?

Weighted average shares = 10 million × 9/12 + 14 million × 3/12 = 7.5 million + 3.5 million = 11 million. EPS = 26 billion ÷ 11 million ≈ 2,363.6 won.
:::
