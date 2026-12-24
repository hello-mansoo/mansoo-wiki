---
{
  "title": "Locks and MVCC (multi-version concurrency control)",
  "summary": "Writers queue up behind locks, while readers look at an older version of the row, so reading never has to wait for writing."
}
---
## Why bother?

If two transactions change the same row at the same time, one change gets lost. So writes have to queue up (locks). But if reads also had to wait for writes to finish, one long write would freeze every screen that reads the data.

Multi-version concurrency control (MVCC) changes a row by **writing a new version and keeping the old one for a while**. A reader just looks at the version that fits its own point in time. In the PostgreSQL manual's words, the goal is that "reading never blocks writing and writing never blocks reading".

## Names first

- **Lock**: a marker that makes other transactions wait to do something to the same target. A **shared lock** can be held by many at once; an **exclusive lock** by only one.
- **Row lock**: a lock on a single row. UPDATE, DELETE and `SELECT … FOR UPDATE` take one, and it's released when the transaction ends.
- **Deadlock**: two transactions each waiting for a lock the other holds, so neither can ever move on.
- **Row version (tuple)**: the row as it looked at one point in time. PostgreSQL gives every version hidden columns: the id of the transaction that created it (`xmin`), the id of the one that deleted or replaced it (`xmax`, 0 if none), and its location (`ctid`, a page and slot number).
- **VACUUM / purge**: cleaning up old versions nobody will ever need to see again. PostgreSQL calls it VACUUM; MySQL InnoDB calls it purge.

Think of a wiki page's edit history. While someone is editing, others can still read the previous revision. But if two people edit the same page at the same time, one of them has to wait.

## Step by step

In PostgreSQL 17 we made a table (`acc`, with columns name and balance) and inserted one row, A = 100. A Python script drove three sessions (setup, T1, T2), sending commands in turn. The setup session uses the `heap_page_items` function from the `pageinspect` extension to look at the slots actually stored in page 0.

**Event 1 · An UPDATE makes a new version.**

