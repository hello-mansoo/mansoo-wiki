---
{
  "title": "Stock Indexes Around the World",
  "summary": "What the famous numbers in the news really count, and why they move differently on the same day."
}
---
## Why bother?

On 30 November 2026, Japan's Nikkei 225 stood at 60,070 and Hong Kong's Hang Seng at 22,902. Are Japanese shares 2.6 times as expensive as Hong Kong's?

No. The two numbers can't be compared at all. Every index holds different companies, counts them in a different way, and started from a different number. Even in one country on one day, one index can rise while another falls. Once you know **what each number is counting**, a day like that stops looking strange.

## Names first

What an index is and how it is worked out is on [Index and ETF](/wiki/stocks/index-etf). These are the words this page needs.

- **Market-cap weighting**: each company counts by its size, which is price × number of shares. Most indexes do this.
- **Free float**: the shares that can really be bought and sold, leaving out those held by founders or governments. Many indexes now count only these.
- **Price weighting**: a company whose single share costs more gets a bigger say.
- **Cap**: a ceiling that keeps one company's share of the index from growing too large.
- **Price index and total return index**: the first counts prices only, the second also counts the dividends paid.
- **Base value**: the number set for a chosen base day, usually 100 or 1,000. The index itself often came out later.

## Where we start

An index sets its value on one base day. Korea's KOSPI set 4 January 1980 to 100. Germany's DAX set 30 December 1987 to 1,000. So "how many points" only says **how many times that day's value** we are at now. The base days and numbers differ, so what you can compare between countries is not the points but **the change in percent**.

Now let's make up a very small market. A country that uses dollars has only three companies.

| Made-up company | Price of one share | Shares | Market value |
|---|---|---|---|
| Hill | $500 | 10 | $5,000 |
| Sea | $50 | 200 | $10,000 |
| Sky | $100 | 50 | $5,000 |

## Step by step

A day goes by. Hill rises 10%. Sea pays a dividend of $1 a share and falls by exactly that much. Sky doesn't move. Did the market go up or down today?

