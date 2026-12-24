---
{
  "title": "What a stock is: equity, dividends and votes",
  "summary": "A share is one equal slice of a company's equity. Profits, votes and whatever is left at the end are split by slices."
}
---
## Why bother?

You bought one share of a company. What exactly did you buy?

A company needs money to build a factory or hire people. If it borrows, it must pay interest and principal on fixed dates, profit or no profit. Instead, it can **cut ownership into small pieces and sell them**, raising money it never has to pay back. Whoever buys a piece shares in future profits and decisions in proportion. That piece is a share.

Dividends, new share issues, stock prices and valuation ratios all come from the same question: "what does one share hold?" Learn this first and the later pages get much easier.

## Names first

- **Equity**: what is left when debts (liabilities) are subtracted from assets. It belongs to the shareholders.
- **Share (stock)**: one equal slice of equity. Whoever holds it is a **shareholder**.
- **Shares outstanding**: the total number of shares the company has issued. Your **ownership percentage** is your shares ÷ shares outstanding.
- **Voting right**: the right to vote at the shareholders' meeting. Korean company law sets it, as a rule, at one vote per share.
- **Dividend**: part of the profit paid out to shareholders in proportion to their shares.
- **Residual claim**: the right, when a company closes, to share whatever is left after every debt is paid. Shareholders come last.
- **Limited liability**: shareholders are liable only up to what they paid for their shares (Korean Commercial Act, Article 331). However big the company's debts, they owe nothing more.
- **Equity issuance and dilution**: selling new shares for money, and the drop in existing owners' percentages that follows.
- **Common and preferred stock**: preferred shares usually get dividends first but have no votes, or limited ones.

Think of **a pizza cut into equal slices**. Whoever holds more slices eats more (dividends) and gets more say when choosing the next order (votes).

## Step by step

A small, made-up company. A buys 6,000 shares and B buys 4,000 at 10,000 won each, founding the company with 100 million won of equity. Then it makes a profit, pays a dividend, and a new shareholder C joins.

Three rules. **Profit makes equity bigger, a dividend makes it smaller, and new shares change both the share count and equity.** Book value per share is always equity ÷ shares.

