---
{
  "title": "Debt cycle and financial instability",
  "summary": "In good times debt lifts asset prices and spending; once it can't be repaid, it drags them down together."
}
---
## Why bother?

Debt isn't bad. It lets us buy homes, build factories and spend future income today. So why do financial crises always seem to arrive "out of nowhere"?

Growing debt feeds itself. Borrowed money pushes up asset prices, and higher asset prices become collateral for more debt. When the loop turns around, falling asset prices, recalled loans and falling spending amplify each other. Seeing this cycle also explains why supervisors make banks hold *more* capital in booms.

## Names first

- **Leverage**: adding debt to your own money to buy a bigger asset. Gains and losses both get bigger.
- **Deleveraging**: paying debt down. When everyone does it at once, spending drops all at once.
- **Debt-deflation**: Irving Fisher's (1933) explanation of the Great Depression. With heavy debts, falling prices make the real burden of debt bigger, and the more people sell assets to repay, the further prices fall.
- **Financial instability hypothesis**: Hyman Minsky's explanation. The longer a calm period lasts, the riskier the ways of paying back debt become, so instability grows from within. He sorted borrowers into three kinds.
  - **Hedge finance**: the cash you earn pays both interest and principal.
  - **Speculative finance**: you can pay interest but not principal, so you must borrow again at every maturity (roll over).
  - **Ponzi finance**: you can't even pay the interest, so you must borrow more or sell assets.
- **Credit-to-GDP gap**: how many points private debt divided by gross domestic product (GDP) sits above its long-run trend. The Bank for International Settlements (BIS) publishes it as an early-warning indicator for crises.

Think of **a bicycle**. Hedge is pedaling on your own; speculative is needing someone to keep pushing from behind (rolling over); Ponzi is needing an ever-harder push just to stay upright.

## Step by step

A company earns 10 (in units of 100 million won) of cash every year and repays principal over 20 years. It starts with debt of 100 at a 5% rate. Events arrive one by one: debt grows in a boom, the rate rises, and finally it spreads to the whole economy.

