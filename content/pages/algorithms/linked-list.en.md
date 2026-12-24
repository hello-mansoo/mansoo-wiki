---
{
  "title": "Linked list",
  "summary": "Each node keeps an arrow to the next one, so once you know the spot, inserting or removing is just changing arrows."
}
---
## Why bother?

Imagine a line where, every time someone cuts in the middle, everyone behind has to step back one place. Tiring, right? That is an array: inserting in the middle pushes every later slot back (O(N)).

A linked list does not keep its slots side by side. It remembers order only through **arrows that say "who comes after me"**. So once you know the spot, inserting is done by changing two arrows.

You rarely build one by hand in Python for coding tests. But deques, trees, a graph's neighbor lists and Union-Find are all "things joined by arrows", so knowing this shape makes the rest easier. The classic interview question "reverse a linked list" comes from here too.

## Names first

- **Linked list**: nodes joined in a row by arrows.
- **Node**: a cell with a value (`val`) and an arrow to the next node (`next`).
- **Head**: the first node. You hold the whole list by holding its head.
- **None**: the "nothing" that the last node's arrow points to. The list ends there.
- **Singly linked list**: only one arrow, pointing forward. A **doubly linked list** also keeps an arrow pointing back.
- **Pointer**: a value that points to another object. In Python every variable and attribute is a reference to an object, so there is no special syntax.

Think of a treasure hunt. Each note says only where the next note is, like "inside the shoe cabinet". Wherever the notes are scattered, the first note gets you to the end.

## Step by step

We start with 1 → 2 → 3. Three events happen: ① insert 9 after 2, ② delete 2, ③ reverse the whole list. Watch how the arrows change.

