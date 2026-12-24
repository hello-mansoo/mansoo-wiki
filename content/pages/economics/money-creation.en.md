---
{
  "title": "How money is created",
  "summary": "Money appears when a bank lends and writes a new deposit into the borrower's account, and disappears when the loan is repaid."
}
---
## Why bother?

Who makes the money we use? It's easy to assume "the central bank prints it".

But your salary arriving, your card bill going out, a transfer to a friend: most of that money isn't banknotes. It's **numbers written in bank accounts (deposits)**. If you don't know where those numbers first come from, some questions have no answer. Why do house prices and consumer prices rise together when lending grows? Why does the central bank set an interest rate instead of an amount of money? Why does the economy cool when everyone is paying debts down?

This page follows the books of two banks, event by event, and watches **the moment money appears and the moment it disappears**.

## Names first

- **Balance sheet**: a table, at one moment, of what you own (assets), what you owe (liabilities) and the difference (equity). It always holds that **assets = liabilities + equity**. The simple layout with assets on the left and liabilities and equity on the right is called a T-account.
- **Deposit**: an asset for the customer, but for the bank a debt it owes the customer, so a liability. Deposits are the money people pay with.
- **Loan**: for the bank, money a customer owes it, so an asset.
- **Reserves**: money banks keep at the central bank. Banks use it to settle payments with each other. Ordinary people can't use it.
- **Base money**: money the central bank creates directly: cash and reserves.
- **Broad money**: the money people and firms hold: cash plus bank deposits and similar. In Bank of Korea statistics, M2 is the usual measure.
- **Credit creation**: a bank creating deposits, and so money, as it lends.
- **Interbank market**: where banks lend each other reserves for a day or two. In Korea the call market is the main one.
- **Reserve ratio**: the share of deposits a bank keeps as reserves. The textbook story further down uses it.

A bank's books are like a **balance scale**. Put 20 on one pan and you must put 20 on the other to keep it level. The moment a bank lends, the same number goes onto both pans at once.

## Where we start

Two banks, A and B. Units are ₩100 million, and we assume there's no cash.

| Bank | Reserves | Loans | Deposits | Equity |
|---|---|---|---|---|
| A | 30 | 70 | 95 | 5 |
| B | 30 | 70 | 95 | 5 |

- Money people hold (total deposits): **190**
- Total reserves: **60**

Chulsoo banks with A; Younghee's shop banks with B.

## Step by step

Two rules. **Every transaction is written on both sides of the books at once, for the same amount. A transfer inside one bank only changes whose deposit it is; a payment to another bank moves reserves along with it.**

