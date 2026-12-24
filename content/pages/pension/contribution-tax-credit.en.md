---
{
  "title": "Tax credit on pension account contributions",
  "summary": "12% or 15% of what you put into a pension savings account or an IRP comes off this year's income tax, and is taxed again when you take the money out."
}
---
## Why bother?

Put money into a pension account and the government hands some tax back. Is that really free money?

Retirement money has to stay locked up for decades, and "please spend less now" rarely gets anyone to save. So the tax law offers a reward: **part of what you put into a pension account comes straight off that year's income tax.** In exchange, the money is taxed again as pension income when you take it out, and if you take it out some other way, you hand back roughly what you got. So the credit is not free money. It is **a promise: "a cut now, and less tax later, on condition that you take it as a pension."**

## Names first

- **Tax credit (세액공제)**: an amount taken off the tax itself, after it has been worked out. Different from an income deduction (소득공제), which comes off income first.
- **Pension account (연금계좌)**: on this page, pension savings accounts and retirement pension accounts together (an IRP, or money you add yourself to a DC plan, and so on).
- **Pension account tax credit (연금계좌세액공제)**: 12/100 of what you pay into pension accounts comes off your computed income tax, the tax worked out before credits (Income Tax Act, Article 59-3). If total income is 45 million won or less (55 million won of total pay, for wage income only), it is 15/100.
- **Credit limits (공제 한도)**: pension savings count up to 6 million won a year, and pension savings (within that 6 million) plus retirement pension accounts count up to 9 million won a year in total. The company's contributions to a DC plan don't count.
- **ISA rollover allowance**: when an Individual Savings Account (ISA, 개인종합자산관리계좌) matures and the money goes into a pension account, the limit grows by 10% of that amount, up to 3 million won (same article, paragraphs 3 and 4).
- **Local income tax (지방소득세)**: a separate 10% of income tax, and it shrinks by the same share when the credit applies. That is why the Financial Supervisory Service's integrated pension portal quotes the rates as 16.5% and 13.2%.

Think of the credit as **a discount coupon with strings attached**. It cuts your tax now, but takes tax back later: at a low rate if you take a pension, at a high rate if you take the money out some other way.

## Where we start

Lee Seojun is a made-up employee with wage income only and total pay of 50 million won. He has not paid anything into a pension account this year yet.

| Pension savings paid | IRP paid | Counted | Credit rate |
|---|---|---|---|
| 0 | 0 | 0 | 15% (total pay 55 million won or less) |

## Step by step

Two rules (unit: 10,000 won):

1. **Counted = pension savings up to 600 + retirement pension account payments, but at most 900 in total.**
2. **Credit = counted × credit rate.** But it never takes off more than the tax you owe.

