---
{
  "title": "Order book, bid/ask and spread",
  "summary": "The list of buy and sell orders waiting at each price, and the gap between the cheapest sell and the highest buy."
}
---
## Why bother?

Your trading app says "last price 30,000 won". If you buy right now, do you actually pay 30,000?

Usually not. The number on the screen is only **the price of the last trade**. In the market, orders saying "I'll sell at this price" and orders saying "I'll buy at this price" wait in separate lines, one line per price. To buy right now, you must buy from the cheapest seller in line; to sell right now, you must sell to the highest buyer. So the same stock has a "buy now" price and a different "sell now" price.

If you don't see that gap, you miss a small cost that leaks out every time you trade. You also can't explain why one big order pushes the price up. The order book is the table that shows those lines as they are.

## Names first

- **Quote (order)**: an instruction, sent through a broker to the exchange, to buy or sell so many shares at a given price.
- **Order book**: a table of how many shares are waiting to be sold and bought at each price.
- **Ask and bid**: the price at which someone will sell, and the price at which someone will buy. The lowest ask and the highest bid are the **best ask** and **best bid**.
- **Bid-ask spread**: best ask minus best bid. The gap between "buy now" and "sell now".
- **Mid price**: the average of the best ask and best bid. A rough guide to the "fair price" right now.
- **Tick size**: the smallest allowed price step. On the Korea Exchange (KRX), stocks priced from 20,000 up to 50,000 won move in steps of 50 won.
- **Price-time priority**: a better price goes first; at the same price, the earlier order goes first.
- **Continuous trading**: during the session, orders fill the moment their prices meet.
- **Limit order and market order**: a limit order names a price ("no more than this") and waits in line; a market order names no price and trades at once against whatever is waiting on the other side.

Think of it as **a numbered queue at each price**. Every price has its own counter, and at each counter whoever came first is served first. An impatient customer (a market order) goes to the cheapest counter first and works up from there.

## Where we start

A **made-up stock** priced around 30,000 won, so the tick is 50 won. The names in brackets say who sent each order: S for a seller, B for a buyer.

| Ask size | Price (won) | Bid size |
|---|---|---|
| 300 (S3) | 30,150 | |
| 200 (S2) | 30,100 | |
| 100 (S1) | 30,050 | |
| | 30,000 | 150 (B1) |
| | 29,950 | 250 (B2) |
| | 29,900 | 400 (B3) |

- The best ask is 30,050 and the best bid is 30,000, so the spread is 50 won: one tick.
- The mid price is 30,025, and the spread as a share of it is 50 ÷ 30,025 ≈ 0.167%.

## Step by step

Two rules. **A limit order joins the back of the line at its own price. A market order eats into the other side, starting from the best level, until its size is filled.** Let's send five orders, one at a time.

