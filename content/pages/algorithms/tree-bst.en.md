---
{
  "title": "Tree and binary search tree (BST)",
  "summary": "A branching structure where each child has one parent, and a tree that keeps left < parent < right so it can search by halves."
}
---
## Why bother?

Values keep coming and going, and you keep asking "what is the smallest value above 5?". What should you use?

A sorted list finds things in O(log N) with binary search, but inserting or removing pushes the later slots around, O(N). A hash table inserts and finds in O(1), but cannot answer **order questions** like "all values from 3 to 8". This is where a binary search tree helps: it keeps the sorted order in its arrows.

Trees themselves are the shape of any data where "one parent has several children": folders, the element structure of a web page, an org chart.

## Names first

- **Tree**: nodes and edges with no cycles, where every node is connected. The top node is the **root**; a node with no children is a **leaf**.
- **Parent and child**: the upper and lower nodes of an edge. Every node except the root has exactly one parent.
- **Height**: the number of edges from the root to the deepest leaf. The cost of a search grows with the height.
- **Binary tree**: a tree where each node has at most two children (left and right).
- **Binary search tree (BST)**: a binary tree where, at every node, "keys in the left subtree < the node's key < keys in the right subtree".
- **In-order traversal**: visiting left → me → right. In a BST the keys come out sorted.
- **Balanced tree**: a BST that fixes its shape on every insert and delete to keep the height O(log N). Red-black trees and AVL trees are the classic ones.

Think of "twenty questions". Every answer to "is it bigger than 50?" cuts the candidates in half. A BST stores that sequence of questions in the shape of a tree.

## Step by step

Insert 5, 3, 8, 1, 4, 9 into an empty tree in that order. One rule: **start at the root, go left if smaller and right if greater or equal, and attach at the first empty spot.** After that, search for 7 and read the tree in order.

::: sketch
```json
{"caption": "BST: insert 5, 3, 8, 1, 4, 9, search 7, read in order", "kind": "frames", "width": 720, "height": 360, "frames": [{"title": "insert 5: root", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "to insert: 3 8 1 4 9"}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "red", "fill": "hachure"}], "note": "The tree is empty, so 5 becomes the root.", "guess": {"ask": "Where does the next value, 3, attach?", "choices": ["5's left", "5's right"], "answer": ["5's left"]}}, {"title": "insert 3", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "to insert: 8 1 4 9"}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "e200_164", "type": "line", "x": 336.9, "y": 93.9, "x2": 223.1, "y2": 152.1, "tone": "red"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3", "tone": "red", "fill": "hachure"}], "note": "Compare with the root, 5. At each node, smaller goes left and bigger goes right. Attach at the empty spot: **5's left**."}, {"title": "insert 8", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "to insert: 1 4 9"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3"}, {"id": "e200_164", "type": "line", "x": 336.9, "y": 93.9, "x2": 223.1, "y2": 152.1}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "e520_164", "type": "line", "x": 383.1, "y": 93.9, "x2": 496.9, "y2": 152.1, "tone": "red"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8", "tone": "red", "fill": "hachure"}], "note": "Compare with the root, 5. At each node, smaller goes left and bigger goes right. Attach at the empty spot: **5's right**.", "guess": {"ask": "Where does the next value, 1, attach?", "choices": ["3's left", "3's right", "5's right"], "answer": ["3's left"]}}, {"title": "insert 1", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "to insert: 4 9"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8"}, {"id": "e520_164", "type": "line", "x": 383.1, "y": 93.9, "x2": 496.9, "y2": 152.1}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3", "tone": "blue"}, {"id": "e120_246", "type": "line", "x": 181.8, "y": 182.6, "x2": 138.2, "y2": 227.4, "tone": "red"}, {"id": "n1", "type": "circle", "x": 120.0, "y": 246, "r": 26, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Walk down 5 → 3. At each node, smaller goes left and bigger goes right. Attach at the empty spot: **3's left**.", "guess": {"ask": "Where does the next value, 4, attach?", "choices": ["3's left", "3's right", "5's right"], "answer": ["3's right"]}}, {"title": "insert 4", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "to insert: 9"}, {"id": "n1", "type": "circle", "x": 120.0, "y": 246, "r": 26, "label": "1"}, {"id": "e120_246", "type": "line", "x": 181.8, "y": 182.6, "x2": 138.2, "y2": 227.4}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3", "tone": "blue"}, {"id": "e280_246", "type": "line", "x": 218.2, "y": 182.6, "x2": 261.8, "y2": 227.4, "tone": "red"}, {"id": "n4", "type": "circle", "x": 280.0, "y": 246, "r": 26, "label": "4", "tone": "red", "fill": "hachure"}], "note": "Walk down 5 → 3. At each node, smaller goes left and bigger goes right. Attach at the empty spot: **3's right**."}, {"title": "insert 9", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "to insert: none"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 280.0, "y": 246, "r": 26, "label": "4"}, {"id": "e280_246", "type": "line", "x": 218.2, "y": 182.6, "x2": 261.8, "y2": 227.4}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8", "tone": "blue"}, {"id": "e600_246", "type": "line", "x": 538.2, "y": 182.6, "x2": 581.8, "y2": 227.4, "tone": "red"}, {"id": "n9", "type": "circle", "x": 600.0, "y": 246, "r": 26, "label": "9", "tone": "red", "fill": "hachure"}], "note": "Walk down 5 → 8. At each node, smaller goes left and bigger goes right. Attach at the empty spot: **8's right**.", "guess": {"ask": "Searching for 7: how many nodes do you look at?", "choices": ["1", "2", "3", "6"], "answer": ["2"]}}, {"title": "search 7", "add": [{"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8"}, {"id": "n9", "type": "circle", "x": 600.0, "y": 246, "r": 26, "label": "9"}, {"id": "e600_246", "type": "line", "x": 538.2, "y": 182.6, "x2": 581.8, "y2": 227.4}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8", "tone": "blue"}, {"id": "miss", "type": "circle", "x": 440.0, "y": 246, "r": 26, "label": "none", "tone": "gray", "size": 18}, {"id": "e440_246", "type": "line", "x": 501.8, "y": 182.6, "x2": 458.2, "y2": 227.4, "tone": "gray"}, {"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "to insert: none"}], "note": "Walk down 5 → 8. 7 is smaller than 8, so go left, but that spot is empty. So it is **not there**. Only 2 of 6 nodes were checked.", "guess": {"ask": "Reading left → me → right, what comes first?", "choices": ["1", "3", "4", "5"], "answer": ["1"]}}, {"title": "In-order", "remove": ["miss", "e440_246", "todo"], "add": [{"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8"}, {"id": "order", "type": "text", "x": 24, "y": 330, "size": 22, "tone": "blue", "label": "in-order: 1, 3, 4, 5, 8, 9"}], "note": "At every node, read the whole left part, then the node, then the right part. The keys come out ==smallest first==: 1, 3, 4, 5, 8, 9."}]}
```
:::

