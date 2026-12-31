---
{
  "title": "Credit ratings and spreads",
  "summary": "A borrower who may not pay back has to offer more interest than the government. That gap is the spread, a thermometer of the market's fear."
}
---
## Why bother?

This is what it cost to borrow for 3 years in Korea in November 2026. All figures are monthly averages.

| Borrower | Interest per year | Gap to the government bond |
|---|---|---|
| The state (government bond) | 3.68% | |
| A company rated AA− | 4.36% | 0.68 percentage points |
| A company rated BBB− | 10.19% | 6.51 percentage points |

The time is the same, and the money is the same won. Yet one borrower pays almost three times as much as another. Once you know what this gap pays for, a high interest rate makes you ask "why are they paying so much?" before you think "nice".

## Names first

- **Credit risk**: the risk that a borrower cannot pay the promised interest or principal. When it really happens, it is called a **default**.
- **Credit rating**: an opinion, written in letters, that ranks how able a borrower is to pay.
- **Credit rating agency**: a company that gives ratings. The best known in the world are S&P, Moody's and Fitch. In Korea they are Korea Ratings, Korea Investors Service and NICE Investors Service.
- **Credit spread**: a bond's interest rate minus the rate of a government bond with the same maturity.
- **Basis point (bp)**: 0.01 percentage points. 100bp is 1 percentage point.
- **Recovery rate**: the share of the principal you get back after a default.
- **Expected loss**: the chance of default times the share you lose when it happens.

AAA is the highest rating and D the lowest. From AA to B, a plus or minus sign divides a letter further.

| Rating | Group | In short |
|---|---|---|
| AAA, AA, A | investment grade | well able to pay |
| BBB | investment grade | fine for now, but could weaken if conditions get worse |
| BB, B | speculative grade | you have to reckon with the chance of not being paid |
| CCC, CC, C | speculative grade | a high chance of not being paid |
| D | | already failing to pay |

Moody's writes its letters differently. Its Baa is the same rung as BBB. Investment grade goes down to BBB− (Baa3), and speculative grade starts just below, at BB+.

## Where we start

Here is a made-up furniture company, Wave Furniture.

- The 3-year government bond pays 3.0%. We keep that fixed until the end.
- Wave Furniture is rated A+, and it issued a 3-year bond at 3.6%. Its spread is 60bp.
- One of these bonds has a face value of ₩10,000, and today it also sells for ₩10,000.

## Step by step

There is one rule. **The rate a company must pay = the government rate for the same maturity + the spread.** When bad news comes, the spread widens, new borrowing costs more, and the bond already out there loses value.

