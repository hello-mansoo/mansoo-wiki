---
{
  "title": "Databases and DBMSs",
  "summary": "A DBMS is the program that lets many programs use the same data at once, safely and fast."
}
---
## Why bother?

You bumped the view count twice. Why does it say 1? Writing data to a plain file works fine at first. Trouble starts when three things overlap.

1. **Several programs write at once.** Two requests read the same number, each adds 1 and writes it back, and one increment vanishes.
2. **Power fails halfway.** Money leaves account A, the power goes out, and it never reaches B.
3. **You need just the right rows, fast.** With 100 million records you can't read from the top every time.

Build all this into every program yourself and something will be wrong each time. So the job goes to one dedicated program: the DBMS.

## Names first

- **Database (DB)**: a collection of related data gathered for one purpose.
- **DBMS (database management system)**: the program that stores, reads and changes a database, and handles concurrent access and crash recovery. PostgreSQL, MySQL and SQLite are examples. In everyday talk a DBMS is also just called "the DB".
- **Schema**: the blueprint saying which tables have which columns of which types.
- **Query**: a request sent to the DBMS. Relational DBMSs take it in SQL (Structured Query Language).
- **Transaction**: several changes bundled into one unit that either all happen or none do.
- **Server vs embedded**: PostgreSQL and MySQL run as a separate server process you connect to over the network. SQLite has no server; it lives inside your program as a library and works on a single file directly.

Think of a librarian. If everyone walked into the stacks to shelve and pull books, it would be chaos in no time. One librarian who takes requests in turn, writes the loan ledger first and finds books through the catalog keeps order. The DBMS is that librarian.

## Step by step

We store a single view count. The file `count.json` holds `{"views": 0}`, and the DB table `counter` has one row with `views = 0`. Requests A and B arrive almost together, each wanting to add 1. We expect 2 at the end.

::: sketch
```json
{"caption": "Two +1s: the file loses one, the DB makes B wait and keeps 2", "kind": "frames", "width": 680, "height": 360, "frames": [{"title": "File, start", "add": [{"id": "hA", "type": "text", "x": 20, "y": 24, "label": "Request A", "tone": "mute", "size": 18}, {"id": "hS", "type": "text", "x": 250, "y": 24, "label": "Stored value", "tone": "mute", "size": 18}, {"id": "hB", "type": "text", "x": 460, "y": 24, "label": "Request B", "tone": "mute", "size": 18}, {"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "file: 0", "size": 22}], "note": "The file count.json holds a view count of 0. Requests A and B arrive almost together, each adding 1. We expect 2."}, {"title": "Both read", "add": [{"id": "a0", "type": "box", "x": 20, "y": 136, "w": 200, "h": 38, "label": "read → 0", "size": 19}, {"id": "b0", "type": "box", "x": 460, "y": 136, "w": 200, "h": 38, "label": "read → 0", "size": 19}, {"id": "ra", "type": "arrow", "x": 250, "y": 108, "x2": 220, "y2": 155, "tone": "gray"}, {"id": "rb", "type": "arrow", "x": 430, "y": 108, "x2": 460, "y2": 155, "tone": "gray"}], "note": "A and B both read the file and now hold **0**. Nobody has written yet.", "guess": {"ask": "A writes 1, then B writes 1. The file says?", "choices": ["1", "2"], "answer": ["1"]}}, {"title": "A writes", "remove": ["ra", "rb"], "add": [{"id": "a1", "type": "box", "x": 20, "y": 186, "w": 200, "h": 38, "label": "0 + 1 = 1 write", "tone": "blue", "size": 19}, {"id": "wa", "type": "arrow", "x": 220, "y": 205, "x2": 250, "y2": 100, "tone": "blue"}, {"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "file: 1", "tone": "blue", "size": 22}], "note": "A adds 1 to 0 and writes **1**. So far, so good."}, {"title": "B writes", "remove": ["wa"], "add": [{"id": "a1", "type": "box", "x": 20, "y": 186, "w": 200, "h": 38, "label": "0 + 1 = 1 write", "size": 19}, {"id": "b1", "type": "box", "x": 460, "y": 236, "w": 200, "h": 38, "label": "0 + 1 = 1 write", "tone": "red", "size": 19}, {"id": "wb", "type": "arrow", "x": 460, "y": 255, "x2": 430, "y2": 100, "tone": "red"}, {"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "file: 1", "tone": "red", "size": 22}, {"id": "msg", "type": "text", "x": 20, "y": 334, "label": "A's +1 is lost", "tone": "red", "size": 20}], "note": "B adds 1 to the 0 it read earlier and writes **1**, overwriting A's 1. Two increments, yet the count is 1.", "guess": {"ask": "In the DB, while A holds the write lock, B's UPDATE…", "choices": ["runs at once", "waits", "errors"], "answer": ["waits"]}}, {"title": "DB, A locks", "remove": ["a0", "b0", "a1", "b1", "wb", "msg"], "add": [{"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "DB: 1", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "a0", "type": "box", "x": 20, "y": 136, "w": 200, "h": 38, "label": "BEGIN · UPDATE +1", "tone": "blue", "size": 19}, {"id": "b0", "type": "box", "x": 460, "y": 186, "w": 200, "h": 38, "label": "UPDATE … waiting", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "msg", "type": "text", "x": 20, "y": 334, "label": "Not committed yet: other connections still see 0", "tone": "mute", "size": 18}], "note": "Now the DB. A takes the write lock and runs views = views + 1, so inside A it's **1**. B's UPDATE, arriving meanwhile, **waits**.", "guess": {"ask": "A commits, then B goes on. The final value?", "choices": ["1", "2"], "answer": ["2"]}}, {"title": "A commits", "add": [{"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "DB: 1", "size": 22}, {"id": "a0", "type": "box", "x": 20, "y": 136, "w": 200, "h": 38, "label": "BEGIN · UPDATE +1", "size": 19}, {"id": "a1", "type": "box", "x": 20, "y": 236, "w": 200, "h": 38, "label": "COMMIT", "tone": "blue", "size": 19}, {"id": "msg", "type": "text", "x": 20, "y": 334, "label": "A's 1 is now final", "tone": "blue", "size": 18}], "note": "A commits: 1 becomes final and the lock is released. B's turn."}, {"title": "B runs", "add": [{"id": "a1", "type": "box", "x": 20, "y": 236, "w": 200, "h": 38, "label": "COMMIT", "size": 19}, {"id": "b0", "type": "box", "x": 460, "y": 186, "w": 200, "h": 38, "label": "UPDATE … waiting", "size": 19}, {"id": "b1", "type": "box", "x": 460, "y": 286, "w": 200, "h": 38, "label": "1 + 1 = 2 write", "tone": "blue", "size": 19}, {"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "DB: 2", "tone": "blue", "size": 22}, {"id": "msg", "type": "text", "x": 20, "y": 334, "label": "B waited more than 0.3 s", "tone": "mute", "size": 18}], "note": "B's UPDATE reads and writes in one statement, so it reads **the committed 1** and writes 2. Two increments, **2**."}]}
```
:::

