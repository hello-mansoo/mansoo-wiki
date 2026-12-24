---
{
  "title": "How the currency market is built: spot, forwards, NDFs and trading hours",
  "summary": "Where the won-dollar rate is made: the interbank spot market, forwards and NDFs, and trading hours that grew to around the clock."
}
---
## Why bother?

The "won-dollar rate today" on the news: who set it, where, and when?

Stocks have a closing price from one exchange. Currencies don't: they trade over the counter, with banks dealing with each other by phone and through electronic brokers. The won also trades abroad through contracts that never hand over any won (NDFs). You need this structure to answer questions like "why is the rate already up after the night?" or "why are there two closing rates for the same day?"

## Names first

- **Foreign exchange market**: the whole market where currencies are bought and sold. Most of it is over the counter (OTC), not on an exchange.
- **Interbank market**: the wholesale market where banks trade with each other in large amounts. The won-dollar quotes in the news come from here. Customers (companies and people) are in the retail market, dealing with banks.
- **FX broker**: a firm that matches banks' buy and sell orders. Seoul Money Brokerage Services is the main one, and the base rate in Bank of Korea statistics also comes from its data.
- **Spot**: a trade settled on the second business day after the deal. The Foreign Exchange Transaction Regulation defines settlement on the third business day after the contract or later as a forward.
- **Forward**: a trade that swaps currencies on a later date at a rate fixed in advance.
- **FX swap**: a pair of trades, a spot exchange plus a forward that reverses it. Banks use it to borrow and lend foreign currency.
- **Non-deliverable forward (NDF)**: a forward where the won and dollar principal never change hands at maturity; only the difference between the contract rate and the rate at maturity is settled, in dollars. The Bank of Korea describes it as traded in offshore markets such as London, New York and Singapore.

Think of a wholesale market and a corner shop. The rate in the news is the wholesale price banks trade at in bulk, and the rate you get at the counter is that price plus the shop's cut.

## Step by step

We follow how one customer order becomes a market price, and how trading hours changed. The bank names and bids (prices offered to buy) are made up. At the start, the broker's screen shows only bids to buy from banks B, C and D.

