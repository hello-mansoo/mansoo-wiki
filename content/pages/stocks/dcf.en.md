---
{
  "title": "Present value and discounted cash flow (DCF)",
  "summary": "Estimate what a stock is worth by turning the cash a company will produce into today's money and adding it up."
}
---
## Why bother?

Is 30,000 won a fair price for this company's shares right now? Could you answer by looking at this company alone, without comparing it to similar ones?

Multiples like the price-to-earnings ratio (P/E) and the price-to-book ratio (P/B) are all **relative valuation**: they compare with "what similar companies trade at". If all the comparison companies are expensive, this one won't look expensive.

Discounted cash flow (DCF) looks at no other prices. It asks: "If we turn all the cash this company will leave for its shareholders into today's money, how much is it in total?" It's less a calculator of the right answer than a tool that pulls the assumptions hidden in a price (growth, discount rate) out into numbers.

## Names first

- **Present value (PV)**: money you'll receive in the future, converted into today's money.
- **Discount rate**: the yearly rate used to turn future money into today's money. From the shareholder's side it's called the **required return** or **cost of equity**: "the return I need before I'll take this risk".
- **Discount factor**: what 1 won received some years from now is worth today. At 9%, 1 won a year from now is 1 ÷ 1.09 ≈ 0.9174 won.
- **Free cash flow (FCF)**: cash from operations minus capital spending. Here we approximate it as operating cash flow − capital expenditure.
- **Terminal value (TV)**: one number that stands for the cash of every year after the forecast period. It comes from the **Gordon growth model**, which assumes cash grows at a fixed rate forever.
- **Sensitivity analysis**: a table that nudges the assumptions to see how far the answer moves.

Think of **the price today of a promise to pay 1.1 million won in a year**. Invest 1 million won today at 10% and you'll have 1.1 million in a year, so the promise is worth 1 million today. A company is a bundle of such promises, one a year, without end.

## Where we start

**Gana Electronics is a made-up example** (not a real company). Last year its cash flow statement showed 28 billion won of operating cash flow and 15 billion won of capital spending. The growth rates and discount rate below are all **assumptions** of this page. Amounts are in units of 100 million won, the way Korean statements write them.

| Item | Value |
|---|---|
| Last year's FCF | 280 − 150 = 130 (13 billion won) |
| High-growth period | 5 years, FCF +5% a year |
| Growth after that, forever | 2% a year |
| Discount rate (cost of equity) | 9% a year |
| Shares / price | 10 million / 30,000 won |

The PEG page assumed EPS grows 8% a year. Here we assume, conservatively, 5%: growth needs capital spending, so cash grows more slowly than profit.

## Step by step

The rule: **grow FCF 5% each year, divide each year's amount by 1.09 multiplied by itself as many times as there are years, and add. After year 5, fold all the remaining years into one terminal value and discount it the same way.**

