---
{
  "title": "Rights offering (paid-in capital increase)",
  "summary": "A company sells new shares to raise money. Whether that is good or bad depends on what the money earns."
}
---
## Why bother?

A company you own announces a rights offering, and its share price drops. Money is coming in, so why does the price fall?

A company can raise a large sum in three ways: earn it, borrow it, or sell new shares. The third is a paid-in capital increase. The money never has to be repaid, which gives the company room to breathe, but for shareholders it can mean **the same pizza shared among more people**. What matters is whether the pizza grows by as much.

## Names first

- **Paid-in capital increase**: the company issues new shares and is paid for them, so its equity grows.
- **New shares and the issue price**: the freshly issued shares and what one of them costs. The price is usually set below the market; otherwise people would simply buy in the market.
- **Dilution**: more shares make the piece that belongs to one share (its ownership, its earnings) smaller.
- **Preemptive right**: the right to buy new shares first. When a listed Korean company offers shares to its shareholders, it has to issue this right as a **tradable certificate**.
- **Ex-rights**: from this day on, a share you buy no longer carries the right to new shares. The reference price is lowered by what came off.
- **Unsubscribed shares**: new shares nobody signed up for.

There are three kinds, by who gets to buy.

| Kind | Who can buy | What it means for current shareholders |
|---|---|---|
| Rights offering | Current shareholders, in proportion to their holding | Pay more and you keep your share of the company |
| Public offering | Anyone | Miss it and your share of the company shrinks |
| Third-party placement | A party the company picks | Your share shrinks with no chance to buy. Who the buyer is matters |

## Where we start

We use **Gana Electronics**, a made-up company.

- 30,000 won × 10 million shares = a market cap of 300 billion won
- Net income of 25 billion won a year, so earnings per share (EPS) of 2,500 won and a price-to-earnings ratio (PER) of 12
- I own 100 shares, worth 3 million won

Gana announces a **rights offering**: 2.5 million new shares at 20,000 won each, to raise 50 billion won. Every 4 shares give the right to buy 1, so I get rights to 25 new shares.

## Step by step

There are two rules. **Ex-rights price = (old market cap + money coming in) ÷ the new number of shares**, and **the value of one right = ex-rights price − issue price**.

