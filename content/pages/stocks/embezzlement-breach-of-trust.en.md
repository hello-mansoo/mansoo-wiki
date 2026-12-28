---
{
  "title": "Embezzlement and breach of trust",
  "summary": "Using money you were given to keep is embezzlement. Betraying a job you were given to do is breach of trust."
}
---
## Why bother?

"Suspected embezzlement or breach of trust." When a listed company in Korea files that one line, its shares can stop trading. The two words always travel together in the news. What is the difference, and is a boss whose project failed guilty of the second?

Much of the world runs on **handing things to others**. Shareholders hand a company to its managers, the company hands its bank account to an employee, a club hands its fees to a treasurer. If those people could do as they liked, nobody could hand over anything. These two crimes are the names for breaking that trust. Once you can tell them apart, news and filings make sense, and you also see where the line runs when something is entrusted to you.

This page follows Korean law. Other countries draw the lines and use the names differently.

## Names first

- **Embezzlement (횡령)**: someone **keeping** another's money or goods uses them as their own or refuses to give them back (Criminal Act, Article 355(1)).
- **Breach of trust (배임)**: someone **handling another's affairs** breaks their duty, so that they or a third person gain and the one who trusted them loses (Article 355(2)).
- **Occupational embezzlement and breach of trust (Article 356)**: the same acts in a duty that comes with a job or position. Most company cases fall here, and the penalty is heavier.
- **Intent**: knowing that you are breaking your duty. This is what separates a crime from a mistake or bad luck.
- **Listing eligibility review**: the exchange examines whether the company should stay on the market.

Give a friend your wallet to hold and they spend the money: close to embezzlement. Ask a friend to sell your bicycle for a good price and they let their brother have it for next to nothing: close to breach of trust.

## Where we start

**Gana Electronics** is a made-up company on KOSDAQ, Korea's second board. To keep the picture simple, it has no debt.

- 60 billion won in the bank, an empty plot of land worth 10 billion, and other assets of 130 billion
- Equity of 200 billion won in all, and 10 million shares
- An employee looks after the bank account; the chief executive makes the big decisions

## Step by step

Two events happen, one after the other. Ask the same three questions each time: **what was entrusted, how was it betrayed, and who took how much?**

