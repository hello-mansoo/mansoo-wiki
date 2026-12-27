---
{
  "title": "Bonus issues and other changes in the share count",
  "summary": "New shares handed out for free. There are more of them, yet the company and your piece of it stay the same."
}
---
## Why bother?

"One free share for every share you own!" When a bonus issue is announced, message boards light up. Free shares: are you richer now?

A few days later you open your account and the price has halved. Are you ruined? Neither. Once you have sorted out the ways a share count can change, no headline needs to startle you. You only ask two things: **did money come into the company, and did my piece change?**

## Names first

- **Bonus issue**: without taking any payment, the company moves reserves it has built up into paid-in capital, creates new shares for that amount and hands them to shareholders in proportion.
- **Paid-in capital**: one part of equity, recorded as par value × number of shares.
- **Reserves**: the record of equity kept outside paid-in capital, such as what buyers paid above par value or a slice set aside from profits.
- **Stock split**: cutting the par value so that one share becomes several. Nothing moves in the books.
- **Capital reduction**: lowering paid-in capital by cutting the number of shares or the par value. When shareholders receive no money for it, it is a reduction without compensation.
- **Ex-rights**: the right to new shares comes off, and the reference price is lowered.

It is like changing one 10,000-won note into two 5,000-won notes. The wallet is thicker; it buys the same things.

## Step by step

**Gana Electronics**, a made-up company, gives one new share for each share held. It has 10 million shares at 30,000 won, and with a par value of 5,000 won its paid-in capital is 50 billion won. I own 100 shares.

The rule is the rights offering formula with zero money coming in. **Ex-rights price = old market cap ÷ the new number of shares.**

::: sketch
```json
{"caption": "A one-for-one bonus issue at Gana Electronics (made-up): the books and my account", "kind": "frames", "width": 640, "height": 412, "frames": [{"title": "Start", "add": [{"id": "t1", "type": "text", "x": 24, "y": 30, "label": "Equity (the books)", "tone": "gray", "size": 18}, {"id": "s0", "type": "box", "x": 24, "y": 60, "w": 120, "h": 120, "tone": "gray", "fill": "hachure"}, {"id": "n0", "type": "text", "x": 156, "y": 120, "label": "earnings kept 80 bn", "size": 17}, {"id": "s1", "type": "box", "x": 24, "y": 180, "w": 120, "h": 105, "tone": "yellow", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 156, "y": 232.5, "label": "reserves 70 bn", "size": 17}, {"id": "s2", "type": "box", "x": 24, "y": 285, "w": 120, "h": 75, "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "text", "x": 156, "y": 322.5, "label": "capital 50 bn", "size": 17}, {"id": "sum", "type": "text", "x": 24, "y": 382, "label": "total 200 bn won", "tone": "blue", "size": 19}, {"id": "t2", "type": "text", "x": 366, "y": 30, "label": "My account", "tone": "gray", "size": 18}, {"id": "sh", "type": "box", "x": 366, "y": 60, "w": 250, "h": 50, "label": "100 shares", "size": 20}, {"id": "by", "type": "text", "x": 366, "y": 138, "label": "× 30,000 won", "size": 20}, {"id": "eq", "type": "text", "x": 366, "y": 184, "label": "= 3 m won", "tone": "blue", "size": 26}], "note": "Equity of 200 billion won is recorded as 50 bn of paid-in capital, 70 bn of reserves and 80 bn of earnings kept. I hold ==100 shares, 3 million won==.", "guess": {"ask": "50 bn moves into paid-in capital. Total equity?", "choices": ["rises", "stays", "falls"], "answer": ["stays"]}}, {"title": "A number moves", "add": [{"id": "s1", "type": "box", "x": 24, "y": 180, "w": 120, "h": 30, "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 156, "y": 195, "label": "reserves 20 bn", "tone": "red", "size": 17}, {"id": "s2", "type": "box", "x": 24, "y": 210, "w": 120, "h": 150, "tone": "red", "fill": "hachure"}, {"id": "n2", "type": "text", "x": 156, "y": 285, "label": "capital 100 bn", "tone": "red", "size": 17}, {"id": "due", "type": "box", "x": 366, "y": 230, "w": 250, "h": 50, "label": "100 shares on the way", "tone": "yellow", "size": 18}], "note": "10 million new shares × 5,000 won of par value = **50 billion won** moves from reserves to paid-in capital. The total is ==still 200 billion==, and no money came in.", "guess": {"ask": "On the ex-rights day my account shows…", "choices": ["3 m won", "1.5 m won"], "answer": ["1.5 m won"]}}, {"title": "Ex-rights", "add": [{"id": "s1", "type": "box", "x": 24, "y": 180, "w": 120, "h": 30, "tone": "yellow", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 156, "y": 195, "label": "reserves 20 bn", "size": 17}, {"id": "s2", "type": "box", "x": 24, "y": 210, "w": 120, "h": 150, "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "text", "x": 156, "y": 285, "label": "capital 100 bn", "size": 17}, {"id": "by", "type": "text", "x": 366, "y": 138, "label": "× 15,000 won", "tone": "red", "size": 20}, {"id": "eq", "type": "text", "x": 366, "y": 184, "label": "= 1.5 m won", "tone": "red", "size": 26}, {"id": "due2", "type": "text", "x": 366, "y": 308, "label": "+ 1.5 m won", "size": 20}], "note": "On the day the right comes off, the reference price is 30,000 ÷ 2 = **15,000 won**. The account shows 100 shares, 1.5 million won, but 100 more are on the way.", "guess": {"ask": "Once the new shares arrive, I hold…", "choices": ["1.5 m won", "3 m won", "6 m won"], "answer": ["3 m won"]}}, {"title": "The new shares arrive", "remove": ["due", "due2"], "add": [{"id": "sh", "type": "box", "x": 366, "y": 60, "w": 250, "h": 50, "label": "200 shares", "tone": "red", "size": 20}, {"id": "by", "type": "text", "x": 366, "y": 138, "label": "× 15,000 won", "size": 20}, {"id": "eq", "type": "text", "x": 366, "y": 184, "label": "= 3 m won", "tone": "blue", "size": 26}, {"id": "same", "type": "text", "x": 366, "y": 230, "label": "the same as before", "tone": "blue", "size": 20}], "note": "Some weeks later the 100 new shares arrive. 200 shares × 15,000 won = ==3 million won==, the same as at the start."}]}
```
:::