::: sketch
```json
{"caption": "A made-up small company: ownership (top bar) and equity (bottom bar) after each event", "kind": "frames", "width": 640, "height": 390, "frames": [{"title": "Founding", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "Founding: 10,000 won × 10,000 shares", "size": 21}, {"id": "segA", "type": "box", "x": 24, "y": 62, "w": 355.2, "h": 56, "label": "A 6,000", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "segB", "type": "box", "x": 379.2, "y": 62, "w": 236.8, "h": 56, "label": "B 4,000", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "sh", "type": "text", "x": 24, "y": 144, "label": "ownership: A 60% · B 40%", "size": 20}, {"id": "eqbar", "type": "box", "x": 24, "y": 176, "w": 193.5, "h": 54, "fill": "hachure"}, {"id": "eqlab", "type": "text", "x": 229.5, "y": 203, "label": "equity 100 million won", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 262, "label": "book per share = equity ÷ 10,000 = 10,000 won", "tone": "blue", "size": 22}], "note": "A buys 6,000 shares and B buys 4,000 at 10,000 won each to found the company. Ownership is just share counts (60%, 40%). Equity of 100 million won over 10,000 shares gives ==10,000 won of book per share==.", "guess": {"ask": "Net income of 20 million stays in. Book per share?", "choices": ["10,000 won", "12,000 won", "20,000 won"], "answer": ["12,000 won"]}}, {"title": "Net income", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "Net income of 20 million stays in equity", "tone": "red", "size": 21}, {"id": "eqbar", "type": "box", "x": 24, "y": 176, "w": 232.3, "h": 54, "tone": "red", "fill": "hachure"}, {"id": "eqlab", "type": "text", "x": 268.3, "y": 203, "label": "equity 120 million won", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 262, "label": "book per share = equity ÷ 10,000 = 12,000 won", "tone": "red", "size": 22}], "note": "The company earns 20 million in a year, so equity is **120 million won**. The share count hasn't changed, so ownership stays put and only the book per share grows to ==12,000 won==.", "guess": {"ask": "A 5 million dividend, split by shares. What does A get?", "choices": ["2 million", "3 million", "5 million"], "answer": ["3 million"]}}, {"title": "Dividend", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "Dividend of 5 million (500 won a share)", "tone": "red", "size": 21}, {"id": "eqbar", "type": "box", "x": 24, "y": 176, "w": 222.6, "h": 54, "tone": "red", "fill": "hachure"}, {"id": "eqlab", "type": "text", "x": 258.6, "y": 203, "label": "equity 115 million won", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 262, "label": "book per share = equity ÷ 10,000 = 11,500 won", "tone": "red", "size": 22}, {"id": "cash", "type": "text", "x": 24, "y": 306, "label": "cash paid out: A 3 million · B 2 million", "size": 20}], "note": "5 million is paid out by share count, 500 won a share. A gets 3 million and B gets 2 million. Equity shrinks by the same amount, so book per share is **11,500 won**. Ownership stays the same.", "guess": {"ask": "C buys 2,000 new shares at 20,000. A's ownership?", "choices": ["60%", "50%", "40%"], "answer": ["50%"]}}, {"title": "New shareholder C", "remove": ["cash"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "C buys 2,000 new shares at 20,000", "tone": "red", "size": 21}, {"id": "segA", "type": "box", "x": 24, "y": 62, "w": 296, "h": 56, "label": "A 6,000", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "segB", "type": "box", "x": 320, "y": 62, "w": 197.3, "h": 56, "label": "B 4,000", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "segC", "type": "box", "x": 517.3, "y": 62, "w": 98.7, "h": 56, "label": "C", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sh", "type": "text", "x": 24, "y": 144, "label": "ownership: A 50% · B 33.3% · C 16.7%", "tone": "red", "size": 20}, {"id": "eqbar", "type": "box", "x": 24, "y": 176, "w": 300, "h": 54, "tone": "red", "fill": "hachure"}, {"id": "eqlab", "type": "text", "x": 336, "y": 203, "label": "equity 155 million won", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 262, "label": "book per share = equity ÷ 12,000 = 12,917 won", "tone": "red", "size": 22}, {"id": "why", "type": "text", "x": 24, "y": 306, "label": "C paid more than the 11,500 book per share", "size": 20}], "note": "C buys 2,000 new shares at 20,000 won. There are now 12,000 shares, so A goes ==60% → 50%== and no longer holds a majority alone. But C paid more than book per share, so book per share rises to **12,917 won**.", "guess": {"ask": "If C paid 5,000 instead, book per share vs 11,500?", "choices": ["higher", "lower"], "answer": ["lower"]}}, {"title": "What if C paid 5,000", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "What if C had paid only 5,000?", "tone": "red", "size": 21}, {"id": "sh", "type": "text", "x": 24, "y": 144, "label": "ownership: A 50% · B 33.3% · C 16.7%", "size": 20}, {"id": "eqbar", "type": "box", "x": 24, "y": 176, "w": 241.9, "h": 54, "tone": "red", "fill": "hachure"}, {"id": "eqlab", "type": "text", "x": 277.9, "y": 203, "label": "equity 125 million won", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 262, "label": "book per share = equity ÷ 12,000 = 10,417 won", "tone": "red", "size": 22}, {"id": "why", "type": "text", "x": 24, "y": 306, "label": "C paid less than the 11,500 book per share", "tone": "red", "size": 20}, {"id": "cmp", "type": "text", "x": 24, "y": 346, "label": "at 20,000: 12,917 won → at 5,000: 10,417 won", "size": 20}], "note": "Had the same 2,000 shares gone for 5,000 won, ownership would fall to 50% just the same. But only 10 million came in, so book per share drops to ==10,417 won==. A smaller percentage and a smaller value per share are two different things."}]}
```
:::

The top bar shows who owns how many shares (ownership); the bottom bar is the company's equity. Red marks what this event changed.

Here is the same process in code.

