---
{
  "title": "How interest rates spread through the economy",
  "summary": "A policy rate change travels through market rates, loans, asset prices and the exchange rate, reaching spending and prices quarters later."
}
---
## Why bother?

On the day the Bank of Korea announces a rate hike, supermarket prices don't change. Yet central banks say they raise rates to bring inflation down. How does one number reach the spending of millions of people and the prices of countless firms?

And **why does the effect take a year or two to show up?** Without knowing this, you can't answer questions like "they raised rates, so why aren't prices falling?" or "prices are already falling, so why are they still raising?" This page starts from a single decision day and follows the chain, link by link, until the effect reaches prices.

## Names first

- **Monetary policy transmission mechanism**: the paths by which a policy rate change spreads through the economy and changes spending and prices. The Bank of Korea describes five channels: interest rates, asset prices, credit, the exchange rate and expectations.
- **Interest rate channel**: policy rate → market rates → loan and deposit rates → consumption and investment.
- **Asset price channel**: rates → stock, bond and house prices → how wealthy people feel (the wealth effect) → consumption.
- **Credit channel**: rates → banks' willingness to lend and borrowers' collateral values → how much can be borrowed.
- **Exchange rate channel**: rates → the gap between countries' rates → the exchange rate → import prices and exports.
- **Expectations channel**: the rate decision and how it's explained → what people expect for future inflation and rates → wage and price setting.
- **Policy lag**: the time from decision to effect. Milton Friedman called it "long and variable lags".
- **Quarter**: three months. Here the decision quarter is Q0, then Q1, Q2 and so on.
- **Percentage point (pt)**: going from 2.5% to 3.5% is a rise of 1 percentage point.
- **Spending gap**: how far consumption and investment are from where they'd be without the hike, in %. This term belongs only to this page's toy model.

All five channels on one map:

```mermaid
flowchart LR
  A["policy rate"] --> B["short-term market rates"]
  B --> C["loan and deposit rates"]
  B --> D["bond, stock, house prices"]
  B --> E["exchange rate"]
  A --> F["expected inflation and rates"]
  C --> G["consumption, investment"]
  D --> G
  E --> H["net exports, import prices"]
  G --> I["total demand, jobs"]
  H --> I
  I --> J["prices"]
  F --> J
```

Think of a **line of dominoes**. The first piece (the policy rate) falls in a day, but the pieces stand far apart, so the last one (prices) takes a long time to tip over.

## Where we start

The numbers below are **a toy model built to show the paths and the lags**. They are not estimates for the Korean economy.

- Policy rate 2.5%, variable household loan rate 4.0%, inflation 3.0%, spending gap 0%
- Assumption 0: overnight interbank rates follow the policy rate within days of the decision.
- Assumption A: loan rates pass on 70% of a policy rate change the quarter after the decision, and 100% from the quarter after that.
- Assumption B: once loan rates have risen 1 point in full, spending falls a further 0.2% each quarter for four quarters, starting the next quarter (at most −0.8%).
- Assumption C: each 1% of spending gap changes inflation by 0.5 points two quarters later.
- One household has a ₩300 million variable-rate loan; another has ₩100 million in savings (at a 3% deposit rate).

## Step by step

The rule: **each quarter, apply assumptions A → B → C in order. A later link moves only after the one before it moves.** There's just one event: in Q0 the policy rate goes from 2.5% to 3.5%.

