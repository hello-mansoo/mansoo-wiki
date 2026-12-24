---
{
  "title": "The 1997 Asian financial crisis in Korea",
  "summary": "Late 1997: the dollars needed to repay short-term dollar debt ran out and the won/dollar rate doubled. Followed in time order."
}
---
## Why bother?

Can an exchange rate double in two months?

At the end of 1997 the won/dollar rate more than doubled in a little over two months, and Korea asked the IMF for emergency funds. The case shows that the everyday model, "exchange rates move slowly with the current account and interest rates", fails **at the moment dollars can't be found**. Follow how debt maturities, usable reserves and the exchange rate regime locked together, and you'll see why Korea later built up large reserves and came to value currency swap lines.

## Names first

- **Short-term external debt**: foreign-currency debt due within a year. It survives only if the lender rolls it over at each maturity.
- **Usable reserves**: as defined in the report of the IMF's Independent Evaluation Office (IEO), official reserves minus the money deposited with Korean banks' overseas branches and used to repay their short-term debt.
- **Exchange rate band**: how far the interbank rate may move from the reference rate in one day. In December 1995 it was ±2.25% (Bank of Korea).
- **Stand-by arrangement (SBA)**: IMF lending paid out in stages, with policy conditions. Amounts are stated in the IMF's unit of account, the Special Drawing Right (SDR).
- **Coordinated rollover**: foreign creditor banks agreeing together to extend the maturities of their short-term loans.

Picture a shop whose books show a healthy balance, though little of it can actually be withdrawn, and which is told on the same day that its overdraft lines are all being called in.

## Step by step

Rates are the Bank of Korea ECOS won/dollar closes at 15:30. We follow events in time order from October 1997.