::: sketch
```json
{"caption": "Embezzlement and breach of trust at Gana Electronics (made-up), and how they reach a shareholder", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start", "add": [{"id": "t1", "type": "text", "x": 24, "y": 28, "label": "What Gana owns", "tone": "gray", "size": 18}, {"id": "t2", "type": "text", "x": 390, "y": 28, "label": "Outside", "tone": "gray", "size": 18}, {"id": "cash", "type": "box", "x": 24, "y": 54, "w": 210, "h": 62, "label": "bank 60 bn", "size": 19}, {"id": "land", "type": "box", "x": 24, "y": 142, "w": 210, "h": 62, "label": "land 10 bn", "size": 19}, {"id": "oth", "type": "box", "x": 24, "y": 230, "w": 210, "h": 62, "label": "other 130 bn", "size": 19}, {"id": "sum", "type": "text", "x": 24, "y": 336, "label": "total 200 bn won", "tone": "blue", "size": 21}, {"id": "st", "type": "box", "x": 390, "y": 54, "w": 226, "h": 62, "label": "employee 0", "size": 18}, {"id": "br", "type": "box", "x": 390, "y": 142, "w": 226, "h": 62, "label": "CEO's brother's firm", "size": 18}], "note": "The company owns 60 bn in the bank, land worth 10 bn and 130 bn of other things, ==200 billion won== in all. An employee keeps the account; the chief executive makes the big decisions.", "guess": {"ask": "An employee sends company money to their own account.", "choices": ["embezzlement", "breach of trust"], "answer": ["embezzlement"]}}, {"title": "Embezzlement", "add": [{"id": "cash", "type": "box", "x": 24, "y": 54, "w": 210, "h": 62, "label": "bank 50 bn", "tone": "red", "size": 19}, {"id": "sum", "type": "text", "x": 24, "y": 336, "label": "total 190 bn won", "tone": "red", "size": 21}, {"id": "st", "type": "box", "x": 390, "y": 54, "w": 226, "h": 62, "label": "employee 10 bn", "tone": "red", "size": 18}, {"id": "chg", "type": "text", "x": 24, "y": 370, "label": "−10 bn since the start", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 240, "y": 85, "x2": 384, "y2": 85, "tone": "red"}, {"id": "a1t", "type": "text", "x": 276, "y": 66, "label": "10 bn", "tone": "red", "size": 17}], "note": "The employee sends 10 bn of the **money in their keeping** to their own account. That is ==embezzlement==. The company has 10 bn less and the employee 10 bn more.", "guess": {"ask": "The CEO sells land cheaply to a brother's firm.", "choices": ["embezzlement", "breach of trust"], "answer": ["breach of trust"]}}, {"title": "Breach of trust", "remove": ["a1", "a1t"], "add": [{"id": "cash", "type": "box", "x": 24, "y": 54, "w": 210, "h": 62, "label": "bank 56 bn", "tone": "blue", "size": 19}, {"id": "land", "type": "box", "x": 24, "y": 142, "w": 210, "h": 62, "label": "no land", "tone": "red", "size": 19}, {"id": "sum", "type": "text", "x": 24, "y": 336, "label": "total 186 bn won", "tone": "red", "size": 21}, {"id": "st", "type": "box", "x": 390, "y": 54, "w": 226, "h": 62, "label": "employee 10 bn", "size": 18}, {"id": "br", "type": "box", "x": 390, "y": 142, "w": 226, "h": 62, "label": "brother's firm: land", "tone": "red", "size": 18}, {"id": "chg", "type": "text", "x": 24, "y": 370, "label": "−14 bn since the start", "tone": "red", "size": 18}, {"id": "a2", "type": "arrow", "x": 240, "y": 160, "x2": 384, "y2": 160, "tone": "red"}, {"id": "a2t", "type": "text", "x": 256, "y": 142, "label": "worth 10", "tone": "red", "size": 16}, {"id": "a3", "type": "arrow", "x": 384, "y": 188, "x2": 240, "y2": 188, "tone": "blue"}, {"id": "a3t", "type": "text", "x": 256, "y": 208, "label": "paid 6 bn", "tone": "blue", "size": 16}, {"id": "gain", "type": "text", "x": 390, "y": 230, "label": "10 − 6 = gain of 4 bn", "tone": "red", "size": 18}], "note": "The chief executive sells land worth 10 bn to a brother's firm for 6 bn. That **betrays the duty** to get a good price: ==breach of trust==. The deal looks ordinary, but the company loses 4 bn and the brother's firm gains it.", "guess": {"ask": "A careful investment fails and loses 4 bn. A crime?", "choices": ["yes", "not by that alone"], "answer": ["not by that alone"]}}, {"title": "Next to a failed project", "remove": ["t1", "t2", "cash", "land", "oth", "sum", "st", "br", "chg", "a2t", "a3", "a3t", "gain"], "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "Three ways a company loses money", "tone": "gray", "size": 18}, {"id": "c0", "type": "box", "x": 24, "y": 60, "w": 188, "h": 230, "tone": "red"}, {"id": "a0", "type": "text", "x": 38, "y": 92, "label": "embezzled", "tone": "red", "size": 21}, {"id": "b0", "type": "text", "x": 38, "y": 142, "label": "company −10 bn", "size": 17}, {"id": "d0", "type": "text", "x": 38, "y": 182, "label": "employee +10 bn", "tone": "red", "size": 17}, {"id": "e0", "type": "text", "x": 38, "y": 222, "label": "took the money", "size": 16}, {"id": "f0", "type": "text", "x": 38, "y": 262, "label": "a crime", "tone": "red", "size": 18}, {"id": "c1", "type": "box", "x": 226, "y": 60, "w": 188, "h": 230, "tone": "red"}, {"id": "a1", "type": "text", "x": 240, "y": 92, "label": "betrayed", "tone": "red", "size": 21}, {"id": "b1", "type": "text", "x": 240, "y": 142, "label": "company −4 bn", "size": 17}, {"id": "d1", "type": "text", "x": 240, "y": 182, "label": "brother +4 bn", "tone": "red", "size": 17}, {"id": "e1", "type": "text", "x": 240, "y": 222, "label": "broke the duty", "size": 16}, {"id": "f1", "type": "text", "x": 240, "y": 262, "label": "a crime", "tone": "red", "size": 18}, {"id": "c2", "type": "box", "x": 428, "y": 60, "w": 188, "h": 230, "tone": "blue"}, {"id": "a2", "type": "text", "x": 442, "y": 92, "label": "failed", "tone": "blue", "size": 21}, {"id": "b2", "type": "text", "x": 442, "y": 142, "label": "company −4 bn", "size": 17}, {"id": "d2", "type": "text", "x": 442, "y": 182, "label": "nobody gained", "tone": "blue", "size": 17}, {"id": "e2", "type": "text", "x": 442, "y": 222, "label": "decided with care", "size": 16}, {"id": "f2", "type": "text", "x": 442, "y": 262, "label": "not a crime", "tone": "blue", "size": 18}, {"id": "q", "type": "text", "x": 24, "y": 338, "label": "Who gained, and did they know?", "tone": "blue", "size": 21}], "note": "What if 4 bn had been lost on a new factory? The loss is the same as in the breach of trust. But if nobody sought a private gain and the decision was made with care, ==a bad result alone is not a crime==."}, {"title": "The exchange looks", "remove": ["c0", "a0", "b0", "d0", "e0", "f0", "c1", "a1", "b1", "d1", "e1", "f1", "c2", "a2", "b2", "d2", "e2", "f2", "q"], "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "Does it reach the exchange's limits?", "tone": "gray", "size": 18}, {"id": "l1", "type": "box", "x": 24, "y": 54, "w": 288, "h": 96, "tone": "red"}, {"id": "l1a", "type": "text", "x": 40, "y": 84, "label": "employee 10 ÷ 200", "size": 18}, {"id": "l1b", "type": "text", "x": 40, "y": 122, "label": "= 5.0%, limit 3%", "tone": "red", "size": 20}, {"id": "l2", "type": "box", "x": 328, "y": 54, "w": 288, "h": 96, "tone": "red"}, {"id": "l2a", "type": "text", "x": 344, "y": 84, "label": "executive 4 bn", "size": 18}, {"id": "l2b", "type": "text", "x": 344, "y": 122, "label": "limit 3% or 1 bn", "tone": "red", "size": 20}, {"id": "halt", "type": "box", "x": 24, "y": 178, "w": 592, "h": 54, "label": "trading halted → review", "tone": "red", "size": 21}], "note": "The employee's 10 bn is 5% of equity, above this company's limit of 3%. The executive's 4 bn is above 1 bn. Once disclosed, ==trading is halted== and the exchange reviews whether the company may stay listed.", "guess": {"ask": "Trading is halted. My shares…", "choices": ["can be sold cheaply", "cannot be sold"], "answer": ["cannot be sold"]}}, {"title": "What a shareholder feels", "add": [{"id": "l1", "type": "box", "x": 24, "y": 54, "w": 288, "h": 96}, {"id": "l1b", "type": "text", "x": 40, "y": 122, "label": "= 5.0%, limit 3%", "size": 20}, {"id": "l2", "type": "box", "x": 328, "y": 54, "w": 288, "h": 96}, {"id": "l2b", "type": "text", "x": 344, "y": 122, "label": "limit 3% or 1 bn", "size": 20}, {"id": "halt", "type": "box", "x": 24, "y": 178, "w": 592, "h": 54, "label": "trading halted → review", "size": 21}, {"id": "m1", "type": "text", "x": 24, "y": 270, "label": "My 100 shares", "tone": "gray", "size": 18}, {"id": "m2", "type": "text", "x": 24, "y": 308, "label": "by arithmetic −140,000 won", "tone": "red", "size": 21}, {"id": "m3", "type": "text", "x": 24, "y": 350, "label": "cannot be sold until the review ends", "tone": "red", "size": 21}], "note": "The missing 14 bn over 10 million shares is 1,400 won a share, or 140,000 won for 100 shares. The bigger problem: until the review ends you ==cannot sell==. After it, trading resumes, the company gets time to improve, or it is delisted."}]}
```
:::