::: sketch
```json
{"caption": "Bad news piles up at a made-up company, Wave Furniture: rating, spread, new interest, old bond price", "kind": "frames", "width": 640, "height": 480, "frames": [{"title": "a calm day", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "A calm day", "tone": "red", "size": 22}, {"id": "rAAA", "type": "box", "x": 24, "y": 66, "w": 104, "h": 34, "label": "AAA", "tone": "mute", "size": 18}, {"id": "rAA", "type": "box", "x": 24, "y": 104, "w": 104, "h": 34, "label": "AA", "tone": "mute", "size": 18}, {"id": "rA", "type": "box", "x": 24, "y": 142, "w": 104, "h": 34, "label": "A+", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "rBBB", "type": "box", "x": 24, "y": 180, "w": 104, "h": 34, "label": "BBB", "tone": "mute", "size": 18}, {"id": "rBB", "type": "box", "x": 24, "y": 218, "w": 104, "h": 34, "label": "BB", "tone": "mute", "size": 18}, {"id": "rB", "type": "box", "x": 24, "y": 256, "w": 104, "h": 34, "label": "B", "tone": "mute", "size": 18}, {"id": "rCCC", "type": "box", "x": 24, "y": 294, "w": 104, "h": 34, "label": "CCC", "tone": "mute", "size": 18}, {"id": "rCC", "type": "box", "x": 24, "y": 332, "w": 104, "h": 34, "label": "CC", "tone": "mute", "size": 18}, {"id": "rC", "type": "box", "x": 24, "y": 370, "w": 104, "h": 34, "label": "C", "tone": "mute", "size": 18}, {"id": "rD", "type": "box", "x": 24, "y": 408, "w": 104, "h": 34, "label": "D", "tone": "mute", "size": 18}, {"id": "cut", "type": "line", "x": 14, "y": 216, "x2": 150, "y2": 216, "tone": "ink"}, {"id": "h1", "type": "text", "x": 196, "y": 84, "label": "interest on new borrowing", "tone": "mute", "size": 18}, {"id": "gov", "type": "box", "x": 196, "y": 102, "w": 138, "h": 46, "label": "gov't 3.0%", "size": 18}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 27.6, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 60bp = 3.6%", "tone": "blue", "size": 22}, {"id": "s1", "type": "line", "x": 196, "y": 208, "x2": 616, "y2": 208, "tone": "mute"}, {"id": "h2", "type": "text", "x": 196, "y": 238, "label": "cost of borrowing ₩10 bn for a year", "tone": "mute", "size": 18}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "₩360 million", "tone": "blue", "size": 24}, {"id": "s2", "type": "line", "x": 196, "y": 306, "x2": 616, "y2": 306, "tone": "mute"}, {"id": "h3", "type": "text", "x": 196, "y": 336, "label": "price of its old ₩10,000 bond", "tone": "mute", "size": 18}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "₩10,000", "tone": "blue", "size": 24}], "note": "**Wave Furniture** is made up. Its rating is A+, and it borrows at 3.6% while the 3-year government bond pays 3.0%. The spread is ==60bp==. On the ladder, above the black line is investment grade and below it is speculative grade.", "guess": {"ask": "On the day of bad news, what moves first?", "choices": ["the rating", "the spread", "the gov't bond rate"], "answer": ["the spread"]}}, {"title": "bad news", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "News: sales have dropped sharply", "tone": "red", "size": 22}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 55.2, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 120bp = 4.2%", "tone": "red", "size": 22}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "₩420 million", "tone": "red", "size": 24}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "₩9,834", "tone": "red", "size": 24}, {"id": "was", "type": "text", "x": 304, "y": 370, "label": "← ₩10,000", "tone": "mute", "size": 18}], "note": "News comes out that sales have dropped sharply. The rating is **still A+**, but people who trade the bond already want more interest. The spread widens to ==120bp== and the old bond gets cheaper.", "guess": {"ask": "The spread widens again. The old bond's price…", "choices": ["goes up", "goes down"], "answer": ["goes down"]}}, {"title": "outlook lowered", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The rating agency lowers its outlook", "tone": "red", "size": 22}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 92, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 200bp = 5.0%", "tone": "red", "size": 22}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "₩500 million", "tone": "red", "size": 24}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "₩9,619", "tone": "red", "size": 24}, {"id": "was", "type": "text", "x": 304, "y": 370, "label": "← ₩9,834", "tone": "mute", "size": 18}, {"id": "out", "type": "text", "x": 196, "y": 424, "label": "still A+, but the outlook is negative", "tone": "red", "size": 20}], "note": "Only now does the rating agency move. It leaves the rating alone and changes the outlook to 'negative', an opinion that a cut is possible within a year or two, not a notice that one is coming. The spread is already ==200bp==."}, {"title": "downgrade", "remove": ["out"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The downgrade: A+ → BBB+", "tone": "red", "size": 22}, {"id": "rA", "type": "box", "x": 24, "y": 142, "w": 104, "h": 34, "label": "A", "tone": "mute", "size": 18}, {"id": "rBBB", "type": "box", "x": 24, "y": 180, "w": 104, "h": 34, "label": "BBB+", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 119.6, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 260bp = 5.6%", "tone": "red", "size": 22}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "₩560 million", "tone": "red", "size": 24}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "₩9,461", "tone": "red", "size": 24}, {"id": "was", "type": "text", "x": 304, "y": 370, "label": "← ₩9,619", "tone": "mute", "size": 18}], "note": "The rating falls three steps, from A+ to **BBB+** (A+, A, A−, BBB+). The spread is 260bp. Most of the move had already happened, so the downgrade itself added only ==60bp==.", "guess": {"ask": "One more cut, to BB+. Its new interest rate…", "choices": ["stays near 5.6%", "jumps", "falls"], "answer": ["jumps"]}}, {"title": "speculative grade", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Down once more: BB+", "tone": "red", "size": 22}, {"id": "rBBB", "type": "box", "x": 24, "y": 180, "w": 104, "h": 34, "label": "BBB", "tone": "mute", "size": 18}, {"id": "rBB", "type": "box", "x": 24, "y": 218, "w": 104, "h": 34, "label": "BB+", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 230, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 500bp = 8.0%", "tone": "red", "size": 22}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "₩800 million", "tone": "red", "size": 24}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "₩8,866", "tone": "red", "size": 24}, {"id": "was", "type": "text", "x": 304, "y": 370, "label": "← ₩9,461", "tone": "mute", "size": 18}, {"id": "out", "type": "text", "x": 196, "y": 424, "label": "below the line: speculative grade", "tone": "red", "size": 20}], "note": "At **BB+** it has crossed into speculative grade. Those who may hold only investment grade have to sell. The spread jumps to ==500bp==, and borrowing ₩10 billion now costs ₩800 million a year instead of ₩360 million."}, {"title": "two endings", "remove": ["h1", "gov", "sp", "spv", "s1", "h2", "cost", "s2", "h3", "pr", "was", "out"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Two ways this can end", "tone": "red", "size": 22}, {"id": "rBB", "type": "box", "x": 24, "y": 218, "w": 104, "h": 34, "label": "BB+", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "a", "type": "box", "x": 196, "y": 84, "w": 420, "h": 150, "tone": "blue"}, {"id": "a1", "type": "text", "x": 214, "y": 112, "label": "If it keeps the promise", "tone": "blue", "size": 20}, {"id": "a2", "type": "text", "x": 214, "y": 152, "label": "₩10,000 + interest", "size": 24}, {"id": "a3", "type": "text", "x": 214, "y": 198, "label": "the price returns to face value", "tone": "mute", "size": 18}, {"id": "b", "type": "box", "x": 196, "y": 262, "w": 420, "h": 150, "tone": "red"}, {"id": "b1", "type": "text", "x": 214, "y": 290, "label": "If it breaks the promise", "tone": "red", "size": 20}, {"id": "b2", "type": "text", "x": 214, "y": 330, "label": "about ₩4,000", "size": 24}, {"id": "b3", "type": "text", "x": 214, "y": 376, "label": "if 40% of the principal comes back", "tone": "mute", "size": 18}], "note": "Whoever bought at ₩8,866 faces one of two endings. If the company holds on, they get **₩10,000 and all the interest**. If it fails, they get only a part. A spread of 500bp is the price of ==carrying both endings==."}]}
```
:::

