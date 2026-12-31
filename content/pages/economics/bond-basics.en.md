---
{
  "title": "What a bond is: money you have lent",
  "summary": "A bond is a loan you can sell. What you receive is fixed in advance, and if the company fails you are paid before the shareholders."
}
---
## Why bother?

Say you see "3-year bond, 4% a year" on a bank poster or in a broker's app. It looks a lot like a deposit. Yet some bonds never pay all the principal back, and even a government bond can lose money if you sell it early.

Three questions take you a long way. **What** was promised? **Who** promised it? If the promise breaks, **where in line** do you stand? Without these three, you cannot tell how far the sentence "bonds are safe" really goes.

## Names first

- **Bond**: a paper in which a borrower promises to pay interest and principal on set dates. You can sell it to someone else.
- **Issue**: to offer new bonds in order to borrow. The borrower is called the **issuer**.
- **Bondholder**: whoever holds the bond, which means whoever lent the money.
- **Shareholder**: whoever holds shares. They own part of the company, so there is no date on which they get their money back. More on that in [what a stock is](/wiki/stocks/what-is-stock).
- **Maturity**: the day the principal is paid back.
- **Default**: failing to pay the promised interest or principal on time.
- **Seniority**: the order in which people are paid when a company fails.

A bond is a bit like **an IOU you can sell**. An IOU from a friend is normally settled by that friend and you alone. A bond can be passed on to someone else before maturity.

## Where we start

Here is a made-up company, Dawn Bakery. All its numbers are made up too.

- ₩10 million borrowed with a bond: it pays 5% (₩500,000) every year and the principal after 3 years.
- ₩10 million put in by a shareholder: no amount is promised.
- The company has ₩20 million in all.

Both people put in the same amount. The only difference is the **promise**.

## Step by step

There are two rules. **Each year the interest is paid first, and every profit or loss that remains belongs to the shareholder. If the company fails, the next in line is paid only after the one before has been paid in full.**

