---
{
  "title": "Economic data releases and the market",
  "summary": "Why do share prices move when inflation, jobs or spending figures come out? Because of the gap to what people expected."
}
---
## Why bother?

One day inflation comes in at 3.0% and share prices fall. Another day the very same 3.0% sends them up. Why?

Economic figures are a health check for the economy. But the market does not hear a number for the first time and react to it; it **compares the number with a guess it had already made.** Once you know this one rule, headlines like "good news, so why did it fall?" start to make sense. Loan rates, deposit rates and exchange rates move along the same path, so it is useful even if you own no shares.

## Names first

- **Economic indicator**: a number that measures one side of the economy, such as prices, jobs or spending, in a fixed way.
- **Consensus**: the guesses of many experts before the release, put together into one figure.
- **Surprise**: the released figure minus the consensus. This is what moves the market.
- **Required return**: the yearly return investors want before they buy. When interest rates rise, it tends to rise too.
- **Advance and revised estimates**: a quick first figure, and the figure corrected once more data is in.

Think of a test result. A score of 90 matters less than whether you expected 80 or 100. That is what changes your face.

## Where we start

**Gana Electronics**, a made-up company, earns 2,500 won per share a year, and investors want 8.33% a year. Keep it simple and let it earn the same every year. Then one share is worth:

**price = yearly profit ÷ required return = 2,500 ÷ 0.0833 = 30,000 won**

Tomorrow morning the inflation rate comes out. The market expects 2.7%, and **that guess is already inside the 30,000 won.**

## Step by step

There are two rules. **Only the released figure minus the consensus is news.** And that news reaches the price in two ways: it changes the top (profit) or the bottom (required return).