The government rate never moved. Even so, the bond went from ₩10,000 to ₩8,866. How to compute the price is in [bond prices and interest rates](/wiki/economics/bond-price-yield).

### How big should the spread be?

Let's work it out with made-up numbers. You lend ₩1 million each to 100 similar companies, ₩100 million in all, for 1 year. The government bond pays 3%. Of the 100 companies, 2 default, and each of those gives back only ₩400,000.

1. With the government bond you would have ₩103 million after a year. That is the mark to match.
2. The 2 companies that default give back ₩800,000 together.
3. So the other 98 have to pay ₩102.2 million, which is ₩1,042,857 each.
4. That means interest of about 4.29%. As a spread, it is **about 129bp**.

The expected loss is 2% × 60% = 1.2%, or 120bp. The answer is a little higher, 129bp, because the companies that default do not pay their interest either.

Now suppose the companies pay 5%, a spread of 200bp. The result depends on how many default.

| Defaults out of 100 | Return over the year | Against the 3% government bond |
|---|---|---|
| 0 | 5.00% | better |
| 2 | 3.70% | better |
| 5 | 1.75% | worse |
| 10 | −1.50% | even the principal shrinks |

The 71bp above 129bp is **pay for worry**. You were told 2 would default, but it could turn out to be 5 or 10, and you are the one who carries that. The official name is the **risk premium**.

### A thermometer for the whole market

When one company gets into trouble, only that company's spread widens. When everybody's spread widens at once, the market is afraid. Here are real numbers from the US.