::: sketch
```json
{"caption": "Gana Electronics (made-up): each year's cash (gray outline) shrunk to today's money (filled bar) and added up", "kind": "frames", "width": 640, "height": 490, "frames": [{"title": "Start", "add": [{"id": "set", "type": "text", "x": 24, "y": 30, "label": "discount 9% · 5 years of 5% growth · then 2% forever", "size": 19}, {"id": "base", "type": "line", "x": 16, "y": 320, "x2": 624, "y2": 320, "tone": "gray"}, {"id": "b0", "type": "box", "x": 24, "y": 186.8, "w": 72, "h": 133.2, "tone": "gray", "fill": "hachure"}, {"id": "l0", "type": "text", "x": 36, "y": 172.8, "label": "130", "tone": "gray", "size": 18}, {"id": "y0", "type": "text", "x": 26, "y": 340, "label": "last yr", "size": 18}], "note": "Last year Gana Electronics had **13 billion won** of free cash flow (amounts below in units of 100 million won, so 130). Assume it grows 5% a year for 5 years, then 2% a year forever. Future money is cut by 9% a year to turn it into today's money.", "guess": {"ask": "Year 1 cash, after 5% growth?", "choices": ["130.00", "136.50", "143.33"], "answer": ["136.50"]}}, {"title": "Year 1", "add": [{"id": "f1", "type": "box", "x": 108, "y": 180.1, "w": 72, "h": 139.9, "tone": "gray"}, {"id": "p1", "type": "box", "x": 108, "y": 191.7, "w": 72, "h": 128.3, "label": "125.23", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lf1", "type": "text", "x": 110, "y": 166.1, "label": "136.50", "tone": "gray", "size": 18}, {"id": "y1", "type": "text", "x": 122, "y": 340, "label": "yr 1", "size": 18}, {"id": "cum", "type": "text", "x": 24, "y": 66, "label": "present value, year 1: 125.23", "tone": "red", "size": 22}], "note": "Year 1 cash is 130 × 1.05 = **136.50** (gray outline). It arrives a year from now, so dividing by 1.09 gives ==125.23== in today's money (filled bar). Invest 125.23 today at 9% and you have 136.50 in a year.", "guess": {"ask": "Is year 2's value today bigger or smaller than year 1's (125.23)?", "choices": ["bigger", "smaller"], "answer": ["smaller"]}}, {"title": "Years 2–3", "add": [{"id": "p1", "type": "box", "x": 108, "y": 191.7, "w": 72, "h": 128.3, "label": "125.23", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "f2", "type": "box", "x": 192, "y": 173.1, "w": 72, "h": 146.9, "tone": "gray"}, {"id": "p2", "type": "box", "x": 192, "y": 196.4, "w": 72, "h": 123.6, "label": "120.63", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lf2", "type": "text", "x": 194, "y": 159.1, "label": "143.33", "tone": "gray", "size": 18}, {"id": "y2", "type": "text", "x": 206, "y": 340, "label": "yr 2", "size": 18}, {"id": "f3", "type": "box", "x": 276, "y": 165.8, "w": 72, "h": 154.2, "tone": "gray"}, {"id": "p3", "type": "box", "x": 276, "y": 200.9, "w": 72, "h": 119.1, "label": "116.21", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lf3", "type": "text", "x": 278, "y": 151.8, "label": "150.49", "tone": "gray", "size": 18}, {"id": "y3", "type": "text", "x": 290, "y": 340, "label": "yr 3", "size": 18}, {"id": "cum", "type": "text", "x": 24, "y": 66, "label": "present value, years 1–3: 362.07", "tone": "red", "size": 22}], "note": "Year 2 cash is bigger, 143.33, but divided by 1.09 twice its value today is **120.63**, smaller. Cash grows 5% a year while the discount grows 9%. Add year 3 and the sum is ==362.07==.", "guess": {"ask": "Sum of today's values through year 5, per share, roughly?", "choices": ["5,800 won", "15,000 won", "30,000 won"], "answer": ["5,800 won"]}}, {"title": "Years 4–5", "add": [{"id": "p2", "type": "box", "x": 192, "y": 196.4, "w": 72, "h": 123.6, "label": "120.63", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p3", "type": "box", "x": 276, "y": 200.9, "w": 72, "h": 119.1, "label": "116.21", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "f4", "type": "box", "x": 360, "y": 158.1, "w": 72, "h": 161.9, "tone": "gray"}, {"id": "p4", "type": "box", "x": 360, "y": 205.3, "w": 72, "h": 114.7, "label": "111.94", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lf4", "type": "text", "x": 362, "y": 144.1, "label": "158.02", "tone": "gray", "size": 18}, {"id": "y4", "type": "text", "x": 374, "y": 340, "label": "yr 4", "size": 18}, {"id": "f5", "type": "box", "x": 444, "y": 150, "w": 72, "h": 170, "tone": "gray"}, {"id": "p5", "type": "box", "x": 444, "y": 209.5, "w": 72, "h": 110.5, "label": "107.83", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lf5", "type": "text", "x": 446, "y": 136, "label": "165.92", "tone": "gray", "size": 18}, {"id": "y5", "type": "text", "x": 458, "y": 340, "label": "yr 5", "size": 18}, {"id": "cum", "type": "text", "x": 24, "y": 66, "label": "present value, years 1–5: 581.85", "tone": "red", "size": 22}], "note": "Through year 5 the sum in today's money is ==581.85==, only about 5,800 won a share. Nothing from year 6 on has been added yet.", "guess": {"ask": "Today's value of everything from year 6 on, vs years 1–5?", "choices": ["smaller", "about the same", "much bigger"], "answer": ["much bigger"]}}, {"title": "Year 6 on, as one", "add": [{"id": "p4", "type": "box", "x": 360, "y": 205.3, "w": 72, "h": 114.7, "label": "111.94", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p5", "type": "box", "x": 444, "y": 209.5, "w": 72, "h": 110.5, "label": "107.83", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "cum", "type": "text", "x": 24, "y": 66, "label": "present value, years 1–5: 581.85", "size": 22}, {"id": "tvf", "type": "box", "x": 528, "y": 124, "w": 96, "h": 196, "tone": "gray"}, {"id": "tvp", "type": "box", "x": 528, "y": 192.6, "w": 96, "h": 127.4, "label": "1,571.30", "tone": "red", "fill": "hachure", "size": 18}, {"id": "tvl", "type": "text", "x": 530, "y": 110, "label": "2,417.64", "tone": "gray", "size": 18}, {"id": "tvy", "type": "text", "x": 534, "y": 340, "label": "yr 6 on", "size": 18}, {"id": "tvs", "type": "text", "x": 524, "y": 366, "label": "own scale", "tone": "gray", "size": 18}], "note": "Fold all the cash from year 6 onward, forever, into one number. At the end of year 5 it is 165.92 × 1.02 ÷ (0.09 − 0.02) = **2,417.64**; divided by 1.09 five times, ==1,571.30== today. That bar is so big it has its own scale.", "guess": {"ask": "Is the value per share above or below the 30,000 price?", "choices": ["above", "below"], "answer": ["below"]}}, {"title": "Total and value per share", "add": [{"id": "tvp", "type": "box", "x": 528, "y": 192.6, "w": 96, "h": 127.4, "label": "1,571.30", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s1", "type": "box", "x": 24, "y": 392, "w": 160, "h": 42, "label": "yrs 1–5", "tone": "blue", "fill": "solid", "size": 18}, {"id": "s2", "type": "box", "x": 184, "y": 392, "w": 432, "h": 42, "label": "year 6 on: 73.0%", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "tot", "type": "text", "x": 24, "y": 462, "label": "total 2,153.15 ÷ 10 m = 21,531 won/share", "tone": "red", "size": 22}], "note": "Add the two parts: **2,153.15** (about 215 billion won). Divide by 10 million shares: ==about 21,531 won a share==, below the 30,000 price. And 73.0% of the value comes from year 6 onward: one assumption about the far future swings the answer a lot."}]}
```
:::

