---
{
  "title": "Bond prices and interest rates",
  "summary": "A bond's price is its fixed coupons and principal discounted at the market rate, so when rates rise, its price falls."
}
---
## Why bother?

"When rates rise, bond prices fall." It's in the news all the time, and at first it sounds backwards. Why would a world that pays more interest be bad for bonds?

Without this relationship you can't explain why "safe" government bonds lost money when rates rose fast in 2022, why a bank can fail because of government bonds, or why stock values wobble with rates. Luckily a bond price is just the discounting from the compound interest and present value page, repeated a few times. Follow that arithmetic and both the direction and the size become clear.

## Names first

- **Bond**: a certificate in which a borrower (a government or company) promises to pay interest on set dates and repay the principal at maturity. It can be bought and sold.
- **Face value**: the principal repaid at maturity. Here it's ₩10,000.
- **Coupon rate**: the yearly interest as a share of face value. It's fixed at issue and never changes. At 5%, that's ₩500 a year.
- **Maturity**: the time left until the principal is repaid.
- **Market rate and yield to maturity (YTM)**: the yearly return you'd earn buying the bond now and holding it to maturity. You solve for it backwards from the price, and you use it as the discount rate when computing the price.
- **Duration**: the payment dates averaged with each payment's present value as its weight (in years). **Modified duration** tells you roughly how many percent the price moves when the rate moves 1 percentage point.
- **Percentage point**: going from 5% to 6% is a rise of 1 percentage point. Don't confuse it with "20% higher than 5".

Think of a bond as **a bundle of gift vouchers with the amounts printed on them**. The printed amounts (coupons and principal) never change. But when better vouchers appear (new bonds paying more interest), the old ones only sell at a discount.

## Where we start

- 3 years to maturity, face value ₩10,000, coupon rate 5% (₩500 at each year end)
- Cash to receive: ₩500 after 1 year, ₩500 after 2 years, ₩10,500 after 3 years
- Today's market rate: **5%**
- Interest is paid once a year, and we assume no risk of default. Real bonds often pay interest more than once a year.

## Step by step

One rule: **bond price = the sum of each payment divided by (1 + market rate) once for every year until it arrives.** When the market rate changes, the same cash is discounted again at the new rate.