::: sketch
```json
{"caption": "After a 1-point policy rate hike, quarter by quarter: market rates → loan rates → spending → prices (toy model)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "before the decision", "add": [{"id": "a1", "type": "arrow", "x": 198, "y": 104, "x2": 231, "y2": 104, "tone": "mute"}, {"id": "a2", "type": "arrow", "x": 409, "y": 104, "x2": 442, "y2": 104, "tone": "mute"}, {"id": "a3", "type": "arrow", "x": 531, "y": 134, "x2": 531, "y2": 186, "tone": "mute"}, {"id": "a3t", "type": "text", "x": 268, "y": 169, "label": "from the quarter after", "tone": "mute", "size": 18}, {"id": "a4", "type": "arrow", "x": 442, "y": 238, "x2": 198, "y2": 238, "label": "2 quarters later", "tone": "mute", "size": 18}, {"id": "tl", "type": "line", "x": 30, "y": 358, "x2": 594, "y2": 358, "tone": "mute"}, {"id": "tq0", "type": "text", "x": 28, "y": 384, "label": "Q0", "tone": "mute", "size": 18}, {"id": "tq1", "type": "text", "x": 96, "y": 384, "label": "Q1", "tone": "mute", "size": 18}, {"id": "tq2", "type": "text", "x": 164, "y": 384, "label": "Q2", "tone": "mute", "size": 18}, {"id": "tq3", "type": "text", "x": 232, "y": 384, "label": "Q3", "tone": "mute", "size": 18}, {"id": "tq4", "type": "text", "x": 300, "y": 384, "label": "Q4", "tone": "mute", "size": 18}, {"id": "tq5", "type": "text", "x": 368, "y": 384, "label": "Q5", "tone": "mute", "size": 18}, {"id": "tq6", "type": "text", "x": 436, "y": 384, "label": "Q6", "tone": "mute", "size": 18}, {"id": "tq7", "type": "text", "x": 504, "y": 384, "label": "Q7", "tone": "mute", "size": 18}, {"id": "tq8", "type": "text", "x": 572, "y": 384, "label": "Q8", "tone": "mute", "size": 18}, {"id": "npol", "type": "text", "x": 28, "y": 62, "label": "policy rate", "tone": "mute", "size": 18}, {"id": "bpol", "type": "box", "x": 24, "y": 78, "w": 170, "h": 52, "label": "2.5%", "size": 22}, {"id": "nmkt", "type": "text", "x": 239, "y": 62, "label": "overnight rate", "tone": "mute", "size": 18}, {"id": "bmkt", "type": "box", "x": 235, "y": 78, "w": 170, "h": 52, "label": "0 pt", "size": 22}, {"id": "nloan", "type": "text", "x": 450, "y": 62, "label": "loan rate", "tone": "mute", "size": 18}, {"id": "bloan", "type": "box", "x": 446, "y": 78, "w": 170, "h": 52, "label": "4.0%", "size": 22}, {"id": "ngap", "type": "text", "x": 450, "y": 196, "label": "spending gap", "tone": "mute", "size": 18}, {"id": "bgap", "type": "box", "x": 446, "y": 212, "w": 170, "h": 52, "label": "0%", "size": 22}, {"id": "ninf", "type": "text", "x": 28, "y": 196, "label": "inflation", "tone": "mute", "size": 18}, {"id": "binf", "type": "box", "x": 24, "y": 212, "w": 170, "h": 52, "label": "3.0%", "size": 22}, {"id": "tnow", "type": "text", "x": 28, "y": 334, "label": "before", "tone": "red", "size": 18}], "note": "A toy model. We start with a 2.5% policy rate, a 4.0% variable household loan rate, 3.0% inflation and a 0% spending gap. Now the central bank ==raises the policy rate by 1 point==.", "guess": {"ask": "On the day of the hike, supermarket prices…", "choices": ["stay the same", "drop at once"], "answer": ["stay the same"]}}, {"title": "Q0: decision day", "remove": ["tnow"], "add": [{"id": "bpol", "type": "box", "x": 24, "y": 78, "w": 170, "h": 52, "label": "3.5%", "tone": "red", "size": 22}, {"id": "bmkt", "type": "box", "x": 235, "y": 78, "w": 170, "h": 52, "label": "+1 pt", "tone": "red", "size": 22}, {"id": "c0", "type": "circle", "x": 39, "y": 358, "r": 7, "tone": "red", "fill": "solid"}, {"id": "side", "type": "text", "x": 24, "y": 300, "label": "stocks, the exchange rate and bond yields move that day", "tone": "mute", "size": 18}], "note": "The policy rate is now **3.5%**. Overnight interbank rates follow ==+1 point== within days, and stocks and the exchange rate move the same day. But loan rates and prices haven't moved yet.", "guess": {"ask": "Loan rate next quarter (Q1)?", "choices": ["4.0%", "4.7%", "5.0%"], "answer": ["4.7%"]}}, {"title": "Q1: loan rates 70%", "remove": ["side"], "add": [{"id": "bpol", "type": "box", "x": 24, "y": 78, "w": 170, "h": 52, "label": "3.5%", "size": 22}, {"id": "bmkt", "type": "box", "x": 235, "y": 78, "w": 170, "h": 52, "label": "+1 pt", "size": 22}, {"id": "bloan", "type": "box", "x": 446, "y": 78, "w": 170, "h": 52, "label": "4.7%", "tone": "red", "size": 22}, {"id": "c0", "type": "circle", "x": 39, "y": 358, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "c1", "type": "circle", "x": 107, "y": 358, "r": 7, "tone": "red", "fill": "solid"}], "note": "Banks reprice new loans and variable-rate loans. By assumption A only 70% of the 1 point passes through at first, so the loan rate is ==4.7%==. Spending and prices are unchanged."}, {"title": "Q2: spending starts to fall", "add": [{"id": "bloan", "type": "box", "x": 446, "y": 78, "w": 170, "h": 52, "label": "5.0%", "tone": "red", "size": 22}, {"id": "bgap", "type": "box", "x": 446, "y": 212, "w": 170, "h": 52, "label": "-0.2%", "tone": "red", "size": 22}, {"id": "c1", "type": "circle", "x": 107, "y": 358, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "c2", "type": "circle", "x": 175, "y": 358, "r": 7, "tone": "red", "fill": "solid"}, {"id": "h1", "type": "text", "x": 24, "y": 290, "label": "household with a ₩300M loan: interest ₩12M → ₩15M a year", "tone": "red", "size": 18}, {"id": "h2", "type": "text", "x": 24, "y": 318, "label": "household with ₩100M saved: interest ₩3M → ₩4M a year", "tone": "blue", "size": 18}], "note": "The loan rate has risen all the way to **5.0%**. A household with a ₩300M loan pays ==₩250,000 more interest a month== and cuts other spending: a −0.2% gap. Households with savings earn more interest instead.", "guess": {"ask": "Inflation in Q3?", "choices": ["3.0%", "2.9%", "2.8%"], "answer": ["3.0%"]}}, {"title": "Q3", "remove": ["h1", "h2"], "add": [{"id": "bloan", "type": "box", "x": 446, "y": 78, "w": 170, "h": 52, "label": "5.0%", "size": 22}, {"id": "bgap", "type": "box", "x": 446, "y": 212, "w": 170, "h": 52, "label": "-0.4%", "tone": "red", "size": 22}, {"id": "c2", "type": "circle", "x": 175, "y": 358, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "c3", "type": "circle", "x": 243, "y": 358, "r": 7, "tone": "red", "fill": "solid"}], "note": "The spending cut adds 0.2% each quarter, reaching **−0.4%**. Inflation is still ==3.0%==: by assumption C, spending changes reach prices only two quarters later.", "guess": {"ask": "Inflation in Q4?", "choices": ["3.0%", "2.9%", "2.6%"], "answer": ["2.9%"]}}, {"title": "Q4: prices react at last", "add": [{"id": "bgap", "type": "box", "x": 446, "y": 212, "w": 170, "h": 52, "label": "-0.6%", "tone": "red", "size": 22}, {"id": "binf", "type": "box", "x": 24, "y": 212, "w": 170, "h": 52, "label": "2.9%", "tone": "red", "size": 22}, {"id": "c3", "type": "circle", "x": 243, "y": 358, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "c4", "type": "circle", "x": 311, "y": 358, "r": 7, "tone": "red", "fill": "solid"}], "note": "The −0.2% gap from two quarters ago (Q2) now reaches prices: 0.5 × 0.2 = 0.1 point lower, ==2.9%==. A year after the decision, prices move for the first time."}, {"title": "Q5: spending cut at its largest", "add": [{"id": "bgap", "type": "box", "x": 446, "y": 212, "w": 170, "h": 52, "label": "-0.8%", "tone": "red", "size": 22}, {"id": "binf", "type": "box", "x": 24, "y": 212, "w": 170, "h": 52, "label": "2.8%", "tone": "red", "size": 22}, {"id": "c4", "type": "circle", "x": 311, "y": 358, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "c5", "type": "circle", "x": 379, "y": 358, "r": 7, "tone": "red", "fill": "solid"}], "note": "The spending gap reaches its largest, **−0.8%** (assumption B's four quarters added up). Inflation is ==2.8%==, as Q3's −0.4% arrives."}, {"title": "Q6", "add": [{"id": "bgap", "type": "box", "x": 446, "y": 212, "w": 170, "h": 52, "label": "-0.8%", "size": 22}, {"id": "binf", "type": "box", "x": 24, "y": 212, "w": 170, "h": 52, "label": "2.7%", "tone": "red", "size": 22}, {"id": "c5", "type": "circle", "x": 379, "y": 358, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "c6", "type": "circle", "x": 447, "y": 358, "r": 7, "tone": "red", "fill": "solid"}], "note": "The spending gap stays at −0.8%. Inflation is ==2.7%==, as Q4's −0.6% arrives.", "guess": {"ask": "Where does inflation finally settle?", "choices": ["2.6%", "2.4%", "2.0%"], "answer": ["2.6%"]}}, {"title": "Q7–Q8: final state", "add": [{"id": "binf", "type": "box", "x": 24, "y": 212, "w": 170, "h": 52, "label": "2.6%", "tone": "red", "size": 22}, {"id": "c6", "type": "circle", "x": 447, "y": 358, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "c7", "type": "circle", "x": 515, "y": 358, "r": 7, "tone": "red", "fill": "solid"}, {"id": "c8", "type": "circle", "x": 583, "y": 358, "r": 7, "tone": "red", "fill": "solid"}], "note": "The gap stopped at −0.8% from Q5, so two quarters later, from Q7, inflation stops too, 0.5 × 0.8 = 0.4 point lower at ==2.6%==. The decision took one day in Q0; its effect took **almost two years** to reach prices fully."}]}
```
:::

