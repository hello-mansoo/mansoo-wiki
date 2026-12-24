---
{
  "title": "Compound interest and present value",
  "summary": "Interest earns interest, so money grows by multiplication; divide the same way and you get what future money is worth today."
}
---
## Why bother?

If you had to choose between "₩1,000,000 now" and "₩1,200,000 in 4 years", which would you take?

₩1,200,000 is the bigger number. But ₩1,000,000 put in the bank today will have grown by the time 4 years pass. So to compare the two you have to **move them to the same point in time**: both to 4 years from now, or both to today.

The rule that moves money into the future is compound interest. Running the same rule backwards to bring future money to today gives present value. Loan interest, pensions, bond prices and stock valuation all stand on these two rules.

## Names first

- **Principal**: the money you first deposit or borrow.
- **Interest rate**: the share of the principal paid as interest per period. Here it's 5% a year, or 0.05 as a decimal.
- **Simple interest**: interest is always paid on the original principal only.
- **Compound interest**: interest already paid joins the principal for the next period and earns interest too. That's "interest on interest".
- **Future value (FV)**: what money today becomes after growing for a set time. Multiply the principal by (1 + rate) once per year.
- **Present value (PV)**: future money converted into today's money. Divide the future amount by (1 + rate) once per year.
- **Discount rate**: the rate you divide by when finding a present value. It's the return you could have earned with the money: its opportunity cost.
- **Effective annual rate**: when interest compounds several times a year, how much the money actually grows over one year.

Compounding is like a **snowball**. The more it rolls, the bigger its surface, so each turn picks up more snow. Present value plays that film in reverse and asks, "how big was it at the start?"

## Where we start

- Principal: **₩1,000,000**
- Interest rate: **5%** a year, paid once at each year end
- Time: 4 years. Taxes and fees are left out

| Year | Interest this year | Balance | With simple interest |
|---|---|---|---|
| 0 | - | 1,000,000 | 1,000,000 |

## Step by step

One rule: **at each year end, take 5% of the balance at that moment and add it to the balance.** With simple interest the interest would always be ₩50,000.