::: sketch
```json
{"caption": "A 3-year bond (face ₩10,000, 5% coupon): when the market rate changes, its price moves the other way", "kind": "frames", "width": 640, "height": 490, "frames": [{"title": "start: the cash you'll get", "add": [{"id": "yr1", "type": "text", "x": 240, "y": 54, "label": "year 1", "tone": "mute", "size": 18}, {"id": "yr2", "type": "text", "x": 370, "y": 54, "label": "year 2", "tone": "mute", "size": 18}, {"id": "yr3", "type": "text", "x": 500, "y": 54, "label": "year 3", "tone": "mute", "size": 18}, {"id": "cf1", "type": "box", "x": 214, "y": 68, "w": 112, "h": 38, "label": "500", "size": 20}, {"id": "cf2", "type": "box", "x": 344, "y": 68, "w": 112, "h": 38, "label": "500", "size": 20}, {"id": "cf3", "type": "box", "x": 474, "y": 68, "w": 112, "h": 38, "label": "10,500", "size": 20}, {"id": "lc", "type": "text", "x": 24, "y": 87, "label": "cash", "tone": "mute", "size": 18}, {"id": "lp", "type": "text", "x": 24, "y": 161, "label": "worth today", "tone": "mute", "size": 18}, {"id": "gxa", "type": "arrow", "x": 110, "y": 440, "x2": 614, "y2": 440}, {"id": "gya", "type": "arrow", "x": 110, "y": 440, "x2": 110, "y2": 236}, {"id": "gxl", "type": "text", "x": 530, "y": 462, "label": "market rate", "tone": "mute", "size": 18}, {"id": "gyl", "type": "text", "x": 24, "y": 244, "label": "price (₩)", "tone": "mute", "size": 18}, {"id": "tx3", "type": "text", "x": 108, "y": 462, "label": "3%", "tone": "mute", "size": 18}, {"id": "tx4", "type": "text", "x": 228, "y": 462, "label": "4%", "tone": "mute", "size": 18}, {"id": "tx5", "type": "text", "x": 348, "y": 462, "label": "5%", "tone": "mute", "size": 18}, {"id": "tx6", "type": "text", "x": 468, "y": 462, "label": "6%", "tone": "mute", "size": 18}, {"id": "ty9500", "type": "text", "x": 36, "y": 424.8, "label": "9,500", "tone": "mute", "size": 18}, {"id": "ty10000", "type": "text", "x": 36, "y": 348.8, "label": "10,000", "tone": "mute", "size": 18}, {"id": "ty10500", "type": "text", "x": 36, "y": 272.8, "label": "10,500", "tone": "mute", "size": 18}, {"id": "rate", "type": "text", "x": 24, "y": 22, "label": "market rate 5%", "size": 20}, {"id": "price", "type": "text", "x": 430, "y": 22, "label": "price ?", "tone": "blue", "size": 22}], "note": "A 3-year bond. It pays ₩500 interest at each year end and the ₩10,000 principal after 3 years. This cash is fixed when the bond is issued and **never changes**. The only thing that can change is what you pay for it today: the ==price==.", "guess": {"ask": "Discounted at a 5% market rate, the price is…", "choices": ["₩9,500", "₩10,000", "₩11,500"], "answer": ["₩10,000"]}}, {"title": "market rate 5%", "add": [{"id": "rate", "type": "text", "x": 24, "y": 22, "label": "market rate 5%", "tone": "red", "size": 20}, {"id": "price", "type": "text", "x": 430, "y": 22, "label": "price 10,000.00", "tone": "red", "size": 22}, {"id": "da1", "type": "arrow", "x": 270, "y": 108, "x2": 270, "y2": 140, "tone": "mute"}, {"id": "dt1", "type": "text", "x": 278, "y": 122, "label": "÷ 1.05", "tone": "mute", "size": 18}, {"id": "pv1", "type": "box", "x": 214, "y": 144, "w": 112, "h": 38, "label": "476.19", "tone": "red", "size": 20}, {"id": "da2", "type": "arrow", "x": 400, "y": 108, "x2": 400, "y2": 140, "tone": "mute"}, {"id": "dt2", "type": "text", "x": 408, "y": 122, "label": "÷ 1.05²", "tone": "mute", "size": 18}, {"id": "pv2", "type": "box", "x": 344, "y": 144, "w": 112, "h": 38, "label": "453.51", "tone": "red", "size": 20}, {"id": "da3", "type": "arrow", "x": 530, "y": 108, "x2": 530, "y2": 140, "tone": "mute"}, {"id": "dt3", "type": "text", "x": 538, "y": 122, "label": "÷ 1.05³", "tone": "mute", "size": 18}, {"id": "pv3", "type": "box", "x": 474, "y": 144, "w": 112, "h": 38, "label": "9,070.29", "tone": "red", "size": 20}, {"id": "p5", "type": "circle", "x": 360, "y": 348.8, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "p5t", "type": "text", "x": 370, "y": 330.8, "label": "10,000", "tone": "blue", "size": 18}], "note": "Divide each payment by 1.05 once per year to turn it into today's value: 476.19 + 453.51 + 9,070.29 = ==₩10,000== (0.01 rounding). The coupon rate and the market rate are both 5%, so the price equals the face value.", "guess": {"ask": "If the market rate rises to 6%, the price…", "choices": ["goes above ₩10,000", "stays the same", "goes below ₩10,000"], "answer": ["goes below ₩10,000"]}}, {"title": "market rate up to 6%", "add": [{"id": "rate", "type": "text", "x": 24, "y": 22, "label": "market rate 6%", "tone": "red", "size": 20}, {"id": "price", "type": "text", "x": 430, "y": 22, "label": "price 9,732.70", "tone": "red", "size": 22}, {"id": "dt1", "type": "text", "x": 278, "y": 122, "label": "÷ 1.06", "tone": "mute", "size": 18}, {"id": "pv1", "type": "box", "x": 214, "y": 144, "w": 112, "h": 38, "label": "471.70", "tone": "red", "size": 20}, {"id": "dt2", "type": "text", "x": 408, "y": 122, "label": "÷ 1.06²", "tone": "mute", "size": 18}, {"id": "pv2", "type": "box", "x": 344, "y": 144, "w": 112, "h": 38, "label": "445.00", "tone": "red", "size": 20}, {"id": "dt3", "type": "text", "x": 538, "y": 122, "label": "÷ 1.06³", "tone": "mute", "size": 18}, {"id": "pv3", "type": "box", "x": 474, "y": 144, "w": 112, "h": 38, "label": "8,816.00", "tone": "red", "size": 20}, {"id": "p5", "type": "circle", "x": 360, "y": 348.8, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "p5t", "type": "text", "x": 370, "y": 330.8, "label": "10,000", "tone": "mute", "size": 18}, {"id": "p6", "type": "circle", "x": 480, "y": 389.4, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p6t", "type": "text", "x": 304, "y": 413.4, "label": "9,732.70 (-2.67%)", "tone": "red", "size": 18}], "note": "The market rate rises to **6%**. The cash is the same, but dividing by a bigger number shrinks every present value, and the price becomes ==₩9,732.70 (−2.67%)==. The point on the graph moved down and to the right."}, {"title": "why exactly 267.30?", "add": [{"id": "cf1", "type": "box", "x": 214, "y": 68, "w": 112, "h": 38, "label": "−100", "tone": "red", "size": 20}, {"id": "cf2", "type": "box", "x": 344, "y": 68, "w": 112, "h": 38, "label": "−100", "tone": "red", "size": 20}, {"id": "cf3", "type": "box", "x": 474, "y": 68, "w": 112, "h": 38, "label": "−100", "tone": "red", "size": 20}, {"id": "lc", "type": "text", "x": 24, "y": 87, "label": "less than new", "tone": "red", "size": 18}, {"id": "rate", "type": "text", "x": 24, "y": 22, "label": "market rate 6%", "size": 20}, {"id": "price", "type": "text", "x": 430, "y": 22, "label": "price 9,732.70", "tone": "blue", "size": 22}, {"id": "pv1", "type": "box", "x": 214, "y": 144, "w": 112, "h": 38, "label": "94.34", "tone": "red", "size": 20}, {"id": "pv2", "type": "box", "x": 344, "y": 144, "w": 112, "h": 38, "label": "89.00", "tone": "red", "size": 20}, {"id": "pv3", "type": "box", "x": 474, "y": 144, "w": 112, "h": 38, "label": "83.96", "tone": "red", "size": 20}, {"id": "sum", "type": "text", "x": 214, "y": 204, "label": "sum 267.30 = the price drop", "tone": "red", "size": 20}, {"id": "p6", "type": "circle", "x": 480, "y": 389.4, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "p6t", "type": "text", "x": 304, "y": 413.4, "label": "9,732.70 (-2.67%)", "tone": "blue", "size": 18}], "note": "New 3-year bonds now pay ₩600 a year, so the old bond pays **₩100 less** each year. Discount those three ₩100 shortfalls at 6% and add them: ==₩267.30==. The old bond must be exactly that much cheaper to give the same return as a new one.", "guess": {"ask": "If the market rate falls to 4%, the price…", "choices": ["goes above ₩10,000", "goes below ₩10,000"], "answer": ["goes above ₩10,000"]}}, {"title": "market rate down to 4%", "remove": ["sum"], "add": [{"id": "cf1", "type": "box", "x": 214, "y": 68, "w": 112, "h": 38, "label": "500", "size": 20}, {"id": "cf2", "type": "box", "x": 344, "y": 68, "w": 112, "h": 38, "label": "500", "size": 20}, {"id": "cf3", "type": "box", "x": 474, "y": 68, "w": 112, "h": 38, "label": "10,500", "size": 20}, {"id": "lc", "type": "text", "x": 24, "y": 87, "label": "cash", "tone": "mute", "size": 18}, {"id": "rate", "type": "text", "x": 24, "y": 22, "label": "market rate 4%", "tone": "red", "size": 20}, {"id": "price", "type": "text", "x": 430, "y": 22, "label": "price 10,277.51", "tone": "red", "size": 22}, {"id": "dt1", "type": "text", "x": 278, "y": 122, "label": "÷ 1.04", "tone": "mute", "size": 18}, {"id": "pv1", "type": "box", "x": 214, "y": 144, "w": 112, "h": 38, "label": "480.77", "tone": "red", "size": 20}, {"id": "dt2", "type": "text", "x": 408, "y": 122, "label": "÷ 1.04²", "tone": "mute", "size": 18}, {"id": "pv2", "type": "box", "x": 344, "y": 144, "w": 112, "h": 38, "label": "462.28", "tone": "red", "size": 20}, {"id": "dt3", "type": "text", "x": 538, "y": 122, "label": "÷ 1.04³", "tone": "mute", "size": 18}, {"id": "pv3", "type": "box", "x": 474, "y": 144, "w": 112, "h": 38, "label": "9,334.46", "tone": "red", "size": 20}, {"id": "p6", "type": "circle", "x": 480, "y": 389.4, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "p6t", "type": "text", "x": 304, "y": 413.4, "label": "9,732.70 (-2.67%)", "tone": "mute", "size": 18}, {"id": "p4", "type": "circle", "x": 240, "y": 306.6, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p4t", "type": "text", "x": 252, "y": 288.6, "label": "10,277.51 (+2.78%)", "tone": "red", "size": 18}], "note": "Now the market rate falls to **4%**. A ₩500 coupon beats new bonds (₩400), so the price rises to ==₩10,277.51 (+2.78%)==. A 1-point fall moves the price a little more than a 1-point rise (−2.67%)."}, {"title": "joining the dots", "remove": ["da1", "dt1", "pv1", "da2", "dt2", "pv2", "da3", "dt3", "pv3"], "add": [{"id": "rate", "type": "text", "x": 24, "y": 22, "label": "market rate ↑", "size": 20}, {"id": "price", "type": "text", "x": 430, "y": 22, "label": "price ↓", "tone": "blue", "size": 22}, {"id": "cv0", "type": "line", "x": 120, "y": 262.8, "x2": 180, "y2": 284.9, "tone": "blue"}, {"id": "cv1", "type": "line", "x": 180, "y": 284.9, "x2": 240, "y2": 306.6, "tone": "blue"}, {"id": "cv2", "type": "line", "x": 240, "y": 306.6, "x2": 300, "y2": 327.9, "tone": "blue"}, {"id": "cv3", "type": "line", "x": 300, "y": 327.9, "x2": 360, "y2": 348.8, "tone": "blue"}, {"id": "cv4", "type": "line", "x": 360, "y": 348.8, "x2": 420, "y2": 369.3, "tone": "blue"}, {"id": "cv5", "type": "line", "x": 420, "y": 369.3, "x2": 480, "y2": 389.4, "tone": "blue"}, {"id": "cv6", "type": "line", "x": 480, "y": 389.4, "x2": 540, "y2": 409.2, "tone": "blue"}, {"id": "cv7", "type": "line", "x": 540, "y": 409.2, "x2": 600, "y2": 428.6, "tone": "blue"}, {"id": "p4", "type": "circle", "x": 240, "y": 306.6, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "p4t", "type": "text", "x": 252, "y": 288.6, "label": "10,277.51 (+2.78%)", "tone": "mute", "size": 18}], "note": "Join the prices for every rate from 3% to 7% and you get **a curve sloping down to the right**: rates and prices always move opposite ways. It looks almost straight, but it bends slightly, which is why up and down moves differ: ==2.67% vs 2.78%==.", "guess": {"ask": "A 10-year bond, 5% → 6%: its price falls…", "choices": ["less", "the same", "more"], "answer": ["more"]}}, {"title": "longer maturity: a 10-year bond", "remove": ["yr1", "yr2", "yr3", "cf1", "cf2", "cf3"], "add": [{"id": "rate", "type": "text", "x": 24, "y": 22, "label": "market rate 5% → 6%", "tone": "red", "size": 20}, {"id": "price", "type": "text", "x": 430, "y": 22, "label": "price 9,263.99", "tone": "red", "size": 22}, {"id": "lc", "type": "text", "x": 24, "y": 83, "label": "3-year bond −2.67%", "tone": "blue", "size": 20}, {"id": "bar3", "type": "box", "x": 260, "y": 66, "w": 120.1, "h": 34, "tone": "blue", "fill": "hachure"}, {"id": "lp", "type": "text", "x": 24, "y": 157, "label": "10-year bond −7.36%", "tone": "red", "size": 20}, {"id": "bar10", "type": "box", "x": 260, "y": 140, "w": 331.2, "h": 34, "tone": "red", "fill": "hachure"}], "note": "A **10-year bond** with the same 5% coupon falls to ==₩9,263.99 (−7.36%)== when rates go from 5% to 6%. The ₩100 shortfall lasts 10 years, and the further away a payment is, the more times it gets divided by 1.06."}, {"title": "as time passes", "remove": ["bar3", "lp", "bar10"], "add": [{"id": "rate", "type": "text", "x": 24, "y": 22, "label": "market rate 6%", "size": 20}, {"id": "price", "type": "text", "x": 430, "y": 22, "label": "price 9,732.70", "tone": "blue", "size": 22}, {"id": "lc", "type": "text", "x": 24, "y": 50, "label": "left to maturity", "tone": "mute", "size": 18}, {"id": "tl0", "type": "text", "x": 90, "y": 82, "label": "3 yrs", "tone": "mute", "size": 18}, {"id": "tb0", "type": "box", "x": 54, "y": 100, "w": 112, "h": 38, "label": "9,732.70", "tone": "blue", "size": 20}, {"id": "tl1", "type": "text", "x": 230, "y": 82, "label": "2 yrs", "tone": "mute", "size": 18}, {"id": "tb1", "type": "box", "x": 194, "y": 100, "w": 112, "h": 38, "label": "9,816.66", "tone": "blue", "size": 20}, {"id": "ta1", "type": "arrow", "x": 168, "y": 119, "x2": 190, "y2": 119, "tone": "mute"}, {"id": "tl2", "type": "text", "x": 370, "y": 82, "label": "1 yr", "tone": "mute", "size": 18}, {"id": "tb2", "type": "box", "x": 334, "y": 100, "w": 112, "h": 38, "label": "9,905.66", "tone": "blue", "size": 20}, {"id": "ta2", "type": "arrow", "x": 308, "y": 119, "x2": 330, "y2": 119, "tone": "mute"}, {"id": "tl3", "type": "text", "x": 510, "y": 82, "label": "maturity", "tone": "mute", "size": 18}, {"id": "tb3", "type": "box", "x": 474, "y": 100, "w": 112, "h": 38, "label": "10,000.00", "tone": "red", "size": 20}, {"id": "ta3", "type": "arrow", "x": 448, "y": 119, "x2": 470, "y2": 119, "tone": "mute"}, {"id": "hold", "type": "text", "x": 24, "y": 180, "label": "hold 1 year: 500 coupon + 83.96 price → 6.00%", "tone": "red", "size": 20}], "note": "If 6% holds, the price climbs back to face value as time passes: 9,732.70 → 9,816.66 → 9,905.66 → ==₩10,000==. Hold it for a year and you get ₩500 interest + ₩83.96 price gain = ₩583.96, a return of **exactly 6.00%**."}]}
```
:::

