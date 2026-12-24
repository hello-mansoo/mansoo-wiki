---
{
  "title": "Account types: ordinary brokerage account, ISA and pension accounts",
  "summary": "The same product is taxed and restricted differently depending on whether it sits in an ordinary account, an ISA or a pension account."
}
---
## Why bother?

Two people buy the same ETF on the same day and sell at the same price. One pays no tax; the other pays hundreds of thousands of won. Why?

Because of **which account they held it in**. In exchange, accounts with tax benefits limit how much you can put in, how long you must keep them, and what you can buy. An account is "a box with its own tax rules", and choosing the box affects your return as much as choosing the product.

## Names first

- **Ordinary brokerage account**: a broker's basic stock account. The ordinary tax rules apply unchanged.
- **Individual Savings Account (ISA)**: one account that holds deposits, funds, ETFs and more, and after a set period gives a tax break on the net gain of all its products combined (Restriction of Special Taxation Act, Article 91-18). You choose a trust, discretionary or brokerage type.
- **Tax-exempt and separate taxation**: not taxed at all; or taxed at a set lower rate without being added to your other income.
- **Netting**: adding gains and losses together and taxing only the net gain.
- **Pension accounts**: pension savings accounts and the Individual Retirement Pension (IRP). Contributions earn a **tax credit**, and tax on investment returns is put off until you take the money out (**tax deferral**).
- **Minimum holding period**: how long you must keep the account to get the benefit.

Think of putting the same item in an ordinary box, a duty-free bag or a time capsule. The duty-free bag has a limit, and the time capsule can't be opened before its date.

## Step by step