Blue circles are the path just walked; the red circle is the node just attached. The text at the top left lists the values still waiting to be inserted.

Now do the same in code, and measure the height after inserting in sorted order too.

```python
class Node:
    def __init__(self, key):
        self.key = key
        self.left = None          # smaller than me
        self.right = None         # bigger than me

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key)
    else:
        root.right = insert(root.right, key)
    return root

def search(root, key):
    path = []
    while root:
        path.append(root.key)
        if key == root.key:
            return True, path
        root = root.left if key < root.key else root.right
    return False, path

def inorder(root):                # left → me → right
    return inorder(root.left) + [root.key] + inorder(root.right) if root else []

def height(root):                 # edges from the root to the deepest node
    return -1 if root is None else 1 + max(height(root.left), height(root.right))

root = None
for k in [5, 3, 8, 1, 4, 9]:
    root = insert(root, k)
print("in-order:", inorder(root), "height:", height(root))
print("search(4):", search(root, 4))
print("search(7):", search(root, 7))

chain = None
for k in [1, 2, 3, 4, 5, 6, 7]:   # insert in sorted order
    chain = insert(chain, k)
print("height after sorted inserts:", height(chain))
```

Output

```text
in-order: [1, 3, 4, 5, 8, 9] height: 2
search(4): (True, [5, 3, 4])
search(7): (False, [5, 8])
height after sorted inserts: 6
```

## Why it works

1. Every node keeps the promise "smaller on the left, bigger on the right". So one comparison lets you throw away the whole subtree on the other side.
2. So the cost of finding or inserting is the number of levels you go down: the height.
3. When the tree is balanced, each level doubles the nodes, so the height is about log₂N. When it leans to one side it can reach N−1. The **shape**, not the values, decides the speed.

## Where it breaks

- **Insertion order decides the shape.** Insert 1 to 7 in sorted order and every node goes to the right: height 6, really a linked list. Search collapses to O(N). Balanced trees prevent this by fixing the shape with rotations on every insert.
- **Python has no built-in BST.** In coding tests, use a sorted list plus the `bisect` module (find in O(log N), insert in O(N)), or the heapq module if you need only the minimum. For reference, Java's `TreeMap` documentation says it is based on a red-black tree.
- **Recursion depth**: walking a lopsided tree recursively goes N deep, which can hit Python's recursion limit (1,000 by default).
- **Equal keys**: decide whether equal keys go right or are just counted. Leave it undecided and deletion gets buggy.
- **Deletion has three cases.** No children: just detach it. One child: lift that child up. Two children: replace it with the smallest key in the right subtree (the next key in order).

## Compared with

:::: compare
::: col
**Heap**

Keeps only "parent ≤ child". It knows just the minimum quickly.
:::
::: col
**Binary search tree**

Keeps "left < parent < right". It knows the order of every key, so it answers range questions too. In exchange, keeping it balanced costs work.
:::
::::

::: fold
**If you know JavaScript**

JavaScript has no built-in BST either. `Map` and `Set` remember insertion order only, not the order of key sizes. If you need sorted order, sort each time or write the tree yourself. Make nodes as `{ key, left, right }` objects and the code takes the same shape as the Python above.
:::

## Check yourself

::: check
Insert 6 into the tree above (5, 3, 8, 1, 4, 9). Where does it attach? Walk down the final shape in the picture yourself.

Greater than 5, so go right to 8; smaller than 8, so it takes the empty spot on 8's left. The height stays 2.
:::

::: check
Why does an in-order traversal of a BST come out sorted? Explain it in your own words.

At any node, everything in the left subtree is smaller and everything in the right subtree is bigger. Output the whole left side, then the node, then the right side, and the small ones come first. This holds recursively at every node.
:::

::: check
100,000 values arrive, and after each one you ask "the smallest value so far that is at least x". What would you use in Python?

On a sorted list, finding with `bisect_left` is O(log N), but inserting with `insort` pushes later slots, O(N). In the worst case that is 100,000 × 100,000 ÷ 2 = 5 billion moves. If you know all values in advance, sort them, number them, and use a segment tree so each insert and query is O(log N).
:::