::: sketch
```json
{"caption": "Money paid in → limits (savings 600, total 900) → credit rate → tax back (unit: 10,000 won)", "kind": "frames", "width": 680, "height": 420, "frames": [{"title": "start", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Total pay 5,000 ≤ 5,500 → credit rate 15%", "tone": "red"}, {"id": "la", "type": "text", "x": 24, "y": 92, "label": "Savings", "size": 18}, {"id": "lb", "type": "text", "x": 24, "y": 182, "label": "IRP", "size": 18}, {"id": "lc", "type": "text", "x": 24, "y": 272, "label": "Counted", "size": 18}, {"id": "capA", "type": "line", "x": 400, "y": 62, "x2": 400, "y2": 122, "tone": "red"}, {"id": "capAt", "type": "text", "x": 318.5, "y": 138, "label": "savings limit 600", "tone": "red", "size": 18}, {"id": "capC", "type": "line", "x": 535, "y": 242, "x2": 535, "y2": 302, "tone": "red"}, {"id": "capCt", "type": "text", "x": 362.2, "y": 318, "label": "total limit 900", "tone": "red", "size": 18}, {"id": "rs", "type": "text", "x": 24, "y": 352, "label": "tax cut = 0"}], "note": "Lee Seojun, a made-up employee, has only wage income, and his total pay is **50 million won** (5,000 in the picture's unit of 10,000 won). That is at or below 55 million, so his credit rate is **15%**. Nothing is in a pension account yet, so nothing counts.", "guess": {"ask": "He puts 600 into pension savings. How much counts?", "choices": ["0", "600", "900"], "answer": ["600"]}}, {"title": "savings 600", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Total pay 5,000 ≤ 5,500 → credit rate 15%"}, {"id": "a1", "type": "box", "x": 130, "y": 70, "w": 270, "h": 44, "label": "600", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "c1", "type": "box", "x": 130, "y": 250, "w": 270, "h": 44, "label": "savings 600", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "rs", "type": "text", "x": 24, "y": 352, "label": "tax cut = 600 × 15% = 90"}, {"id": "lo", "type": "text", "x": 24, "y": 390, "label": "with local income tax: 99", "size": 20}], "note": "He puts 50 a month into a pension savings account for a year: **600**. That is within the savings limit (600), so all of it counts. Income tax falls by ==600 × 15% = 90==.", "guess": {"ask": "Savings go up to 800. How much counts now?", "choices": ["600", "800"], "answer": ["600"]}}, {"title": "savings 800", "add": [{"id": "a2", "type": "box", "x": 400, "y": 70, "w": 90, "h": 44, "tone": "gray", "fill": "hachure"}, {"id": "a2t", "type": "text", "x": 498, "y": 92, "label": "← no credit: 200", "size": 18}], "note": "He adds 200 more, so savings reach 800. But **the savings limit is 600**, so the counted amount ==stays 600==. The extra 200 is recorded as 'not credited' and can later come out first, tax-free.", "guess": {"ask": "He adds 300 to an IRP. How much counts?", "choices": ["800", "900", "1,100"], "answer": ["900"]}}, {"title": "add IRP 300", "add": [{"id": "b1", "type": "box", "x": 130, "y": 160, "w": 135, "h": 44, "label": "300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "c2", "type": "box", "x": 400, "y": 250, "w": 135, "h": 44, "label": "IRP 300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "rs", "type": "text", "x": 24, "y": 352, "label": "tax cut = 900 × 15% = 135"}, {"id": "lo", "type": "text", "x": 24, "y": 390, "label": "with local income tax: 148.5", "size": 20}], "note": "Now he puts 300 into an IRP. Added to the 600 from savings that makes ==900==, exactly **the total limit of 900**. Income tax falls by 135; with local income tax of 13.5 on top, 148.5.", "guess": {"ask": "With total pay of 7,000, the credit on the same 900 is…", "choices": ["108", "135"], "answer": ["108"]}}, {"title": "if total pay is 7,000", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Total pay 7,000 > 5,500 → credit rate 12%", "tone": "red"}, {"id": "rs", "type": "text", "x": 24, "y": 352, "label": "tax cut = 900 × 12% = 108"}, {"id": "lo", "type": "text", "x": 24, "y": 390, "label": "with local income tax: 118.8", "size": 20}], "note": "Same payments, but with total pay of 70 million won he is above 55 million, so the rate is **12%**. ==900 × 12% = 108==, or 118.8 with local income tax.", "guess": {"ask": "Back to total pay 5,000. If tax before the credit is only 80, how much comes off?", "choices": ["0", "80", "135"], "answer": ["80"]}}, {"title": "if tax is only 80", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Total pay 5,000 · only 80 of tax before the credit", "tone": "red"}, {"id": "rs", "type": "text", "x": 24, "y": 352, "label": "of the 135 credit, only the 80 owed comes off"}, {"id": "lo", "type": "text", "x": 24, "y": 390, "label": "the unused 55 counts as 'not credited'", "size": 20}], "note": "Back to total pay of 50 million. But suppose deductions for dependants leave only **80** of income tax before this credit. Then the credit stops ==at 80==. The payments behind the unused 55 count as not credited: they can come out tax-free later, or he can ask to treat them as next year's payment."}]}
```
:::

The top two rows are what was actually paid in; the third row is the part that counts. Yellow counts, gray was pushed out past a limit, and the red vertical lines are the limits. The bottom line is how much comes off the tax.

Let's check the same numbers in code. One case the picture skips, an ISA rollover, is included.