::: sketch
```json
{"caption": "The debt cycle step by step: one firm slides hedge → speculative → Ponzi, then the economy-wide loop (illustrative)", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "Start: hedge", "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "debt 100 · rate 5%", "size": 22}, {"id": "inc", "type": "box", "x": 24, "y": 244, "w": 152, "h": 140, "label": "earns 10", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "bi", "type": "box", "x": 186, "y": 314, "w": 152, "h": 70, "label": "interest 5", "fill": "hachure", "size": 19}, {"id": "bp", "type": "box", "x": 186, "y": 244, "w": 152, "h": 70, "label": "principal 5", "size": 19}, {"id": "lim", "type": "line", "x": 10, "y": 244, "x2": 352, "y2": 244, "tone": "gray"}, {"id": "base", "type": "line", "x": 10, "y": 384, "x2": 352, "y2": 384}, {"id": "lad0", "type": "box", "x": 370, "y": 100, "w": 92, "h": 56, "label": "hedge", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sid0", "type": "text", "x": 472, "y": 128, "label": "pays it all", "tone": "red", "size": 18}, {"id": "lad1", "type": "box", "x": 370, "y": 192, "w": 92, "h": 56, "label": "specul.", "size": 20}, {"id": "sid1", "type": "text", "x": 472, "y": 220, "label": "interest only", "tone": "gray", "size": 18}, {"id": "la1", "type": "arrow", "x": 416, "y": 158, "x2": 416, "y2": 190, "tone": "gray"}, {"id": "lad2", "type": "box", "x": 370, "y": 284, "w": 92, "h": 56, "label": "Ponzi", "size": 20}, {"id": "sid2", "type": "text", "x": 472, "y": 312, "label": "borrows to pay", "tone": "gray", "size": 18}, {"id": "la2", "type": "arrow", "x": 416, "y": 250, "x2": 416, "y2": 282, "tone": "gray"}], "note": "Earnings of **10** cover interest of 5 plus principal of 5 exactly. The bar stays under the gray line: ==hedge finance==.", "guess": {"ask": "Debt grows to 150 in a boom (rate 5%). Which stage?", "choices": ["hedge", "speculative", "Ponzi"], "answer": ["speculative"]}}, {"title": "Boom: debt 150", "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "debt 150 · rate 5%", "tone": "red", "size": 22}, {"id": "bi", "type": "box", "x": 186, "y": 279, "w": 152, "h": 105, "label": "interest 7.5", "fill": "hachure", "size": 19}, {"id": "bp", "type": "box", "x": 186, "y": 174, "w": 152, "h": 105, "label": "principal 7.5", "tone": "red", "size": 19}, {"id": "lad0", "type": "box", "x": 370, "y": 100, "w": 92, "h": 56, "label": "hedge", "size": 20}, {"id": "sid0", "type": "text", "x": 472, "y": 128, "label": "pays it all", "tone": "gray", "size": 18}, {"id": "lad1", "type": "box", "x": 370, "y": 192, "w": 92, "h": 56, "label": "specul.", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sid1", "type": "text", "x": 472, "y": 220, "label": "interest only", "tone": "red", "size": 18}], "note": "Business is good and banks are generous, so debt grows to **150**. It pays 7.5 of interest but not 7.5 of principal too, so it must ==borrow again at each maturity (roll over)==: speculative finance. While rolling over works, nothing looks wrong.", "guess": {"ask": "Same 150, but the rate goes to 7%?", "choices": ["still speculative", "Ponzi", "hedge"], "answer": ["Ponzi"]}}, {"title": "Rate 7%", "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "debt 150 · rate 7%", "tone": "red", "size": 22}, {"id": "bi", "type": "box", "x": 186, "y": 237, "w": 152, "h": 147, "label": "interest 10.5", "tone": "red", "fill": "hachure", "size": 19}, {"id": "bp", "type": "box", "x": 186, "y": 132, "w": 152, "h": 105, "label": "principal 7.5", "tone": "red", "size": 19}, {"id": "lad1", "type": "box", "x": 370, "y": 192, "w": 92, "h": 56, "label": "specul.", "size": 20}, {"id": "sid1", "type": "text", "x": 472, "y": 220, "label": "interest only", "tone": "gray", "size": 18}, {"id": "lad2", "type": "box", "x": 370, "y": 284, "w": 92, "h": 56, "label": "Ponzi", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sid2", "type": "text", "x": 472, "y": 312, "label": "borrows to pay", "tone": "red", "size": 18}], "note": "Same debt of 150, but the rate rises **to 7%**: interest becomes 10.5, more than earnings. One rate rise turned ==speculative into Ponzi==.", "guess": {"ask": "Borrowing the unpaid interest each year, debt…", "choices": ["shrinks", "stays", "grows"], "answer": ["grows"]}}, {"title": "The Ponzi path", "remove": ["inc", "bi", "bp", "lim", "base"], "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "debt 250 · rate 5%: interest 12.5 > earnings 10", "tone": "red", "size": 20}, {"id": "pd0", "type": "box", "x": 40, "y": 80, "w": 150, "h": 48, "label": "250.00", "tone": "blue", "size": 22}, {"id": "pd1", "type": "box", "x": 40, "y": 156, "w": 150, "h": 48, "label": "252.50", "size": 22}, {"id": "pa1", "type": "arrow", "x": 115, "y": 130, "x2": 115, "y2": 154}, {"id": "pb1", "type": "text", "x": 206, "y": 142, "label": "+2.50 borrowed", "tone": "red", "size": 18}, {"id": "pd2", "type": "box", "x": 40, "y": 232, "w": 150, "h": 48, "label": "255.12", "size": 22}, {"id": "pa2", "type": "arrow", "x": 115, "y": 206, "x2": 115, "y2": 230}, {"id": "pb2", "type": "text", "x": 206, "y": 218, "label": "+2.62 borrowed", "tone": "red", "size": 18}, {"id": "pd3", "type": "box", "x": 40, "y": 308, "w": 150, "h": 48, "label": "257.88", "tone": "red", "fill": "hachure", "size": 22}, {"id": "pa3", "type": "arrow", "x": 115, "y": 282, "x2": 115, "y2": 306}, {"id": "pb3", "type": "text", "x": 206, "y": 294, "label": "+2.76 borrowed", "tone": "red", "size": 18}], "note": "With debt 250 at 5%, interest of 12.5 exceeds earnings of 10. Borrowing the gap each year makes debt ==252.50 → 255.12 → 257.88==, growing **with compounding**. It survives only while someone keeps lending."}, {"title": "Economy: on the way up", "remove": ["pd0", "pd1", "pa1", "pb1", "pd2", "pa2", "pb2", "pd3", "pa3", "pb3", "lad0", "sid0", "lad1", "sid1", "la1", "lad2", "sid2", "la2"], "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "on the way up (illustrative)", "tone": "blue", "size": 20}, {"id": "lp0", "type": "box", "x": 170, "y": 82, "w": 300, "h": 52, "label": "lending grows", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lr0", "type": "arrow", "x": 390, "y": 134, "x2": 470, "y2": 196, "tone": "blue"}, {"id": "lp1", "type": "box", "x": 336, "y": 196, "w": 290, "h": 52, "label": "deposits, spending rise", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lr1", "type": "arrow", "x": 470, "y": 248, "x2": 400, "y2": 310, "tone": "blue"}, {"id": "lp2", "type": "box", "x": 170, "y": 310, "w": 300, "h": 52, "label": "asset prices rise", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lr2", "type": "arrow", "x": 240, "y": 310, "x2": 160, "y2": 248, "tone": "blue"}, {"id": "lp3", "type": "box", "x": 14, "y": 196, "w": 290, "h": 52, "label": "more collateral, loans", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lr3", "type": "arrow", "x": 160, "y": 196, "x2": 240, "y2": 134, "tone": "blue"}], "note": "Across the economy (illustrative): loans create deposits, spending rises, asset prices rise, and bigger collateral ==brings more loans==. The loop powers itself.", "guess": {"ask": "If everyone sells assets at once, asset prices…", "choices": ["rise", "stay", "fall"], "answer": ["fall"]}}, {"title": "Economy: on the way down", "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "on the way down (illustrative)", "tone": "red", "size": 20}, {"id": "lp0", "type": "box", "x": 170, "y": 82, "w": 300, "h": 52, "label": "assets sold to repay", "tone": "red", "fill": "hachure", "size": 19}, {"id": "lr0", "type": "arrow", "x": 390, "y": 134, "x2": 470, "y2": 196, "tone": "red"}, {"id": "lp1", "type": "box", "x": 336, "y": 196, "w": 290, "h": 52, "label": "asset prices fall", "tone": "red", "fill": "hachure", "size": 19}, {"id": "lr1", "type": "arrow", "x": 470, "y": 248, "x2": 400, "y2": 310, "tone": "red"}, {"id": "lp2", "type": "box", "x": 170, "y": 310, "w": 300, "h": 52, "label": "banks recall loans", "tone": "red", "fill": "hachure", "size": 19}, {"id": "lr2", "type": "arrow", "x": 240, "y": 310, "x2": 160, "y2": 248, "tone": "red"}, {"id": "lp3", "type": "box", "x": 14, "y": 196, "w": 290, "h": 52, "label": "money and spending fall", "tone": "red", "fill": "hachure", "size": 19}, {"id": "lr3", "type": "arrow", "x": 160, "y": 196, "x2": 240, "y2": 134, "tone": "red"}], "note": "When many firms slide toward Ponzi at once, the loop runs backward (illustrative): assets are sold to repay, prices fall, banks recall loans, money shrinks and spending drops. That is Fisher's ==debt-deflation==.", "guess": {"ask": "Credit gap of 6 points. Buffer?", "choices": ["0%", "1.25%", "2.5%"], "answer": ["1.25%"]}}, {"title": "What supervisors do", "remove": ["lp0", "lr0", "lp1", "lr1", "lp2", "lr2", "lp3", "lr3"], "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "Basel III countercyclical buffer guide", "size": 20}, {"id": "cax", "type": "arrow", "x": 80, "y": 360, "x2": 606, "y2": 360}, {"id": "cay", "type": "arrow", "x": 143.8, "y": 366, "x2": 143.8, "y2": 96}, {"id": "cxl", "type": "text", "x": 374, "y": 338, "label": "credit-to-GDP gap (pts)", "size": 18}, {"id": "cyl", "type": "text", "x": 153.8, "y": 94, "label": "buffer (%)", "size": 18}, {"id": "c1", "type": "line", "x": 80, "y": 360, "x2": 207.5, "y2": 360, "tone": "blue"}, {"id": "c2", "type": "line", "x": 207.5, "y": 360, "x2": 462.5, "y2": 130, "tone": "blue"}, {"id": "c3", "type": "line", "x": 462.5, "y": 130, "x2": 590, "y2": 130, "tone": "blue"}, {"id": "cxt2", "type": "text", "x": 201.5, "y": 390, "label": "2", "tone": "gray", "size": 18}, {"id": "cxt10", "type": "text", "x": 450.5, "y": 390, "label": "10", "tone": "gray", "size": 18}, {"id": "cyt125", "type": "text", "x": 95.8, "y": 245, "label": "1.25", "tone": "gray", "size": 18}, {"id": "cyt250", "type": "text", "x": 95.8, "y": 130, "label": "2.5", "tone": "gray", "size": 18}, {"id": "cp0", "type": "circle", "x": 175.6, "y": 360, "r": 7, "tone": "red", "fill": "solid"}, {"id": "cpl0", "type": "text", "x": 153.6, "y": 306, "label": "gap 1 → 0%", "tone": "red", "size": 18}, {"id": "cp1", "type": "circle", "x": 335, "y": 245, "r": 7, "tone": "red", "fill": "solid"}, {"id": "cpl1", "type": "text", "x": 349, "y": 259, "label": "gap 6 → 1.25%", "tone": "red", "size": 18}, {"id": "cp2", "type": "circle", "x": 526.2, "y": 130, "r": 7, "tone": "red", "fill": "solid"}, {"id": "cpl2", "type": "text", "x": 466.2, "y": 102, "label": "gap 12 → 2.5%", "tone": "red", "size": 18}], "note": "So Basel III guides banks to hold a buffer of **0% at a gap of 2 points or less**, rising to at most 2.5% at 10 points or more. A gap of 6 gives ==1.25%==. Build it in booms, release it in crises."}]}
```
:::

