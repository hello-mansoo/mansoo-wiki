---
{
  "title": "Options basics (call, put, payoff at expiry)",
  "summary": "Pay a premium for the right to buy (call) or sell (put) at a set price. A buyer can lose at most the premium."
}
---
## Why bother?

"I want to gain if it rises, but cap what I lose if it falls, at an amount I choose in advance." Is a trade like that possible?

Buy a stock and you gain when it rises and lose when it falls. Some people also want insurance: "pay me only if the stock I own falls a lot." Stocks and futures have profits that are a **straight line** in the price, so they can't make those shapes.

Options trade **rights**. The buyer uses the right only when it helps and otherwise walks away, so the profit line **bends** once. In return the buyer pays a premium up front, and the seller takes the premium in exchange for an obligation.

## Names first

- **Call option**: the right to **buy** at a set price at expiry.
- **Put option**: the right to **sell** at a set price at expiry.
- **Underlying**: what the option is on, such as a stock or an index.
- **Strike price**: the price at which you buy or sell if you use the right. Below it's written K, and the underlying's price at expiry S.
- **Premium**: the price of the option, paid up front by the buyer to the seller.
- **Expiry and European style**: expiry is the last day the right can be used; European style means it can be used only on that day. KOSPI200 options are European style and settle in cash.
- **Long and short (writer)**: the long side paid the premium and holds the right; the short side took the premium and carries the obligation.
- **Intrinsic value**: what you'd get by using the right right now. For a call it's max(S − K, 0); for a put, max(K − S, 0). max(a, 0) means the larger of a and 0, that is, "0 if negative".
- **Breakeven**: the underlying price at expiry where the profit is exactly 0.

A call is like a deposit on a house. Pay the deposit to hold "the right to buy at this price in three months": if prices rise you buy, and if they fall you walk away losing only the deposit. A put is closer to insurance that pays only when there's an accident (a fall).

## Step by step

A made-up stock (not a real one) trades at 100 won. You can buy a call with a strike of 100 for a premium of 5, or a put with a strike of 100 for a premium of 4. Let's draw the profit at expiry (per share) for each, one at a time.

