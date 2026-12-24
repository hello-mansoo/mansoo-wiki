---
{
  "title": "Stock taxes in Korea: the basics (as of 2026-12-21)",
  "summary": "Transaction tax when you sell, capital gains tax on profits, and dividend tax on payouts, followed through one sample year."
}
---
## Why bother?

Two people both made 1 million won. Why do they keep different amounts?

Because tax depends on **which market, which product, how much you hold and how you earned it**. Tax is a sure cost that eats into returns, and the rules change from year to year. In fact the securities transaction tax rate went up on 1 January 2026, and separate taxation for dividends from high-dividend companies was introduced. This page describes the rules as of 21 December 2026. They may change again on 1 January next year, so check the National Tax Service's guidance again before you file.

## Names first

- **Securities transaction tax**: a tax on the sale amount whenever you **sell** shares, whether or not you made a profit.
- **Special tax for rural development**: a tax charged together with the transaction tax when you sell shares on the main market (KOSPI).
- **Capital gains tax**: a tax on the gain, the sale price minus the purchase price and costs.
- **Major shareholder (for tax)**: a big holder who must pay capital gains tax on listed shares: holding at least a set stake in one company (1% on KOSPI, 2% on KOSDAQ, 4% on KONEX) or at least 5 billion won of it at market value.
- **Dividend income tax and withholding**: when a dividend is paid, the company or broker takes the tax off first and pays in the rest. In Korea that's 14% income tax plus 1.4% local income tax, 15.4% in all.
- **Comprehensive taxation of financial income**: if a year's interest and dividends exceed 20 million won, they're added to your other income and taxed again at progressive rates. Up to 20 million won, withholding ends it (**separate taxation**).
- **Basic deduction and netting**: 2.5 million won a year taken off gains from overseas stocks and the like; and adding a year's gains and losses together so only the net gain is taxed.

Think of tax as three toll gates: one when you sell (transaction tax), one when a dividend comes in (dividend tax), and one when you close the year (overseas capital gains tax).

## Step by step

Follow one made-up individual investor (a small shareholder) through a year, event by event, and see where tax applies.

