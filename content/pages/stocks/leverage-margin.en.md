---
{
  "title": "Leverage, margin and margin loans",
  "summary": "Add borrowed money to buy more than your own money allows, and every price move reaches your money multiplied."
}
---
## Why bother?

You have ₩10M of your own. What happens if you borrow another ₩10M and buy stock with both?

With your own money alone you buy ₩10M worth. Add the ₩10M loan and you can buy ₩20M worth, so when the price rises 10%, your money grows 20%. **Using borrowed money to make a position bigger than your own money** is called leverage.

The same lever works in reverse. If the price falls 10%, your money shrinks 20%; if it falls 50%, your money is gone. Because of that risk, the lender sets the share of the position that must be your own money (the margin) and checks it every day. This page follows one account to answer "how many times leveraged am I?", "if the price moves x%, how much does my money move?" and "where is the maintenance line?"

## Names first

- **Position**: the current value of what you hold. Here, number of shares × price.
- **Equity**: position − debt. What's left of your own money if you sold everything and repaid the loan.
- **Leverage ratio**: position ÷ equity. With no debt it's 1x. "Leverage" means the force of a lever.
- **Margin**: the part of a position you must pay with your own money. As a ratio, equity ÷ position = 1 ÷ leverage.
- **Initial margin and maintenance margin**: the share of own money needed when you first buy, and the minimum share you must keep from then on.
- **Margin loan**: money a broker lends you with your shares as collateral. In Korea it's commonly called "credit" (신용).
- **Collateral ratio**: value of the pledged shares ÷ debt. Korean margin loans state their limits with this ratio. It converts to the equity ratio with one formula, `equity ratio = 1 − 1 ÷ collateral ratio`.

Think of a lever. When the price moves one notch, your end, your own money, moves the multiple times as far. The bigger the debt, the longer your arm of the lever, and the bigger the swing.

## Where we start

The price of a made-up stock (not a real one) is ₩10,000. The account holds only ₩10M of your own money. Interest, trading fees and taxes are set to zero (interest gets its own look below).

| Item | Value |
|---|---|
| Cash | ₩10,000,000 |
| Shares | 0 |
| Debt | ₩0 |
| Equity | ₩10,000,000 |

For comparison, an account that buys with the same ₩10M and no loan sits beside it.

## Step by step

One rule. **Equity = shares × price − debt.** The debt is fixed whatever the price does, so equity absorbs every price change.

