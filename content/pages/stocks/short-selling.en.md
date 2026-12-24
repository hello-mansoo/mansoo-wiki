---
{
  "title": "Short selling and the short position",
  "summary": "Borrow shares, sell them first, buy them back later to return them, and you profit when the price falls."
}
---
## Why bother?

A company's stock looks far too expensive and likely to fall. Is "don't buy it" the only thing you can do?

Ordinary investing is "buy low, sell high". Short selling flips the order: **sell high first, buy low later**. To sell shares you don't own, you have to borrow them, and later you must buy back the same number of shares and return them.

Short selling is used in three places: putting a negative view of an overpriced stock into the price, reducing the risk of a fall in shares you already own (hedging), and arbitrage that keeps the prices of products such as ETFs and futures in line. In exchange, its risk has the opposite shape to buying. This page follows what goes in and out of the account at each event, to show **why the gain tops out at 100% while the loss has no end**.

## Names first

- **Short selling**: selling shares you don't own. The resulting position is a short position, or just a short. Buying and holding is the opposite, a long position.
- **Covered short selling**: selling shares **after borrowing them first**. The Korea Exchange (KRX) states that "only covered short selling is allowed in our market".
- **Naked short selling**: selling first without borrowing, then borrowing before settlement. It's illegal in Korea.
- **Stock lending and margin shorting**: stock lending is institutions lending shares to each other; a broker lending shares to an individual customer is called margin shorting (in Korean, 대주).
- **Return and short covering**: returning the same number of borrowed shares is the return; the purchase made in order to return them is short covering.
- **Borrow fee**: the interest you pay for the time you hold borrowed shares. Hard-to-borrow stocks cost more.
- **Collateral ratio**: collateral you've posted ÷ current value of the borrowed shares. It falls when the price rises, because the bottom of the fraction grows.
- **Uptick rule**: a rule that short sale orders may only be placed above the last trade price.

It's like borrowing a friend's limited-edition sneakers, selling them second-hand for 200,000 won, then buying a pair back at 150,000 won when the price drops and returning them to your friend. You keep 50,000 won. But if the sneakers jump to 400,000 won, you have to pay 400,000 won to give them back.

## Where we start

The price of a made-up company, Gana Trading (not a real stock), is ₩10,000. The account holds only a ₩500,000 cash deposit. The borrow fee is assumed to be 4% a year (see the assumptions below).

| Item | Value |
|---|---|
| Price | ₩10,000 |
| Cash | ₩500,000 |
| Shares held | 0 |
| Shares owed | 0 |
| Net worth | ₩500,000 |

## Step by step

One rule. **Net worth = cash + value of shares held − value of shares owed.** Shares owed are a debt worth "current price × number of shares". Watch how this changes at each of five events: borrow, sell, wait, buy back, return.