::: sketch
```json
{"caption": "A made-up stock's order book (tick 50 won) as five orders arrive one by one", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "Start", "add": [{"id": "hA", "type": "text", "x": 76, "y": 30, "label": "ask size", "size": 18}, {"id": "hP", "type": "text", "x": 260, "y": 30, "label": "price (won)", "size": 18}, {"id": "hB", "type": "text", "x": 446, "y": 30, "label": "bid size", "size": 18}, {"id": "p30150", "type": "box", "x": 226, "y": 58, "w": 150, "h": 38, "label": "30,150", "size": 21}, {"id": "a30150", "type": "box", "x": 30, "y": 58, "w": 184, "h": 38, "label": "300 (S3)", "size": 20}, {"id": "p30100", "type": "box", "x": 226, "y": 102, "w": 150, "h": 38, "label": "30,100", "size": 21}, {"id": "a30100", "type": "box", "x": 30, "y": 102, "w": 184, "h": 38, "label": "200 (S2)", "size": 20}, {"id": "p30050", "type": "box", "x": 226, "y": 146, "w": 150, "h": 38, "label": "30,050", "tone": "blue", "fill": "hachure", "size": 21}, {"id": "a30050", "type": "box", "x": 30, "y": 146, "w": 184, "h": 38, "label": "100 (S1)", "size": 20}, {"id": "p30000", "type": "box", "x": 226, "y": 190, "w": 150, "h": 38, "label": "30,000", "tone": "blue", "fill": "hachure", "size": 21}, {"id": "b30000", "type": "box", "x": 384, "y": 190, "w": 230, "h": 38, "label": "150 (B1)", "size": 20}, {"id": "p29950", "type": "box", "x": 226, "y": 234, "w": 150, "h": 38, "label": "29,950", "size": 21}, {"id": "b29950", "type": "box", "x": 384, "y": 234, "w": 230, "h": 38, "label": "250 (B2)", "size": 20}, {"id": "p29900", "type": "box", "x": 226, "y": 278, "w": 150, "h": 38, "label": "29,900", "size": 21}, {"id": "b29900", "type": "box", "x": 384, "y": 278, "w": 230, "h": 38, "label": "400 (B3)", "size": 20}, {"id": "s1", "type": "text", "x": 30, "y": 344, "label": "best ask 30,050 · best bid 30,000", "size": 20}, {"id": "s2", "type": "text", "x": 30, "y": 376, "label": "spread 50 won (0.167%)", "size": 22}], "note": "The left side holds orders to sell, the right side orders to buy. The blue cells are the **best quotes**. Between the cheapest ask, 30,050, and the highest bid, 30,000, lies the ==spread of 50 won==.", "guess": {"ask": "B4 sends a limit buy for 100 at 30,000. Where does it go?", "choices": ["ahead of B1", "behind B1", "fills at once"], "answer": ["behind B1"]}}, {"title": "B4 limit buy 30,000 × 100", "add": [{"id": "b30000", "type": "box", "x": 384, "y": 190, "w": 230, "h": 38, "label": "150 (B1) + 100 (B4)", "tone": "red", "size": 20}], "note": "B4 lines up to buy 100 shares at 30,000. B1 got to that price first, so B4 stands **behind B1**. The best quotes have not moved, so the spread is still 50.", "guess": {"ask": "After a market buy of 450, what is the best ask?", "choices": ["30,050", "30,100", "30,150"], "answer": ["30,150"]}}, {"title": "Market buy 450", "add": [{"id": "p30150", "type": "box", "x": 226, "y": 58, "w": 150, "h": 38, "label": "30,150", "tone": "blue", "fill": "hachure", "size": 21}, {"id": "a30150", "type": "box", "x": 30, "y": 58, "w": 184, "h": 38, "label": "150 (S3)", "tone": "red", "size": 20}, {"id": "a30100", "type": "box", "x": 30, "y": 102, "w": 184, "h": 38, "label": "200 filled", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "p30050", "type": "box", "x": 226, "y": 146, "w": 150, "h": 38, "label": "30,050", "size": 21}, {"id": "a30050", "type": "box", "x": 30, "y": 146, "w": 184, "h": 38, "label": "100 filled", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "b30000", "type": "box", "x": 384, "y": 190, "w": 230, "h": 38, "label": "150 (B1) + 100 (B4)", "size": 20}, {"id": "s1", "type": "text", "x": 30, "y": 344, "label": "best ask 30,150 · best bid 30,000", "size": 20}, {"id": "s2", "type": "text", "x": 30, "y": 376, "label": "spread 150 won (0.499%)", "tone": "red", "size": 22}, {"id": "s3", "type": "text", "x": 30, "y": 410, "label": "average fill 30,105.56", "tone": "red", "size": 20}, {"id": "eat", "type": "arrow", "x": 16, "y": 180, "x2": 16, "y2": 64, "tone": "red"}], "note": "A market buy of 450 eats the cheapest levels first: 100 at 30,050, 200 at 30,100, 150 at 30,150. The average fill is ==30,105.56==, 80.56 above the mid price of 30,025 just before. The spread widens to **150**.", "guess": {"ask": "S4 offers 120 at 30,100. What is the spread now?", "choices": ["50", "100", "150"], "answer": ["100"]}}, {"title": "S4 limit sell 30,100 × 120", "remove": ["a30050", "s3", "eat"], "add": [{"id": "p30150", "type": "box", "x": 226, "y": 58, "w": 150, "h": 38, "label": "30,150", "size": 21}, {"id": "a30150", "type": "box", "x": 30, "y": 58, "w": 184, "h": 38, "label": "150 (S3)", "size": 20}, {"id": "p30100", "type": "box", "x": 226, "y": 102, "w": 150, "h": 38, "label": "30,100", "tone": "blue", "fill": "hachure", "size": 21}, {"id": "a30100", "type": "box", "x": 30, "y": 102, "w": 184, "h": 38, "label": "120 (S4)", "tone": "red", "size": 20}, {"id": "s1", "type": "text", "x": 30, "y": 344, "label": "best ask 30,100 · best bid 30,000", "size": 20}, {"id": "s2", "type": "text", "x": 30, "y": 376, "label": "spread 100 won (0.333%)", "tone": "red", "size": 22}], "note": "S4 offers 120 shares at 30,100, the level that was just emptied. There is a new best ask, so the spread narrows to **100**.", "guess": {"ask": "A market sell of 200 arrives. How many of B4's shares fill?", "choices": ["0", "50", "100"], "answer": ["50"]}}, {"title": "Market sell 200", "add": [{"id": "a30100", "type": "box", "x": 30, "y": 102, "w": 184, "h": 38, "label": "120 (S4)", "size": 20}, {"id": "b30000", "type": "box", "x": 384, "y": 190, "w": 230, "h": 38, "label": "50 (B4)", "tone": "red", "size": 20}, {"id": "s2", "type": "text", "x": 30, "y": 376, "label": "spread 100 won (0.333%)", "size": 22}, {"id": "s3", "type": "text", "x": 30, "y": 410, "label": "average fill 30,000.00", "tone": "red", "size": 20}], "note": "A market sell of 200 fills at 30,000. B1 was there first, so all 150 of B1 fill, then **only 50 of B4**. At the same price, the earlier order goes first (time priority).", "guess": {"ask": "B4 cancels its last 50. What is the spread now?", "choices": ["50", "100", "150"], "answer": ["150"]}}, {"title": "B4 cancels its last 50", "remove": ["s3"], "add": [{"id": "p30000", "type": "box", "x": 226, "y": 190, "w": 150, "h": 38, "label": "30,000", "size": 21}, {"id": "b30000", "type": "box", "x": 384, "y": 190, "w": 230, "h": 38, "label": "cancelled", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "p29950", "type": "box", "x": 226, "y": 234, "w": 150, "h": 38, "label": "29,950", "tone": "blue", "fill": "hachure", "size": 21}, {"id": "s1", "type": "text", "x": 30, "y": 344, "label": "best ask 30,100 · best bid 29,950", "size": 20}, {"id": "s2", "type": "text", "x": 30, "y": 376, "label": "spread 150 won (0.500%)", "tone": "red", "size": 22}], "note": "B4 cancels its last 50. The 30,000 level is empty, so the best bid drops to 29,950. Nobody traded, yet the spread widened to ==150==."}]}
```
:::