::: sketch
```json
{"caption": "An exporter's $1 million becomes a price on the broker's screen and settles in two days; night NDFs; trading hours", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Customer order", "add": [{"id": "exp", "type": "box", "x": 24, "y": 52, "w": 140, "h": 50, "label": "exporter", "size": 20}, {"id": "bkA", "type": "box", "x": 24, "y": 196, "w": 140, "h": 50, "label": "bank A", "size": 20}, {"id": "toA", "type": "arrow", "x": 94, "y": 104, "x2": 94, "y2": 192, "tone": "red"}, {"id": "toAt", "type": "text", "x": 104, "y": 150, "label": "$1 million", "tone": "red", "size": 18}, {"id": "pos", "type": "text", "x": 24, "y": 276, "label": "bank A's dollars: +$1M", "tone": "red", "size": 18}, {"id": "scr", "type": "box", "x": 290, "y": 40, "w": 330, "h": 250}, {"id": "scrh", "type": "text", "x": 306, "y": 66, "label": "broker's screen: bids", "tone": "mute", "size": 18}, {"id": "rowB", "type": "text", "x": 306, "y": 110, "label": "bank B   1,450.3   $1.0M", "size": 20}, {"id": "rowC", "type": "text", "x": 306, "y": 152, "label": "bank C   1,450.2   $2.0M", "size": 20}, {"id": "rowD", "type": "text", "x": 306, "y": 194, "label": "bank D   1,450.0   $3.0M", "size": 20}, {"id": "sep", "type": "line", "x": 20, "y": 322, "x2": 620, "y2": 322, "tone": "mute"}, {"id": "bt", "type": "text", "x": 24, "y": 358, "label": "a customer order goes to its own bank first", "size": 20}], "note": "An exporter sells the **$1 million** it earned to its bank, bank A. Bank A now holds ==+$1 million== it didn't want. The market price hasn't moved yet.", "guess": {"ask": "What will bank A do with the dollars it now holds?", "choices": ["just keep them", "sell them interbank"], "answer": ["sell them interbank"]}}, {"title": "To the interbank market", "add": [{"id": "toA", "type": "arrow", "x": 94, "y": 104, "x2": 94, "y2": 192}, {"id": "toAt", "type": "text", "x": 104, "y": 150, "label": "$1 million", "size": 18}, {"id": "pos", "type": "text", "x": 24, "y": 276, "label": "bank A's dollars: +$1M", "size": 18}, {"id": "sell", "type": "arrow", "x": 166, "y": 221, "x2": 286, "y2": 221, "label": "sell $1M", "tone": "red", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 358, "label": "bank A offers the dollars on the interbank market", "size": 20}], "note": "To cut its risk, bank A offers those dollars on the interbank market. The broker's screen shows **bids to buy** from banks B, C and D.", "guess": {"ask": "At what price does bank A's $1 million trade?", "choices": ["1,450.0", "1,450.2", "1,450.3"], "answer": ["1,450.3"]}}, {"title": "First match", "add": [{"id": "pos", "type": "text", "x": 24, "y": 276, "label": "bank A's dollars: 0", "tone": "red", "size": 18}, {"id": "rowB", "type": "text", "x": 306, "y": 110, "label": "bank B   1,450.3   filled", "tone": "red", "size": 20}, {"id": "sell", "type": "arrow", "x": 166, "y": 221, "x2": 286, "y2": 221, "label": "sell $1M", "size": 18}, {"id": "last", "type": "text", "x": 306, "y": 262, "label": "last trade 1,450.3", "tone": "red", "size": 22}, {"id": "bt", "type": "text", "x": 24, "y": 358, "label": "it matches the highest bid (bank B)", "tone": "red", "size": 20}], "note": "It matches **bank B**, the highest bid, at 1,450.3. That trade price is the ==current rate== you see in the news. Bank A's dollar position is back to zero.", "guess": {"ask": "$3 million more is sold. The last trade price?", "choices": ["1,450.3", "1,450.2", "1,450.0"], "answer": ["1,450.0"]}}, {"title": "Sellers pile in", "add": [{"id": "pos", "type": "text", "x": 24, "y": 276, "label": "bank A's dollars: 0", "size": 18}, {"id": "rowB", "type": "text", "x": 306, "y": 110, "label": "bank B   1,450.3   filled", "tone": "gray", "size": 20}, {"id": "rowC", "type": "text", "x": 306, "y": 152, "label": "bank C   1,450.2   filled", "tone": "red", "size": 20}, {"id": "rowD", "type": "text", "x": 306, "y": 194, "label": "bank D   1,450.0   $2.0M", "tone": "red", "size": 20}, {"id": "sell", "type": "arrow", "x": 166, "y": 221, "x2": 286, "y2": 221, "label": "sell $3M", "tone": "red", "size": 18}, {"id": "last", "type": "text", "x": 306, "y": 262, "label": "last trade 1,450.0", "tone": "red", "size": 22}, {"id": "bt", "type": "text", "x": 24, "y": 358, "label": "more sellers → lower trade price (stronger won)", "tone": "red", "size": 20}], "note": "Other banks sell **$3 million** of export dollars too. They fill bank C's $2 million at 1,450.2 and $1 million of bank D's at 1,450.0, so the last trade falls to ==1,450.0==.", "guess": {"ask": "When do the won and dollars actually change hands?", "choices": ["today", "+1 business day", "+2 business days"], "answer": ["+2 business days"]}}, {"title": "Settles in 2 days", "remove": ["exp", "bkA", "toA", "toAt", "pos", "scr", "scrh", "rowB", "rowC", "rowD", "sell", "last"], "add": [{"id": "tl", "type": "line", "x": 70, "y": 190, "x2": 580, "y2": 190, "tone": "mute"}, {"id": "td0", "type": "circle", "x": 100, "y": 190, "r": 9, "fill": "solid"}, {"id": "tdl0", "type": "text", "x": 50.1, "y": 226, "label": "trade date", "size": 19}, {"id": "td1", "type": "circle", "x": 290, "y": 190, "r": 9, "fill": "solid"}, {"id": "tdl1", "type": "text", "x": 258.9, "y": 226, "label": "+1 day", "size": 19}, {"id": "td2", "type": "circle", "x": 480, "y": 190, "r": 9, "tone": "red", "fill": "solid"}, {"id": "tdl2", "type": "text", "x": 399.1, "y": 226, "label": "+2 business days", "tone": "red", "size": 19}, {"id": "stl", "type": "box", "x": 330, "y": 96, "w": 290, "h": 50, "label": "won ⇄ dollars swap hands", "tone": "red", "fill": "hachure", "size": 19}, {"id": "stla", "type": "arrow", "x": 480, "y": 148, "x2": 480, "y2": 178, "tone": "red"}, {"id": "bt", "type": "text", "x": 24, "y": 358, "label": "spot settles on the second business day", "tone": "red", "size": 20}], "note": "The deal was struck today, but the won and dollars actually change hands **two business days later**. So the 'today' in interest rate parity is, strictly, this ==settlement date==.", "guess": {"ask": "Before July 2026, at night with Seoul closed, the won's price…", "choices": ["didn't move", "moved in offshore NDFs"], "answer": ["moved in offshore NDFs"]}}, {"title": "Night-time NDFs", "remove": ["tl", "td0", "tdl0", "td1", "tdl1", "td2", "tdl2", "stl", "stla"], "add": [{"id": "nh", "type": "text", "x": 24, "y": 34, "label": "before July 2026, while Seoul was closed at night", "tone": "mute", "size": 18}, {"id": "city0", "type": "box", "x": 60, "y": 64, "w": 150, "h": 46, "label": "London", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "ca0", "type": "arrow", "x": 135, "y": 112, "x2": 305, "y2": 186, "tone": "blue"}, {"id": "city1", "type": "box", "x": 230, "y": 64, "w": 150, "h": 46, "label": "New York", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "ca1", "type": "arrow", "x": 305, "y": 112, "x2": 305, "y2": 186, "tone": "blue"}, {"id": "city2", "type": "box", "x": 400, "y": 64, "w": 150, "h": 46, "label": "Singapore", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "ca2", "type": "arrow", "x": 475, "y": 112, "x2": 305, "y2": 186, "tone": "blue"}, {"id": "ndf", "type": "box", "x": 230, "y": 190, "w": 150, "h": 50, "label": "NDF price", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "toopen", "type": "arrow", "x": 384, "y": 215, "x2": 432, "y2": 215, "tone": "red"}, {"id": "open", "type": "box", "x": 430, "y": 190, "w": 196, "h": 50, "label": "next Seoul open", "tone": "red", "fill": "hachure", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 358, "label": "overnight NDF prices fed into the next day's open", "tone": "red", "size": 20}], "note": "Before July 2026, while Seoul was closed at night, **NDF** trading went on in London, New York and Singapore. The Bank of Korea says those prices ==fed into Seoul's opening price the next day==."}, {"title": "Trading hours", "remove": ["nh", "city0", "ca0", "city1", "ca1", "city2", "ca2", "ndf", "toopen", "open"], "add": [{"id": "hh", "type": "text", "x": 24, "y": 34, "label": "Seoul won-dollar trading hours", "tone": "mute", "size": 18}, {"id": "hax", "type": "line", "x": 170, "y": 282, "x2": 590, "y2": 282, "tone": "mute"}, {"id": "hk6", "type": "line", "x": 170, "y": 276, "x2": 170, "y2": 288, "tone": "mute"}, {"id": "ht6", "type": "text", "x": 150.3, "y": 304, "label": "6:00", "tone": "mute", "size": 18}, {"id": "hk9", "type": "line", "x": 222.5, "y": 276, "x2": 222.5, "y2": 288, "tone": "mute"}, {"id": "ht9", "type": "text", "x": 202.8, "y": 304, "label": "9:00", "tone": "mute", "size": 18}, {"id": "hk15", "type": "line", "x": 327.5, "y": 276, "x2": 327.5, "y2": 288, "tone": "mute"}, {"id": "ht15", "type": "text", "x": 302.2, "y": 304, "label": "15:00", "tone": "mute", "size": 18}, {"id": "hk24", "type": "line", "x": 485, "y": 276, "x2": 485, "y2": 288, "tone": "mute"}, {"id": "ht24", "type": "text", "x": 465.3, "y": 304, "label": "0:00", "tone": "mute", "size": 18}, {"id": "hk30", "type": "line", "x": 590, "y": 276, "x2": 590, "y2": 288, "tone": "mute"}, {"id": "ht30", "type": "text", "x": 570.3, "y": 304, "label": "6:00", "tone": "mute", "size": 18}, {"id": "hp0", "type": "text", "x": 24, "y": 80, "label": "2005~2016", "size": 18}, {"id": "hb0", "type": "box", "x": 222.5, "y": 64, "w": 105, "h": 32, "tone": "blue", "fill": "hachure"}, {"id": "hl0", "type": "text", "x": 337.5, "y": 80, "label": "9:00–15:00", "tone": "blue", "size": 18}, {"id": "hp1", "type": "text", "x": 24, "y": 132, "label": "2016~2024.6", "size": 18}, {"id": "hb1", "type": "box", "x": 222.5, "y": 116, "w": 113.8, "h": 32, "tone": "blue", "fill": "hachure"}, {"id": "hl1", "type": "text", "x": 346.2, "y": 132, "label": "9:00–15:30", "tone": "blue", "size": 18}, {"id": "hp2", "type": "text", "x": 24, "y": 184, "label": "2024.7~2026.7", "size": 18}, {"id": "hb2", "type": "box", "x": 222.5, "y": 168, "w": 297.5, "h": 32, "label": "9:00–2:00 next day", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "hp3", "type": "text", "x": 24, "y": 236, "label": "2026.7.6~", "size": 18}, {"id": "hb3", "type": "box", "x": 170, "y": 220, "w": 420, "h": 32, "label": "Mon 6:00 – Sat 6:00, nonstop", "tone": "red", "fill": "hachure", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 358, "label": "without US summer time, the week runs 7:00 to 7:00", "size": 20}], "note": "Seoul's hours grew from 9:00–15:00 to 15:30, then to 2:00 the next morning, and **since 2026-07-06 run nonstop from Monday 6:00 to Saturday 6:00**. The aim: night-time news reaches ==the Seoul price directly==, not via NDFs."}]}
```
:::