::: sketch
```json
{"caption": "Moody's Baa corporate bond yield (seen on FRED) minus the 10-year Treasury, chosen months, % points", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "ordinary", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "An ordinary time (% points)", "tone": "red", "size": 22}, {"id": "base", "type": "line", "x": 34, "y": 356, "x2": 620, "y2": 356, "tone": "ink"}, {"id": "med", "type": "line", "x": 34, "y": 271.4, "x2": 620, "y2": 271.4, "tone": "mute"}, {"id": "medl", "type": "text", "x": 130, "y": 255.4, "label": "line: 1.84, the middle of all months since 1953", "tone": "mute", "size": 18}, {"id": "b2007-06", "type": "box", "x": 50, "y": 282.4, "w": 56, "h": 73.6, "tone": "red", "fill": "hachure"}, {"id": "v2007-06", "type": "text", "x": 56, "y": 302.4, "label": "1.60", "tone": "red", "size": 20}, {"id": "m2007-06", "type": "text", "x": 58, "y": 376, "label": "2007", "size": 18}, {"id": "n2007-06", "type": "text", "x": 62, "y": 403, "label": "Jun", "tone": "mute", "size": 18}], "note": "In June 2007, Baa corporate bonds (the same rung as BBB) paid ==1.60 percentage points== more than the 10-year Treasury. That is close to 1.84, the middle of all months since 1953: an ordinary time.", "guess": {"ask": "One month before Lehman failed, the gauge read…", "choices": ["still 1.60", "3.26", "6.01"], "answer": ["3.26"]}}, {"title": "August 2008", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "One month before Lehman failed", "tone": "red", "size": 22}, {"id": "medl", "type": "text", "x": 582, "y": 257.4, "label": "1.84", "tone": "mute", "size": 18}, {"id": "b2007-06", "type": "box", "x": 50, "y": 282.4, "w": 56, "h": 73.6, "tone": "blue", "fill": "hachure"}, {"id": "v2007-06", "type": "text", "x": 56, "y": 302.4, "label": "1.60", "tone": "blue", "size": 20}, {"id": "b2008-08", "type": "box", "x": 134, "y": 206, "w": 56, "h": 150, "tone": "red", "fill": "hachure"}, {"id": "v2008-08", "type": "text", "x": 140, "y": 226, "label": "3.26", "tone": "red", "size": 20}, {"id": "m2008-08", "type": "text", "x": 142, "y": 376, "label": "2008", "size": 18}, {"id": "n2008-08", "type": "text", "x": 146, "y": 403, "label": "Aug", "tone": "mute", "size": 18}], "note": "In August 2008 it was ==3.26==. Lehman Brothers had not failed yet (that came on September 15). The thermometer had **already doubled**."}, {"title": "December 2008", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "December 2008: the highest month", "tone": "red", "size": 22}, {"id": "b2008-08", "type": "box", "x": 134, "y": 206, "w": 56, "h": 150, "tone": "blue", "fill": "hachure"}, {"id": "v2008-08", "type": "text", "x": 140, "y": 226, "label": "3.26", "tone": "blue", "size": 20}, {"id": "b2008-12", "type": "box", "x": 218, "y": 79.5, "w": 56, "h": 276.5, "tone": "red", "fill": "hachure"}, {"id": "v2008-12", "type": "text", "x": 224, "y": 99.5, "label": "6.01", "tone": "red", "size": 20}, {"id": "m2008-12", "type": "text", "x": 226, "y": 376, "label": "2008", "size": 18}, {"id": "n2008-12", "type": "text", "x": 230, "y": 403, "label": "Dec", "tone": "mute", "size": 18}, {"id": "b2009-09", "type": "box", "x": 302, "y": 222.1, "w": 56, "h": 133.9, "tone": "blue", "fill": "hachure"}, {"id": "v2009-09", "type": "text", "x": 308, "y": 242.1, "label": "2.91", "tone": "blue", "size": 20}, {"id": "m2009-09", "type": "text", "x": 310, "y": 376, "label": "2009", "size": 18}, {"id": "n2009-09", "type": "text", "x": 314, "y": 403, "label": "Sep", "tone": "mute", "size": 18}], "note": "In December 2008 it reached ==6.01==, the highest month since 1953. That is how frightening it had become to hold corporate bonds. Nine months later it was down to 2.91.", "guess": {"ask": "It was 2.11 in February 2020. In April?", "choices": ["about 1.5", "about 2.1", "about 3.5"], "answer": ["about 3.5"]}}, {"title": "spring 2020", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "2020: within two months", "tone": "red", "size": 22}, {"id": "b2008-12", "type": "box", "x": 218, "y": 79.5, "w": 56, "h": 276.5, "tone": "blue", "fill": "hachure"}, {"id": "v2008-12", "type": "text", "x": 224, "y": 99.5, "label": "6.01", "tone": "blue", "size": 20}, {"id": "b2020-02", "type": "box", "x": 386, "y": 258.9, "w": 56, "h": 97.1, "tone": "blue", "fill": "hachure"}, {"id": "v2020-02", "type": "text", "x": 392, "y": 244.9, "label": "2.11", "tone": "blue", "size": 20}, {"id": "m2020-02", "type": "text", "x": 394, "y": 376, "label": "2020", "size": 18}, {"id": "n2020-02", "type": "text", "x": 398, "y": 403, "label": "Feb", "tone": "mute", "size": 18}, {"id": "b2020-04", "type": "box", "x": 470, "y": 196.4, "w": 56, "h": 159.6, "tone": "red", "fill": "hachure"}, {"id": "v2020-04", "type": "text", "x": 476, "y": 216.4, "label": "3.47", "tone": "red", "size": 20}, {"id": "m2020-04", "type": "text", "x": 478, "y": 376, "label": "2020", "size": 18}, {"id": "n2020-04", "type": "text", "x": 482, "y": 403, "label": "Apr", "tone": "mute", "size": 18}], "note": "It jumped from 2.11 in February 2020 to ==3.47== in April. Day by day, the peak was 4.31 on March 23, the day the Fed announced **support for the corporate bond market**."}, {"title": "November 2026", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "The latest month", "tone": "red", "size": 22}, {"id": "b2020-04", "type": "box", "x": 470, "y": 196.4, "w": 56, "h": 159.6, "tone": "blue", "fill": "hachure"}, {"id": "v2020-04", "type": "text", "x": 476, "y": 216.4, "label": "3.47", "tone": "blue", "size": 20}, {"id": "b2026-11", "type": "box", "x": 554, "y": 285.2, "w": 56, "h": 70.8, "tone": "red", "fill": "hachure"}, {"id": "v2026-11", "type": "text", "x": 560, "y": 305.2, "label": "1.54", "tone": "red", "size": 20}, {"id": "m2026-11", "type": "text", "x": 562, "y": 376, "label": "2026", "size": 18}, {"id": "n2026-11", "type": "text", "x": 566, "y": 403, "label": "Nov", "tone": "mute", "size": 18}], "note": "November 2026 stands at ==1.54==, below the middle value of 1.84 and on the calm side. A low number means people are less afraid now. **It does not promise that the future is safe.**"}]}
```
:::