::: sketch
```json
{"caption": "The same ₩10M of own money: one account buys without a loan, the other borrows ₩10M more", "kind": "frames", "width": 760, "height": 450, "frames": [{"title": "start: ₩10M own money", "add": [{"id": "c1", "type": "text", "x": 64, "y": 36, "label": "no loan (1x)", "size": 20}, {"id": "c2", "type": "text", "x": 252, "y": 36, "label": "with a loan (2x)", "size": 20}, {"id": "axis", "type": "line", "x": 40, "y": 396, "x2": 410, "y2": 396, "tone": "mute"}, {"id": "lge", "type": "box", "x": 44, "y": 418, "w": 18, "h": 18, "tone": "blue", "fill": "hachure"}, {"id": "lget", "type": "text", "x": 70, "y": 427, "label": "equity (own money)", "tone": "mute", "size": 18}, {"id": "lgd", "type": "box", "x": 252, "y": 418, "w": 18, "h": 18, "fill": "hachure"}, {"id": "lgdt", "type": "text", "x": 278, "y": 427, "label": "debt", "tone": "mute", "size": 18}, {"id": "e1", "type": "box", "x": 64, "y": 261, "w": 136, "h": 135, "tone": "blue", "fill": "hachure"}, {"id": "t1", "type": "text", "x": 85.4, "y": 245, "label": "cash ₩10M", "size": 19}, {"id": "e2", "type": "box", "x": 252, "y": 261, "w": 136, "h": 135, "label": "₩10M", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "t2", "type": "text", "x": 273.4, "y": 245, "label": "cash ₩10M", "size": 19}, {"id": "h0", "type": "text", "x": 444, "y": 96, "label": "price", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 444, "y": 124, "label": "₩10,000", "size": 22}, {"id": "h1", "type": "text", "x": 444, "y": 174, "label": "own money change (1x · 2x)", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 444, "y": 202, "label": "—", "size": 22}, {"id": "h2", "type": "text", "x": 444, "y": 252, "label": "leverage (2x account)", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 444, "y": 280, "label": "—", "size": 22}, {"id": "h3", "type": "text", "x": 444, "y": 330, "label": "collateral (value ÷ debt)", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 444, "y": 358, "label": "—", "size": 22}], "note": "Both accounts start with **₩10M of own money**. The left one will buy with that alone; the right one will borrow ₩10M more.", "guess": {"ask": "Borrow ₩10M. Equity becomes…", "choices": ["₩0", "₩10M", "₩20M"], "answer": ["₩10M"]}}, {"title": "borrow ₩10M", "add": [{"id": "d2", "type": "box", "x": 252, "y": 261, "w": 136, "h": 135, "label": "debt ₩10M", "fill": "hachure", "size": 19}, {"id": "e2", "type": "box", "x": 252, "y": 126, "w": 136, "h": 135, "label": "₩10M", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "t2", "type": "text", "x": 273.4, "y": 110, "label": "cash ₩20M", "size": 19}], "note": "The right account now has **₩20M of cash**. But an equal debt (gray) came with it, so equity (blue) is ==still ₩10M==.", "guess": {"ask": "Buy shares with the ₩20M. Leverage?", "choices": ["1x", "2x", "3x"], "answer": ["2x"]}}, {"title": "buy the shares", "add": [{"id": "t1", "type": "text", "x": 109.1, "y": 245, "label": "₩10M", "size": 19}, {"id": "t2", "type": "text", "x": 297.1, "y": 110, "label": "₩20M", "size": 19}, {"id": "v1", "type": "text", "x": 444, "y": 202, "label": "0% · 0%", "size": 22}, {"id": "v2", "type": "text", "x": 444, "y": 280, "label": "2.00x", "tone": "red", "size": 22}, {"id": "v3", "type": "text", "x": 444, "y": 358, "label": "200%", "tone": "red", "size": 22}], "note": "At ₩10,000 a share, the left buys 1,000 shares and the right **2,000 shares**. Position ₩20M ÷ equity ₩10M = ==2x leverage==, and the collateral ratio is 200%.", "guess": {"ask": "Price +10%. The 2x account's own money?", "choices": ["+10%", "+20%", "+5%"], "answer": ["+20%"]}}, {"title": "price +10%", "add": [{"id": "e1", "type": "box", "x": 64, "y": 247.5, "w": 136, "h": 148.5, "tone": "blue", "fill": "hachure"}, {"id": "t1", "type": "text", "x": 109.1, "y": 231.5, "label": "₩11M", "size": 19}, {"id": "e2", "type": "box", "x": 252, "y": 99, "w": 136, "h": 162, "label": "₩12M", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "t2", "type": "text", "x": 297.1, "y": 83, "label": "₩22M", "size": 19}, {"id": "v0", "type": "text", "x": 444, "y": 124, "label": "₩11,000 (+10%)", "tone": "red", "size": 22}, {"id": "v1", "type": "text", "x": 444, "y": 202, "label": "+10% · +20%", "tone": "red", "size": 22}, {"id": "v2", "type": "text", "x": 444, "y": 280, "label": "1.83x", "tone": "red", "size": 22}, {"id": "v3", "type": "text", "x": 444, "y": 358, "label": "220%", "tone": "red", "size": 22}], "note": "Price +10% (₩11,000). The right position grew by ₩2M, the debt didn't move, so all ₩2M lands on own money. Left **+10%**, right ==+20%==. Equity grew, so leverage fell to 1.83x.", "guess": {"ask": "−10% from the start. 2x account's leverage?", "choices": ["below 2x", "2x", "above 2x"], "answer": ["above 2x"]}}, {"title": "price −10%", "add": [{"id": "e1", "type": "box", "x": 64, "y": 274.5, "w": 136, "h": 121.5, "tone": "blue", "fill": "hachure"}, {"id": "t1", "type": "text", "x": 115, "y": 258.5, "label": "₩9M", "size": 19}, {"id": "e2", "type": "box", "x": 252, "y": 153, "w": 136, "h": 108, "label": "₩8M", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "t2", "type": "text", "x": 297.1, "y": 137, "label": "₩18M", "size": 19}, {"id": "v0", "type": "text", "x": 444, "y": 124, "label": "₩9,000 (−10%)", "tone": "red", "size": 22}, {"id": "v1", "type": "text", "x": 444, "y": 202, "label": "−10% · −20%", "tone": "red", "size": 22}, {"id": "v2", "type": "text", "x": 444, "y": 280, "label": "2.25x", "tone": "red", "size": 22}, {"id": "v3", "type": "text", "x": 444, "y": 358, "label": "180%", "tone": "red", "size": 22}], "note": "−10% from the start (₩9,000). Left −10%, right ==−20%==: losses double just like gains. Equity shrank, so leverage **grew to 2.25x**. When you're losing, the multiple grows by itself.", "guess": {"ask": "At −30%, the 2x account's own money?", "choices": ["−30%", "−60%", "−100%"], "answer": ["−60%"]}}, {"title": "price −30%", "add": [{"id": "e1", "type": "box", "x": 64, "y": 301.5, "w": 136, "h": 94.5, "tone": "blue", "fill": "hachure"}, {"id": "t1", "type": "text", "x": 115, "y": 285.5, "label": "₩7M", "size": 19}, {"id": "e2", "type": "box", "x": 252, "y": 207, "w": 136, "h": 54, "label": "₩4M", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "t2", "type": "text", "x": 297.1, "y": 191, "label": "₩14M", "size": 19}, {"id": "v0", "type": "text", "x": 444, "y": 124, "label": "₩7,000 (−30%)", "tone": "red", "size": 22}, {"id": "v1", "type": "text", "x": 444, "y": 202, "label": "−30% · −60%", "tone": "red", "size": 22}, {"id": "v2", "type": "text", "x": 444, "y": 280, "label": "3.50x", "tone": "red", "size": 22}, {"id": "v3", "type": "text", "x": 444, "y": 358, "label": "140%", "tone": "red", "size": 22}], "note": "At −30% (₩7,000) the right account's own money is ₩4M, ==−60%==. Leverage is 3.5x and the collateral ratio is down to **140%**, the very line Korean brokers are required to keep for margin loans.", "guess": {"ask": "What fall wipes out the 2x account?", "choices": ["−50%", "−70%", "−100%"], "answer": ["−50%"]}}, {"title": "price −50%", "remove": ["e2"], "add": [{"id": "e1", "type": "box", "x": 64, "y": 328.5, "w": 136, "h": 67.5, "tone": "blue", "fill": "hachure"}, {"id": "t1", "type": "text", "x": 115, "y": 312.5, "label": "₩5M", "size": 19}, {"id": "t2", "type": "text", "x": 297.1, "y": 245, "label": "₩10M", "size": 19}, {"id": "v0", "type": "text", "x": 444, "y": 124, "label": "₩5,000 (−50%)", "tone": "red", "size": 22}, {"id": "v1", "type": "text", "x": 444, "y": 202, "label": "−50% · −100%", "tone": "red", "size": 22}, {"id": "v2", "type": "text", "x": 444, "y": 280, "label": "no limit (equity 0)", "tone": "red", "size": 22}, {"id": "v3", "type": "text", "x": 444, "y": 358, "label": "100%", "tone": "red", "size": 22}], "note": "At −50% (₩5,000) the ₩10M position equals the debt, so the right account's own money is ==0==. The left still has ₩5M. A 2x account loses everything on a **1 ÷ 2 = 50%** fall."}]}
```
:::

