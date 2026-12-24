---
{
  "title": "Margin call and forced liquidation",
  "summary": "When collateral falls below the line you're asked to add money, and if you can't, your position is sold for you."
}
---
## Why bother?

Stock you bought with borrowed money keeps falling. Does "it'll come back eventually, just hold on" work for this account too?

If the price keeps falling, at some point selling every share won't repay the loan. The broker who lent the money has to stop before that. So when collateral drops below a set line, the broker **asks you to add money (a margin call)**, and if you don't by the deadline, it **sells the pledged shares by force (forced liquidation; in Korea, 반대매매)**.

Not knowing this mechanism means missing two things. First, "holding on" doesn't work in a leveraged account: if you're sold out at the bottom, the rebound that follows isn't yours. Second, when many accounts are sold at once, the selling pushes the price lower and triggers the next account's margin call. This page derives the margin call price and the number of shares sold with formulas, and follows a single account.

## Names first

- **Maintenance requirement**: the minimum collateral you must keep to hold the loan. Korean margin loans state it as a collateral ratio; the US states it as an equity ratio.
- **Collateral ratio**: value of the collateral ÷ debt. This page sets the maintenance line at 140% (the Korean margin-loan line; see the assumptions below).
- **Margin call**: a demand to add money or collateral because collateral has fallen below the maintenance line.
- **Margin call price**: the price at which the collateral ratio exactly equals the maintenance line.
- **Forced liquidation**: if you don't top up by the deadline, the broker sells collateral to cut the debt. In Korea it's called bandae-maemae (반대매매), literally an "opposite trade".
- **Gap**: a price range skipped with no trades, between one day's close and the next day's first price.
- **Deficit**: debt that remains even after all the collateral is sold. Then your loss is bigger than what you put in.

Say you borrowed money by pledging a gold ring. If gold prices fall and the ring is worth barely more than the loan, the lender asks you to repay part of it or pledge another ring. If you don't, the lender sells the ring to get its money back.

## Where we start

We continue the account from the leverage and margin page. 2,000 shares of a made-up stock (not a real one) were bought at ₩10,000, and ₩10M of that was borrowed.

| Item | Value |
|---|---|
| Price | ₩10,000 |
| Shares | 2,000 (value ₩20M) |
| Debt | ₩10M |
| Equity | ₩10M |
| Collateral ratio | 200% |
| Maintenance line | 140% (model) |

## Step by step

One rule. **Collateral ratio = shares × price ÷ debt.** Below 140% comes a margin call; not topped up by the deadline, a forced sale. We assume exactly the shortfall is made up, no more.