The gray outline is the cash received that year; the filled bar inside is what that cash is worth today. The gap between them is "the price of waiting". The year-6-on bar on the right is so big it has its own scale.

Here are the same calculation, a sensitivity table and the reverse calculation in code.

```python
print(f"present value of 1,100,000 won a year from now: {1_100_000 / 1.10:,.0f} won")

fcf0, years, shares = 130.0, 5, 10_000_000   # FCF in 100m won, 5 high-growth years, shares

def dcf(r, g, g_high=0.05, show=False):
    fcf, total = fcf0, 0.0
    for t in range(1, years + 1):
        fcf *= 1 + g_high
        pv = fcf / (1 + r) ** t
        total += pv
        if show:
            print(f"year {t} FCF {fcf:7.2f}  factor {1 / (1 + r) ** t:.4f}  PV {pv:7.2f}  sum {total:7.2f}")
    tv = fcf * (1 + g) / (r - g)              # terminal value at the end of year 5
    pv_tv = tv / (1 + r) ** years
    if show:
        print(f"terminal value {tv:.2f} -> present value {pv_tv:.2f}")
        print(f"total {total + pv_tv:.2f}, of which terminal {pv_tv / (total + pv_tv):.1%}")
    return (total + pv_tv) * 100_000_000 / shares

print(f"value per share: {dcf(0.09, 0.02, show=True):,.0f} won (price 30,000)")
for r in (0.08, 0.09, 0.10):
    row = " / ".join(f"{dcf(r, g):,.0f}" for g in (0.01, 0.02, 0.03))
    print(f"discount {r:.0%}, terminal growth 1%/2%/3%: {row}")

def solve(f, lo, hi):                          # binary search for the value that gives a 30,000 price
    for _ in range(60):
        mid = (lo + hi) / 2
        if (f(mid) > 30_000) == (f(lo) > 30_000):
            lo = mid
        else:
            hi = mid
    return mid
print(f"discount rate that matches the price: {solve(lambda r: dcf(r, 0.02), 0.05, 0.15):.2%}")
print(f"5-year growth that matches the price: {solve(lambda g: dcf(0.09, 0.02, g), 0.0, 0.3):.2%}")
```

