---
{
  "title": "Return on assets (ROA)",
  "summary": "Net income ÷ total assets: what each won of assets, funded by debt and equity together, earned in a year."
}
---
## Why bother?

A company has an ROE of 15%. Is it good at business, or just using a lot of debt?

ROE alone can't tell you. Assets bought with borrowed money are still assets the company works with. Return on assets (ROA) divides profit by **all the assets the company works with, whoever paid for them**, so it shows how well the assets are used, separately from how they were funded.

## Names first

- **Return on assets (ROA)**: net income ÷ total assets.
- **Total assets**: liabilities + equity. Everything bought with borrowed money and shareholders' money.
- **Net profit margin and asset turnover**: net income ÷ sales, and sales ÷ assets. Multiply them and you get ROA.
- **Equity multiplier (financial leverage)**: assets ÷ equity. ROE = ROA × leverage.
- **ROA on operating profit**: a variant that divides profit before interest (operating profit) by assets. It isn't swayed by interest on debt, so it is sometimes used to compare companies. Definitions vary between textbooks, so check the source's.

Think of ROA as **what a whole shop earns each year on everything in it (equipment and stock bought with your money and borrowed money)**, and ROE as **the same thing measured on your own money only**.

## Step by step

We start from the made-up company **Gana Electronics** (sales 250, operating profit 30, net income 25, assets 350, liabilities 150, equity 200, in billions of won). First we find ROA and split it into two pieces; then we apply two events, each one separately from the starting state.

::: sketch
```json
{"caption": "Gana Electronics (made-up): assets (left), the money that funded them (right), and ROA/ROE (billions of won)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Assets and funding", "add": [{"id": "assets", "type": "box", "x": 18, "y": 70, "w": 122, "h": 300, "label": "assets 350", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "liab", "type": "box", "x": 148, "y": 70, "w": 122, "h": 128.6, "label": "debt 150", "fill": "hachure", "size": 18}, {"id": "eq", "type": "box", "x": 148, "y": 198.6, "w": 122, "h": 171.4, "label": "equity 200", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "ni", "type": "text", "x": 280, "y": 40, "label": "net income 25", "size": 22}], "note": "Gana Electronics has assets of 350. They were paid for with debt of 150 and equity of 200. The two bars are the same height: ==assets = liabilities + equity==. Net income for the year is 25.", "guess": {"ask": "Net income 25, assets 350. ROA?", "choices": ["7.14%", "10.00%", "12.50%"], "answer": ["7.14%"]}}, {"title": "ROA and ROE", "add": [{"id": "roa", "type": "text", "x": 280, "y": 92, "label": "ROA = 25 ÷ 350 = 7.14%", "tone": "red", "size": 21}, {"id": "roe", "type": "text", "x": 280, "y": 134, "label": "ROE = 25 ÷ 200 = 12.50%", "tone": "red", "size": 21}], "note": "Net income over all the assets gives ==ROA of 7.14%==; over equity (the shareholders' piece) alone, **ROE of 12.50%**. ROE divides by less, so it always comes out higher than ROA (if there is any debt)."}, {"title": "ROA in two pieces", "add": [{"id": "roa", "type": "text", "x": 280, "y": 92, "label": "ROA = 25 ÷ 350 = 7.14%", "tone": "blue", "size": 21}, {"id": "roe", "type": "text", "x": 280, "y": 134, "label": "ROE = 25 ÷ 200 = 12.50%", "size": 21}, {"id": "x1", "type": "text", "x": 280, "y": 192, "label": "margin 10.00%", "tone": "red", "size": 21}, {"id": "x2", "type": "text", "x": 280, "y": 226, "label": "× turnover 0.7143 = 7.14%", "tone": "red", "size": 21}, {"id": "x3", "type": "text", "x": 280, "y": 276, "label": "ROE = ROA × 1.75", "size": 21}], "note": "ROA splits into two pieces: the margin kept from each won of sales, 10%, times the sales each won of assets makes (turnover 0.7143) = 7.14%. ROE is ROA times ==leverage of 1.75== (350 ÷ 200).", "guess": {"ask": "Borrow 50 bn to buy back shares. ROE?", "choices": ["goes up", "stays", "goes down"], "answer": ["goes up"]}}, {"title": "Borrow 50 bn to buy back", "add": [{"id": "liab", "type": "box", "x": 148, "y": 70, "w": 122, "h": 171.4, "label": "debt 200", "tone": "red", "fill": "hachure", "size": 18}, {"id": "eq", "type": "box", "x": 148, "y": 241.4, "w": 122, "h": 128.6, "label": "equity 150", "tone": "red", "fill": "hachure", "size": 18}, {"id": "ni", "type": "text", "x": 280, "y": 40, "label": "net income 23", "tone": "red", "size": 22}, {"id": "roa", "type": "text", "x": 280, "y": 92, "label": "ROA = 23 ÷ 350 = 6.57%", "tone": "red", "size": 21}, {"id": "roe", "type": "text", "x": 280, "y": 134, "label": "ROE = 23 ÷ 150 = 15.33%", "tone": "red", "size": 21}, {"id": "x1", "type": "text", "x": 280, "y": 192, "label": "ROA goes down,", "tone": "red", "size": 21}, {"id": "x2", "type": "text", "x": 280, "y": 226, "label": "ROE goes up", "tone": "red", "size": 21}, {"id": "x3", "type": "text", "x": 280, "y": 276, "label": "ROE = ROA × 2.3333", "size": 21}, {"id": "x4", "type": "text", "x": 280, "y": 320, "label": "operating-profit ROA 8.57%", "tone": "blue", "size": 21}], "note": "From the start, borrow 50 to buy back and cancel shares: assets are unchanged, debt becomes 200 and equity 150. After-tax interest of 2 cuts net income to 23, so ==ROA falls to 6.57%== while **ROE rises to 15.33%**. The business is the same; only the numbers moved.", "guess": {"ask": "Take out the one-off gain of 4. ROA?", "choices": ["5.00%", "6.00%", "7.14%"], "answer": ["6.00%"]}}, {"title": "Without the one-off", "remove": ["x3", "x4"], "add": [{"id": "liab", "type": "box", "x": 148, "y": 70, "w": 122, "h": 128.6, "label": "debt 150", "fill": "hachure", "size": 18}, {"id": "eq", "type": "box", "x": 148, "y": 198.6, "w": 122, "h": 171.4, "label": "equity 200", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "ni", "type": "text", "x": 280, "y": 40, "label": "net income 21", "tone": "red", "size": 22}, {"id": "roa", "type": "text", "x": 280, "y": 92, "label": "ROA = 21 ÷ 350 = 6.00%", "tone": "red", "size": 21}, {"id": "roe", "type": "text", "x": 280, "y": 134, "label": "ROE = 21 ÷ 200 = 10.50%", "tone": "red", "size": 21}, {"id": "x1", "type": "text", "x": 280, "y": 192, "label": "without the one-off 4", "tone": "red", "size": 21}, {"id": "x2", "type": "text", "x": 280, "y": 226, "label": "both ROA and ROE fall", "tone": "red", "size": 21}], "note": "Back at the start, take out the one-off land gain (4 after tax): net income is 21, giving ==ROA 6.00% and ROE 10.50%==. That is closer to what the company can repeat every year."}]}
```
:::