Follow the arrows: along the top row left to right, down, then back left along the bottom row. That's the order the effect spreads. A red box is a value that changed this quarter, and the dots on the bottom line show which quarter we're in.

Let's run the toy model in code. Every coefficient is one of assumptions A to C.

```python
policy_change = 1.0                     # policy rate +1.0%p (2.5% -> 3.5%)
loan_pass = {0: 0.0, 1: 0.7}            # assumption A: Q0 0%, Q1 70%, from Q2 100%
SPEND_PER_LOAN = -0.2                   # assumption B
INFL_PER_GAP = 0.5                      # assumption C (two quarters later)
base_loan, base_infl = 4.0, 3.0

loan, gap, infl = {}, {}, {}
for q in range(9):
    loan[q] = base_loan + policy_change * loan_pass.get(q, 1.0)
    quarters_hit = min(max(q - 1, 0), 4)        # builds up for 4 quarters, starting the quarter after the full rise
    gap[q] = round(SPEND_PER_LOAN * policy_change * quarters_hit, 2) + 0.0   # + 0.0 turns -0.0 into 0.0
    infl[q] = round(base_infl + INFL_PER_GAP * gap.get(q - 2, 0.0), 2)
    print(f"Q{q}: loan rate {loan[q]:.1f}%  spending gap {gap[q]:+.1f}%  inflation {infl[q]:.1f}%")

debt = 300_000_000
print("interest on a 300M loan:", f"{int(debt * 0.04):,} -> {int(debt * 0.05):,}", "per month +", f"{int(debt * 0.01 / 12):,}")
```

