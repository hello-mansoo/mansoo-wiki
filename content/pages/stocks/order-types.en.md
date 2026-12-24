---
{
  "title": "Order types and fills: market, limit and order conditions",
  "summary": "Do you fix the price or make sure it fills now? That choice sets the order type, and the order type sets what you get."
}
---
## Why bother?

You want to buy this stock. Do you say "not a won above 30,100", or "whatever it costs, right now"?

The same wish to buy forces a choice: **make the price certain, or make the fill certain**. No order guarantees both. Order types are how you tell the exchange which one you picked. Pick blindly and you end up "trying to buy cheap and buying nothing" or "trying to buy fast and paying too much".

## Names first

- **Execution (fill)**: a buy order and a sell order match and a trade happens. If only part matches it is a **partial fill**; the rest is the **unfilled remainder**.
- **Limit order**: an order that names the stock, quantity and price. A buy fills only at that price or lower, a sell only at that price or higher.
- **Market order**: an order with no price that takes the best opposite orders, one after another, until the quantity is filled.
- **Best-price limit**: a limit order priced at **the other side's** best quote when it arrives. For a buy, that is the lowest ask.
- **Best-own-side limit**: a limit order priced at **your own side's** best quote when it arrives. For a buy, it joins the back of the highest bid line.
- **Conditional limit**: a limit order during the day whose unfilled part turns into a market order when the closing call auction starts.
- **Midpoint order**: an order that tries to fill at the average of the best bid and best ask (rounded down to the won).
- **Stop-limit**: an order that enters as a limit order once the price touches a stop price you set.
- **IOC (immediate-or-cancel)**: fill whatever you can right now and cancel the rest at once.
- **FOK (fill-or-kill)**: fill only if the whole quantity can fill right now; otherwise cancel all of it.

Think of a limit order as **a reservation slip**, "buy it for me at this price or less", that waits in line. A market order is **grabbing off the shelf**, cheapest first.

## Step by step

We use the start book from the order-book page. Asks: 100 shares at 30,050, 200 at 30,100, 300 at 30,150; the best bid is 30,000. We send the same wish to buy, changing only the order type. **Each order starts again from the same start book.**