::: sketch
```json
{"caption": "Linked list: insert 9, delete 2, reverse", "kind": "frames", "width": 720, "height": 320, "frames": [{"title": "Start", "add": [{"id": "none_right", "type": "text", "x": 568, "y": 155.0, "size": 20, "tone": "mute", "label": "None"}, {"id": "n1", "type": "box", "x": 100, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "n2", "type": "box", "x": 260, "y": 130, "w": 70, "h": 50, "label": "2"}, {"id": "n3", "type": "box", "x": 420, "y": 130, "w": 70, "h": 50, "label": "3"}, {"id": "a1", "type": "arrow", "x": 170.0, "y": 155.0, "x2": 260.0, "y2": 155.0}, {"id": "a2", "type": "arrow", "x": 330.0, "y": 155.0, "x2": 420.0, "y2": 155.0}, {"id": "a3", "type": "arrow", "x": 490.0, "y": 155.0, "x2": 566.0, "y2": 155.0}, {"id": "p_head", "type": "text", "x": 108, "y": 104, "size": 20, "tone": "blue", "label": "head"}], "note": "The list is 1 → 2 → 3. The variable `head` holds the first node, and 3's arrow points to None.", "guess": {"ask": "Inserting 9 after 2: which arrow goes first?", "choices": ["9 → 3", "2 → 9"], "answer": ["9 → 3"]}}, {"title": "Insert ①: 9 grabs 3", "add": [{"id": "n9", "type": "box", "x": 340, "y": 236, "w": 70, "h": 50, "label": "9", "tone": "yellow", "fill": "hachure"}, {"id": "a9", "type": "arrow", "x": 393.9, "y": 236.0, "x2": 436.1, "y2": 180.0, "tone": "red"}], "note": "Make a new node 9 and point its arrow at **3**. Following the list still gives 1 → 2 → 3, so 9 is not visible yet.", "guess": {"ask": "Where should 2's arrow point now?", "choices": ["1", "9", "3"], "answer": ["9"]}}, {"title": "Insert ②: 2 points to 9", "add": [{"id": "n2", "type": "box", "x": 260, "y": 130, "w": 70, "h": 50, "label": "2"}, {"id": "n9", "type": "box", "x": 340, "y": 236, "w": 70, "h": 50, "label": "9"}, {"id": "a2", "type": "arrow", "x": 313.9, "y": 180.0, "x2": 356.1, "y2": 236.0, "tone": "red"}, {"id": "a9", "type": "arrow", "x": 393.9, "y": 236.0, "x2": 436.1, "y2": 180.0}], "note": "Turn 2's arrow to **9**. Now it is 1 → 2 → 9 → 3. Only two arrows changed; no other node moved.", "guess": {"ask": "To delete 2, whose arrow do you change?", "choices": ["1", "9", "3"], "answer": ["1"]}}, {"title": "Delete 2", "add": [{"id": "n1", "type": "box", "x": 100, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "a1", "type": "arrow", "x": 170.0, "y": 170.5, "x2": 340.0, "y2": 245.5, "tone": "red"}, {"id": "n2", "type": "box", "x": 260, "y": 130, "w": 70, "h": 50, "label": "2", "tone": "gray"}, {"id": "a2", "type": "arrow", "x": 313.9, "y": 180.0, "x2": 356.1, "y2": 236.0, "tone": "gray"}], "note": "1's arrow skips 2 and points to **9**. Now it is 1 → 9 → 3. Nothing points to 2, so Python reclaims it."}, {"title": "Ready to reverse", "remove": ["n2", "a2", "p_head", "none_right"], "add": [{"id": "none_left", "type": "text", "x": 24, "y": 155.0, "size": 20, "tone": "mute", "label": "None"}, {"id": "none_right", "type": "text", "x": 622, "y": 155.0, "size": 20, "tone": "mute", "label": "None"}, {"id": "n1", "type": "box", "x": 130, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "n9", "type": "box", "x": 300, "y": 130, "w": 70, "h": 50, "label": "9"}, {"id": "n3", "type": "box", "x": 470, "y": 130, "w": 70, "h": 50, "label": "3"}, {"id": "a1", "type": "arrow", "x": 200.0, "y": 155.0, "x2": 300.0, "y2": 155.0}, {"id": "a9", "type": "arrow", "x": 370.0, "y": 155.0, "x2": 470.0, "y2": 155.0}, {"id": "a3", "type": "arrow", "x": 540.0, "y": 155.0, "x2": 620.0, "y2": 155.0}, {"id": "p_cur", "type": "text", "x": 138, "y": 104, "size": 20, "tone": "blue", "label": "cur"}, {"id": "p_prev", "type": "text", "x": 24, "y": 104, "size": 20, "tone": "blue", "label": "prev"}], "note": "The list is 1 → 9 → 3. Reversing starts with `prev` = None and `cur` = 1. The None on the left will end the reversed part.", "guess": {"ask": "In the first pass, where will 1's arrow point?", "choices": ["9", "None", "3"], "answer": ["None"]}}, {"title": "Reverse, pass 1", "add": [{"id": "n1", "type": "box", "x": 130, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "a1", "type": "arrow", "x": 130.0, "y": 155.0, "x2": 74.0, "y2": 155.0, "tone": "red"}, {"id": "p_prev", "type": "text", "x": 138, "y": 104, "size": 20, "tone": "blue", "label": "prev"}, {"id": "p_cur", "type": "text", "x": 308, "y": 104, "size": 20, "tone": "blue", "label": "cur"}], "note": "Grab 9 with `nxt` first, turn 1's arrow to **None**, then step forward. Reversed so far: 1; still to go: 9 → 3.", "guess": {"ask": "After the next pass, where is cur?", "choices": ["1", "9", "3", "None"], "answer": ["3"]}}, {"title": "Reverse, pass 2", "add": [{"id": "n9", "type": "box", "x": 300, "y": 130, "w": 70, "h": 50, "label": "9"}, {"id": "n1", "type": "box", "x": 130, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "a9", "type": "arrow", "x": 300.0, "y": 155.0, "x2": 200.0, "y2": 155.0, "tone": "red"}, {"id": "a1", "type": "arrow", "x": 130.0, "y": 155.0, "x2": 74.0, "y2": 155.0}, {"id": "p_prev", "type": "text", "x": 308, "y": 104, "size": 20, "tone": "blue", "label": "prev"}, {"id": "p_cur", "type": "text", "x": 478, "y": 104, "size": 20, "tone": "blue", "label": "cur"}], "note": "Grab 3 with `nxt` first, turn 9's arrow to **1**, then step forward. Reversed so far: 9 → 1; still to go: 3.", "guess": {"ask": "After the last pass, which node is the new head?", "choices": ["1", "9", "3"], "answer": ["3"]}}, {"title": "Reverse, pass 3", "add": [{"id": "n3", "type": "box", "x": 470, "y": 130, "w": 70, "h": 50, "label": "3"}, {"id": "n9", "type": "box", "x": 300, "y": 130, "w": 70, "h": 50, "label": "9"}, {"id": "a3", "type": "arrow", "x": 470.0, "y": 155.0, "x2": 370.0, "y2": 155.0, "tone": "red"}, {"id": "a9", "type": "arrow", "x": 300.0, "y": 155.0, "x2": 200.0, "y2": 155.0}, {"id": "p_prev", "type": "text", "x": 478, "y": 104, "size": 20, "tone": "blue", "label": "prev"}, {"id": "p_cur", "type": "text", "x": 626, "y": 104, "size": 20, "tone": "blue", "label": "cur"}], "note": "Grab None with `nxt` first, turn 3's arrow to **9**, then step forward. Reversed so far: 3 → 9 → 1; still to go: None."}, {"title": "Result", "remove": ["p_cur", "p_prev", "none_right"], "add": [{"id": "n1", "type": "box", "x": 130, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "n9", "type": "box", "x": 300, "y": 130, "w": 70, "h": 50, "label": "9"}, {"id": "n3", "type": "box", "x": 470, "y": 130, "w": 70, "h": 50, "label": "3"}, {"id": "a1", "type": "arrow", "x": 130.0, "y": 155.0, "x2": 74.0, "y2": 155.0, "tone": "blue"}, {"id": "a9", "type": "arrow", "x": 300.0, "y": 155.0, "x2": 200.0, "y2": 155.0, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 470.0, "y": 155.0, "x2": 370.0, "y2": 155.0, "tone": "blue"}, {"id": "p_head", "type": "text", "x": 478, "y": 104, "size": 20, "tone": "blue", "label": "head"}], "note": "`prev` is the new head. Follow it: **3 → 9 → 1**. No node moved; only the arrows changed direction."}]}
```
:::