::: sketch
```json
{"caption": "One day for three made-up companies, counted four ways, gives four answers", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "Morning", "add": [{"id": "c0", "type": "box", "x": 20, "y": 20, "w": 190, "h": 116, "tone": "blue"}, {"id": "n0", "type": "text", "x": 34, "y": 44, "label": "Hill", "size": 22}, {"id": "p0", "type": "text", "x": 34, "y": 78, "label": "$500", "size": 20}, {"id": "s0", "type": "text", "x": 34, "y": 112, "label": "10 shares", "size": 18}, {"id": "c1", "type": "box", "x": 225, "y": 20, "w": 190, "h": 116, "tone": "yellow"}, {"id": "n1", "type": "text", "x": 239, "y": 44, "label": "Sea", "size": 22}, {"id": "p1", "type": "text", "x": 239, "y": 78, "label": "$50", "size": 20}, {"id": "s1", "type": "text", "x": 239, "y": 112, "label": "200 shares", "size": 18}, {"id": "c2", "type": "box", "x": 430, "y": 20, "w": 190, "h": 116}, {"id": "n2", "type": "text", "x": 444, "y": 44, "label": "Sky", "size": 22}, {"id": "p2", "type": "text", "x": 444, "y": 78, "label": "$100", "size": 20}, {"id": "s2", "type": "text", "x": 444, "y": 112, "label": "50 shares", "size": 18}, {"id": "head", "type": "text", "x": 20, "y": 176, "label": "Each company's share in the morning", "size": 21}, {"id": "by0", "type": "text", "x": 20, "y": 234, "label": "price", "size": 19}, {"id": "m00", "type": "box", "x": 122, "y": 212, "w": 375.4, "h": 44, "label": "Hill", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "m01", "type": "box", "x": 497.4, "y": 212, "w": 37.5, "h": 44, "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "m02", "type": "box", "x": 534.9, "y": 212, "w": 75.1, "h": 44, "label": "Sky", "size": 18}, {"id": "by1", "type": "text", "x": 20, "y": 304, "label": "value", "size": 19}, {"id": "m10", "type": "box", "x": 122, "y": 282, "w": 122, "h": 44, "label": "Hill", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "m11", "type": "box", "x": 244, "y": 282, "w": 244, "h": 44, "label": "Sea", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "m12", "type": "box", "x": 488, "y": 282, "w": 122, "h": 44, "label": "Sky", "size": 18}, {"id": "hill", "type": "text", "x": 20, "y": 362, "label": "Hill: 77% by price, 25% by market value", "size": 20}], "note": "Three companies in a country that uses dollars. Hill costs **$500** a share but has only 10 shares. Sea costs $50 a share and has 200 of them."}, {"title": "Evening", "add": [{"id": "p0", "type": "text", "x": 34, "y": 78, "label": "$500 → $550", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 239, "y": 78, "label": "$50 → $49", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 444, "y": 78, "label": "$100 → $100", "size": 20}], "note": "Evening. Hill is ==+10%==, Sea ==−2%==, Sky unchanged. Sea paid a dividend of $1 a share today, and its price fell by exactly that much.", "guess": {"ask": "Just add the three prices. How was the day?", "choices": ["about +1.5%", "about +7.5%", "about −2%"], "answer": ["about +7.5%"]}}, {"title": "By price", "remove": ["by0", "m00", "m01", "m02", "by1", "m10", "m11", "m12", "hill"], "add": [{"id": "p0", "type": "text", "x": 34, "y": 78, "label": "$500 → $550", "size": 20}, {"id": "p1", "type": "text", "x": 239, "y": 78, "label": "$50 → $49", "size": 20}, {"id": "head", "type": "text", "x": 20, "y": 176, "label": "Just add the three prices", "size": 21}, {"id": "am", "type": "text", "x": 20, "y": 234, "label": "open", "size": 19}, {"id": "pm", "type": "text", "x": 20, "y": 304, "label": "close", "size": 19}, {"id": "bp00", "type": "box", "x": 100, "y": 212, "w": 364.8, "h": 44, "label": "Hill", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bp01", "type": "box", "x": 464.8, "y": 212, "w": 36.5, "h": 44, "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bp02", "type": "box", "x": 501.3, "y": 212, "w": 73, "h": 44, "label": "Sky", "size": 18}, {"id": "bp10", "type": "box", "x": 100, "y": 282, "w": 401.3, "h": 44, "label": "Hill", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bp11", "type": "box", "x": 501.3, "y": 282, "w": 35.8, "h": 44, "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bp12", "type": "box", "x": 537, "y": 282, "w": 73, "h": 44, "label": "Sky", "size": 18}, {"id": "sum", "type": "text", "x": 100, "y": 356, "label": "$650 → $699", "size": 20}, {"id": "ans", "type": "text", "x": 100, "y": 402, "label": "+7.5%", "tone": "red", "size": 30}], "note": "Add up the prices alone and 650 becomes 699: ==+7.5%==. Hill, with its expensive share, fills most of the bar, so when Hill rises the index rises.", "guess": {"ask": "Multiply by the number of shares. Now?", "choices": ["more than +7.5%", "less than +7.5%"], "answer": ["less than +7.5%"]}}, {"title": "By market value", "remove": ["bp00", "bp01", "bp02", "bp10", "bp11", "bp12"], "add": [{"id": "head", "type": "text", "x": 20, "y": 176, "label": "Add price × shares", "size": 21}, {"id": "bv00", "type": "box", "x": 100, "y": 212, "w": 124.4, "h": 44, "label": "Hill", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bv01", "type": "box", "x": 224.4, "y": 212, "w": 248.8, "h": 44, "label": "Sea", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bv02", "type": "box", "x": 473.2, "y": 212, "w": 124.4, "h": 44, "label": "Sky", "size": 18}, {"id": "bv10", "type": "box", "x": 100, "y": 282, "w": 136.8, "h": 44, "label": "Hill", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bv11", "type": "box", "x": 236.8, "y": 282, "w": 243.8, "h": 44, "label": "Sea", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bv12", "type": "box", "x": 480.6, "y": 282, "w": 124.4, "h": 44, "label": "Sky", "size": 18}, {"id": "sum", "type": "text", "x": 100, "y": 356, "label": "$20,000 → $20,300", "size": 20}, {"id": "ans", "type": "text", "x": 100, "y": 402, "label": "+1.5%", "tone": "red", "size": 30}], "note": "Multiply by the number of shares and 20,000 becomes 20,300: ==+1.5%==. Now Sea is half of it. The biggest company pulls the index."}, {"title": "With the dividend", "add": [{"id": "head", "type": "text", "x": 20, "y": 176, "label": "Add the dividend Sea paid", "size": 21}, {"id": "bvdiv", "type": "box", "x": 605, "y": 282, "w": 5, "h": 44, "tone": "red", "fill": "solid"}, {"id": "sum", "type": "text", "x": 100, "y": 356, "label": "$20,000 → $20,500", "size": 20}, {"id": "ans", "type": "text", "x": 100, "y": 402, "label": "+2.5%", "tone": "red", "size": 30}, {"id": "dv", "type": "text", "x": 400, "y": 356, "label": "dividend $200", "tone": "red", "size": 20}], "note": "Add the dividend, $1 × 200 shares = **$200**, and it is 20,500: ==+2.5%==. This is closer to what shareholders really earned.", "guess": {"ask": "Leave the dividend out. The dollar fell 3% against the won. In won?", "choices": ["up", "unchanged", "down"], "answer": ["down"]}}, {"title": "In won", "remove": ["bv00", "bv01", "bv02", "bv10", "bv11", "bv12", "bvdiv", "sum", "dv"], "add": [{"id": "head", "type": "text", "x": 20, "y": 176, "label": "The same value, in won", "size": 21}, {"id": "w0", "type": "box", "x": 100, "y": 212, "w": 510, "h": 44, "label": "28,000,000 won", "size": 20}, {"id": "w1", "type": "box", "x": 100, "y": 282, "w": 502.1, "h": 44, "label": "27,567,400 won", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 100, "y": 356, "label": "$1: 1,400 won → 1,358 won (−3%)", "size": 20}, {"id": "ans", "type": "text", "x": 100, "y": 402, "label": "−1.5%", "tone": "red", "size": 30}], "note": "Seen from Korea, one more thing moves. The dollar got 3% cheaper, so 1.015 × 0.97 = 0.985, and in won the day is ==−1.5%==. The index rose and the money shrank."}, {"title": "One day, four answers", "remove": ["head", "am", "pm", "w0", "w1", "fx", "ans"], "add": [{"id": "zero", "type": "line", "x": 300, "y": 168, "x2": 300, "y2": 420}, {"id": "r0", "type": "text", "x": 20, "y": 198, "label": "by price", "size": 20}, {"id": "a0", "type": "box", "x": 300, "y": 178, "w": 226.2, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 538.2, "y": 198, "label": "+7.5%", "size": 22}, {"id": "r1", "type": "text", "x": 20, "y": 260, "label": "by market value", "size": 20}, {"id": "a1", "type": "box", "x": 300, "y": 240, "w": 45, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 357, "y": 260, "label": "+1.5%", "size": 22}, {"id": "r2", "type": "text", "x": 20, "y": 322, "label": "with the dividend", "size": 20}, {"id": "a2", "type": "box", "x": 300, "y": 302, "w": 75, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 387, "y": 322, "label": "+2.5%", "size": 22}, {"id": "r3", "type": "text", "x": 20, "y": 384, "label": "in won", "size": 20}, {"id": "a3", "type": "box", "x": 253.7, "y": 364, "w": 46.3, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 312, "y": 384, "label": "−1.5%", "tone": "red", "size": 22}], "note": "Same companies, same day, and the answers are **+7.5%, +1.5%, +2.5%, −1.5%**. None is wrong. They only ==chose to count different things==."}]}
```
:::

