---
{
  "title": "Risk-off and the safe-haven dollar",
  "summary": "When world markets get nervous, money rushes into dollars and the won weakens; a shortage of dollars makes it worse."
}
---
## Why bother?

Nothing has happened to Korea's economy, so why does won per dollar jump every time the world gets nervous?

On days of war, financial crisis or epidemic, this happens a lot, and interest rate gaps or the current account can't explain it well. There is a separate force, the flight from risk, and it often works in the opposite direction from interest rate gaps. Knowing it helps you anticipate how foreign assets and the exchange rate move together in a crisis.

## Names first

- **Risk-off**: a phase when rising uncertainty makes investors sell risky assets (stocks, emerging-market assets) and move to safe ones. The opposite is risk-on.
- **Safe-haven currency**: a currency that gains value in risk-off phases. Research mostly names the Swiss franc, the yen, and the dollar against emerging-market currencies.
- **Dollar funding**: borrowing in dollars. Banks and companies worldwide owe a lot of dollars, so in a crisis demand piles up to repay dollar debts as they come due.
- **Central bank swap line**: an agreement in which central banks deposit their own currency and borrow the other's. With one from the US Federal Reserve (the Fed), a central bank can supply dollars at home.

Think of a shelter in a storm. When the rain pours, everyone runs to the building that looks sturdiest (the dollar), and the price of a ticket in (the exchange rate) jumps.

## Step by step

One risk-off week for an invented foreign investor (an illustration, not a real record). This investor holds Korean stocks in won but measures results **in dollars**. We start with 14.5 trillion won of stock, a rate of 1,450, and a dollar value of $10.0 billion.

