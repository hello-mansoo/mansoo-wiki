---
{
  "title": "Quantitative easing and tightening (QE and QT)",
  "summary": "A central bank buys bonds in bulk to push long rates down (QE), and later shrinks its holdings to undo it (QT)."
}
---
## Why bother?

If a central bank has cut its policy rate all the way to 0 and the economy is still weak, what else can it do?

That was the US at the end of 2008. Rates are hard to push far below 0: rather than pay interest, people can just hold cash. With the short-rate lever stuck at the bottom, central banks reached for another tool: **buying long-term bonds directly to push long-term rates down**. To read financial news since 2020, you need to know what changes when a central bank's balance sheet grows or shrinks by trillions of dollars.

## Names first

- **Central bank balance sheet**: the central bank's books, with assets (government bonds, mortgage-backed securities, loans) and liabilities (cash, bank reserves, government deposits).
- **Quantitative easing (QE)**: the central bank creates new reserves and uses them to buy government bonds or mortgage-backed securities (MBS) in bulk.
- **Quantitative tightening (QT)**: shrinking the balance sheet by selling bonds or by not replacing them when they mature. From 2022 the Fed shrank by reinvesting only the part of maturing securities above a monthly cap.
- **Reinvestment**: using the principal from a maturing bond to buy another bond.
- **Portfolio balance channel**: the idea that investors who sold bonds use the money to buy other assets such as corporate bonds and shares, so those prices rise and their yields fall too.
- **Reserve management purchases**: buying short-term Treasury bills not as rate policy but to keep bank reserves from falling too low. The New York Fed has been buying bills under this name since December 2025.

As an analogy, QE makes **the central bank a giant buyer that sweeps long-term bonds off the market**. When a giant buyer shows up, prices go up.

## Step by step

Follow the books as a central bank buys 100 of 10-year government bonds from a pension fund, then later lets the same amount run off (units of 100 million won; the numbers are made up). At the start the central bank holds bonds of 500 against reserves of 500. The last two frames are the Fed's actual total assets.