::: sketch
```json
{"caption": "Won/dollar closes and usable reserves, Oct-Dec 1997: doubling in two months, then a fall after the rollover deal", "kind": "frames", "width": 800, "height": 450, "frames": [{"title": "Background", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Background: deficit and short dollar debt", "size": 20}, {"id": "ref", "type": "line", "x": 303.5, "y": 58, "x2": 303.5, "y2": 378, "tone": "gray"}, {"id": "r0d", "type": "text", "x": 24, "y": 74, "label": "1997-10-01", "tone": "red", "size": 18}, {"id": "r0b", "type": "box", "x": 150, "y": 62, "w": 153.5, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r0v", "type": "text", "x": 311.5, "y": 74, "label": "912.5", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 590, "y": 90, "label": "1996 deficit", "size": 18}, {"id": "p1", "type": "text", "x": 590, "y": 120, "label": "−$24.46bn", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 590, "y": 172, "label": "hidden bank debt", "size": 18}, {"id": "p3", "type": "text", "x": 590, "y": 202, "label": "about $22bn", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "Oct 1: 912.5 won", "size": 19}], "note": "Korea's 1996 current account was **$24.46 billion in deficit**. Banks covered it with short-term dollar debt, and about $22 billion owed by Korean banks' overseas branches ==was missing from the external debt figures==. The Oct 1 close was 912.5 won.", "guess": {"ask": "The band widens to ±10% on Nov 20. That day's close?", "choices": ["about 912.5", "1,139", "1,962"], "answer": ["1,139"]}}, {"title": "Band widened", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Nov 20 band ±10%, Nov 21 IMF request", "tone": "red", "size": 20}, {"id": "r0d", "type": "text", "x": 24, "y": 74, "label": "1997-10-01", "size": 18}, {"id": "r0b", "type": "box", "x": 150, "y": 62, "w": 153.5, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r0v", "type": "text", "x": 311.5, "y": 74, "label": "912.5", "tone": "blue", "size": 18}, {"id": "r1d", "type": "text", "x": 24, "y": 110, "label": "Nov 20", "tone": "red", "size": 18}, {"id": "r1b", "type": "box", "x": 150, "y": 98, "w": 191.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r1v", "type": "text", "x": 349.6, "y": 110, "label": "1,139", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "daily band widened from ±2.25% to ±10%", "tone": "red", "size": 19}], "note": "On Nov 20 the daily band widened from ±2.25% to ±10% and the close was **1,139**. The next day the government announced it would ==ask the IMF for support==.", "guess": {"ask": "Usable reserves at end-November, per the IEO?", "choices": ["about $11bn", "about $20bn", "about $55bn"], "answer": ["about $11bn"]}}, {"title": "Usable reserves", "remove": ["p0", "p1", "p2", "p3"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Dollars usable at end-November", "tone": "red", "size": 20}, {"id": "r1d", "type": "text", "x": 24, "y": 110, "label": "Nov 20", "size": 18}, {"id": "r1b", "type": "box", "x": 150, "y": 98, "w": 191.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r1v", "type": "text", "x": 349.6, "y": 110, "label": "1,139", "tone": "blue", "size": 18}, {"id": "rh", "type": "text", "x": 590, "y": 90, "label": "usable reserves", "size": 18}, {"id": "rbnov", "type": "box", "x": 590, "y": 116, "w": 143, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "rvnov", "type": "text", "x": 590, "y": 154, "label": "about $11bn", "tone": "red", "size": 18}, {"id": "rtnov", "type": "text", "x": 590, "y": 182, "label": "end-November", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "far below the book total ($20.41bn at end-Dec)", "tone": "red", "size": 19}], "note": "According to the IEO, reserves actually usable at end-November were **about $11 billion** and falling fast. Foreign banks wouldn't roll over short-term loans, so dollars left ==to repay maturing debt==."}, {"title": "IMF approval", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Dec 4 IMF stand-by approved", "tone": "red", "size": 20}, {"id": "r2d", "type": "text", "x": 24, "y": 146, "label": "early Dec", "tone": "red", "size": 18}, {"id": "r2b", "type": "box", "x": 346.8, "y": 134, "w": 10.1, "h": 24, "tone": "red", "fill": "solid"}, {"id": "r2v", "type": "text", "x": 364.9, "y": 146, "label": "1,170-1,230", "tone": "red", "size": 18}, {"id": "rbnov", "type": "box", "x": 590, "y": 116, "w": 143, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rvnov", "type": "text", "x": 590, "y": 154, "label": "about $11bn", "tone": "blue", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "SDR 15.5bn (about $21bn); total package $55bn", "tone": "red", "size": 19}], "note": "On Dec 4 the IMF approved a stand-by arrangement of **SDR 15.5 billion (about $21 billion)**. Still, the rate kept climbing through 1,170-1,230 in early December, because incoming dollars ==went straight out to repay debt==.", "guess": {"ask": "After the IMF approval, usable reserves by mid-December…", "choices": ["rose", "fell"], "answer": ["fell"]}}, {"title": "Running out", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Dec 14 reserves running out, Dec 16 band scrapped", "tone": "red", "size": 20}, {"id": "r2d", "type": "text", "x": 24, "y": 146, "label": "early Dec", "size": 18}, {"id": "r2b", "type": "box", "x": 346.8, "y": 134, "w": 10.1, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "r2v", "type": "text", "x": 364.9, "y": 146, "label": "1,170-1,230", "tone": "gray", "size": 18}, {"id": "rbd14", "type": "box", "x": 590, "y": 200, "w": 110.5, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rvd14", "type": "text", "x": 590, "y": 238, "label": "about $8.5bn", "tone": "blue", "size": 18}, {"id": "rtd14", "type": "text", "x": 590, "y": 266, "label": "December 14", "size": 18}, {"id": "rbye", "type": "box", "x": 590, "y": 284, "w": 58.5, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "rvye", "type": "text", "x": 590, "y": 322, "label": "about $4.5bn", "tone": "red", "size": 18}, {"id": "rtye", "type": "text", "x": 590, "y": 350, "label": "year-end forecast", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "no daily limit any more", "tone": "red", "size": 19}], "note": "The IEO writes that usable reserves were projected to fall from **$8.5 billion** on Dec 14 to ==$4.5 billion== by year-end. On Dec 16 the daily band was scrapped altogether.", "guess": {"ask": "A week after the band is scrapped, the close is…", "choices": ["about 1,139", "about 1,500", "up to 1,962"], "answer": ["up to 1,962"]}}, {"title": "Peak", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Dec 23 peak", "tone": "red", "size": 20}, {"id": "r3d", "type": "text", "x": 24, "y": 182, "label": "Dec 23", "tone": "red", "size": 18}, {"id": "r3b", "type": "box", "x": 150, "y": 170, "w": 330, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r3v", "type": "text", "x": 488, "y": 182, "label": "1,962", "tone": "red", "size": 18}, {"id": "rbye", "type": "box", "x": 590, "y": 284, "w": 58.5, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rvye", "type": "text", "x": 590, "y": 322, "label": "about $4.5bn", "tone": "blue", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "1,962 ÷ 912.5 = 2.15 times: dollar +115.0%, won −53.5%", "tone": "red", "size": 19}], "note": "The Dec 23 close was **1,962**, 2.15 times the Oct 1 level. In dollar terms +115.0%; in won terms ==−53.5%==.", "guess": {"ask": "Creditor banks agree to roll over on Dec 24. The rate…", "choices": ["rises more", "falls sharply", "stays"], "answer": ["falls sharply"]}}, {"title": "Rollover", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Dec 24 rollover deal announced", "tone": "red", "size": 20}, {"id": "r3d", "type": "text", "x": 24, "y": 182, "label": "Dec 23", "size": 18}, {"id": "r3b", "type": "box", "x": 150, "y": 170, "w": 330, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r3v", "type": "text", "x": 488, "y": 182, "label": "1,962", "tone": "blue", "size": 18}, {"id": "r4d", "type": "text", "x": 24, "y": 218, "label": "Dec 24", "tone": "red", "size": 18}, {"id": "r4b", "type": "box", "x": 150, "y": 206, "w": 308.8, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r4v", "type": "text", "x": 466.8, "y": 218, "label": "1,836", "tone": "red", "size": 18}, {"id": "r5d", "type": "text", "x": 24, "y": 254, "label": "Dec 26", "tone": "red", "size": 18}, {"id": "r5b", "type": "box", "x": 150, "y": 242, "w": 252, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r5v", "type": "text", "x": 410, "y": 254, "label": "1,498", "tone": "red", "size": 18}, {"id": "r6d", "type": "text", "x": 24, "y": 290, "label": "Dec 29", "tone": "red", "size": 18}, {"id": "r6b", "type": "box", "x": 150, "y": 278, "w": 234.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r6v", "type": "text", "x": 392.6, "y": 290, "label": "1,395", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "Dec 29: 1,395, 567 won below the peak", "tone": "red", "size": 19}], "note": "On Dec 24 a strengthened program and the creditor banks' **rollover agreement** were announced. With less debt to repay at once, closes fell to 1,836, 1,498 and ==1,395==."}, {"title": "Summary", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Summary: a year to come back", "tone": "red", "size": 20}, {"id": "r4d", "type": "text", "x": 24, "y": 218, "label": "Dec 24", "size": 18}, {"id": "r4b", "type": "box", "x": 150, "y": 206, "w": 308.8, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r4v", "type": "text", "x": 466.8, "y": 218, "label": "1,836", "tone": "blue", "size": 18}, {"id": "r5d", "type": "text", "x": 24, "y": 254, "label": "Dec 26", "size": 18}, {"id": "r5b", "type": "box", "x": 150, "y": 242, "w": 252, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r5v", "type": "text", "x": 410, "y": 254, "label": "1,498", "tone": "blue", "size": 18}, {"id": "r6d", "type": "text", "x": 24, "y": 290, "label": "Dec 29", "size": 18}, {"id": "r6b", "type": "box", "x": 150, "y": 278, "w": 234.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r6v", "type": "text", "x": 392.6, "y": 290, "label": "1,395", "tone": "blue", "size": 18}, {"id": "r7d", "type": "text", "x": 24, "y": 326, "label": "Jan 1998 avg", "tone": "red", "size": 18}, {"id": "r7b", "type": "box", "x": 150, "y": 314, "w": 287.1, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r7v", "type": "text", "x": 445.1, "y": 326, "label": "1,706.8", "tone": "red", "size": 18}, {"id": "r8d", "type": "text", "x": 24, "y": 362, "label": "Dec 1998 avg", "tone": "red", "size": 18}, {"id": "r8b", "type": "box", "x": 150, "y": 350, "w": 204.1, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r8v", "type": "text", "x": 362.1, "y": 362, "label": "1,213.65", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "monthly average 1,706.8 (Jan 1998) → 1,213.65 (Dec 1998)", "tone": "red", "size": 19}], "note": "Even so, January 1998 averaged **1,706.8**. It took ==a year== to reach the December average of 1,213.65, and the rate never went back near the pre-crisis 912.5."}]}
```
:::