The first four frames follow an exporter's dollars through a bank to a match on the broker's screen. Red marks what changed in this step. The last three show settlement day, the overnight NDF market, and how Seoul's trading hours changed (Ministry of Economy and Finance press release, 2026-07-06).

Here is the matching order from the picture, in code.

```python
bids = [("bank B", 1450.3, 100), ("bank C", 1450.2, 200), ("bank D", 1450.0, 300)]  # bids to buy (invented), in $10,000s

def sell(amount):                    # fill against the highest bid first
    last = None
    while amount > 0:
        bank, price, size = bids[0]
        take = min(amount, size)
        print(f"sell ${take * 10_000:,} to {bank} at {price:,.1f} won")
        amount -= take
        last = price
        if take == size:
            bids.pop(0)
        else:
            bids[0] = (bank, price, size - take)
    return last

print(f"last trade: {sell(100):,.1f} won")   # bank A sells $1 million
print(f"last trade: {sell(300):,.1f} won")   # $3 million more of export dollars arrive
```

Output

```text
sell $1,000,000 to bank B at 1,450.3 won
last trade: 1,450.3 won
sell $2,000,000 to bank C at 1,450.2 won
sell $1,000,000 to bank D at 1,450.0 won
last trade: 1,450.0 won
```

As sell orders keep coming, the bids get used up one by one and the trade price falls (toward a stronger won). This is how the rule from the supply and demand page actually plays out.