::: sketch
```json
{"caption": "A rights offering at Gana Electronics (made-up): what happens to the company and to my account", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "Start", "add": [{"id": "co", "type": "text", "x": 24, "y": 28, "label": "The company (Gana)", "tone": "gray", "size": 18}, {"id": "price", "type": "box", "x": 24, "y": 48, "w": 190, "h": 48, "label": "30,000 won", "size": 20}, {"id": "times", "type": "text", "x": 226, "y": 72, "label": "×", "size": 20}, {"id": "shares", "type": "box", "x": 252, "y": 48, "w": 170, "h": 48, "label": "10 m shares", "size": 20}, {"id": "cap", "type": "text", "x": 440, "y": 72, "label": "= 300 bn won", "size": 20}, {"id": "mid", "type": "line", "x": 24, "y": 212, "x2": 616, "y2": 212, "tone": "gray"}, {"id": "me", "type": "text", "x": 24, "y": 238, "label": "My account", "tone": "gray", "size": 18}, {"id": "mine", "type": "box", "x": 24, "y": 262, "w": 230, "h": 48, "label": "100 × 30,000 won", "size": 18}, {"id": "sum", "type": "text", "x": 440, "y": 286, "label": "= 3 m won", "size": 20}], "note": "Gana's market cap is 300 billion won. I own ==100 shares, worth 3 million won==."}, {"title": "Announcement", "add": [{"id": "deal", "type": "box", "x": 24, "y": 128, "w": 398, "h": 48, "label": "2.5 m new shares at 20,000 won", "tone": "red", "size": 18}, {"id": "right", "type": "box", "x": 24, "y": 334, "w": 398, "h": 48, "label": "the right to buy 25 new shares", "tone": "red", "size": 18}], "note": "The company says it will sell 2.5 million new shares at 20,000 won. Every 4 shares give the right to buy 1, so I receive **25 rights**.", "guess": {"ask": "What is the reference price once the right comes off?", "choices": ["30,000", "28,000", "20,000"], "answer": ["28,000"]}}, {"title": "Ex-rights", "add": [{"id": "price", "type": "box", "x": 24, "y": 48, "w": 190, "h": 48, "label": "28,000 won", "tone": "red", "size": 20}, {"id": "cap", "type": "text", "x": 440, "y": 72, "label": "= 280 bn won", "tone": "red", "size": 20}, {"id": "deal", "type": "box", "x": 24, "y": 128, "w": 398, "h": 48, "label": "2.5 m new shares at 20,000 won", "size": 18}, {"id": "mine", "type": "box", "x": 24, "y": 262, "w": 230, "h": 48, "label": "100 × 28,000 won", "tone": "red", "size": 18}, {"id": "sum", "type": "text", "x": 440, "y": 286, "label": "= 2.8 m won", "tone": "red", "size": 20}, {"id": "right", "type": "box", "x": 24, "y": 334, "w": 230, "h": 48, "label": "25 rights × 8,000", "tone": "red", "size": 18}, {"id": "rsum", "type": "text", "x": 440, "y": 358, "label": "= 0.2 m won", "tone": "red", "size": 20}, {"id": "tot", "type": "text", "x": 24, "y": 406, "label": "together 3 m won, unchanged", "tone": "blue", "size": 20}], "note": "On the day the right comes off, the reference price is (300 bn + 50 bn) ÷ 12.5 m shares = **28,000 won**. One right is worth 28,000 − 20,000 = **8,000 won**. Shares and rights together are ==still 3 million won==.", "guess": {"ask": "I pay nothing and sell nothing. My account?", "choices": ["still 3 m", "2.8 m", "3.5 m"], "answer": ["2.8 m"]}}, {"title": "Three paths", "remove": ["mine", "sum", "right", "rsum", "tot"], "add": [{"id": "price", "type": "box", "x": 24, "y": 48, "w": 190, "h": 48, "label": "28,000 won", "size": 20}, {"id": "cap", "type": "text", "x": 440, "y": 72, "label": "= 280 bn won", "size": 20}, {"id": "b0", "type": "box", "x": 24, "y": 258, "w": 188, "h": 160, "tone": "blue"}, {"id": "a0", "type": "text", "x": 36, "y": 282, "label": "subscribe", "tone": "blue", "size": 18}, {"id": "h0", "type": "text", "x": 36, "y": 314, "label": "125 shares", "size": 17}, {"id": "v0", "type": "text", "x": 36, "y": 350, "label": "3.5 m won", "tone": "blue", "size": 22}, {"id": "d0", "type": "text", "x": 36, "y": 392, "label": "paid in 0.5 m", "size": 15}, {"id": "b1", "type": "box", "x": 226, "y": 258, "w": 188, "h": 160, "tone": "blue"}, {"id": "a1", "type": "text", "x": 238, "y": 282, "label": "sell the rights", "tone": "blue", "size": 18}, {"id": "h1", "type": "text", "x": 238, "y": 314, "label": "100 sh + 0.2 m", "size": 17}, {"id": "v1", "type": "text", "x": 238, "y": 350, "label": "3 m won", "tone": "blue", "size": 22}, {"id": "d1", "type": "text", "x": 238, "y": 392, "label": "same as before", "size": 15}, {"id": "b2", "type": "box", "x": 428, "y": 258, "w": 188, "h": 160, "tone": "red"}, {"id": "a2", "type": "text", "x": 440, "y": 282, "label": "do nothing", "tone": "red", "size": 18}, {"id": "h2", "type": "text", "x": 440, "y": 314, "label": "100 shares", "size": 17}, {"id": "v2", "type": "text", "x": 440, "y": 350, "label": "2.8 m won", "tone": "red", "size": 22}, {"id": "d2", "type": "text", "x": 440, "y": 392, "label": "0.2 m is lost", "size": 15}], "note": "Now I choose. **Subscribe**: pay in 0.5 million and hold 3.5 million. **Sell the rights**: keep 3 million. **Do nothing**: the rights expire and 2.8 million is left.", "guess": {"ask": "With 12.5 m shares, earnings per share will…", "choices": ["rise", "stay", "fall"], "answer": ["fall"]}}, {"title": "New shares listed", "remove": ["deal"], "add": [{"id": "shares", "type": "box", "x": 252, "y": 48, "w": 170, "h": 48, "label": "12.5 m shares", "tone": "red", "size": 20}, {"id": "cap", "type": "text", "x": 440, "y": 72, "label": "= 350 bn won", "tone": "red", "size": 20}, {"id": "cash", "type": "text", "x": 24, "y": 132, "label": "50 bn won came in", "tone": "red", "size": 20}, {"id": "eps", "type": "text", "x": 24, "y": 172, "label": "earnings per share 2,500 → 2,000", "tone": "red", "size": 20}], "note": "The new shares are listed, 12.5 million in all. The company has **50 billion won** more, but the same profit is shared by more shares, so earnings per share fall from 2,500 to **2,000 won** (dilution).", "guess": {"ask": "The new money earns 15% a year. The price is…", "choices": ["above 28,000", "below 28,000"], "answer": ["above 28,000"]}}, {"title": "A year later", "add": [{"id": "shares", "type": "box", "x": 252, "y": 48, "w": 170, "h": 48, "label": "12.5 m shares", "size": 20}, {"id": "cap", "type": "text", "x": 440, "y": 72, "label": "= 350 bn won", "size": 20}, {"id": "me", "type": "text", "x": 24, "y": 238, "label": "A year later: what does the 50 bn earn?", "tone": "gray", "size": 18}, {"id": "cash", "type": "text", "x": 24, "y": 132, "label": "50 bn won came in", "size": 20}, {"id": "eps", "type": "text", "x": 24, "y": 172, "label": "earnings per share 2,500 → 2,000", "size": 20}, {"id": "a0", "type": "text", "x": 36, "y": 282, "label": "new plant 15%", "tone": "blue", "size": 18}, {"id": "h0", "type": "text", "x": 36, "y": 314, "label": "EPS 2,600", "size": 17}, {"id": "v0", "type": "text", "x": 36, "y": 350, "label": "31,200 won", "tone": "blue", "size": 22}, {"id": "d0", "type": "text", "x": 36, "y": 392, "label": "above 28,000", "size": 15}, {"id": "b1", "type": "box", "x": 226, "y": 258, "w": 188, "h": 160, "tone": "red"}, {"id": "a1", "type": "text", "x": 238, "y": 282, "label": "repay debt 4%", "tone": "red", "size": 18}, {"id": "h1", "type": "text", "x": 238, "y": 314, "label": "EPS 2,160", "size": 17}, {"id": "v1", "type": "text", "x": 238, "y": 350, "label": "25,920 won", "tone": "red", "size": 22}, {"id": "d1", "type": "text", "x": 238, "y": 392, "label": "below 28,000", "size": 15}, {"id": "a2", "type": "text", "x": 440, "y": 282, "label": "cover losses 0%", "tone": "red", "size": 18}, {"id": "h2", "type": "text", "x": 440, "y": 314, "label": "EPS 2,000", "size": 17}, {"id": "v2", "type": "text", "x": 440, "y": 350, "label": "24,000 won", "tone": "red", "size": 22}, {"id": "d2", "type": "text", "x": 440, "y": 392, "label": "lowest", "size": 15}], "note": "Now the new money goes to work. If the PER stays at 12, a plant that earns 15% gives 31,200 won, repaying debt at 4% gives 25,920, and covering losses gives 24,000. ==What the money is used for== decides."}]}
```
:::