::: sketch
```json
{"caption": "QE grows a central bank's books and QT shrinks them (toy books; the last two frames are the Fed's actual totals)", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "start", "add": [{"id": "cbt", "type": "text", "x": 20, "y": 30, "label": "central bank books", "size": 20}, {"id": "ah", "type": "text", "x": 24, "y": 64, "label": "assets", "tone": "gray", "size": 18}, {"id": "lh", "type": "text", "x": 182, "y": 64, "label": "liabilities", "tone": "gray", "size": 18}, {"id": "ab", "type": "box", "x": 20, "y": 140, "w": 150, "h": 250, "label": "bonds 500", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lb", "type": "box", "x": 178, "y": 140, "w": 150, "h": 250, "label": "reserves 500", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "r1", "type": "text", "x": 356, "y": 100, "label": "commercial bank", "size": 20}, {"id": "r2", "type": "text", "x": 356, "y": 130, "label": "reserves 500", "size": 18}, {"id": "r3", "type": "text", "x": 356, "y": 204, "label": "pension fund", "size": 20}, {"id": "r4", "type": "text", "x": 356, "y": 234, "label": "10-year bonds 100", "size": 18}], "note": "The central bank holds assets of **bonds 500** against liabilities of **reserves 500**. A pension fund holds 100 of 10-year bonds (units of 100 million won, made up).", "guess": {"ask": "The central bank buys 100 of bonds. Reserves?", "choices": ["still 500", "600", "400"], "answer": ["600"]}}, {"title": "QE: buying bonds", "add": [{"id": "ax", "type": "box", "x": 20, "y": 90, "w": 150, "h": 50, "label": "+100", "tone": "red", "fill": "hachure", "size": 20}, {"id": "lx", "type": "box", "x": 178, "y": 90, "w": 150, "h": 50, "label": "+100", "tone": "red", "fill": "hachure", "size": 20}, {"id": "hd", "type": "text", "x": 356, "y": 30, "label": "QE: buys 100 of bonds", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 356, "y": 130, "label": "reserves +100", "tone": "red", "size": 18}, {"id": "r2b", "type": "text", "x": 356, "y": 158, "label": "deposits +100", "tone": "red", "size": 18}, {"id": "r4", "type": "text", "x": 356, "y": 234, "label": "bonds 0", "tone": "red", "size": 18}, {"id": "r4b", "type": "text", "x": 356, "y": 262, "label": "deposits +100", "tone": "red", "size": 18}], "note": "The central bank buys the pension fund's 100 of bonds and pays by ==creating 100 of new reserves==, credited to the fund's bank. The bank writes a **deposit of 100** into the fund's account. No loan was made, yet reserves and deposits both grew."}, {"title": "price effect", "add": [{"id": "ax", "type": "box", "x": 20, "y": 90, "w": 150, "h": 50, "label": "+100", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "lx", "type": "box", "x": 178, "y": 90, "w": 150, "h": 50, "label": "+100", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "hd", "type": "text", "x": 356, "y": 30, "label": "price effect", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 356, "y": 130, "label": "reserves +100", "size": 18}, {"id": "r2b", "type": "text", "x": 356, "y": 158, "label": "deposits +100", "size": 18}, {"id": "r4", "type": "text", "x": 356, "y": 234, "label": "bonds 0", "size": 18}, {"id": "r4b", "type": "text", "x": 356, "y": 262, "label": "deposits +100", "size": 18}, {"id": "p1", "type": "text", "x": 356, "y": 304, "label": "10-yr bond price, won", "size": 18}, {"id": "p2", "type": "box", "x": 356, "y": 322, "w": 264, "h": 44, "label": "10,000.00 → 10,437.60", "tone": "red", "size": 19}, {"id": "p3", "type": "text", "x": 356, "y": 390, "label": "market yield 3.0% → 2.5%", "size": 18}], "note": "A giant buyer of long bonds pushes their price up and their yield down. A 10-year bond with a 3% coupon and a face value of 10,000 won is worth ==10,437.60 won== when market yields fall from 3.0% to 2.5% (+4.38%). Long loan rates follow down.", "guess": {"ask": "Maturing bonds aren't replaced. The books…", "choices": ["grow", "shrink", "stay the same"], "answer": ["shrink"]}}, {"title": "QT: no reinvestment", "remove": ["p1", "p2", "p3"], "add": [{"id": "ax", "type": "box", "x": 20, "y": 90, "w": 150, "h": 50, "label": "−100", "tone": "gray", "size": 20}, {"id": "lx", "type": "box", "x": 178, "y": 90, "w": 150, "h": 50, "label": "−100", "tone": "gray", "size": 20}, {"id": "hd", "type": "text", "x": 356, "y": 30, "label": "QT: no reinvestment", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 356, "y": 130, "label": "reserves −100", "tone": "red", "size": 18}, {"id": "r2b", "type": "text", "x": 356, "y": 158, "label": "investor deposits −100", "tone": "red", "size": 18}, {"id": "r3", "type": "text", "x": 356, "y": 204, "label": "government", "size": 20}, {"id": "r4", "type": "text", "x": 356, "y": 234, "label": "sells new bonds", "tone": "red", "size": 18}, {"id": "r4b", "type": "text", "x": 356, "y": 262, "label": "to repay the 100", "tone": "red", "size": 18}], "note": "100 of bonds mature and the central bank doesn't buy more. The government repays by selling new bonds to the public, so an investor's **deposit of 100 and 100 of reserves** drain away together. The books ==shrink back to 500==: QE run backwards.", "guess": {"ask": "Fed total assets, Mar 2020 → Apr 2022: how many times?", "choices": ["about 1.2×", "about 2×", "about 5×"], "answer": ["about 2×"]}}, {"title": "the Fed: QE", "remove": ["cbt", "ah", "lh", "ab", "lb", "ax", "lx", "hd", "r1", "r2", "r2b", "r3", "r4", "r4b"], "add": [{"id": "ft", "type": "text", "x": 20, "y": 30, "label": "Fed total assets ($ trillion, Wednesdays, H.4.1)", "size": 20}, {"id": "fx", "type": "line", "x": 40, "y": 390, "x2": 620, "y2": 390}, {"id": "fb0", "type": "box", "x": 70, "y": 246.3, "w": 110, "h": 143.7, "label": "4.31", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "fd0", "type": "text", "x": 68, "y": 408, "label": "2020-03-11", "size": 18}, {"id": "fb1", "type": "box", "x": 210, "y": 91.1, "w": 110, "h": 298.9, "label": "8.97", "tone": "red", "fill": "hachure", "size": 20}, {"id": "fd1", "type": "text", "x": 208, "y": 408, "label": "2022-04-13", "size": 18}, {"id": "fr", "type": "text", "x": 90, "y": 101.1, "label": "about 2.08×", "tone": "red", "size": 18}], "note": "Now the real Fed. Total assets of about **$4.31 trillion** on 11 March 2020 reached an all-time high of ==about $8.97 trillion== on 13 April 2022: about 2.08 times."}, {"title": "the Fed: after QT", "remove": ["fr"], "add": [{"id": "fb1", "type": "box", "x": 210, "y": 91.1, "w": 110, "h": 298.9, "label": "8.97", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "fb2", "type": "box", "x": 350, "y": 172.1, "w": 110, "h": 217.9, "label": "6.54", "tone": "red", "fill": "hachure", "size": 20}, {"id": "fd2", "type": "text", "x": 348, "y": 408, "label": "2025-12-03", "size": 18}, {"id": "fb3", "type": "box", "x": 490, "y": 165, "w": 110, "h": 225, "label": "6.75", "tone": "red", "fill": "hachure", "size": 20}, {"id": "fd3", "type": "text", "x": 488, "y": 408, "label": "2026-12-16", "size": 18}, {"id": "fq", "type": "text", "x": 344, "y": 101.1, "label": "QT −2.43 tn", "tone": "red", "size": 18}], "note": "QT began in June 2022 and runoff ended on 1 December 2025. The low on 3 December was ==about $6.54 trillion== (−2.43 trillion). With bill purchases for reserve management from 12 December, the total was **about $6.75 trillion** on 16 December 2026."}]}
```
:::