::: sketch
```json
{"caption": "A made-up small shareholder's taxes for one year, event by event (rates as of 2026-12-21)", "kind": "frames", "width": 920, "height": 420, "frames": [{"title": "start", "add": [{"id": "lh", "type": "text", "x": 560, "y": 48, "label": "this year's tax ledger", "tone": "mute", "size": 19}, {"id": "ll", "type": "line", "x": 560, "y": 66, "x2": 890, "y2": 66, "tone": "mute"}, {"id": "sep", "type": "line", "x": 536, "y": 30, "x2": 536, "y2": 390, "tone": "mute"}, {"id": "c0", "type": "text", "x": 36, "y": 60, "label": "what happens this year", "tone": "blue", "size": 21}, {"id": "c1", "type": "text", "x": 36, "y": 112, "label": "① sell 10 m won of KOSPI stock", "size": 20}, {"id": "c2", "type": "text", "x": 36, "y": 164, "label": "② sell 10 m won of KOSDAQ stock", "size": 20}, {"id": "c3", "type": "text", "x": 36, "y": 216, "label": "③ 1 m won domestic dividend", "size": 20}, {"id": "c4", "type": "text", "x": 36, "y": 268, "label": "④ overseas gains and losses", "size": 20}, {"id": "tl", "type": "line", "x": 560, "y": 278, "x2": 890, "y2": 278}, {"id": "tt", "type": "text", "x": 560, "y": 308, "label": "total 0 won", "size": 22}], "note": "A made-up small shareholder goes through four events in one year. The tax ledger starts at ==0 won==.", "guess": {"ask": "Selling 10 m won of KOSPI stock at no gain: the tax?", "choices": ["0 won", "20,000 won", "200,000 won"], "answer": ["20,000 won"]}}, {"title": "KOSPI sale", "remove": ["c4"], "add": [{"id": "c0", "type": "text", "x": 36, "y": 60, "label": "① KOSPI sale 10,000,000 won", "tone": "blue", "size": 21}, {"id": "c1", "type": "text", "x": 36, "y": 112, "label": "transaction tax 0.05% → 5,000", "size": 20}, {"id": "c2", "type": "text", "x": 36, "y": 164, "label": "rural special tax 0.15% → 15,000", "size": 20}, {"id": "c3", "type": "text", "x": 36, "y": 216, "label": "capital gains tax: none (small holder)", "tone": "red", "size": 20}, {"id": "i0", "type": "text", "x": 560, "y": 104, "label": "KOSPI sale 20,000", "tone": "red", "size": 20}, {"id": "tt", "type": "text", "x": 560, "y": 308, "label": "total 20,000 won", "tone": "red", "size": 22}], "note": "Sell 10 million won of KOSPI stock: 5,000 won of transaction tax plus 15,000 of rural special tax, ==20,000 won== in all. Even with a gain, a small shareholder selling on the exchange pays **no capital gains tax**.", "guess": {"ask": "And a 10 m won KOSDAQ sale?", "choices": ["5,000 won", "20,000 won", "0 won"], "answer": ["20,000 won"]}}, {"title": "KOSDAQ sale", "remove": ["c3"], "add": [{"id": "c0", "type": "text", "x": 36, "y": 60, "label": "② KOSDAQ sale 10,000,000 won", "tone": "blue", "size": 21}, {"id": "c1", "type": "text", "x": 36, "y": 112, "label": "transaction tax 0.20% → 20,000", "tone": "red", "size": 20}, {"id": "c2", "type": "text", "x": 36, "y": 164, "label": "rural special tax: none", "size": 20}, {"id": "i0", "type": "text", "x": 560, "y": 104, "label": "KOSPI sale 20,000", "size": 20}, {"id": "i1", "type": "text", "x": 560, "y": 148, "label": "KOSDAQ sale 20,000", "tone": "red", "size": 20}, {"id": "tt", "type": "text", "x": 560, "y": 308, "label": "total 40,000 won", "tone": "red", "size": 22}], "note": "KOSDAQ has only the 0.20% transaction tax: ==20,000 won==. Gain or loss, it's charged on the **sale amount**."}, {"title": "dividend paid", "add": [{"id": "c0", "type": "text", "x": 36, "y": 60, "label": "③ domestic dividend 1,000,000 won", "tone": "blue", "size": 21}, {"id": "c1", "type": "text", "x": 36, "y": 112, "label": "income tax 14% → 140,000", "size": 20}, {"id": "c2", "type": "text", "x": 36, "y": 164, "label": "local income tax 1.4% → 14,000", "size": 20}, {"id": "c3", "type": "text", "x": 36, "y": 216, "label": "paid in 846,000", "tone": "red", "size": 20}, {"id": "i1", "type": "text", "x": 560, "y": 148, "label": "KOSDAQ sale 20,000", "size": 20}, {"id": "i2", "type": "text", "x": 560, "y": 192, "label": "dividend withheld 154,000", "tone": "red", "size": 20}, {"id": "tt", "type": "text", "x": 560, "y": 308, "label": "total 194,000 won", "tone": "red", "size": 22}], "note": "When a 1-million-won dividend arrives, 15.4% comes off first: 140,000 income tax + 14,000 local income tax, so ==846,000 won== is paid in. Interest and dividends are under 20 million won this year, so that's the end of it.", "guess": {"ask": "Gains 15 m, losses 3 m: net after netting?", "choices": ["18 m won", "12 m won", "15 m won"], "answer": ["12 m won"]}}, {"title": "overseas: netting", "add": [{"id": "c0", "type": "text", "x": 36, "y": 60, "label": "④ overseas: netting", "tone": "blue", "size": 21}, {"id": "c1", "type": "text", "x": 36, "y": 112, "label": "gains 15,000,000", "size": 20}, {"id": "c2", "type": "text", "x": 36, "y": 164, "label": "losses −3,000,000", "size": 20}, {"id": "c3", "type": "text", "x": 36, "y": 216, "label": "net gain 12,000,000", "tone": "red", "size": 20}, {"id": "i2", "type": "text", "x": 560, "y": 192, "label": "dividend withheld 154,000", "size": 20}, {"id": "tt", "type": "text", "x": 560, "y": 308, "label": "total 194,000 won", "size": 22}], "note": "Overseas stocks pay capital gains tax instead of transaction tax. The year's 15 million won of gains and 3 million of losses are netted to ==12 million won==."}, {"title": "overseas: deduction", "add": [{"id": "c0", "type": "text", "x": 36, "y": 60, "label": "④ overseas: basic deduction", "tone": "blue", "size": 21}, {"id": "c1", "type": "text", "x": 36, "y": 112, "label": "net gain 12,000,000", "size": 20}, {"id": "c2", "type": "text", "x": 36, "y": 164, "label": "basic deduction −2,500,000", "size": 20}, {"id": "c3", "type": "text", "x": 36, "y": 216, "label": "taxable 9,500,000", "tone": "red", "size": 20}], "note": "2.5 million won a year comes off (the basic deduction). The taxable amount is ==9.5 million won==.", "guess": {"ask": "Taxable 9.5 m won at 20% national tax?", "choices": ["0.95 m won", "1.9 m won", "2.4 m won"], "answer": ["1.9 m won"]}}, {"title": "overseas: 20%", "add": [{"id": "c0", "type": "text", "x": 36, "y": 60, "label": "④ overseas: the rate", "tone": "blue", "size": 21}, {"id": "c1", "type": "text", "x": 36, "y": 112, "label": "taxable 9,500,000 × 20%", "size": 20}, {"id": "c2", "type": "text", "x": 36, "y": 164, "label": "capital gains tax 1,900,000", "tone": "red", "size": 20}, {"id": "c3", "type": "text", "x": 36, "y": 216, "label": "file it yourself next May", "size": 20}, {"id": "i3", "type": "text", "x": 560, "y": 236, "label": "overseas gains tax 1,900,000", "tone": "red", "size": 20}, {"id": "tt", "type": "text", "x": 560, "y": 308, "label": "total 2,094,000 won", "tone": "red", "size": 22}, {"id": "tlo", "type": "text", "x": 560, "y": 346, "label": "+ local tax on overseas gains", "tone": "mute", "size": 18}], "note": "9.5 million × 20% = ==1.9 million won== of national tax. Local income tax is filed and paid separately, and you **file it yourself** in the following May."}, {"title": "the year in short", "add": [{"id": "c0", "type": "text", "x": 36, "y": 60, "label": "the year in short", "tone": "blue", "size": 21}, {"id": "c1", "type": "text", "x": 36, "y": 112, "label": "transaction tax on every sale", "size": 20}, {"id": "c2", "type": "text", "x": 36, "y": 164, "label": "dividends arrive minus 15.4%", "size": 20}, {"id": "c3", "type": "text", "x": 36, "y": 216, "label": "only overseas gains are taxed", "size": 20}, {"id": "i3", "type": "text", "x": 560, "y": 236, "label": "overseas gains tax 1,900,000", "size": 20}], "note": "The ledger totals ==2,094,000 won==, plus the local tax on overseas gains. Transaction tax comes with every sale, dividend tax with every payout, and overseas gains tax once for the whole year."}]}
```
:::