Red arrows were just changed; gray is a node that has been cut off. Blue words are the variables holding on to nodes (`head`, `prev`, `cur`). While reversing, three variables move forward together: `prev` (the part already reversed), `cur` (the node now) and `nxt` (the rest still to go).

Now run the same events as code.

```python
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next            # the arrow to the next node

def show(head):
    out = []
    while head:
        out.append(str(head.val))
        head = head.next
    return " → ".join(out) or "(empty)"

head = Node(1, Node(2, Node(3)))
print("start:   ", show(head))

second = head.next
second.next = Node(9, second.next)  # insert 9 after 2: 9 grabs 3 first, then 2 points to 9
print("insert:  ", show(head))

head.next = head.next.next          # delete 2: the arrow from 1 skips over 2
print("delete:  ", show(head))

def reverse(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next              # hold on to the rest first,
        cur.next = prev             # turn the arrow around,
        prev, cur = cur, nxt        # then step forward
        print("  prev:", show(prev), "| cur:", show(cur))
    return prev

print("reversed:", show(reverse(head)))
```

Output

```text
start:    1 → 2 → 3
insert:   1 → 2 → 9 → 3
delete:   1 → 9 → 3
  prev: 1 | cur: 9 → 3
  prev: 9 → 1 | cur: 3
  prev: 3 → 9 → 1 | cur: (empty)
reversed: 3 → 9 → 1
```

## Why it works

1. Inserting in the middle of an array is O(N) because of one promise: "the slots must sit side by side". A linked list drops that promise and keeps order only in its arrows.
2. So inserting and removing mean changing a few neighboring arrows; no other node moves.
3. But the reason you could compute the i-th address with one multiplication is gone too. Finding means following arrows from the head, O(N). The strength and the weakness come from the same choice.

## Where it breaks

- **Finding the i-th node is O(N).** You follow i arrows from the head. Inserting and removing are O(1) "only when you already know the spot". Spend O(N) finding it and you are no better than an array.
- **Think about the empty list and the end.** Handle `head` being `None` and the last node's `next` being `None`. Deleting the head means changing the head itself: `head = head.next`.
- **Changing arrows in the wrong order loses the list.** If you set `second.next = new node` first, the only arrow to the old next node (3) is gone. The new node must grab 3 first. Grabbing `nxt` first while reversing is the same idea.
- **It costs more memory.** Each node carries an arrow plus object overhead, so it is heavier than an array of the same values, and its nodes are scattered, so a front-to-back scan is slower.

## Compared with

:::: compare
::: col
**Array (Python list)**

Slots side by side. Find the i-th: O(1). Insert or remove in the middle: O(N).
:::
::: col
**Linked list**

Joined by arrows. Find the i-th: O(N). Insert or remove at a known spot: O(1).
:::
::::

Python has no built-in linked list type. If you only add and remove at the two ends, use `collections.deque`. Its documentation says appends and pops are roughly O(1) from either end, while indexed access slows to O(n) toward the middle. The trade-offs of a linked structure show up exactly.

::: fold
**If you know JavaScript**

JavaScript has no built-in linked list either. Make nodes as `{ val, next }` objects and use them the same way. The runtime reclaims cut-off nodes, just as Python does.

```javascript
let head = { val: 1, next: { val: 2, next: { val: 3, next: null } } };
let prev = null, cur = head;
while (cur) {
  const nxt = cur.next;
  cur.next = prev;
  prev = cur;
  cur = nxt;
}
const out = [];
for (let n = prev; n; n = n.next) out.push(n.val);
console.log(out.join(" → "));
```

Output

```text
3 → 2 → 1
```
:::

## Check yourself

::: check
What does it cost to insert after the 5th node of a linked list? And if you already hold the 5th node in a variable?

Finding it means following 5 arrows, O(i). If you already hold it, you change just two arrows, O(1). "O(1) insert" assumes you know the spot.
:::

::: check
Write `reverse` again without looking. In one pass of the loop, what do you change, and in what order?

① grab the rest with `nxt = cur.next`, ② turn the arrow with `cur.next = prev`, ③ step forward with `prev, cur = cur, nxt`. Skip ① and you lose the rest of the list.
:::

::: check
To delete the head node (1), what do you change? Answer for 1 → 9 → 3 from the picture.

Make `head` point to 9 (`head = head.next`). Nothing points to 1 anymore, so it gets reclaimed.
:::
