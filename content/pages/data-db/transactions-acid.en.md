---
{
  "title": "Transactions and ACID",
  "summary": "Bundle several changes into one all-or-nothing unit, plus the four promises that unit keeps."
}
---
## Why bother?

Say you send 150 from account A to account B. That's two statements: "add 150 to B" and "take 150 from A". If only the first succeeds and the second fails, money is **created out of nothing**. The same happens if the server dies between the two.

A transaction bundles several statements into one. If every one succeeds, they are committed together; if anything fails midway, everything goes back to how it was (rollback). In 1983 Haerder and Reuter summed up these promises in four letters: ACID.

## Names first

- **Transaction**: a unit of work that starts with BEGIN and ends with COMMIT (keep it) or ROLLBACK (undo it). A statement sent without BEGIN is a transaction all by itself (autocommit).
- **Atomicity**: all of it happens or none of it does. No half-done state is left behind.
- **Consistency**: constraints (CHECK, foreign keys and so on) hold before and after the transaction. Business rules like "the total stays the same" hold only if the application writes its transactions correctly.
- **Isolation**: transactions running at the same time don't see each other's half-done state. How strict this is depends on the isolation level.
- **Durability**: a change whose COMMIT has been reported survives even if the power goes out right after. That's because the change is first written to a log (the write-ahead log, WAL) and made durable on disk before success is reported.

Think of checking out a shopping cart. If any of "approve the card", "reduce the stock" or "create the order" fails, all three must be as if they never happened. "All or nothing" is atomicity.

## Step by step

The account table has a CHECK constraint: balances can't go below 0. We start with A = 100 and B = 0. We try to send 150, so the second statement (A to −50) is bound to fail. We'll do it without a transaction, then with one. Next to it, a second session, T2, reads the committed values.

::: sketch
```json
{"caption": "Two transfer statements run without a transaction, ended by ROLLBACK, and ended by COMMIT: what T1 and T2 see", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "Start", "add": [{"id": "h1", "type": "text", "x": 30, "y": 76, "label": "What T1 sees", "size": 18}, {"id": "h2", "type": "text", "x": 350, "y": 76, "label": "Committed (what T2 reads)", "size": 18}, {"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 0", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "committed total 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "autocommit", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "send 150 from A to B", "size": 20}], "note": "A holds 100 and B holds 0, committed. The total is 100. The table has a CHECK constraint, `BALANCE >= 0`.", "guess": {"ask": "Without a transaction, B + 150 runs. Committed B is now?", "choices": ["0", "150"], "answer": ["150"]}}, {"title": "B + 150", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 150", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 150", "tone": "red", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "committed total 250", "tone": "red", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "UPDATE … B + 150", "tone": "red", "size": 20}], "note": "Without a transaction, each statement is its own transaction. B + 150 is **committed on the spot**.", "guess": {"ask": "A − 150 fails the CHECK. What is the committed total then?", "choices": ["100", "250"], "answer": ["250"]}}, {"title": "A − 150 fails", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 150", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 150", "tone": "red", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "committed total 250", "tone": "red", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "UPDATE … A − 150 → error", "tone": "red", "size": 20}], "note": "A − 150 would make A −50, so the CHECK rejects it and **only that statement** is undone. B + 150 is already committed: **150 appeared out of thin air**.", "guess": {"ask": "Reset B to 0, then BEGIN and B + 150. What B does T2 read?", "choices": ["0", "150"], "answer": ["0"]}}, {"title": "BEGIN · B + 150", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 150", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "tone": "blue", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "committed total 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "BEGIN … in progress", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "BEGIN; UPDATE … B + 150", "size": 20}], "note": "After resetting B to 0, we wrap the work in `BEGIN`. Inside T1, B is 150, but it's **not committed yet**, so T2 still reads 0 (isolation).", "guess": {"ask": "A − 150 fails the CHECK. What is B inside T1 then?", "choices": ["0", "150"], "answer": ["150"]}}, {"title": "A − 150 fails", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 150", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "tone": "blue", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "committed total 100", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "UPDATE … A − 150 → error", "tone": "red", "size": 20}], "note": "A − 150 fails the CHECK again. SQLite undoes **only that statement** and keeps the transaction open, so B = 150 is still there inside T1.", "guess": {"ask": "Now we send ROLLBACK. What is committed?", "choices": ["A 100, B 0", "A 100, B 150"], "answer": ["A 100, B 0"]}}, {"title": "ROLLBACK", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 0", "tone": "blue", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "committed total 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "ROLLBACK", "tone": "red", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "ROLLBACK", "tone": "red", "size": 20}], "note": "`ROLLBACK` undoes **everything, earlier statements included**. Inside T1 is back to the start, and the committed values never moved (atomicity)."}, {"title": "BEGIN · send 50", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 50", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 50", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "committed total 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "BEGIN … in progress", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "BEGIN; B + 50; A − 50", "size": 20}], "note": "This time, send just 50. Both statements succeed, so inside T1 it's A 50, B 50. Before COMMIT, T2 still reads A 100, B 0.", "guess": {"ask": "After COMMIT, what does T2 read?", "choices": ["A 100, B 0", "A 50, B 50"], "answer": ["A 50, B 50"]}}, {"title": "COMMIT", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 50", "tone": "blue", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 50", "tone": "blue", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 50", "tone": "blue", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 50", "tone": "blue", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "committed total 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "COMMIT", "tone": "blue", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "COMMIT", "size": 20}], "note": "With `COMMIT`, both changes become committed **at once**. T2 now reads A 50, B 50, and the total is still 100."}]}
```
:::

