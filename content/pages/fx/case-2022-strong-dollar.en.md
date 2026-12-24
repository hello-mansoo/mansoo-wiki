---
{
  "title": "The 2022 strong dollar and the won",
  "summary": "Fast Fed hikes, a jump in energy imports and a dollar strong against everything pushed the won/dollar rate close to 1,440 before it came back down. Followed in time order."
}
---
## Why bother?

"When US rates climb above Korea's, the won/dollar rate rises." So why, in December 2022, when the gap was widest, had the rate already come down?

In 2022 the won/dollar rate went from 1,191.8 on Jan 3 to 1,439.9 on Sep 28. Unlike 1997 and 2008, this was not a crisis in which dollars couldn't be borrowed. Fast US rate hikes, a trade deficit from soaring energy prices, and a dollar strong around the world all acted at once. It's good practice in sorting out which data fit each explanation and which don't when several forces overlap.

## Names first

- **Federal funds target range**: the policy-rate range of the US Federal Reserve (the Fed). We use its upper end.
- **Base rate**: the Bank of Korea's policy rate.
- **Korea-US rate inversion**: when the top of the US range is above Korea's base rate. A term used in the press.
- **Trade balance**: exports minus imports as recorded at customs. It differs from the **goods balance** in the balance of payments, which uses different recording rules.
- **Net FX transactions**: dollars the authorities bought in the market minus dollars they sold. Negative means they sold dollars.

Picture a tug of war with three people pulling on the same side at once. The rate gap, energy imports and the strong dollar all pulled the same way, so it's hard to say cleanly who pulled how hard.

## Step by step

Rates are ECOS closes at 15:30, policy rates are the US upper bound / Korea's base rate, and dates are decision dates (US dates in US time). The policy rates in the picture are those in force on each row's date.

