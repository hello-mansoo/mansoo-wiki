---
{
  "title": "Trading sessions: regular hours, after-hours and NXT",
  "summary": "How the Korean trading day splits into call auctions, continuous trading and after-hours sessions, and when Nextrade (NXT) trades."
}
---
## Why bother?

"I bought at yesterday's close, so why is the price different?" "What was that price I saw at 7 p.m.?" Ever wondered?

Stocks don't trade the same way all day. In the morning, orders are collected and filled all at once at one price; during the day they fill the moment they match; after the close, they trade only in special ways. The Korea Exchange (KRX) changed its after-close sessions on September 14, 2026, so older explanations no longer match.

## Names first

- **Regular session**: 09:00–15:30. The opening and closing prices are set here.
- **Call auction**: orders are collected for a while, then all filled at once at a single price. The open uses orders collected 08:30–09:00, the close those collected 15:20–15:30.
- **Continuous trading**: orders fill the moment they match. The regular session from 09:00 to 15:20 and the after-market work this way.
- **After-hours closing-price trading**: a session that trades only at the set closing price, first come, first served.
- **After-market**: continuous trading after the close, 16:00–20:00. It replaced the old after-hours single-price session on September 14, 2026.
- **Alternative trading system (ATS)**: a venue that matches stock trades without being an exchange. Korea's first ATS is Nextrade (NXT).
- **Daily price limit**: a rule that keeps a day's price within 30% up or down of the base price (usually the previous close). A 2x leveraged ETF gets a band twice as wide.
- **Settlement**: the actual exchange of money and shares after a trade. It happens on the third day counting the trade day (T+2).

Think of a call auction as **an auction house that takes bids for a while and then names one hammer price**, and continuous trading as **a market stall that deals with each customer as soon as a price works**.

## Step by step

Here is a KRX weekday in time order (as of December 2026, stocks on KOSPI and KOSDAQ).

| Time | Session | How | What gets set |
|---|---|---|---|
| 08:00–09:00 | Pre-open block and basket trades | negotiated block trades | |
| 08:30–08:40 | Pre-open closing-price trading | at the previous close, in time order | |
| 08:30–09:00 | Opening call auction (orders collected) | collected, filled once at 09:00 | **opening price** |
| 09:00–15:20 | Regular continuous trading | fills when orders match | |
| 15:20–15:30 | Closing call auction | collected, filled once at 15:30 | **closing price** |
| 15:40–16:00 | After-close closing-price trading | at today's close, in time order | |
| 16:00–20:00 | After-market | continuous, within ±30% of today's base | |
| 15:40–20:00 | After-close block and basket trades | negotiated block trades | |

Now a small example of how orders collected 08:30–09:00 produce one opening price. The real rules add more conditions, but the core is **the price at which the most collected buys and sells match**.