::: sketch
```json
{"caption": "One buy intention sent as different order types into the same start book (a made-up stock, tick 50 won)", "kind": "frames", "width": 640, "height": 450, "frames": [{"title": "Start book", "add": [{"id": "ord", "type": "text", "x": 24, "y": 26, "label": "the start book (every order starts from here)", "size": 21}, {"id": "hA", "type": "text", "x": 70, "y": 54, "label": "ask size", "size": 18}, {"id": "hP", "type": "text", "x": 252, "y": 54, "label": "price (won)", "size": 18}, {"id": "hB", "type": "text", "x": 444, "y": 54, "label": "bid size", "size": 18}, {"id": "p30150", "type": "box", "x": 222, "y": 74, "w": 140, "h": 38, "label": "30,150", "size": 21}, {"id": "a30150", "type": "box", "x": 24, "y": 74, "w": 186, "h": 38, "label": "300 (S3)", "size": 20}, {"id": "p30100", "type": "box", "x": 222, "y": 118, "w": 140, "h": 38, "label": "30,100", "size": 21}, {"id": "a30100", "type": "box", "x": 24, "y": 118, "w": 186, "h": 38, "label": "200 (S2)", "size": 20}, {"id": "p30050", "type": "box", "x": 222, "y": 162, "w": 140, "h": 38, "label": "30,050", "size": 21}, {"id": "a30050", "type": "box", "x": 24, "y": 162, "w": 186, "h": 38, "label": "100 (S1)", "size": 20}, {"id": "p30000", "type": "box", "x": 222, "y": 206, "w": 140, "h": 38, "label": "30,000", "size": 21}, {"id": "b30000", "type": "box", "x": 374, "y": 206, "w": 242, "h": 38, "label": "150 (B1)", "size": 20}, {"id": "p29950", "type": "box", "x": 222, "y": 250, "w": 140, "h": 38, "label": "29,950", "size": 21}, {"id": "b29950", "type": "box", "x": 374, "y": 250, "w": 242, "h": 38, "label": "250 (B2)", "size": 20}, {"id": "p29900", "type": "box", "x": 222, "y": 294, "w": 140, "h": 38, "label": "29,900", "size": 21}, {"id": "b29900", "type": "box", "x": 374, "y": 294, "w": 242, "h": 38, "label": "400 (B3)", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 362, "label": "best ask 30,050 · best bid 30,000", "size": 20}], "note": "The start book. Sell orders stack upward from 100 shares at 30,050 (S1); buy orders stack downward from 150 at 30,000 (B1). Now we send **the same wish to buy** as different order types. Each one starts again from this book.", "guess": {"ask": "A limit buy of 250 at 30,000. What happens?", "choices": ["fills at once", "waits behind B1", "waits ahead of B1"], "answer": ["waits behind B1"]}}, {"title": "Limit 30,000 × 250", "add": [{"id": "ord", "type": "text", "x": 24, "y": 26, "label": "limit buy 30,000 × 250", "tone": "red", "size": 21}, {"id": "b30000", "type": "box", "x": 374, "y": 206, "w": 242, "h": 38, "label": "150 (B1) + 250 (me)", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 362, "label": "filled 0", "size": 21}, {"id": "s2", "type": "text", "x": 24, "y": 400, "label": "the other 250 wait in the 30,000 bid line", "tone": "blue", "size": 21}], "note": "Nobody will sell at 30,000 or less, so nothing fills. My 250 shares line up at 30,000 ==behind B1==. A best-own-side limit buy is priced at my side's best price (30,000), so it lands in the same place.", "guess": {"ask": "A limit buy of 400 at 30,100. How many fill?", "choices": ["0", "300", "400"], "answer": ["300"]}}, {"title": "Limit 30,100 × 400", "add": [{"id": "ord", "type": "text", "x": 24, "y": 26, "label": "limit buy 30,100 × 400", "tone": "red", "size": 21}, {"id": "a30100", "type": "box", "x": 24, "y": 118, "w": 186, "h": 38, "label": "200 filled", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "b30100", "type": "box", "x": 374, "y": 118, "w": 242, "h": 38, "label": "100 (me)", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "a30050", "type": "box", "x": 24, "y": 162, "w": 186, "h": 38, "label": "100 filled", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "b30000", "type": "box", "x": 374, "y": 206, "w": 242, "h": 38, "label": "150 (B1)", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 362, "label": "filled 300 · average 30,083.33", "tone": "red", "size": 21}, {"id": "s2", "type": "text", "x": 24, "y": 400, "label": "the other 100 wait in the 30,100 bid line", "tone": "blue", "size": 21}], "note": "Only asks at 30,100 or less can be bought: 100 at 30,050 and 200 at 30,100, so ==300 shares at an average of 30,083.33==. The other 100 **do not move on to 30,150**; they wait in the 30,100 bid line. A limit is a ceiling: never pay more than this.", "guess": {"ask": "A market buy of 400. What price for the last 100?", "choices": ["30,100", "30,150", "they don't fill"], "answer": ["30,150"]}}, {"title": "Market × 400", "remove": ["b30100"], "add": [{"id": "ord", "type": "text", "x": 24, "y": 26, "label": "market buy × 400", "tone": "red", "size": 21}, {"id": "a30150", "type": "box", "x": 24, "y": 74, "w": 186, "h": 38, "label": "200 (S3)", "tone": "red", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 362, "label": "filled 400 · average 30,100.00", "tone": "red", "size": 21}, {"id": "s2", "type": "text", "x": 24, "y": 400, "label": "all filled", "size": 21}], "note": "A market order names no price. It buys out 30,050 and 30,100 and goes **on to 30,150** to fill all 400. The average fill is ==30,100.00==. The fill is certain, but the price depends on how deep the book is.", "guess": {"ask": "A best-price limit buy of 250. What price does it get?", "choices": ["30,000", "30,050", "30,150"], "answer": ["30,050"]}}, {"title": "Best-price limit × 250", "add": [{"id": "ord", "type": "text", "x": 24, "y": 26, "label": "best-price limit buy × 250", "tone": "red", "size": 21}, {"id": "a30150", "type": "box", "x": 24, "y": 74, "w": 186, "h": 38, "label": "300 (S3)", "size": 20}, {"id": "a30100", "type": "box", "x": 24, "y": 118, "w": 186, "h": 38, "label": "200 (S2)", "size": 20}, {"id": "b30050", "type": "box", "x": 374, "y": 162, "w": 242, "h": 38, "label": "150 (me)", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 362, "label": "filled 100 · average 30,050.00", "tone": "red", "size": 21}, {"id": "s2", "type": "text", "x": 24, "y": 400, "label": "the other 150 wait in the 30,050 bid line", "tone": "blue", "size": 21}], "note": "A best-price limit takes **the best price on the other side** (30,050) at the moment it arrives. It buys the 100 at that level, and the other 150 wait in the 30,050 bid line. Unlike a market order, it never moves to the next level.", "guess": {"ask": "IOC at 30,100 for 400. What happens to the last 100?", "choices": ["they wait", "cancelled"], "answer": ["cancelled"]}}, {"title": "IOC 30,100 × 400", "remove": ["b30050"], "add": [{"id": "ord", "type": "text", "x": 24, "y": 26, "label": "IOC limit 30,100 × 400", "tone": "red", "size": 21}, {"id": "a30100", "type": "box", "x": 24, "y": 118, "w": 186, "h": 38, "label": "200 filled", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 362, "label": "filled 300 · average 30,083.33", "tone": "red", "size": 21}, {"id": "s2", "type": "text", "x": 24, "y": 400, "label": "the other 100 are cancelled at once", "tone": "red", "size": 21}], "note": "IOC buys the 300 available right now and ==cancels the other 100 at once==. Nothing of mine is left in the book.", "guess": {"ask": "The same order with FOK. How many fill?", "choices": ["0", "300", "400"], "answer": ["0"]}}, {"title": "FOK 30,100 × 400", "add": [{"id": "ord", "type": "text", "x": 24, "y": 26, "label": "FOK limit 30,100 × 400", "tone": "red", "size": 21}, {"id": "a30100", "type": "box", "x": 24, "y": 118, "w": 186, "h": 38, "label": "200 (S2)", "size": 20}, {"id": "a30050", "type": "box", "x": 24, "y": 162, "w": 186, "h": 38, "label": "100 (S1)", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 362, "label": "filled 0", "size": 21}, {"id": "s2", "type": "text", "x": 24, "y": 400, "label": "all 400 cancelled; the book is untouched", "tone": "red", "size": 21}], "note": "FOK buys ==nothing at all== unless all 400 can fill at once. Only 300 shares are offered at 30,100 or less, so the whole order is cancelled and the book stays as it was."}]}
```
:::

