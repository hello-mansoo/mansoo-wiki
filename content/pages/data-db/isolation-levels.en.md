---
{
  "title": "Isolation levels and read anomalies",
  "summary": "The levels that decide when concurrent transactions start seeing each other's changes, and the anomalies each level allows."
}
---
## Why bother?

An account holds 100. Two people deposit 10 and 20 at the same moment. What should the balance be? 130, of course. Yet in the experiment below, PostgreSQL ended at **120**, without any error.

If transactions ran strictly one after another, this couldn't happen, but everyone would wait while one person works. So databases run many transactions **at the same time**, and must decide "from when does a transaction see what others have committed?" Stricter means fewer strange results but more waiting and more failed attempts to retry. Isolation levels are the steps in between, and each database has its own default and its own behavior.

## Names first

- **Transaction**: a bundle of work handled as one unit. It starts with `BEGIN` and ends with `COMMIT` (make it permanent) or `ROLLBACK` (undo it).
- **Isolation level**: the four steps of the SQL standard. From weakest: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE.
- **Snapshot**: what the data looked like with everything committed up to some moment. Reading from a snapshot hides later changes.
- **Dirty read**: reading someone else's change before it is committed.
- **Non-repeatable read**: reading the same row twice in one transaction and getting different values, because someone committed in between.
- **Phantom read**: running the same search twice and getting a different set of rows, because someone inserted or deleted in between.
- **Lost update**: two transactions read the same value, each computes and writes, and one change vanishes.
- **Write skew**: two transactions read the same condition and update **different rows**; together they break the condition.
- **Serialization failure**: the database fails a transaction because it can't guarantee the result equals some one-after-another order. Its standard error code (SQLSTATE) is 40001, and the app must start over.

READ COMMITTED is like glancing at a live broadcast before every statement; REPEATABLE READ is like keeping the photo you took when the transaction began.

| Level (PostgreSQL docs table) | Dirty read | Non-repeatable | Phantom | Serialization anomaly |
|---|---|---|---|---|
| READ UNCOMMITTED | allowed by the standard, not in PG | possible | possible | possible |
| READ COMMITTED | not possible | possible | possible | possible |
| REPEATABLE READ | not possible | not possible | allowed by the standard, not in PG | possible |
| SERIALIZABLE | not possible | not possible | not possible | not possible |

The default is READ COMMITTED in PostgreSQL and REPEATABLE READ in InnoDB, MySQL's default storage engine (each one's official docs).

## Where we start

The account table has one row, A = 100. Two sessions, T1 and T2, are connected at once.

```sql
CREATE TABLE acc (name text PRIMARY KEY, balance int);
INSERT INTO acc VALUES ('A', 100);
```

Every value in the pictures and transcripts below is a real response from PostgreSQL 17: two sessions of its command-line tool (psql) were opened, and a Python script sent them commands in turn.

## Step by step

An isolation level decides two things: **when reading, how recent the committed data you see is**, and **when two transactions update the same row, whether the second waits and carries on or fails**. Reading first.