::: sketch
```json
{"caption": "As the price falls the collateral ratio reaches the 140% line; a margin call, then a forced sale", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "start: 200%", "add": [{"id": "gh", "type": "text", "x": 24, "y": 64, "label": "collateral ratio", "tone": "mute", "size": 18}, {"id": "g", "type": "line", "x": 156, "y": 96, "x2": 156, "y2": 392, "tone": "mute"}, {"id": "gt200", "type": "text", "x": 40, "y": 118.8, "label": "200%", "tone": "mute", "size": 18}, {"id": "gt100", "type": "text", "x": 40, "y": 346.5, "label": "100%", "tone": "mute", "size": 18}, {"id": "gl", "type": "line", "x": 134, "y": 255.4, "x2": 178, "y2": 255.4, "tone": "red"}, {"id": "gll", "type": "text", "x": 24, "y": 255.4, "label": "line 140%", "tone": "red", "size": 18}, {"id": "axis", "type": "line", "x": 248, "y": 392, "x2": 466, "y2": 392, "tone": "mute"}, {"id": "bv", "type": "text", "x": 277.2, "y": 414, "label": "value", "tone": "mute", "size": 18}, {"id": "bd", "type": "text", "x": 392.2, "y": 414, "label": "debt", "tone": "mute", "size": 18}, {"id": "dot", "type": "circle", "x": 156, "y": 118.8, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "dotl", "type": "text", "x": 184, "y": 118.8, "label": "200%", "tone": "blue", "size": 19}, {"id": "vb", "type": "box", "x": 262, "y": 112, "w": 80, "h": 280, "tone": "blue", "fill": "hachure"}, {"id": "vbl", "type": "text", "x": 279.1, "y": 96, "label": "₩20M", "size": 19}, {"id": "db", "type": "box", "x": 372, "y": 252, "w": 80, "h": 140, "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 389.1, "y": 236, "label": "₩10M", "size": 19}, {"id": "need", "type": "line", "x": 254, "y": 196, "x2": 350, "y2": 196, "tone": "red"}, {"id": "needl", "type": "text", "x": 270, "y": 214, "label": "debt×1.4", "tone": "red", "size": 18}, {"id": "h0", "type": "text", "x": 492, "y": 92, "label": "price", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 492, "y": 118, "label": "₩10,000", "size": 21}, {"id": "h1", "type": "text", "x": 492, "y": 158, "label": "shares", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 492, "y": 184, "label": "2,000", "size": 21}, {"id": "h2", "type": "text", "x": 492, "y": 224, "label": "equity", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 492, "y": 250, "label": "₩10M", "size": 21}, {"id": "h3", "type": "text", "x": 492, "y": 290, "label": "status", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 492, "y": 316, "label": "room left", "tone": "blue", "size": 21}], "note": "2,000 shares × ₩10,000 = **₩20M** of value against ₩10M of debt. The collateral ratio is 20M ÷ 10M = ==200%==, well above the 140% line.", "guess": {"ask": "At ₩8,000, the collateral ratio?", "choices": ["180%", "160%", "140%"], "answer": ["160%"]}}, {"title": "₩8,000: 160%", "remove": ["needl"], "add": [{"id": "tr0", "type": "circle", "x": 156, "y": 118.8, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "dot", "type": "circle", "x": 156, "y": 209.8, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "dotl", "type": "text", "x": 184, "y": 209.8, "label": "160%", "tone": "blue", "size": 19}, {"id": "vb", "type": "box", "x": 262, "y": 168, "w": 80, "h": 224, "tone": "blue", "fill": "hachure"}, {"id": "vbl", "type": "text", "x": 279.1, "y": 152, "label": "₩16M", "size": 19}, {"id": "v0", "type": "text", "x": 492, "y": 118, "label": "₩8,000", "size": 21}, {"id": "v2", "type": "text", "x": 492, "y": 250, "label": "₩6M", "size": 21}], "note": "At ₩8,000 the value is ₩16M and the ratio ==160%==. The debt didn't move, so only equity shrank, to **₩6M**.", "guess": {"ask": "At what price is the ratio exactly 140%?", "choices": ["₩7,500", "₩7,000", "₩6,000"], "answer": ["₩7,000"]}}, {"title": "₩7,000: the line", "add": [{"id": "tr1", "type": "circle", "x": 156, "y": 209.8, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "dot", "type": "circle", "x": 156, "y": 255.4, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "dotl", "type": "text", "x": 184, "y": 255.4, "label": "140%", "tone": "blue", "size": 19}, {"id": "vb", "type": "box", "x": 262, "y": 196, "w": 80, "h": 196, "tone": "blue", "fill": "hachure"}, {"id": "vbl", "type": "text", "x": 279.1, "y": 180, "label": "₩14M", "size": 19}, {"id": "v0", "type": "text", "x": 492, "y": 118, "label": "₩7,000", "size": 21}, {"id": "v2", "type": "text", "x": 492, "y": 250, "label": "₩4M", "size": 21}, {"id": "v3", "type": "text", "x": 492, "y": 316, "label": "edge (exactly 140%)", "tone": "blue", "size": 21}], "note": "At **₩7,000** the value is ₩14M, exactly 1.4 times the debt, so the ratio is ==exactly 140%==. 1.4 × ₩10M ÷ 2,000 shares = ₩7,000 is the margin call price.", "guess": {"ask": "At ₩6,500, how much collateral is missing?", "choices": ["₩0.5M", "₩1M", "₩2.5M"], "answer": ["₩1M"]}}, {"title": "₩6,500: margin call", "add": [{"id": "tr2", "type": "circle", "x": 156, "y": 255.4, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "dot", "type": "circle", "x": 156, "y": 278.2, "r": 8, "tone": "red", "fill": "solid"}, {"id": "dotl", "type": "text", "x": 184, "y": 278.2, "label": "130%", "tone": "red", "size": 19}, {"id": "vb", "type": "box", "x": 262, "y": 210, "w": 80, "h": 182, "tone": "blue", "fill": "hachure"}, {"id": "vbl", "type": "text", "x": 279.1, "y": 228, "label": "₩13M", "size": 19}, {"id": "v0", "type": "text", "x": 492, "y": 118, "label": "₩6,500", "size": 21}, {"id": "v2", "type": "text", "x": 492, "y": 250, "label": "₩3M", "size": 21}, {"id": "v3", "type": "text", "x": 492, "y": 316, "label": "margin call", "tone": "red", "size": 21}, {"id": "x0", "type": "text", "x": 492, "y": 370, "label": "deposit ₩714,286", "tone": "red", "size": 19}, {"id": "x1", "type": "text", "x": 492, "y": 398, "label": "or sell 385 shares", "tone": "red", "size": 19}], "note": "At ₩6,500 the ratio is ==130%==: a margin call. The collateral is **₩1M** short of the line (₩14M − ₩13M). Deposit ₩714,286 to cut the debt, or sell 385 shares (about ₩2.5M worth).", "guess": {"ask": "Unpaid, and ₩6,000 the next day. Shares to sell?", "choices": ["385", "500", "834"], "answer": ["834"]}}, {"title": "next day ₩6,000", "add": [{"id": "tr3", "type": "circle", "x": 156, "y": 278.2, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "dot", "type": "circle", "x": 156, "y": 300.9, "r": 8, "tone": "red", "fill": "solid"}, {"id": "dotl", "type": "text", "x": 184, "y": 300.9, "label": "120%", "tone": "red", "size": 19}, {"id": "vb", "type": "box", "x": 262, "y": 224, "w": 80, "h": 168, "tone": "blue", "fill": "hachure"}, {"id": "vbl", "type": "text", "x": 279.1, "y": 242, "label": "₩12M", "size": 19}, {"id": "v0", "type": "text", "x": 492, "y": 118, "label": "₩6,000", "size": 21}, {"id": "v2", "type": "text", "x": 492, "y": 250, "label": "₩2M", "size": 21}, {"id": "v3", "type": "text", "x": 492, "y": 316, "label": "unpaid → sold", "tone": "red", "size": 21}, {"id": "x0", "type": "text", "x": 492, "y": 370, "label": "₩2M short", "tone": "red", "size": 19}, {"id": "x1", "type": "text", "x": 492, "y": 398, "label": "→ sell 834 shares", "tone": "red", "size": 19}], "note": "No deposit came, and the next day opened at **₩6,000**. The ratio is 120%, the shortfall has grown to ₩2M, and the shares to sell have grown to ==834==.", "guess": {"ask": "After selling 834 shares, the ratio is…", "choices": ["120%", "about 140%", "200%"], "answer": ["about 140%"]}}, {"title": "after the forced sale", "add": [{"id": "tr4", "type": "circle", "x": 156, "y": 300.9, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "dot", "type": "circle", "x": 156, "y": 255.3, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "dotl", "type": "text", "x": 184, "y": 255.3, "label": "140.03%", "tone": "blue", "size": 19}, {"id": "vb", "type": "box", "x": 262, "y": 294.1, "w": 80, "h": 97.9, "tone": "blue", "fill": "hachure"}, {"id": "vbl", "type": "text", "x": 264.2, "y": 278.1, "label": "₩6.996M", "size": 19}, {"id": "db", "type": "box", "x": 372, "y": 322.1, "w": 80, "h": 69.9, "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 374.2, "y": 306.1, "label": "₩4.996M", "size": 19}, {"id": "need", "type": "line", "x": 254, "y": 294.1, "x2": 350, "y2": 294.1, "tone": "red"}, {"id": "v1", "type": "text", "x": 492, "y": 184, "label": "1,166", "size": 21}, {"id": "v3", "type": "text", "x": 492, "y": 316, "label": "line restored", "tone": "blue", "size": 21}, {"id": "x0", "type": "text", "x": 492, "y": 370, "label": "sold 834 shares,", "size": 19}, {"id": "x1", "type": "text", "x": 492, "y": 398, "label": "repaid ₩5,004,000", "size": 19}], "note": "Selling 834 shares at ₩6,000 brought ₩5,004,000, which repaid debt. The ratio is back to 140.03%, but only **1,166 shares** remain and equity is locked in at ==₩2M== (−80% from the start).", "guess": {"ask": "A gap to ₩4,500. After selling everything?", "choices": ["₩0 left", "₩1M still owed", "₩1M left"], "answer": ["₩1M still owed"]}}, {"title": "other branch: gap to ₩4,500", "remove": ["tr4"], "add": [{"id": "dot", "type": "circle", "x": 156, "y": 369.2, "r": 8, "tone": "red", "fill": "solid"}, {"id": "dotl", "type": "text", "x": 184, "y": 369.2, "label": "90%", "tone": "red", "size": 19}, {"id": "vb", "type": "box", "x": 262, "y": 266, "w": 80, "h": 126, "tone": "blue", "fill": "hachure"}, {"id": "vbl", "type": "text", "x": 285, "y": 284, "label": "₩9M", "size": 19}, {"id": "db", "type": "box", "x": 372, "y": 252, "w": 80, "h": 140, "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 389.1, "y": 236, "label": "₩10M", "size": 19}, {"id": "need", "type": "line", "x": 254, "y": 196, "x2": 350, "y2": 196, "tone": "red"}, {"id": "v0", "type": "text", "x": 492, "y": 118, "label": "₩4,500", "size": 21}, {"id": "v1", "type": "text", "x": 492, "y": 184, "label": "2,000", "size": 21}, {"id": "v2", "type": "text", "x": 492, "y": 250, "label": "−₩1M", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 492, "y": 316, "label": "gap: debt left over", "tone": "red", "size": 21}, {"id": "x0", "type": "text", "x": 492, "y": 370, "label": "selling everything", "tone": "red", "size": 19}, {"id": "x1", "type": "text", "x": 492, "y": 398, "label": "leaves ₩1M unpaid", "tone": "red", "size": 19}], "note": "What if, after the ₩6,500 margin call, bad news overnight made the next day open at **₩4,500**? The ₩9M of value is less than the ₩10M debt, so selling everything ==leaves ₩1M unpaid==. You owe that yourself."}]}
```
:::