## Why it works

1. Nobody buys a bond that may default if it pays the same as a government bond. So the riskier borrower has to pay more.
2. The first part of that extra is the expected loss. You need at least what you lose on average just to break even.
3. The rest is pay for worry. Defaults come in clusters, in recessions. The loss arrives just when your own job feels shaky too, so people ask for more than the average. A bond that is hard to sell also has to pay a bit more.
4. When news comes out, traders change the price the same day. A rating agency gathers documents, reviews them, and then changes the rating. So the spread often moves first and the rating later.
5. A wider spread means more interest to pay. More interest makes it harder to pay back. Fear can really make a company weaker.

::: why
There is a reason the line between investment grade and speculative grade matters so much. Many of the institutions that manage large sums are not allowed to hold speculative-grade bonds. So a step down from BBB− to BB+ can bring out more sellers than any other single step.
:::

## What this assumes

::: assume
Wave Furniture's spreads and ratings are made up. The government rate does not change, and at every step the bond still has 3 years left. The example with 100 companies acts as if we knew the chance of default and the recovery rate. In real life nobody knows them in advance.
:::

**Does real data agree?**

- **The order of the ratings has mostly held.** These are the companies rated by Korea Ratings from 1998 to 2025. The share that defaulted within 3 years was 0.21% for A, 1.38% for BBB, 7.97% for BB and 13.96% for B. For AA and AAA it was 0%.
- **Spreads are far bigger than expected losses.** In a study presented by the Bank for International Settlements (BIS) in 2003, the spread on BBB bonds was about eight times the expected loss. Why it is so large is known as the credit spread puzzle.
- **Spreads tend to move first.** In a 2004 BIS study, the price of insurance against default (CDS) was often already rising in the 60 trading days (nearly three months) before bad rating news. It still moved again on the announcement, so ratings carry some new information too.
- **The pay for worry can speak about the economy early.** In research by Gilchrist and Zakrajšek, most of the power of spreads to foretell the US economy came from the part that expected defaults do not explain.