::: sketch
```json
{"caption": "Payoff at expiry per share for options on a made-up stock at 100: call, put, short call, stock + put", "kind": "frames", "width": 960, "height": 440, "frames": [{"title": "the stock", "add": [{"id": "xax", "type": "line", "x": 50, "y": 214, "x2": 482, "y2": 214, "tone": "mute"}, {"id": "yax", "type": "line", "x": 266, "y": 54, "x2": 266, "y2": 374, "tone": "mute"}, {"id": "xat", "type": "text", "x": 502, "y": 394, "label": "price at expiry", "tone": "mute", "size": 18}, {"id": "yat", "type": "text", "x": 274, "y": 30, "label": "profit / loss", "tone": "mute", "size": 18}, {"id": "x70", "type": "text", "x": 46, "y": 394, "label": "70", "tone": "mute", "size": 18}, {"id": "k100", "type": "text", "x": 251, "y": 394, "label": "100", "tone": "mute", "size": 18}, {"id": "x130", "type": "text", "x": 461, "y": 394, "label": "130", "tone": "mute", "size": 18}, {"id": "st", "type": "line", "x": 56, "y": 364, "x2": 476, "y2": 64, "tone": "mute"}, {"id": "stl", "type": "text", "x": 484, "y": 58, "label": "stock", "tone": "mute", "size": 18}, {"id": "p0", "type": "text", "x": 612, "y": 92, "label": "buy 1 share at 100", "size": 19}, {"id": "p1", "type": "text", "x": 612, "y": 132, "label": "+1 per 1 up, −1 per 1 down", "size": 19}], "note": "Start with the reference line. Buy one share at 100 and every 1 the price rises at expiry is +1, every 1 it falls is −1: ==a single straight line==.", "guess": {"ask": "Long call (strike 100, premium 5): P&L at 90?", "choices": ["−10", "−5", "0"], "answer": ["−5"]}}, {"title": "long call", "add": [{"id": "ca", "type": "line", "x": 56, "y": 239, "x2": 266, "y2": 239, "tone": "blue"}, {"id": "cb", "type": "line", "x": 266, "y": 239, "x2": 476, "y2": 89, "tone": "blue"}, {"id": "cl", "type": "text", "x": 484, "y": 93, "label": "long call", "tone": "blue", "size": 19}, {"id": "be", "type": "circle", "x": 301, "y": 214, "r": 6, "tone": "red", "fill": "solid"}, {"id": "bet", "type": "text", "x": 305, "y": 236, "label": "105", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 612, "y": 92, "label": "call: strike 100, premium 5", "size": 19}, {"id": "p1", "type": "text", "x": 612, "y": 132, "label": "at or below 100 → drop it, −5", "size": 19}, {"id": "p2", "type": "text", "x": 612, "y": 172, "label": "breakeven 105", "tone": "red", "size": 19}], "note": "Buy a call for a premium of 5. At or below 100 you drop the right, so the loss **stops at −5**. Above 100 you gain 1 for every 1, and ==break even at 105==.", "guess": {"ask": "At 120, the call's and the stock's P&L?", "choices": ["call +15, stock +20", "call +20, stock +20", "call +15, stock +15"], "answer": ["call +15, stock +20"]}}, {"title": "two prices compared", "remove": ["be", "bet"], "add": [{"id": "q1", "type": "circle", "x": 406, "y": 139, "r": 6, "tone": "red", "fill": "solid"}, {"id": "q2", "type": "circle", "x": 406, "y": 114, "r": 6, "tone": "red", "fill": "solid"}, {"id": "q3", "type": "circle", "x": 56, "y": 239, "r": 6, "tone": "red", "fill": "solid"}, {"id": "q4", "type": "circle", "x": 56, "y": 364, "r": 6, "tone": "red", "fill": "solid"}, {"id": "q1t", "type": "text", "x": 416, "y": 157, "label": "+15", "tone": "red", "size": 18}, {"id": "q2t", "type": "text", "x": 366, "y": 106, "label": "+20", "tone": "red", "size": 18}, {"id": "q3t", "type": "text", "x": 66, "y": 259, "label": "−5", "tone": "red", "size": 18}, {"id": "q4t", "type": "text", "x": 68, "y": 366, "label": "−30", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 612, "y": 92, "label": "at 120: call +15, stock +20", "size": 19}, {"id": "p1", "type": "text", "x": 612, "y": 132, "label": "at 70: call −5, stock −30", "size": 19}, {"id": "p2", "type": "text", "x": 612, "y": 172, "label": "floor of −5, but 5 less upside", "size": 19}], "note": "At 120 the call makes **+15** and the stock +20. At 70 the call loses ==5== and the stock 30. The call caps the downside at 5 and gives up 5 of the upside.", "guess": {"ask": "Breakeven for the put (strike 100, premium 4)?", "choices": ["96", "100", "104"], "answer": ["96"]}}, {"title": "long put", "remove": ["ca", "cb", "cl", "q1", "q2", "q3", "q4", "q1t", "q2t", "q3t", "q4t"], "add": [{"id": "pa", "type": "line", "x": 56, "y": 84, "x2": 266, "y2": 234, "tone": "blue"}, {"id": "pb", "type": "line", "x": 266, "y": 234, "x2": 476, "y2": 234, "tone": "blue"}, {"id": "pl", "type": "text", "x": 56, "y": 64, "label": "long put", "tone": "blue", "size": 19}, {"id": "be", "type": "circle", "x": 238, "y": 214, "r": 6, "tone": "red", "fill": "solid"}, {"id": "bet", "type": "text", "x": 230, "y": 236, "label": "96", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 612, "y": 92, "label": "put: strike 100, premium 4", "size": 19}, {"id": "p1", "type": "text", "x": 612, "y": 132, "label": "at or above 100 → drop it, −4", "size": 19}, {"id": "p2", "type": "text", "x": 612, "y": 172, "label": "breakeven 96", "tone": "red", "size": 19}], "note": "Buy a put for a premium of 4. At or above 100 you drop it and lose 4; below 100 you gain 1 for every 1 it falls. ==Breakeven is 96==.", "guess": {"ask": "The call seller's best case?", "choices": ["5", "25", "unlimited"], "answer": ["5"]}}, {"title": "short call", "remove": ["pa", "pb", "pl", "be", "bet", "p2"], "add": [{"id": "ca", "type": "line", "x": 56, "y": 239, "x2": 266, "y2": 239, "tone": "mute"}, {"id": "cb", "type": "line", "x": 266, "y": 239, "x2": 476, "y2": 89, "tone": "mute"}, {"id": "cl", "type": "text", "x": 484, "y": 93, "label": "long call", "tone": "mute", "size": 19}, {"id": "sa", "type": "line", "x": 56, "y": 189, "x2": 266, "y2": 189, "tone": "red"}, {"id": "sb", "type": "line", "x": 266, "y": 189, "x2": 476, "y2": 339, "tone": "red"}, {"id": "sl", "type": "text", "x": 484, "y": 343, "label": "short call", "tone": "red", "size": 19}, {"id": "p0", "type": "text", "x": 612, "y": 92, "label": "seller's best case: +5", "size": 19}, {"id": "p1", "type": "text", "x": 612, "y": 132, "label": "losses grow without limit", "tone": "red", "size": 19}], "note": "The call's seller has the buyer's payoff with the sign flipped. The **5** received is the best case, and as the price rises ==the loss has no limit==.", "guess": {"ask": "1 share + 1 put, price 70 at expiry: total?", "choices": ["−30", "−4", "+26"], "answer": ["−4"]}}, {"title": "stock + put", "remove": ["ca", "cb", "cl", "sa", "sb", "sl"], "add": [{"id": "pra", "type": "line", "x": 56, "y": 234, "x2": 266, "y2": 234, "tone": "blue"}, {"id": "prb", "type": "line", "x": 266, "y": 234, "x2": 476, "y2": 84, "tone": "blue"}, {"id": "prl", "type": "text", "x": 484, "y": 98, "label": "stock + put", "tone": "blue", "size": 19}, {"id": "p0", "type": "text", "x": 612, "y": 92, "label": "1 share + 1 put", "size": 19}, {"id": "p1", "type": "text", "x": 612, "y": 132, "label": "below 100, it stops at −4", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 612, "y": 172, "label": "4 is the insurance cost", "size": 19}], "note": "Hold one share and one put: wherever below 100 the price falls, ==the loss stops at −4==. Above, it rises like the stock but 4 lower. You paid a premium to buy a ceiling on your loss."}]}
```
:::