::: sketch
```json
{"caption": "₩1,000,000 at 5% compounded for 4 years: each year's interest, then present value by winding it back", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "year 0: principal", "add": [{"id": "head", "type": "text", "x": 24, "y": 22, "label": "Forward: × 1.05 each year (compounding)", "tone": "mute", "size": 18}, {"id": "base", "type": "line", "x": 30, "y": 368, "x2": 626, "y2": 368}, {"id": "y0", "type": "text", "x": 50, "y": 394, "label": "year 0", "size": 18}, {"id": "y1", "type": "text", "x": 170, "y": 394, "label": "year 1", "size": 18}, {"id": "y2", "type": "text", "x": 290, "y": 394, "label": "year 2", "size": 18}, {"id": "y3", "type": "text", "x": 410, "y": 394, "label": "year 3", "size": 18}, {"id": "y4", "type": "text", "x": 530, "y": 394, "label": "year 4", "size": 18}, {"id": "b0", "type": "box", "x": 26, "y": 46, "w": 108, "h": 40, "label": "1,000,000", "tone": "red", "size": 18}], "note": "We deposit **₩1,000,000** at 5% a year. At each year end, 5% of the balance at that time is added as interest. Taxes and fees are left out.", "guess": {"ask": "Interest after 1 year?", "choices": ["₩50,000", "₩52,500", "₩55,000"], "answer": ["₩50,000"]}}, {"title": "after 1 year", "add": [{"id": "b0", "type": "box", "x": 26, "y": 46, "w": 108, "h": 40, "label": "1,000,000", "size": 18}, {"id": "b1", "type": "box", "x": 146, "y": 46, "w": 108, "h": 40, "label": "1,050,000", "tone": "red", "size": 18}, {"id": "x1", "type": "text", "x": 116, "y": 108, "label": "× 1.05", "tone": "mute", "size": 18}, {"id": "s1", "type": "box", "x": 172, "y": 224.6, "w": 56, "h": 143.4, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 169.1, "y": 210.6, "label": "50,000", "size": 18}], "note": "Year 1 interest is 1,000,000 × 0.05 = ==₩50,000==. So far interest is paid on the principal only, exactly like simple interest. The balance is ₩1,050,000.", "guess": {"ask": "Interest in year 2?", "choices": ["₩50,000", "₩52,500", "₩100,000"], "answer": ["₩52,500"]}}, {"title": "after 2 years: interest on interest", "add": [{"id": "l1", "type": "text", "x": 24, "y": 146, "label": "blue = principal's share 50k", "tone": "blue", "size": 18}, {"id": "l2", "type": "text", "x": 340, "y": 146, "label": "red = interest on interest", "tone": "red", "size": 18}, {"id": "b1", "type": "box", "x": 146, "y": 46, "w": 108, "h": 40, "label": "1,050,000", "size": 18}, {"id": "b2", "type": "box", "x": 266, "y": 46, "w": 108, "h": 40, "label": "1,102,500", "tone": "red", "size": 18}, {"id": "x2", "type": "text", "x": 236, "y": 108, "label": "× 1.05", "tone": "mute", "size": 18}, {"id": "s2", "type": "box", "x": 292, "y": 224.6, "w": 56, "h": 143.4, "tone": "blue", "fill": "hachure"}, {"id": "e2", "type": "box", "x": 292, "y": 217.4, "w": 56, "h": 7.2, "tone": "red", "fill": "solid"}, {"id": "v2", "type": "text", "x": 289.1, "y": 203.4, "label": "52,500", "size": 18}], "note": "In year 2 the 5% applies to the whole ₩1,050,000, so interest is **₩52,500**: the principal's ₩50,000 plus ==₩2,500== earned by last year's ₩50,000 of interest."}, {"title": "after 3 years", "add": [{"id": "b2", "type": "box", "x": 266, "y": 46, "w": 108, "h": 40, "label": "1,102,500", "size": 18}, {"id": "b3", "type": "box", "x": 386, "y": 46, "w": 108, "h": 40, "label": "1,157,625", "tone": "red", "size": 18}, {"id": "x3", "type": "text", "x": 356, "y": 108, "label": "× 1.05", "tone": "mute", "size": 18}, {"id": "s3", "type": "box", "x": 412, "y": 224.6, "w": 56, "h": 143.4, "tone": "blue", "fill": "hachure"}, {"id": "e3", "type": "box", "x": 412, "y": 209.9, "w": 56, "h": 14.7, "tone": "red", "fill": "solid"}, {"id": "v3", "type": "text", "x": 409.1, "y": 195.9, "label": "55,125", "size": 18}], "note": "Year 3 interest is 1,102,500 × 0.05 = **₩55,125**. The red part (interest on interest) grew from ₩2,500 to ==₩5,125==.", "guess": {"ask": "Year 4's red part (interest on interest)?", "choices": ["₩5,125", "₩7,881.25", "₩10,250"], "answer": ["₩7,881.25"]}}, {"title": "after 4 years", "add": [{"id": "b3", "type": "box", "x": 386, "y": 46, "w": 108, "h": 40, "label": "1,157,625", "size": 18}, {"id": "b4", "type": "box", "x": 506, "y": 46, "w": 108, "h": 40, "label": "1,215,506", "tone": "red", "size": 18}, {"id": "x4", "type": "text", "x": 476, "y": 108, "label": "× 1.05", "tone": "mute", "size": 18}, {"id": "s4", "type": "box", "x": 532, "y": 224.6, "w": 56, "h": 143.4, "tone": "blue", "fill": "hachure"}, {"id": "e4", "type": "box", "x": 532, "y": 202, "w": 56, "h": 22.6, "tone": "red", "fill": "solid"}, {"id": "v4", "type": "text", "x": 515, "y": 188, "label": "57,881.25", "size": 18}], "note": "Year 4 interest is **₩57,881.25** and the balance is ==₩1,215,506.25==. Simple interest would give ₩1,200,000, so compounding added ₩15,506.25, the sum of the red parts.", "guess": {"ask": "₩1,000,000 in 4 years, in today's money?", "choices": ["less than ₩1M", "exactly ₩1M", "more than ₩1M"], "answer": ["less than ₩1M"]}}, {"title": "backward: ₩1,000,000 in 4 years", "remove": ["base", "l1", "l2", "x1", "s1", "v1", "x2", "s2", "e2", "v2", "x3", "s3", "e3", "v3", "x4", "s4", "e4", "v4"], "add": [{"id": "head", "type": "text", "x": 24, "y": 22, "label": "Backward: ÷ 1.05 each year (discounting)", "tone": "mute", "size": 18}, {"id": "b0", "type": "box", "x": 26, "y": 46, "w": 108, "h": 40, "label": "1,000,000", "tone": "mute", "size": 18}, {"id": "b1", "type": "box", "x": 146, "y": 46, "w": 108, "h": 40, "label": "1,050,000", "tone": "mute", "size": 18}, {"id": "b2", "type": "box", "x": 266, "y": 46, "w": 108, "h": 40, "label": "1,102,500", "tone": "mute", "size": 18}, {"id": "b3", "type": "box", "x": 386, "y": 46, "w": 108, "h": 40, "label": "1,157,625", "tone": "mute", "size": 18}, {"id": "b4", "type": "box", "x": 506, "y": 46, "w": 108, "h": 40, "label": "1,215,506", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 24, "y": 148, "label": "₩1,000,000 in 4 years", "tone": "blue", "size": 18}, {"id": "p4", "type": "box", "x": 506, "y": 172, "w": 108, "h": 40, "label": "1,000,000", "tone": "red", "size": 18}], "note": "Now run it backwards. What is **₩1,000,000** received 4 years from now worth today? Going forward was × 1.05, so going back is ==÷ 1.05==."}, {"title": "back to years 3 and 2", "add": [{"id": "p4", "type": "box", "x": 506, "y": 172, "w": 108, "h": 40, "label": "1,000,000", "tone": "blue", "size": 18}, {"id": "p3", "type": "box", "x": 386, "y": 172, "w": 108, "h": 40, "label": "952,380.95", "tone": "red", "size": 18}, {"id": "d3", "type": "text", "x": 474, "y": 234, "label": "÷ 1.05", "tone": "mute", "size": 18}, {"id": "p2", "type": "box", "x": 266, "y": 172, "w": 108, "h": 40, "label": "907,029.48", "tone": "red", "size": 18}, {"id": "d2", "type": "text", "x": 354, "y": 234, "label": "÷ 1.05", "tone": "mute", "size": 18}], "note": "Each year back, divide by 1.05: **₩952,380.95** three years out, **₩907,029.48** two years out. Invest either at 5% and it grows back to ₩1,000,000.", "guess": {"ask": "Wound back to today, roughly?", "choices": ["about ₩780k", "about ₩820k", "about ₩950k"], "answer": ["about ₩820k"]}}, {"title": "today's value", "add": [{"id": "p3", "type": "box", "x": 386, "y": 172, "w": 108, "h": 40, "label": "952,380.95", "tone": "blue", "size": 18}, {"id": "p2", "type": "box", "x": 266, "y": 172, "w": 108, "h": 40, "label": "907,029.48", "tone": "blue", "size": 18}, {"id": "p1", "type": "box", "x": 146, "y": 172, "w": 108, "h": 40, "label": "863,837.60", "tone": "red", "size": 18}, {"id": "d1", "type": "text", "x": 234, "y": 234, "label": "÷ 1.05", "tone": "mute", "size": 18}, {"id": "p0", "type": "box", "x": 26, "y": 172, "w": 108, "h": 40, "label": "822,702.47", "tone": "red", "size": 18}, {"id": "d0", "type": "text", "x": 114, "y": 234, "label": "÷ 1.05", "tone": "mute", "size": 18}], "note": "Two more divisions: ₩863,837.60 one year out and ==₩822,702.47 today==. ₩1,000,000 in 4 years is worth about ₩822,700 now. That's its **present value**."}, {"title": "the opening question", "add": [{"id": "p0", "type": "box", "x": 26, "y": 172, "w": 108, "h": 40, "label": "822,702.47", "tone": "blue", "size": 18}, {"id": "p1", "type": "box", "x": 146, "y": 172, "w": 108, "h": 40, "label": "863,837.60", "tone": "blue", "size": 18}, {"id": "r2", "type": "text", "x": 24, "y": 284, "label": "₩1,200,000 in 4 years", "tone": "red", "size": 18}, {"id": "q4", "type": "box", "x": 506, "y": 306, "w": 108, "h": 40, "label": "1,200,000", "tone": "red", "size": 18}, {"id": "q0", "type": "box", "x": 26, "y": 306, "w": 108, "h": 40, "label": "987,242.97", "tone": "red", "size": 18}, {"id": "qa", "type": "arrow", "x": 500, "y": 326, "x2": 140, "y2": 326, "label": "÷ 1.05⁴", "tone": "red", "size": 18}], "note": "The opening question: ₩1,000,000 now or ₩1,200,000 in 4 years. Divide ₩1,200,000 by 1.05 four times: ==₩987,242.97==, so **₩1,000,000 today is a bit more**, as long as you can earn 5% a year."}]}
```
:::