::: sketch
```json
{"caption": "An UPDATE writes a new row version, readers pick a version by xmin/xmax, and VACUUM clears the old one (PostgreSQL 17)", "kind": "frames", "width": 680, "height": 320, "frames": [{"title": "Start", "add": [{"id": "page", "type": "box", "x": 16, "y": 36, "w": 470, "h": 196, "tone": "gray"}, {"id": "pt", "type": "text", "x": 18, "y": 20, "label": "page 0 (table acc)", "size": 18}, {"id": "hlp", "type": "text", "x": 34, "y": 64, "label": "slot", "tone": "mute", "size": 18}, {"id": "hval", "type": "text", "x": 112, "y": 64, "label": "value", "tone": "mute", "size": 18}, {"id": "hxmin", "type": "text", "x": 240, "y": 64, "label": "xmin", "tone": "mute", "size": 18}, {"id": "hxmax", "type": "text", "x": 358, "y": 64, "label": "xmax", "tone": "mute", "size": 18}, {"id": "t1", "type": "box", "x": 510, "y": 60, "w": 150, "h": 46, "label": "T1", "size": 20}, {"id": "t2", "type": "box", "x": 510, "y": 170, "w": 150, "h": 46, "label": "T2", "size": 20}, {"id": "lp1", "type": "box", "x": 30, "y": 84, "w": 70, "h": 46, "label": "1", "size": 20}, {"id": "val1", "type": "box", "x": 108, "y": 84, "w": 120, "h": 46, "label": "A = 100", "size": 20}, {"id": "xmin1", "type": "box", "x": 236, "y": 84, "w": 110, "h": 46, "label": "907", "size": 20}, {"id": "xmax1", "type": "box", "x": 354, "y": 84, "w": 110, "h": 46, "label": "0", "size": 20}], "note": "One row sits in slot 1. xmin is the id of the transaction that **created** this version (907); xmax is the one that **deleted (replaced)** it. 0 means nobody has yet.", "guess": {"ask": "T1 UPDATEs A to 50. What happens to slot 1?", "choices": ["overwritten with 50", "kept; slot 2 appears"], "answer": ["kept; slot 2 appears"]}}, {"title": "T1 UPDATE", "add": [{"id": "lp1", "type": "box", "x": 30, "y": 84, "w": 70, "h": 46, "label": "1", "size": 20}, {"id": "val1", "type": "box", "x": 108, "y": 84, "w": 120, "h": 46, "label": "A = 100", "size": 20}, {"id": "xmin1", "type": "box", "x": 236, "y": 84, "w": 110, "h": 46, "label": "907", "size": 20}, {"id": "xmax1", "type": "box", "x": 354, "y": 84, "w": 110, "h": 46, "label": "908", "tone": "red", "size": 20}, {"id": "lp2", "type": "box", "x": 30, "y": 146, "w": 70, "h": 46, "label": "2", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "val2", "type": "box", "x": 108, "y": 146, "w": 120, "h": 46, "label": "A = 50", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "xmin2", "type": "box", "x": 236, "y": 146, "w": 110, "h": 46, "label": "908", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "xmax2", "type": "box", "x": 354, "y": 146, "w": 110, "h": 46, "label": "0", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "t1", "type": "box", "x": 510, "y": 60, "w": 150, "h": 46, "label": "T1 (908)", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "t1s", "type": "text", "x": 510, "y": 128, "label": "not committed", "tone": "mute", "size": 18}], "note": "T1 (id 908) does not overwrite slot 1. It **writes a new version into slot 2** and puts its own id, 908, in slot 1's xmax. It hasn't committed yet.", "guess": {"ask": "T2 reads A now. What does it get?", "choices": ["100", "50"], "answer": ["100"]}}, {"title": "T2 reads", "add": [{"id": "t2", "type": "box", "x": 510, "y": 170, "w": 150, "h": 46, "label": "T2", "tone": "blue", "size": 20}, {"id": "rd", "type": "arrow", "x": 508, "y": 186, "x2": 468, "y2": 107, "tone": "blue"}, {"id": "t2s", "type": "text", "x": 510, "y": 238, "label": "read: 100", "tone": "blue", "size": 20}], "note": "T2 doesn't wait; it reads **100 from slot 1**. The transaction that deleted slot 1, 908, hasn't committed, so slot 1 is still alive, and slot 2, created by uncommitted 908, is invisible.", "guess": {"ask": "After T1 commits, T2 reads again. Value?", "choices": ["100", "50"], "answer": ["50"]}}, {"title": "COMMIT", "add": [{"id": "lp1", "type": "box", "x": 30, "y": 84, "w": 70, "h": 46, "label": "1", "tone": "gray", "size": 20}, {"id": "val1", "type": "box", "x": 108, "y": 84, "w": 120, "h": 46, "label": "A = 100", "tone": "gray", "size": 20}, {"id": "xmin1", "type": "box", "x": 236, "y": 84, "w": 110, "h": 46, "label": "907", "tone": "gray", "size": 20}, {"id": "xmax1", "type": "box", "x": 354, "y": 84, "w": 110, "h": 46, "label": "908", "tone": "gray", "size": 20}, {"id": "lp2", "type": "box", "x": 30, "y": 146, "w": 70, "h": 46, "label": "2", "tone": "blue", "size": 20}, {"id": "val2", "type": "box", "x": 108, "y": 146, "w": 120, "h": 46, "label": "A = 50", "tone": "blue", "size": 20}, {"id": "xmin2", "type": "box", "x": 236, "y": 146, "w": 110, "h": 46, "label": "908", "tone": "blue", "size": 20}, {"id": "xmax2", "type": "box", "x": 354, "y": 146, "w": 110, "h": 46, "label": "0", "tone": "blue", "size": 20}, {"id": "t1", "type": "box", "x": 510, "y": 60, "w": 150, "h": 46, "label": "T1 (908)", "tone": "blue", "size": 20}, {"id": "t1s", "type": "text", "x": 510, "y": 128, "label": "committed", "tone": "blue", "size": 18}, {"id": "rd", "type": "arrow", "x": 508, "y": 186, "x2": 468, "y2": 169, "tone": "blue"}, {"id": "t2s", "type": "text", "x": 510, "y": 238, "label": "read: 50", "tone": "blue", "size": 20}], "note": "T1 commits, so 908 is now committed. New reads see **slot 2 (50)**, and slot 1 becomes an old version nobody new will see.", "guess": {"ask": "What will VACUUM clean up?", "choices": ["slot 1", "slot 2"], "answer": ["slot 1"]}}, {"title": "VACUUM", "remove": ["rd", "t2s", "t1s"], "add": [{"id": "val1", "type": "box", "x": 108, "y": 84, "w": 120, "h": 46, "label": "(empty)", "tone": "gray", "size": 20}, {"id": "xmin1", "type": "box", "x": 236, "y": 84, "w": 110, "h": 46, "tone": "gray", "size": 20}, {"id": "xmax1", "type": "box", "x": 354, "y": 84, "w": 110, "h": 46, "tone": "gray", "size": 20}, {"id": "t1", "type": "box", "x": 510, "y": 60, "w": 150, "h": 46, "label": "T1", "size": 20}, {"id": "t2", "type": "box", "x": 510, "y": 170, "w": 150, "h": 46, "label": "T2", "size": 20}, {"id": "vac", "type": "text", "x": 18, "y": 270, "label": "VACUUM acc;", "tone": "red", "size": 20}], "note": "VACUUM cleared slot 1's contents: pageinspect shows its xmin and xmax empty. Only slot 2 remains as a live version."}]}
```
:::