Each piece of a bar is one company's say. Counted by price, Hill is the longest; counted by market value, Sea is. One day, and four answers came out.

## Why it works

Real indexes part ways at the same four forks. Here they are one at a time, with real numbers.

### 1. In some indexes, an expensive share means a big say

America's Dow Jones and Japan's Nikkei 225 count by price. On 30 September 2026 the biggest weight in the Dow was Goldman Sachs (**10.5%**), and Apple had 3.9%. In the S&P 500, which counts by market value, Apple had 7.4% and Goldman Sachs was not in the top ten. The companies hadn't changed size; the counting is different. (These weights come from funds that track the two indexes.)

The Nikkei multiplies each price by an adjustment factor set for that company, then adds them up. It still doesn't look at how big the company is. Advantest, which makes chip-testing machines, grew to **12.2%** of the Nikkei on 31 July 2026, so its factor was cut from 7.2 to 6.4 from October. In TOPIX, which counts by market value, the same company was 1.7% at the end of November.

### 2. A few giants pull the whole index

Count by market value, and the biggest companies become the index. In November 2026, on average, Samsung Electronics (with its preferred shares) made up 29.9% of the value of the whole KOSPI market, and SK hynix 20.2%. Together that is **half**. So "the KOSPI rose" doesn't have to mean "most companies rose".