Output

```text
present value of 1,100,000 won a year from now: 1,000,000 won
year 1 FCF  136.50  factor 0.9174  PV  125.23  sum  125.23
year 2 FCF  143.33  factor 0.8417  PV  120.63  sum  245.86
year 3 FCF  150.49  factor 0.7722  PV  116.21  sum  362.07
year 4 FCF  158.02  factor 0.7084  PV  111.94  sum  474.01
year 5 FCF  165.92  factor 0.6499  PV  107.83  sum  581.85
terminal value 2417.64 -> present value 1571.30
total 2153.15, of which terminal 73.0%
value per share: 21,531 won (price 30,000)
discount 8%, terminal growth 1%/2%/3%: 22,271 / 25,174 / 29,240
discount 9%, terminal growth 1%/2%/3%: 19,433 / 21,531 / 24,330
discount 10%, terminal growth 1%/2%/3%: 17,227 / 18,801 / 20,824
discount rate that matches the price: 7.05%
5-year growth that matches the price: 13.05%
```

The sensitivity table again (value per share, won):

| Discount rate \ terminal growth | 1% | 2% | 3% |
|---|---|---|---|
| 8% | 22,271 | 25,174 | 29,240 |
| 9% | 19,433 | **21,531** | 24,330 |
| 10% | 17,227 | 18,801 | 20,824 |

Moving the two assumptions by just one percentage point each swings the value from 20.0% below the middle figure to 35.8% above it.

## Why it works

1. **Why divide?** One won invested today at 9% becomes 1.09 won in a year and 1.09 × 1.09 in two. Run it backward: 1 won t years from now must be divided by 1.09 multiplied t times to become today's money.
2. **Why cash, not profit?** What shareholders can finally receive is the cash left after the company spends what it needs to keep and grow the business. Profit includes non-cash items like depreciation, and sales not yet collected in cash.
3. **Why is the terminal value C ÷ (r − g)?** Call next year's cash C, the discount rate r and the growth rate g. The sum is C/(1+r) + C(1+g)/(1+r)² + …, and each term is (1+g)/(1+r) times the one before. If that ratio is below 1 (g smaller than r), the endless sum settles at C ÷ (r − g). Check by hand: C = 7, r = 9%, g = 2% gives 7 ÷ 0.07 = 100.
4. **Why does one point of discount rate matter so much?** 73% of the value is the terminal value, and when its denominator r − g shrinks from 0.07 to 0.06, that part alone grows about 16.7%. The actual result went from 21,531 to 25,174 won, +16.9%.

::: why
DCF puts a price on waiting. Money further away is cut more, but add up money that never stops and that lump becomes most of the value. That's why assumptions about the far future decide the answer.
:::

## What this assumes