::: sketch
```json
{"caption": "Three years at a made-up company, Dawn Bakery: what the lender and the shareholder receive each year", "kind": "frames", "width": 640, "height": 470, "frames": [{"title": "start", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Start: each puts in 1,000", "tone": "red", "size": 22}, {"id": "unit", "type": "text", "x": 484, "y": 28, "label": "unit: ₩10,000", "tone": "mute", "size": 18}, {"id": "lh", "type": "text", "x": 20, "y": 72, "label": "lender", "tone": "blue", "size": 20}, {"id": "ch", "type": "text", "x": 236, "y": 72, "label": "Dawn Bakery", "size": 20}, {"id": "rh", "type": "text", "x": 460, "y": 72, "label": "shareholder", "size": 20}, {"id": "debt", "type": "box", "x": 236, "y": 270, "w": 168, "h": 82, "label": "debt 1,000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "eq", "type": "box", "x": 236, "y": 188, "w": 168, "h": 82, "label": "owners 1,000", "size": 18}, {"id": "as", "type": "text", "x": 236, "y": 170, "label": "company 2,000", "tone": "mute", "size": 18}, {"id": "lp", "type": "box", "x": 20, "y": 202, "w": 130, "h": 48, "label": "1,000", "tone": "blue", "size": 22}, {"id": "la", "type": "arrow", "x": 154, "y": 226, "x2": 230, "y2": 226, "tone": "blue"}, {"id": "rp", "type": "box", "x": 490, "y": 202, "w": 130, "h": 48, "label": "1,000", "size": 22}, {"id": "ra", "type": "arrow", "x": 486, "y": 226, "x2": 410, "y2": 226}, {"id": "sep", "type": "line", "x": 20, "y": 374, "x2": 620, "y2": 374, "tone": "mute"}, {"id": "tl", "type": "text", "x": 236, "y": 420, "label": "received so far", "tone": "mute", "size": 18}, {"id": "lt", "type": "box", "x": 20, "y": 396, "w": 160, "h": 48, "label": "0", "tone": "mute", "size": 22}, {"id": "rt", "type": "box", "x": 460, "y": 396, "w": 160, "h": 48, "label": "0", "tone": "mute", "size": 22}], "note": "**Dawn Bakery** is made up. One person bought its bond and **lent** 1,000 (that is ₩10 million). Another bought its shares and **put in** 1,000. The bond promises 5% a year, which is 50, and the principal back after 3 years.", "guess": {"ask": "It earns 300. How much does the lender get?", "choices": ["50", "150", "300"], "answer": ["50"]}}, {"title": "a good year", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Year 1: it earns 300", "tone": "red", "size": 22}, {"id": "eq", "type": "box", "x": 236, "y": 175.7, "w": 168, "h": 94.3, "label": "owners 1,150", "tone": "red", "size": 18}, {"id": "as", "type": "text", "x": 236, "y": 157.7, "label": "company 2,150", "tone": "mute", "size": 18}, {"id": "lp", "type": "box", "x": 20, "y": 202, "w": 130, "h": 48, "label": "50", "tone": "red", "size": 22}, {"id": "la", "type": "arrow", "x": 230, "y": 226, "x2": 154, "y2": 226, "tone": "red"}, {"id": "ll", "type": "text", "x": 20, "y": 184, "label": "interest", "tone": "mute", "size": 18}, {"id": "rp", "type": "box", "x": 490, "y": 202, "w": 130, "h": 48, "label": "100", "tone": "red", "size": 22}, {"id": "rl", "type": "text", "x": 490, "y": 184, "label": "dividend", "tone": "mute", "size": 18}, {"id": "ra", "type": "arrow", "x": 410, "y": 226, "x2": 486, "y2": 226, "tone": "red"}, {"id": "lt", "type": "box", "x": 20, "y": 396, "w": 160, "h": 48, "label": "50", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "rt", "type": "box", "x": 460, "y": 396, "w": 160, "h": 48, "label": "100", "tone": "blue", "size": 22}], "note": "It earned 300 before interest. The promised interest of **50** goes out first, and the shareholder gets a dividend of 100. The other 150 stays in the company, so the ==owners' part== is now 1,150.", "guess": {"ask": "Now it earns 800. And the lender?", "choices": ["still 50", "133", "400"], "answer": ["still 50"]}}, {"title": "a great year", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Year 2: it earns 800", "tone": "red", "size": 22}, {"id": "eq", "type": "box", "x": 236, "y": 138.8, "w": 168, "h": 131.2, "label": "owners 1,600", "tone": "red", "size": 18}, {"id": "as", "type": "text", "x": 236, "y": 120.8, "label": "company 2,600", "tone": "mute", "size": 18}, {"id": "rp", "type": "box", "x": 490, "y": 202, "w": 130, "h": 48, "label": "300", "tone": "red", "size": 22}, {"id": "lt", "type": "box", "x": 20, "y": 396, "w": 160, "h": 48, "label": "100", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "rt", "type": "box", "x": 460, "y": 396, "w": 160, "h": 48, "label": "400", "tone": "blue", "size": 22}], "note": "A great year. The lender still gets **the same 50**, because interest stops at what was promised. All the rest belongs to the ==owners== (300 in dividends, 450 kept in the company).", "guess": {"ask": "It loses 400. Is the interest of 50 still due?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "a bad year", "remove": ["ra"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Year 3: it loses 400", "tone": "red", "size": 22}, {"id": "eq", "type": "box", "x": 236, "y": 175.7, "w": 168, "h": 94.3, "label": "owners 1,150", "tone": "red", "size": 18}, {"id": "as", "type": "text", "x": 236, "y": 157.7, "label": "company 2,150", "tone": "mute", "size": 18}, {"id": "rp", "type": "box", "x": 490, "y": 202, "w": 130, "h": 48, "label": "0", "tone": "mute", "size": 22}, {"id": "lt", "type": "box", "x": 20, "y": 396, "w": 160, "h": 48, "label": "150", "tone": "blue", "fill": "hachure", "size": 22}], "note": "It lost 400. The interest of **50 still has to be paid**, because it is a debt. There is no dividend. The loss of 400 and the interest of 50 both come out of the ==owners' part==, which drops from 1,600 to 1,150."}, {"title": "maturity", "remove": ["debt", "rp", "rl"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Maturity: principal back", "tone": "red", "size": 22}, {"id": "eq", "type": "box", "x": 236, "y": 257.7, "w": 168, "h": 94.3, "label": "owners 1,150", "tone": "red", "size": 18}, {"id": "as", "type": "text", "x": 236, "y": 239.7, "label": "company 1,150", "tone": "mute", "size": 18}, {"id": "lp", "type": "box", "x": 20, "y": 202, "w": 130, "h": 48, "label": "1,000", "tone": "red", "size": 22}, {"id": "ll", "type": "text", "x": 20, "y": 184, "label": "principal", "tone": "mute", "size": 18}, {"id": "lt", "type": "box", "x": 20, "y": 396, "w": 160, "h": 48, "label": "1,150", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "rt", "type": "box", "x": 460, "y": 396, "w": 160, "h": 48, "label": "400 + shares", "tone": "blue", "size": 18}], "note": "Three years are up. The company pays back the **1,000**, and the debt is gone. The lender has received ==1,150== in all. The shareholder has had 400 in dividends and still owns a part worth 1,150."}, {"title": "the company fails", "remove": ["lh", "ch", "rh", "eq", "lp", "la", "ll", "tl", "lt", "rt"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Another year 3: it fails", "tone": "red", "size": 22}, {"id": "soldl", "type": "text", "x": 20, "y": 86, "label": "everything sold for", "size": 20}, {"id": "sold", "type": "box", "x": 250, "y": 66, "w": 270, "h": 40, "label": "900", "fill": "hachure", "size": 20}, {"id": "oh", "type": "text", "x": 250, "y": 142, "label": "owed", "tone": "mute", "size": 18}, {"id": "gh", "type": "text", "x": 562, "y": 142, "label": "gets", "tone": "mute", "size": 18}, {"id": "sep", "type": "line", "x": 20, "y": 162, "x2": 620, "y2": 162, "tone": "mute"}, {"id": "an", "type": "text", "x": 20, "y": 200, "label": "① paid first", "size": 20}, {"id": "as", "type": "text", "x": 20, "y": 230, "label": "costs, wages, tax", "tone": "mute", "size": 18}, {"id": "ao", "type": "box", "x": 250, "y": 190, "w": 90, "h": 48, "label": "300", "tone": "mute", "size": 20}, {"id": "bn", "type": "text", "x": 20, "y": 292, "label": "② the lender", "tone": "blue", "size": 20}, {"id": "bs", "type": "text", "x": 20, "y": 322, "label": "principal + interest", "tone": "mute", "size": 18}, {"id": "bo", "type": "box", "x": 250, "y": 282, "w": 315, "h": 48, "label": "1,050", "tone": "mute", "size": 20}, {"id": "cn", "type": "text", "x": 20, "y": 384, "label": "③ the shareholder", "size": 20}, {"id": "cs", "type": "text", "x": 20, "y": 414, "label": "last in line", "tone": "mute", "size": 18}, {"id": "co", "type": "text", "x": 250, "y": 398, "label": "whatever is left", "tone": "mute", "size": 20}], "note": "Now go back to the end of year 2. This time the company fails in year 3. Shops and machines together sell for only **900**. It owes 300 in costs, wages and tax, and 1,050 on the bond (1,000 + 50 interest).", "guess": {"ask": "300 is paid first and 600 is left. Whose turn is it?", "choices": ["the lender's", "the shareholder's", "half each"], "answer": ["the lender's"]}}, {"title": "who is paid when", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Paid in order, one by one", "tone": "red", "size": 22}, {"id": "ao", "type": "box", "x": 250, "y": 190, "w": 90, "h": 48, "tone": "mute", "size": 20}, {"id": "ag", "type": "box", "x": 250, "y": 190, "w": 90, "h": 48, "tone": "blue", "fill": "hachure"}, {"id": "av", "type": "text", "x": 580, "y": 214, "label": "300", "size": 22}, {"id": "bo", "type": "box", "x": 250, "y": 282, "w": 315, "h": 48, "tone": "mute", "size": 20}, {"id": "bg", "type": "box", "x": 250, "y": 282, "w": 180, "h": 48, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 580, "y": 306, "label": "600", "tone": "red", "size": 22}, {"id": "cv", "type": "text", "x": 580, "y": 398, "label": "0", "tone": "red", "size": 22}], "note": "Each person is paid in full before the next one's turn. After the first 300, **600** is left for the bond. That is 57% of what was owed. By the shareholder's turn ==nothing is left==."}, {"title": "the sum", "remove": ["soldl", "sold", "oh", "gh", "sep", "an", "as", "ao", "ag", "av", "bn", "bs", "bo", "bg", "bv", "cn", "cs", "co", "cv"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "Three years, added up", "tone": "red", "size": 22}, {"id": "hok", "type": "text", "x": 20, "y": 76, "label": "If it lasts to maturity", "size": 20}, {"id": "nok0", "type": "text", "x": 20, "y": 132, "label": "lender", "tone": "mute", "size": 18}, {"id": "bok0", "type": "box", "x": 372, "y": 112, "w": 45, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "vok0", "type": "text", "x": 427, "y": 132, "label": "+150", "tone": "blue", "size": 22}, {"id": "nok1", "type": "text", "x": 20, "y": 192, "label": "shareholder", "tone": "mute", "size": 18}, {"id": "bok1", "type": "box", "x": 372, "y": 172, "w": 165, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "vok1", "type": "text", "x": 547, "y": 192, "label": "+550", "tone": "blue", "size": 22}, {"id": "hfail", "type": "text", "x": 20, "y": 256, "label": "If it fails in year 3", "size": 20}, {"id": "nfail0", "type": "text", "x": 20, "y": 312, "label": "lender", "tone": "mute", "size": 18}, {"id": "bfail0", "type": "box", "x": 282, "y": 292, "w": 90, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "vfail0", "type": "text", "x": 384, "y": 312, "label": "−300", "tone": "red", "size": 22}, {"id": "nfail1", "type": "text", "x": 20, "y": 372, "label": "shareholder", "tone": "mute", "size": 18}, {"id": "bfail1", "type": "box", "x": 192, "y": 352, "w": 180, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "vfail1", "type": "text", "x": 384, "y": 372, "label": "−600", "tone": "red", "size": 22}, {"id": "z", "type": "line", "x": 372, "y": 100, "x2": 372, "y2": 412, "tone": "mute"}, {"id": "zl", "type": "text", "x": 312, "y": 436, "label": "money back", "tone": "mute", "size": 18}], "note": "If things go well, the shareholder makes more (+550) and the lender only what was promised (+150). If the company fails, **both lose**, but the lender loses less (−300 against −600)."}]}
```
:::

