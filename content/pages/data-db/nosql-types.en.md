---
{
  "title": "Kinds of NoSQL: key-value, document, wide-column, graph",
  "summary": "Instead of tables and joins, these databases store data as key-value pairs, documents, wide columns or graphs, each tuned to one way of reading it."
}
---
## Why bother?

A relational database can answer almost any question. In return it normalizes data into many tables and joins them back together when you read. But some services ask only a few kinds of questions, in enormous volume: "fetch the session for this key" hundreds of thousands of times a second, "one post with all its comments at once", "friends of friends of friends".

Then it pays to pick a storage shape for that one access pattern and to split the data easily across servers. The databases built that way are grouped together as NoSQL. All they share is not using "tables + joins" as the default, and they come in four main shapes.

## Names first

- **Key-value store**: put and get one value by one key. The database never looks inside the value. Examples: Redis, the Amazon Dynamo family.
- **Document database**: stores whole documents, such as JSON, which can hold arrays and other documents. MongoDB stores BSON (binary JSON), and its manual gives a maximum size of 16 MiB per document.
- **Wide-column store**: groups data by a partition key and keeps the rows inside a partition sorted. Rows may have many columns, sparsely filled. Examples: Bigtable, Cassandra. The Cassandra docs say it began by combining Dynamo's distribution and replication with Bigtable's data model.
- **Graph database**: stores nodes (things such as people or posts) and typed, directed relationships, and you ask by following them (traversal). Example: Neo4j and its query language, Cypher.
- **Partition key**: the key that decides which server holds the data. A query needs it to find things quickly.

As storage, a key-value store is a wall of numbered lockers, a document is a moving box with all of one person's things, a wide-column store is a filing cabinet with folders sorted by name, and a graph is a map of people joined by string.

## Step by step

At the start there are two users, Aira and Jun, and Jun follows Aira. One event happens: **Aira writes post 1, and Jun comments on it.** Let's see, one by one, what five kinds of database hold after it, and in what shape.