::: sketch
```json
{"caption": "The books of banks A and B (T-accounts): a loan creates deposits, a repayment removes them", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "start", "add": [{"id": "tA", "type": "text", "x": 28, "y": 100, "label": "Bank A", "size": 22}, {"id": "haA", "type": "text", "x": 34, "y": 140, "label": "assets", "tone": "mute", "size": 18}, {"id": "hlA", "type": "text", "x": 177, "y": 140, "label": "liab. + equity", "tone": "mute", "size": 18}, {"id": "hzA", "type": "line", "x": 26, "y": 158, "x2": 304, "y2": 158}, {"id": "vtA", "type": "line", "x": 165, "y": 122, "x2": 165, "y2": 300}, {"id": "bzA", "type": "line", "x": 26, "y": 282, "x2": 304, "y2": 282}, {"id": "resA", "type": "text", "x": 34, "y": 182, "label": "reserves 30", "size": 19}, {"id": "loanA", "type": "text", "x": 34, "y": 220, "label": "loans 70", "size": 19}, {"id": "s0A", "type": "text", "x": 34, "y": 302, "label": "total 100", "tone": "mute", "size": 18}, {"id": "depA", "type": "text", "x": 175, "y": 182, "label": "deposits 95", "size": 19}, {"id": "eqA", "type": "text", "x": 175, "y": 258, "label": "equity 5", "size": 19}, {"id": "s1A", "type": "text", "x": 179, "y": 302, "label": "total 100", "tone": "mute", "size": 18}, {"id": "tB", "type": "text", "x": 338, "y": 100, "label": "Bank B", "size": 22}, {"id": "haB", "type": "text", "x": 344, "y": 140, "label": "assets", "tone": "mute", "size": 18}, {"id": "hlB", "type": "text", "x": 487, "y": 140, "label": "liab. + equity", "tone": "mute", "size": 18}, {"id": "hzB", "type": "line", "x": 336, "y": 158, "x2": 614, "y2": 158}, {"id": "vtB", "type": "line", "x": 475, "y": 122, "x2": 475, "y2": 300}, {"id": "bzB", "type": "line", "x": 336, "y": 282, "x2": 614, "y2": 282}, {"id": "resB", "type": "text", "x": 344, "y": 182, "label": "reserves 30", "size": 19}, {"id": "loanB", "type": "text", "x": 344, "y": 220, "label": "loans 70", "size": 19}, {"id": "s0B", "type": "text", "x": 344, "y": 302, "label": "total 100", "tone": "mute", "size": 18}, {"id": "depB", "type": "text", "x": 485, "y": 182, "label": "deposits 95", "size": 19}, {"id": "eqB", "type": "text", "x": 485, "y": 258, "label": "equity 5", "size": 19}, {"id": "s1B", "type": "text", "x": 489, "y": 302, "label": "total 100", "tone": "mute", "size": 18}, {"id": "money", "type": "text", "x": 24, "y": 28, "label": "money (deposits) 190", "size": 20}, {"id": "resv", "type": "text", "x": 360, "y": 28, "label": "reserves 60", "size": 20}], "note": "The books of two banks (units of ₩100 million). The left column is **assets**, the right is **liabilities and equity**, and the two totals are always equal. The money people pay with is ==total deposits, 190==.", "guess": {"ask": "If A lends Chulsoo 20, total deposits become…", "choices": ["170", "190", "210"], "answer": ["210"]}}, {"title": "A lends Chulsoo 20", "add": [{"id": "loanA", "type": "text", "x": 34, "y": 220, "label": "loans 90", "tone": "red", "size": 19}, {"id": "s0A", "type": "text", "x": 34, "y": 302, "label": "total 120", "tone": "red", "size": 18}, {"id": "depA", "type": "text", "x": 175, "y": 182, "label": "deposits 115", "tone": "red", "size": 19}, {"id": "s1A", "type": "text", "x": 179, "y": 302, "label": "total 120", "tone": "red", "size": 18}, {"id": "money", "type": "text", "x": 24, "y": 28, "label": "money (deposits) 210", "tone": "red", "size": 20}], "note": "A takes nothing out of a vault. It writes on both sides at once: **loans +20** in assets (what Chulsoo owes), **deposits +20** in liabilities (Chulsoo's account). Nobody's deposit shrank, yet ==money grew by 20==.", "guess": {"ask": "Chulsoo pays 20 to another bank's customer. Total deposits?", "choices": ["190", "210", "230"], "answer": ["210"]}}, {"title": "Chulsoo pays Younghee (bank B) 20", "add": [{"id": "resA", "type": "text", "x": 34, "y": 182, "label": "reserves 10", "tone": "red", "size": 19}, {"id": "loanA", "type": "text", "x": 34, "y": 220, "label": "loans 90", "size": 19}, {"id": "s0A", "type": "text", "x": 34, "y": 302, "label": "total 100", "tone": "red", "size": 18}, {"id": "depA", "type": "text", "x": 175, "y": 182, "label": "deposits 95", "tone": "red", "size": 19}, {"id": "s1A", "type": "text", "x": 179, "y": 302, "label": "total 100", "tone": "red", "size": 18}, {"id": "resB", "type": "text", "x": 344, "y": 182, "label": "reserves 50", "tone": "red", "size": 19}, {"id": "s0B", "type": "text", "x": 344, "y": 302, "label": "total 120", "tone": "red", "size": 18}, {"id": "depB", "type": "text", "x": 485, "y": 182, "label": "deposits 115", "tone": "red", "size": 19}, {"id": "s1B", "type": "text", "x": 489, "y": 302, "label": "total 120", "tone": "red", "size": 18}, {"id": "money", "type": "text", "x": 24, "y": 28, "label": "money (deposits) 210", "size": 20}, {"id": "flow", "type": "arrow", "x": 185, "y": 352, "x2": 455, "y2": 352, "label": "Chulsoo → Younghee 20", "tone": "blue", "size": 18}], "note": "Chulsoo sends 20 to Younghee's shop, a customer of bank B. The deposit moves from A to B, and to settle between banks **20 of reserves move too**. ==Total deposits are still 210==."}, {"title": "A borrows 10 reserves from B", "add": [{"id": "resA", "type": "text", "x": 34, "y": 182, "label": "reserves 20", "tone": "red", "size": 19}, {"id": "lentA", "type": "text", "x": 34, "y": 258, "label": "lent 0", "size": 19}, {"id": "s0A", "type": "text", "x": 34, "y": 302, "label": "total 110", "tone": "red", "size": 18}, {"id": "depA", "type": "text", "x": 175, "y": 182, "label": "deposits 95", "size": 19}, {"id": "borrA", "type": "text", "x": 175, "y": 220, "label": "borrowed 10", "tone": "red", "size": 19}, {"id": "s1A", "type": "text", "x": 179, "y": 302, "label": "total 110", "tone": "red", "size": 18}, {"id": "resB", "type": "text", "x": 344, "y": 182, "label": "reserves 40", "tone": "red", "size": 19}, {"id": "lentB", "type": "text", "x": 344, "y": 258, "label": "lent 10", "tone": "red", "size": 19}, {"id": "s0B", "type": "text", "x": 344, "y": 302, "label": "total 120", "tone": "mute", "size": 18}, {"id": "depB", "type": "text", "x": 485, "y": 182, "label": "deposits 115", "size": 19}, {"id": "borrB", "type": "text", "x": 485, "y": 220, "label": "borrowed 0", "size": 19}, {"id": "s1B", "type": "text", "x": 489, "y": 302, "label": "total 120", "tone": "mute", "size": 18}, {"id": "flow", "type": "arrow", "x": 455, "y": 352, "x2": 185, "y2": 352, "label": "lends 10 reserves", "tone": "blue", "size": 18}], "note": "A's reserves fell to 10, so it **borrows 10 of reserves overnight** from B (borrowed 10, lent 10). The interest it pays is the interbank rate, which the central bank keeps ==near the policy rate==."}, {"title": "Younghee's shop pays Chulsoo 20", "add": [{"id": "resA", "type": "text", "x": 34, "y": 182, "label": "reserves 40", "tone": "red", "size": 19}, {"id": "s0A", "type": "text", "x": 34, "y": 302, "label": "total 130", "tone": "red", "size": 18}, {"id": "depA", "type": "text", "x": 175, "y": 182, "label": "deposits 115", "tone": "red", "size": 19}, {"id": "borrA", "type": "text", "x": 175, "y": 220, "label": "borrowed 10", "size": 19}, {"id": "s1A", "type": "text", "x": 179, "y": 302, "label": "total 130", "tone": "red", "size": 18}, {"id": "resB", "type": "text", "x": 344, "y": 182, "label": "reserves 20", "tone": "red", "size": 19}, {"id": "lentB", "type": "text", "x": 344, "y": 258, "label": "lent 10", "size": 19}, {"id": "s0B", "type": "text", "x": 344, "y": 302, "label": "total 100", "tone": "red", "size": 18}, {"id": "depB", "type": "text", "x": 485, "y": 182, "label": "deposits 95", "tone": "red", "size": 19}, {"id": "s1B", "type": "text", "x": 489, "y": 302, "label": "total 100", "tone": "red", "size": 18}, {"id": "flow", "type": "arrow", "x": 455, "y": 352, "x2": 185, "y2": 352, "label": "Younghee's shop → Chulsoo 20", "tone": "blue", "size": 18}], "note": "Younghee's shop pays Chulsoo 20 for a job. This time **deposits and reserves of 20** move from B to A. Total deposits stay 210.", "guess": {"ask": "Chulsoo repays the 20. Total deposits?", "choices": ["190", "210", "230"], "answer": ["190"]}}, {"title": "Chulsoo repays the 20", "remove": ["flow"], "add": [{"id": "resA", "type": "text", "x": 34, "y": 182, "label": "reserves 40", "size": 19}, {"id": "loanA", "type": "text", "x": 34, "y": 220, "label": "loans 70", "tone": "red", "size": 19}, {"id": "s0A", "type": "text", "x": 34, "y": 302, "label": "total 110", "tone": "red", "size": 18}, {"id": "depA", "type": "text", "x": 175, "y": 182, "label": "deposits 95", "tone": "red", "size": 19}, {"id": "s1A", "type": "text", "x": 179, "y": 302, "label": "total 110", "tone": "red", "size": 18}, {"id": "resB", "type": "text", "x": 344, "y": 182, "label": "reserves 20", "size": 19}, {"id": "s0B", "type": "text", "x": 344, "y": 302, "label": "total 100", "tone": "mute", "size": 18}, {"id": "depB", "type": "text", "x": 485, "y": 182, "label": "deposits 95", "size": 19}, {"id": "s1B", "type": "text", "x": 489, "y": 302, "label": "total 100", "tone": "mute", "size": 18}, {"id": "money", "type": "text", "x": 24, "y": 28, "label": "money (deposits) 190", "tone": "red", "size": 20}], "note": "Chulsoo uses the 20 to repay. A's **loans −20** and **deposits −20** are erased together. Nothing piles up in a vault: two numbers vanish at once, and ==total deposits go back to 190==."}, {"title": "summary", "add": [{"id": "loanA", "type": "text", "x": 34, "y": 220, "label": "loans 70", "size": 19}, {"id": "s0A", "type": "text", "x": 34, "y": 302, "label": "total 110", "tone": "mute", "size": 18}, {"id": "depA", "type": "text", "x": 175, "y": 182, "label": "deposits 95", "size": 19}, {"id": "s1A", "type": "text", "x": 179, "y": 302, "label": "total 110", "tone": "mute", "size": 18}, {"id": "money", "type": "text", "x": 24, "y": 28, "label": "money (deposits) 190", "size": 20}, {"id": "resv", "type": "text", "x": 360, "y": 28, "label": "reserves 60", "tone": "blue", "size": 20}, {"id": "trail", "type": "text", "x": 24, "y": 352, "label": "deposits: 190 → 210 → 210 → 210 → 210 → 190", "tone": "blue", "size": 20}], "note": "Money (total deposits) appeared with the loan and disappeared with the repayment. **Total reserves stayed 60 the whole time.** Reserves only moved to settle between banks; they didn't set the amount of money."}]}
```
:::