The bars on the left are the central bank's books. Assets (bonds) and liabilities (reserves) always grow and shrink together by the same amount. Red marks what changed in this frame.

Check the price effect and the Fed's numbers in code.

```python
def price(face, coupon, years, y):
    pv_coupons = sum(face * coupon / (1 + y) ** t for t in range(1, years + 1))
    return pv_coupons + face / (1 + y) ** years

before, after = price(10_000, 0.03, 10, 0.030), price(10_000, 0.03, 10, 0.025)
print(f"market yield 3.0% → 2.5%: price {before:,.2f} → {after:,.2f} won ({after / before - 1:+.2%})")

fed = {"2020-03-11": 4.3119, "2022-04-13": 8.9655, "2025-12-03": 6.5358, "2026-12-16": 6.7497}   # $ trillion, H.4.1
print(f"2020-03 → 2022-04: {fed['2022-04-13'] / fed['2020-03-11']:.2f} times")
print(f"2022-04 → 2025-12: {fed['2025-12-03'] - fed['2022-04-13']:+.4f} trillion dollars")
print(f"2025-12-03 → 2026-12-16: {fed['2026-12-16'] - fed['2025-12-03']:+.4f} trillion dollars")
```

Output

```text
market yield 3.0% → 2.5%: price 10,000.00 → 10,437.60 won (+4.38%)
2020-03 → 2022-04: 2.08 times
2022-04 → 2025-12: -2.4297 trillion dollars
2025-12-03 → 2026-12-16: +0.2139 trillion dollars
```