That's why many indexes set a cap: 8% for one company in the Hang Seng, 10% in TOPIX and the EURO STOXX 50, 15% in the DAX and the Shanghai Composite.

### 3. Some indexes count dividends

The DAX you hear in the news **includes dividends**. Most other countries' headline indexes count prices only. In 2023 the DAX rose 20.3% with dividends and 16.5% without. Same companies, same year, 3.8 percentage points apart. Put the DAX beside an index without dividends, and it seems to pull ahead by the dividend every year.

### 4. The value of money moves too

Currencies come in through two doors.

- **Inside the index**: companies in Britain's FTSE 100 make only about three tenths of their sales in the UK (data from September 2026). When the pound gets cheaper, money earned abroad becomes more pounds. In the three months after the 2016 vote to leave the European Union, the pound fell 12.8% against the dollar and the FTSE 100 rose 10.4%.
- **Outside the index**: in November 2026 the Nikkei was −5.1% in yen, −6.4% in dollars and −4.0% in euros. Same index, same month. Someone who invests in a foreign index gets **two movements multiplied together: the index and the exchange rate**.

### Country by country

Just look for where each index stands at the four forks. There's no need to memorise it.

**United States** (30 September 2026)

| Index | What it holds | How it counts | What follows from that |
|---|---|---|---|
| S&P 500 | about 500 large US companies | market value (free float) | NVIDIA, Apple and Microsoft alone are 21.5% |
| Dow Jones Industrial Average | 30 well-known US companies | price | the most expensive share pulls it, not the biggest company |
| Nasdaq Composite | every stock whose only US listing is on Nasdaq, 3,396 in all | market value | technology is 65.8%, financials 2.7% |
| Nasdaq-100 | about 100 of its largest non-financial companies | market value (adjusted) | technology is 68.0%, financials 0% |

**Korea**

| Index | What it holds | How it counts | What follows from that |
|---|---|---|---|
| KOSPI | all common stocks on the KOSPI market | market value | a day for two chip makers easily becomes the index's day |
| KOSPI 200 | 200 leading stocks of that market | market value (free float) | futures and options are based on it |
| KOSDAQ | the companies on the KOSDAQ market | market value | many young, smaller firms in IT, biotech and culture |

**Japan, China, Hong Kong, India** (30 November 2026)

| Index | What it holds | How it counts | What follows from that |
|---|---|---|---|
| Nikkei 225 | 225 stocks from Tokyo's Prime market | price × adjustment factor | of November's 5.1% fall, 4.7 points came from technology |
| TOPIX | 1,670 Japanese stocks | market value (free float) | spread out: even the largest, Mitsubishi UFJ, is 3.6% |
| Shanghai Composite | 2,239 stocks listed in Shanghai | market value (all issued shares) | state-held shares count too, so big banks and oil weigh a lot |
| CSI 300 | 300 large stocks from Shanghai and Shenzhen | market value (free float) | covers Shanghai and Shenzhen together; the largest is Kweichow Moutai (3.9%) |
| Hang Seng | 95 stocks listed in Hong Kong | market value (free float) | a Hong Kong index, yet at least 64.7% is mainland Chinese companies (adding only the 50 largest weights) |
| Nifty 50 | 50 large Indian companies | market value (free float) | financials are 39.4% (31 December), so news about banks matters |

**Europe** (DAX and EURO STOXX pages as read in December 2026, FTSE as of 30 November)

| Index | What it holds | How it counts | What follows from that |
|---|---|---|---|
| EURO STOXX 50 | 50 sector leaders from countries that use the euro | market value (free float) | no British or Swiss companies, since they don't use the euro |
| DAX | 40 large German companies | market value (free float) | the number in the news includes dividends |
| FTSE 100 | 100 large companies listed in London | market value (free float) | heavy in banks, medicine and oil; technology is only 2.8% |

**World** (30 November 2026)

| Index | What it holds | How it counts | What follows from that |
|---|---|---|---|
| MSCI World | 1,249 stocks from 23 developed markets | market value (free float) | it says World, but **Korea is not in it** |
| MSCI ACWI | 23 developed and 24 emerging markets, about 2,400 stocks | market value (free float) | Korea is here, among the emerging markets; the US is 64.7% |

::: fold
**Which day does each index count from, and at what number?**