As of 21 December 2026, the general ISA rules are as follows (per the Financial Supervisory Service's guide and the reasons for the law amendments).

| Item | Rule |
|---|---|
| Who can join | Residents aged 19 or over, among others. Not anyone subject to comprehensive taxation of financial income in any of the previous 3 tax years |
| Tax-free limit | Net gain of 2 million won; 4 million for the low-income type and farmers/fishers |
| Above the limit | 9% separate taxation (local income tax extra) |
| Contribution limit | 20 million won a year, at most 100 million over 5 years |
| Holding period | 3 years |

A made-up investor buys two overseas-index ETFs. In one year, product A makes 3 million won and product B loses 1 million. Let's follow that year through each kind of account. In an ordinary account, trading gains on overseas-index ETFs are taxed as dividend income (15.4%).

::: sketch
```json
{"caption": "One year of two overseas-index ETFs, held in an ordinary account and in an ISA (rules as of 2026-12-21)", "kind": "frames", "width": 900, "height": 420, "frames": [{"title": "the year's results", "add": [{"id": "rh", "type": "text", "x": 540, "y": 50, "label": "tax by account", "tone": "mute", "size": 19}, {"id": "rl", "type": "line", "x": 540, "y": 68, "x2": 870, "y2": 68, "tone": "mute"}, {"id": "sep", "type": "line", "x": 516, "y": 30, "x2": 516, "y2": 390, "tone": "mute"}, {"id": "cA", "type": "box", "x": 40, "y": 40, "w": 170, "h": 56, "label": "ETF A +3 m", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "cB", "type": "box", "x": 240, "y": 40, "w": 170, "h": 56, "label": "ETF B −1 m", "tone": "red", "fill": "hachure", "size": 20}, {"id": "k0", "type": "text", "x": 40, "y": 170, "label": "two overseas-index ETFs, one year", "tone": "blue", "size": 21}, {"id": "k1", "type": "text", "x": 40, "y": 218, "label": "A trading gain +3,000,000 won", "size": 20}, {"id": "k2", "type": "text", "x": 40, "y": 266, "label": "B trading loss −1,000,000 won", "size": 20}, {"id": "k3", "type": "text", "x": 40, "y": 314, "label": "taxed as dividends in ordinary accounts", "size": 20}], "note": "Overseas-index ETF A made ==3 million won== and ETF B lost **1 million**. In an ordinary account, trading gains on overseas-index ETFs are taxed as dividend income (15.4%).", "guess": {"ask": "In an ordinary account, the tax?", "choices": ["308,000 won", "462,000 won", "0 won"], "answer": ["462,000 won"]}}, {"title": "ordinary account", "add": [{"id": "k0", "type": "text", "x": 40, "y": 170, "label": "ordinary account", "tone": "blue", "size": 21}, {"id": "k1", "type": "text", "x": 40, "y": 218, "label": "A 3,000,000 × 15.4%", "size": 20}, {"id": "k2", "type": "text", "x": 40, "y": 266, "label": "= 462,000 won", "tone": "red", "size": 20}, {"id": "k3", "type": "text", "x": 40, "y": 314, "label": "B's loss can't cut A's tax", "size": 20}, {"id": "r0", "type": "text", "x": 540, "y": 108, "label": "ordinary account 462,000", "tone": "red", "size": 20}], "note": "An ordinary account taxes each profitable product on its own. Only A pays 15.4%: ==462,000 won==. B's loss **can't reduce** A's tax.", "guess": {"ask": "In a general ISA (tax-free up to 2 m)?", "choices": ["0 won", "90,000 won", "462,000 won"], "answer": ["0 won"]}}, {"title": "ISA: netting", "remove": ["k3"], "add": [{"id": "k0", "type": "text", "x": 40, "y": 170, "label": "ISA, general: netting", "tone": "blue", "size": 21}, {"id": "k1", "type": "text", "x": 40, "y": 218, "label": "3,000,000 + (−1,000,000)", "size": 20}, {"id": "k2", "type": "text", "x": 40, "y": 266, "label": "= net gain 2,000,000 won", "tone": "red", "size": 20}, {"id": "r0", "type": "text", "x": 540, "y": 108, "label": "ordinary account 462,000", "size": 20}], "note": "An ISA adds up the gains and losses inside it: 3 million − 1 million = ==2 million net gain==."}, {"title": "ISA: tax-free limit", "add": [{"id": "k0", "type": "text", "x": 40, "y": 170, "label": "ISA, general: tax-free limit", "tone": "blue", "size": 21}, {"id": "k1", "type": "text", "x": 40, "y": 218, "label": "net gain 2,000,000", "size": 20}, {"id": "k2", "type": "text", "x": 40, "y": 266, "label": "− limit 2,000,000", "size": 20}, {"id": "k3", "type": "text", "x": 40, "y": 314, "label": "= 0 → tax 0 won", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 540, "y": 154, "label": "ISA, general 0", "tone": "red", "size": 20}], "note": "The general type's tax-free limit is 2 million won, and the net gain fits exactly. The tax is ==0 won==.", "guess": {"ask": "Without B's loss, the general ISA's tax?", "choices": ["0 won", "90,000 won", "270,000 won"], "answer": ["90,000 won"]}}, {"title": "without the loss", "add": [{"id": "cB", "type": "box", "x": 240, "y": 40, "w": 170, "h": 56, "label": "ETF B −1 m", "tone": "mute", "size": 20}, {"id": "nob", "type": "text", "x": 250, "y": 116, "label": "suppose no B", "tone": "mute", "size": 18}, {"id": "k0", "type": "text", "x": 40, "y": 170, "label": "ISA, general, without B's loss", "tone": "blue", "size": 21}, {"id": "k1", "type": "text", "x": 40, "y": 218, "label": "net 3,000,000 − limit 2,000,000", "size": 20}, {"id": "k2", "type": "text", "x": 40, "y": 266, "label": "= 1,000,000 × 9%", "size": 20}, {"id": "k3", "type": "text", "x": 40, "y": 314, "label": "= 90,000 won (+ local tax)", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 540, "y": 154, "label": "ISA, general 0", "size": 20}, {"id": "r2", "type": "text", "x": 540, "y": 200, "label": "ISA, general, no loss 90,000", "tone": "red", "size": 20}], "note": "Without B's loss, the net gain is 3 million: the **1 million** above the limit pays 9%, ==90,000 won== (local income tax extra)."}, {"title": "low-income type", "add": [{"id": "k0", "type": "text", "x": 40, "y": 170, "label": "ISA, low-income, without B's loss", "tone": "blue", "size": 21}, {"id": "k1", "type": "text", "x": 40, "y": 218, "label": "net gain 3,000,000", "size": 20}, {"id": "k2", "type": "text", "x": 40, "y": 266, "label": "− limit 4,000,000", "size": 20}, {"id": "k3", "type": "text", "x": 40, "y": 314, "label": "= 0 → tax 0 won", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 540, "y": 200, "label": "ISA, general, no loss 90,000", "size": 20}, {"id": "r3", "type": "text", "x": 540, "y": 246, "label": "ISA, low-income, no loss 0", "tone": "red", "size": 20}], "note": "The low-income type's limit is 4 million won, so the same 3 million pays ==0 won==. The same ETFs cost anything from 0 to 462,000 won depending on the account."}]}
```
:::

The two boxes at the top are the year's results; bottom left is each account's arithmetic, and on the right the tax for each account.

```python
won = lambda x: f"{x:,.0f} won"
gain_a = 3_000_000          # overseas-index ETF A trading gain (taxed as dividend income)
loss_b = -1_000_000         # overseas-index ETF B trading loss, same year

general = gain_a * 0.154                         # ordinary account: 15.4% on each profitable product, no netting
def isa(net, exempt):                            # ISA: net the gains and losses, 9% national tax above the limit
    return max(net - exempt, 0) * 0.09

print("ordinary account            :", won(general))
print("ISA general, losses netted  :", won(isa(gain_a + loss_b, 2_000_000)))
print("ISA general, no loss        :", won(isa(gain_a, 2_000_000)))
print("ISA low-income, no loss     :", won(isa(gain_a, 4_000_000)))
```

Output

```text
ordinary account            : 462,000 won
ISA general, losses netted  : 0 won
ISA general, no loss        : 90,000 won
ISA low-income, no loss     : 0 won
```

1. **Ordinary account**: only the profitable product A pays 15.4%. Product B's loss can't reduce product A's tax.
2. **ISA, losses netted**: the 2-million-won net gain (3 million − 1 million) fits inside the 2-million-won tax-free limit, so there's no tax.
3. **ISA, no loss**: of a 3-million-won net gain, the 1 million above the limit pays 9%: 90,000 won (local income tax extra).
4. In a **pension account**: no tax on selling; the money is taxed as pension income later, when you draw it as a pension. Rates and limits are on the pension pages.

## Why it works

- **Why an ISA taxes the "net gain"**: it's meant to get you to hold several products in one box for the long run, so it's judged on the whole box. A product that lost money no longer counts against you.
- **Why the benefits have limits and periods**: every won of tax relief is a won of lost tax revenue. So the size and length are capped to fit the goal of long-term saving for low- and middle-income households.
- **If you only trade Korean listed shares, an ISA adds little**: a small shareholder's gains on Korean listed shares aren't taxed in an ordinary account either. The benefit grows with income taxed as dividends: dividends, interest, and overseas-index ETFs.

## Where it breaks

- **Closing it within 3 years**: you may have to pay back the tax you saved. A law change stopped clawing back withdrawals within the amount you put in, but check the details with your broker.
- **People subject to comprehensive financial income tax**: if you were subject to it even once in the previous 3 years, you can't join.
- **Fees**: some ISAs charge account-management fees depending on the firm and product, so the cost can exceed the benefit.
- **Productive finance ISA**: on 2 December 2026 the National Assembly voted to create a productive finance ISA for investing in Korean stocks, Korean equity funds and the like (National Assembly Budget Office, 2026-12-08). Its core is tax-free interest and dividends, contributions of 20 million won a year and 200 million in total, and a contract of at least 3 years. The same summary mentions no change to the general ISA. The start date and detailed requirements still need checking in official guidance.

## Check yourself

::: check
A small shareholder made 5 million won purely from trading Korean listed shares. How much tax difference is there between an ISA and an ordinary account? Give the reason.

Almost none for that part: a small shareholder's gains on Korean listed shares aren't taxed in an ordinary account either (both pay the transaction tax). An ISA's advantage grows with income taxed as dividends.
:::

::: check
In the example, if product B had lost 500,000 won instead of 1 million, what tax would the general ISA pay?

Net gain 2.5 million − 2 million tax-free = 500,000 won, times 9%: 45,000 won (local income tax extra).
:::

::: check
How do an ISA and a pension account differ in when the benefit arrives? Say it without looking.

An ISA applies tax-free and separate taxation to the net gain when you close it. A pension account gives a tax credit when you pay in, puts off tax while the money grows, and taxes it as pension income when you draw it.
:::