```python
# Unit: 10,000 won. The structure of Income Tax Act Article 59-3 as in force in December 2026. A made-up employee with wage income only.
def pension_credit(total_pay, savings, retirement, isa_conv=0):
    rate = 0.15 if total_pay <= 5500 else 0.12   # 15% at total pay of 5,500 or less, 12% above
    base = min(min(savings, 600) + retirement, 900)  # pension savings limit 600, total limit 900
    base += min(isa_conv * 0.10, 300)            # plus 10% of a matured ISA moved in (at most 300)
    return base, rate, round(base * rate, 1)

cases = [
    ("savings 600", 5000, 600, 0, 0),
    ("savings 800", 5000, 800, 0, 0),
    ("savings 800 + IRP 300", 5000, 800, 300, 0),
    ("total pay 7,000, savings 800 + IRP 300", 7000, 800, 300, 0),
    ("savings 800 + IRP 300 + matured ISA 3,000 into the IRP", 5000, 800, 3300, 3000),
]
for name, pay, s, r, isa in cases:
    base, rate, credit = pension_credit(pay, s, r, isa)
    print(f"{name}: counted {base:.0f}, rate {rate:.0%}, income tax credit {credit}, with local tax {credit * 1.1:.2f}")

tax_before = 80   # Article 61: a credit above the computed tax counts only up to that tax
_, _, credit = pension_credit(5000, 800, 300)
print("tax before the credit 80, credit actually used:", min(credit, tax_before), "/ unused:", credit - min(credit, tax_before))

for label, back in (("15% band", 16.5), ("12% band", 13.2)):
    for how, tax in (("pension 5.5%", 5.5), ("non-pension 16.5%", 16.5)):
        print(f"per 100 paid in, {label}: credit {back} - {how} = {back - tax:+.1f}")
```

Output

```text
savings 600: counted 600, rate 15%, income tax credit 90.0, with local tax 99.00
savings 800: counted 600, rate 15%, income tax credit 90.0, with local tax 99.00
savings 800 + IRP 300: counted 900, rate 15%, income tax credit 135.0, with local tax 148.50
total pay 7,000, savings 800 + IRP 300: counted 900, rate 12%, income tax credit 108.0, with local tax 118.80
savings 800 + IRP 300 + matured ISA 3,000 into the IRP: counted 1200, rate 15%, income tax credit 180.0, with local tax 198.00
tax before the credit 80, credit actually used: 80 / unused: 55.0
per 100 paid in, 15% band: credit 16.5 - pension 5.5% = +11.0
per 100 paid in, 15% band: credit 16.5 - non-pension 16.5% = +0.0
per 100 paid in, 12% band: credit 13.2 - pension 5.5% = +7.7
per 100 paid in, 12% band: credit 13.2 - non-pension 16.5% = -3.3
```

The last four lines are the end of the story. Per 100 of credited payments, counting local income tax:

| Credit band | Credit received | Taken as a pension (under 70: 5.5%) | Taken out another way (16.5%) |
|---|---|---|---|
| 15% | 16.5 | **+11.0** | **0** |
| 12% | 13.2 | +7.7 | **−3.3** |

The credit only stays a gain if you take the money as a pension.

## Why it works

1. Since 2014 the pension account break has been a tax credit instead of an income deduction (reasons for the Income Tax Act amendment). A deduction comes off income, so it cuts more tax for people in higher brackets; a credit gives everyone the same rate.
2. On top of that, lower incomes get 15%, so with the same 900 paid in, someone with total pay of 55 million won or less gets more back (pictures (d) and (e)).
3. Splitting the limits into 600 for pension savings and 900 in total is meant to give retirement pension payments extra room. An amendment at the end of 2022 raised them from 400 to 600 and from 700 to 900.
4. Credited money is always taxed later. Taken as a pension, it pays the low pension income tax rate (5% under 70); otherwise it pays 15% "other income" tax. So the credit is a rate difference that depends on taking a pension.

::: why
In the 15% band, taking the money out another way makes the 16.5 credit and the 16.5 tax cancel: the gain is 0. In the 12% band you pay 3.3 more than you got. The benefit of postponing tax on investment returns is left out of this table.
:::

## What this assumes