::: sketch
```json
{"caption": "One short sale: borrow, sell, wait, buy back, return", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "start", "add": [{"id": "lend", "type": "box", "x": 24, "y": 64, "w": 196, "h": 56, "label": "lender", "fill": "hachure"}, {"id": "mkt", "type": "box", "x": 540, "y": 64, "w": 196, "h": 56, "label": "market", "fill": "hachure"}, {"id": "acc", "type": "box", "x": 196, "y": 190, "w": 350, "h": 226}, {"id": "acct", "type": "text", "x": 212, "y": 216, "label": "my account", "tone": "mute", "size": 19}, {"id": "rn0", "type": "text", "x": 212, "y": 262, "label": "cash", "tone": "mute", "size": 19}, {"id": "rn1", "type": "text", "x": 212, "y": 302, "label": "shares held", "tone": "mute", "size": 19}, {"id": "rn2", "type": "text", "x": 212, "y": 342, "label": "shares owed", "tone": "mute", "size": 19}, {"id": "rn3", "type": "text", "x": 212, "y": 382, "label": "net worth", "tone": "mute", "size": 19}, {"id": "price", "type": "text", "x": 300, "y": 34, "label": "price ₩10,000", "size": 24}, {"id": "rv0", "type": "text", "x": 336, "y": 262, "label": "₩500,000", "size": 19}, {"id": "rv1", "type": "text", "x": 336, "y": 302, "label": "0 sh", "size": 19}, {"id": "rv2", "type": "text", "x": 336, "y": 342, "label": "0 sh", "size": 19}, {"id": "rv3", "type": "text", "x": 336, "y": 382, "label": "₩500,000", "size": 19}], "note": "The price is **₩10,000**, and the account holds only a ₩500,000 cash deposit. Net worth = cash + shares held − shares owed = ==₩500,000==.", "guess": {"ask": "Borrow 100 shares. Net worth?", "choices": ["₩1,500,000", "₩500,000", "−₩500,000"], "answer": ["₩500,000"]}}, {"title": "borrow 100 shares", "add": [{"id": "rv1", "type": "text", "x": 336, "y": 302, "label": "100 sh", "tone": "red", "size": 19}, {"id": "rv2", "type": "text", "x": 336, "y": 342, "label": "100 (₩1,000,000)", "tone": "red", "size": 19}, {"id": "f1", "type": "arrow", "x": 120, "y": 124, "x2": 250, "y2": 186, "tone": "red"}, {"id": "f1l", "type": "text", "x": 199, "y": 136, "label": "100 shares", "tone": "red", "size": 19}], "note": "100 shares come in, but so does **the duty to return the same number**. ₩1,000,000 of shares held and ₩1,000,000 of shares owed cancel out, so net worth is ==still ₩500,000==.", "guess": {"ask": "Sell the 100 at ₩10,000. Cash?", "choices": ["₩500,000", "₩1,000,000", "₩1,500,000"], "answer": ["₩1,500,000"]}}, {"title": "sell them", "remove": ["f1", "f1l"], "add": [{"id": "rv0", "type": "text", "x": 336, "y": 262, "label": "₩1,500,000", "tone": "red", "size": 19}, {"id": "rv1", "type": "text", "x": 336, "y": 302, "label": "0 sh", "tone": "red", "size": 19}, {"id": "rv2", "type": "text", "x": 336, "y": 342, "label": "100 (₩1,000,000)", "size": 19}, {"id": "f2", "type": "arrow", "x": 450, "y": 186, "x2": 570, "y2": 124, "tone": "red"}, {"id": "f2l", "type": "text", "x": 434.1, "y": 136, "label": "100 sh", "tone": "red", "size": 19}, {"id": "f3", "type": "arrow", "x": 650, "y": 124, "x2": 530, "y2": 186, "tone": "red"}, {"id": "f3l", "type": "text", "x": 606, "y": 172, "label": "₩1,000,000", "tone": "red", "size": 19}, {"id": "sh0", "type": "text", "x": 566, "y": 212, "label": "collateral ratio", "tone": "mute", "size": 18}, {"id": "sv0", "type": "text", "x": 566, "y": 240, "label": "150%", "tone": "blue", "size": 20}], "note": "Selling the borrowed 100 shares at ₩10,000 brings cash to **₩1,500,000**. The sale money is locked as collateral. Collateral ratio = 1.5M ÷ 1.0M = ==150%==.", "guess": {"ask": "Price ₩8,000 after 30 days. Net worth?", "choices": ["₩300,000", "₩500,000", "₩700,000"], "answer": ["₩700,000"]}}, {"title": "30 days later: ₩8,000", "remove": ["f2", "f2l", "f3", "f3l"], "add": [{"id": "price", "type": "text", "x": 300, "y": 34, "label": "price ₩8,000", "tone": "red", "size": 24}, {"id": "rv0", "type": "text", "x": 336, "y": 262, "label": "₩1,500,000", "size": 19}, {"id": "rv1", "type": "text", "x": 336, "y": 302, "label": "0 sh", "size": 19}, {"id": "rv2", "type": "text", "x": 336, "y": 342, "label": "100 (₩800,000)", "tone": "red", "size": 19}, {"id": "rv3", "type": "text", "x": 336, "y": 382, "label": "₩700,000", "tone": "red", "size": 19}, {"id": "sv0", "type": "text", "x": 566, "y": 240, "label": "187.5%", "tone": "blue", "size": 20}, {"id": "sh1", "type": "text", "x": 566, "y": 282, "label": "fee owed", "tone": "mute", "size": 18}, {"id": "sv1", "type": "text", "x": 566, "y": 310, "label": "₩3,288", "tone": "red", "size": 20}], "note": "30 days later the price is **₩8,000**. The debt, '100 shares owed', is now worth ₩800,000, so net worth rose to ==₩700,000==. It's an unrealized gain, and ₩3,288 of fee has built up.", "guess": {"ask": "Buy back the 100 now. Cash?", "choices": ["₩700,000", "₩800,000", "₩1,500,000"], "answer": ["₩700,000"]}}, {"title": "buy back 100", "remove": ["sh1", "sv1"], "add": [{"id": "price", "type": "text", "x": 300, "y": 34, "label": "price ₩8,000", "size": 24}, {"id": "rv0", "type": "text", "x": 336, "y": 262, "label": "₩700,000", "tone": "red", "size": 19}, {"id": "rv1", "type": "text", "x": 336, "y": 302, "label": "100 sh", "tone": "red", "size": 19}, {"id": "rv2", "type": "text", "x": 336, "y": 342, "label": "100 (₩800,000)", "size": 19}, {"id": "rv3", "type": "text", "x": 336, "y": 382, "label": "₩700,000", "size": 19}, {"id": "f2", "type": "arrow", "x": 450, "y": 186, "x2": 570, "y2": 124, "tone": "red"}, {"id": "f2l", "type": "text", "x": 408.6, "y": 136, "label": "₩800,000", "tone": "red", "size": 19}, {"id": "f3", "type": "arrow", "x": 650, "y": 124, "x2": 530, "y2": 186, "tone": "red"}, {"id": "f3l", "type": "text", "x": 606, "y": 172, "label": "100 sh", "tone": "red", "size": 19}, {"id": "sh0", "type": "text", "x": 566, "y": 212, "label": "fee owed", "tone": "mute", "size": 18}, {"id": "sv0", "type": "text", "x": 566, "y": 240, "label": "₩3,288", "size": 20}], "note": "Buy back 100 shares at ₩8,000 (short covering). ₩800,000 goes out and 100 shares come in. Cash is **₩700,000**, and net worth stays ₩700,000.", "guess": {"ask": "Return them and pay the fee. Realized P&L?", "choices": ["+₩200,000", "+₩196,712", "+₩300,000"], "answer": ["+₩196,712"]}}, {"title": "return, done", "remove": ["f2", "f2l", "f3", "f3l"], "add": [{"id": "rv0", "type": "text", "x": 336, "y": 262, "label": "₩696,712", "tone": "red", "size": 19}, {"id": "rv1", "type": "text", "x": 336, "y": 302, "label": "0 sh", "tone": "red", "size": 19}, {"id": "rv2", "type": "text", "x": 336, "y": 342, "label": "0 sh", "tone": "red", "size": 19}, {"id": "rv3", "type": "text", "x": 336, "y": 382, "label": "₩696,712", "tone": "red", "size": 19}, {"id": "f1", "type": "arrow", "x": 250, "y": 186, "x2": 120, "y2": 124, "tone": "red"}, {"id": "f1l", "type": "text", "x": 199, "y": 136, "label": "100 sh + fee", "tone": "red", "size": 19}, {"id": "sh0", "type": "text", "x": 566, "y": 212, "label": "realized P&L", "tone": "mute", "size": 18}, {"id": "sv0", "type": "text", "x": 566, "y": 240, "label": "+₩196,712", "tone": "blue", "size": 20}], "note": "Return the 100 shares and the shares owed drop to 0. Pay the ₩3,288 fee: cash is **₩696,712**, and the realized P&L is ==+₩196,712==.", "guess": {"ask": "After the sale, the price rises to ₩15,000. Net worth?", "choices": ["₩0", "₩500,000", "−₩500,000"], "answer": ["₩0"]}}, {"title": "other branch: ₩15,000", "remove": ["f1", "f1l"], "add": [{"id": "price", "type": "text", "x": 300, "y": 34, "label": "price ₩15,000", "tone": "red", "size": 24}, {"id": "rv0", "type": "text", "x": 336, "y": 262, "label": "₩1,500,000", "size": 19}, {"id": "rv1", "type": "text", "x": 336, "y": 302, "label": "0 sh", "size": 19}, {"id": "rv2", "type": "text", "x": 336, "y": 342, "label": "100 (₩1,500,000)", "tone": "red", "size": 19}, {"id": "rv3", "type": "text", "x": 336, "y": 382, "label": "₩0", "tone": "red", "size": 19}, {"id": "sh0", "type": "text", "x": 566, "y": 212, "label": "collateral ratio", "tone": "mute", "size": 18}, {"id": "sv0", "type": "text", "x": 566, "y": 240, "label": "100%", "tone": "red", "size": 20}, {"id": "sh1", "type": "text", "x": 566, "y": 282, "label": "at ₩20,000", "tone": "mute", "size": 18}, {"id": "sv1", "type": "text", "x": 566, "y": 310, "label": "−₩500,000", "tone": "red", "size": 20}], "note": "What if, after the sale, the price rose to **₩15,000** instead? The 100 shares owed are worth ₩1,500,000, so net worth is ==₩0== and the ratio 100%. At ₩20,000, net worth is −₩500,000: more than you put in."}]}
```
:::