The top row shows the cash you'll receive and what each payment is worth today; the top right shows their sum, the price. The graph below has the market rate across and the price up; the red dot is now and the gray dots are where we've been.

Let's check the same arithmetic in code.

```python
def bond_price(face, coupon_rate, years, market_rate):
    coupon = face * coupon_rate
    flows = [coupon] * (years - 1) + [coupon + face]
    return sum(cf / (1 + market_rate) ** t for t, cf in enumerate(flows, 1))

for y in (0.05, 0.06, 0.04):
    print(f"3-year, market rate {y:.0%}: price {bond_price(10000, 0.05, 3, y):,.2f}")

print(f"10-year, market rate 6%: price {bond_price(10000, 0.05, 10, 0.06):,.2f}")
for left in (2, 1):
    print(f"6% holds, years left {left}: price {bond_price(10000, 0.05, left, 0.06):,.2f}")

p0, p1 = bond_price(10000, 0.05, 3, 0.06), bond_price(10000, 0.05, 2, 0.06)
print(f"return from holding 1 year: {(500 + p1 - p0) / p0:.4%}")

flows = [500, 500, 10500]
pvs = [cf / 1.05 ** t for t, cf in enumerate(flows, 1)]
mac = sum(t * v for t, v in enumerate(pvs, 1)) / sum(pvs)
print(f"Macaulay duration {mac:.3f} years, modified duration {mac / 1.05:.3f}")
```