The column in the middle is what the company has. The blue part is the debt, and the white part belongs to the owners. The blue part stays the same every year. Only the white part grows and shrinks.

### Who made the promise

The paper looks the same, but its name depends on who borrowed. That is also who has to pay.

| Name in Korea | Who borrowed |
|---|---|
| Government bond (국채) | the state |
| Local government bond (지방채) | a province or city |
| Special bond (특수채) | a body set up directly by a law; bonds of many public corporations (공사채) belong here |
| Corporate bond (회사채) | a company |
| Bank bond (은행채) | a bank; the market gives these a name of their own |

A bond from a public corporation is not automatically paid by the state. Before the Korean state can guarantee a debt, the National Assembly has to agree (National Finance Act, Article 92).

### How it pays

The payments can take several shapes. The examples lend ₩1,000,000 at 4% a year for 3 years. The discount bond and the inflation-linked bond have their own terms, written in the table.

| Name | How you are paid | Example |
|---|---|---|
| Coupon bond (이표채) | interest in parts, on set dates | ₩40,000, ₩40,000, then ₩1,040,000 |
| Compound bond (복리채) | interest earns interest, all paid once at maturity | ₩1,124,864 at maturity |
| Discount bond (할인채) | you pay less now and receive the printed amount at maturity | 1 year: pay ₩961,538, receive ₩1,000,000 |
| Inflation-linked bond (물가연동국채) | the principal grows with prices | prices up 3% a year: principal of ₩1,092,727 after 3 years |