::: sketch
```json
{"caption": "T1 reads again after T2 commits: READ COMMITTED sees 50, REPEATABLE READ sees 100", "kind": "frames", "width": 640, "height": 300, "frames": [{"title": "Start", "add": [{"id": "l1", "type": "text", "x": 16, "y": 92, "label": "T1", "size": 22}, {"id": "l2", "type": "text", "x": 16, "y": 196, "label": "T2", "size": 22}, {"id": "g1", "type": "line", "x": 56, "y": 120, "x2": 506, "y2": 120, "tone": "gray"}, {"id": "g2", "type": "line", "x": 56, "y": 224, "x2": 506, "y2": 224, "tone": "gray"}, {"id": "kh", "type": "text", "x": 520, "y": 100, "label": "Committed", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 100", "size": 22}, {"id": "t", "type": "text", "x": 60, "y": 278, "label": "time →", "tone": "gray", "size": 18}], "note": "Account A holds a committed **100**. Two sessions, T1 and T2, are connected at once.", "guess": {"ask": "T1 begins and reads A. What does it see?", "choices": ["50", "100"], "answer": ["100"]}}, {"title": "T1 reads", "add": [{"id": "r1", "type": "box", "x": 60, "y": 70, "w": 104, "h": 44, "label": "read → 100", "tone": "blue", "size": 18}], "note": "T1 begins a transaction and reads A: the committed value, **100**."}, {"title": "T2 commits", "add": [{"id": "w2", "type": "box", "x": 172, "y": 174, "w": 104, "h": 44, "label": "commit 50", "tone": "red", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 50", "tone": "red", "size": 22}], "note": "T2 sets A to **50** and commits at once. T1 is still inside its transaction.", "guess": {"ask": "T1 is READ COMMITTED. It reads again and sees?", "choices": ["100", "50"], "answer": ["50"]}}, {"title": "READ COMMITTED", "add": [{"id": "r2", "type": "box", "x": 284, "y": 70, "w": 104, "h": 44, "label": "again → 50", "tone": "red", "size": 18}], "note": "READ COMMITTED takes a fresh look **at every statement**. Same transaction, yet 100 became **50**. That's a non-repeatable read.", "guess": {"ask": "Under REPEATABLE READ, what would the second read see?", "choices": ["100", "50"], "answer": ["100"]}}, {"title": "REPEATABLE READ", "add": [{"id": "r2", "type": "box", "x": 284, "y": 70, "w": 104, "h": 44, "label": "again → 100", "tone": "blue", "size": 18}, {"id": "snap", "type": "line", "x": 112, "y": 126, "x2": 112, "y2": 168, "tone": "blue"}, {"id": "sn", "type": "text", "x": 120, "y": 148, "label": "snapshot", "tone": "blue", "size": 18}], "note": "REPEATABLE READ keeps **the snapshot from its first read** to the end, so the second read is still **100**. Only after T1 commits does a new read show 50."}]}
```
:::

The top lane is T1, the bottom lane is T2, and time runs left to right. The box on the right is the committed value right now. Next, both transactions update the same row.

::: sketch
```json
{"caption": "Both read, then both write: READ COMMITTED ends at 120 (lost update), REPEATABLE READ fails T2, one statement gives 130", "kind": "frames", "width": 640, "height": 300, "frames": [{"title": "Both read", "add": [{"id": "l1", "type": "text", "x": 16, "y": 92, "label": "T1", "size": 22}, {"id": "l2", "type": "text", "x": 16, "y": 196, "label": "T2", "size": 22}, {"id": "g1", "type": "line", "x": 56, "y": 120, "x2": 506, "y2": 120, "tone": "gray"}, {"id": "g2", "type": "line", "x": 56, "y": 224, "x2": 506, "y2": 224, "tone": "gray"}, {"id": "kh", "type": "text", "x": 520, "y": 100, "label": "Committed", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 100", "size": 22}, {"id": "t", "type": "text", "x": 60, "y": 278, "label": "time →", "tone": "gray", "size": 18}, {"id": "r1", "type": "box", "x": 60, "y": 70, "w": 104, "h": 44, "label": "read → 100", "size": 18}, {"id": "r2", "type": "box", "x": 60, "y": 174, "w": 104, "h": 44, "label": "read → 100", "size": 18}, {"id": "x", "type": "text", "x": 520, "y": 200, "label": "want 130", "tone": "blue", "size": 20}], "note": "T1 wants to add 10 and T2 wants to add 20, so the right answer is **130**. Both read A first and get 100.", "guess": {"ask": "T1 has written 110. T2 now tries to write 120. Then?", "choices": ["writes at once", "waits", "fails"], "answer": ["waits"]}}, {"title": "T2 waits", "add": [{"id": "w1", "type": "box", "x": 172, "y": 70, "w": 104, "h": 44, "label": "write 110", "tone": "blue", "size": 18}, {"id": "w2", "type": "box", "x": 284, "y": 174, "w": 104, "h": 44, "label": "120 waits…", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "T1 writes **110**, computed from what it read. It isn't committed yet, so the committed value is still 100. T2 tries to write 120 but T1 holds the row, so T2 **waits**.", "guess": {"ask": "T1 commits. What does READ COMMITTED T2 do?", "choices": ["writes 120", "fails", "writes 130"], "answer": ["writes 120"]}}, {"title": "READ COMMITTED", "add": [{"id": "c1", "type": "box", "x": 396, "y": 70, "w": 104, "h": 44, "label": "COMMIT", "size": 18}, {"id": "w2", "type": "box", "x": 284, "y": 174, "w": 104, "h": 44, "label": "wrote 120", "tone": "red", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 120", "tone": "red", "size": 22}], "note": "T1 commits, T2 is released and **overwrites with 120**. The final value is **120**, not 130. T1's +10 is gone (a lost update).", "guess": {"ask": "Under REPEATABLE READ, what would T2 do?", "choices": ["writes 120", "fails"], "answer": ["fails"]}}, {"title": "REPEATABLE READ", "add": [{"id": "w2", "type": "box", "x": 284, "y": 174, "w": 104, "h": 44, "label": "error: failed", "tone": "red", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 110", "size": 22}], "note": "Run the same order under REPEATABLE READ: T1 changed the row after T2's snapshot, so PostgreSQL **fails T2**. The value stays at 110, and T2 must start over: read again, compute again.", "guess": {"ask": "Let the database compute balance + 20. Final value?", "choices": ["110", "120", "130"], "answer": ["130"]}}, {"title": "One statement", "remove": ["r1", "r2"], "add": [{"id": "w1", "type": "box", "x": 172, "y": 70, "w": 104, "h": 44, "label": "+10", "size": 18}, {"id": "w2", "type": "box", "x": 284, "y": 174, "w": 104, "h": 44, "label": "+20 → 130", "tone": "blue", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 130", "tone": "blue", "size": 22}], "note": "Keep READ COMMITTED but put the arithmetic in one statement, balance = balance + 20. T2 waits, then adds 20 to **the 110 T1 committed**. Final: **130**."}]}
```
:::