The left column is what T1 sees inside its own transaction; the right column is what's committed, which is what T2 reads. Yellow hatching marks a change that isn't committed yet.

The picture's values come from running the code below as is: two sqlite3 connections (T1 and T2) on one file.

```python
import os, sqlite3, tempfile

path = os.path.join(tempfile.mkdtemp(), "bank.db")
t1 = sqlite3.connect(path, isolation_level=None)   # we send BEGIN/COMMIT ourselves
t2 = sqlite3.connect(path, isolation_level=None)   # a second session on the same file
t1.execute("CREATE TABLE ACCOUNTS (NAME TEXT PRIMARY KEY, BALANCE INTEGER CHECK (BALANCE >= 0))")
t1.execute("INSERT INTO ACCOUNTS VALUES ('A', 100), ('B', 0)")
show = lambda label, c: print(label, dict(c.execute("SELECT NAME, BALANCE FROM ACCOUNTS ORDER BY NAME")))
def send(c, sql):
    try:
        c.execute(sql)
    except sqlite3.IntegrityError as e:
        print("  error:", e)

# 1) no transaction: every statement commits at once
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE + 150 WHERE NAME = 'B'")
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE - 150 WHERE NAME = 'A'")
show("autocommit:", t2)
t1.execute("UPDATE ACCOUNTS SET BALANCE = 0 WHERE NAME = 'B'")      # put it back

# 2) wrap it in BEGIN
t1.execute("BEGIN")
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE + 150 WHERE NAME = 'B'")
show("inside T1:", t1)
show("T2 reads:", t2)
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE - 150 WHERE NAME = 'A'")
show("inside T1 after error:", t1)
t1.execute("ROLLBACK")
show("after ROLLBACK:", t2)

# 3) send just 50 and COMMIT
t1.execute("BEGIN")
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE + 50 WHERE NAME = 'B'")
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE - 50 WHERE NAME = 'A'")
show("T2 before COMMIT:", t2)
t1.execute("COMMIT")
show("T2 after COMMIT:", t2)
```

Output