A bar's height is the position (everything you hold). In the right bar, the gray bottom part is the debt and the blue top part is equity. Notice that the debt part never changes size. The numbers on the right are the account at that moment, and red marks what just changed.

Let's check the same account, and other multiples, in code.

```python
equity0, debt, p0 = 10_000_000, 10_000_000, 10_000   # own money, borrowed money, buy price (made up)
shares = (equity0 + debt) // p0                        # 2,000 shares

for price in (10_000, 11_000, 9_000, 7_000, 5_000):
    pos = shares * price                  # position (value of the shares)
    eq = pos - debt                       # equity = position - debt
    lev = pos / eq if eq > 0 else float("inf")
    print(f"price {price / p0 - 1:+4.0%}  equity {eq:>11,} ({eq / equity0 - 1:+5.0%})  leverage {lev:4.2f}x  collateral {pos / debt:4.0%}")

for L in (2, 3, 5, 10):
    print(f"{L:>2}x: price -10% -> equity {-10 * L}%,  fall that wipes out equity -{1 / L:.1%}")
```

Output

```text
price  +0%  equity  10,000,000 (  +0%)  leverage 2.00x  collateral 200%
price +10%  equity  12,000,000 ( +20%)  leverage 1.83x  collateral 220%
price -10%  equity   8,000,000 ( -20%)  leverage 2.25x  collateral 180%
price -30%  equity   4,000,000 ( -60%)  leverage 3.50x  collateral 140%
price -50%  equity           0 (-100%)  leverage  infx  collateral 100%
 2x: price -10% -> equity -20%,  fall that wipes out equity -50.0%
 3x: price -10% -> equity -30%,  fall that wipes out equity -33.3%
 5x: price -10% -> equity -50%,  fall that wipes out equity -20.0%
10x: price -10% -> equity -100%,  fall that wipes out equity -10.0%
```

