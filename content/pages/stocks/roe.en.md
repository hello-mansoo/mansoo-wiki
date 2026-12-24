---
{
  "title": "Return on equity (ROE)",
  "summary": "Net income ÷ shareholders' equity: how much each won that shareholders entrusted earned in a year."
}
---
## Why bother?

Company A earned 25 billion won in a year, company B 50 billion. Did B do better?

If B used 1 trillion won of shareholders' money to earn 50 billion and A used 200 billion to earn 25 billion, A grew the money more. A earned 12.5 won on every 100, B only 5. The **size** of profit alone can't tell you how **efficiently** a company used its capital.

Return on equity (ROE) divides profit by the capital shareholders entrusted, showing that efficiency in one number. It also answers questions like "Is keeping profit instead of paying dividends good for shareholders?"

## Names first

- **Return on equity (ROE)**: net income ÷ shareholders' equity. Per share, it equals earnings per share (EPS) ÷ book value per share (BPS).
- **Shareholders' equity**: what shareholders put in plus the profit kept over the years, that is, assets minus liabilities.
- **Year-end vs average equity**: some divide by equity at year-end, others by (start + end) ÷ 2. Sources differ, so check the definition.
- **Retention**: keeping part of the profit in the company instead of paying it out. The kept part is added to equity.
- **DuPont analysis**: splitting ROE into net profit margin × asset turnover × financial leverage.
  - **Net profit margin** = net income ÷ revenue. How much is left from each won of sales.
  - **Asset turnover** = revenue ÷ assets. How much each won of assets sold.
  - **Equity multiplier (leverage)** = assets ÷ equity. How far each won of shareholders' money was stretched into assets with borrowing.
- **Return on assets (ROA)**: net income ÷ assets. The return on all the money at work, borrowed money included.
- **Required return (cost of equity)**: the yearly return shareholders expect. The examples assume 9%.

Think of **the interest rate on a savings account**. A bigger balance (equity) naturally earns more interest (profit), so to compare accounts you look at "percent of the balance", not the amount of interest.

## Where we start

One year of numbers for the **made-up example company, Gana Electronics** (in units of 100 million won).

| Item | Value |
|---|---|
| Revenue | 2,500 |
| Net income | 250 |
| Assets | 3,500 |
| Equity (start → end of year) | 1,850 → 2,000 |
| Liabilities (of which borrowings) | 1,500 (800) |

Divided by year-end equity, ROE = 250 ÷ 2,000 = 12.5%.

## Step by step

First, let's see how keeping profit changes ROE. Gana Electronics earns 250 a year and keeps all of it as cash, paying no dividends. Assume that cash earns nothing, not even interest. The rule: **ROE = that year's profit ÷ year-end equity, and year-end equity = last equity + profit kept.**