::: sketch
```json
{"caption": "A call auction sets one opening price from orders collected 08:30–09:00 (made up)", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "Orders collected", "add": [{"id": "lg1", "type": "text", "x": 24, "y": 26, "label": "blue: shares bid at this price or higher", "tone": "blue", "size": 18}, {"id": "lg2", "type": "text", "x": 24, "y": 52, "label": "yellow: shares offered at this price or lower", "size": 18}, {"id": "p0", "type": "box", "x": 24, "y": 82, "w": 112, "h": 52, "label": "29,950", "size": 21}, {"id": "p1", "type": "box", "x": 24, "y": 146, "w": 112, "h": 52, "label": "30,000", "size": 21}, {"id": "p2", "type": "box", "x": 24, "y": 210, "w": 112, "h": 52, "label": "30,050", "size": 21}, {"id": "p3", "type": "box", "x": 24, "y": 274, "w": 112, "h": 52, "label": "30,100", "size": 21}, {"id": "o1", "type": "text", "x": 24, "y": 352, "label": "bids: 30,100×100 · 30,050×200 · 30,000×300", "size": 20}, {"id": "o2", "type": "text", "x": 24, "y": 390, "label": "asks: 29,950×150 · 30,000×200 · 30,050×200", "size": 20}], "note": "Before 09:00, orders are only collected. There are three bids and three asks. Now we try one price at a time and count **how many shares could trade at that price**.", "guess": {"ask": "At 29,950, how many shares could trade?", "choices": ["150", "600", "750"], "answer": ["150"]}}, {"title": "At 29,950?", "remove": ["o2"], "add": [{"id": "p0", "type": "box", "x": 24, "y": 82, "w": 112, "h": 52, "label": "29,950", "tone": "red", "size": 21}, {"id": "d0", "type": "box", "x": 152, "y": 82, "w": 300, "h": 24, "label": "600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s0", "type": "box", "x": 152, "y": 110, "w": 75, "h": 24, "label": "150", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "v0", "type": "text", "x": 472, "y": 108, "label": "match 150", "tone": "red", "size": 20}, {"id": "o1", "type": "text", "x": 24, "y": 352, "label": "best so far: 29,950 (150 shares)", "size": 20}], "note": "At 29,950, every bid (600 shares) is willing to pay that. Only 150 shares are offered at 29,950 or less. What can trade is the smaller of the two: ==150 shares==.", "guess": {"ask": "And at 30,000?", "choices": ["150", "350", "600"], "answer": ["350"]}}, {"title": "At 30,000?", "add": [{"id": "p0", "type": "box", "x": 24, "y": 82, "w": 112, "h": 52, "label": "29,950", "size": 21}, {"id": "v0", "type": "text", "x": 472, "y": 108, "label": "match 150", "size": 20}, {"id": "p1", "type": "box", "x": 24, "y": 146, "w": 112, "h": 52, "label": "30,000", "tone": "red", "size": 21}, {"id": "d1", "type": "box", "x": 152, "y": 146, "w": 300, "h": 24, "label": "600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s1", "type": "box", "x": 152, "y": 174, "w": 175, "h": 24, "label": "350", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "v1", "type": "text", "x": 472, "y": 172, "label": "match 350", "tone": "red", "size": 20}, {"id": "o1", "type": "text", "x": 24, "y": 352, "label": "best so far: 30,000 (350 shares)", "size": 20}], "note": "At 30,000, buyers still want 600, and sellers now offer 350. The tradable amount is **350**, the largest so far.", "guess": {"ask": "At 30,050, more or fewer?", "choices": ["more", "fewer"], "answer": ["fewer"]}}, {"title": "At 30,050?", "add": [{"id": "p1", "type": "box", "x": 24, "y": 146, "w": 112, "h": 52, "label": "30,000", "size": 21}, {"id": "v1", "type": "text", "x": 472, "y": 172, "label": "match 350", "size": 20}, {"id": "p2", "type": "box", "x": 24, "y": 210, "w": 112, "h": 52, "label": "30,050", "tone": "red", "size": 21}, {"id": "d2", "type": "box", "x": 152, "y": 210, "w": 150, "h": 24, "label": "300", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s2", "type": "box", "x": 152, "y": 238, "w": 275, "h": 24, "label": "550", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "v2", "type": "text", "x": 472, "y": 236, "label": "match 300", "tone": "red", "size": 20}], "note": "At 30,050, the 300 bid at 30,000 drop out, so 300 are bid and 550 offered. The tradable amount falls to ==300==.", "guess": {"ask": "And at 30,100?", "choices": ["100", "300", "550"], "answer": ["100"]}}, {"title": "At 30,100?", "add": [{"id": "p2", "type": "box", "x": 24, "y": 210, "w": 112, "h": 52, "label": "30,050", "size": 21}, {"id": "v2", "type": "text", "x": 472, "y": 236, "label": "match 300", "size": 20}, {"id": "p3", "type": "box", "x": 24, "y": 274, "w": 112, "h": 52, "label": "30,100", "tone": "red", "size": 21}, {"id": "d3", "type": "box", "x": 152, "y": 274, "w": 50, "h": 24, "label": "100", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s3", "type": "box", "x": 152, "y": 302, "w": 275, "h": 24, "label": "550", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "v3", "type": "text", "x": 472, "y": 300, "label": "match 100", "tone": "red", "size": 20}], "note": "At 30,100, only 100 are bid, so 100 can trade. As the price rises, bids (blue) shrink and offers (yellow) grow.", "guess": {"ask": "What opening price is chosen?", "choices": ["29,950", "30,000", "30,050", "30,100"], "answer": ["30,000"]}}, {"title": "Opening price", "add": [{"id": "p1", "type": "box", "x": 24, "y": 146, "w": 112, "h": 52, "label": "30,000", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 472, "y": 172, "label": "match 350", "tone": "red", "size": 20}, {"id": "p3", "type": "box", "x": 24, "y": 274, "w": 112, "h": 52, "label": "30,100", "size": 21}, {"id": "v3", "type": "text", "x": 472, "y": 300, "label": "match 100", "size": 20}, {"id": "o1", "type": "text", "x": 24, "y": 352, "label": "opening price 30,000: 350 shares trade at once", "tone": "red", "size": 22}, {"id": "o2", "type": "text", "x": 24, "y": 392, "label": "left over: bid 30,000×250 · ask 30,050×200", "size": 20}], "note": "The bars cross at ==30,000==, where the most shares, 350, trade at once. That is the opening price. The unmatched 250 bid at 30,000 and 200 offered at 30,050 carry on into **continuous trading** from 09:00."}]}
```
:::