The vertical scale on the left is the collateral ratio, and the red line is the 140% maintenance line. The blue dot is where we are now; gray dots are where we've been. The middle bars are the shares' value and the debt, and the red mark on the value bar is "debt × 1.4", the line the value has to stay above.

Let's check the same arithmetic in code. The last four lines are for a futures-style position held with margin instead of a loan: the move that wipes out equity at each multiple.

```python
import math

N, D, R = 2_000, 10_000_000, 1.40     # shares, debt, maintenance collateral ratio (model)
print(f"margin call price = R x debt / shares = {R * D / N:,.0f},  zero-equity price = {D / N:,.0f}")

def call(price):
    value = N * price                                   # value of the collateral
    short = R * D - value                               # collateral missing to reach the line
    if short <= 0:
        return f"{price:>6,}  collateral {value / D:5.0%}  room left"
    cash = D - value / R                                # deposit that would cut the debt enough
    k = math.ceil(short / (price * (R - 1)))            # or shares that must be sold
    return f"{price:>6,}  collateral {value / D:5.0%}  deposit {cash:>9,.0f} or sell {k} shares"

for price in (8_000, 7_000, 6_500, 6_000):
    print(call(price))
print(f"gap to 4,500: after selling everything {N * 4_500 - D:+,}")

for L in (2, 5, 10, 150):                               # futures-style: move that wipes out equity
    print(f"{L:>3}x long: liquidation fall {1 / L:.2%}")
```