The bar on the left is the company's equity; my account is on the right. Only the sections of the bar move. Its full height never changes.

```python
EOK = 100_000_000                                    # 100 million won
price, shares, par = 30_000, 10_000_000, 5_000
capital, reserve, earned = 500 * EOK, 700 * EOK, 800 * EOK   # paid-in capital, reserves, retained earnings
mine = 100

new = shares                                         # one for one
move = new * par                                     # what moves from reserves to capital
print(f"equity before: {capital / 1e9:.0f} + {reserve / 1e9:.0f} + {earned / 1e9:.0f} = {(capital + reserve + earned) / 1e9:,.0f} bn")
capital, reserve = capital + move, reserve - move
print(f"equity after : {capital / 1e9:.0f} + {reserve / 1e9:.0f} + {earned / 1e9:.0f} = {(capital + reserve + earned) / 1e9:,.0f} bn")

ex = price * shares / (shares + new)
print(f"ex-rights price {ex:,.0f} won")
print(f"my piece before {mine * price:,}, after {mine * 2 * ex:,.0f}")
```

Output

```text
equity before: 50 + 70 + 80 = 200 bn
equity after : 100 + 20 + 80 = 200 bn
ex-rights price 15,000 won
my piece before 3,000,000, after 3,000,000
```

### Every way the share count changes

| What happens | Money into the company | Shares | Price, by arithmetic | My piece |
|---|---|---|---|---|
| Rights offering | Comes in | More | A little lower | The same if you subscribe or sell the right |
| Bonus issue | None | More | Lower by the ratio | The same |
| Stock split | None | More | Lower by the ratio | The same |
| Reduction without compensation (shares merged) | None | Fewer | Higher by the ratio | The same, but look at the reason |
| Buying back shares and cancelling them | Goes out | Fewer | Depends on the price paid | Larger if they were cheap |

## Why it works

1. The factories, cash and patents of the company are the same the day before and the day after a bonus issue.
2. The same company is now cut into 20 million pieces instead of 10 million, so one piece is worth half.
3. I hold exactly twice as many pieces, each worth half. My piece of the company has not changed.

Then why do companies do it? A lower price per share and more shares make trading easier. It can also be a way to show confidence: "we have this much in reserve". Whether that confidence is deserved has to be checked separately, in profits and cash.

## Where it breaks

- **When your account seems to have halved.** The price drops on the ex-rights day, but the new shares arrive some weeks later. In between, the account shows only half. Look up the listing date of the new shares and breathe out.
- **Chasing a jump after the announcement.** The Korea Capital Market Institute (2022) found that since 2020, shares with bonus issues surged right after the announcement and on the ex-rights day, and that the effect was short-lived. Individual investors bought heavily after the news while institutions kept selling. In some cases insiders and early investors sold at that moment.
- **"It got cheap" after the ex-rights day.** From 30,000 to 15,000 is no discount. Check whether the market cap is unchanged and you know at once.
- **The reason behind a capital reduction.** By arithmetic my piece stays the same, but it is often done to wipe accumulated losses off the books. A rights offering may follow, so read the next filing too.
- **A rights offering and a bonus issue together.** First new shares are sold, then free ones are handed out. Work out the two steps one at a time. The money is only in the first.

## Check yourself

::: check
You own 50 shares at 12,000 won, and the company gives 0.5 new shares per share. What is the ex-rights price, and what is your holding worth afterwards?

The price is 12,000 ÷ 1.5 = 8,000 won. You hold 50 + 25 = 75 shares, and 75 × 8,000 = 600,000 won, the same as 50 × 12,000.
:::

::: check
"In a bonus issue, the company gives money to its shareholders." Is that right?

No. No money left the company and none came in. A number moved from reserves to paid-in capital, and the pieces were multiplied to match. Handing out money is called a dividend.
:::

::: check
Without looking: tell a rights offering, a bonus issue and a reduction without compensation apart with two questions, "did money come in?" and "did my piece change?"

In a rights offering money comes in, and my piece is kept if I subscribe or sell the right. In a bonus issue, neither. In a reduction without compensation, neither, but it can be a sign of losses being wiped away, so look at the reason.
:::
