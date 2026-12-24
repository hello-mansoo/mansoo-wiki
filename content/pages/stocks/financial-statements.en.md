---
{
  "title": "The three financial statements",
  "summary": "Three tables: a year's results (income), what is owned and owed at one moment (balance), and the cash that really moved (cash flow)."
}
---
## Why bother?

A company says it made a big profit this year, yet it is borrowing because it is short of cash. How can that be?

Ratios such as EPS, P/E, P/B and ROE are all made by dividing or multiplying numbers from the financial statements. If you don't know **which table and which line** a number came from, you can't explain why the same ratio differs from site to site, or why a profitable company runs short of cash. The statements record "what happened during the year, and what is left now because of it" from three directions.

## Names first

- **Income statement**: what was earned (revenue) and spent (expenses) over a **period** such as a year, and the profit in between. Korean IFRS filings call it the statement of comprehensive income.
- **Balance sheet (statement of financial position)**: what is owned (assets), what is owed (liabilities) and the difference (equity) at **one moment**, such as year end.
- **Cash flow statement**: the cash that actually came in and went out during the period, split into operating, investing and financing.
- **Accounting equation**: assets = liabilities + equity. The books are kept so that it always holds.
- **Accrual basis**: revenue and expenses are recorded when the transaction happens, even before any cash moves. This is why profit and cash differ.
- **Depreciation**: the cost of a machine or building spread as an expense over the years it is used. No cash leaves in those years.
- **Consolidated financial statements**: statements that add subsidiaries in as if they were one company.

Think of the income statement as **a month's household budget**, the balance sheet as **your bank balance and loan balance on the last day of the month**, and the cash flow statement as **the list of deposits and withdrawals**.

## Step by step

We follow one year of the made-up company **Gana Electronics** (in billions of won). At the start, we know only opening equity of 185 and opening cash of 24. What happens during the year is written into the three tables in turn.