::: assume
The calculation assumes four things: (1) wage income only; (2) enough tax before the credit to use it all (picture (f) is the exception); (3) local income tax is 10% of income tax; (4) the tax law doesn't change before you take the money out. Assumption (4) is the weakest. Rates on this page are those of the articles in force in December 2026.
:::

- **The path the system expects, and the real one**: the credit's gain survives only if you take a pension. Yet the Ministry of Employment and Labor and the Financial Supervisory Service (2026-05-14) reported that of the 601,000 people who started receiving retirement pensions in 2025, 83.5% took a lump sum. That figure covers retirement pensions as a whole, not just credited payments, but it shows that "most people take a pension" may not match reality.
- **A rule that is changing**: the Ministry of Economy and Finance's 2026 tax reform plan (announced 2026-08) proposed retirement pension contribution credit rates of "(general) 12% (15% at total pay of 55 million won or less) / (young people) 15%". The National Assembly passed an Income Tax Act amendment on 2026-12-02. Then, on 2026-12-22, Income Tax Act amendment Act No. 22151 (in force 2027-01-01) was promulgated. Its reasons for amendment, posted by the Ministry of Government Legislation, say that for "amounts paid into retirement pension accounts by young people with comprehensive income", the credit rate rises from 12% to 15% regardless of income level (Article 59-3(1)). Who counts as young, and from which year's payments the new rate applies, are not in the reasons; they need checking in the promulgated articles and addenda. Check the rates on this page again for payments from 2027 on.
- **Another explanation**: this calculation can't tell whether the credit creates new retirement saving or just moves saving people would have done anyway into pension accounts. The policy effect of the credit is a separate empirical question.

## Where it breaks

- **Paying in above the limit**: pension accounts accept up to 18 million won a year (Enforcement Decree, Article 40-2(2)), but the credit stops at 900 (plus any ISA rollover). The rest is recorded as money that got no credit, and it can come out first, tax-free (Enforcement Decree, Article 40-3).
- **Severance pay doesn't count.** Retirement income with deferred tax, and money moved between pension accounts, are left out of the payments (Article 59-3(1), each item).
- **People with little tax**: the credit can't exceed the tax owed (Article 61(2), picture (f)). Payments behind the unused part count as not credited (same article, paragraph 3), and you can ask to have them treated as next year's payments (Enforcement Decree, Article 118-3). With no income, or almost no tax, the credit does nothing.
- **The 55-million-won line**: go even 10,000 won over 55 million won of total pay and the rate drops from 15% to 12%. The rate moves in a step. From 2027, young people's retirement pension account payments may get 15% regardless of this line (see the assumptions above).

## Compared with

:::: compare
::: col
**Tax credit (today)**

Comes straight off the tax. 900 counted × 15% = 135. The same rate whatever your tax bracket, with only two rates, 15% and 12%.
:::
::: col
**Income deduction (until 2013)**

Comes off income first. Tax saved = deduction × your marginal rate (the rate on your last won of income). Higher brackets save more.
:::
::::

The limit difference from the pension savings vs IRP page shows up here as numbers. Next to the ordinary brokerage account on the stock tax page, a pension account has three stages: "cut the tax going in, postpone it while invested, collect it coming out". In everyday terms it is like airline miles: you earn them now, but they keep their full value only if you spend them the intended way (as a pension).

## Check yourself

::: check
Someone puts 800 into pension savings and 0 into an IRP. If they had split the same money into 600 savings + 200 IRP, how would the counted amount change?

All 800 in savings counts as 600. Split as 600 + 200, it stays within the 900 total limit, so 800 counts. Same money, 200 more counted.
:::

::: check
Why does someone in the 12% band lose by taking the credit and then cancelling before 55? Explain it in your own words.

They got a 13.2% credit including local income tax, but taking the money out another way costs 16.5% "other income" tax, so they pay 3.3 more per 100 paid in.
:::

::: check
Rebuild it without looking. Someone with total pay of 60 million won puts 400 into pension savings and 600 into an IRP. What is the income tax credit?

400 + 600 = 1,000, but the total limit is 900, so 900 counts. Total pay is above 5,500, so the rate is 12%: 108 (118.8 with local income tax), in 10,000 won.
:::
