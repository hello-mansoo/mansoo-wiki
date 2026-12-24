---
{
  "title": "Defined Contribution (DC) retirement pension",
  "summary": "Each year the company puts at least a twelfth of your yearly pay into an account in your name; how it is invested, and how it turns out, is up to you."
}
---
## Why bother?

Instead of promising "this much when you retire", what if the company simply put money into your own account every year?

In a Defined Benefit plan (DB, 확정급여형), the company promises the payout and carries the investment risk. If the company is small, or might not last, that promise is a heavy one, and workers lose the thread of the calculation every time they change jobs. A Defined Contribution plan (DC, 확정기여형) changes what is promised. **The company only promises what it will pay in each year, and the moment it pays, the money lands in an account in the worker's name.** From then on, what to invest in and how it turns out belong to the worker.

## Names first

- **Defined Contribution plan (DC, 확정기여형 퇴직연금제도)**: a retirement pension where the company's contribution level is set in advance (Employee Retirement Benefit Security Act, Article 2, item 9).
- **Employer contribution (사용자 부담금)**: the company must pay at least a twelfth of the member's total yearly pay, in cash, into the member's account (Article 20(1)), at least once a year on a regular schedule (Article 20(3)). Late payments carry late interest.
- **Employee contribution (가입자 추가 부담금)**: money the worker adds on their own (Article 20(2)). This money counts for the pension account tax credit; the company's contribution does not.
- **Investment option (운용방법)**: principal-guaranteed products such as deposits, performance-based products such as funds, and so on. The member picks and can switch at least once every half year. The financial company must offer at least three options with different risk and return profiles (Article 21).
- **Balance (잔액)**: everything paid in so far plus investment gains and losses. This is what you get when you leave.

Think of a DC plan as **a piggy bank the company tops up every year**. The company only drops in the agreed amount; whether it sits in a deposit or a fund is your call. If the piggy bank grows or shrinks, that is yours too.

## Where we start

Park Doyun, a made-up worker, joins a company with a DC plan. His pay follows the same path as Kim Haneul's on the DB page: 300, 310, 320, 330, 340 (in 10,000 won). There are no bonuses, so a twelfth of yearly pay is exactly one month's pay.

| Year | Contribution coming in | Return on the balance that year (assumed) |
|---|---|---|
| 1 | 300 | (balance 0) |
| 2 | 310 | +6% |
| 3 | 320 | −10% |
| 4 | 330 | +8% |
| 5 | 340 | +4% |

The contribution arrives once, at each year-end. The balance starts at 0, and Doyun has picked a mixed stock and bond fund.

## Step by step