The boxes in the top row are the balance at each year end, and the red box is the value that just changed. The bars below are each year's interest: the blue part is the ₩50,000 earned by the principal, the red part is interest earned by interest piled up so far. The later frames run the same rule backwards.

Let's check the same arithmetic in code. `**` means "to the power of", and `math.log` is the natural logarithm.

```python
import math
from decimal import Decimal

principal, r = 1_000_000, 0.05
balance = principal
for year in range(1, 5):
    interest = balance * r
    balance += interest
    print(f"year {year}: interest {interest:,.2f} balance {balance:,.2f} simple would be {principal * (1 + r * year):,.0f}")

print(f"present value of 1,000,000 in 4 years: {1_000_000 / (1 + r) ** 4:,.2f}")
print(f"present value of 1,200,000 in 4 years: {1_200_000 / (1 + r) ** 4:,.2f}")
print(f"years to double: exactly {math.log(2) / math.log(1 + r):.2f}, rule of 72 {72 / 5:.1f}")
print(f"effective annual rate of 5% compounded monthly: {(1 + r / 12) ** 12 - 1:.4%}")
print("float :", 1_000_000 * 1.05 ** 4)
print("Decimal:", Decimal(1_000_000) * Decimal("1.05") ** 4)
```

Output

```text
year 1: interest 50,000.00 balance 1,050,000.00 simple would be 1,050,000
year 2: interest 52,500.00 balance 1,102,500.00 simple would be 1,100,000
year 3: interest 55,125.00 balance 1,157,625.00 simple would be 1,150,000
year 4: interest 57,881.25 balance 1,215,506.25 simple would be 1,200,000
present value of 1,000,000 in 4 years: 822,702.47
present value of 1,200,000 in 4 years: 987,242.97
years to double: exactly 14.21, rule of 72 14.4
effective annual rate of 5% compounded monthly: 5.1162%
float : 1215506.2500000002
Decimal: 1215506.25000000
```