Each bar's length is proportional to that day's close (starting from zero). The vertical gray line marks Oct 1's 912.5, so whatever crosses it is the rise. On the right is how many dollars could actually be used (usable reserves, IEO). Red marks this step's event.

| Date | Close | What happened |
|---|---|---|
| 1996 | | Current account deficit of $24.46bn (ECOS, BPM6 basis). About $22bn of offshore borrowing by Korean banks' overseas branches was missing from the external debt figures the IMF used (IEO) |
| 1997-10-01 | 912.5 | |
| Nov 20 | 1,139 | Daily band widened from ±2.25% to ±10% (Bank of Korea) |
| Nov 21 | | The government announces it will ask the IMF for support (IMF Survey). Usable reserves about $11bn at end-November and falling fast (IEO) |
| Dec 4 | 1,170-1,230 in early December | IMF Board approves a three-year stand-by arrangement of SDR 15.5bn (about $21bn). With the World Bank, the Asian Development Bank and bilateral help, $55bn in all (IEO) |
| Dec 14-16 | | Usable reserves projected to fall from $8.5bn on Dec 14 to $4.5bn by year-end (IEO). Band scrapped on Dec 16: a free float (Bank of Korea) |
| Dec 23 | **1,962** | The peak, 2.15 times Oct 1 (dollar +115%, won −53%) |
| Dec 24 | 1,836 | Strengthened program and the creditor banks' coordinated rollover announced (IEO) |
| Dec 26 · Dec 29 | 1,498 · 1,395 | |
| Jan 1998 · Dec 1998 | monthly average 1,706.8 · 1,213.65 | A year to come back |

