---
{
  "title": "Fee drag",
  "summary": "A fee taken each year in proportion to the balance compounds over 30 years, so even a small difference grows large."
}
---
## Why bother?

A fee of 0.3% a year or 1.0% a year: only 0.7 percentage points apart. Is it worth caring about?

For one year, on 10,000,000 won, that is 30,000 won against 100,000 won, a 70,000-won difference. But a fee is not paid once and done: **as long as there is a balance, a fixed share of it comes off every year**. On money invested for 30 years, like a pension, that repetition compounds and changes the result a lot. You cannot choose your returns, but the fee is one of the few numbers you can choose.

## Names first

- **Fee rate**: the share of the balance taken every year. In a retirement pension it combines the financial company's administration and custody fees with the fees of products such as funds. The law requires financial companies to set fees reasonably, taking investment results and the like into account (Employee Retirement Benefit Security Act art. 29-2).
- **Total cost ratio**: the fees paid over a year as a share of the balance. It is disclosed for comparison by financial company (Enforcement Rules of the Retirement Pension Supervisory Regulation art. 7).
- **Net return**: the return after fees. Here it is simplified to "return − fee rate".
- **Compounding**: multiplying each year's grown balance by the rate again. That is why a small difference in rate grows as the multiplication repeats.

As an analogy, a fee is a small hole in the bottom of a bucket. The hole stays the same size, but the more water there is and the longer you leave it, the more leaks out.

## Step by step

Assume the return before fees is 5% every year for 30 years, and only the fee differs: 0.3% or 1.0% (unit: 10,000 won). First, 10,000,000 won put in once.