In each bank the left column is assets and the right column is liabilities and equity; check that the two "total" lines always match. Red numbers changed in this event, and the blue arrow shows deposits and reserves moving between banks.

Let's run the same events in code and check at every step that the books balance (assets = liabilities + equity).

```python
banks = {
    "A": {"reserves": 30, "loans": 70, "lent": 0, "deposits": 95, "borrowed": 0, "equity": 5},
    "B": {"reserves": 30, "loans": 70, "lent": 0, "deposits": 95, "borrowed": 0, "equity": 5},
}

def show(event):
    money = sum(b["deposits"] for b in banks.values())
    reserves = sum(b["reserves"] for b in banks.values())
    balanced = all(b["reserves"] + b["loans"] + b["lent"] == b["deposits"] + b["borrowed"] + b["equity"]
                   for b in banks.values())
    print(f"{event}: deposits {money}, reserves {reserves}, books balance {balanced}")

def transfer(src, dst, amount):     # pay a customer of another bank: deposits and reserves move together
    banks[src]["deposits"] -= amount; banks[src]["reserves"] -= amount
    banks[dst]["deposits"] += amount; banks[dst]["reserves"] += amount

show("1 start")
banks["A"]["loans"] += 20; banks["A"]["deposits"] += 20
show("2 A lends to Chulsoo")
transfer("A", "B", 20)
show("3 Chulsoo pays Younghee")
banks["A"]["reserves"] += 10; banks["A"]["borrowed"] += 10
banks["B"]["reserves"] -= 10; banks["B"]["lent"] += 10
show("4 A borrows reserves from B")
transfer("B", "A", 20)
show("5 Younghee's shop pays Chulsoo")
banks["A"]["loans"] -= 20; banks["A"]["deposits"] -= 20
show("6 Chulsoo repays")
print("A equity/loans:", f"{5 / 70:.1%} -> right after the loan {5 / 90:.1%}")
```