::: sketch
```json
{"caption": "Gana Electronics (made-up) keeps all profit as idle cash: equity and ROE", "kind": "frames", "width": 640, "height": 452, "frames": [{"title": "Start", "add": [{"id": "eq", "type": "text", "x": 30, "y": 36, "label": "ROE = 25 bn ÷ 200 bn = 12.50%", "tone": "blue", "size": 26}, {"id": "base", "type": "line", "x": 26, "y": 404, "x2": 614, "y2": 404, "tone": "gray"}, {"id": "e0", "type": "box", "x": 30, "y": 204, "w": 180, "h": 200, "label": "start 200 bn", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "etot", "type": "text", "x": 30, "y": 186, "label": "equity 200 bn", "size": 20}, {"id": "ni", "type": "box", "x": 240, "y": 379, "w": 110, "h": 25, "fill": "hachure"}, {"id": "nil", "type": "text", "x": 236, "y": 337, "label": "profit 25 bn", "size": 20}, {"id": "nil2", "type": "text", "x": 236, "y": 365, "label": "(every year)", "size": 18}, {"id": "roe", "type": "box", "x": 410, "y": 191.5, "w": 110, "h": 212.5, "label": "12.50%", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "req", "type": "line", "x": 394, "y": 251, "x2": 528, "y2": 251, "tone": "gray"}, {"id": "reqn", "type": "text", "x": 534, "y": 251, "label": "req. 9%", "tone": "gray", "size": 18}, {"id": "rcap", "type": "text", "x": 446, "y": 426, "label": "ROE", "size": 18}], "note": "On the left is what shareholders put in plus profit kept: **equity of 200 billion won**. In the middle, a year's net income of 25 billion. The right bar is net income ÷ equity = ==ROE of 12.50%==. The gray line is the 9% return shareholders require.", "guess": {"ask": "Keep the 25 bn profit; next year's profit is 25 bn again. ROE?", "choices": ["goes up", "stays", "goes down"], "answer": ["goes down"]}}, {"title": "1 year kept", "add": [{"id": "eq", "type": "text", "x": 30, "y": 36, "label": "ROE = 25 bn ÷ 225 bn = 11.11%", "tone": "red", "size": 26}, {"id": "e1", "type": "box", "x": 30, "y": 179, "w": 180, "h": 25, "label": "+25 bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "etot", "type": "text", "x": 30, "y": 161, "label": "equity 225 bn", "tone": "red", "size": 20}, {"id": "roe", "type": "box", "x": 410, "y": 215.1, "w": 110, "h": 188.9, "label": "11.11%", "fill": "hachure", "size": 20}], "note": "The 25 billion is kept as cash instead of paid out (red block). Equity is now 225 billion, but if that cash earns nothing, profit is still 25 billion. Only the bottom grew, so ==ROE falls to 11.11%==.", "guess": {"ask": "Keep one more year. Equity?", "choices": ["225 bn", "250 bn", "275 bn"], "answer": ["250 bn"]}}, {"title": "2 years kept", "add": [{"id": "eq", "type": "text", "x": 30, "y": 36, "label": "ROE = 25 bn ÷ 250 bn = 10.00%", "tone": "red", "size": 26}, {"id": "e1", "type": "box", "x": 30, "y": 179, "w": 180, "h": 25, "label": "+25 bn", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "e2", "type": "box", "x": 30, "y": 154, "w": 180, "h": 25, "label": "+25 bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "etot", "type": "text", "x": 30, "y": 136, "label": "equity 250 bn", "tone": "red", "size": 20}, {"id": "roe", "type": "box", "x": 410, "y": 234, "w": 110, "h": 170, "label": "10.00%", "fill": "hachure", "size": 20}], "note": "Another year kept. Equity **250 billion**, profit still 25 billion, so ==ROE is 10.00%==. The kept money does no work, so only the bottom grows each year.", "guess": {"ask": "Year 3: ROE compared with the required 9%?", "choices": ["far above", "about the same", "far below"], "answer": ["about the same"]}}, {"title": "3 years kept", "add": [{"id": "eq", "type": "text", "x": 30, "y": 36, "label": "ROE = 25 bn ÷ 275 bn = 9.09%", "tone": "red", "size": 26}, {"id": "e2", "type": "box", "x": 30, "y": 154, "w": 180, "h": 25, "label": "+25 bn", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "e3", "type": "box", "x": 30, "y": 129, "w": 180, "h": 25, "label": "+25 bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "etot", "type": "text", "x": 30, "y": 111, "label": "equity 275 bn", "tone": "red", "size": 20}, {"id": "roe", "type": "box", "x": 410, "y": 249.5, "w": 110, "h": 154.5, "label": "9.09%", "fill": "hachure", "size": 20}], "note": "Equity **275 billion**, ==ROE 9.09%==. Now it's about the same as the 9% required return: the company earns only what shareholders could expect elsewhere.", "guess": {"ask": "Year 4: ROE?", "choices": ["9.09%", "8.33%", "7.50%"], "answer": ["8.33%"]}}, {"title": "4 years kept", "add": [{"id": "eq", "type": "text", "x": 30, "y": 36, "label": "ROE = 25 bn ÷ 300 bn = 8.33%", "tone": "red", "size": 26}, {"id": "e3", "type": "box", "x": 30, "y": 129, "w": 180, "h": 25, "label": "+25 bn", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "e4", "type": "box", "x": 30, "y": 104, "w": 180, "h": 25, "label": "+25 bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "etot", "type": "text", "x": 30, "y": 86, "label": "equity 300 bn", "tone": "red", "size": 20}, {"id": "roe", "type": "box", "x": 410, "y": 262.3, "w": 110, "h": 141.7, "label": "8.33%", "tone": "red", "fill": "hachure", "size": 20}, {"id": "warn", "type": "text", "x": 236, "y": 112, "label": "below 9%!", "tone": "red", "size": 22}], "note": "Equity **300 billion**, ==ROE 8.33%==, below the gray 9% line. Yet profit was 25 billion all four years. Keeping profit helps shareholders only **if the kept money also earns at least the required return**."}]}
```
:::