The middle box is my account, the top left is whoever lent the shares, and the top right is the market. Red arrows are the shares and money that moved in this event, and red numbers are the values that changed because of it. The last picture is a different branch, where the price rose instead.

Let's follow the same account in code, including the case where the price goes the wrong way.

```python
shares, p0, deposit = 100, 10_000, 500_000   # shares borrowed, sale price, deposit (assumed)
cash = deposit + shares * p0                   # sale proceeds stay in the account, locked as collateral
fee = shares * p0 * 0.04 * 30 / 365            # borrow fee 4% a year for 30 days (assumed)

def state(price):
    owe = shares * price                       # current value of the 100 shares owed
    ratio = cash / owe if owe else float("inf")
    return f"price {price:>6,}  net worth {cash - owe:>+10,}  P&L {cash - owe - deposit:>+10,}  collateral ratio {ratio:6.1%}"

for price in (10_000, 8_000, 14_000, 15_000, 20_000):
    print(state(price))
print(f"buy back at 8,000 and return: realized P&L {cash - shares * 8_000 - fee - deposit:+,.0f} (fee {fee:,.0f})")
print(f"price where the collateral ratio hits 105%: {cash / (shares * 1.05):,.0f}")
```

Output

```text
price 10,000  net worth   +500,000  P&L         +0  collateral ratio 150.0%
price  8,000  net worth   +700,000  P&L   +200,000  collateral ratio 187.5%
price 14,000  net worth   +100,000  P&L   -400,000  collateral ratio 107.1%
price 15,000  net worth         +0  P&L   -500,000  collateral ratio 100.0%
price 20,000  net worth   -500,000  P&L -1,000,000  collateral ratio  75.0%
buy back at 8,000 and return: realized P&L +196,712 (fee 3,288)
price where the collateral ratio hits 105%: 14,286
```