The company is at the top, my account at the bottom. Red marks what this step changed. Look closely at the three paths in the fourth step.

```python
EOK = 100_000_000                                   # 100 million won
price, shares, profit = 30_000, 10_000_000, 250 * EOK
issue, new = 20_000, 2_500_000                      # issue price, new shares
mine = 100

cash = issue * new                                  # money the company receives
ex = (price * shares + cash) / (shares + new)       # ex-rights price
rights = mine * new // shares                       # rights I receive
right_value = ex - issue                            # value of one right
print(f"cash in {cash / 1e9:,.0f} bn, ex-rights price {ex:,.0f}, one right {right_value:,.0f}")

print(f"subscribe : {(mine + rights) * ex:,.0f} (paid in {rights * issue:,})")
print(f"sell      : {mine * ex + rights * right_value:,.0f}")
print(f"do nothing: {mine * ex:,.0f}")

per = 12
print(f"EPS: {profit / shares:,.0f} -> {profit / (shares + new):,.0f}")
for name, rate in [("new plant 15%", 0.15), ("break-even 1/PER", 1 / per), ("repay debt 4%", 0.04), ("cover losses 0%", 0.0)]:
    eps = (profit + cash * rate) / (shares + new)
    print(f"{name}: EPS {eps:,.0f}, at PER 12 {eps * per:,.0f} won")
```

Output

```text
cash in 50 bn, ex-rights price 28,000, one right 8,000
subscribe : 3,500,000 (paid in 500,000)
sell      : 3,000,000
do nothing: 2,800,000
EPS: 2,500 -> 2,000
new plant 15%: EPS 2,600, at PER 12 31,200 won
break-even 1/PER: EPS 2,333, at PER 12 28,000 won
repay debt 4%: EPS 2,160, at PER 12 25,920 won
cover losses 0%: EPS 2,000, at PER 12 24,000 won
```

## Why it works

1. The company sells new shares at 20,000 won, below the market price of 30,000. Mix expensive pieces with cheap ones and the average piece falls to 28,000.
2. The missing 2,000 won did not vanish; it **moved into the right**. Four shares lose 8,000 won together, and the one right those four shares received is worth 8,000. Subscribe or sell the right, and you lose nothing.
3. Do nothing, and you have given that 8,000 won away. For my 25 rights that is 200,000 won.
4. So far this only divides things up. What makes the deal good or bad is **what the 50 billion won earns each year**. At a PER of 12, shareholders bought at a price that earns about 8.3% a year (1 ÷ 12). New money that earns more helps the share price; new money that earns less weighs on it.