The company's property is on the left, the world outside on the right. Watch whether what the company loses turns up in somebody's hands.

```python
cash, land, other = 60, 10, 130                       # billion won
equity = cash + land + other
shares = 10_000_000

cash -= 10; staff = 10                                # embezzlement: 10 bn to the employee's own account
cash += 6; land -= 10; brother = 10 - 6               # breach of trust: land worth 10 bn sold to a brother's firm for 6 bn
lost = equity - (cash + land + other)
print(f"company {equity} bn -> {cash + land + other} bn, missing {lost} bn = employee {staff} bn + brother's firm {brother} bn")

print(f"employee: {staff / equity:.1%} of equity (limit 3%) -> {'review' if staff / equity >= 0.03 else 'no review'}")
print(f"executive: {brother} bn (limit 3% of equity or 1 bn) -> {'review' if brother >= 1 or brother / equity >= 0.03 else 'no review'}")
print(f"{lost * 1_000_000_000 / shares:,.0f} won per share, {lost * 1_000_000_000 / shares * 100:,.0f} won for 100 shares")
```

Output

```text
company 200 bn -> 186 bn, missing 14 bn = employee 10 bn + brother's firm 4 bn
employee: 5.0% of equity (limit 3%) -> review
executive: 4 bn (limit 3% of equity or 1 bn) -> review
1,400 won per share, 140,000 won for 100 shares
```

The limits come from the Korea Exchange's 2025 guide for KOSDAQ. A case leads to a review when an employee takes 5% of equity or more (3% if the company has assets of 200 billion won or more), or when an executive takes 3% or 1 billion won. Once such a case is disclosed, **trading is halted**. Suspicion against an executive must be disclosed however small the sum.

### Side by side