Blue cells are the best quotes at that moment, red cells are what this event changed, and gray cells were emptied by a trade or a cancel. Watch how the spread on the bottom lines moves.

Here is the same process in code. Each price level is a dictionary entry, the line inside a level is a `deque` (a line you can add to and take from at either end), and one order is a `[name, size]` list. Change sizes like 450 or 200 and run it again.

```python
from collections import deque

asks = {30050: deque([["S1", 100]]), 30100: deque([["S2", 200]]), 30150: deque([["S3", 300]])}
bids = {30000: deque([["B1", 150]]), 29950: deque([["B2", 250]]), 29900: deque([["B3", 400]])}

def best(book, side):
    prices = [p for p, q in book.items() if q]
    return (min(prices) if side == "ask" else max(prices)) if prices else None

def show(title):
    a, b = best(asks, "ask"), best(bids, "bid")
    mid = (a + b) / 2
    print(f"[{title}] best ask {a}, best bid {b}, spread {a - b} "
          f"({(a - b) / mid * 100:.3f}%)")

def limit(book, price, name, qty):
    book.setdefault(price, deque()).append([name, qty])   # same price: join the back of the line

def market(book, side, qty):
    fills = []
    while qty > 0:
        p = best(book, side)
        q = book[p]
        name, avail = q[0]
        take = min(qty, avail)
        fills.append((p, name, take))
        qty -= take
        if take == avail:
            q.popleft()
        else:
            q[0][1] -= take
    total = sum(p * t for p, _, t in fills)
    shares = sum(t for _, _, t in fills)
    return fills, total / shares

show("0 start")
limit(bids, 30000, "B4", 100); show("1 limit buy 100 at 30,000")
mid = (best(asks, "ask") + best(bids, "bid")) / 2
fills, avg = market(asks, "ask", 450)
print("  fills:", fills, f"average {avg:.2f}")
print(f"  paid {avg - mid:.2f} ({(avg - mid) / mid * 100:.3f}%) above the mid price {mid} just before")
show("2 market buy 450")
limit(asks, 30100, "S4", 120); show("3 limit sell 120 at 30,100")
fills, avg = market(bids, "bid", 200)
print("  fills:", fills, f"average {avg:.2f}")
show("4 market sell 200")
print("  line at 30,000:", list(bids[30000]))
bids[30000].popleft(); show("5 B4 cancels the rest")
```