::: sketch
```json
{"caption": "One event (a post and a comment) stored relational, key-value, document, wide-column and graph style", "kind": "frames", "width": 760, "height": 380, "frames": [{"title": "Relational", "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "Relational · two tables, joined when read", "tone": "mute", "size": 18}, {"id": "tp", "type": "text", "x": 20, "y": 56, "label": "POSTS", "tone": "mute", "size": 18}, {"id": "tc", "type": "text", "x": 400, "y": 56, "label": "COMMENTS", "tone": "mute", "size": 18}, {"id": "ph0", "type": "box", "x": 20, "y": 76, "w": 104, "h": 34, "label": "POST_ID", "tone": "mute", "size": 18}, {"id": "pr0", "type": "box", "x": 20, "y": 116, "w": 104, "h": 34, "label": "1", "size": 18}, {"id": "ph1", "type": "box", "x": 128, "y": 76, "w": 104, "h": 34, "label": "AUTHOR", "tone": "mute", "size": 18}, {"id": "pr1", "type": "box", "x": 128, "y": 116, "w": 104, "h": 34, "label": "Aira", "size": 18}, {"id": "ph2", "type": "box", "x": 236, "y": 76, "w": 104, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "pr2", "type": "box", "x": 236, "y": 116, "w": 104, "h": 34, "label": "Hello", "size": 18}, {"id": "ch0", "type": "box", "x": 400, "y": 76, "w": 74, "h": 34, "label": "C_ID", "tone": "mute", "size": 18}, {"id": "cr0", "type": "box", "x": 400, "y": 116, "w": 74, "h": 34, "label": "c1", "size": 18}, {"id": "ch1", "type": "box", "x": 478, "y": 76, "w": 108, "h": 34, "label": "POST_ID", "tone": "mute", "size": 18}, {"id": "cr1", "type": "box", "x": 478, "y": 116, "w": 108, "h": 34, "label": "1", "size": 18}, {"id": "ch2", "type": "box", "x": 590, "y": 76, "w": 74, "h": 34, "label": "BY", "tone": "mute", "size": 18}, {"id": "cr2", "type": "box", "x": 590, "y": 116, "w": 74, "h": 34, "label": "Jun", "size": 18}, {"id": "ch3", "type": "box", "x": 668, "y": 76, "w": 84, "h": 34, "label": "TEXT", "tone": "mute", "size": 18}, {"id": "cr3", "type": "box", "x": 668, "y": 116, "w": 84, "h": 34, "label": "Nice", "size": 18}, {"id": "j1", "type": "line", "x": 532, "y": 150, "x2": 532, "y2": 196, "tone": "blue"}, {"id": "j2", "type": "line", "x": 532, "y": 196, "x2": 72, "y2": 196, "label": "JOIN ON POST_ID", "tone": "blue", "size": 18}, {"id": "j3", "type": "arrow", "x": 72, "y": 196, "x2": 72, "y2": 152, "tone": "blue"}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "Post page = join POSTS and COMMENTS at read time", "size": 18}], "note": "A relational database keeps posts and comments in separate tables and joins them on `POST_ID` when reading. It can answer any question, but it does the work at read time.", "guess": {"ask": "In the key-value store, how many keys does the post page fetch?", "choices": ["1", "2", "one JOIN"], "answer": ["2"]}}, {"title": "Key-value", "remove": ["tp", "tc", "ph0", "pr0", "ph1", "pr1", "ph2", "pr2", "ch0", "cr0", "ch1", "cr1", "ch2", "cr2", "ch3", "cr3", "j1", "j2", "j3"], "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "Key-value · one key → one value", "tone": "mute", "size": 18}, {"id": "k0", "type": "box", "x": 20, "y": 80, "w": 150, "h": 50, "label": "post:1", "tone": "blue", "size": 18}, {"id": "ka0", "type": "arrow", "x": 172, "y": 105, "x2": 222, "y2": 105}, {"id": "v0", "type": "box", "x": 224, "y": 80, "w": 516, "h": 50, "label": "{\"author\":\"Aira\",\"title\":\"Hello\"}", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "k1", "type": "box", "x": 20, "y": 170, "w": 150, "h": 50, "label": "comments:1", "tone": "blue", "size": 18}, {"id": "ka1", "type": "arrow", "x": 172, "y": 195, "x2": 222, "y2": 195}, {"id": "v1", "type": "box", "x": 224, "y": 170, "w": 516, "h": 50, "label": "[{\"by\":\"Jun\",\"text\":\"Nice\"}]", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "Post page = 2 GETs · the database never looks inside a value", "size": 18}], "note": "A key-value store puts and gets values by key only. To the database a value is just a blob. With the post and its comments under two keys, the post page fetches **2 times**.", "guess": {"ask": "How many reads does the document database need for the post page?", "choices": ["1", "2", "one per comment"], "answer": ["1"]}}, {"title": "Document", "remove": ["k0", "ka0", "v0", "k1", "ka1", "v1"], "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "Document · what is read together lives in one document", "tone": "mute", "size": 18}, {"id": "dbox", "type": "box", "x": 20, "y": 64, "w": 720, "h": 196, "tone": "blue", "fill": "hachure"}, {"id": "dl0", "type": "text", "x": 44, "y": 100, "label": "{ \"_id\": 1, \"author\": \"Aira\", \"title\": \"Hello\",", "size": 18}, {"id": "dl1", "type": "text", "x": 44, "y": 142, "label": "  \"comments\": [", "size": 18}, {"id": "dl2", "type": "text", "x": 44, "y": 184, "label": "      { \"by\": \"Jun\", \"text\": \"Nice\" }", "size": 18}, {"id": "dl3", "type": "text", "x": 44, "y": 226, "label": "  ] }", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "Post page = read 1 document", "size": 18}], "note": "The document database puts the comments **inside** the post document. The post page reads one document. But a question across posts, like \"every comment Jun wrote\", must search every document."}, {"title": "Wide-column", "remove": ["dbox", "dl0", "dl1", "dl2", "dl3"], "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "Wide-column · partition key = author", "tone": "mute", "size": 18}, {"id": "pa", "type": "box", "x": 20, "y": 64, "w": 720, "h": 120, "tone": "blue", "fill": "hachure"}, {"id": "pal", "type": "text", "x": 40, "y": 90, "label": "partition Aira", "tone": "blue", "size": 18}, {"id": "w0", "type": "box", "x": 40, "y": 116, "w": 150, "h": 44, "label": "post:1", "size": 18}, {"id": "w1", "type": "box", "x": 200, "y": 116, "w": 220, "h": 44, "label": "title = Hello", "size": 18}, {"id": "w2", "type": "box", "x": 430, "y": 116, "w": 290, "h": 44, "label": "c1 = Jun: Nice", "size": 18}, {"id": "pj", "type": "box", "x": 20, "y": 204, "w": 720, "h": 60, "label": "partition Jun · no posts yet", "tone": "gray", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "Aira's latest posts = one sorted range inside one partition", "size": 18}], "note": "A wide-column store splits data by partition key (the author) and spreads the partitions over servers. Rows in one partition sit together, sorted, so \"Aira's latest posts\" is fast.", "guess": {"ask": "How many relationships does the graph get?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "Graph", "remove": ["pa", "pal", "w0", "w1", "w2", "pj"], "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "Graph · nodes and relationships", "tone": "mute", "size": 18}, {"id": "n_Jun", "type": "circle", "x": 150, "y": 230, "r": 46, "label": "Jun", "size": 18}, {"id": "n_Aira", "type": "circle", "x": 380, "y": 110, "r": 46, "label": "Aira", "size": 18}, {"id": "n_post1", "type": "circle", "x": 610, "y": 230, "r": 46, "label": "post 1", "size": 18}, {"id": "e_Jun_Aira", "type": "arrow", "x": 191, "y": 209, "x2": 339, "y2": 131}, {"id": "le_Jun_Aira", "type": "text", "x": 150, "y": 150, "label": "FOLLOWS", "size": 18}, {"id": "e_Jun_post1", "type": "arrow", "x": 196, "y": 230, "x2": 564, "y2": 230}, {"id": "le_Jun_post1", "type": "text", "x": 326, "y": 210, "label": "COMMENTED", "size": 18}, {"id": "e_Aira_post1", "type": "arrow", "x": 421, "y": 131, "x2": 569, "y2": 209}, {"id": "le_Aira_post1", "type": "text", "x": 510, "y": 150, "label": "WROTE", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "Ask by following relationships", "size": 18}], "note": "A graph database stores people and posts as nodes, and follows, wrote and commented as directed relationships. There are **3** in all.", "guess": {"ask": "How many relationships to follow from Jun to the posts of people Jun follows?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "Traverse", "add": [{"id": "n_Jun", "type": "circle", "x": 150, "y": 230, "r": 46, "label": "Jun", "tone": "red", "fill": "hachure", "size": 18}, {"id": "n_Aira", "type": "circle", "x": 380, "y": 110, "r": 46, "label": "Aira", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "n_post1", "type": "circle", "x": 610, "y": 230, "r": 46, "label": "post 1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "e_Jun_Aira", "type": "arrow", "x": 191, "y": 209, "x2": 339, "y2": 131, "tone": "blue"}, {"id": "le_Jun_Aira", "type": "text", "x": 150, "y": 150, "label": "FOLLOWS", "tone": "blue", "size": 18}, {"id": "e_Jun_post1", "type": "arrow", "x": 196, "y": 230, "x2": 564, "y2": 230}, {"id": "le_Jun_post1", "type": "text", "x": 326, "y": 210, "label": "COMMENTED", "size": 18}, {"id": "e_Aira_post1", "type": "arrow", "x": 421, "y": 131, "x2": 569, "y2": 209, "tone": "blue"}, {"id": "le_Aira_post1", "type": "text", "x": 510, "y": 150, "label": "WROTE", "tone": "blue", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "Jun → FOLLOWS → Aira → WROTE → post 1", "tone": "blue", "size": 18}], "note": "From Jun follow FOLLOWS to Aira, then WROTE to post 1. **2 hops** get there. With tables this question takes two JOINs."}]}
```
:::