Output

```text
margin call price = R x debt / shares = 7,000,  zero-equity price = 5,000
 8,000  collateral  160%  room left
 7,000  collateral  140%  room left
 6,500  collateral  130%  deposit   714,286 or sell 385 shares
 6,000  collateral  120%  deposit 1,428,571 or sell 834 shares
gap to 4,500: after selling everything -1,000,000
  2x long: liquidation fall 50.00%
  5x long: liquidation fall 20.00%
 10x long: liquidation fall 10.00%
150x long: liquidation fall 0.67%
```

At ₩7,000 the ratio exactly equals the line, so it still says "room left". Selling 834 shares leaves 1,166 shares worth ₩6,996,000 against ₩4,996,000 of debt. The ratio is back to 140.03%, but equity is locked in at ₩2M (−80% from the start).

## Why it works

**The margin call price.** The number of shares and the debt stay put while only the price moves, so find the moment the ratio equals the line (call it R).

1. shares × price = R × debt
2. So **margin call price = R × debt ÷ shares** = 1.4 × ₩10M ÷ 2,000 = ₩7,000.
3. In terms of the starting leverage L, the debt is (L − 1)/L of the starting value, so margin call price ÷ starting price = R × (L − 1) ÷ L. That's 0.7 (−30%) at 2x and about 0.933 (−6.7%) at 3x. A slightly bigger starting multiple pulls the line much closer.