| Index | Base date | Number that day |
|---|---|---|
| Dow Jones | 1896-05-26 (first published, 12 companies) | 40.94 |
| S&P 500 | average of 1941–1943 | 10 |
| Hang Seng | 1964-07-31 | 100 |
| TOPIX | 1968-01-04 | 100 |
| Nasdaq Composite | 1971-02-05 | 100 |
| KOSPI | 1980-01-04 | 100 |
| FTSE 100 | 1983-12-30 | 1,000 |
| Nasdaq-100 | 1985-01-31 | 125 |
| DAX | 1987-12-30 | 1,000 |
| KOSPI 200 | 1990-01-03 | 100 |
| Shanghai Composite | 1990-12-19 | 100 |
| EURO STOXX 50 | 1991-12-31 | 1,000 |
| Nifty 50 | 1995-11-03 | 1,000 |
| KOSDAQ | 1996-07-01 | 1,000 |
| CSI 300 | 2004-12-31 | 1,000 |

The Nikkei 225 was first published on 7 September 1950, MSCI World on 31 March 1986 and MSCI ACWI on 1 January 2001.
:::

## What this assumes

::: assume
In the made-up day no company joins or leaves, no share is split, and there is no tax. When such things happen, a real index changes the number it divides by so that the level doesn't jump. We also let the price fall by exactly the dividend. On a real dividend day, other news is mixed in.
:::

- **Real numbers point the same way.** In November 2026 the Nikkei was −5.1% and TOPIX −2.1%. Same country, same month. The TOPIX figure includes dividends, though, so the two aren't on quite equal terms.
- **So does China.** In 2023 the CSI 300 was −11.4% and the Shanghai Composite −3.7%. They cover different markets, and only one counts the shares the state holds. These numbers alone can't tell us how much each reason mattered.
- **There are other explanations.** Much more than the exchange rate was in the news in Britain in those three months of 2016. That a cheaper pound lifted the index is plausible, but one case doesn't prove a rule.

## Where it breaks

- **Don't be startled by points.** A fall of 300 points is 10% if the index is at 3,000 and 0.5% if it is at 60,000. Always turn it into percent.
- **Don't take the number in the name literally.** The Nasdaq-100 has 101 stocks, since a company can list two kinds of shares. The DAX grew from 30 companies to 40 in September 2021, so the old DAX and today's hold different things.
- **An index is not the country's economy.** It holds only large listed companies, and they earn money abroad too. The FTSE 100 is the clear case.
- **The same country can wear two labels.** MSCI puts Korea among emerging markets, while FTSE Russell's table of October 2026 lists it as developed. For a product with "developed" or "emerging" in its name, check whose index it follows to know whether Korea is inside.
- **The weights here are a photograph of one day.** They change whenever prices do. The index companies' monthly factsheets show the current ones.

## Compared with

:::: compare
::: col
**Counting by price** (Dow Jones, Nikkei 225)

- The company with the most expensive share pulls it
- When a share is split and its price drops, that company's weight in the Dow shrinks
- The size of the company is ignored
- A rare method among the indexes in the news
:::
::: col
**Counting by market value** (S&P 500, KOSPI, TOPIX)

- The biggest company pulls it
- A split leaves the company's size, and so its weight, unchanged
- When a few companies grow huge, the index starts to look like them
- That's why some set a cap
:::
::::

Both squeeze a market into one number. They squeeze it differently, so they lose different things.

## Check yourself

::: check
A foreign index rose 5% in a year, while that country's money fell 8% against the won. How did a Korean investor do without a currency hedge?

1.05 × 0.92 = 0.966, so **−3.4%**. The index rose, but the second movement was larger. The index and the exchange rate multiply; they don't add.
:::

::: check
Apple rises 5% in a day. Which moves more, the Dow or the S&P 500? Use the weights of 30 September 2026 and leave the other companies unchanged.

The S&P 500. Apple's weight there is 7.4%, so the index moves about 0.37%; in the Dow it is 3.9%, so about 0.19%. If Goldman Sachs had risen 5%, the order would flip.
:::

::: check
A friend says, "Over the last ten years the DAX did much better than our index." What do you ask first?

Whether both numbers count dividends, since the DAX does. Then, in which country's money they were measured. Only with those two matched can you compare.
:::

::: check
Without looking: make up prices and share counts for three companies so that, on the same day, counting by price and counting by market value give **opposite directions**.

Let a company with an expensive share but a small total value rise, and one with a cheap share but a large total value fall. Having built it, you can explain in your own words why the Dow and the S&P 500 sometimes part ways.
:::