The `inf` in the output means infinity. With zero equity you can't divide, so the multiple grows without limit.

## Why it works

1. Starting at L times leverage means position = L × equity.
2. When the price moves x%, the position changes by L × equity × x.
3. The debt is fixed, so all of that change lands on equity. So **equity change = L × x** (using the L just before the move).
4. When x = −1/L, equity changes by −100%. Your money is gone at −50% for 2x, −20% for 5x and −10% for 10x.
5. With interest, **return on equity ≈ L × x − (L − 1) × interest rate**, because only the borrowed part (L − 1) pays interest. At 2x with 8% interest a year and a 5% rise over the year, that's 2 × 5% − 1 × 8% = +2%, worse than the +5% of buying without a loan. Leverage pays **only when the asset's return beats the interest rate**.

::: why
Debt doesn't follow the price. So the gain or loss in won is the same with or without a loan; only the denominator it's divided by, your own money, gets smaller. Every effect of leverage comes from "the same gain or loss ÷ a smaller denominator".
:::

## What this assumes

::: assume
We assume you can sell instantly at the price you want, the interest rate is fixed, and the loan is never called early. In the steps, interest, fees and taxes are zero. In reality, prices you can sell at are lower during a crash (slippage), and when collateral runs short the broker sells first.
:::

**Do the real rules agree?**