Red is a cell that just changed, yellow hatching is a version not yet committed, and blue is the version T2 read. The numbers in the picture are taken straight from the responses below (columns are separated with `|`).

Output (PostgreSQL 17)

```text
setup> SELECT lp, t_xmin, t_xmax, t_ctid FROM heap_page_items(get_raw_page('acc', 0));
      1 | 907 | 0 | (0,1)
T1> BEGIN;
      BEGIN
T1> UPDATE acc SET balance = 50 WHERE name = 'A';
      UPDATE 1
setup> SELECT lp, t_xmin, t_xmax, t_ctid FROM heap_page_items(get_raw_page('acc', 0));
      1 | 907 | 908 | (0,2)
      2 | 908 | 0 | (0,2)
T2> SELECT ctid, xmin, xmax, balance FROM acc WHERE name = 'A';
      (0,1) | 907 | 908 | 100
T1> COMMIT;
      COMMIT
T2> SELECT ctid, xmin, xmax, balance FROM acc WHERE name = 'A';
      (0,2) | 908 | 0 | 50
setup> VACUUM acc;
      VACUUM
setup> SELECT lp, t_xmin, t_xmax, t_ctid FROM heap_page_items(get_raw_page('acc', 0));
      1 |  |  |
      2 | 908 | 0 | (0,2)
```

The row T2 read had a nonzero xmax and was still visible. The PostgreSQL manual notes this can mean "the deleting transaction hasn't committed yet".

**Event 2 · Writers wait for each other.** We started again from A = 100.

Output (PostgreSQL 17)

```text
T1> BEGIN;
      BEGIN
T1> UPDATE acc SET balance = 50 WHERE name = 'A';
      UPDATE 1
T2> SELECT balance FROM acc WHERE name = 'A';
      100
T2> UPDATE acc SET balance = 70 WHERE name = 'A';
      …(waiting)
T1> ROLLBACK;
      ROLLBACK
      T2 resumes: UPDATE 1
setup> SELECT balance FROM acc WHERE name = 'A';
      70
```

T2's SELECT didn't wait; it saw the old version (100). But T2's UPDATE **waited** for the row lock T1 held, and when T1 rolled back, it was released and wrote 70.

**Event 3 · Deadlock.** Starting from A = 100 and B = 100, T1 changes A then B, while T2 changes B then A.