On the left are the event and its arithmetic; on the right, the year's tax ledger as it fills up. Here's the same arithmetic in code.

```python
won = lambda x: f"{x:,.0f} won"

kospi_sell = 10_000_000                       # KOSPI shares sold (amount)
print("KOSPI sale: transaction tax", won(kospi_sell * 0.0005), "+ rural special tax", won(kospi_sell * 0.0015),
      "=", won(kospi_sell * 0.0020))
kosdaq_sell = 10_000_000                      # KOSDAQ shares sold (amount)
print("KOSDAQ sale: transaction tax", won(kosdaq_sell * 0.0020))

div = 1_000_000                               # dividend from a Korean stock
income_tax, local_tax = div * 0.14, div * 0.014
print("Korean dividend: income tax", won(income_tax), "+ local income tax", won(local_tax), "-> paid in", won(div - income_tax - local_tax))

gains, losses = 15_000_000, -3_000_000         # overseas stocks: gains and losses in the same year
base = max(gains + losses - 2_500_000, 0)      # netting, then the 2.5 million won basic deduction
print("Overseas stocks: taxable", won(base), "-> capital gains tax (20% national)", won(base * 0.20), "+ local income tax separately")
```

Output

```text
KOSPI sale: transaction tax 5,000 won + rural special tax 15,000 won = 20,000 won
KOSDAQ sale: transaction tax 20,000 won
Korean dividend: income tax 140,000 won + local income tax 14,000 won -> paid in 846,000 won
Overseas stocks: taxable 9,500,000 won -> capital gains tax (20% national) 1,900,000 won + local income tax separately
```

