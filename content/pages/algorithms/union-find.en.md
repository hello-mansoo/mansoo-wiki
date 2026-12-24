---
{
  "title": "Union-Find · Disjoint Set Union (DSU)",
  "summary": "Give each group one representative, and merge groups or check whether two items share a group in almost O(1)."
}
---
## Why bother?

"If x is like y, and y is like z, then x is like z." When 200,000 such relations pour in, how do you tell at once whether two words belong to the same group?

Say you compare two texts, treating similar words as the same word. Each text has up to 100,000 words, plus up to 200,000 relations saying "these two words are similar". Read the tilde (~) as "is similar to": if x~y and y~z, then x~z. You need two operations. When a relation arrives, **merge** two groups; when comparing, **check whether two words are in the same group**. Both must be close to instant.

1. **Keep a word list per group**, and "which group is hi in?" means searching lists, while a merge means moving a whole list.
2. **Write each word's representative next to it**, and checking is fast, but a merge means rewriting the representative of every word in one group.
3. **Write down only "the one directly above"**, and the representative is found by following upward to the top, while a merge only changes what sits above one representative. That's union-find.

## Names first

- **Disjoint sets**: groups that never overlap. Each element belongs to exactly one group.
- **Union-find (disjoint set union, DSU)**: a data structure that manages disjoint sets with two operations, merge (union) and find the representative (find).
- **Parent**: for each element, "the element directly above". An element that is its own parent is at the top. One group is a tree with that top element as its root.
- **Representative = root**: the element at the top of the tree. It can differ from the parent (with hi → hello → my, hi's parent is hello but its representative is my).
- **find(x)**: follow parents up from x and return the representative. It costs as many steps as it climbs.
- **union(x, y)**: find both representatives; if they differ, put one under the other.
- **Union by rank**: each representative records an upper bound on its tree's height (its rank), and the lower tree goes under the higher one.
- **Path compression**: find rewrites the parent of every element it passed to the representative, so the next find takes one step.

Think of a company org chart. If every employee records only their direct boss, you can follow the chain up and compare CEOs to tell whether two people work for the same company. When two companies merge, you just write one CEO's name above the other.

## Where we start

A's text is `hello my name is mina`, and B's is `hi mina is my name`. There are four relations: hello~hi, my~mina, my~name and name~is.

| Word | hello | my | name | is | mina | hi |
|---|---|---|---|---|---|---|
| Parent | hello | my | name | is | mina | hi |
| Rank | 0 | 0 | 0 | 0 | 0 | 0 |

All six words are their own parent. We start with six trees, six groups.

## Step by step

The rule: **for each relation, find both representatives; if they differ, put the lower-rank one under the higher-rank one. If the ranks are equal, put the second under the first and raise the first one's rank by 1.**

::: sketch
```json
{"caption": "Six words merged by rank, then a path compressed", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Start", "note": "All 6 words are groups of one. Each is its own parent, and every rank is 0. The relation hello~hi arrives.", "add": [{"id": "whello", "type": "circle", "x": 476, "y": 92, "r": 36, "label": "hello"}, {"id": "wmy", "type": "circle", "x": 268, "y": 92, "r": 36, "label": "my"}, {"id": "wname", "type": "circle", "x": 164, "y": 92, "r": 36, "label": "name"}, {"id": "wis", "type": "circle", "x": 372, "y": 92, "r": 36, "label": "is"}, {"id": "wmina", "type": "circle", "x": 60, "y": 92, "r": 36, "label": "mina"}, {"id": "whi", "type": "circle", "x": 580, "y": 92, "r": 36, "label": "hi"}, {"id": "rhello", "type": "text", "x": 448, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "rname", "type": "text", "x": 136, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "ris", "type": "text", "x": 344, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "rmina", "type": "text", "x": 32, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "rhi", "type": "text", "x": 552, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}], "guess": {"ask": "hello~hi: who goes under whom?", "choices": ["hi → hello", "hello → hi"], "answer": ["hi → hello"]}}, {"title": "hello~hi", "note": "hello~hi. find(hello) = hello, find(hi) = hi. Equal ranks, so the second root **hi** goes under the first root hello, and hello's rank rises to **1**. 5 groups.", "add": [{"id": "whi", "type": "circle", "x": 580, "y": 212, "r": 36, "label": "hi", "tone": "red"}, {"id": "rhello", "type": "text", "x": 448, "y": 40, "size": 18, "tone": "red", "label": "rank 1"}, {"id": "phi", "type": "arrow", "x": 556, "y": 185, "x2": 501, "y2": 121, "tone": "red"}], "remove": ["rhi"], "guess": {"ask": "Next, my~mina: who goes under whom?", "choices": ["mina → my", "my → mina"], "answer": ["mina → my"]}}, {"title": "my~mina", "note": "my~mina. find(my) = my, find(mina) = mina. Equal ranks, so the second root **mina** goes under the first root my, and my's rank rises to **1**. 4 groups.", "add": [{"id": "wmina", "type": "circle", "x": 60, "y": 212, "r": 36, "label": "mina", "tone": "red"}, {"id": "whi", "type": "circle", "x": 580, "y": 212, "r": 36, "label": "hi"}, {"id": "rhello", "type": "text", "x": 448, "y": 40, "size": 18, "tone": "mute", "label": "rank 1"}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "red", "label": "rank 1"}, {"id": "pmina", "type": "arrow", "x": 91, "y": 194, "x2": 235, "y2": 111, "tone": "red"}, {"id": "phi", "type": "arrow", "x": 556, "y": 185, "x2": 501, "y2": 121}], "remove": ["rmina"], "guess": {"ask": "Next, my~name: who goes under whom?", "choices": ["name → my", "my → name"], "answer": ["name → my"]}}, {"title": "my~name", "note": "my~name. find(my) = my, find(name) = name. The lower-rank **name** goes under the higher my. The taller tree's height doesn't change, so neither does its rank. 3 groups.", "add": [{"id": "wname", "type": "circle", "x": 164, "y": 212, "r": 36, "label": "name", "tone": "red"}, {"id": "wmina", "type": "circle", "x": 60, "y": 212, "r": 36, "label": "mina"}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "mute", "label": "rank 1"}, {"id": "pname", "type": "arrow", "x": 188, "y": 185, "x2": 243, "y2": 121, "tone": "red"}, {"id": "pmina", "type": "arrow", "x": 91, "y": 194, "x2": 235, "y2": 111}], "remove": ["rname"], "guess": {"ask": "Next, name~is: whom does is go under?", "choices": ["name", "my"], "answer": ["my"]}}, {"title": "name~is", "note": "name~is. find(name) = my, find(is) = is. name's representative is **my**, not name itself. The lower-rank **is** goes under the higher my. The taller tree's height doesn't change, so neither does its rank. 2 groups.", "add": [{"id": "wmy", "type": "circle", "x": 268, "y": 92, "r": 36, "label": "my", "tone": "blue"}, {"id": "wname", "type": "circle", "x": 164, "y": 212, "r": 36, "label": "name", "tone": "blue"}, {"id": "wis", "type": "circle", "x": 372, "y": 212, "r": 36, "label": "is", "tone": "red"}, {"id": "pname", "type": "arrow", "x": 188, "y": 185, "x2": 243, "y2": 121}, {"id": "pis", "type": "arrow", "x": 348, "y": 185, "x2": 293, "y2": 121, "tone": "red"}], "remove": ["ris"], "guess": {"ask": "In how many positions do the two words share a representative?", "choices": ["3", "4", "5"], "answer": ["5"]}}, {"title": "Score", "note": "Compare find for the words in the same position of A and B. hello/hi both give hello; the other four pairs all give my. **Score 5**.", "add": [{"id": "wmy", "type": "circle", "x": 268, "y": 92, "r": 36, "label": "my"}, {"id": "wname", "type": "circle", "x": 164, "y": 212, "r": 36, "label": "name"}, {"id": "wis", "type": "circle", "x": 372, "y": 212, "r": 36, "label": "is"}, {"id": "pis", "type": "arrow", "x": 348, "y": 185, "x2": 293, "y2": 121}, {"id": "score", "type": "text", "x": 40, "y": 332, "size": 22, "tone": "blue", "label": "5 of 5 positions share a representative → score 5"}], "guess": {"ask": "Bonus, mina~hi: who goes under whom?", "choices": ["hello → my", "my → hello"], "answer": ["hello → my"]}}, {"title": "mina~hi", "note": "One more relation, as a bonus: mina~hi. find(mina) = my, find(hi) = hello. mina's representative is **my**, not mina itself. Equal ranks, so the second root **hello** goes under the first root my, and my's rank rises to **2**. 1 group.", "add": [{"id": "whello", "type": "circle", "x": 476, "y": 212, "r": 36, "label": "hello", "tone": "red"}, {"id": "wmy", "type": "circle", "x": 268, "y": 92, "r": 36, "label": "my", "tone": "blue"}, {"id": "wmina", "type": "circle", "x": 60, "y": 212, "r": 36, "label": "mina", "tone": "blue"}, {"id": "whi", "type": "circle", "x": 580, "y": 332, "r": 36, "label": "hi"}, {"id": "phello", "type": "arrow", "x": 445, "y": 194, "x2": 301, "y2": 111, "tone": "red"}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "red", "label": "rank 2"}, {"id": "phi", "type": "arrow", "x": 556, "y": 305, "x2": 501, "y2": 241}], "remove": ["rhello", "score"], "guess": {"ask": "After find(hi), who is hi's parent?", "choices": ["hello", "my"], "answer": ["my"]}}, {"title": "find(hi): path compression", "note": "find(hi) climbs hi → hello → my. On the way back it rewrites hi's parent from hello straight to the representative **my** (path compression). The next find(hi) takes one step.", "add": [{"id": "whello", "type": "circle", "x": 476, "y": 212, "r": 36, "label": "hello"}, {"id": "wmina", "type": "circle", "x": 60, "y": 212, "r": 36, "label": "mina"}, {"id": "whi", "type": "circle", "x": 268, "y": 212, "r": 36, "label": "hi", "tone": "blue"}, {"id": "phello", "type": "arrow", "x": 445, "y": 194, "x2": 301, "y2": 111}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "mute", "label": "rank 2"}, {"id": "phi", "type": "arrow", "x": 268, "y": 176, "x2": 268, "y2": 130, "tone": "blue"}]}]}
```
:::

An arrow means "my parent is over there", and a circle with a rank above it is a representative. Red is what was just attached; blue is the path find walked. The last two pictures add one bonus relation to show path compression.

Running find and union written by this rule gives the same result as the picture.

```python
from collections import defaultdict

def find(parent, word):
    if parent[word] != word:
        parent[word] = find(parent, parent[word])   # path compression
    return parent[word]

def union(parent, rank, word1, word2):
    root1 = find(parent, word1)
    root2 = find(parent, word2)
    if root1 != root2:
        if rank[root1] < rank[root2]:
            parent[root1] = root2
        elif rank[root1] > rank[root2]:
            parent[root2] = root1
        else:                                       # equal heights:
            parent[root2] = root1                   # second goes under first
            rank[root1] += 1

A = "hello my name is mina".split()
B = "hi mina is my name".split()
parent = {w: w for w in A + B}                      # everyone alone at first
rank = defaultdict(int)
for w1, w2 in [("hello", "hi"), ("my", "mina"), ("my", "name"), ("name", "is")]:
    union(parent, rank, w1, w2)

print({w: p for w, p in parent.items() if w != p})  # non-root word → parent
print("score:", sum(find(parent, a) == find(parent, b) for a, b in zip(A, B)))
```

Output

```text
{'name': 'my', 'is': 'my', 'mina': 'my', 'hi': 'hello'}
score: 5
```

## Why it works

**Why link representatives?** Changing the arrow of a word that isn't a representative erases its old path. If name's parent became is, for instance, name would fall out of my's group. A representative has no path upward, so changing it is safe.

**Why put the lower tree underneath?** find costs as many steps as it climbs. Putting representative X under representative Y moves every element of X's tree one step further from the top. So the lower tree should go underneath, and rank is the "upper bound on my tree's height" note that makes that call.

**Why does rank keep the height at most log₂N?** A short chain of reasoning. N is the number of elements, 2ʳ is 2 multiplied by itself r times, and log₂N is how many times you can halve N before reaching 1.

1. A representative of rank r has at least 2ʳ elements in its tree.
2. At the start, rank 0 and 1 element = 2⁰, so it holds.
3. Merging two trees of different rank keeps the bigger rank and only adds elements, so it still holds.
4. Rank goes up to r + 1 only when two trees of the **same** rank r merge. Each has at least 2ʳ elements, so together they have at least 2ʳ⁺¹.
5. Height never exceeds rank. So 2^height ≤ 2^rank ≤ N, which means **height ≤ log₂N**. With 100,000 words the height is at most 16.

The bound is reached. Merge 2ᵏ elements, always pairing trees of equal height, and the height comes out exactly k (with 65,536 elements it came out 16). Add path compression and the average cost per operation drops to the inverse Ackermann function α(N), which is a constant for any real N (CLRS §19.4). Hence "almost O(1)": each operation takes nearly constant time.

::: why
Link only representatives, put the lower tree underneath, and point every walked path straight at the representative. Together these keep the trees low, so find stays fast.
:::

## Where it breaks

**A long chain plus a recursive find.** If the relations come as `w1 w0`, `w2 w1`, `w3 w2`, each with a new word first, code that always puts "the second under the first" without ranks pushes the whole tree so far under the new word. The tree becomes one long line, and a recursive find calls itself once per level until it hits Python's recursion limit.

```python
from collections import defaultdict

def solve(rels, use_rank):
    parent, rank = {}, defaultdict(int)
    def find(x):                          # the same recursive find (path compression)
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    for a, b in rels:
        parent.setdefault(a, a)
        parent.setdefault(b, b)
        r1, r2 = find(a), find(b)
        if r1 == r2:
            continue
        if use_rank and rank[r1] < rank[r2]:
            parent[r1] = r2
        elif use_rank and rank[r1] > rank[r2]:
            parent[r2] = r1
        else:                             # equal ranks, or no ranks at all:
            parent[r2] = r1               # second goes under first
            if use_rank:
                rank[r1] += 1
    return find("w0")                     # find the root of the last word in the chain

n = 2000
bad = [(f"w{i+1}", f"w{i}") for i in range(n - 1)]    # the new word comes first
good = [(b, a) for a, b in bad]                        # same chain, order reversed
for name, rels, use_rank in [("bad order, no rank", bad, False),
                             ("good order, no rank", good, False),
                             ("bad order, with rank", bad, True)]:
    try:
        print(f"{name} → root {solve(rels, use_rank)}")
    except RecursionError:
        print(f"{name} → RecursionError")
```

Output

```text
bad order, no rank → RecursionError
good order, no rank → root w0
bad order, with rank → root w1
```

Changing only the word count in this code, the `RecursionError` starts at 998 words. Any rule with one fixed direction has some input order that is bad for it. Rank decides by height, not by input order, so it avoids the trap.

- **Always compare with find.** Comparing `parent[x] == parent[y]` is wrong when a parent isn't the representative yet (a three-level tree).
- **Same representative, do nothing.** Merging without that check bumps ranks for no reason.
- **No splitting.** Union-find only merges. Problems that delete relations need another method.
- **A shape worth memorizing:** a loop-based find has no depth worries.

```python
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]   # skip one level (path halving)
        x = parent[x]                   # move one level up
    return x
```

## Compared with

:::: compare
::: col
**Union-find**

union for every relation, find for every question. Works even when relations and questions arrive mixed together. Memory is one parent entry per element.
:::
::: col
**Numbering groups with BFS**

Read every relation into neighbor lists, then start a BFS from each unnumbered point and give everything it reaches the same number. Works only when all relations are known up front.
:::
::::

::: fold
**If you know JavaScript**

The code is the same. Keep parent in an `Int32Array` when elements are numbers, or a `Map` when they're words. Node's recursion goes about 10,000 levels deep, so a recursive find lasts longer, but a chain of 100,000 elements still ends in a `RangeError` for the same reason. In both languages, ranks plus a loop-based find are the safe default.
:::

## Check yourself

::: check
After the example's four relations, one more line `hi my` arrives. How do parents and ranks change? What does find("mina") fix afterwards? Compare with the bonus in the picture.

find(hi) = hello and find(my) = my, both with rank 1, so the second representative, my, goes under hello, and hello's rank becomes 2. find("mina") climbs mina → my → hello and rewrites mina's parent to hello directly.
:::

::: check
Explain in three sentences why union by rank keeps the height at most log₂N.

A tree of rank r has at least 2ʳ elements. Rank only rises when two trees of the same rank merge, and then the element count at least doubles. With only N elements, 2^rank ≤ N, so height ≤ rank ≤ log₂N.
:::

::: check
Without looking, write a loop-based find and a union by rank. When does union return False, and what does that mean in Kruskal's algorithm?

It returns False when both elements already share a representative. In Kruskal's algorithm that means the edge would create a cycle, so it's skipped.
:::