::: sketch
```json
{"caption": "An invented foreign investor's risk-off week (illustration), and the real won-dollar rate in March 2020 (ECOS)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "A calm day", "add": [{"id": "lh", "type": "text", "x": 24, "y": 34, "label": "the investor's books", "tone": "mute", "size": 18}, {"id": "l1", "type": "text", "x": 24, "y": 72, "label": "stocks (in won)", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 24, "y": 102, "label": "14.5tn won", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 146, "label": "rate", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 24, "y": 176, "label": "1,450 won", "size": 24}, {"id": "l3", "type": "text", "x": 24, "y": 220, "label": "value in dollars", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 24, "y": 252, "label": "$10.0bn", "size": 26}, {"id": "div", "type": "line", "x": 268, "y": 30, "x2": 268, "y2": 390, "tone": "mute"}, {"id": "stk", "type": "box", "x": 296, "y": 52, "w": 160, "h": 48, "label": "Korean stocks", "size": 19}, {"id": "fxm", "type": "box", "x": 450, "y": 176, "w": 160, "h": 48, "label": "FX market", "size": 19}], "note": "A foreign investor holds **14.5 trillion won** of Korean stocks. At 1,450 won per dollar that's ==$10.0 billion==. This investor measures results in dollars.", "guess": {"ask": "Crisis news: stocks fall 10%. The dollar value falls…", "choices": ["−3%", "−10%", "−13%"], "answer": ["−10%"]}}, {"title": "Crisis news", "add": [{"id": "v1", "type": "text", "x": 24, "y": 102, "label": "13.05tn won", "tone": "red", "size": 24}, {"id": "v3", "type": "text", "x": 24, "y": 252, "label": "$9.0bn", "tone": "red", "size": 26}, {"id": "chg", "type": "text", "x": 24, "y": 296, "label": "−10.0%", "tone": "red", "size": 22}, {"id": "stk", "type": "box", "x": 296, "y": 52, "w": 160, "h": 48, "label": "stocks −10%", "tone": "red", "fill": "hachure", "size": 19}], "note": "Crisis news spreads and Korean stocks fall **10%**. The stocks are now 13.05 trillion won, or ==$9.0 billion (−10.0%)==.", "guess": {"ask": "Foreigners sell stocks and buy dollars with the won. The rate…", "choices": ["falls", "stays", "rises"], "answer": ["rises"]}}, {"title": "Proceeds into dollars", "add": [{"id": "v1", "type": "text", "x": 24, "y": 102, "label": "13.05tn won", "size": 24}, {"id": "v2", "type": "text", "x": 24, "y": 176, "label": "1,500 won", "tone": "red", "size": 24}, {"id": "v3", "type": "text", "x": 24, "y": 252, "label": "$9.0bn", "size": 26}, {"id": "stk", "type": "box", "x": 296, "y": 52, "w": 160, "h": 48, "label": "stocks −10%", "size": 19}, {"id": "fxm", "type": "box", "x": 450, "y": 176, "w": 160, "h": 48, "label": "FX market", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f1", "type": "arrow", "x": 380, "y": 104, "x2": 470, "y2": 172, "tone": "red"}, {"id": "f1t", "type": "text", "x": 290, "y": 150, "label": "won → dollars", "tone": "red", "size": 18}, {"id": "f2", "type": "text", "x": 452, "y": 250, "label": "dollar buying ↑", "tone": "red", "size": 19}, {"id": "f3", "type": "text", "x": 452, "y": 282, "label": "rate ↑", "tone": "red", "size": 19}], "note": "Many foreigners sell stocks and swap the won for dollars. **Orders to buy dollars** pile up on the currency market and the rate rises to ==1,500== (assumed).", "guess": {"ask": "At 1,500 won per dollar, the stocks are worth…", "choices": ["$9.0bn", "$8.7bn", "$10.0bn"], "answer": ["$8.7bn"]}}, {"title": "The rate deepens the loss", "add": [{"id": "v2", "type": "text", "x": 24, "y": 176, "label": "1,500 won", "size": 24}, {"id": "v3", "type": "text", "x": 24, "y": 252, "label": "$8.70bn", "tone": "red", "size": 26}, {"id": "chg", "type": "text", "x": 24, "y": 296, "label": "−13.0%", "tone": "red", "size": 22}, {"id": "fxm", "type": "box", "x": 450, "y": 176, "w": 160, "h": 48, "label": "FX market", "size": 19}], "note": "Stocks haven't fallen further, but the same 13.05 trillion won is now **$8.70 billion**. The dollar loss grew 3 percentage points to ==−13.0%==. The rate deepened the loss."}, {"title": "A feedback loop", "remove": ["stk", "fxm", "f1", "f1t", "f2", "f3"], "add": [{"id": "v3", "type": "text", "x": 24, "y": 252, "label": "$8.70bn", "size": 26}, {"id": "lp0", "type": "text", "x": 385.4, "y": 70, "label": "dollar loss ↑", "tone": "red", "size": 19}, {"id": "lp1", "type": "text", "x": 525.4, "y": 200, "label": "sell more", "tone": "red", "size": 19}, {"id": "lp2", "type": "text", "x": 374.9, "y": 330, "label": "dollar demand ↑", "tone": "red", "size": 19}, {"id": "lp3", "type": "text", "x": 269.6, "y": 200, "label": "rate ↑", "tone": "red", "size": 19}, {"id": "la0", "type": "arrow", "x": 480, "y": 86, "x2": 550, "y2": 182, "tone": "red"}, {"id": "la1", "type": "arrow", "x": 550, "y": 218, "x2": 480, "y2": 314, "tone": "red"}, {"id": "la2", "type": "arrow", "x": 420, "y": 314, "x2": 340, "y2": 218, "tone": "red"}, {"id": "la3", "type": "arrow", "x": 340, "y": 182, "x2": 420, "y2": 86, "tone": "red"}], "note": "Bigger losses make people want to sell more; more selling raises dollar demand and the rate climbs again. **Selling and a rising rate feed each other.** Demand to repay dollar debts adds to it.", "guess": {"ask": "The central bank can now borrow and supply dollars. What happens?", "choices": ["the rate rises more", "fear eases"], "answer": ["fear eases"]}}, {"title": "Swap line", "remove": ["lp0", "lp1", "lp2", "lp3", "la0", "la1", "la2", "la3"], "add": [{"id": "stk", "type": "box", "x": 296, "y": 52, "w": 160, "h": 48, "label": "stocks −10%", "size": 19}, {"id": "fxm", "type": "box", "x": 450, "y": 176, "w": 160, "h": 48, "label": "FX market", "size": 19}, {"id": "cb", "type": "box", "x": 296, "y": 300, "w": 160, "h": 48, "label": "central bank", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "sw", "type": "arrow", "x": 456, "y": 300, "x2": 520, "y2": 228, "tone": "blue"}, {"id": "swt", "type": "text", "x": 492, "y": 280, "label": "dollars in", "tone": "blue", "size": 18}, {"id": "calm", "type": "text", "x": 296, "y": 380, "label": "fear ↓: the rate can come back", "tone": "blue", "size": 19}], "note": "The central bank gets a swap line with the Fed and can **supply dollars**. The fear of 'not finding dollars' eases and ==the rate can come back==. How far depends on belief."}, {"title": "March 2020, for real", "remove": ["lh", "l1", "v1", "l2", "v2", "l3", "v3", "chg", "div", "stk", "fxm", "cb", "sw", "swt", "calm"], "add": [{"id": "rh", "type": "text", "x": 24, "y": 34, "label": "won per dollar, March 2020 (3:30 p.m. close, ECOS)", "tone": "mute", "size": 18}, {"id": "rb", "type": "line", "x": 60, "y": 340, "x2": 600, "y2": 340, "tone": "mute"}, {"id": "rp0", "type": "circle", "x": 140, "y": 280.9, "r": 8, "fill": "solid"}, {"id": "rv0", "type": "text", "x": 106, "y": 252.9, "label": "1,193.7", "size": 20}, {"id": "rd0", "type": "text", "x": 124, "y": 362, "label": "3/2", "tone": "mute", "size": 18}, {"id": "rp1", "type": "circle", "x": 360, "y": 156.4, "r": 8, "tone": "red", "fill": "solid"}, {"id": "rv1", "type": "text", "x": 326, "y": 128.4, "label": "1,285.7", "tone": "red", "size": 20}, {"id": "rd1", "type": "text", "x": 344, "y": 362, "label": "3/19", "tone": "mute", "size": 18}, {"id": "rp2", "type": "circle", "x": 520, "y": 209.4, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "rv2", "type": "text", "x": 486, "y": 181.4, "label": "1,246.5", "tone": "blue", "size": 20}, {"id": "rd2", "type": "text", "x": 504, "y": 362, "label": "3/20", "tone": "mute", "size": 18}, {"id": "ru", "type": "arrow", "x": 152, "y": 276.9, "x2": 348, "y2": 160.4, "tone": "red"}, {"id": "rut", "type": "text", "x": 96, "y": 190, "label": "+92.0 (+7.7%)", "tone": "red", "size": 18}, {"id": "rdn", "type": "arrow", "x": 372, "y": 160.4, "x2": 508, "y2": 207.4, "tone": "blue"}, {"id": "rdt", "type": "text", "x": 490, "y": 241.4, "label": "−39.2", "tone": "blue", "size": 20}, {"id": "rsw", "type": "text", "x": 380, "y": 400, "label": "Fed swap line (3/19)", "tone": "blue", "size": 18}], "note": "The real March 2020. Won per dollar rose from 1,193.7 to 1,285.7 on the 19th, **+92.0 won (+7.7%)**. The Fed announced swap lines on the morning of the 19th US time, and the close on the 20th was 1,246.5, ==down 39.2 won==."}]}
```
:::