Output

```text
1 start: deposits 190, reserves 60, books balance True
2 A lends to Chulsoo: deposits 210, reserves 60, books balance True
3 Chulsoo pays Younghee: deposits 210, reserves 60, books balance True
4 A borrows reserves from B: deposits 210, reserves 60, books balance True
5 Younghee's shop pays Chulsoo: deposits 210, reserves 60, books balance True
6 Chulsoo repays: deposits 190, reserves 60, books balance True
A equity/loans: 7.1% -> right after the loan 5.6%
```

## Why it works

1. **Why a loan is a deposit**: the way a bank lends is by writing a number into the borrower's account. That number is a deposit, and deposits are what people pay with. So money appears the moment the loan is made.
2. **Why nobody's savings are needed first**: in the second frame, nobody else's deposit went down. What a bank needs is reserves to settle payments and equity to absorb losses, and reserves can be borrowed afterwards, as in the fourth frame.
3. **Why repaying erases money**: on repayment, the customer's deposit (the bank's liability) and the loan (the bank's asset) are wiped out together, for the same amount.
4. **So why can't banks create money without limit?**
   - Someone has to want to borrow (loan demand).
   - The loan rate must cover the interbank rate and the risk of not being repaid, or lending loses money. The central bank sets the floor under that rate.
   - As lending grows, A's equity ratio falls from 7.1% to 5.6%; capital and liquidity rules put a ceiling on that.
   - If people use money they receive to pay off other debts, that money disappears again.

::: why
Money is a number in the liabilities column of a bank's books, so it appears with a loan (an asset) and disappears with its repayment. Reserves are just how banks settle when that number moves from one bank to another.
:::

## What this assumes

::: assume
We simplified to two banks, no cash, and a loan that gets repaid in full. Real banks see countless loans and transfers at once, many of which cancel out, and they must also be ready for cash withdrawals.
:::

**Textbooks tell it in another order.** That's the money multiplier story. A deposit of 100 comes in, the bank keeps just 10% as reserves and lends 90, the 90 gets deposited again, and so on, until deposits reach 1,000. In this story the order is **deposit → loan**, and the central bank sets the amount of money through the amount of reserves.

::: sketch
```json
{"caption": "The textbook money multiplier: with a 10% reserve ratio, a deposit of 100 grows to 1,000", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "new deposit of 100", "add": [{"id": "bn0", "type": "text", "x": 24, "y": 80, "label": "bank 1", "size": 20}, {"id": "d0", "type": "box", "x": 120, "y": 60, "w": 150, "h": 40, "label": "deposit 100", "tone": "red", "size": 20}, {"id": "run", "type": "text", "x": 24, "y": 316, "label": "deposits 100", "size": 22}], "note": "In the textbook story **the deposit comes first**. 100 in cash is deposited at bank 1. The reserve ratio is 10%, so 10% of deposits must be kept as reserves.", "guess": {"ask": "With a 10% reserve ratio, how much can bank 1 lend?", "choices": ["10", "90", "100"], "answer": ["90"]}}, {"title": "keep 10%, lend the rest", "add": [{"id": "d0", "type": "box", "x": 120, "y": 60, "w": 150, "h": 40, "label": "deposit 100", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 60, "w": 130, "h": 40, "label": "reserve 10", "tone": "mute", "size": 20}, {"id": "l0", "type": "box", "x": 460, "y": 60, "w": 150, "h": 40, "label": "loan 90", "tone": "red", "size": 20}, {"id": "a0", "type": "arrow", "x": 272, "y": 80, "x2": 296, "y2": 80}, {"id": "b0", "type": "arrow", "x": 432, "y": 80, "x2": 456, "y2": 80}, {"id": "c0", "type": "arrow", "x": 520, "y": 104, "x2": 230, "y2": 136, "tone": "red"}, {"id": "bn1", "type": "text", "x": 24, "y": 160, "label": "bank 2", "size": 20}, {"id": "d1", "type": "box", "x": 120, "y": 140, "w": 150, "h": 40, "label": "deposit 90", "tone": "red", "size": 20}, {"id": "run", "type": "text", "x": 24, "y": 316, "label": "deposits 190", "tone": "red", "size": 22}], "note": "Bank 1 keeps **10 as reserves** and **lends 90**. The borrower spends it, and whoever receives it deposits it at bank 2. Total deposits are now ==190==."}, {"title": "bank 2 does the same", "add": [{"id": "l0", "type": "box", "x": 460, "y": 60, "w": 150, "h": 40, "label": "loan 90", "tone": "blue", "size": 20}, {"id": "c0", "type": "arrow", "x": 520, "y": 104, "x2": 230, "y2": 136, "tone": "blue"}, {"id": "d1", "type": "box", "x": 120, "y": 140, "w": 150, "h": 40, "label": "deposit 90", "size": 20}, {"id": "r1", "type": "box", "x": 300, "y": 140, "w": 130, "h": 40, "label": "reserve 9", "tone": "mute", "size": 20}, {"id": "l1", "type": "box", "x": 460, "y": 140, "w": 150, "h": 40, "label": "loan 81", "tone": "red", "size": 20}, {"id": "a1", "type": "arrow", "x": 272, "y": 160, "x2": 296, "y2": 160}, {"id": "b1", "type": "arrow", "x": 432, "y": 160, "x2": 456, "y2": 160}, {"id": "c1", "type": "arrow", "x": 520, "y": 184, "x2": 230, "y2": 216, "tone": "red"}, {"id": "bn2", "type": "text", "x": 24, "y": 240, "label": "bank 3", "size": 20}, {"id": "d2", "type": "box", "x": 120, "y": 220, "w": 150, "h": 40, "label": "deposit 81", "tone": "red", "size": 20}, {"id": "run", "type": "text", "x": 24, "y": 316, "label": "deposits 271", "tone": "red", "size": 22}], "note": "Bank 2 keeps 9 and lends 81, which becomes a deposit at bank 3: total ==271==. Each round creates 0.9 times the round before."}, {"title": "bank 3", "add": [{"id": "l1", "type": "box", "x": 460, "y": 140, "w": 150, "h": 40, "label": "loan 81", "tone": "blue", "size": 20}, {"id": "c1", "type": "arrow", "x": 520, "y": 184, "x2": 230, "y2": 216, "tone": "blue"}, {"id": "d2", "type": "box", "x": 120, "y": 220, "w": 150, "h": 40, "label": "deposit 81", "size": 20}, {"id": "r2", "type": "box", "x": 300, "y": 220, "w": 130, "h": 40, "label": "reserve 8.1", "tone": "mute", "size": 20}, {"id": "l2", "type": "box", "x": 460, "y": 220, "w": 150, "h": 40, "label": "loan 72.9", "tone": "red", "size": 20}, {"id": "a2", "type": "arrow", "x": 272, "y": 240, "x2": 296, "y2": 240}, {"id": "b2", "type": "arrow", "x": 432, "y": 240, "x2": 456, "y2": 240}, {"id": "run", "type": "text", "x": 24, "y": 316, "label": "deposits 343.9", "tone": "red", "size": 22}], "note": "Bank 3 keeps 8.1 and lends 72.9. Total deposits are **343.9**. The increases keep shrinking.", "guess": {"ask": "If it goes on forever, total deposits reach…", "choices": ["343.9", "1,000", "infinity"], "answer": ["1,000"]}}, {"title": "add it all up", "add": [{"id": "l2", "type": "box", "x": 460, "y": 220, "w": 150, "h": 40, "label": "loan 72.9", "tone": "blue", "size": 20}, {"id": "more", "type": "text", "x": 24, "y": 284, "label": "… and on and on", "tone": "mute", "size": 20}, {"id": "run", "type": "text", "x": 24, "y": 318, "label": "deposits = 100 ÷ 0.1 = 1,000", "tone": "red", "size": 22}, {"id": "run2", "type": "text", "x": 24, "y": 352, "label": "reserves = 100 · loans = 900", "tone": "blue", "size": 18}], "note": "Add 100 + 90 + 81 + 72.9 + … to the end and you get ==100 ÷ 0.1 = 1,000==. All the reserves together equal the first 100 of cash. In this story **the amount of reserves sets the amount of money**. The Bank of England's account runs the other way round."}]}
```
:::

**Does real data agree?**

- **The Bank of England's account (2014)**: the Bank of England's Quarterly Bulletin article "Money creation in the modern economy" explains that most money in a modern economy is bank deposits, created when banks lend. The order is the reverse of the textbook (**loan → deposit**). The central bank doesn't multiply money up by setting the amount of reserves; it acts by setting an interest rate, which changes the price of loans.
- **What the data show**: after 2008 several central banks expanded reserves enormously through quantitative easing, yet bank lending and broad money did not grow by the multiplier. That fits the Bank of England's point that the amount of reserves doesn't mechanically decide lending.

**How do the two stories fit together?** The money multiplier can always be computed as a ratio, broad money ÷ base money. The problem is reading that ratio as a fixed constant that causes things. Under a system with tight reserve requirements where reserves really are scarce, reserves can constrain lending, so how much each story matters depends on the system.

## Where it breaks

- **Cash withdrawals**: when customers take deposits out as cash, the bank must turn reserves into cash to pay them. If everyone comes at once it's a bank run, and a bank can fail even with enough equity on paper.
- **Bad loans**: if Chulsoo can't repay, the loan (asset) shrinks while the deposit (liability) stays, so the bank's equity takes the hit. Below zero equity, the bank can't pay all its debts.
- **All banks lending at once**: if only one bank lends more, reserves drain away from it, as in the third frame. If every bank lends more together, the payments between them largely cancel and reserves run short less. That's why credit booms tend to happen across the whole banking system at once.
- **The central bank buying directly**: when quantitative easing buys bonds from non-banks such as pension funds or insurers, the payment lands in their deposits. Deposits grow with no bank lending at all.

## Compared with

:::: compare
::: col
**The textbook money multiplier**

Deposits first, loans after. The central bank sets the amount of reserves, and the amount of money is reserves × a fixed multiple.
:::
::: col
**Loans create deposits (Bank of England 2014)**

The loan comes first, and the deposit appears with it. The central bank sets the price of reserves (an interest rate), and the amount of money depends on loan demand, profitability and regulation.
:::
::::

In programming terms, a loan is **writing two lines in one transaction**. If loans +20 and deposits +20 were applied separately the books wouldn't balance, so, like the atomicity of a database transaction, both are written or neither is. Double-entry bookkeeping has kept this rule for hundreds of years.

## Check yourself

::: check
In the second frame nobody's deposit fell, yet money rose by 20. Explain how, using two lines of the books.

A writes "Chulsoo owes us 20" under assets and "Chulsoo's deposit 20" under liabilities at the same time. Assets and liabilities rise together, so the books balance, and the new deposit is the new money.
:::

::: check
Why does money disappear when Chulsoo repays? Doesn't it pile up in the bank's vault?

Repaying wipes out Chulsoo's deposit (the bank's liability) of 20 and the loan (the bank's asset) of 20 together. Nothing moves into a vault; two numbers vanish from the books at once, so total deposits held by people go down.
:::

::: check
If banks can create money by lending, why don't they create it without limit? Give at least three reasons.

Someone has to want to borrow; the loan rate must cover the interbank rate (tied to the policy rate) and the risk of default; and capital rules stop lending from growing without limit relative to equity. On top of that, money used to repay other debts disappears again.
:::

::: check
Redraw it without looking. With only bank A, A lends Youngsoo 10, and Youngsoo pays 10 to another customer of the same bank A. What happens to reserves?

Loans +10 and deposits +10. A transfer inside one bank only changes whose deposit it is, so reserves don't change. Total deposits stay 10 higher.
:::