```python
holders = {"A": 6000, "B": 4000}       # shares per holder (founded at 10,000 won a share)
equity = 100_000_000                   # the company's equity (won)

def show(title):
    total = sum(holders.values())
    shares = ", ".join(f"{k} {v:,} ({v / total:.1%})" for k, v in holders.items())
    print(f"[{title}] {shares} | equity {equity:,} won, per share {equity / total:,.0f} won")

show("1 founding")
equity += 20_000_000; show("2 net income of 20 million")
dps = 5_000_000 / sum(holders.values())
print(f"  dividend {dps:,.0f} won a share -> A {holders['A'] * dps:,.0f} won, B {holders['B'] * dps:,.0f} won")
equity -= 5_000_000; show("3 dividend of 5 million")
holders["C"] = 2000; equity += 2000 * 20_000; show("4 C buys 2,000 new shares at 20,000")
```

Output

```text
[1 founding] A 6,000 (60.0%), B 4,000 (40.0%) | equity 100,000,000 won, per share 10,000 won
[2 net income of 20 million] A 6,000 (60.0%), B 4,000 (40.0%) | equity 120,000,000 won, per share 12,000 won
  dividend 500 won a share -> A 3,000,000 won, B 2,000,000 won
[3 dividend of 5 million] A 6,000 (60.0%), B 4,000 (40.0%) | equity 115,000,000 won, per share 11,500 won
[4 C buys 2,000 new shares at 20,000] A 6,000 (50.0%), B 4,000 (33.3%), C 2,000 (16.7%) | equity 155,000,000 won, per share 12,917 won
```

- **Profit** leaves the share count alone and grows only the book per share (10,000 → 12,000 won).
- **A dividend** moves money from inside the company into shareholders' pockets. Book per share falls (12,000 → 11,500 won), but the same amount lands in their hands as cash.
- **New shares** change ownership. A drops from 60% to 50% and no longer holds a majority alone. But C paid 20,000, more than the 11,500 book per share, so book per share actually rose to 12,917 won.

## Why it works

1. Because every share is an equal slice, every right can be split by one number. Dividends, votes and leftover assets all go by your shares ÷ all shares.
2. Lenders agree to a fixed amount and get paid first. Everything left over belongs to shareholders, so their piece can grow without limit if the company does well, and fall to zero if it fails.
3. Limited liability lets many people put money into companies they barely know, because the most they can lose is what they put in.

## Where it breaks

- **The stock price is not the book value.** The "12,917 won per share" above is a book figure. The market price comes from expectations about future profits and can be far higher or lower.
- **Equity can be negative.** If debts exceed assets, the shareholders' book piece is below zero (capital impairment). Thanks to limited liability, a shareholder still loses at most what they paid.
- **A dividend is not a promise.** Interest is a contract; dividends are decided by the board and the shareholders' meeting. A profitable company may pay none.
- **One share, one vote has exceptions.** Non-voting preferred shares and shares the company holds itself (treasury shares) carry no vote.

## Compared with

:::: compare
::: col
**A stock (ownership)**

Gets what is left after every debt is paid. The amount isn't fixed, so it can be zero and has no ceiling. It carries a vote.
:::
::: col
**A bond (a loan)**

Gets a fixed interest and principal, before shareholders. However well the company does, it never gets more than promised, and usually has no vote.
:::
::::

## Check yourself

::: check
What if C had bought the 2,000 shares at 5,000 won instead of 20,000? What happens to A's ownership and to book per share? Guess first, then change `20_000` to `5_000` in the code.

Ownership still falls to 50% (only share counts matter). Book per share becomes (115 million + 10 million) ÷ 12,000 ≈ 10,417 won, below 11,500. Selling new shares below book per share really does dilute existing owners.
:::

::: check
When the 20 million profit came in, and when the 5 million dividend was paid, how much did A's wealth (book per share × shares + cash received) change?

The profit added 6,000 × (12,000 − 10,000) = 12 million won. The dividend cut book per share by 500 won (−3 million) and paid 3 million in cash, so the total stayed the same. A dividend only moves money from the company into the shareholder's pocket.
:::

::: check
Compare stocks and bonds in your own words on two things: who gets paid first, and how much.

Bonds are paid first and the amount is promised. Stocks get what is left after the debts, and the amount isn't fixed: it can be zero, and it has no ceiling.
:::