An inflation-linked bond also pays its interest on the larger principal. At a rate of 1%, the first year's interest is ₩10,300 and the third year's is ₩10,927.

### Where a private person in Korea buys one

| Way | How it works | Good to know |
|---|---|---|
| On the exchange (장내) | you place an order on the Korea Exchange, as with shares; a brokerage account is enough | listed bonds only, traded in units of ₩1,000 |
| Over the counter (장외) | you deal through a securities firm, with a chosen counterparty | price and amount are agreed between the two sides, so the same bond can cost different amounts in different places |
| Savings bonds for individuals (개인투자용 국채) | you apply through a special account or a retirement pension account (10 and 20-year bonds only), in a period that usually comes once a month | from ₩100,000; up to ₩200 million a year per person in the special account |

The savings bond is a government bond that only individuals can buy, first issued in June 2024. The 5, 10 and 20-year ones pay principal and interest together at maturity. The November 2026 issue also had 3-year ones, and some of those paid interest along the way. You cannot sell this bond to anyone else. One year after buying, you may ask the state to take it back, but then you lose the extra interest, the compounding and the tax benefit. There is also a limit on how much the state takes back. These terms are as of December 31, 2026, and they can change. The government plans to lower the minimum to ₩10,000 from the second quarter of 2027.

## Why it works

1. A bond is a debt. A debt has to be paid whether or not the company made money. That is why interest goes out even in a losing year.
2. In return, there is a ceiling. However well the company does, the promised ₩500,000 is all the lender gets.
3. The shareholder is the other way round. They keep whatever is left over, and they also take the first hit when money is missing. In the year Dawn Bakery lost ₩4 million, it was the owners' part that shrank.
4. The order is the same when a company closes. Under Korea's Commercial Act, shareholders receive something only after all debts are paid.
5. So the owners' part works like a **thick blanket** over the lender. The thicker it is, the less of the cold gets through.