1. **Selling Korean listed shares**: since 1 January 2026 the transaction tax is 0.05% on KOSPI (plus the 0.15% rural special tax, 0.20% in all) and 0.20% on KOSDAQ. A small shareholder selling on the exchange pays no capital gains tax on the gain.
2. **A dividend arrives**: it comes in with 15.4% already taken off. If the year's interest and dividends total 20 million won or less, that's the end of it.
3. **Selling overseas shares**: capital gains tax instead of transaction tax. The year's gains and losses on taxable Korean shares and overseas shares are added together, 2.5 million won is taken off, and 20% national tax applies. Local income tax is filed and paid separately. You file yourself during the final-return period in May of the following year (there's no interim return).
4. **ETFs**: a trust-type ETF is a fund for tax purposes, so there's no transaction tax. Gains on Korean equity ETFs aren't taxed; for other ETFs (overseas indexes, bonds, commodities and so on), dividend income tax is withheld on the smaller of the trading gain and the rise in the tax-base price. Distributions are all dividend income.

## Why it works

- **Transaction tax is on the sale amount**: rather than taxing a small shareholder's gains on Korean listed shares, Korea has put a small tax on the trade itself. In 2025 the government explained that it was returning the rate, which had been cut on the assumption that a financial investment income tax would be introduced, to its 2023 level now that that tax was abolished.
- **The financial investment income tax was abolished**: the tax meant to pool all stock gains was scrapped by a December 2024 law change (in force 1 January 2025), and the existing capital gains tax system stayed.
- **Only overseas shares pay capital gains tax**: overseas trades carry no Korean transaction tax. Instead the gain is taxed, netted against losses, with a basic deduction.

## Where it breaks

- **When major-shareholder status is set**: it's judged by holdings at the end of the previous business year. A major shareholder owes capital gains tax even on selling one share. On 15 September 2025 the government announced it would keep the threshold at 5 billion won per company.
- **Separate taxation of dividends from high-dividend companies (from 1 January 2026)**: dividends from high-dividend companies that meet payout-ratio and dividend-growth requirements are taxed separately at rates from 14% to 30% instead of being added to comprehensive income (Restriction of Special Taxation Act, Article 104-27). The rate brackets and eligibility should be checked in the statute and NTS guidance.
- **Domestic market return account**: a law change in force from 21 April 2026 created a temporary deduction from capital gains for overseas shares sold through this account (Article 91-26). The deduction rate and deadline should be checked in official sources.
- **Overseas dividends**: tax is first taken abroad, and in Korea only the rest of the 14% after the foreign tax is withheld. Overseas dividends count toward the 20-million-won test.
- **Over 20 million won**: cross it and you must file comprehensive income tax, which can change your rate a lot.

## Check yourself

::: check
You buy 10 million won of KOSPI shares and sell them straight back at the same price (no gain). How much tax is that, and why isn't it zero?

20,000 won (5,000 transaction tax + 15,000 rural special tax). Transaction tax is charged on the sale amount, not the gain.
:::

::: check
In one year you make 2 million won on one overseas stock and lose 1 million on another. How much capital gains tax?

The net gain of 1 million won is less than the 2.5-million-won basic deduction, so the taxable amount is 0 and there's no tax. Whether you still have to file because you traded, check with the NTS guidance.
:::

::: check
In an ordinary account, how is the same 1-million-won gain taxed on a Korean equity ETF versus an overseas-index ETF?

The Korean equity ETF's trading gain isn't taxed. On the overseas-index ETF, 15.4% dividend income tax is withheld on the trading gain (or on the rise in the tax-base price, if smaller).
:::