For each price, the blue bar is how many shares are bid at that price, the yellow bar how many are offered, and the shorter one is how much can trade there.

```python
bids = [(30100, 100), (30050, 200), (30000, 300)]   # buy if the price is this or lower
asks = [(29950, 150), (30000, 200), (30050, 200)]   # sell if the price is this or higher

best = None
for p in sorted({p for p, _ in bids + asks}):
    demand = sum(q for b, q in bids if b >= p)   # total shares bid at p
    supply = sum(q for a, q in asks if a <= p)   # total shares offered at p
    volume = min(demand, supply)
    print(f"{p}: bid {demand:3d}, offered {supply:3d} -> can trade {volume}")
    if best is None or volume > best[1]:
        best = (p, volume)
print("opening price:", best[0], "volume:", best[1])
```

Output

```text
29950: bid 600, offered 150 -> can trade 150
30000: bid 600, offered 350 -> can trade 350
30050: bid 300, offered 550 -> can trade 300
30100: bid 100, offered 550 -> can trade 100
opening price: 30000 volume: 350
```

**Nextrade (NXT)** opened on March 4, 2025. According to the Financial Services Commission (FSC), its sessions are a pre-market 08:00–08:50, a main market 09:00–15:20 and an after-market 15:30–20:00. It pauses during KRX's opening and closing call auctions. It trades only the stocks it chooses, not all of them: it started with about 800 and planned to revise the list every quarter. In September 2025 the FSC suspended its trading-volume cap on the condition that NXT keep its list at 700 stocks or fewer. Check NXT's notices for today's list and exact times (such as the segments inside its after-market).

## Why it works

1. **Why call auctions at the start and the end?** News that piled up overnight floods in at the open. Filling orders one by one would let the first few shares swing the price a lot. Collecting them and matching at one price fills many orders on the same terms and steadies the price. The close matters even more, because funds are valued at it, indexes are calculated from it, and the next day's price limits start from it.
2. **Why does NXT pause during the call auctions?** The FSC said it is to keep the opening and closing prices representative and to prevent manipulation. Two venues trading at once in different ways would blur "the day's close".
3. **Why does a call auction end at a random moment within 30 seconds?** To stop people placing and pulling orders right before the deadline to push the expected price around. The KRX ends every call auction at a random time within 30 seconds after the scheduled end.

## Where it breaks

- **ETFs and ETNs** are not part of the KRX after-market. After the close they trade only in closing-price and block trading.
- **Stocks excluded from the after-market**: stocks under investment warning or risk designation, administrative issues, and stocks that didn't trade in the day's regular session, among others. Unfilled regular-session orders don't carry over to the after-market; you must send them again.
- **Days with a different schedule**: some days start later, such as the college entrance exam day. On November 19, 2026, the regular session ran 10:00–16:30. The market is closed every December 31 (or the trading day before, if that is a holiday or Saturday).
- **Volatility interruption (VI)**: if a stock's price moves sharply in a short time, that stock alone switches to a 2-minute call auction.
- **Planned changes**: the KRX is reported to be considering a morning pre-market, but as of December 21, 2026 we found no official start date.

## Check yourself

::: check
In the call auction above, what would the opening price be without the 200-share bid at 30,050? Guess first, then check with the code.

Only 100 bid at 30,100 and 300 at 30,000 remain. At 29,950: 400 bid, 150 offered; at 30,000: 400 bid, 350 offered; at 30,050: 100 bid, 550 offered. 30,000 still matches the most (350), so it is the opening price.
:::

::: check
Why can't an order to buy an ETF on the KRX at 7 p.m. fill?

The KRX after-market (16:00–20:00) covers stocks, DRs and the like but excludes ETFs and ETNs. After the close, ETFs trade only in closing-price trading (15:40–16:00) and block trades.
:::

::: check
Give two reasons, in your own words, for setting the close with a call auction instead of continuous trading.

So that a few orders right before the end can't swing the price much (many orders get one price), and because the close is the next day's base price and is used to value funds and indexes, so it must be representative.
:::