Output

```text
3-year, market rate 5%: price 10,000.00
3-year, market rate 6%: price 9,732.70
3-year, market rate 4%: price 10,277.51
10-year, market rate 6%: price 9,263.99
6% holds, years left 2: price 9,816.66
6% holds, years left 1: price 9,905.66
return from holding 1 year: 6.0000%
Macaulay duration 2.859 years, modified duration 2.723
```

A modified duration of 2.723 approximates "if rates rise 1 percentage point, the price falls about 2.7%". The actual change, −2.67%, is close. Macaulay duration is duration's original definition: the payment dates averaged by present value.

## Why it works

1. A bond's cash (coupons, principal) is fixed at issue. The only thing that can change is what you pay today for that cash: the price.
2. When the market rate rises, new bonds pay more interest. There's no reason to buy the old bond at the old price.
3. So the old bond's price falls until it offers the same return as a new one. The size of the fall is exactly the present value of the missing interest (₩267.30).
4. Distant payments are discounted many times over, so they're more sensitive to rate changes. That's why longer maturities and smaller coupons (cash bunched at the end) mean longer duration and bigger price moves.
5. Buy below face value and you collect face value at maturity, so the difference becomes return. "The price falls" and "the yield rises" are the same event seen from two sides.

::: why
"Price ↓ = yield ↑" isn't an economic law; it follows from the definition. With fixed cash flows, price and discount rate are tied together by one equation.
:::