**Why you sell more than the shortfall.** Selling shares to repay debt shrinks the value and the debt **by the same amount**. To stay at 140%, the value must be 40% above the debt, but each won you sell closes that gap by only 0.4 won. So the amount to sell = shortfall ÷ (R − 1) = 2.5 times the shortfall. The longer you wait, the lower the price, the bigger the shortfall, and the cheaper each share you must sell, so the share count grows fast (385 → 834).

**The chain.** One account's forced sale adds selling to the market.

```mermaid
flowchart LR
  A["price falls"] --> B["collateral ratio < line"]
  B --> C["margin call"]
  C -->|"deposit"| D["resolved"]
  C -->|"unpaid"| E["forced sale"]
  E --> F["more selling"]
  F --> A
```

::: why
The margin call price is fixed in advance by the debt and the number of shares alone. Without predicting anything, the moment you open the account you can work out "at what price could I be sold out by force".
:::

## What this assumes

::: assume
We assume a shortfall is fixed by "a deposit that repays debt" or "selling shares", bringing the ratio back to exactly 140%. A real broker may sell more than that, and the deadline and the way it sells follow the agreement. Interest and fees are zero.
:::

**Do the real rules agree?**

- **The 140% line is both the model and the Korean rule**: in a press release of 2026-11-06, the Financial Services Commission (FSC) of Korea announced a three-month exemption from "brokers' duty to maintain a collateral ratio (140%)" for margin loans (in effect from 2026-11-09). As the reason, it said the exemption was to prevent excessive forced selling after a sharp price fall from amplifying market volatility. The regulator itself pointed to the chain drawn above. During the exemption each broker's actual line may differ, so check your broker's notices.
- **US rules**: FINRA's guidance says a broker has no duty to notify you when your equity drops below the maintenance requirement, and no duty to let you choose which securities are sold. Brokers' own requirements can be higher than the rule and can be raised without notice.
- **Theory**: Brunnermeier and Pedersen (2009) modelled a "margin spiral" and a "loss spiral": when prices fall, margin requirements rise, investors short of funds sell, and prices fall further.