Output

```text
Q0: loan rate 4.0%  spending gap +0.0%  inflation 3.0%
Q1: loan rate 4.7%  spending gap +0.0%  inflation 3.0%
Q2: loan rate 5.0%  spending gap -0.2%  inflation 3.0%
Q3: loan rate 5.0%  spending gap -0.4%  inflation 3.0%
Q4: loan rate 5.0%  spending gap -0.6%  inflation 2.9%
Q5: loan rate 5.0%  spending gap -0.8%  inflation 2.8%
Q6: loan rate 5.0%  spending gap -0.8%  inflation 2.7%
Q7: loan rate 5.0%  spending gap -0.8%  inflation 2.6%
Q8: loan rate 5.0%  spending gap -0.8%  inflation 2.6%
interest on a 300M loan: 12,000,000 -> 15,000,000 per month + 250,000
```

A 1-point hike took almost two years to show its full 0.4-point effect on inflation. The policy rate didn't change once after the decision day, yet the economy kept moving the whole time.

## Why it works

1. **Why market rates first?** What the central bank sets directly is the overnight rate at which banks borrow and deposit reserves. Banks' funding cost changes, so market rates follow first.
2. **Why are loan rates slow?** Fixed-rate loans stay fixed until maturity, and variable rates reset only on a schedule. New borrowers feel it first.
3. **Why is spending slower still?** People change their spending plans only after they see the higher interest bill, and firms can't easily stop construction and contracts already under way.
4. **Why are prices slowest?** Prices and wages are usually negotiated once a year or locked in contracts. With fewer customers, shops tend to postpone price rises rather than cut prices, so prices change slowly.
5. **So central banks look ahead.** A rate raised today reaches prices in a year or two, so they decide based on expected future inflation, not today's. The Bank of England (1999) explained that a rate change has its biggest effect on demand and output after up to about a year, and its biggest effect on inflation after up to about another year.