### When is it good, and when is it not?

| Where to look in the filing | Worth some hope | Worth some care |
|---|---|---|
| What the money is for | A plant with orders waiting, an investment with visible returns | Running costs, covering losses, meeting a debt that falls due |
| Size | Small next to the market cap | Nearly as many new shares as there are now |
| Discount | Close to the market price | Sold far below it |
| Kind and buyer | A long-term investor buying near the market price | An unknown party buying cheaply |
| Large shareholders | They subscribe in full | They skip it or take only a part |
| How often | Once in some years, for a clear reason | Again every year |

Raising equity to repay debt is not always bad. If the danger of missing interest payments goes away, the company survives, and that alone can lift a depressed price. This table is a **list of questions**, not of answers. The answers are in the registration statement on Korea's disclosure site DART, under the use of proceeds.

## What this assumes

::: assume
The ex-rights price is arithmetic that assumes the announcement carries no news about the company's value. The prices a year later assume the PER stays at 12 and leave out tax. Less debt can mean less risk and a higher PER; offering after offering can mean a lower one.
:::

- **In practice the price tends to fall at the announcement.** In studies of US public offerings from the 1980s, it dropped by about 2% to 3% on average (as summed up by Heron and Lie, 2004). That is not a measurement of Korean rights offerings, and an average hides large differences.
- **Why does it fall?** Myers and Majluf (1984) explain it this way. Managers know the company best, and selling shares pays most when the price is too high. So investors read an offering as a sign that the shares are expensive now.
- **There are other explanations.** The shares about to arrive may weigh on the price, or the company may not have convinced people that it needs the money. Hanwha Aerospace announced a rights offering of 3.6 trillion won on 20 March 2025, and its shares fell 13% the next day. The money was meant for investment, but critics asked why a company with record results was turning to its shareholders, and on 8 April it cut the offering to 2.3 trillion won. Even with a sensible use for the money, the market dislikes a missing answer to **why this way**.

## Where it breaks

- **Forgetting the right.** A right does not turn into a share by itself. You subscribe or sell within the set period, and after that it is gone. In the example that costs 200,000 won.
- **The issue price moves.** The first price is a plan; the final one is set from the share price just before subscription. If the shares fall in between, the company also raises less.
- **Taking the ex-rights drop for a crash.** From 30,000 to 28,000 is arithmetic. Only what falls beyond that is the market's opinion.
- **"A chance to buy cheaply."** Compare the issue price of 20,000 with **28,000**, not with 30,000. And even that holds only if the price lasts until the new shares are listed.
- **The regulator is choosy too.** Since February 2025, Korea's Financial Supervisory Service has given a closer review to offerings that meet certain criteria, such as their size, their discount or a fight over control.

## Compared with

:::: compare
::: col
**Selling new shares**

- Money comes in
- Nothing to repay, no interest
- More shares, so a smaller piece per share
- If the money earns well, the piece grows back
:::
::: col
**Debt (loans, bonds)**

- Money comes in
- Interest, and repayment when it falls due
- The number of shares stays the same
- If it cannot be repaid, the company is in danger
:::
::::

A bonus issue only sounds similar: not one won comes in. See [Bonus issue](/wiki/stocks/bonus-issue).

## Check yourself

::: check
A company with 1 million shares at 10,000 won sells 1 million new shares to its shareholders at 6,000 won. What are the ex-rights price and the value of one right?

(10,000 × 1 m + 6,000 × 1 m) ÷ 2 m = 8,000 won, and one right is worth 8,000 − 6,000 = 2,000 won. Each share receives one right, and 8,000 + 2,000 = 10,000, the same as at the start.
:::

::: check
A friend with 100 shares of Gana says, "I have no spare money, so I'll leave it." What do you tell them?

They can sell the rights even without money to subscribe. Doing nothing leaves 2.8 million won; selling the 25 rights brings 200,000 won and keeps the total at 3 million.
:::

::: check
How much does the new money have to earn each year to help shareholders? Explain it in your own words.

1 ÷ PER is the mark, about 8.3% at a PER of 12. Earn more, and one share is worth more than the ex-rights price; earn less, and it is worth less. All of this assumes the PER stays the same.
:::

::: check
Without looking: pick a real rights offering and write one line each on its kind, the use of the money, the share of new stock, and whether the large shareholders will subscribe.

With the four lines in hand, answer "will this money earn more than 1 ÷ PER?" before you say good or bad. If you cannot find grounds for an answer, that is the thing to look up.
:::