A yellow box means waiting for the earlier transaction to finish. Here is the real exchange for the REPEATABLE READ scene of figure 2.

Output (PostgreSQL 17; both sessions began with `BEGIN ISOLATION LEVEL REPEATABLE READ;`)

```text
T1> SELECT balance FROM acc WHERE name = 'A';
      100
T2> SELECT balance FROM acc WHERE name = 'A';
      100
T1> UPDATE acc SET balance = 110 WHERE name = 'A';
      UPDATE 1
T2> UPDATE acc SET balance = 120 WHERE name = 'A';
      …(waiting)
T1> COMMIT;
      COMMIT
      T2 resumes: ERROR:  could not serialize access due to concurrent update
T2> COMMIT;
      ROLLBACK
setup> SELECT balance FROM acc WHERE name = 'A';
      110
```

Sent in the same order under READ COMMITTED, the `T2 resumes:` line was `UPDATE 1` and the final value was 120.

## Why it works

1. The heart of a level is "how recent a committed state does each read see?" READ COMMITTED takes a new moment **for every statement**; REPEATABLE READ uses **one moment, the transaction's first read** (the PostgreSQL and MySQL docs describe it the same way).
2. When two transactions update the same row, the later one waits until the earlier one finishes (a row lock).
3. What happens after the wait depends on the level. READ COMMITTED carries on with the newly committed row; PostgreSQL's REPEATABLE READ fails, because the row no longer matches its snapshot.
4. So read-compute-write in the app loses updates under READ COMMITTED. If the arithmetic is inside one statement, like `balance = balance + 20`, the expression is applied again to the new value after the wait, and nothing is lost.

::: why
An isolation level comes down to two questions: "Which moment does a read see?" and "On a clash, carry on or fail?"
:::

## Where it breaks

**REPEATABLE READ does not stop write skew.** The rule is "at least one doctor on call". Two doctors read "there are 2 of us, so I can leave" at the same moment, and each updated only their own row. The real responses, shortened to one line each:

