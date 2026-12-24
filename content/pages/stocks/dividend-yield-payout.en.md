---
{
  "title": "Dividend yield and payout ratio",
  "summary": "Two separate ratios: the dividend as a % of the share price (yield) and as a % of earnings (payout)."
}
---
## Why bother?

"This company pays big dividends." What does that actually mean?

It can mean two things: "if I buy at today's price, what % do I get back in dividends?" and "what % of its earnings does the company hand out?" The first is the investor's ratio; the second is the company's. Mix them up and it's unclear what is "big", and you can miss a risky dividend that pays out more than the company earns.

## Names first

- **Dividend**: cash a company hands its shareholders out of what it earned.
- **Dividend per share (DPS)**: the dividend paid on one share.
- **Dividend yield**: dividend per share ÷ share price. What % of the price you paid comes back as dividends.
- **Payout ratio**: total dividends ÷ net income. Per share, it is dividend per share ÷ EPS (earnings per share). What % of earnings is handed out.
- **Retention ratio**: 1 − payout ratio. The share kept in the company and reinvested.
- **Ex-dividend**: from this day on, a buyer no longer gets the coming dividend. With that right gone, the price should in theory drop by about the dividend.

Think of an orchard. If it picked 250 boxes of apples this year, handed 100 to its owners and replanted 150, the payout ratio is 40%. The dividend yield is "what % of the price of a share in the orchard came back as apples".

## Step by step

Here is **Gana Electronics, a made-up example company** (not a real one). Price 30,000 won, 10 million shares, net income of 25 billion won (including a 4 billion after-tax one-off gain from selling land), a dividend of 1,000 won per share, and equity of 185 billion won at the start of the year. Let's follow where the net income goes and how the price and equity change.