The left bar is equity, the middle is the same profit every year, and the right is ROE. The red block is the profit kept this year; the gray line is the 9% required return.

Now let's split ROE into three pieces, and see what borrowing does.

```python
def dupont(ni, sales, assets, equity):
    m, t, l = ni / sales, sales / assets, assets / equity
    return f"margin {m:.2%} x turnover {t:.4f} x leverage {l:.4f} = ROE {m * t * l:.2%} (ROA {ni / assets:.2%})"

sales, assets = 2500, 3500                       # Gana Electronics (made-up), 100m won
print("1 start        :", dupont(250, sales, assets, 2000))
print("  ROE on average equity:", f"{250 / ((1850 + 2000) / 2):.2%}")
print("3 borrow 500   :", dupont(250 - 20, sales, assets, 1500))   # after-tax interest 20
eq = 2000
for year in (1, 2, 3):                           # keep the 250 profit as cash, no dividend
    eq += 250
    print(f"4 keep, year {year}: equity {eq} -> ROE {250 / eq:.2%}")
print("5 slump, as is :", f"ROE {50 / 2000:.2%}", "| with the debt:", f"ROE {(50 - 20) / 1500:.2%}")
print("  net income where both ROEs match:", 20 * 2000 / (2000 - 1500))
print("sustainable growth = ROE x retention =", f"{0.125 * (1 - 0.4):.2%}")
```

Output

```text
1 start        : margin 10.00% x turnover 0.7143 x leverage 1.7500 = ROE 12.50% (ROA 7.14%)
  ROE on average equity: 12.99%
3 borrow 500   : margin 9.20% x turnover 0.7143 x leverage 2.3333 = ROE 15.33% (ROA 6.57%)
4 keep, year 1: equity 2250 -> ROE 11.11%
4 keep, year 2: equity 2500 -> ROE 10.00%
4 keep, year 3: equity 2750 -> ROE 9.09%
5 slump, as is : ROE 2.50% | with the debt: ROE 2.00%
  net income where both ROEs match: 80.0
sustainable growth = ROE x retention = 7.50%
```

Line by line:

- **1**: multiply the three pieces and revenue and assets cancel, leaving net income ÷ equity. On average equity (1,925) it's 12.99%, so the definition moves it by about half a percentage point.
- **3**: say the company borrows 500 at 5% a year to buy back and cancel shares. Interest of 25, minus a 20% tax saving, costs 20 after tax. The business is the same, but equity drops to 1,500 and ROE rises to 15.33%. Yet what each won of assets earns (ROA) falls from 7.14% to 6.57%.
- **5**: if a slump cuts the margin to 2% (net income 50), the borrowed version has the lower ROE (2.00% < 2.50%). Debt that lifted ROE in good times cuts it deeper in bad times. The two ROEs are equal at a net income of 80.

## Why it works