Output (PostgreSQL 17)

```text
T1> BEGIN;
      BEGIN
T2> BEGIN;
      BEGIN
T1> UPDATE acc SET balance = balance - 10 WHERE name = 'A';
      UPDATE 1
T2> UPDATE acc SET balance = balance - 10 WHERE name = 'B';
      UPDATE 1
T1> UPDATE acc SET balance = balance + 10 WHERE name = 'B';
      …(waiting)
T2> UPDATE acc SET balance = balance + 10 WHERE name = 'A';
      ERROR:  deadlock detected
      DETAIL:  Process 719 waits for ShareLock on transaction 921; blocked by process 710.
      Process 710 waits for ShareLock on transaction 922; blocked by process 719.
      HINT:  See server log for query details.
      CONTEXT:  while updating tuple (0,1) in relation "acc"
      T1 resumes: UPDATE 1
T1> COMMIT;
      COMMIT
T2> COMMIT;
      ROLLBACK
setup> SELECT name, balance FROM acc ORDER BY name;
      A | 90
      B | 110
```

PostgreSQL detected the circular wait and cancelled T2; T1 carried on and finished. T2's COMMIT turned into ROLLBACK. The manual says which side gets cancelled is hard to predict, so don't rely on it.

## Why it works

1. If a read can see an old version, there's no reason for it to wait for a write to finish. That's why read-heavy services get much more throughput.
2. Versions alone can't settle two writes. If both build a new version on top of the same old value, one is lost, so writes to the same row are ordered with a lock.
3. A deadlock needs "holding a lock while waiting for another" and "a cycle" together. If every transaction locks rows **in the same order** (say, by name), no cycle can form.

## Where it breaks

- **Old versions take up space.** A long-open transaction keeps every old version since its start from being cleaned up, and the table bloats. The MySQL manual even advises committing read-only transactions regularly.
- **Storage differs.** PostgreSQL writes the new version into another slot of the table (slot 1 → slot 2 above). InnoDB updates the row in place and keeps what it needs to rebuild the old one in the undo log (MySQL manual).
- **`SELECT … FOR UPDATE`** takes a row lock even though it's a read. It announces "I'm about to change what I read", so other writers wait.
- **Whole-table locks**: most forms of PostgreSQL's `ALTER TABLE` take the strongest lock on the whole table and block even reads. That's why schema changes on a live system need care.

## Compared with

:::: compare
::: col
**Locks only**

Reads take shared locks too, so reads wait while someone writes. Simple, but with many reads the queue grows long.
:::
::: col
**MVCC**

Reads look at the version for their point in time and never wait. Only writers queue behind locks. The price: someone has to clean up old versions (VACUUM).
:::
::::

::: fold
**If you know JavaScript**

An immutable update (`state = { ...state, balance: 50 }`) doesn't change the old object; it makes a new one. Code that still holds the old object keeps seeing the old value. That's the same idea as MVCC's row versions. Just as the garbage collector frees old objects nobody references, VACUUM clears old versions nobody can see. The difference is that a database decides "who can still see it" by transaction time, not by references.
:::

## Check yourself

::: check
In event 2, T2's SELECT didn't wait but its UPDATE did. Why the difference?

The SELECT only needs the committed old version (100), so there's nothing to wait for. The UPDATE has to make a new version of the same row, and T1 holds that row's lock, so it waits until T1 ends.
:::

::: check
In the picture, what would T2 read again if T1 had rolled back instead of committing? Explain it with xmin and xmax.

100. Slot 2's creating transaction was cancelled, so slot 2 is visible to no one; the transaction in slot 1's xmax was cancelled too, so slot 1 stays alive. On PostgreSQL 17, slot 1's 100 was visible with the cancelled id still in its xmax.
:::

::: check
Fix it without looking: how would you change the code to remove event 3's deadlock?

Make both transactions change rows in the same order (say A → B). Then T2 just waits at A without grabbing B first, so no cycle forms.
:::