::: sketch
```json
{"caption": "Gana Electronics (made-up): net income split into dividends and kept earnings; price and equity change", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "net income", "add": [{"id": "r1", "type": "text", "x": 40, "y": 62, "label": "net income", "size": 18}, {"id": "r2", "type": "text", "x": 40, "y": 192, "label": "price of 1 share", "size": 18}, {"id": "ni", "type": "box", "x": 40, "y": 82, "w": 500, "h": 46, "label": "25 bn", "tone": "blue", "fill": "hachure", "size": 20}], "note": "Gana Electronics earned **25 bn won** of net income this year. The price is 30,000 won and there are 10 million shares.", "guess": {"ask": "Paying 1,000 won a share, the payout ratio is?", "choices": ["4%", "40%", "60%"], "answer": ["40%"]}}, {"title": "10 bn of dividends", "add": [{"id": "ni", "type": "box", "x": 40, "y": 82, "w": 200, "h": 46, "label": "dividend 10 bn", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "kp", "type": "box", "x": 240, "y": 82, "w": 300, "h": 46, "label": "kept 15 bn", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "t0", "type": "text", "x": 40, "y": 292, "label": "payout = 10 ÷ 25 = 40%", "tone": "red", "size": 20}], "note": "It pays 1,000 won a share, ==10 bn won of dividends== in all. That is **40%** of what it earned: a payout ratio of 40%. The other 15 bn stays in the company.", "guess": {"ask": "Dividend yield on a 30,000-won share?", "choices": ["1%", "3.33%", "40%"], "answer": ["3.33%"]}}, {"title": "dividend yield", "add": [{"id": "t0", "type": "text", "x": 40, "y": 292, "label": "payout = 10 ÷ 25 = 40%", "size": 20}, {"id": "pb", "type": "box", "x": 40, "y": 212, "w": 500, "h": 46, "label": "30,000 won", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "sl", "type": "box", "x": 523.3, "y": 212, "w": 16.7, "h": 46, "tone": "red", "fill": "solid"}, {"id": "slt", "type": "text", "x": 550, "y": 235, "label": "dividend 1,000", "tone": "red", "size": 19}, {"id": "t1", "type": "text", "x": 40, "y": 330, "label": "yield = 1,000 ÷ 30,000 = 3.33%", "tone": "red", "size": 20}], "note": "From the investor's side, a 30,000-won share pays 1,000 won: a ==dividend yield of 3.33%==. The same dividend gives a different yield at a different price.", "guess": {"ask": "Add the 15 bn kept. Equity becomes?", "choices": ["185 bn", "195 bn", "200 bn"], "answer": ["200 bn"]}}, {"title": "kept → equity", "add": [{"id": "sl", "type": "box", "x": 523.3, "y": 212, "w": 16.7, "h": 46, "tone": "blue", "fill": "solid"}, {"id": "slt", "type": "text", "x": 550, "y": 235, "label": "dividend 1,000", "size": 19}, {"id": "t1", "type": "text", "x": 40, "y": 330, "label": "yield = 1,000 ÷ 30,000 = 3.33%", "size": 20}, {"id": "t2", "type": "text", "x": 40, "y": 368, "label": "equity 185 bn + 15 bn kept = 200 bn (+8.1%)", "tone": "red", "size": 20}, {"id": "ar", "type": "arrow", "x": 546, "y": 105, "x2": 596, "y2": 105, "tone": "red"}, {"id": "art", "type": "text", "x": 604, "y": 105, "label": "into equity", "tone": "red", "size": 19}], "note": "The 15 bn kept is added to equity. Equity of 185 bn at the start of the year becomes ==200 bn== (**+8.1%**)."}, {"title": "ex-dividend", "remove": ["ar", "art"], "add": [{"id": "pb", "type": "box", "x": 40, "y": 212, "w": 483.3, "h": 46, "label": "29,000 won", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sl", "type": "box", "x": 535.3, "y": 212, "w": 16.7, "h": 46, "tone": "red", "fill": "solid"}, {"id": "t2", "type": "text", "x": 40, "y": 368, "label": "equity 185 bn + 15 bn kept = 200 bn (+8.1%)", "size": 20}, {"id": "slt", "type": "text", "x": 562, "y": 235, "label": "cash 1,000 won", "tone": "red", "size": 19}, {"id": "t3", "type": "text", "x": 40, "y": 406, "label": "ex-dividend: share 29,000 + cash 1,000 = 30,000", "tone": "red", "size": 20}], "note": "On the ex-dividend day the price drops, in theory, to **29,000 won**, because the right to the dividend is gone. But you get 1,000 won, so ==your wealth is unchanged== at 30,000 (ignoring tax and that day's market moves).", "guess": {"ask": "Income 8 bn, dividends 10 bn. Payout?", "choices": ["80%", "100%", "125%"], "answer": ["125%"]}}, {"title": "income falls", "add": [{"id": "ni", "type": "box", "x": 40, "y": 82, "w": 160, "h": 46, "label": "8 bn", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "kp", "type": "box", "x": 40, "y": 136, "w": 200, "h": 34, "label": "dividend 10 bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "t0", "type": "text", "x": 40, "y": 292, "label": "payout = 10 ÷ 8 = 125%", "tone": "red", "size": 20}, {"id": "pb", "type": "box", "x": 40, "y": 212, "w": 483.3, "h": 46, "label": "29,000 won", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "sl", "type": "box", "x": 535.3, "y": 212, "w": 16.7, "h": 46, "tone": "blue", "fill": "solid"}, {"id": "slt", "type": "text", "x": 562, "y": 235, "label": "cash 1,000 won", "size": 19}, {"id": "t3", "type": "text", "x": 40, "y": 406, "label": "ex-dividend: share 29,000 + cash 1,000 = 30,000", "size": 20}, {"id": "kpt", "type": "text", "x": 252, "y": 153, "label": "2 bn more than income", "tone": "red", "size": 18}], "note": "Next year income falls to **8 bn** but the 10 bn dividend is kept: a payout of ==125%==. It pays out more than it earns, so the missing 2 bn comes from saved cash or borrowing."}]}
```
:::

The top bar is net income (billions of won); the middle bar is the price of one share (won). The lines below pile up one per step, and red marks what changed in this step.