1. **Why divide by equity?** The shareholder's question is "Is my money better here than elsewhere (the 9% required return)?" For that, profit must be put in units of shareholders' money.
2. **Why split it into a product?** The same 12.5% can come from "keeps a lot from each sale" (high margin), "sells fast" (high turnover) or "uses a lot of debt" (high leverage). The first two are business skill; the last is bought with more risk.
3. **Why does just keeping cash push it down?** Profit is added to equity, but if that equity doesn't earn at the same rate, only the bottom grows. In the picture, 12.50% became 8.33% in four years.
4. **How does it link to growth?** If the company keeps 60% of profit and that money also earns 12.5%, equity and profit grow 12.5% × 0.6 = 7.5% a year. This is the sustainable growth rate. It rests on the assumption that "newly kept money earns the same ROE".

::: why
ROE is "how many won each won of shareholders' money earned in a year". Keeping profit helps shareholders only when that money is put to work above the required return.
:::

## What this assumes

::: assume
Comparing companies by ROE assumes three things. First, net income and equity are measured on the same basis (consolidated, shareholders' share). Second, one-time gains and losses are small. Third, a high ROE will last. The usual view is that competition pulls high ROEs back toward average. Gana Electronics' numbers, the borrowing case and the slump are all invented for the explanation.
:::

**Does real data agree?**

- **Later returns of profitable companies**: Novy-Marx (2013) reported that profitability measured as gross profit over assets explains differences in later average returns about as well as book-to-market does, and that more profitable companies earned higher returns despite higher price multiples. Note that this is gross profit, not net-income-based ROE.
- **Korean data**: in a Financial Services Commission report (2024-02-26, citing Bloomberg), average ROE over 2014–2023 was 7.98% for Korea, 14.85% for the US, 8.34% for Japan and 11.55% for developed markets. The report called this "not using capital efficiently" and named it one of the main causes of Korea's low valuations.

**Other explanations exist.** Differences in ROE between countries also mix in industry make-up (how much is manufacturing), the point in the business cycle and accounting habits. Korea's low ROE can't be put down to management efficiency alone. The same goes for one company: when ROE falls, ask whether idle cash piled up as in the picture, the business got worse, or debt was paid down and leverage shrank.

## Where it breaks

- **Tiny or negative equity**: a company with almost no equity left shows an ROE in the hundreds of percent on a small profit. With negative equity, a loss can even show as a positive ROE. The number alone reads exactly backwards.
- **ROE built on debt**: an ROE raised by leverage, as in line 3, is cut harder in a slump (line 5). Look at ROA and the debt ratio too.
- **Industry differences**: banks fund most of their assets with deposits (debt), so leverage is huge, and both normal ROE and risk differ from manufacturing. Tech companies whose intangibles barely appear on the books have small recorded equity, so their ROE tends to look high.
- **One-time gains**: without Gana Electronics' land-sale gain (assumed 40 after tax), ROE is 210 ÷ 2,000 = 10.5%.

## Compared with

:::: compare
::: col
**ROE**

Net income ÷ equity. The return from the shareholder's side. More debt can raise it.
:::
::: col
**ROA**

Net income ÷ assets. The return on all the company's assets. More debt doesn't raise it; interest actually lowers it.
:::
::::

In personal investing terms, ROE is "return on my own money" and ROA is "return on all the money at work, mine plus borrowed". Investing with borrowed money raises the first and leaves the second unchanged, just like here.

## Check yourself

::: check
Two companies both have an ROE of 15%. One has leverage of 1.2, the other 5. In a slump, whose ROE falls further? Explain with the DuPont formula.

The one with leverage of 5. ROE = margin × turnover × leverage, and interest on debt is due even when sales fall. So its margin drops faster, and that drop is magnified five times by the time it reaches equity.
:::

::: check
Profit is the same every year, yet ROE falls every year. What is happening on the books?

Profit that isn't paid out piles up in equity, so the bottom grows, but the piled-up money (cash, say) earns nothing more. The four years in the picture are exactly this case.
:::

::: check
Recompute without looking. Revenue 2,500, net income 250, assets 3,500, equity 2,000. What are the three pieces and the ROE?

Margin 10%, turnover 2,500 ÷ 3,500 ≈ 0.714, leverage 3,500 ÷ 2,000 = 1.75. Multiplied, 12.5%, the same as 250 ÷ 2,000.
:::