That answers the opening question. ₩1,200,000 in 4 years is worth about ₩987,000 today, so if you can earn 5% a year, ₩1,000,000 now is slightly better.

## Why it works

1. **Why multiplication?** Each year you add "5% of the balance", so the new balance = balance × 1.05. Multiplying by the same number every year means after n years you've multiplied by 1.05 n times. For 4 years that's 1,000,000 × 1.05⁴.
2. **Why does the gap widen faster and faster?** The base that earns interest (the balance) grows each year, so the interest grows too. Simple interest adds, giving a straight line; compound interest multiplies, giving a curve that keeps getting steeper (an exponential curve). The red parts of the bars growing 2,500 → 5,125 → 7,881.25 are exactly that.
3. **Why is present value a division?** It asks for the X that becomes ₩1,000,000 after 4 years at 5%. Solve X × 1.05⁴ = 1,000,000 for X and you get a division.
4. **The rule of 72**: the exact number of years to double is "the natural log of 2 ÷ the natural log of (1 + rate)". The natural log of 2 is about 0.693, and for small rates the natural log of (1 + rate) is almost the rate itself. So "69.3 ÷ rate in %" is an approximation. People use 72 because it divides evenly by many numbers and the error is small at ordinary rates. At 5% it gives 14.4 years, close to the exact 14.21.
5. **More frequent compounding**: monthly compounding adds 0.4167% (5% ÷ 12) every month. The effective annual rate is 5.1162%, a little above 5% compounded yearly, because interest joins the principal sooner and starts earning sooner.

::: why
Compound interest and present value read the same equation from opposite ends: future value = present value × (1 + rate)^years. Missing the left side, you multiply; missing the right side, you divide.
:::

## What this assumes