The pension fund doesn't leave its new deposit of 100 sitting there; it buys corporate bonds or shares. Their prices rise too, and firms can raise money more cheaply (portfolio rebalancing).

**The Fed's actual record** (total assets, Wednesday level, H.4.1)

| Date | Total assets | What happened |
|---|---|---|
| 2008-11-25 | — | Announced purchases of up to $100 billion of debt of housing-related government-sponsored enterprises (GSEs) and up to $500 billion of MBS |
| 2020-03-11 | about $4.3119 trillion | Just before the pandemic response |
| 2022-04-13 | about $8.9655 trillion | All-time high (about 2.08 times March 2020) |
| 2022-06-01 | — | QT starts: only maturing amounts above monthly caps of $30 billion (Treasuries) and $17.5 billion (MBS) are reinvested; caps rise to $60 billion and $35 billion three months later |
| 2025-12-01 | — | Runoff of securities holdings ends, per the Federal Open Market Committee (FOMC) decision of 2025-10-29 |
| 2025-12-03 | about $6.5358 trillion | Low point after QT |
| 2025-12-12 | — | New York Fed starts bill purchases for reserve management (first schedule about $40 billion) |
| 2026-12-16 | about $6.7497 trillion | Latest value when this page was written |

## What this assumes

::: assume
The story that QE lowers long rates rests on the assumption that bond investors don't treat every maturity as interchangeable. If they could switch maturities perfectly, a central bank buying only long bonds would barely move their price. Many studies report long rates falling around QE announcement days. But the announcements also signalled "rates will stay low for long", so it is hard to separate the effect of the purchases from the effect of the signal. There is another explanation as well: that QE's main effect is not the level of rates but a guarantee, when markets seize up, that "there is a buyer" (restoring market functioning). The Fed's March 2020 announcement said it would buy as much as needed for smooth market functioning, which shows that aim.
:::

**What about the quantity of money and prices?** In the money multiplier story, doubling reserves should greatly increase lending and money. But as the Bank of England (2014) explains, reserves don't constrain lending, and after 2008, when reserves grew enormously, lending did not grow to match. In 2020–2021, on the other hand, QE and huge fiscal spending happened together, deposits grew fast, and inflation rose sharply afterwards. How much of that inflation came from QE, from fiscal policy and from supply-chain shocks is still debated.

## Where it breaks

- **Getting out is harder**: QT drains reserves, and no one knows exactly how many reserves banks need. Drain too much and overnight funding rates can spike, so after stopping QT the Fed has been buying bills again to manage the level of reserves.
- **QE is not handing money to the government**: the central bank buys bonds already issued in the market and is repaid at maturity. That differs in law and structure from the central bank buying new government bonds directly to finance the budget. Critics argue the line between the two gets blurry.
- **Distribution**: when bond, share and house prices rise, people who own assets gain more. A recovery and a wider wealth gap can come together.
- **The numbers change**: the latest Fed total is as of 2026-12-16 and is published again every week.

## Check yourself

::: check
When a central bank buys 100 of bonds from a pension fund, deposits grow even though no bank made a loan. Explain why, using the books.

The central bank creates 100 of new reserves and credits them to the pension fund's bank. That bank writes a deposit of 100 into the pension fund's account. The bank's assets (reserves) and liabilities (deposits) grow together.
:::

::: check
Explain in your own words, through bond prices, how QE pushes long rates down.

When a central bank buys long bonds at scale, demand rises and so does the price. The cash flows to be received stay the same, so a higher price means a lower yield. Loan rates tied to that long yield fall too.
:::

::: check
After ending QT in December 2025, the Fed soon started buying bills again. Is that QE restarting?

The Fed and the New York Fed describe it as purchases to keep reserves from falling too low. Its aim and the maturities it buys differ from QE, which buys long bonds in bulk to push long rates down. But the balance sheet does grow again either way, so look at the aim and the size, not just the name.
:::