::: sketch
```json
{"caption": "2022 won/dollar closes with each day's US and Korean policy rates: when the gap peaked, the rate was already falling", "kind": "frames", "width": 800, "height": 430, "frames": [{"title": "Start", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Start: Jan 3", "size": 20}, {"id": "ref", "type": "line", "x": 398.3, "y": 82, "x2": 398.3, "y2": 370, "tone": "gray"}, {"id": "hr", "type": "text", "x": 572, "y": 68, "label": "US / KR (%)", "size": 18}, {"id": "hg", "type": "text", "x": 708, "y": 68, "label": "gap (pp)", "size": 18}, {"id": "d0", "type": "text", "x": 24, "y": 100, "label": "2022-01-03", "tone": "red", "size": 18}, {"id": "b0", "type": "box", "x": 150, "y": 88, "w": 248.3, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 406.3, "y": 100, "label": "1,191.8", "tone": "red", "size": 18}, {"id": "r0", "type": "text", "x": 572, "y": 100, "label": "0.25 / 1.00", "size": 18}, {"id": "g0", "type": "text", "x": 708, "y": 100, "label": "−0.75", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 404, "label": "reserves $463.12bn at end-2021; BOK to 1.25% on Jan 14", "size": 18}], "note": "The Jan 3, 2022 close is **1,191.8**. The Fed's rate (top of the range) is 0.25% and the Bank of Korea's 1.00%, so the US-minus-Korea gap is ==−0.75 points==.", "guess": {"ask": "The Fed hikes three times in Mar-Jun. End-June close?", "choices": ["about 1,191.8", "1,298.4", "1,439.9"], "answer": ["1,298.4"]}}, {"title": "Hikes begin", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Mar-Jun: the Fed starts hiking", "tone": "red", "size": 20}, {"id": "d0", "type": "text", "x": 24, "y": 100, "label": "2022-01-03", "size": 18}, {"id": "b0", "type": "box", "x": 150, "y": 88, "w": 248.3, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 406.3, "y": 100, "label": "1,191.8", "tone": "blue", "size": 18}, {"id": "g0", "type": "text", "x": 708, "y": 100, "label": "−0.75", "size": 19}, {"id": "d1", "type": "text", "x": 24, "y": 136, "label": "Jun 30", "tone": "red", "size": 18}, {"id": "b1", "type": "box", "x": 150, "y": 124, "w": 270.5, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 428.5, "y": 136, "label": "1,298.4", "tone": "red", "size": 18}, {"id": "r1", "type": "text", "x": 572, "y": 136, "label": "1.75 / 1.75", "size": 18}, {"id": "g1", "type": "text", "x": 708, "y": 136, "label": "0", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 404, "label": "Q2 net FX sales by the authorities: $15.409bn", "tone": "red", "size": 18}], "note": "The Fed hiked in March, May and June (0.75 points), and the Bank of Korea in April and May, leaving both at 1.75% at end-June. The close is **1,298.4**. In Q2 the authorities net sold ==$15.409 billion==.", "guess": {"ask": "With a bigger trade deficit, end-August vs end-June?", "choices": ["lower", "higher"], "answer": ["higher"]}}, {"title": "Crossing, deficit", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Jul-Aug: rates cross, trade deficit", "tone": "red", "size": 20}, {"id": "d1", "type": "text", "x": 24, "y": 136, "label": "Jun 30", "size": 18}, {"id": "b1", "type": "box", "x": 150, "y": 124, "w": 270.5, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 428.5, "y": 136, "label": "1,298.4", "tone": "blue", "size": 18}, {"id": "g1", "type": "text", "x": 708, "y": 136, "label": "0", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 172, "label": "Aug 31", "tone": "red", "size": 18}, {"id": "b2", "type": "box", "x": 150, "y": 160, "w": 278.7, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 436.7, "y": 172, "label": "1,337.6", "tone": "red", "size": 18}, {"id": "r2", "type": "text", "x": 572, "y": 172, "label": "2.50 / 2.50", "size": 18}, {"id": "g2", "type": "text", "x": 708, "y": 172, "label": "0", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 404, "label": "August trade balance −$9.39bn, current account −$4.36bn", "tone": "red", "size": 18}], "note": "On Jul 27 the Fed went to 2.50%, above Korea (the rates crossed), until the Bank of Korea matched it on Aug 25. August's trade balance was **−$9.39 billion**, the year's largest monthly deficit, and the end-August close ==1,337.6==.", "guess": {"ask": "Does the end-September close top 1,400?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "Peak", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Sep 28 peak", "tone": "red", "size": 20}, {"id": "d2", "type": "text", "x": 24, "y": 172, "label": "Aug 31", "size": 18}, {"id": "b2", "type": "box", "x": 150, "y": 160, "w": 278.7, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 436.7, "y": 172, "label": "1,337.6", "tone": "blue", "size": 18}, {"id": "g2", "type": "text", "x": 708, "y": 172, "label": "0", "size": 19}, {"id": "d3", "type": "text", "x": 24, "y": 208, "label": "Sep 28", "tone": "red", "size": 18}, {"id": "b3", "type": "box", "x": 150, "y": 196, "w": 300, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 458, "y": 208, "label": "1,439.9", "tone": "red", "size": 18}, {"id": "r3", "type": "text", "x": 572, "y": 208, "label": "3.25 / 2.50", "size": 18}, {"id": "g3", "type": "text", "x": 708, "y": 208, "label": "+0.75", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 404, "label": "1,439.9 ÷ 1,191.8 − 1 = dollar +20.8%; reserves $416.77bn", "tone": "red", "size": 18}], "note": "The Sep 28 close of **1,439.9** was the year's closing high, the dollar up ==+20.8%== since Jan 3. The gap was +0.75 points, and on Sep 27 the euro was at $0.9616, below one dollar.", "guess": {"ask": "After the BOK's 0.5-point hike on Oct 12, the close…", "choices": ["falls sharply", "stays near 1,440"], "answer": ["stays near 1,440"]}}, {"title": "October", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "October: despite a 0.5-point BOK hike", "tone": "red", "size": 20}, {"id": "d3", "type": "text", "x": 24, "y": 208, "label": "Sep 28", "size": 18}, {"id": "b3", "type": "box", "x": 150, "y": 196, "w": 300, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 458, "y": 208, "label": "1,439.9", "tone": "blue", "size": 18}, {"id": "g3", "type": "text", "x": 708, "y": 208, "label": "+0.75", "size": 19}, {"id": "d4", "type": "text", "x": 24, "y": 244, "label": "Oct 21", "tone": "red", "size": 18}, {"id": "b4", "type": "box", "x": 150, "y": 232, "w": 300, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 458, "y": 244, "label": "1,439.8", "tone": "red", "size": 18}, {"id": "r4", "type": "text", "x": 572, "y": 244, "label": "3.25 / 3.00", "size": 18}, {"id": "g4", "type": "text", "x": 708, "y": 244, "label": "+0.25", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 404, "label": "intraday high 1,444.2 (Oct 25); ¥149.82 per $ (Oct 20)", "tone": "red", "size": 18}], "note": "The Bank of Korea raised to 3.00% (0.5 points) on Oct 12, but the Oct 21 close was still **1,439.8**. The yen had also weakened, to 149.82 per dollar on Oct 20. The gap that day was +0.25 points; the Fed's move to 4.00% on Nov 2 made it ==+1.00 point==.", "guess": {"ask": "The day after slower US inflation (Nov 11), the close…", "choices": ["rises 59.1 won", "falls 59.1 won", "stays"], "answer": ["falls 59.1 won"]}}, {"title": "CPI release", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Nov 10 US inflation release", "tone": "red", "size": 20}, {"id": "d4", "type": "text", "x": 24, "y": 244, "label": "Oct 21", "size": 18}, {"id": "b4", "type": "box", "x": 150, "y": 232, "w": 300, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 458, "y": 244, "label": "1,439.8", "tone": "blue", "size": 18}, {"id": "g4", "type": "text", "x": 708, "y": 244, "label": "+0.25", "size": 19}, {"id": "d5", "type": "text", "x": 24, "y": 280, "label": "Nov 10", "tone": "red", "size": 18}, {"id": "b5", "type": "box", "x": 150, "y": 268, "w": 287, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 445, "y": 280, "label": "1,377.5", "tone": "red", "size": 18}, {"id": "r5", "type": "text", "x": 572, "y": 280, "label": "4.00 / 3.00", "size": 18}, {"id": "g5", "type": "text", "x": 708, "y": 280, "label": "+1.00", "tone": "red", "size": 19}, {"id": "d6", "type": "text", "x": 24, "y": 316, "label": "Nov 11", "tone": "red", "size": 18}, {"id": "b6", "type": "box", "x": 150, "y": 304, "w": 274.7, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 432.7, "y": 316, "label": "1,318.4", "tone": "red", "size": 18}, {"id": "r6", "type": "text", "x": 572, "y": 316, "label": "4.00 / 3.00", "size": 18}, {"id": "g6", "type": "text", "x": 708, "y": 316, "label": "+1.00", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 404, "label": "1,377.5 → 1,318.4: −59.1 won in a day (US CPI 7.7%)", "tone": "red", "size": 18}], "note": "On Nov 10, US October CPI came out at 7.7% year on year. The next day's close was **1,318.4**, down ==59.1 won== in a day, with the rate gap unchanged.", "guess": {"ask": "When the gap is widest at year-end, the close…", "choices": ["back near 1,440", "down to 1,264.5"], "answer": ["down to 1,264.5"]}}, {"title": "Year-end", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Year-end: the widest gap", "tone": "red", "size": 20}, {"id": "d5", "type": "text", "x": 24, "y": 280, "label": "Nov 10", "size": 18}, {"id": "b5", "type": "box", "x": 150, "y": 268, "w": 287, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 445, "y": 280, "label": "1,377.5", "tone": "blue", "size": 18}, {"id": "g5", "type": "text", "x": 708, "y": 280, "label": "+1.00", "size": 19}, {"id": "d6", "type": "text", "x": 24, "y": 316, "label": "Nov 11", "size": 18}, {"id": "b6", "type": "box", "x": 150, "y": 304, "w": 274.7, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 432.7, "y": 316, "label": "1,318.4", "tone": "blue", "size": 18}, {"id": "g6", "type": "text", "x": 708, "y": 316, "label": "+1.00", "size": 19}, {"id": "d7", "type": "text", "x": 24, "y": 352, "label": "Dec 29", "tone": "red", "size": 18}, {"id": "b7", "type": "box", "x": 150, "y": 340, "w": 263.5, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "v7", "type": "text", "x": 421.5, "y": 352, "label": "1,264.5", "tone": "red", "size": 18}, {"id": "r7", "type": "text", "x": 572, "y": 352, "label": "4.50 / 3.25", "size": 18}, {"id": "g7", "type": "text", "x": 708, "y": 352, "label": "+1.25", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 404, "label": "over the year: Fed +4.25 points, Bank of Korea +2.25", "tone": "red", "size": 18}], "note": "At year-end the gap was **+1.25 points**, its widest of the year, yet the close had come down to ==1,264.5==. What moved the rate was a change in expectations for future rates, more than the known level of the gap."}]}
```
:::