::: why
The path is long and every link has a delay, so other events (an oil spike, government spending, the world economy) easily slip in between decision and effect. That's why the effect of rates alone is hard to isolate.
:::

## What this assumes

::: assume
The toy model's assumptions A to C (70% pass-through, −0.2% per quarter, a coefficient of 0.5, a two-quarter delay) are all numbers chosen for illustration. Real lags and sizes differ by country, period and loan structure. The Bank of Korea itself says the transmission lag cannot be measured precisely.
:::

**Does real data agree?**

- **The paths match the official account.** The Bank of Korea says policy rate changes affect the real economy and prices through five channels: interest rates, asset prices, credit, the exchange rate and expectations. The Bank of England (1999) draws the same structure and describes the lags as long, variable and uncertain.
- **Empirical studies work hard to separate cause and effect.** Rate decisions already reflect the state of the economy, so a simple "they raised rates and prices fell" mixes cause and effect. Christina and David Romer (2004) removed the part of Fed rate changes predictable from the Fed's internal forecasts and estimated effects from what was left. They found output and prices respond with lags of several quarters.
- **Loan structure changes the speed.** Where fixed-rate mortgages dominate, existing borrowers' interest doesn't rise, so the interest rate channel is slow. Where variable rates are common, household interest burdens rise faster. Korea's share of variable-rate loans should be checked in Bank of Korea statistics.

**Other explanations exist.** When inflation falls, the same data struggle to say whether rates did it, or recovering supply chains, or cheaper oil. Even for the fall in inflation after 2022, opinions differ on how much came from rate hikes and how much from supply shocks unwinding.

## Where it breaks

- **When expectations move first**: if people correctly predict the central bank's next decision, market rates and the exchange rate move before the decision. A quiet market on decision day doesn't mean no effect.
- **When fiscal policy pushes the other way**: if the government spends heavily at the same time, it offsets the spending cut from the hike.
- **The lower bound**: when rates are already near zero they're hard to cut further, so the interest rate channel weakens. That's when tools like quantitative easing come in.
- **Supply shocks**: inflation from the supply side, like an oil spike, keeps its cause even when higher rates cut spending. The more you squeeze inflation, the more growth and jobs you sacrifice (stagflation).
- **Responding too late**: effects take a year or two, so continuing to hike while watching only today's inflation can over-cool the economy when the effects land all at once.

## Compared with

:::: compare
::: col
**A policy rate decision**

The central bank decides in a day. It directly sets just one overnight rate, and the effect shows up stretched over Q0 to Q8.
:::
::: col
**Fiscal policy (government spending)**

Decided through the parliament's budget process. The government spends directly, so it reaches spending at once. Deciding takes long; once carried out, it acts fast.
:::
::::

In programming terms, transmission isn't a function call that returns an answer right away. It's a chain of events with a delay at every step. Look only at the last step (prices) and it's hard to tell when the original cause happened.

## Check yourself

::: check
In the toy model spending started to fall in Q2, but prices only started to fall in Q4. Give two reasons such delays happen in a real economy.

Prices and wages are tied up in contracts or once-a-year negotiations, so they don't change at once. And shops facing fewer customers tend to react slowly, postponing price rises rather than cutting prices.
:::

::: check
Why does a central bank decide based on expected inflation a year or two ahead rather than today's?

Because a rate changed today takes a year or two to reach prices. Moving to match today's inflation risks the effect arriving after the situation has already changed.
:::

::: check
If assumption C's coefficient falls from 0.5 to 0.25, what is Q8 inflation? Work it out without looking.

The −0.8% spending gap × 0.25 = −0.2 points, so 3.0 − 0.2 = 2.8%. The same hike lowers inflation less. The smaller this coefficient (the flatter the Phillips curve), the bigger the hike needed to bring inflation down.
:::

::: check
With the same hike, how are the household with a ₩300 million loan and the household with ₩100 million saved each affected?

The borrowing household's yearly interest rises from ₩12 million to ₩15 million, so it spends less. The saving household's interest rises from ₩3 million to ₩4 million, so its income grows. Rates cut spending across the economy and also shift income from borrowers to savers.
:::