The middle shows the stored value; the sides show what each request did. Yellow means waiting, or a value not yet final.

On the file side, the program itself does "read → add 1 → write". On the DB side, B sends its `UPDATE` while A holds the write lock, and we time whether B really waits.

```python
import json, os, sqlite3, tempfile, threading, time

folder = tempfile.mkdtemp()
path = os.path.join(folder, "count.json")
def read():
    with open(path) as f:
        return json.load(f)
def write(d):
    with open(path, "w") as f:
        json.dump(d, f)

write({"views": 0})
a = read()                     # A reads: 0
b = read()                     # B reads too: 0
a["views"] += 1; write(a)      # A writes 1
b["views"] += 1; write(b)      # B writes 1 too -> A's 1 is overwritten
print("file:", read())

dbfile = os.path.join(folder, "count.db")
setup = sqlite3.connect(dbfile)
setup.execute("CREATE TABLE counter (views INTEGER)")
setup.execute("INSERT INTO counter VALUES (0)")
setup.commit()

def request_b():
    con = sqlite3.connect(dbfile, timeout=5, isolation_level=None)
    start = time.time()
    con.execute("UPDATE counter SET views = views + 1")   # waits until A is done
    print("Did B wait more than 0.3 s?", time.time() - start > 0.3)

con_a = sqlite3.connect(dbfile, isolation_level=None)
con_a.execute("BEGIN IMMEDIATE")                           # A takes the write lock
con_a.execute("UPDATE counter SET views = views + 1")
t = threading.Thread(target=request_b)
t.start()
time.sleep(0.5)
con_a.execute("COMMIT")                                    # now it's B's turn
t.join()
print("DB:", setup.execute("SELECT views FROM counter").fetchone())
```

Output

```text
file: {'views': 1}
Did B wait more than 0.3 s? True
DB: (2,)
```

The point is that `views = views + 1` puts the read and the write **inside one statement**. While one request changes the value, the DBMS lets no other write slip in, so two simultaneous requests still give 2.

## Why it works

1. **Concurrency**: if another request slips in between a read and a write, a value is lost. The DBMS closes that gap with locks or row versions.
2. **Crashes**: changes are first written to a log (WAL, write-ahead log) and only then to the real files. If the power fails halfway, the log tells the DBMS how to finish or undo.
3. **Speed**: SQL says only "what you want"; the planner decides "how to find it" using indexes and the like. That's why adding an index can speed things up without touching app code.

## Where it breaks

- For a small settings file only you use, a DBMS is dead weight. There are no concurrent writes or recovery to worry about.
- SQLite is a DBMS too. It has no server but still gives you transactions and SQL. It does, however, lock the whole database file for writing, so above B waited for A's commit as a whole. The official docs recommend a server DBMS when many clients write at once over a network.
- Even with a DBMS, if the app splits the work into two statements ("SELECT to read → add 1 in the app → UPDATE to write"), the file problem comes right back. That's where transactions and isolation levels come in.

## Compared with

:::: compare
::: col
**Saving to a file yourself**

Your program must close the gap between read and write itself, and handle crashes and searching on its own.
:::
::: col
**Leaving it to a DBMS**

One statement, `UPDATE … SET views = views + 1`, and the DBMS handles turns, recovery and searching. Committed values survive a crash.
:::
::::

::: fold
**If you know JavaScript**

A JavaScript object lives only in one process's memory and disappears when that process ends. Node.js runs your code on a single thread, so nothing slips into the middle of `+= 1`, but that guarantee is gone the moment several servers share the same value. A DBMS guards one shared state for many processes and many servers.

```javascript
const store = { views: 0 };   // lives only in this process's memory
store.views += 1;
console.log(store);           // gone when the process ends
```

Output

```text
{ views: 1 }
```
:::

## Check yourself

::: check
Explain, in terms of read and write order, why the file example ended at 1.

A and B both read 0, then each wrote 1. B's 1 overwrote A's 1, so A's increment was lost.
:::

::: check
What code shape brings the same problem back even with a DBMS?

Two statements: read with `SELECT views`, add 1 in the app, then write with `UPDATE … SET views = computed value`. If two requests read the same value, one increment vanishes again.
:::

::: check
In one sentence, what is the biggest structural difference between PostgreSQL and SQLite?

You connect to PostgreSQL as a separate running server, while SQLite has no server and works on one file directly inside your program.
:::