The left bar is assets; the right bar is the money that paid for them (debt on top, equity below). The two bars are always the same height. Red marks what this event changed.

```python
def ratios(ni, op, sales, assets, equity):
    return (f"ROA {ni / assets:.2%} = margin {ni / sales:.2%} x turnover {sales / assets:.4f}"
            f" | on operating profit {op / assets:.2%} | ROE {ni / equity:.2%} = ROA x {assets / equity:.4f}")

print("start         :", ratios(25, 30, 250, 350, 200))   # Gana Electronics (made-up), billions of won
print("borrow 50, buy:", ratios(23, 30, 250, 350, 150))   # after-tax interest of 2
print("no one-off    :", ratios(21, 30, 250, 350, 200))   # without the land gain (4 after tax)
```

Output

```text
start         : ROA 7.14% = margin 10.00% x turnover 0.7143 | on operating profit 8.57% | ROE 12.50% = ROA x 1.7500
borrow 50, buy: ROA 6.57% = margin 9.20% x turnover 0.7143 | on operating profit 8.57% | ROE 15.33% = ROA x 2.3333
no one-off    : ROA 6.00% = margin 8.40% x turnover 0.7143 | on operating profit 8.57% | ROE 10.50% = ROA x 1.7500
```

## Why it works

1. Assets are funded by liabilities and equity. Divide by all the assets and "who put up the money" drops out of the denominator.
2. Borrowing more to buy back shares leaves the factory and the sales untouched, so the assets earn just as much. Only the interest cost (lower net income) and the shareholders' piece (lower equity) change.
3. So **ROE going up while ROA goes down** signals "the funding changed, not the business".
4. ROA on net income already has interest taken out, so it reads a little lower the more debt there is. Use the operating-profit version when you want to remove that too.

## Where it breaks

- **Banks and insurers**: most of their assets are financial assets funded by deposits or premiums, so their ROA is normally far lower than a manufacturer's. Compare only within an industry.
- **Asset-light companies**: firms like software makers, with few factories and intangible assets that don't appear on the books, show high ROA. Partly that's because the book assets miss resources they really use.
- **Average or year-end assets**: in a year with a big acquisition or sale, opening and closing assets differ a lot, so ROA changes with which one you divide by.
- **Cash-rich companies**: idle cash counts as an asset but earns little beyond interest, which pulls ROA down. The business itself may be more profitable than ROA suggests.

## Check yourself

::: check
ROE rose from 10% to 14%, while ROA fell from 6% to 5.6%. What most likely happened?

Leverage (assets ÷ equity) grew from 10 ÷ 6 ≈ 1.67 to 14 ÷ 5.6 = 2.5. The company borrowed more and shrank equity (a buyback, say) or bought assets with debt, and the extra interest nudged ROA down.
:::

::: check
Work it out without looking: sales 250, net income 25, assets 350. What are ROA and its two pieces?

ROA = 25 ÷ 350 ≈ 7.14%. Margin is 25 ÷ 250 = 10%, turnover 250 ÷ 350 ≈ 0.714, and 10% × 0.714 ≈ 7.14%.
:::

::: check
Explain in your own words why ROA on operating profit stays at 8.57% after borrowing to buy back shares.

Operating profit is earned before interest, so more debt leaves it at 30. Assets stay at 350 too (the borrowed money came in and went straight out on the buyback), so the ratio doesn't move.
:::