Across is the price at expiry, up is profit or loss. The gray diagonal is one share bought at 100, kept as the yardstick.

```python
K, call_prem, put_prem, buy = 100, 5, 4, 100   # strike, call and put premiums, stock purchase price (made up)

print("expiry price | long call | long put | short call | stock")
for S in (70, 80, 90, 96, 100, 105, 110, 120, 130):
    call = max(S - K, 0) - call_prem     # exercise if it rose, otherwise drop it
    put = max(K - S, 0) - put_prem       # exercise if it fell, otherwise drop it
    print(f"{S:>12} | {call:>+9} | {put:>+8} | {-call:>+10} | {S - buy:>+5}")

print("breakeven: call", K + call_prem, " put", K - put_prem)
print("KOSPI200 option at a premium of 2.00 points, 1 contract =", f"{2.00 * 250_000:,.0f} won")
```

Output

```text
expiry price | long call | long put | short call | stock
          70 |        -5 |      +26 |         +5 |   -30
          80 |        -5 |      +16 |         +5 |   -20
          90 |        -5 |       +6 |         +5 |   -10
          96 |        -5 |       +0 |         +5 |    -4
         100 |        -5 |       -4 |         +5 |    +0
         105 |        +0 |       -4 |         +0 |    +5
         110 |        +5 |       -4 |         -5 |   +10
         120 |       +15 |       -4 |        -15 |   +20
         130 |       +25 |       -4 |        -25 |   +30
breakeven: call 105  put 96
KOSPI200 option at a premium of 2.00 points, 1 contract = 500,000 won
```

1. **Long call**: at or below 100 at expiry, you drop the right and lose just the premium of 5. Above 100 you gain 1 for every 1 it rises, and break even at **105** (strike + premium).
2. **Long put**: at or above 100 you drop it and lose 4. Below 100 you gain 1 for every 1 it falls, and break even at **96** (strike − premium).
3. **Short call**: the long call with the sign flipped. The 5 received is the most you can make, and the loss grows without limit as the price rises.
4. **Compared with the stock**: down at 70, the stock is −30 and the call −5. Up at 130, the stock is +30 and the call +25. The call caps the downside at 5 and gives up 5 of the upside.

## Why it works

1. **Why the line bends**: the buyer has a right but no obligation. Where exercising would lose money, they don't exercise, so the intrinsic value never goes below 0. That's the max(…, 0) part of the formula.
2. **Why pay a premium**: the seller is exercised against only when it suits the buyer, so the seller carries only the bad side. The premium is the price of taking that risk. Add the buyer's and the seller's profits and you always get 0 (before costs).
3. **Why it acts like leverage**: buy a 5-won call instead of a 100-won share, and past 105 it still moves 1 won for every 1 won the stock moves. Measured against the 5 won you put in, that's a very large percentage.

## Where it breaks

- **Before expiry it's different**: the table shows profit on expiry day. Before then an option's price also includes "the chance it turns favorable in the time left" (time value), which shrinks as expiry nears. If the price goes nowhere, an option buyer loses as time passes.
- **The risk of selling options**: a short call's loss has no ceiling, and a short put's loss grows until the underlying hits 0. That's why sellers post margin and are checked every day.
- **The multiplier**: for Korea Exchange KOSPI200 options, one contract is the option price × 250,000 won. A premium of 2.00 points is 500,000 won. Small point numbers can still mean large amounts of won.
- **Requirements for Korean individual investors (checked 2026-12-21)**: according to Korea Exchange, ordinary individuals must complete at least 1 hour of pre-training and at least 3 hours of mock trading. **Buying** options needs the level 1 basic deposit of 10 million won; all trading including **selling** options needs level 2, 20 million won (with experience holding open interest for at least 10 trading days).

## Check yourself

::: check
You bought a call with a strike of 100 and a premium of 5. If the price at expiry is 103, should you exercise? What is your profit?

Yes. Exercising gets you 3, so the result is 3 − 5 = −2; walking away gives −5. Even below breakeven (105), if the price is above the strike (100), exercising loses less.
:::

::: check
Using the payoff at expiry of one share plus one put held together, explain why buying a put is called "stock insurance".

At 70 the share is −30 and the put +26: −4 in total. Wherever the price goes below 100, the total stops at −4 (the premium). In exchange, when the price rises you make 4 less. It's like paying a premium to buy a ceiling on your loss.
:::

::: check
Redo it without looking: write the payoff at expiry of a long call, a long put and a short call in terms of the strike and the premium.

With premium p: long call max(S − K, 0) − p, long put max(K − S, 0) − p, short call p − max(S − K, 0).
:::