One rule. **New balance = last balance × (1 + this year's return) + this year's contribution.**

::: sketch
```json
{"caption": "DC: a contribution arrives each year (yellow) and each year's return applies to what is already there (blue)", "kind": "frames", "width": 680, "height": 470, "frames": [{"title": "day one", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Day one · balance 0 (unit: 10,000 won)", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 62, "label": "new = last × (1 + return) + contribution"}, {"id": "ax", "type": "line", "x": 44, "y": 396, "x2": 660, "y2": 396}, {"id": "lg", "type": "text", "x": 24, "y": 448, "label": "blue = last balance × (1 + return), yellow = new money", "size": 18}], "note": "Park Doyun, a made-up worker, joins a company with a DC plan. The account balance is **0**. At each year-end the company pays in a twelfth of that year's total pay (here, one month's pay). Numbers are in 10,000 won.", "guess": {"ask": "What is the balance at the end of year 1?", "choices": ["0", "300", "318"], "answer": ["300"]}}, {"title": "end of year 1", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 1 · return 0%", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 62, "label": "0 + 300 = 300"}, {"id": "c0", "type": "box", "x": 60, "y": 351, "w": 64, "h": 45, "label": "+300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t0", "type": "text", "x": 75.3, "y": 337, "label": "300", "size": 18}, {"id": "y0", "type": "text", "x": 73.8, "y": 414, "label": "yr 1", "size": 18}], "note": "The first contribution of **300** arrives. There was nothing to invest yet, so the return is 0 and the balance is ==300==."}, {"title": "end of year 2 · +6%", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 2 · return +6%", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 62, "label": "300 × 1.06 + 310 = 628"}, {"id": "g1", "type": "box", "x": 144, "y": 348.3, "w": 64, "h": 47.7, "tone": "blue", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 144, "y": 301.8, "w": 64, "h": 46.5, "label": "+310", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t1", "type": "text", "x": 159.3, "y": 287.8, "label": "628", "size": 18}, {"id": "y1", "type": "text", "x": 157.8, "y": 414, "label": "yr 2", "size": 18}], "note": "Last year's 300 grows 6% to 318 (**+18**), and 310 arrives. ==300 × 1.06 + 310 = 628==.", "guess": {"ask": "Year 3 returns −10%. Balance at the end of year 3?", "choices": ["565.2", "885.2", "948"], "answer": ["885.2"]}}, {"title": "end of year 3 · −10%", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 3 · return −10%", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 62, "label": "628 × 0.90 + 320 = 885.2"}, {"id": "g2", "type": "box", "x": 228, "y": 311.2, "w": 64, "h": 84.8, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 228, "y": 263.2, "w": 64, "h": 48, "label": "+320", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t2", "type": "text", "x": 234.7, "y": 249.2, "label": "885.2", "size": 18}, {"id": "y2", "type": "text", "x": 241.8, "y": 414, "label": "yr 3", "size": 18}], "note": "This year is −10%. The 628 shrinks to 565.2 (**−62.8**, the red part). The contribution of 320 still arrives, so the balance is ==885.2==. The company only promised what it pays in."}, {"title": "end of year 4 · +8%", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 4 · return +8%", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 62, "label": "885.2 × 1.08 + 330 = 1,286.0"}, {"id": "g2", "type": "box", "x": 228, "y": 311.2, "w": 64, "h": 84.8, "tone": "blue", "fill": "hachure"}, {"id": "g3", "type": "box", "x": 312, "y": 252.6, "w": 64, "h": 143.4, "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 312, "y": 203.1, "w": 64, "h": 49.5, "label": "+330", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t3", "type": "text", "x": 310.2, "y": 189.1, "label": "1,286.0", "size": 18}, {"id": "y3", "type": "text", "x": 325.8, "y": 414, "label": "yr 4", "size": 18}], "note": "885.2 grows 8% to 956.0 (**+70.8**), and 330 arrives: ==1,286.0==.", "guess": {"ask": "After year 5, compared with a same-pay DB plan (1,700), the balance is…", "choices": ["higher", "lower"], "answer": ["lower"]}}, {"title": "end of year 5 · +4%", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 5 · return +4%", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 62, "label": "1,286.0 × 1.04 + 340 = 1,677.5"}, {"id": "g4", "type": "box", "x": 396, "y": 195.4, "w": 64, "h": 200.6, "tone": "blue", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 396, "y": 144.4, "w": 64, "h": 51, "label": "+340", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t4", "type": "text", "x": 394.2, "y": 130.4, "label": "1,677.5", "size": 18}, {"id": "y4", "type": "text", "x": 409.8, "y": 414, "label": "yr 5", "size": 18}, {"id": "db", "type": "box", "x": 486, "y": 141, "w": 64, "h": 255}, {"id": "tdb", "type": "text", "x": 492.7, "y": 127, "label": "1,700", "size": 18}, {"id": "ydb", "type": "text", "x": 506.8, "y": 414, "label": "DB", "size": 18}], "note": "1,286.0 grows 4% to 1,337.5 (**+51.4**), and 340 arrives: ==1,677.5==. With the same pay, a DB plan would give 340 × 5 = **1,700**, so on this path DC ends 22.5 lower.", "guess": {"ask": "Same returns, but −10% moved to the last year. The final balance is…", "choices": ["higher", "the same", "lower"], "answer": ["lower"]}}, {"title": "same returns, other order", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Only the order changes: 0, +4, +8, +6, −10%", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 62, "label": "1,381.3 × 0.90 + 340 = 1,583.1"}, {"id": "gre", "type": "box", "x": 576, "y": 209.5, "w": 64, "h": 186.5, "tone": "red", "fill": "hachure"}, {"id": "cre", "type": "box", "x": 576, "y": 158.5, "w": 64, "h": 51, "label": "+340", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tre", "type": "text", "x": 574.2, "y": 144.5, "label": "1,583.1", "size": 18}, {"id": "yre", "type": "text", "x": 563.5, "y": 414, "label": "reordered", "size": 18}], "note": "Same five returns, new order: 0, +4, +8, +6, −10%. The balance after year 4 is 1,381.3, and the last year loses **−138.1**, ending at ==1,583.1==. The 10% loss hits when the balance is largest, so the gap is about 94.3."}]}
```
:::

Each column is the balance at a year-end. Blue is last year's balance after this year's return, yellow is the new contribution, and red marks a year with a loss. The number on top is the balance, and the line at the top of the picture is this year's sum.

Let's check the same numbers in code.

```python
# Unit: 10,000 won. Park Doyun is made up. Each year-end a twelfth of that year's pay (= one month's pay) comes in.
wages = [300, 310, 320, 330, 340]
returns = [0.0, 0.06, -0.10, 0.08, 0.04]   # return earned in year k by the balance already there

def run(wages, returns, show=True):
    bal = 0.0
    for k, (w, r) in enumerate(zip(wages, returns), 1):
        gain = bal * r
        bal = bal + gain + w
        if show:
            print(f"year {k}: return {gain:+.1f}, paid in {w}, balance {bal:.1f}")
    return bal

run(wages, returns)
print("DB with the same pay (340 x 5):", 340 * 5)
reordered = [0.0, 0.04, 0.08, 0.06, -0.10]  # the same returns, only the order changes
print("if the drop comes in the last year:", round(run(wages, reordered, show=False), 1))
```

Output

```text
year 1: return +0.0, paid in 300, balance 300.0
year 2: return +18.0, paid in 310, balance 628.0
year 3: return -62.8, paid in 320, balance 885.2
year 4: return +70.8, paid in 330, balance 1286.0
year 5: return +51.4, paid in 340, balance 1677.5
DB with the same pay (340 x 5): 1700
if the drop comes in the last year: 1583.1
```

So where does the balance go when he leaves? If Doyun leaves before 55, it moves to his own Individual Retirement Pension account (IRP, 개인형 퇴직연금) (Article 17(4), applied mutatis mutandis). He can also ask for the products to move as they are, without selling them for cash (Article 20(6) and (7)).

## Why it works

1. Severance pay gives 30 days of wage, roughly one month's pay, for every year worked.
2. A DC plan does not work that month out at the end; it **pays it in every year ahead of time**. That is why the contribution is a twelfth of yearly pay.
3. Money paid in early starts working right away. So the result is each amount paid in, multiplied year after year by the returns that follow.
4. Because the returns multiply, their order changes the result. The same percentage drop costs more when the balance is large (picture (g)).
5. The company's duty ends once it has paid in. Every risk and gain after that goes to the worker.

::: why
A DC plan is a deal: "take it early, at this year's pay, and invest it yourself." What you give up is the DB effect of recounting all your years at your final pay.
:::

## What this assumes

::: assume
The model assumes three things: (1) contributions arrive once, at year-end; (2) a year's return applies only to the balance at the start of that year; (3) there are no fees or taxes. Real companies may pay monthly or quarterly, and every product takes a fee.
:::

- **Real data**: the Ministry of Employment and Labor and the Financial Supervisory Service reported that retirement pensions as a whole returned 6.5% in 2025: DB 3.5%, DC 8.5% and IRP 9.4% (press releases of 2026-05-20 and 2026-08-26). In the same data, the top 10% by return (19.5%) held 84% of their money in performance-based products, while the bottom 10% (0.5%) held 74% in principal-guaranteed ones. That results split widely inside the same plan type, by investment choice, fits the model.
- **A caution**: the same release puts the KOSPI's 2025 rise at 75.6%. That is one year of a big rally, so "more performance-based products, better results" may simply reflect that year's market. In a falling year the order can flip (pictures (d) and (g)).
- **Another explanation**: not all of the gap between the top and bottom 10% is good choosing. Taking more risk may simply have paid off that year. One year cannot separate skill from luck.

## Where it breaks

- **Early withdrawal needs a reason.** Buying a home in your own name when you own none, a rental deposit (once per workplace), medical costs for six months or more of care above 125/1,000 of yearly pay, bankruptcy or personal rehabilitation within the last 5 years, disaster damage, and a few others (Enforcement Decree, Articles 14 and 2).
- **If the company skipped contributions**, it must pay the missing amount plus late interest within 14 days after you leave (Article 20(5)).
- **Risky assets are capped at 70% of each member's reserve** (Enforcement Rule, Article 10(1), item 2). You cannot buy individual stocks directly.
- **If you never choose**, after a set period the money goes into the default option the company has designated (Article 21-3).
- **A drop late in the game**: as picture (g) shows, the same −10% costs more than twice as much when the balance is at its largest (62.8 versus 138.1).

## Compared with

:::: compare
::: col
**DC account**

Money comes in regularly, and you choose where it sits. The return can be negative, and tax waits until you take money out.
:::
::: col
**Bank installment savings**

Money goes in regularly, just the same. But the rate is fixed, so the balance never shrinks, and tax is taken as soon as interest is paid.
:::
::::

Against DB, the fixed side is flipped. DB fixes "what you get"; DC fixes "what goes in". So a DB result depends on one **end value**, the final pay, while a DC result depends on **the whole path** of contributions and returns.

::: fold
**If you know JavaScript**

A DC balance is a `reduce` that folds once per year. The fold mixes in multiplication, so changing the order changes the result. A plain sum doesn't care about order.

```javascript
const wages = [300, 310, 320, 330, 340];
const step = (bal, [w, r]) => bal * (1 + r) + w;          // one fold = one year
const withReturns = (rs) => wages.map((w, i) => [w, rs[i]]);

console.log(withReturns([0, 0.06, -0.10, 0.08, 0.04]).reduce(step, 0).toFixed(1));
console.log(withReturns([0, 0.04, 0.08, 0.06, -0.10]).reduce(step, 0).toFixed(1));
console.log(wages.reduce((a, b) => a + b, 0), [...wages].reverse().reduce((a, b) => a + b, 0));
```

Output

```text
1677.5
1583.1
1600 1600
```
:::

## Check yourself

::: check
Starting from the severance formula, explain why the DC contribution is a twelfth of yearly pay.

Severance gives 30 days of wage, roughly one month's pay, for each year worked. A DC plan pays that month into the account every year in advance, which is a twelfth of a year's pay.
:::

::: check
Pictures (f) and (g) use the same five returns, yet end about 94.3 apart. Why?

Contributions pile up, so the balance keeps growing. A −10% year at a balance of 628 loses 62.8; at 1,381.3 it loses 138.1.
:::

::: check
Rebuild it without looking. 100 arrives at the end of each of three years, and the return is +10% in year 2 and +10% in year 3. What is the balance at the end of year 3?

Year 1: 100 → year 2: 100 × 1.1 + 100 = 210 → year 3: 210 × 1.1 + 100 = 331.
:::