The left bar is what the company earns each year, and the right bar is what it owes that year (interest at the bottom, principal on top). Whatever sits above the gray line can't be paid from earnings. The ladder on the right is Minsky's three stages. The two cycle frames are illustrative.

Here is the same calculation in code.

```python
INCOME = 10.0                       # cash earned every year (100 million won)

def classify(debt, rate, years_to_repay=20):
    interest = debt * rate
    principal = debt / years_to_repay
    if interest + principal <= INCOME:
        kind = "hedge"
    elif interest <= INCOME:
        kind = "speculative"
    else:
        kind = "Ponzi"
    return round(interest, 2), round(principal, 2), kind

for debt in (100, 150, 250):
    for rate in (0.05, 0.07):
        i, p, k = classify(debt, rate)
        print(f"debt {debt}, rate {rate:.0%}: interest {i}, principal {p} -> {k}")

debt = 250.0                         # Ponzi: borrow whatever interest you can't pay
for year in range(1, 4):
    shortfall = debt * 0.05 - INCOME
    debt += shortfall
    print(f"after year {year}: debt {debt:.2f} (new borrowing {shortfall:.2f})")

def ccyb(gap):                       # Basel III guide: 0 at a gap of 2 pts or less, 2.5% at 10 pts or more, linear between
    return round(min(max((gap - 2) / 8, 0), 1) * 2.5, 3)
print("credit gap 1, 6, 12 -> buffer:", ccyb(1), ccyb(6), ccyb(12))
```