| | Embezzlement | Breach of trust |
|---|---|---|
| What was entrusted | Someone's money or goods | Someone's affairs |
| How it is betrayed | Used as your own, or not returned | A deal or decision against your duty |
| What it often looks like | From the company account to your own | Selling cheaply to a relative's firm; lending without security to someone who cannot repay |
| The trace it leaves | Money is gone | There is a deal, but the price is odd |

The upper limits are the same for both: up to 5 years in prison or a fine of up to 15 million won, and in an occupational duty up to 10 years or 30 million won. If the gain is 500 million won or more, a special act sets at least 3 years in prison; from 5 billion won, at least 5 years or life.

## Why it works

1. **Why two crimes?** Because there are two kinds of things to entrust. If I hand you goods, they should come back. If I hand you a job, you should do it in my interest. Break the first promise and it is embezzlement; break the second and it is breach of trust.
2. **Why is a failed business different?** Korea's Supreme Court (2002Do4229) says that risk is built into running a company. If managers sought no personal gain, gathered the information they could, and decided with care in the belief that it was good for the company, then a loss from a wrong forecast is **not enough by itself** to make them guilty. Otherwise nobody would start anything new.
3. **Why halt trading?** While nobody knows how much money is left, nobody can put a fair price on a share. It also stops those who heard first from selling to those who did not.

## What this assumes

::: assume
Each share is taken to lose only its part of what left the company. Money recovered, taxes and legal costs are left out. A real share price can move far more than this arithmetic.
:::

- **How does it compare with a real case?** On 3 January 2022, Osstem Implant disclosed that an employee in charge of funds had embezzled about 188 billion won, 92% of its equity of 204.7 billion. Trading stopped that day and resumed on 28 April, almost four months later. The sum turned out to be 221.5 billion won, and in 2024 the employee's sentence of 35 years became final.
- **The size of the loss is not everything.** Even with the loss booked, the company made a net profit of 23.4 billion won for 2021, and it stayed listed. The earning power of the business, the auditor's opinion and the controls put in place were weighed too. A company with a much smaller loss but a weak business may not survive.

## Where it breaks

- **"I was going to put it back."** It can be embezzlement even if you meant to return or replace the money later. The Supreme Court said so again in a ruling of February 2026.
- **"But I own every share."** In law, a company and its shareholder are two different persons. The Supreme Court (2004Do7585) holds that even a sole shareholder can commit breach of trust against the company.
- **"Nothing has been lost yet."** For breach of trust, creating a danger of loss counts as causing loss (2002Do4229).
- **A filing about "suspicion" is not a verdict.** It means that the company or the prosecutors have confirmed something suspicious. People are acquitted, and sums change. Read the follow-up filings as well.
- **The law may change.** In 2026 the government and the National Assembly discussed replacing the crime of breach of trust with a special act, or keeping it with narrower conditions. Supporters say that fear of punishment for ordinary business decisions holds back investment; opponents say it would remove a means of holding controlling shareholders to account. **Both crimes were still in the Criminal Act when we checked on 28 December 2026.**

This page explains what the words mean. It is not legal advice. If something like this has happened to you, ask a lawyer or a legal aid office.

## Compared with

:::: compare
::: col
**Trust came first, then the betrayal**

- Embezzlement: using what is already in your hands but belongs to another
- Breach of trust: harming someone by betraying the job they gave you
- The relationship was real at the start
:::
::: col
**Nothing was ever entrusted**

- Theft (Article 329): taking what another person holds
- Fraud (Article 347): deceiving someone into handing it over
- There was no trust, or it was built on a lie
:::
::::

## Check yourself

::: check
A club treasurer pays a personal card bill from the club's account, meaning to refill it with next month's pay. Embezzlement or breach of trust?

Close to embezzlement. What was entrusted is money, and it was used as the treasurer's own. Meaning to refill it is hardly a way out.
:::

::: check
A chief executive spends 10 billion won on a new business and loses it all. What must you ask to know whether it is breach of trust?

The loss alone does not tell you. Ask whether the executive or someone close to them gained, whether information was gathered and the proper steps were followed, and whether they knew it would harm the company.
:::

::: check
A KOSDAQ company has equity of 30 billion won and assets of 50 billion. An employee embezzles 1.2 billion. Does it reach the limit for a review? What if it was an executive?

For an employee, 1.2 ÷ 30 = 4%, below 5%, so no (assets are under 200 billion, so the 5% limit applies). For an executive it is above both 3% and 1 billion won, so yes.
:::

::: check
Without looking: explain embezzlement, breach of trust, fraud and theft to a friend with two questions, "was anything entrusted?" and "what was betrayed?"

In embezzlement and breach of trust something was entrusted: goods in one, a job in the other. In fraud you hand it over because you were deceived. In theft you never handed it over at all.
:::