- **Korea**: a press release from the Financial Services Commission (FSC), 2026-11-06, announced a three-month exemption from "brokers' duty to maintain a collateral ratio (140%)" for margin loans (in effect from 2026-11-09). Normally 140% is the line; for now brokers are temporarily not required to keep it. Check your broker's notices for the ratio each broker actually uses during the exemption.
- **United States**: the Federal Reserve's Regulation T limits the loan on a new purchase to 50% of the purchase amount (at most 2x leverage). FINRA Rule 4210 sets maintenance margin on long positions at no less than 25% of market value. Brokers may set higher house requirements and can raise them without notice.
- **Measuring both with one ruler**: a 140% collateral ratio is an equity ratio of 1 − 1/1.4 ≈ 28.6%, or 3.5x leverage. The US 25% maintenance level is a collateral ratio of about 133.3%, or 4x leverage. Only the wording differs: both are "the minimum share of your own money". It also matches the picture, where −30% gave a 140% collateral ratio and 3.5x leverage.

**Other explanations.** More precise than "borrowing is always dangerous" is "borrowing widens the range of outcomes and cuts the expected value by the interest". As point 5 shows, you only come out ahead when the asset's return beats the interest rate, and on the losing side the maintenance line can take away even the chance to wait for a recovery.

## Where it breaks

- **Losing more than you put in**: the margin risk disclosure in FINRA Rule 2264 says, "You can lose more funds than you deposit in the margin account." If the price falls more than 1/L in a single day, selling everything doesn't repay the loan, and you owe the rest.
- **The broker sells without telling you**: the same disclosure says the firm can sell your securities without contacting you, and you aren't entitled to choose which ones are sold.
- **Interest grows with time**: borrowing ₩10M at 8% a year for 30 days costs about ₩65,753 in interest. Even with the price flat, equity shrinks a little every day.
- **The multiple isn't fixed**: as in the picture, winning lowers the multiple and losing raises it. "I started at 2x" is true only at the start.
- **Korean unpaid-purchase trading (미수거래)**: besides margin loans, you can buy by paying only a deposit and pay the rest by settlement day (two trading days after the purchase). If you don't pay by then, the broker sells your shares by force. Deposit rates per stock are set by each broker, so check them on your broker's screen.

## Compared with

:::: compare
::: col
**Borrow and buy once (this page)**

The debt amount is fixed. The multiple shrinks when the price rises and grows when it falls. The result depends only on the start and end prices (not the path). But if you hit the maintenance line on the way down, you're sold out by force.
:::
::: col
**A 2x leveraged ETF**

It resets its exposure to twice its NAV every day. The multiple always returns to 2x, the NAV can't hit zero unless there's a −50% day, and there are no margin calls. But in a swinging market, path losses build up.
:::
::::

In company finance it's the same formula. The financial leverage "assets ÷ equity" on the ROE page is this page's "position ÷ equity". A company that adds debt gets a higher ROE from the same business results, but gets hit harder in a downturn.

::: fold
**If you know JavaScript**

Write the same calculation as one function and you can see that changing only the multiple scales the equity change by that multiple.

```javascript
const equityChange = (L, move) => {
  const pos = L, debt = L - 1;          // per 1 of own money
  return (pos * (1 + move) - debt) - 1;
};
for (const L of [1, 2, 5]) console.log(L, (equityChange(L, -0.1) * 100).toFixed(0) + "%");
```

Output

```text
1 -10%
2 -20%
5 -50%
```
:::

## Check yourself

::: check
You bought ₩20M of stock with ₩5M of your own and ₩15M borrowed. What's the leverage, and how far must the price fall to wipe out your equity?

Position ₩20M ÷ equity ₩5M = 4x. A 1/4 = 25% fall makes the position ₩15M, equal to the debt, so equity is zero.
:::

::: check
In the same 2x account, explain with the formula why leverage drops below 2x after a +10% rise.

Leverage = position ÷ (position − debt). When the position grows 10% to ₩22M, equity grows 20% to ₩12M, so the denominator grows faster. 22 ÷ 12 ≈ 1.83x.
:::

::: check
Derive it without looking: what equity ratio and what leverage does a 140% collateral ratio mean?

Collateral ratio R = position ÷ debt, so debt = position ÷ R and the equity ratio = 1 − 1/R = 1 − 1/1.4 ≈ 28.6%. Leverage is its inverse, 3.5x.
:::