Output

```text
debt 100, rate 5%: interest 5.0, principal 5.0 -> hedge
debt 100, rate 7%: interest 7.0, principal 5.0 -> speculative
debt 150, rate 5%: interest 7.5, principal 7.5 -> speculative
debt 150, rate 7%: interest 10.5, principal 7.5 -> Ponzi
debt 250, rate 5%: interest 12.5, principal 12.5 -> Ponzi
debt 250, rate 7%: interest 17.5, principal 12.5 -> Ponzi
after year 1: debt 252.50 (new borrowing 2.50)
after year 2: debt 255.12 (new borrowing 2.62)
after year 3: debt 257.88 (new borrowing 2.76)
credit gap 1, 6, 12 -> buffer: 0.0 1.25 2.5
```

- One rise in the rate, from 5% to 7%, drops the company with debt 150 **from speculative to Ponzi**, and moves the company with debt 100 down one step, from hedge to speculative.
- Once Ponzi, it borrows whatever interest it can't pay, so its debt compounds. It survives only while someone keeps lending.
- When many firms slide toward Ponzi at once, they sell assets to repay, asset prices fall, collateral shrinks, and banks recall loans. That is Fisher's debt-deflation loop.
- That is why Basel III uses the credit-to-GDP gap as a reference: its guide sets a countercyclical capital buffer of 0% when the gap is 2 points or less, and up to 2.5% (of risk-weighted assets) at 10 points or more. Banks build it in booms and release it in crises so that lending doesn't collapse.