**Korea saw it in 2022.** A short-term security worth ₩205 billion, which Gangwon Province had promised to pay, was not repaid on September 29. It had held A1, the top short-term rating. That same day it fell to C, and on October 5 to D, which means default. It is known as the Legoland affair. The fear spread to companies that had nothing to do with it.

| Month | Spread on 3-year AA− corporate bonds |
|---|---|
| August 2022 | 0.98 percentage points |
| October 2022 | 1.20 percentage points |
| December 2022 | 1.67 percentage points |
| June 2023 | 0.81 percentage points |
| November 2026 | 0.68 percentage points |

**There are other explanations.** In 2022 the Bank of Korea was also raising its policy rate fast, so this one event cannot be blamed for all of the widening. Differences in tax and in how hard a bond is to sell are mixed into spreads as well. And a higher spread does not always mean that more defaults will follow.

## Where it breaks

- **A rating is an opinion.** It is neither a guarantee nor a suggestion to buy. Even AAA defaults on rare occasions. A rating does not tell you how much the price may swing or how easily you can sell.
- **A rating can be late.** Of the mortgage securities Moody's gave its top rating in 2006, 83% were later downgraded. That is one scene from [the 2008 financial crisis](/wiki/economics/case-2008-crisis).
- **Who pays for the rating?** Many agencies are paid by the issuer of the bond. It is as if students paid the person who marks their exam, so interests can clash.
- **High interest is not a gift.** The 10.19% on BBB− bonds in November 2026 shows how worried the market is. And if you hold only one such bond, you do not get the average. You get either everything or just a part.
- **Compare equal maturities.** Take a 10-year government bond away from a 3-year corporate bond and you mix in the difference in time. The US data above is not a perfect match either: Baa bonds have maturities of 20 years or more, and the 10-year Treasury is subtracted from them.

## Compared with

:::: compare
::: col
**Credit rating**

An opinion given by a company. It comes in letters and changes now and then. It looks at the borrower's strength over a long time.
:::
::: col
**Credit spread**

A price set by buyers and sellers. It comes in numbers and changes every day. It mixes the borrower's strength with that day's fear.
:::
::::

The [yield curve](/wiki/economics/yield-curve) is also about gaps between interest rates. There the borrower is the same and the **time** differs. With a spread, the time is the same and the **borrower** differs.

## Check yourself

::: check
A bond's price fell although its rating did not change. The government rate did not move either. What happened?

The company's spread widened. When the market hears bad news and asks for more interest, a bond already issued sells only at a lower price. The rating may follow later.
:::

::: check
If 4 out of 100 companies default and the recovery rate is 50%, what is the expected loss in bp?

A 4% chance of default × 50% lost = 2%, or 200bp. To break even you need slightly more, because the companies that default do not pay their interest either.
:::

::: check
"Spreads are bigger than expected losses, so corporate bonds always win." Why is that wrong?

The expected loss is an average. In a recession far more companies default than the average, and all at once. The extra is what you are paid for living through such years. In the table above, 5 defaults were enough to do worse than the government bond.
:::

::: check
Explain without looking: why is the spread called a thermometer?

It shows in numbers how worried people are before companies actually fail. A thermometer only tells you there is a fever, though. It does not say what the illness is or whether the patient will collapse.
:::