**Other explanations.** The first cause of a crash is usually news, such as earnings or interest rates; forced selling is what **amplifies** the fall. The price might have fallen even without forced selling. Telling the two apart means looking at forced-sale volumes and price moves together.

## Where it breaks

- **Gaps down**: as in the picture's last branch, if overnight news makes the open skip ahead, there's no time for the margin call process to run. As FINRA Rule 2264's disclosure says, you can lose more than you deposited.
- **The line can move**: when volatility rises, brokers can raise the line for a stock or its deposit rate. A margin call can come even with the price unchanged.
- **24-hour markets and automatic liquidation**: crypto derivatives liquidated by the exchange itself give no one a chance to deposit. A notice from the FSC and the Financial Supervisory Service (2026-10-16) warns that perpetual futures on offshore platforms offer 10x to 200x leverage and can be liquidated "with no time to post additional margin", and that at 150x an index move of only about 0.66% against you can liquidate the whole position. The 150x line in the code above (0.67%) is the same calculation.
- **Futures-style positions with maintenance margin**: if the exchange requires maintenance margin of m% of the position, liquidation happens before equity reaches zero, at starting price × (1 − 1/L) ÷ (1 − m). So the real liquidation fall is a little smaller than 1/L.

## Compared with

:::: compare
::: col
**Broker margin loans (stocks)**

Watching the collateral ratio, it goes margin call → payment deadline → forced sale. A person has time to deposit, but if the price falls further meanwhile, more shares get sold. Outside regular hours, prices move in gaps.
:::
::: col
**Exchange auto-liquidation (perpetual futures and similar)**

The moment margin touches the maintenance level, the engine closes the position. There's effectively no margin call step; the market is open 24 hours, so gaps are rare, but a brief spike can still liquidate you.
:::
::::

Both run the same check, "liquidate if value ÷ debt < the line", on different schedules. A broker checks once a day and gives you time; an exchange engine acts immediately whenever the price changes.

::: fold
**If you know JavaScript**

The check is one line, `if (value / debt < R) liquidate()`. The margin call price and the shares to sell each take one function.

```javascript
const N = 2000, D = 10_000_000, R = 1.4;
const callPrice = (R * D) / N;
const sharesToSell = (price) => Math.ceil((R * D - N * price) / (price * (R - 1)));
console.log(callPrice, sharesToSell(6500), sharesToSell(6000));
```

Output

```text
7000 385 834
```
:::

## Check yourself

::: check
An account has 2,000 shares, ₩12M of debt and a 140% maintenance line. What's the margin call price? If the starting price was ₩10,000, what fall is that?

1.4 × ₩12M ÷ 2,000 = ₩8,400, a −16% fall from the start. Only ₩2M more debt, and the line moved from −30% to −16%.
:::

::: check
When the collateral is ₩1M short, why do you have to sell about ₩2.5M worth rather than ₩1M? Explain it in your own words.

Repaying debt with the sale money shrinks the value and the debt by the same amount, so at a 140% ratio each won sold closes the shortfall by only 0.4 won. ₩1M ÷ 0.4 = ₩2.5M.
:::

::: check
Derive it without looking: using only the starting leverage L and the maintenance ratio R, work out "how far below the starting price is the margin call".

Debt = starting value × (L − 1)/L, and margin call price × shares = R × debt. Divide both sides by the starting value: margin call price ÷ starting price = R × (L − 1)/L. The fall is 1 minus that.
:::