Output

```text
[0 start] best ask 30050, best bid 30000, spread 50 (0.167%)
[1 limit buy 100 at 30,000] best ask 30050, best bid 30000, spread 50 (0.167%)
  fills: [(30050, 'S1', 100), (30100, 'S2', 200), (30150, 'S3', 150)] average 30105.56
  paid 80.56 (0.268%) above the mid price 30025.0 just before
[2 market buy 450] best ask 30150, best bid 30000, spread 150 (0.499%)
[3 limit sell 120 at 30,100] best ask 30100, best bid 30000, spread 100 (0.333%)
  fills: [(30000, 'B1', 150), (30000, 'B4', 50)] average 30000.00
[4 market sell 200] best ask 30100, best bid 30000, spread 100 (0.333%)
  line at 30,000: [['B4', 50]]
[5 B4 cancels the rest] best ask 30100, best bid 29950, spread 150 (0.500%)
```

## Why it works

1. **Price priority**: matching the most eager buyer with the most eager seller first makes the most trades happen. The Korea Exchange likewise fills when the lowest ask meets the highest bid, at the price of the order that arrived first.
2. **Time priority**: at the same price, whoever lined up first goes first. That rewards people who post orders in advance, the ones who supply liquidity (shares you can trade right away), so people have a reason to post.
3. **Why a spread exists at all**: someone waiting with a limit order risks being filled at a bad price by a better-informed trader. Glosten and Milgrom (1985) built a model showing that when informed and uninformed traders mix, whoever posts quotes leaves a gap between buy and sell prices to cover those losses.
4. **The tick sets the floor**: a spread can't be smaller than one tick. So with the same 50-won tick, the smallest possible spread is 0.25% on a 20,000-won stock and about 0.1% just under 50,000 won.

::: why
A market order "buys time instead of price". For filling at once, it pays at least half the spread, plus extra for every level it climbs. The market buy in the picture paid 80.56 won (0.268%) above the mid price.
:::

## What this assumes

::: assume
The process above assumes no other order arrives or is cancelled while my market order is being filled. It also assumes there is only one exchange and that the sizes on screen are every order for that stock. The stock, orders and sizes are invented for the explanation.
:::

**Does it match reality?**