::: why
In Korea, a bankrupt company's money goes out roughly in this order. A debt with collateral is paid from that collateral, separately. Next come things like the costs of the procedure, unpaid wages and taxes. Then come ordinary corporate bonds, and after them **subordinated bonds**, whose holders agreed in advance to stand further back. Shareholders are last.
:::

## What this assumes

::: assume
Dawn Bakery's numbers are made up. Taxes are left out, and interest is paid once a year. The owners' part of ₩11.5 million is what the books say; the market price of the shares can be different. That everything sells for ₩9 million in the failure is also just an example.
:::

**Does real data agree?**

- **Bondholders do not get everything back either.** A paper by two economists at the US Federal Reserve (published in 2005) looked at more than 1,300 bonds that defaulted between 1983 and 2002. Just after default, their price averaged about 40% of the principal. The bonds also differed a great deal from one another.
- **Bonds do swing less.** In the US over the 98 years from 1928 to 2025, stocks lost money in 26 years and 10-year government bonds in 20. The worst year was −43.84% for stocks (1931) and −17.83% for 10-year government bonds (2022).

**There are other ways to look at it.** Nothing guarantees that the US record repeats itself in another country. And bonds are not always less risky than shares. A bond from a company deep in debt can be riskier than a share in a solid one.

## Where it breaks

A "safe bond" is one that will **very likely keep its promise at maturity**. The price can still move in the meantime. Four risks remain.

- **Interest rate risk**: when market rates rise, the price of the bond you hold falls. Sell before maturity and you may lose money. The arithmetic is in [bond prices and interest rates](/wiki/economics/bond-price-yield).
- **Credit risk**: the borrower may be unable to pay. [Credit ratings and spreads](/wiki/economics/credit-spread) is about this risk.
- **Inflation risk**: the amounts are fixed. Lend ₩1,000,000 and you may get ₩50,000 a year and the principal after 3 years, ₩1,150,000 in all. If prices rise 6% a year, that is worth only about ₩973,000 in today's money.
- **Liquidity risk**: when you want to sell, there may be no buyer. If you are in a hurry, you have to accept a low price.

Three more things to know.

- **There is no deposit insurance.** In Korea, deposits are protected up to ₩100 million per person at each institution (since September 1, 2025). A bond is not, even when a bank issued it.
- **A bond fund is not the same as one bond.** A fund holds many bonds, and even a fund with nothing but government bonds can lose money when rates rise.
- **Tax**: in Korea, 15.4% is normally withheld from bond interest (14% income tax and 1.4% local income tax). For more, see [stocks and tax](/wiki/stocks/stock-tax) and the National Tax Service.

## Compared with

| | Deposit | Bond | Share |
|---|---|---|---|
| What you are | a customer of the bank | a lender | an owner |
| What you receive | fixed | fixed | not fixed |
| When you get it back | at maturity | at maturity | no set date |
| If you leave early | less interest than promised | that day's market price | that day's market price |
| If the other side fails | protected up to ₩100 million | you wait your turn for a part | last in line |
| If the other side does very well | no change | no change | your part grows |

:::: compare
::: col
**The "added rate" on savings bonds (가산금리)**

Extra interest the state gives to people who hold the bond to maturity.
:::
::: col
**The "added rate" on corporate bonds (가산금리)**

Extra interest a company must pay over a government bond because it might fail to pay. Korean uses the same word for both, but the reasons differ.
:::
::::

## Check yourself

::: check
Dawn Bakery earned ₩8 million one year. Why did the lender get only ₩500,000?

A bond is a debt whose payments were fixed in advance. Once the promised ₩500,000 is paid, the company has done its part. The rest of the profit belongs to the shareholder.
:::

::: check
The company fails and everything sells for ₩7 million. Costs, wages and taxes take ₩3 million, and the lender is owed ₩10.5 million. What do the lender and the shareholder get?

After the first ₩3 million, ₩4 million is left. The lender gets all ₩4 million. The lender is still owed money, so the shareholder gets nothing.
:::

::: check
"Government bonds are safe, so you never lose money whenever you sell." What is wrong here?

Safe means the promised money will very likely be paid at maturity. If you sell earlier, you sell at that day's price. If rates have risen since you bought, that price can be lower than what you paid.
:::

::: check
Without looking: what three questions do you ask about a bond you have never seen before?

What was promised (interest, principal, maturity), who promised it (the state, a public corporation, a bank, a company), and where you stand in line if it breaks (secured, ordinary or subordinated).
:::