::: assume
This calculation assumes four things: the rate stays at 5% for all 4 years; no interest is withdrawn, it's all reinvested; there are no taxes or fees; and there's no risk of not being paid back. Break any one and the result changes.
:::

**Does real data agree?**

- **The math is certain; the inputs aren't.** The compound interest formula is arithmetic, so it can't be wrong. If the rate is promised and every bit of interest is reinvested, the balance grows exactly as in the table, before tax. What's uncertain is future interest rates and discount rates. The same future money has a very different present value at a 5% discount rate than at 10%.
- **Negative rates**: some countries have had policy rates below zero. Then future money comes out worth more than money today, the opposite of intuition.

**Another explanation: people don't discount like this.** The formula discounts by the same ratio every year. That's called exponential discounting. But behavioral economics studies report that people are very impatient between "now and a week from now" and quite patient between "a year from now and a year and a week from now". David Laibson (1997) modeled this as hyperbolic discounting and linked it to under-saving. So the present value formula is a rule for the market value of money, not a model of how people feel.

## Where it breaks

- **Very long horizons**: at a 5% discount rate, ₩1,000,000 fifty years out is worth ₩87,204 today, under ₩100,000. At 10% it's ₩8,519. The value of the far future (climate, pensions) can shrink to almost nothing or stay large depending on one discount rate, which is why the rate itself is argued over.
- **Rates that change every year**: instead of 1.05⁴, multiply each year's own (1 + rate) in turn. Multiplying the average rate four times gives a slightly different answer.
- **Losses compound too**: after losing 50% you need to gain 100% to get back to where you started. The multiplication rule applies to losses just the same.
- **Floating point**: 1.05 can't be stored exactly in binary, so the last digits drift, as in 1,215,506.2500000002. For money, use Decimal, or work in whole won with a fixed rounding rule.

## Compared with

:::: compare
::: col
**Simple interest**

Interest is always paid on the original principal. It grows by the same ₩50,000 every year, reaching ₩1,200,000 after 4 years. On a graph it's a straight line.
:::
::: col
**Compound interest**

Interest is paid on the whole balance so far. It grows 50,000 → 52,500 → 55,125 → 57,881.25, reaching ₩1,215,506.25 after 4 years. On a graph it's a curve that keeps getting steeper.
:::
::::

It also resembles raising a number to a power, as in the algorithms pages. Compounding multiplies the same number again and again, so an n-year calculation can be sped up by divide and conquer (1.05⁴ = (1.05²)²). But when you need to show the balance every year, like a bank book, a plain loop over the years is easier to read.

::: fold
**If you know JavaScript**

JavaScript's numbers are the same IEEE 754 doubles as Python's float, so the same calculation drifts the same way. The difference: Python has `decimal` in its standard library, while JavaScript has no standard Decimal type. So you round to whole won every year, or use a library.

```javascript
const r = 0.05;
console.log(1000000 * (1 + r) ** 4);             // binary floating point: the last digits drift
let won = 1000000;                               // whole won, rounded every year
for (let year = 1; year <= 4; year++) won = Math.round(won * (1 + r));
console.log(won);
```

Output

```text
1215506.2500000002
1215506
```
:::

## Check yourself

::: check
Explain, using the words "interest on interest", why year 2's interest is ₩52,500 and not ₩50,000.

Year 1's ₩50,000 of interest joins the principal, so in year 2 the 5% applies to all ₩1,050,000. That's the principal's ₩50,000 plus 5% of last year's ₩50,000, which is ₩2,500.
:::

::: check
Without looking: at a 10% discount rate, what is ₩1,210,000 received in 2 years worth today?

1,210,000 ÷ 1.1 ÷ 1.1 = ₩1,000,000. ₩1,000,000 today at 10% becomes ₩1,100,000 and then ₩1,210,000 after 2 years.
:::

::: check
If the discount rate rises, what happens to the present value of the same future money? And why does money further in the future change more?

The divisor (1 + discount rate) gets bigger, so the present value falls. You divide by it once per year, so the effect piles up more for money further away.
:::

::: check
At 6% a year, how many years to double by the rule of 72? Compare with the exact value.

72 ÷ 6 = 12 years. Exactly, it's the natural log of 2 ÷ the natural log of 1.06 ≈ 11.9 years, almost the same.
:::