## What this assumes

::: assume
"NDFs move the won-dollar rate" is an estimate from a model. It measures how offshore NDF net buying and the Seoul rate relate statistically, so it can't fully separate other factors that move along with them.
:::

- **What does the data say?** The Bank of Korea (2026-08-04), using data since 2024, estimated that offshore NDF net buying added about 2 won a month on average to the won-dollar rate (about 0.1 won per $100 million of net buying).
- **Another explanation**: the same article adds that more NDF net buying doesn't necessarily raise the rate by that much, since the global dollar, interest rate gaps and capital flows act at the same time.
- **How big the world market is**: in the Bank for International Settlements' (BIS) triennial survey, global OTC currency trading in April 2025 was about $9.5 trillion a day (preliminary: $9.6 trillion), and the dollar was on one side of about 89% of trades. In the final tables the won was about 1.8% (each trade counts both currencies, so shares add up to 200%).

## Where it breaks

- **Even around the clock, nights are thin.** With longer hours, times with few participants still have sparse quotes, so a small order can move the price a lot.
- **There's more than one close.** ECOS has both "won-dollar (close 15:30)" and "won-dollar (close)", which started on 2024-07-01. A comparison that doesn't say which close it uses can be wrong.
- **Settlement is still a separate task.** The government said it plans to launch, in full, an offshore won settlement system that also allows round-the-clock settlement (money transfers) in January 2027. It's a plan, so check whether it actually started.
- **Customer rates aren't interbank rates.** The rate a person gets includes the bank's spread (see the page on base rates and cash and wire rates).

## Check yourself

::: check
Say in one sentence how an NDF differs from an ordinary forward. Why did offshore won trading take the NDF form?

An NDF never exchanges the principal (won and dollars) at maturity; it settles only the difference, in dollars. That lets foreign investors trade on won exchange rate moves even when handling won directly is hard.
:::

::: check
Before July 2026, if big news broke during US trading hours, where and when did the won-dollar price move first?

If the Seoul market was closed, it moved first in the offshore NDF market, and that price fed into Seoul's opening price the next day.
:::

::: check
Why might it matter for interest rate parity that a spot trade settles two business days later, not on the trade date?

A forward's term is counted from the spot settlement date. For short maturities, those few days go straight into the interest rate gap calculation and change the forward points (forward rate − spot rate).
:::