Blue is the path that database answers quickly; gray is a value the database doesn't look into. The red node in the last frame is the starting point.

Here are the same shapes as Python data structures, with a few questions.

```python
import json

# The event: Aira writes post 1 and Jun comments on it. Jun follows Aira.
kv = {"post:1": json.dumps({"author": "Aira", "title": "Hello"}),        # the value is a blob the database never looks into
      "comments:1": json.dumps([{"by": "Jun", "text": "Nice"}])}
doc = {"_id": 1, "author": "Aira", "title": "Hello",
       "comments": [{"by": "Jun", "text": "Nice"}]}                      # comments go inside the post
wide = {"Aira": {"post:1": {"title": "Hello", "c1": "Jun: Nice"}}}       # partition key = author
graph = {"Jun": [("FOLLOWS", "Aira"), ("COMMENTED", "post:1")],
         "Aira": [("WROTE", "post:1")]}                                  # node → (relationship, node)

print("key-value · post page =", [kv["post:1"], kv["comments:1"]])
print("document  · post page =", doc["title"], [c["by"] for c in doc["comments"]])
print("wide      · Aira partition =", list(wide["Aira"]))
follows = [n for rel, n in graph["Jun"] if rel == "FOLLOWS"]
print("graph     · posts by people Jun follows =", [p for f in follows for rel, p in graph.get(f, []) if rel == "WROTE"])

# A question outside the planned access: in key-value, "Jun's comments" has no key, so open everything
opened = 0
found = []
for key, value in kv.items():
    opened += 1
    if key.startswith("comments:"):
        found += [c for c in json.loads(value) if c["by"] == "Jun"]
print("key-value · Jun's comments =", found, f"(opened all {opened} keys)")
```