At ₩15,000 (+50%), the whole ₩500,000 deposit is gone; at ₩20,000 you **lose ₩500,000 more than you put in**. In practice you'd be forced to buy back before that, when the collateral runs short (see the margin call and forced liquidation page).

## Why it works

1. P&L = (sale price − buy-back price) × number of shares.
2. The buy-back price can't go below ₩0. So the gain stops at "sale price × shares", that is, **100% of the amount sold**.
3. The buy-back price has no upper end. So **the loss has no cap**.
4. It gets worse. When the price rises, the debt (the value of shares owed) grows, so a losing position **gets bigger** by itself. Buying is the opposite: when it's losing, the shares you hold are worth less and the position shrinks.
5. That's why the lender (the broker) takes collateral and checks the collateral ratio every day. When it falls below the threshold, they ask you to add money or buy back.

::: why
"Gain capped at 100%, loss unlimited" comes from one asymmetry: a price can't go below zero, but has no ceiling. Buying is the reverse, so its loss stops at 100%.
:::

## What this assumes

::: assume
The borrow fee is assumed to be 4% a year on the shares' starting value (₩1,000,000), charged by the day. Trading fees, taxes and dividends are set to zero. Collateral is modelled simply as "sale proceeds + deposit". The fee rate is fixed, the lender never asks for the shares back early (no recall), and you can buy back instantly at the price you want. Real fee rates and collateral formulas follow each broker's agreement.
:::

**Do the real rules agree?**

- **Korean individual margin shorting**: the Financial Services Commission (FSC) of Korea announced that from 2025-03-31 the collateral ratio for individuals' margin shorting was lowered to **105%**, the same as for stock lending (previously 120%; collateral posted as securities is valued at a discount). In the account above, 105% is reached at about ₩14,286 (+42.9%). This uses this page's model, where collateral is "sale proceeds + deposit"; the actual formula follows the broker's agreement.
- **US practice**: a staff report of the US Securities and Exchange Commission (SEC), dated 2021-10-14, says US brokers typically require collateral of at least 50% of the shorted amount on top of the sale proceeds. The starting ratio of 150% above (₩1,000,000 proceeds + ₩500,000 deposit) has the same structure. The same report explains that because a price can rise without limit, a short seller can lose more than the initial investment.
- **Reality is rougher than the model**: fees rise on hard-to-borrow stocks, and when a price spikes the order book thins out, so you buy back higher than planned.