The three lines on the left are the investor's books (the stocks' value in won, the rate, the dollar value); the right side shows where money goes. Red marks what changed in this step. Only the last frame is a real record, from ECOS.

```python
# An invented foreign investor: holds Korean stocks in won, measures results in dollars
won_stock, fx = 14.5e12, 1450.0               # 14.5 trillion won of stock, the rate
def usd(w, s): return w / s / 1e9             # in billions of dollars
print(f"start: stocks {won_stock/1e12:.2f} trillion won = ${usd(won_stock, fx):.2f}bn")
won_stock *= 0.90                             # crisis news: stocks -10%
print(f"stocks -10%: {won_stock/1e12:.3f} trillion won = ${usd(won_stock, fx):.2f}bn (in dollars {usd(won_stock, fx)/10-1:+.1%})")
fx = 1500.0                                   # sale proceeds turn into dollars and the rate rises (assumed)
print(f"rate 1,500: same stocks = ${usd(won_stock, fx):.2f}bn (in dollars {usd(won_stock, fx)/10-1:+.1%})")
```

Output

```text
start: stocks 14.50 trillion won = $10.00bn
stocks -10%: 13.050 trillion won = $9.00bn (in dollars -10.0%)
rate 1,500: same stocks = $8.70bn (in dollars -13.0%)
```