::: sketch
```json
{"caption": "How the gap to expectations reaches the price, through profit and the required return (made-up numbers)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "The day before", "add": [{"id": "n", "type": "text", "x": 24, "y": 28, "label": "inflation", "tone": "gray", "size": 18}, {"id": "e", "type": "box", "x": 24, "y": 50, "w": 180, "h": 48, "label": "expected 2.7%", "size": 18}, {"id": "a", "type": "box", "x": 230, "y": 50, "w": 180, "h": 48, "label": "tomorrow", "tone": "gray", "size": 18}, {"id": "mid", "type": "line", "x": 24, "y": 130, "x2": 616, "y2": 130, "tone": "gray"}, {"id": "t", "type": "text", "x": 24, "y": 156, "label": "One share of Gana", "tone": "gray", "size": 18}, {"id": "p", "type": "box", "x": 24, "y": 180, "w": 270, "h": 54, "label": "yearly profit 2,500", "size": 18}, {"id": "bar", "type": "line", "x": 24, "y": 250, "x2": 294, "y2": 250}, {"id": "r", "type": "box", "x": 24, "y": 266, "w": 270, "h": 54, "label": "required return 8.33%", "size": 18}, {"id": "eq", "type": "text", "x": 318, "y": 250, "label": "=", "size": 24}, {"id": "v", "type": "text", "x": 350, "y": 250, "label": "30,000 won", "tone": "blue", "size": 30}, {"id": "d", "type": "text", "x": 350, "y": 296, "label": "before the release", "tone": "blue", "size": 20}], "note": "The market guesses that inflation is **2.7%**. That guess is ==already inside the 30,000 won==.", "guess": {"ask": "The figure is 3.0%. How much of it is news?", "choices": ["3.0%", "0.3 points", "2.7%"], "answer": ["0.3 points"]}}, {"title": "The release", "add": [{"id": "a", "type": "box", "x": 230, "y": 50, "w": 180, "h": 48, "label": "actual 3.0%", "tone": "red", "size": 18}, {"id": "g", "type": "text", "x": 434, "y": 74, "label": "gap +0.3 pts", "tone": "red", "size": 20}, {"id": "d", "type": "text", "x": 350, "y": 296, "label": "unchanged", "tone": "blue", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 366, "label": "The news is 0.3 pts, not 3.0%", "tone": "blue", "size": 20}], "note": "The figure is **3.0%**. The news is not the number 3.0% but the ==0.3 points== above expectations.", "guess": {"ask": "The required return rises 0.1 points. The price?", "choices": ["rises", "falls"], "answer": ["falls"]}}, {"title": "Rate guesses change", "add": [{"id": "a", "type": "box", "x": 230, "y": 50, "w": 180, "h": 48, "label": "actual 3.0%", "size": 18}, {"id": "g", "type": "text", "x": 434, "y": 74, "label": "gap +0.3 pts", "tone": "blue", "size": 20}, {"id": "r", "type": "box", "x": 24, "y": 266, "w": 270, "h": 54, "label": "required return 8.43%", "tone": "red", "size": 18}, {"id": "v", "type": "text", "x": 350, "y": 250, "label": "29,644 won", "tone": "red", "size": 30}, {"id": "d", "type": "text", "x": 350, "y": 296, "label": "−1.2%", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 366, "label": "worry about rates → a bigger divisor", "tone": "blue", "size": 20}], "note": "Hotter inflation makes people expect higher rates for longer. The return investors want goes from 8.33% to **8.43%**, and the price becomes 2,500 ÷ 8.43% = ==29,644 won==.", "guess": {"ask": "Expected 3.0%, released 3.0%. The price?", "choices": ["stays", "falls"], "answer": ["stays"]}}, {"title": "Had 3.0% been expected", "add": [{"id": "e", "type": "box", "x": 24, "y": 50, "w": 180, "h": 48, "label": "expected 3.0%", "size": 18}, {"id": "g", "type": "text", "x": 434, "y": 74, "label": "gap 0", "tone": "blue", "size": 20}, {"id": "r", "type": "box", "x": 24, "y": 266, "w": 270, "h": 54, "label": "required return 8.33%", "size": 18}, {"id": "v", "type": "text", "x": 350, "y": 250, "label": "30,000 won", "tone": "blue", "size": 30}, {"id": "d", "type": "text", "x": 350, "y": 296, "label": "unchanged", "tone": "blue", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 366, "label": "the same 3.0%, but no news", "tone": "blue", "size": 20}], "note": "What if 3.0% had been expected all along? The same 3.0% leaves a gap of zero and no guess to correct. The price ==stays at 30,000==."}, {"title": "Spending surprises", "add": [{"id": "n", "type": "text", "x": 24, "y": 28, "label": "retail sales (month)", "tone": "gray", "size": 18}, {"id": "e", "type": "box", "x": 24, "y": 50, "w": 180, "h": 48, "label": "expected +0.2%", "size": 18}, {"id": "a", "type": "box", "x": 230, "y": 50, "w": 180, "h": 48, "label": "actual +0.8%", "tone": "red", "size": 18}, {"id": "g", "type": "text", "x": 434, "y": 74, "label": "gap +0.6 pts", "tone": "red", "size": 20}, {"id": "p", "type": "box", "x": 24, "y": 180, "w": 270, "h": 54, "label": "yearly profit 2,530", "tone": "red", "size": 18}, {"id": "r", "type": "box", "x": 24, "y": 266, "w": 270, "h": 54, "label": "required return 8.43%", "tone": "red", "size": 18}, {"id": "f", "type": "text", "x": 24, "y": 366, "label": "profit ↑ and rates ↑ cancel out", "tone": "blue", "size": 20}], "note": "Now retail sales grow far more than expected. The profit guess rises to **2,530 won**, but so does the guess about rates. When the two forces cancel out, the price ==does not move==.", "guess": {"ask": "Rates stay put. Good spending news makes the price…", "choices": ["rise", "fall"], "answer": ["rise"]}}, {"title": "If rates stay put", "add": [{"id": "a", "type": "box", "x": 230, "y": 50, "w": 180, "h": 48, "label": "actual +0.8%", "size": 18}, {"id": "g", "type": "text", "x": 434, "y": 74, "label": "gap +0.6 pts", "tone": "blue", "size": 20}, {"id": "r", "type": "box", "x": 24, "y": 266, "w": 270, "h": 54, "label": "required return 8.33%", "size": 18}, {"id": "v", "type": "text", "x": 350, "y": 250, "label": "30,360 won", "tone": "red", "size": 30}, {"id": "d", "type": "text", "x": 350, "y": 296, "label": "+1.2%", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 366, "label": "only the profit force is left", "tone": "blue", "size": 20}], "note": "In a weak economy, with no fear of higher rates, the same news lifts profit alone. The price is ==30,360 won==. The same news lands differently at different times."}]}
```
:::

The upper box of the fraction is profit, the lower one the required return. The red box is what changed this time. The numbers are made up for the example.

```python
def price(profit, required):
    return profit / required

base = 2_500 / 30_000                               # required return 8.33%
cases = [
    ("before the release", 2_500, base),
    ("inflation surprises: worry about rates", 2_500, base + 0.001),
    ("inflation exactly as expected", 2_500, base),
    ("spending surprises: profit and rates up", 2_530, base + 0.001),
    ("spending surprises: rates unchanged", 2_530, base),
]
for name, profit, required in cases:
    p = price(profit, required)
    print(f"{name}: {profit:,} / {required:.2%} = {p:,.0f} won ({p / 30_000 - 1:+.1%})")
```

Output