## Why it works

1. Banks had borrowed dollars short and lent or invested them long. As long as every maturity rolled over, the mismatch stayed hidden.
2. When crises elsewhere in Asia made foreign banks stop rolling over, demand for dollars to repay maturing debt arrived all at once. The IEO says the main channel of outflow was probably **banks repaying debt** rather than investors pulling out of stocks and bonds.
3. Usable reserves were far smaller than the book figure, so the authorities couldn't meet that demand. ECOS puts total reserves at the end of December 1997 at $20.41 billion.
4. Widening the band and then scrapping it let the postponed move reach the price all at once.
5. Once the rollover deal cut the demand for "dollars to repay right now", the rate fell back sharply. The cause of the demand had gone away.

## What this assumes

::: assume
"The rate jumped because dollars couldn't be found" is a liquidity-crisis model. Structural problems such as corporate debt and weak financial supervision were present at the same time, so their shares can't be cleanly separated.
:::

- **What fits the data**: the rate kept rising after IMF money was approved and fell back sharply only after the rollover deal was announced (Dec 23 1,962 → Dec 29 1,395). That fits a model in which incoming dollars do no good if they flow straight out to repay debt.
- **Other explanations**: some readings stress structural problems such as corporate debt and financial supervision; others stress the liquidity panic of halted rollovers. The IEO report separately assesses whether the high-interest-rate policy of the time and the IMF's initial assumptions (about rollover rates) were appropriate.

## Where it breaks

- **Look at the funding structure, not just the deficit.** The current account swung to a $40.11 billion surplus in 1998 (ECOS), but partly because imports collapsed. A surplus doesn't by itself mean recovery.
- **Check where numbers come from.** The current account has been recompiled on the BPM6 basis, so it can differ from figures reported at the time. Total reserves and usable reserves are defined differently and shouldn't be compared directly.
- **Closes only.** The picture and table use 15:30 closes and monthly averages, which differ from intraday highs and lows.

## Check yourself

::: check
Using "usable reserves" and "rollover", explain why the rate kept rising after the IMF approved its support (Dec 4).

Foreign banks kept refusing to roll over short-term loans, so incoming dollars went out to repay maturing debt. Usable reserves shrank faster than support money came in.
:::

::: check
What event directly brought the rate back from 1,962 on Dec 23 to 1,395 on Dec 29?

The Dec 24 announcement of a strengthened program and the creditor banks' coordinated rollover. The demand for dollars to repay right away fell.
:::

::: check
From 912.5 on Oct 1, 1997 to 1,962 on Dec 23, by how many percent did the won lose value? By how many percent did the dollar gain?

The won: 912.5 ÷ 1,962 − 1 ≈ −53.5%. The dollar: 1,962 ÷ 912.5 − 1 ≈ +115.0%.
:::