## What this assumes

::: assume
The calculation assumes the issuer always pays (no credit risk) and that one rate applies to every maturity. And to treat yield to maturity as the return you actually earn, you must be able to reinvest each coupon at that same rate.
:::

**Does real data agree?**

- **The opposite movement of price and rate** is a mathematical relationship, so data can't contradict it. What data can test is why rates changed and by how much.
- **A real case**: the Federal Reserve's review of its supervision of Silicon Valley Bank (April 2023) concluded the bank failed to manage the risk of rising rates. As rates rose fast, the long-term bonds it held lost value, and when deposits fled it sold those bonds and the losses became real. Long-duration bonds met rising rates.

**Prices also fall for other reasons.** A bond's price falls not only with the risk-free rate but also when the issuer's default risk rises (a widening credit spread). That's how government bond prices can rise on the same day corporate bond prices fall. There's also liquidity: a rush of sellers can knock prices down for a while.

## Where it breaks

- **Holding to maturity**: as long as the issuer pays, you earn the yield implied by the price you paid. A price drop in between is a loss only if you sell. You still miss out on the higher rates you could have had, though.
- **Convexity**: duration is a straight-line approximation, so it gets worse for large rate moves. Real prices rise more when rates fall than they drop when rates rise (+2.78% vs −2.67%).
- **Zero-coupon bonds**: a bond that pays nothing until one payment at maturity has duration equal to its maturity, so it's the most sensitive.
- **Floating-rate bonds**: a bond whose coupon resets with the market rate barely follows this rule.