- **The fill order matches the exchange's rules.** The Korea Exchange fills continuous trading by price priority, then time priority. It also publishes worked cases of market orders filling from the best opposite level upward. The picture follows those rules exactly.
- **The spread size is within the official range.** The exchange publishes tick sizes by price band and the minimum spread ratio they imply. For the 20,000–50,000-won band (50-won tick) that is 0.1–0.25%, and the 0.167% in our example falls inside it.
- **"One exchange" no longer holds in Korea.** Since March 2025 an alternative exchange, Nextrade (NXT), also trades some of the same stocks. Orders for one stock can be split across two venues, and brokers choose where to send each order under a best-execution policy. One screen may not show everything.
- **"Nobody cuts in" doesn't hold either.** A real order book changes within fractions of a second, so real fills are rarely as tidy as the picture.

**Other explanations exist.** Information gaps are not the only reason for a spread. Larry Harris's *Trading and Exchanges* also lists the risk of holding unsold shares (inventory) and the cost of processing orders. Which one matters most depends on the stock and the period.

## Where it breaks

- **Thin books**: when each level holds few shares, a market order climbs many levels and its average price slips a lot. Like the market buy in the picture, your order widens the spread and raises the next person's cost too.
- **Daily price limits**: a stock can move at most 30% up or down from its base price in one day. If buyers pile up at the upper limit, even market orders must wait in line there.
- **Volatility interruption (VI)**: if a trade price jumps too far from a reference price, that stock switches to a single-price auction for 2 minutes. In such an auction, orders are collected and then filled together at one price. The "fill at once" rule pauses meanwhile.
- **Open and close**: these are single-price auctions too, so orders pile up and then fill together at one price.
- **A cancel is an event too**: as in the last frame, the spread can widen with no trade at all when an order at the best level leaves.

## Compared with

:::: compare
::: col
**Limit order (joins a line)**

Adds size to the book. You pick the price, but you don't know when it will fill. Quoting better than the current best narrows the spread.
:::
::: col
**Market order (eats a line)**

Takes size out of the book. It fills at once, but the waiting orders decide the price. A large one climbs levels and widens the spread.
:::
::::

As a data structure, the order book is two structures layered together.

- **Like a queue**: inside one price level, the first order in is the first out.
- **Like a heap**: across levels, the best price comes out first (the smallest for asks, the largest for bids). Real matching engines combine the two. Our code has few levels, so it just calls the `min` and `max` functions each time.
- **Different**: a normal queue removes whole items, but an order can **fill partly** and leave the rest in place. In the picture, 150 shares stayed at 30,150 and 50 of B4's order stayed too.

::: fold
**If you know JavaScript**

JavaScript has no `deque`, so an array serves as the line. One level holds only a few orders, so taking the front with `shift()` is fine. For long lines, moving a front index is faster.

```javascript
const book = new Map([[30000, [["B1", 150]]]]);
book.get(30000).push(["B4", 100]);       // join the back
const first = book.get(30000).shift();   // fill from the front
console.log(first, book.get(30000));
```

Output

```text
[ 'B1', 150 ] [ [ 'B4', 100 ] ]
```
:::

## Check yourself

::: check
In the second frame, what if the new buy order (B4) had been a limit buy at 30,050 instead of 30,000?

It matches the 100 shares S1 offers at 30,050, so it doesn't wait in line: 100 shares fill at once. A limit buy fills immediately when its price is at or above the best ask.
:::

::: check
Instead of a market buy of 450, suppose you bought just 100 with a limit order at 30,050. How do the average price and the spread differ?

The average price is 30,050, only 25 above the mid. The 30,100 level is untouched, so the best ask becomes 30,100 and the spread 100. The price you pay for that: the other 350 shares are not bought yet.
:::

::: check
Rebuild it without looking: draw the starting book on paper and apply the five events in order. In what order does the spread change?

50 → 50 → 150 → 100 → 100 → 150. The last event, which widened the spread with no trade, is a cancel at the best level.
:::