::: sketch
```json
{"caption": "1,000 invested once for 30 years: the gap (red) between a 0.3% and a 1.0% fee grows faster and faster (10,000 won)", "kind": "frames", "width": 700, "height": 340, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Start · both 1,000", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "the return before fees is 5% every year for both", "size": 20}, {"id": "la", "type": "text", "x": 24, "y": 146, "label": "fee 0.3%", "size": 20}, {"id": "lb", "type": "text", "x": 24, "y": 226, "label": "fee 1.0%", "size": 20}, {"id": "ba", "type": "box", "x": 160, "y": 120, "w": 110, "h": 52, "tone": "blue", "fill": "hachure"}, {"id": "bb", "type": "box", "x": 160, "y": 200, "w": 110, "h": 52, "tone": "blue", "fill": "hachure"}, {"id": "va", "type": "text", "x": 280, "y": 146, "label": "1,000", "size": 20}, {"id": "vb", "type": "text", "x": 280, "y": 226, "label": "1,000", "size": 20}], "note": "Invest 1,000 once and leave it for 30 years. The return before fees is **5%** every year for both; only the fee differs, 0.3% or 1.0%. So the balances actually grow by 4.7% and 4.0% a year.", "guess": {"ask": "After 10 years, how much more does the 0.3% one have?", "choices": ["0.7%", "6.9%", "70%"], "answer": ["6.9%"]}}, {"title": "10 years", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "After 10 years", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "gap 103 = 6.9% more than the 1.0% one", "size": 20}, {"id": "ba", "type": "box", "x": 160, "y": 120, "w": 162.8, "h": 52, "tone": "blue", "fill": "hachure"}, {"id": "bb", "type": "box", "x": 160, "y": 200, "w": 162.8, "h": 52, "tone": "blue", "fill": "hachure"}, {"id": "va", "type": "text", "x": 344.1, "y": 146, "label": "1,583", "size": 20}, {"id": "vb", "type": "text", "x": 332.8, "y": 226, "label": "1,480", "size": 20}, {"id": "gap", "type": "box", "x": 322.8, "y": 120, "w": 11.3, "h": 52, "tone": "red", "fill": "hachure"}, {"id": "gl", "type": "line", "x": 322.8, "y": 112, "x2": 322.8, "y2": 260, "tone": "red"}], "note": "After 10 years: 1,583 and 1,480. The gap (red) is ==103==, or 6.9%. A 0.7-point difference per year has become about 7% in 10 years."}, {"title": "20 years", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "After 20 years", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "gap 315 = 14.4% more than the 1.0% one", "size": 20}, {"id": "ba", "type": "box", "x": 160, "y": 120, "w": 241, "h": 52, "tone": "blue", "fill": "hachure"}, {"id": "bb", "type": "box", "x": 160, "y": 200, "w": 241, "h": 52, "tone": "blue", "fill": "hachure"}, {"id": "va", "type": "text", "x": 445.6, "y": 146, "label": "2,506", "size": 20}, {"id": "vb", "type": "text", "x": 411, "y": 226, "label": "2,191", "size": 20}, {"id": "gap", "type": "box", "x": 401, "y": 120, "w": 34.6, "h": 52, "tone": "red", "fill": "hachure"}, {"id": "gl", "type": "line", "x": 401, "y": 112, "x2": 401, "y2": 260, "tone": "red"}], "note": "After 20 years: 2,506 and 2,191. The gap is ==315==, about three times the 10-year gap. As a ratio, 14.4%.", "guess": {"ask": "After 30 years, the ratio gap is…", "choices": ["21.0%", "22.3%"], "answer": ["22.3%"]}}, {"title": "30 years", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "After 30 years", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "gap 723 = 22.3% more than the 1.0% one", "size": 20}, {"id": "ba", "type": "box", "x": 160, "y": 120, "w": 356.8, "h": 52, "tone": "blue", "fill": "hachure"}, {"id": "bb", "type": "box", "x": 160, "y": 200, "w": 356.8, "h": 52, "tone": "blue", "fill": "hachure"}, {"id": "va", "type": "text", "x": 606.3, "y": 146, "label": "3,966", "size": 20}, {"id": "vb", "type": "text", "x": 526.8, "y": 226, "label": "3,243", "size": 20}, {"id": "gap", "type": "box", "x": 516.8, "y": 120, "w": 79.5, "h": 52, "tone": "red", "fill": "hachure"}, {"id": "gl", "type": "line", "x": 516.8, "y": 112, "x2": 516.8, "y2": 260, "tone": "red"}], "note": "After 30 years: 3,966 and 3,243. The gap is ==723==, or **22.3%**. That is more than 0.7 × 30 = 21%, because the gap is multiplied, not added."}, {"title": "how the gap grows", "remove": ["la", "lb", "ba", "bb", "va", "vb", "gap", "gl"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Just the gaps", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "each decade the gap grows by more", "size": 20}, {"id": "gr0", "type": "text", "x": 24, "y": 126, "label": "10 years", "size": 20}, {"id": "g0", "type": "box", "x": 160, "y": 100, "w": 56.5, "h": 52, "tone": "red", "fill": "hachure"}, {"id": "gv0", "type": "text", "x": 226.5, "y": 126, "label": "103", "size": 20}, {"id": "gr1", "type": "text", "x": 24, "y": 198, "label": "20 years", "size": 20}, {"id": "g1", "type": "box", "x": 160, "y": 172, "w": 173, "h": 52, "tone": "red", "fill": "hachure"}, {"id": "gv1", "type": "text", "x": 343, "y": 198, "label": "315", "size": 20}, {"id": "gr2", "type": "text", "x": 24, "y": 270, "label": "30 years", "size": 20}, {"id": "g2", "type": "box", "x": 160, "y": 244, "w": 397.7, "h": 52, "tone": "red", "fill": "hachure"}, {"id": "gv2", "type": "text", "x": 567.7, "y": 270, "label": "723", "size": 20}], "note": "Lined up, the gaps are 103 at 10 years → 315 at 20 → ==723== at 30. Each decade adds more than the last: 103, then 212, then 408. The longer the horizon, the more the fee changes the result."}]}
```
:::