```text
T1, T2> BEGIN ISOLATION LEVEL REPEATABLE READ;
T1> SELECT count(*) FROM doctors WHERE on_call;     → 2 (T2 also 2)
T1> UPDATE doctors SET on_call = false WHERE name = 'Kim';
T2> UPDATE doctors SET on_call = false WHERE name = 'Lee';
T1> COMMIT;  T2> COMMIT;                             → both COMMIT
setup> SELECT count(*) FROM doctors WHERE on_call;  → 0
```

They touched different rows, so they never clashed. Run in the same order under SERIALIZABLE, T2's COMMIT failed and one doctor stayed on call.

```text
T2> COMMIT;
      ERROR:  could not serialize access due to read/write dependencies among transactions
      DETAIL:  Reason code: Canceled on identification as a pivot, during commit attempt.
      HINT:  The transaction might succeed if retried.
setup> SELECT count(*) FROM doctors WHERE on_call;
      1
```

- **MySQL behaves differently.** Under InnoDB's default REPEATABLE READ, a plain SELECT reads the snapshot, but the MySQL manual says UPDATE and DELETE can affect rows another transaction has just committed. So figure 2's sequence would likely overwrite without an error on MySQL. MySQL wasn't available here, so this was not run. For locking reads, UPDATE and DELETE, MySQL also locks the gaps in the range it scanned (gap locks), so nobody can insert rows there: that is how it prevents phantoms.
- **PostgreSQL has no dirty reads.** Ask for READ UNCOMMITTED and you get READ COMMITTED behavior (docs).
- **SQLite** serializes writes by allowing one writer at a time, and its docs describe reads in write-ahead log (WAL) mode as snapshot isolation.
- **Failure is normal behavior.** If you use REPEATABLE READ or SERIALIZABLE, the app must have retry code: "on 40001, start over".

## Compared with

:::: compare
::: col
**READ COMMITTED (PostgreSQL default)**

Each statement sees the latest committed value. On a clash it waits, then carries on with the new value. Failures are rare, but the app must prevent lost updates itself (compute in one statement, or lock with `SELECT … FOR UPDATE`).
:::
::: col
**REPEATABLE READ (PostgreSQL)**

Sees the snapshot of its first read to the end. Updating a row someone changed after that read fails. It fails loudly instead of being quietly wrong, so you need retry code.
:::
::::

Think of a restaurant stock board. Two staff members both read "10 left", each takes one out and writes "9". Two items are gone, but the board says 9: a lost update. The fixes are the same too. Let only one person at the board at a time (a lock), write it as "take one off whatever is there" in one move (one statement), or check whether the number changed meanwhile and start over if it did (retry).

::: fold
**If you know JavaScript**

Even with a single thread, Node lets another request slip in at an `await`. That produces the same lost update as figure 2.

```javascript
let balance = 100;
const save = () => new Promise(resolve => setTimeout(resolve, 10));

async function add(n) {
  const read = balance;     // read
  await save();             // another request slips in here
  balance = read + n;       // write, computed from the old value
}

await Promise.all([add(10), add(20)]);
console.log(balance);
```

Output

```text
120
```

The fixes match as well: remove the gap between read and write (one statement, a lock), or notice the interference and try again (REPEATABLE READ's failure plus a retry).
:::

## Check yourself

::: check
In figure 1, READ COMMITTED's T1 saw 50 and REPEATABLE READ's T1 saw 100. Explain why in your own words, in terms of "which moment's value does it see".

READ COMMITTED sees what was committed when each statement began, so it sees T2's committed 50. REPEATABLE READ keeps the snapshot from the transaction's first read to the end, so it sees 100.
:::

::: check
Figure 2's READ COMMITTED run ended at 120. Without changing the isolation level, name two ways to make it 130.

Let the database do the arithmetic, as in `SET balance = balance + 10`, or lock the row when reading with `SELECT … FOR UPDATE` so the other side waits from its read onward. The second was run on PostgreSQL 17: T2's `FOR UPDATE` waited, then read 110, and the final value was 130.
:::

::: check
How should the app handle the error T2 got under REPEATABLE READ? Write the steps without looking.

Roll the transaction back and run it again from the start (the read). Reading again shows T1's committed 110, so it writes 130.
:::