::: sketch
```json
{"caption": "One year of Gana Electronics (made-up) written into the three statements (billions of won)", "kind": "frames", "width": 640, "height": 370, "frames": [{"title": "Opening", "add": [{"id": "h0", "type": "text", "x": 20, "y": 32, "label": "income (1 year)", "size": 19}, {"id": "u0", "type": "line", "x": 20, "y": 52, "x2": 210, "y2": 52, "tone": "gray"}, {"id": "h1", "type": "text", "x": 226, "y": 32, "label": "balance (year end)", "size": 19}, {"id": "u1", "type": "line", "x": 226, "y": 52, "x2": 416, "y2": 52, "tone": "gray"}, {"id": "h2", "type": "text", "x": 432, "y": 32, "label": "cash flow (1 year)", "size": 19}, {"id": "u2", "type": "line", "x": 432, "y": 52, "x2": 622, "y2": 52, "tone": "gray"}, {"id": "bs1", "type": "text", "x": 226, "y": 86, "label": "opening equity 185", "size": 18}, {"id": "cf1", "type": "text", "x": 432, "y": 86, "label": "opening cash 24", "size": 18}, {"id": "empty", "type": "text", "x": 20, "y": 86, "label": "still empty", "tone": "gray", "size": 18}], "note": "At the start of the year we only know opening equity, 185, and opening cash, 24. The income statement records a whole year, so it is still empty.", "guess": {"ask": "Sales 250 minus cost of sales 175 and SG&A 45. Operating profit?", "choices": ["30", "75", "205"], "answer": ["30"]}}, {"title": "Sales → operating profit", "remove": ["empty"], "add": [{"id": "is1", "type": "text", "x": 20, "y": 86, "label": "sales 250", "tone": "red", "size": 18}, {"id": "is2", "type": "text", "x": 20, "y": 117, "label": "cost of sales −175", "tone": "red", "size": 18}, {"id": "is3", "type": "text", "x": 20, "y": 148, "label": "SG&A −45", "tone": "red", "size": 18}, {"id": "is4", "type": "text", "x": 20, "y": 179, "label": "operating profit 30", "tone": "red", "size": 18}], "note": "The company sold 250 worth over the year. Take away the cost of making it, 175, and selling and admin costs, 45: ==operating profit is 30==. That is what the core business earned."}, {"title": "→ Net income", "add": [{"id": "is1", "type": "text", "x": 20, "y": 86, "label": "sales 250", "size": 18}, {"id": "is2", "type": "text", "x": 20, "y": 117, "label": "cost of sales −175", "size": 18}, {"id": "is3", "type": "text", "x": 20, "y": 148, "label": "SG&A −45", "size": 18}, {"id": "is4", "type": "text", "x": 20, "y": 179, "label": "operating profit 30", "tone": "blue", "size": 18}, {"id": "is5", "type": "text", "x": 20, "y": 210, "label": "interest −4, +1", "tone": "red", "size": 18}, {"id": "is6", "type": "text", "x": 20, "y": 241, "label": "land sale +5", "tone": "red", "size": 18}, {"id": "is7", "type": "text", "x": 20, "y": 272, "label": "tax −7", "tone": "red", "size": 18}, {"id": "is8", "type": "text", "x": 20, "y": 303, "label": "net income 25", "tone": "red", "size": 18}], "note": "It paid 4 of interest and received 1. Selling land brought a one-off gain of 5, and it paid 7 of tax. ==Net income, the shareholders' piece, is 25==.", "guess": {"ask": "Opening equity 185, net income 25, dividends 10. Closing equity?", "choices": ["185", "200", "210"], "answer": ["200"]}}, {"title": "Into the balance sheet", "add": [{"id": "is5", "type": "text", "x": 20, "y": 210, "label": "interest −4, +1", "size": 18}, {"id": "is6", "type": "text", "x": 20, "y": 241, "label": "land sale +5", "size": 18}, {"id": "is7", "type": "text", "x": 20, "y": 272, "label": "tax −7", "size": 18}, {"id": "is8", "type": "text", "x": 20, "y": 303, "label": "net income 25", "tone": "blue", "size": 18}, {"id": "bs2", "type": "text", "x": 226, "y": 117, "label": "+ net income 25", "tone": "red", "size": 18}, {"id": "bs3", "type": "text", "x": 226, "y": 148, "label": "− dividends 10", "tone": "red", "size": 18}, {"id": "bs4", "type": "text", "x": 226, "y": 179, "label": "closing equity 200", "tone": "red", "size": 18}, {"id": "bs5", "type": "text", "x": 226, "y": 210, "label": "liabilities 150", "tone": "red", "size": 18}, {"id": "bs6", "type": "text", "x": 226, "y": 241, "label": "assets 350", "tone": "red", "size": 18}, {"id": "bs7", "type": "text", "x": 226, "y": 272, "label": "= liabilities + equity", "tone": "red", "size": 18}], "note": "Net income of 25 is added to equity and dividends of 10 leave it. Closing equity is **200**. Add liabilities of 150 and you get exactly the assets, 350 (assets = liabilities + equity).", "guess": {"ask": "Will operating cash flow be more or less than net income of 25?", "choices": ["more", "the same", "less"], "answer": ["more"]}}, {"title": "Into operating cash", "add": [{"id": "bs2", "type": "text", "x": 226, "y": 117, "label": "+ net income 25", "size": 18}, {"id": "bs3", "type": "text", "x": 226, "y": 148, "label": "− dividends 10", "size": 18}, {"id": "bs4", "type": "text", "x": 226, "y": 179, "label": "closing equity 200", "tone": "blue", "size": 18}, {"id": "bs5", "type": "text", "x": 226, "y": 210, "label": "liabilities 150", "size": 18}, {"id": "bs6", "type": "text", "x": 226, "y": 241, "label": "assets 350", "size": 18}, {"id": "bs7", "type": "text", "x": 226, "y": 272, "label": "= liabilities + equity", "size": 18}, {"id": "cf2", "type": "text", "x": 432, "y": 117, "label": "net income 25", "tone": "red", "size": 18}, {"id": "cf3", "type": "text", "x": 432, "y": 148, "label": "+ depreciation 10", "tone": "red", "size": 18}, {"id": "cf4", "type": "text", "x": 432, "y": 179, "label": "− land gain 5", "tone": "red", "size": 18}, {"id": "cf5", "type": "text", "x": 432, "y": 210, "label": "− working cap. 2", "tone": "red", "size": 18}, {"id": "cf6", "type": "text", "x": 432, "y": 241, "label": "= operating +28", "tone": "red", "size": 18}], "note": "Cash isn't net income. Add back depreciation, 10, which spent no cash; take out the land gain, 5, which is counted under investing; take out 2 tied up in receivables and stock. ==Operating cash flow is +28==.", "guess": {"ask": "Investing −7, financing −15. Closing cash?", "choices": ["24", "30", "52"], "answer": ["30"]}}, {"title": "Closing cash", "add": [{"id": "cf2", "type": "text", "x": 432, "y": 117, "label": "net income 25", "size": 18}, {"id": "cf3", "type": "text", "x": 432, "y": 148, "label": "+ depreciation 10", "size": 18}, {"id": "cf4", "type": "text", "x": 432, "y": 179, "label": "− land gain 5", "size": 18}, {"id": "cf5", "type": "text", "x": 432, "y": 210, "label": "− working cap. 2", "size": 18}, {"id": "cf6", "type": "text", "x": 432, "y": 241, "label": "= operating +28", "tone": "blue", "size": 18}, {"id": "cf7", "type": "text", "x": 432, "y": 272, "label": "investing −7", "tone": "red", "size": 18}, {"id": "cf8", "type": "text", "x": 432, "y": 303, "label": "financing −15", "tone": "red", "size": 18}, {"id": "cf9", "type": "text", "x": 432, "y": 334, "label": "closing cash 30", "tone": "red", "size": 18}], "note": "It spent 15 on equipment and sold land for 8: investing −7. Dividends of 10 and a loan repayment of 5: financing −15. 24 + 28 − 7 − 15 = ==closing cash of 30==."}]}
```
:::