**Other explanations.** It's often said that "short selling pushes prices down". But every short sale must eventually be covered, so it also creates future buying demand for the same number of shares. This page's model leaves price impact out and looks only at the profit and loss of one account.

## Where it breaks

- **Spikes and gaps**: if good news comes out overnight, the next day's opening price can jump and wipe out the collateral in one go. The loss then exceeds the deposit.
- **Recall and repayment deadlines**: according to the FSC, individuals' margin shorting must be repaid within 90 days, extendable to at most 12 months. In institutional stock lending the lender can ask for the shares back at any time (recall), but individual margin shorting is guaranteed 90 days. When the deadline arrives you must repay, even at a loss.
- **Dividends**: if a dividend is paid while the shares are on loan, the lender doesn't receive it. Lending agreements usually make the borrower pay the same amount, so it becomes a cost for the short seller (the details depend on the contract).
- **Korean rules (checked 2026-12-21)**:
  - Short selling was allowed again for all stocks on 2025-03-31. The measures the FSC announced during the November 2026 slump (press releases of 11-06 and 11-30) were an exemption from the 140% collateral maintenance duty for margin loans and joint inspections for illegal short selling; there was no blanket short-selling ban.
  - As KRX explains, only institutions take part in the stock lending market, so individuals usually borrow through a broker's margin shorting. The 2021-05 individual margin-shorting scheme required first-time individuals to take prior training (30 minutes at the Korea Financial Investment Association) and a mock trading course (1 hour at KRX), with limits of 30 million won → 70 million won → no limit depending on experience. Whether that training and those limits still apply could not be confirmed, because the 2025-03 press release doesn't mention them. Check the amounts with your broker or the association.
  - If you choose an integrated account that manages margin-shorting and margin-loan collateral together, a 140% collateral ratio applies.
  - Uptick rule: a short sale order must be placed one tick above the last price. If the last price was higher than the one before it, the last price itself is also allowed (arbitrage and hedging trades are exempt).
  - Stocks that KRX designates as overheated for short selling can't be shorted for a set number of days.

## Compared with

:::: compare
::: col
**Buying (long)**

You pay money first and receive shares. The largest loss is 100% of what you paid; the gain has no cap. When the price falls and you're losing, the shares you hold are worth less and the position shrinks.
:::
::: col
**Short selling (short)**

You borrow shares first, sell them and receive money. The largest gain is 100% of what you sold; the loss has no cap. When the price rises and you're losing, the shares owed are worth more and the position grows.
:::
::::

As formulas, the two are the same. Put a quantity of 100 for buying or −100 for short selling into a single formula, `P&L = quantity × (current price − entry price)`. One sign flips the whole shape of the risk.

::: fold
**If you know JavaScript**

The same formula is the one line `qty * (price - entry)`. Flip only the sign of the quantity to compare buying with short selling.

```javascript
const pnl = (qty, entry, price) => qty * (price - entry);
for (const price of [0, 8000, 20000]) {
  console.log(price, pnl(100, 10000, price), pnl(-100, 10000, price));
}
```

Output

```text
0 -1000000 1000000
8000 -200000 200000
20000 1000000 -1000000
```
:::

## Check yourself

::: check
You shorted 100 shares at ₩10,000. If the price goes to ₩0, how much do you gain, and why can't you gain more?

₩1,000,000, 100% of the amount sold. The buy-back price can't go below ₩0, so "sale price − buy-back price" can never exceed the sale price.
:::

::: check
Using the account's debt, explain why a shorted position grows when the price rises.

What you owe is not "₩1,000,000" but "100 shares". When the price rises, the money needed to buy those 100 shares, the debt's value in won, grows. The collateral stays the same while only the debt grows, so the collateral ratio falls.
:::

::: check
Work it out without looking: from the starting state (₩500,000 deposit, 100 shares sold at ₩10,000), the price moves to ₩12,000. What are the net worth, the P&L and the collateral ratio?

Cash ₩1,500,000 − shares owed ₩1,200,000 = net worth ₩300,000, P&L −₩200,000, collateral ratio 1,500,000 ÷ 1,200,000 = 125%.
:::