::: assume
Treating "operating cash flow − capital expenditure" directly as the shareholders' cash rests on two assumptions. First, the company's borrowing stays the same size (no new loans, no repayments). Second, interest paid is already inside operating cash flow. The international standard IAS 7 allows interest paid to be classified as either operating or financing, so for a real company you check the notes. The 9% discount rate and the growth rates are assumptions too, not observed values.
:::

**Does real data agree?**

- **It can't be checked directly.** A DCF value isn't observed in the market, so you can't immediately see whether it was right. That's why you read it as a range by assumption, like the sensitivity table above, not as a single point.
- **The discount rate comes from a model too.** In practice the discount rate is estimated with a model such as CAPM, which rests on assumptions of its own.
- **Read backward, it reveals the market's expectations (reverse DCF).** For the same model to produce a price of 30,000 won, the discount rate would have to be about 7.05% (growth unchanged), or FCF would have to grow about 13.05% a year for five years (discount rate still 9%). DCF translates a price into the sentence "the market expects about this much".

**Other explanations exist.** The gap between 21,531 and 30,000 won can be explained in several ways.

- The market expects faster growth.
- The market is content with a lower return (a lower discount rate).
- Part of the 15 billion won of capital spending is for growth and could be cut, so this page set FCF too low.
- The market could be wrong.

DCF alone can't tell you which of these is true.

## Where it breaks

- **Terminal growth at or above the discount rate**: if g is at least r, the formula gives a negative number or infinity. That's why terminal growth is usually capped at the economy's long-run growth rate.
- **Leaning on the far future**: here too, 73% came from year 6 onward. For a growth company whose early FCF is negative, almost all the value is terminal value, so one assumption decides the result.
- **A skewed starting FCF**: starting from cash at a cyclical peak, a year when capital spending was postponed, or a year when working capital briefly shrank inflates the value. Gana Electronics' 8 billion won from selling land came in through investing activities, so it was left out of FCF. Put it in and FCF becomes 210, assuming money that won't repeat repeats every year.
- **Banks and insurers**: borrowed money (deposits) is their raw material, so operating and financing cash can't be separated. They're usually valued by discounting dividends or by income above the cost of equity.
- **Matching cash flow and discount rate**: if you use cash for the whole company before interest (FCFF), discount it at the weighted average cost of capital (WACC) to get enterprise value (EV), then subtract net debt (800 − 300 = 500) to reach shareholder value. Mixing the two gives wrong answers.

## Compared with

:::: compare
::: col
**Bond price**

- Interest and principal are fixed by contract.
- The discount rate (market interest rate) can be seen in the market.
- It has a maturity, so the sum is finite.
- Working back from the price gives nearly one yield.
:::
::: col
**Stock DCF**

- The cash flows themselves are estimates.
- The discount rate is an assumption estimated with a model.
- It never ends, so it needs a terminal value.
- Working back from the price doesn't settle "growth or discount rate" on one answer.
:::
::::

The arithmetic is the same. So just as bond prices fall when interest rates rise, DCF values fall when the discount rate rises. A P/E folds all these assumptions into one multiple; a DCF lays them out line by line.

## Check yourself

::: check
At a 10% discount rate, what is 1 million won received two years from now worth today? Work it out without looking.

1,000,000 ÷ (1.1 × 1.1) = 1,000,000 ÷ 1.21 ≈ 826,446 won.
:::

::: check
Cutting the discount rate by just one point, from 9% to 8%, raised the value per share from 21,531 to 25,174 won, about 17%. In your own words, why?

73% of the value is the terminal value, which is C ÷ (r − g). When the denominator shrinks from 0.07 to 0.06, it grows about 16.7%. Years 1–5 are cut a little less too, so the total rises about 16.9%.
:::

::: check
What happens if terminal growth is set equal to the discount rate, 9%? And what would that mean in the real world?

The denominator r − g becomes 0 and the value becomes infinite. A company growing at the discount rate forever would end up bigger than the whole economy, so the assumption can't hold.
:::