```python
price, dps, shares = 30_000, 1_000, 10_000_000
net_income, adj_net_income = 25.0, 21.0         # billions of won (adjusted = without the one-off)
equity_begin = 185.0

dividends = dps * shares / 1_000_000_000        # total dividends (billions of won)
print("dividend yield:", f"{dps / price:.2%}")
print("payout ratio:", f"{dividends / net_income:.0%}", "/ without the one-off:", f"{dividends / adj_net_income:.1%}")
print("payout / P/E:", f"{(dividends / net_income) / 12:.2%}")
kept = net_income - dividends
print("kept:", kept, "bn -> equity at year end", equity_begin + kept, f"(+{kept / equity_begin:.1%})")
print("ex-dividend: share", price - dps, "+ dividend due", dps, "=", price - dps + dps)
print("income falls to 8 bn, dividend kept:", f"payout {dividends / 8:.0%}")
print("price falls to 20,000 won, yield on last dividend:", f"{dps / 20_000:.0%}")
```

Output

```text
dividend yield: 3.33%
payout ratio: 40% / without the one-off: 47.6%
payout / P/E: 3.33%
kept: 15.0 bn -> equity at year end 200.0 (+8.1%)
ex-dividend: share 29000 + dividend due 1000 = 30000
income falls to 8 bn, dividend kept: payout 125%
price falls to 20,000 won, yield on last dividend: 5%
```

## Why it works

1. Dividend yield is dividend per share ÷ price.
2. Dividing top and bottom by EPS doesn't change it, and gives (dividend per share ÷ EPS) ÷ (price ÷ EPS).
3. The first part is the payout ratio and the second the P/E. So **dividend yield = payout ratio ÷ P/E**: 40% ÷ 12 = 3.33%.
4. So a high yield can mean "it hands out a lot" or "the price is low relative to earnings (a low P/E)". Look at the two ratios separately to tell which.

::: assume
**Assumptions**: the picture of the price dropping by the dividend on the ex-dividend day, leaving shareholders just as rich, is Miller and Modigliani's (1961) model. They showed that in a perfect market with no taxes or trading costs and a fixed investment plan, dividend policy doesn't change a company's value.

**Do real data agree?** A paper by Elton, Gruber and Blake sums up that almost all research on ex-dividend days has found prices fall by less than the dividend. That fits a tax explanation: when dividends are taxed more heavily than capital gains, that is what you'd expect.

**Another explanation**: the same paper notes a counter-argument that the smaller drop comes not from taxes but from market microstructure, the details of how trading actually happens.
:::

## Where it breaks

- **Payout above 100%**: if income falls to 8 billion won but the 10 billion dividend is kept, the payout ratio is 125%. The missing money comes from saved cash or borrowing, which can't last. Lintner (1956) reported that managers set a target payout, pass earnings changes into dividends only bit by bit, and hate cutting dividends. So when earnings fall, the dividend often stays put for a while and the payout ratio can spike.
- **The yield trap**: if the price falls to 20,000 won, the yield on last year's dividend looks like 5%. But if the price fell because earnings got worse, the next dividend may shrink. A yield computed from past dividends promises nothing.
- **Special dividends**: count a one-time dividend from selling assets as if it were regular, and the yield looks inflated.
- **One-off gains and losses**: a one-off boost to net income makes the payout ratio look low. For Gana Electronics, using the 21 billion without the one-off gives 47.6%, not 40%. With a loss the ratio turns negative and means nothing.
- **Share buybacks**: another way to return money to shareholders, so dividends alone can understate what shareholders get back.
- **Record dates and tax**: the company sets and announces the date that decides who gets the dividend, so check its filing. For tax, see the stock tax page.

## Check yourself

::: check
Two companies both have a 4% dividend yield. One has a payout ratio of 80%, the other 30%. What is each P/E, and what's different?

P/E = payout ratio ÷ dividend yield, so 20 and 7.5. The first yields a lot because it hands out most of its earnings; the second because its price is low relative to earnings.
:::

::: check
If the price drops by 1,000 won on the ex-dividend day, did the shareholder lose money? Explain in your own words.

In theory, no. The shares lost value, but the shareholder gained the right to a 1,000-won dividend. That's why performance is measured as total return: price change plus dividends.
:::

::: check
Redo it without looking: a company has a price of 50,000 won, EPS of 4,000 won and a dividend of 1,500 won per share. Find its dividend yield and payout ratio, and check that yield = payout ÷ P/E.

Yield is 1,500 ÷ 50,000 = 3%, payout is 1,500 ÷ 4,000 = 37.5%, and the P/E is 12.5. 37.5% ÷ 12.5 = 3%, so it checks out.
:::