Output

```text
key-value · post page = ['{"author": "Aira", "title": "Hello"}', '[{"by": "Jun", "text": "Nice"}]']
document  · post page = Hello ['Jun']
wide      · Aira partition = ['post:1']
graph     · posts by people Jun follows = ['post:1']
key-value · Jun's comments = [{'by': 'Jun', 'text': 'Nice'}] (opened all 2 keys)
```

The last line matters. The key-value store has no key for "who wrote the comment", so we opened every key. Here that's 2; in real life it's hundreds of millions.

| Store | Shape after the event | Answers quickly |
|---|---|---|
| Relational | (1, Aira) in `POSTS`, (c1, 1, Jun) in `COMMENTS` | anything, but joins at read time |
| Key-value | `post:1`, `comments:1` → blobs | get by a known key |
| Document | one post document holding a comment array | the post and its comments at once |
| Wide-column | sorted row `post:1` in partition `Aira` | a range inside one partition |
| Graph | 3 nodes, 3 relationships | following relationships several hops |

## Where it breaks

- **Questions outside the planned access are expensive.** As in the last line of the code, without the key you scan everything. That's why NoSQL design starts from **the list of questions**.
- **You manage the copies yourself.** Copy the author's name into every document and a name change means editing every document. That's the price of denormalization.
- **Transaction and consistency guarantees differ by product.** Whether you can change several documents or partitions at once, and when replicas catch up, must be checked in each product's docs. Neither "NoSQL has no transactions" nor "it does" is true in general.
- **Relational databases hold documents too.** With types such as PostgreSQL's JSON, one database can mix tables and documents.

## Check yourself

::: check
The post page shows "the post plus all its comments" at once. Name one way a document database beats a relational one here, and one problem it brings.

The comments live inside the post document, so one read does it and there's no join. But with very many comments the document grows (MongoDB caps it at 16 MiB), and a question across posts, like "every comment Jun wrote", must search every document.
:::

::: check
In a wide-column store the partition key is the author. Give one fast question and one slow one.

Fast: one author's latest posts (a sorted range inside one partition). Slow: every post written on a given date (it must search every partition).
:::

::: check
Rebuild it without looking: if Jun writes post 2 and Aira comments on it, how many nodes and relationships does the graph have?

4 nodes: Jun, Aira, post 1, post 2. 5 relationships: the original 3, plus Jun-WROTE→post 2 and Aira-COMMENTED→post 2.
:::