1. **Crisis news**: stocks fall 10%, so the dollar value drops to $9.0 billion (−10.0%).
2. **Sale proceeds turn into dollars**: when many foreigners sell stocks and swap won for dollars, dollar demand rises and the rate goes to 1,500 (assumed).
3. **The rate deepens the loss**: share prices haven't moved further, yet the dollar loss grows 3 percentage points to −13.0%. Bigger losses make people want to sell more, so selling and a rising rate can feed each other.
4. **News of dollar supply (a swap line)**: once the central bank can borrow dollars and supply them, the fear of "not being able to get dollars" eases and the rate can come back. How far it comes back depends less on the amount announced than on the belief that "dollars can be had now".

## What this assumes

::: assume
"Crisis → stronger dollar → weaker won" rests on three assumptions: the crisis starts outside the US, investors measure results in dollars, and the world owes a lot of dollar debt. Take away any one and the dollar may not rise.
:::

- **Research**: Ranaldo & Söderlind (2010) showed that when US stocks fall and bond prices and currency volatility rise, the Swiss franc and the yen strengthen against the dollar. So "safe haven" is relative. Against emerging-market currencies like the won, the dollar behaves like a safe haven, but against the yen and the Swiss franc it may not.
- **The dollar shortage channel**: McGuire & von Peter (2009, BIS) used the BIS international banking statistics to examine how large banks funded themselves by currency and counterparty, and analyzed what caused the "US dollar shortage" at the height of the 2008 crisis. In this view, risk-off is not just mood but also a funding problem for banks that held dollar assets financed with borrowed dollars.
- **Korean data (ECOS 3:30 p.m. closes)**: in March 2020, won per dollar rose from 1,193.7 on the 2nd to 1,285.7 on the 19th (+7.7%). On the morning of March 19 US time, the Fed announced dollar liquidity arrangements with nine central banks including the Bank of Korea (up to $60 billion for the Bank of Korea), and the next day's close, on the 20th, was 1,246.5, down 39.2 won. On October 30, 2008, after a $30 billion swap was announced, the close also fell 177 won, from 1,427 to 1,250.
- **Another explanation**: a weaker won in a crisis may be the combined result of foreigners selling stocks (capital outflow), expectations of slower exports, and domestic institutions adjusting their hedges on foreign assets. Pinning one day's move on a single cause is hard.

## Where it breaks

- **If the crisis starts in the US, things differ.** In turmoil that begins on the US side, the dollar can weaken or move unevenly. "Crisis = stronger dollar" isn't a rule that always holds.
- **The yen and the Swiss franc can be safer than the dollar.** In a risk-off phase, the dollar can strengthen against the won and still weaken against the yen. That's why won-yen and won-dollar can move differently.
- **Swap lines aren't magic.** They only ease the fear about dollar liquidity; they don't remove the crisis's root cause. Sometimes the rate rises again after the pullback (see the 2008 won depreciation case page).

## Check yourself

::: check
When does a foreign investor lose money even though Korean share prices haven't moved?

When won per dollar rises and the won weakens. The stocks are worth the same in won, but less once converted into dollars.
:::

::: check
Using the research, explain why "the dollar is a safe haven" can be wrong next to the yen or the Swiss franc.

According to Ranaldo & Söderlind (2010), on days when US stocks fall, the Swiss franc and the yen rise against the dollar. Those two moved as the safer side, ahead of the dollar.
:::

::: check
Using the words "dollar funding", explain how a swap line announcement can pull the rate back a long way.

In a crisis, banks and companies buy dollars early for fear they won't find dollars to repay debts coming due. Once the central bank can supply dollars, that fear eases, the early buying stops, and the rate falls.
:::