The top bar is the balance with a 0.3% fee, the bottom one with 1.0%. The red piece is the difference between them. The last picture lines up just that difference every 10 years.

Let's compute it in code, including paying in 3,000,000 won every year.

```python
# Unit: 10,000 won. A made-up example. Assume the return before fees is a constant 5% a year for 30 years.
# The fee comes off in proportion to the balance every year, so simplify growth to 'return - fee rate'.
for fee in (0.003, 0.010):
    net = 0.05 - fee
    lump = 1000 * (1 + net) ** 30        # 1,000 put in once at the start
    bal = 0.0
    for _ in range(30):                  # 300 put in at the end of every year
        bal = bal * (1 + net) + 300
    print(f"fee {fee:.1%}: 1,000 once -> {lump:,.0f} / 300 a year -> {bal:,.0f}")

for years in (10, 20, 30):
    print(f"after {years} years the 0.3% one has {(1.047 / 1.040) ** years - 1:.1%} more than the 1.0% one")
```

Output

```text
fee 0.3%: 1,000 once -> 3,966 / 300 a year -> 18,935
fee 1.0%: 1,000 once -> 3,243 / 300 a year -> 16,825
after 10 years the 0.3% one has 6.9% more than the 1.0% one
after 20 years the 0.3% one has 14.4% more than the 1.0% one
after 30 years the 0.3% one has 22.3% more than the 1.0% one
```

With 10,000,000 won put in once, the gap after 30 years is 7,230,000 won; with 3,000,000 won a year, 90,000,000 won in all, the gap is about 21,090,000 won.

## Why it works

1. Each year the balance is multiplied by (1 + net return).
2. So the ratio between the two accounts widens by 1.047 ÷ 1.040 ≈ 1.0067 every year.
3. That ratio is multiplied 30 times, so the gap grows exponentially with time. That is how 0.7 percentage points (1.0% minus 0.3%) becomes 22.3% after 30 years.

::: assume
This calculation assumes the return before fees is 5% in every one of the 30 years, and that the fee can be subtracted as "return − fee rate". Computing the fee by multiplying instead, "balance × (1 + 5%) × (1 − fee rate)", gives 3,949 and 3,197 for 10,000,000 won put in once. Slightly different from the subtraction shortcut, but the conclusion is the same. Real returns vary year to year and can be negative, but the fee comes off in proportion to the balance whether you gain or lose, so the effect of a fee difference remains almost regardless of the path of returns. The Ministry of Employment and Labor and the Financial Supervisory Service publish cost comparisons by company and product every year; the 0.3% and 1.0% here are assumptions chosen for comparison, not any product's figures. Another explanation also needs checking: if a higher-fee product steadily earned that much more before fees, the gap would shrink or reverse. There is just no guarantee that happens every year.
:::

## Where it breaks

- **A higher fee does not guarantee a higher return.** For a higher fee to pay off, the return before fees has to be that much higher every year.
- **Principal-guaranteed products such as deposits** carry no fund fees, but account fees can still apply. Add product fees and account fees together.
- **Over short periods** the gap is small: 6.9% over 10 years, 22.3% over 30. The longer the horizon, the more the fee matters.

## Check yourself

::: check
Why does a 0.7-point fee difference become 22.3% after 30 years, not 0.7 × 30 = 21%? Explain it in your own words.

Because the difference is multiplied each year, not added. A ratio that widens by 1.047 ÷ 1.040 each year is multiplied 30 times and becomes 1.223.
:::

::: check
Rebuild it without looking. Write code that invests 10,000,000 won for 20 years at a 6% return with fees of 0.5% and 1.5%, and say which ends up larger and by what ratio.

Compare `1000 * 1.055 ** 20` with `1000 * 1.045 ** 20`. The 0.5% one is larger by (1.055 ÷ 1.045) to the 20th power − 1 ≈ 21.0%.
:::