## Compared with

:::: compare
::: col
**A bank term deposit**

The balance on screen never shrinks. If rates rise your deposit rate stays the same, and closing it early earns less than the agreed rate.
:::
::: col
**A bond (traded in the market)**

The day rates rise, its price falls and you see a paper loss. In exchange, whoever buys it cheap earns a higher return. Sell before maturity and you get that day's market price.
:::
::::

Economically, a deposit takes the same hit: rates rose and you're stuck at the old rate. A bond shows that hit as a price every day; a deposit just hides it. Compared with discounted cash flow (DCF), which values anything by discounting its future cash, the arithmetic is identical. The only difference is that a bond's cash flows are fixed by contract.

## Check yourself

::: check
When rates went from 5% to 6%, the 3-year bond fell by ₩267.30. Explain this number by comparing with a new bond.

A new bond pays ₩600 a year; the old one pays ₩500. Discount ₩100 less each year for 3 years at 6% and you get ₩267.30, so the old bond must be that much cheaper to give the same return as a new one.
:::

::: check
For the same 1-point rise, why does a 10-year bond fall much more than a 3-year bond?

Its cash lies further in the future, and the further away a payment is, the more times it's divided by (1 + rate), so the rate change compounds. The missing interest also lasts 10 years.
:::

::: check
Work it out without looking: a 1-year bond, face ₩10,000, coupon ₩500. What's its price at a 5% market rate, and at 10%?

At 5%: 10,500 ÷ 1.05 = ₩10,000. At 10%: 10,500 ÷ 1.10 ≈ ₩9,545.
:::

::: check
The day rates rose, the bond's price fell and you had a loss. Why does that loss "disappear" if you hold to maturity?

If the issuer pays, you receive the ₩10,000 face value at maturity, so the price returns to face value by then (the picture's last frame). The chance you missed to earn higher rates in the meantime is still gone, though.
:::