Red marks the lines written in this step. Follow how net income of 25 on the income statement carries over unchanged into the balance sheet and the cash flow statement.

```python
sales, cogs, sga = 250, 175, 45                   # Gana Electronics (made-up), one year, billions of won
op_income = sales - cogs - sga                    # operating profit
interest_exp, interest_inc, land_gain = 4, 1, 5
pretax = op_income - interest_exp + interest_inc + land_gain
tax = 7
net_income = pretax - tax

equity_begin, dividends = 185, 10
equity_end = equity_begin + net_income - dividends
assets_end, liabilities_end = 350, 150

dep, wc_increase = 10, 2
cfo = net_income + dep - land_gain - wc_increase  # operating activities
cfi = -15 + 8                                     # investing: equipment bought, land sold
cff = -dividends - 5                              # financing: dividends, loan repaid
cash_begin = 24
cash_end = cash_begin + cfo + cfi + cff

print("operating profit", op_income, "| pretax", pretax, "| net income", net_income)
print("equity: opening", equity_begin, "+ net income", net_income, "- dividends", dividends, "=", equity_end)
print("assets = liabilities + equity ?", assets_end, "=", liabilities_end, "+", equity_end, "->", assets_end == liabilities_end + equity_end)
print("cash: opening", cash_begin, "+ operating", cfo, "+ investing", cfi, "+ financing", cff, "=", cash_end)
print("net income", net_income, "vs operating cash flow", cfo, "(gap", cfo - net_income, ")")
```

Output

```text
operating profit 30 | pretax 32 | net income 25
equity: opening 185 + net income 25 - dividends 10 = 200
assets = liabilities + equity ? 350 = 150 + 200 -> True
cash: opening 24 + operating 28 + investing -7 + financing -15 = 30
net income 25 vs operating cash flow 28 (gap 3 )
```

## Why it works

1. The income statement is a **flow** over a period; the balance sheet is a **balance** at a moment. For a bank account, that's the transaction list and the balance.
2. Flows change balances. That's why net income feeds equity and the change in cash feeds the cash balance. If these links break, something in the books is wrong.
3. Because of the accrual basis, profit and cash differ. A machine isn't expensed all at once in the year it is bought but spread over several years (depreciation). A sale on credit is profit but not yet cash. The cash flow statement undoes these differences to show "real cash".

## Where it breaks

- **One-off items**: the 5 billion land gain won't come back next year. Looking only at net income makes the company's repeatable earning power look bigger than it is.
- **Accounting choices**: the depreciation period, or whether development costs are expensed or capitalized, changes profit and equity for the very same company.
- **Consolidated vs separate**: consolidated figures with subsidiaries differ from the parent's own separate figures. Ratios usually use the consolidated share belonging to the parent's owners.
- **The rules change**: the international standard IFRS 18 replaces IAS 1 for annual periods starting on or after January 1, 2027, and defines subtotals such as operating profit in the income statement. How and when Korean standards apply it needs checking with the Korea Accounting Standards Board.

## Check yourself

::: check
Net income is 25 but operating cash flow is 28. Explain why with three items.

Add back depreciation of 10, an expense that spent no cash; take out the land gain of 5, which is counted under investing; take out the 2 tied up in more receivables and inventory. 25 + 10 − 5 − 2 = 28.
:::

::: check
Without looking, write the "opening equity → closing equity" formula again. If dividends doubled, what would closing equity be?

Closing equity = opening equity + net income − dividends. With dividends of 20: 185 + 25 − 20 = 190.
:::

::: check
Using the words "accrual basis", explain in your own words how a company can show a profit and still run short of cash.

The accrual basis records revenue and expenses when the transaction happens, before cash moves. Sell a lot on credit and profit looks big while the money hasn't arrived; buy equipment and the cash leaves at once while the expense is spread over years. So profit and cash can drift far apart.
:::