```text
before the release: 2,500 / 8.33% = 30,000 won (+0.0%)
inflation surprises: worry about rates: 2,500 / 8.43% = 29,644 won (-1.2%)
inflation exactly as expected: 2,500 / 8.33% = 30,000 won (+0.0%)
spending surprises: profit and rates up: 2,530 / 8.43% = 30,000 won (+0.0%)
spending surprises: rates unchanged: 2,530 / 8.33% = 30,360 won (+1.2%)
```

### Which figures, and why?

| Figure | What it measures | Who publishes it, and when | Why it matters |
|---|---|---|---|
| Consumer price index (CPI) | The price of a household's basket | Korea's Ministry of Data and Statistics and the US Bureau of Labor Statistics, monthly | Far from the inflation target, interest rates move |
| PCE price index | The price of everything people in the US buy | US Bureau of Economic Analysis, monthly | The Fed's 2% goal is measured with this one |
| Jobs report | New jobs and the unemployment rate | US Bureau of Labor Statistics, early each month | Jobs are the root of income and spending |
| Retail sales | Sales of shops and restaurants | In the US about 9 working days after the month ends, monthly | Money people really spent |
| Consumer sentiment | What people think of their finances and the economy | Bank of Korea, late each month | A guess at money they will spend |
| Purchasing managers' index (PMI) | Answers from company buyers | Private survey firms, monthly | It is early. Above 50, more of them say things improved than say they got worse |
| Gross domestic product (GDP) | The value of everything newly made | Every quarter | The widest, but it comes late |

If you are new to this, start with **prices and jobs**. Central banks look at these two when they set interest rates, so they move the whole market more often than the rest.

## Why it works

1. Today's share price is what people pay for **their guess about the future**. The guess of 2.7% inflation is already in it.
2. If the figure is 2.7%, there is no reason to change the guess, so nothing happens. If it is 3.0%, the guess has to move by 0.3 points.
3. When inflation is higher than expected, people think, "rates will go higher, or come down later." If safe deposits and bonds pay more, investors want more from shares too. The number you divide by grows, so the price falls.
4. With strong spending or jobs, two forces collide: good for profits, a burden through interest rates. **Which one is stronger** decides whether the same news lifts or lowers prices. "Good news is bad news" means the second force won.

## What this assumes

::: assume
The formula is a simple one in which the same profit is earned forever. Real companies grow, and 0.1 points on interest rates do not pass one for one into the required return. Use it to understand the direction, not to predict a price.
:::

- **Does real data agree?** Andersen and colleagues studied US releases with futures prices at very short intervals. Shares, bonds and exchange rates jumped at the moment of release by how far the figure was from expectations, and shares reacted differently depending on the economy: **in good times they rose on bad news, in recessions they fell on it.** Their reading is that the interest rate force is stronger in good times and the profit force in bad ones.
- **There are other explanations.** Part of the move after a release comes from traders closing positions they had built up beforehand. If other big news came out the same day, the figure may not be the cause at all.

## Where it breaks

- **You can guess the figure and still miss the price.** You would need the direction, the gap to expectations and the strength of both forces. At the moment of release the gap between buying and selling prices widens too.
- **First figures get corrected.** The first US retail sales figure comes quickly because only some companies are asked, and it is revised the next month. A large correction to last month is news as well.
- **Check what it is compared with.** Against a year ago or against last month, the same month's inflation can look very different.
- **The base changes.** In December 2026 Korea moved its consumer price index to a base year of 2025 and updated the items in the basket. To compare with older figures, use the series that has been linked to the new base.
- **Do not hang on one month.** One figure can be noise. See whether the direction lasts about three months and whether other figures tell the same story.

## Compared with

:::: compare
::: col
**An economic release**

- Comes on a set day at a set time
- Has a consensus, so the gap can be measured
- Touches the whole economy
:::
::: col
**A company's earnings**

- Each company has its own date
- Has a consensus too, so the same rule works
- Touches mostly that company and its industry
:::
::::

## Check yourself

::: check
Inflation was expected at 3.2% and came in at 3.0%. That is higher than last month's 2.9%, yet share prices rose. Why?

It is higher than last month but 0.2 points below what was expected. Prices had been set with 3.2% in mind, so they rose as that worry eased.
:::

::: check
Far more jobs were created than expected, and share prices fell. Explain it with the two forces.

It is good news for profits, but it also makes people expect high interest rates for longer. The rise in the required return was stronger than the rise in profits.
:::

::: check
A share earns 2,500 won and the required return is 8.33%. What is it worth, roughly, at 8.53%?

2,500 ÷ 0.0853 = about 29,300 won. The return moved by only 0.2 points, yet the price falls by more than 2%. The number you divide by is small, so a small change goes a long way.
:::

::: check
Without looking: pick the next inflation release and note the consensus, the figure, the gap, and which way the stock index went that day.

If the gap and the index disagree, all the better. Find out whether there was other news, and whether profits or interest rates were the louder story.
:::