Red cells are what this order changed, gray cells were emptied by fills or a cancel, and blue cells are my order waiting in line.

Now the same thing in code. If the price slot (`limit`) is empty (`None`), it's a market order.

```python
asks = [(30050, 100), (30100, 200), (30150, 300)]   # ask sizes, cheapest first
best_bid = 30000                                    # my side's (buy) best quote

def buy(limit, qty, cond=None):
    """Send one buy order into the start book. cond is None, 'IOC' or 'FOK'."""
    can = [(p, q) for p, q in asks if limit is None or p <= limit]
    if cond == "FOK" and sum(q for _, q in can) < qty:
        return "all cancelled (can't fill it all at once)"
    got = cost = 0
    for p, q in can:
        t = min(qty - got, q)
        got, cost = got + t, cost + p * t
    msg = f"filled {got}" + (f" avg {cost / got:,.2f}" if got else "")
    left = qty - got
    if left == 0:
        return msg + ", all filled"
    return msg + f", other {left} " + ("cancelled" if cond else f"wait at {limit}")

print("limit 30,000 x 250 :", buy(30000, 250))
print("limit 30,100 x 400 :", buy(30100, 400))
print("market x 400       :", buy(None, 400))
print("best-price x 250   :", buy(asks[0][0], 250))   # priced at the other side's best ask
print("best-own-side x 250:", buy(best_bid, 250))     # priced at my side's best bid
print("midpoint price     :", (best_bid + asks[0][0]) // 2)
print("IOC 30,100 x 400   :", buy(30100, 400, "IOC"))
print("FOK 30,100 x 400   :", buy(30100, 400, "FOK"))
```

Output

```text
limit 30,000 x 250 : filled 0, other 250 wait at 30000
limit 30,100 x 400 : filled 300 avg 30,083.33, other 100 wait at 30100
market x 400       : filled 400 avg 30,100.00, all filled
best-price x 250   : filled 100 avg 30,050.00, other 150 wait at 30050
best-own-side x 250: filled 0, other 250 wait at 30000
midpoint price     : 30025
IOC 30,100 x 400   : filled 300 avg 30,083.33, other 100 cancelled
FOK 30,100 x 400   : all cancelled (can't fill it all at once)
```

A limit at 30,100 and a market order ask for the same 400 shares, yet they end differently. The limit stops at the 30,100 level; the market order moves on to 30,150.

## Why it works

1. A limit order **guarantees the price and gives up the fill**. It trades only if the other side comes to that price.
2. A market order **guarantees the fill and gives up the price**. If the other side is thin, the average fill slides a long way.
3. Best-price, best-own-side and midpoint orders are limit orders that **set the price for you from the current quotes**, saving you from picking a price by eye.
4. IOC and FOK say "I won't wait in line". No remainder stays in the book where others could see what you want.

## Where it breaks

- **After-market (16:00–20:00)**: the Korea Exchange after-market takes only limit, best-own-side limit and best-price limit orders. It does not take market, midpoint or stop-limit orders.
- **Call auctions**: while a call auction sets the opening or closing price, midpoint orders are suspended, and they come back when continuous trading resumes.
- **Upper and lower price limits**: at the edge of the daily price limit, market and limit orders count as the same price and fill in time order.
- **Amending an order**: you can't amend the quantity, or amend to the same price. To reduce the quantity, cancel part of it. Changing the price moves your time priority to the moment you changed it, so you go to the back of the line.
- **"Reserved" or "watch" orders in a broker's app**: the broker watches a condition and sends the order for you, so they may not match any exchange order type.

## Check yourself

::: check
When do a best-price limit buy and a market buy end differently?

When the best level on the other side holds fewer shares than you want. The best-price limit stops at that level's price and the rest waits; the market order moves on to the next price to fill everything.
:::

::: check
The order was "limit buy at 30,100", so why did some of it fill at 30,050? Explain it in your own words from what a limit means.

A limit buy means "fill at this price or lower". A cheaper ask at 30,050 was there first, so by price priority the order fills there first.
:::

::: check
You want 400 shares. Which condition do you attach if 300 would also be fine, and which if anything short of 400 is useless?

IOC if any part is fine; FOK if it's all or nothing. Neither leaves a remainder in the book.
:::