## Why it works

1. **On the way up it reinforces itself**: loans create deposits, which raise spending and demand for assets; higher asset prices mean bigger collateral, so people can borrow more. As success continues, lenders see less risk too.
2. **Stability breeds instability (Minsky)**: after a long stretch without trouble, people trust that rolling over will always work and accept speculative and Ponzi structures. Risk is largest just before the crisis, exactly when it looks smallest.
3. **On the way down it reinforces itself too (Fisher)**: if everyone sells assets at once to cut debt, prices fall; falling prices make the remaining debt heavier, so they must sell more. Deleveraging that is sensible for one person makes losses bigger when everyone does it.

## What this assumes

::: assume
The company example fixes cash income at 10 and moves only the interest rate. In reality, revenue often falls when rates rise, so both sides worsen together. The data broadly agree with this picture. Jordà, Schularick and Taylor (2013), using data for 14 advanced economies from 1870 to 2008, reported that recessions with financial crises are costlier, and that the more credit grew in the expansion, the deeper the following recession and the slower the recovery. The BIS also describes the credit-to-GDP gap as an early-warning indicator of banking crises (though only as a reference point; each country's authorities add their own judgment). There are other explanations. One view holds that debt is less a cause of crises than a symptom of deeper causes, such as slowing productivity or weak demand. And while many popular books describe "the debt cycle" as a law that repeats on a fixed schedule, economists have no consensus that cycles have a set length.
:::

## Where it breaks

- **Weak spots of the credit-to-GDP gap**: its long-run trend comes from a statistical filter, so it can give false signals while a country's finance is deepening as part of normal growth, or during long stretches of shrinking credit after a crisis.
- **Kinds of debt**: long-term fixed-rate debt in your own currency and short-term floating-rate debt in a foreign currency carry different risks. The 1997 Asian crisis showed the risk of the second kind.
- **Government debt vs private debt**: Minsky's and Fisher's stories are mostly about households, firms and financial institutions. Debt of a government that issues its own currency works differently and needs separate treatment.

## Check yourself

::: check
The company with debt 150 is speculative at 5% but Ponzi at 7%. Explain why with the numbers.

At 5% the interest is 7.5, less than the 10 it earns, so it pays interest but cannot also pay 7.5 of principal (speculative). At 7% the interest is 10.5, more than it earns, so it cannot even pay interest: Ponzi.
:::

::: check
Why did Minsky say "stability breeds instability"? Put it in your own words.

After a long trouble-free stretch, both borrowers and lenders trust that rolling over will always work and accept speculative and Ponzi structures. Risk piles up while things look safest.
:::

::: check
Compute without looking: with a credit-to-GDP gap of 4 points, what buffer does the Basel III guide give?

(4 − 2) ÷ 8 × 2.5 = 0.625%.
:::