Each bar's length is proportional to the close (starting from zero), and the vertical gray line marks Jan 3's 1,191.8. The two columns on the right are that day's US / Korean rates and the gap between them (US minus Korea). Red marks what changed in this step.

| When | Close | What happened |
|---|---|---|
| Jan 3 | 1,191.8 | Rates 0.25% / 1.00% (−0.75 points). Reserves $463.12bn at end-2021. Bank of Korea to 1.25% on Jan 14 |
| Mar-Jun | 1,298.4 (Jun 30) | Fed hikes on Mar 16, May 4 and Jun 15 (0.75 points); Bank of Korea on Apr 14 and May 26 → 1.75% / 1.75%. Q2 net FX transactions −$15.409bn (Bank of Korea) |
| Jul-Aug | 1,337.6 (Aug 31) | Bank of Korea to 2.25% on Jul 13; Fed to 2.50% on Jul 27, above Korea; Bank of Korea to 2.50% on Aug 25. August trade balance −$9.39bn, the year's largest monthly deficit (Ministry of Trade, Industry and Energy); August current account −$4.36bn (ECOS) |
| Sep 28 | **1,439.9** | Dollar +20.8% since Jan 3. Rates 3.25% / 2.50% (+0.75 points). End-September reserves $416.77bn ($46.35bn below end-2021). Euro at $0.9616 on Sep 27 (Fed H.10) |
| Oct | 1,439.8 (Oct 21), intraday 1,444.2 (Oct 25) | Bank of Korea to 3.00% on Oct 12; Fed to 4.00% on Nov 2 (+1.00 point). 149.82 yen per dollar on Oct 20 (H.10). End-October reserves $414.01bn, the year's low |
| Nov 10 → Nov 11 | 1,377.5 → **1,318.4** | US October CPI 7.7% year on year (BLS); −59.1 won the next day |
| Dec 29 | 1,264.5 | Fed to 4.50% on Dec 14; Bank of Korea 3.25% since Nov 24 (+1.25 points, the year's widest). Year-end reserves $423.16bn. Over the year: Fed +4.25 points, Bank of Korea +2.25 |

## Why it works

1. **Rate gap**: when dollar deposits and bonds pay more than won ones, demand for dollar assets rises, so people sell won and buy dollars (see the rate-differential page). That fits the order: the crossing (late July) came before the peak (late September).
2. **Energy imports**: according to the Ministry of Trade, Industry and Energy, imports of crude oil, gas and coal rose from $112.4bn to $190.8bn, up $78.4bn, about $30bn more than the year's $47.2bn trade deficit. Paying for imports means buying dollars.
3. **A strong dollar everywhere**: from Jan 3 the dollar rose 30.0% against the yen (to Oct 20) and 17.4% against the euro (to Sep 27). The won (+20.8%) wasn't unusually weak.
4. **Reversal**: markets react to expectations for the future path of rates more than to the current level of the gap. The day slower inflation changed those expectations, the rate fell sharply.

## What this assumes

::: assume
The three forces overlap, so their shares can't be separated exactly. Below are the data that fit each explanation and the data that don't.
:::

- **Rate gap**: the order fits, but in December, with the widest gap (+1.25 points), the rate was 1,264.5. The level alone doesn't explain it.
- **Trade deficit**: the customs-basis deficit was $47.23bn (ministry's preliminary figure; ECOS currently shows $47.78bn). Yet the balance-of-payments current account was a surplus of $23.24bn, and the goods balance shrank from +$79.66bn to +$18.33bn, by about $61.3bn (ECOS). Whether it's a "deficit" depends on the basis, but the direction, much less dollar inflow, is the same. The ministry notes that Japan and Germany suffered the same energy-driven deterioration.
- **Strong dollar**: the weakness of the yen and the euro suggests much of the won's fall was about the dollar. But that dollar strength was itself partly a result of Fed hikes, so it overlaps with the rate-gap story.
- **The dollar-funding-crisis story is weak**: short-term external debt at end-September was 42.0% of reserves, below 78.4% at end-September 2008 (ECOS). The Fed's page lists the temporary Fed-Bank of Korea swap line ($60bn) as last extended through 2021-12-31, and the Bank of Korea is not on the list of standing swap lines (Canada, the UK, Japan, the euro area, Switzerland).

## Where it breaks

- **Don't pin one day on one cause.** Other news may be mixed into the Nov 11 drop.
- **A fall in reserves isn't the amount of intervention.** When the dollar strengthens, yen and euro assets are worth fewer dollars too (see the reserves page).
- **Tell closes from intraday prices.** The closing high was 1,439.9 on Sep 28; the August-November intraday high was 1,444.2 on Oct 25.

## Compared with

:::: compare
::: col
**2008**

Banks couldn't borrow dollars. The yen strengthened against the dollar. Short-term debt / reserves 78.4%. Brought back by a Fed swap line.
:::
::: col
**2022**

Rate gap, energy imports and a strong dollar overlapped. The yen weakened even more than the won. Short-term debt / reserves 42.0%. Brought back when slower inflation changed rate expectations.
:::
::::

## Check yourself

::: check
The Korea-US rate gap was widest in December, yet the exchange rate was near the low end for the year. Explain it with the words "level" and "expectations".

Exchange rates move most when expectations for the future path of rates change, rather than on a gap everyone already knows. After November's slower inflation, people expected the Fed to hike less, so there was less reason to buy dollars ahead of time.
:::

::: check
The yen weakened more than the won over the same period. What does that say about the explanation "it was a won-only problem"?

Much of the won's weakness was the dollar's general strength. If a Korea-only weakness had been the cause, the won should have fallen much more than the yen and the euro.
:::

::: check
From 1,191.8 on Jan 3 to 1,439.9 on Sep 28, by how many percent did the won lose value?

1,191.8 ÷ 1,439.9 − 1 ≈ −17.2%. In dollar terms, +20.8%.
:::