```text
  error: CHECK constraint failed: BALANCE >= 0
autocommit: {'A': 100, 'B': 150}
inside T1: {'A': 100, 'B': 150}
T2 reads: {'A': 100, 'B': 0}
  error: CHECK constraint failed: BALANCE >= 0
inside T1 after error: {'A': 100, 'B': 150}
after ROLLBACK: {'A': 100, 'B': 0}
T2 before COMMIT: {'A': 100, 'B': 0}
T2 after COMMIT: {'A': 50, 'B': 50}
```

## Why it works

1. Atomicity needs "information to undo with". The database keeps the old value (or the new version) on the side and goes back to it on ROLLBACK.
2. Durability comes from "write the log first". Data pages can be written lazily later; as long as the log is on disk, a restart replays it and brings back every committed change.
3. So COMMIT means "the log has reached the disk". If the power goes before that, the transaction never happened.

## Where it breaks

**What happens after an error differs between databases.** As we saw, SQLite undoes **only the statement** that broke the CHECK and leaves the transaction open (the ABORT rule in the SQLite docs). That's why we sent ROLLBACK ourselves. In PostgreSQL, an error inside a transaction puts the whole transaction into a failed state: it refuses every later statement and turns COMMIT into ROLLBACK.

```sql
BEGIN;
UPDATE ACCOUNTS SET BALANCE = BALANCE + 150 WHERE NAME = 'B';
UPDATE ACCOUNTS SET BALANCE = BALANCE - 150 WHERE NAME = 'A';
SELECT * FROM ACCOUNTS;
COMMIT;
SELECT * FROM ACCOUNTS ORDER BY NAME;
```

Output (PostgreSQL 17, same table starting at A 100 and B 0, psql command tags included)

```text
BEGIN
UPDATE 1
ERROR:  new row for relation "accounts" violates check constraint "accounts_balance_check"
DETAIL:  Failing row contains (A, -50).
ERROR:  current transaction is aborted, commands ignored until end of transaction block
ROLLBACK
 name | balance
------+---------
 A    |     100
 B    |       0
(2 rows)
```

We sent COMMIT, and the answer was ROLLBACK.

- **Rules a CHECK can't enforce**: "what leaves A arrives at B" can't be written as a constraint on one table. Putting both UPDATEs in one transaction is the application's job.
- **Durability can be turned down.** If you stop waiting for the log to reach disk, as with PostgreSQL's `synchronous_commit = off`, things get faster, but a crash can lose the last few commits.
- **Long transactions**: leaving one open holds on to locks or old row versions, blocking other work or bloating storage. Don't keep a transaction open while waiting for user input.

## Compared with

:::: compare
::: col
**Without a transaction**

Each statement is committed separately. If one fails midway, the earlier ones stay applied. In the example, the total became 250.
:::
::: col
**With a transaction**

Nothing is visible to other sessions before COMMIT. On failure, one ROLLBACK undoes the earlier statements too, so the total stays 100.
:::
::::

::: fold
**If you know JavaScript**

If an exception hits while you're updating two objects, the first change stays. To undo it you have to restore the old value yourself inside `try/catch`. A database transaction is the database holding that restore code for you. `Promise.all` fails as soon as one promise fails, but it doesn't undo the work that already finished. Atomicity isn't "report the failure"; it's "go back to before the failure".
:::

## Check yourself

::: check
Explain, statement by statement, how the committed total became 250 without a transaction.

The first UPDATE set B to 150 and was committed on the spot. The second UPDATE failed the CHECK, so A stayed 100. So 100 + 150 = 250.
:::

::: check
Right after you're told COMMIT succeeded, the server loses power. Is the change still there? Why?

Yes. The database only reports success after writing the change to the WAL and making it durable on disk, so on restart it replays the log and restores the change.
:::

::: check
Redo it without looking: in the picture's BEGIN step, write down the value of B that T1 sees and the one T2 sees, and say in one line why they differ.

T1 sees 150, T2 sees 0. T1's change isn't committed yet, so other sessions can't see it (isolation).
:::
