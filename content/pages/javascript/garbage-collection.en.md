---
{
  "title": "Garbage collection: mark-and-sweep",
  "summary": "Mark every object you can reach from the roots by following references, and clear away the rest."
}
---
## Why bother?

JavaScript has no free command for giving memory back. So why doesn't memory overflow when a program keeps creating objects? Because the engine finds objects that can no longer be used and clears them away for you.

Even so, memory leaks happen: a web app or Node server left running for hours keeps growing. You need to know what the engine counts as "still usable" to find out why an object you thought was gone is still there.

## Names first

- **Garbage collection (GC)**: automatically taking back the memory of objects the program can no longer reach.
- **Reachability**: an object is alive if you can reach it from a root by following references. Nobody can know whether it "will be used", so "can it be reached" stands in for that.
- **Root**: a starting point that counts as alive from the start, such as the local variables of running functions and the global object.
- **Mark-and-sweep**: marking every object reachable from the roots, then sweeping away the unmarked ones.
- **Reference counting**: counting the references to each object and freeing it when the count hits 0. Objects that point at each other in a cycle never reach 0, so they are never freed.
- **Generational collection**: following the generational hypothesis that most objects die young, scanning the area for new objects (young generation) often and the area for old objects (old generation) rarely. V8 handles the first with the Scavenger and the second with Mark-Compact.
- **Weak reference (WeakRef)**: a reference that doesn't keep its target alive. Once the target is cleared, the deref method returns undefined.

Mark-and-sweep is like **a flashlight check after a power cut**. From the entrance (a root) you follow the corridors (references) and put a sticker on every room you reach; rooms without a sticker are treated as empty and cleared out.

## Step by step

There are six objects and one root. The root (the global variable app) points to A, A to B, B to C, and C back to A. D and E point only at each other, and nothing points at F. The mark phase is a graph search that carries a "still to visit" list.

::: sketch
```json
{"caption":"Marking A, B and C by following references from the root, then sweeping away the unreachable D, E and F","kind":"frames","width":760,"height":440,"frames":[{"title":"start","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"ink","label":"mark phase"},{"id":"root","type":"box","x":24,"y":172,"w":112,"h":56,"size":19,"label":"root: app"},{"id":"e_root_A","type":"arrow","x":131,"y":173,"x2":218,"y2":127,"tone":"gray"},{"id":"e_A_B","type":"arrow","x":284,"y":110,"x2":384,"y2":110,"tone":"gray"},{"id":"e_B_C","type":"arrow","x":403,"y":140,"x2":353,"y2":229,"tone":"gray"},{"id":"e_C_A","type":"arrow","x":318,"y":230,"x2":268,"y2":141,"tone":"gray"},{"id":"e_D_E","type":"arrow","x":594,"y":118,"x2":664,"y2":118,"tone":"gray"},{"id":"e_E_D","type":"arrow","x":666,"y":102,"x2":596,"y2":102,"tone":"gray"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C"},{"id":"o_D","type":"circle","x":560,"y":110,"r":30,"size":22,"label":"D"},{"id":"o_E","type":"circle","x":700,"y":110,"r":30,"size":22,"label":"E"},{"id":"o_F","type":"circle","x":630,"y":270,"r":30,"size":22,"label":"F"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"to visit: []","tone":"ink"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"marked: none"}],"note":"The heap holds six objects. Nothing is marked yet. Marking starts only from the **root**.","guess":{"ask":"Which object is marked first from the root?","choices":["A","B","D"],"answer":["A"]}},{"title":"root to A","add":[{"id":"root","type":"box","x":24,"y":172,"w":112,"h":56,"size":19,"label":"root: app","tone":"red"},{"id":"e_root_A","type":"arrow","x":131,"y":173,"x2":218,"y2":127,"tone":"blue"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A","tone":"blue","fill":"hachure"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"to visit: [A]","tone":"ink"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"marked: A"}],"note":"Mark A, which the root points at, and put it on the to-visit list."},{"title":"take A","add":[{"id":"root","type":"box","x":24,"y":172,"w":112,"h":56,"size":19,"label":"root: app"},{"id":"e_A_B","type":"arrow","x":284,"y":110,"x2":384,"y2":110,"tone":"blue"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A","tone":"red","fill":"hachure"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B","tone":"blue","fill":"hachure"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"to visit: [B]","tone":"ink"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"marked: A, B"}],"note":"Take A off the list. It points at B, seen for the first time, so ==mark it== and add it to the list."},{"title":"take B","add":[{"id":"e_B_C","type":"arrow","x":403,"y":140,"x2":353,"y2":229,"tone":"blue"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A","tone":"blue","fill":"hachure"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B","tone":"red","fill":"hachure"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C","tone":"blue","fill":"hachure"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"to visit: [C]","tone":"ink"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"marked: A, B, C"}],"note":"Take B. Mark C, which it points at.","guess":{"ask":"What happens to A, which C points at?","choices":["mark it again","skip it"],"answer":["skip it"]}},{"title":"take C","add":[{"id":"e_C_A","type":"arrow","x":318,"y":230,"x2":268,"y2":141,"tone":"blue"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B","tone":"blue","fill":"hachure"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C","tone":"red","fill":"hachure"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"to visit: []","tone":"ink"}],"note":"Take C. It points at A, which is **already marked**, so skip it. The list is empty, so the mark phase ends.","guess":{"ask":"Pick every object the sweep clears.","choices":["A","C","D","E","F"],"answer":["D","E","F"]}},{"title":"sweep","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"sweep phase"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C","tone":"blue","fill":"hachure"},{"id":"o_D","type":"circle","x":560,"y":110,"r":30,"size":22,"label":"D","tone":"gray"},{"id":"o_E","type":"circle","x":700,"y":110,"r":30,"size":22,"label":"E","tone":"gray"},{"id":"o_F","type":"circle","x":630,"y":270,"r":30,"size":22,"label":"F","tone":"gray"},{"id":"sweepx","type":"text","x":548,"y":340,"size":19,"tone":"red","label":"to clear: D, E, F"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"to visit: []","tone":"mute"}],"note":"Now walk the whole heap. Sweep away the unmarked D, E, F. D and E point at each other but are ==not reachable from the root==."},{"title":"done","remove":["e_D_E","e_E_D","o_D","o_E","o_F","sweepx"],"add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"ink","label":"until the next collection"},{"id":"e_root_A","type":"arrow","x":131,"y":173,"x2":218,"y2":127,"tone":"gray"},{"id":"e_A_B","type":"arrow","x":284,"y":110,"x2":384,"y2":110,"tone":"gray"},{"id":"e_B_C","type":"arrow","x":403,"y":140,"x2":353,"y2":229,"tone":"gray"},{"id":"e_C_A","type":"arrow","x":318,"y":230,"x2":268,"y2":141,"tone":"gray"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"marked: none"}],"note":"Only A, B, C remain. The marks are wiped, and the next collection marks again from the root. Building the same heap in real V8 and collecting left A, B, C alive too."}]}
```
:::

Blue circles are marked (alive) objects; the red circle is the one being looked at now. The "to visit" list changes in the bottom line. D and E each have one reference pointing at them, but they can't be reached from the root, so they are cleared.

Let's check this in real V8 too. The `node --expose-gc` option lets you call a collection yourself with the globalThis.gc function. A WeakRef's target is kept alive until the current job ends, so we wait one setTimeout before and after each collection.

```js
// node --expose-gc gc.mjs
const tick = () => new Promise((r) => setTimeout(r, 0));
const collect = async () => { await tick(); globalThis.gc(); await tick(); };

let a = { name: "A" }, b = { name: "B" };
a.friend = b; b.friend = a;                   // A and B point at each other
const refA = new WeakRef(a), refB = new WeakRef(b);
await collect();
console.log("1) while variables point at them:", !!refA.deref(), !!refB.deref());
a = null; b = null;                           // cut them off from the root
await collect();
console.log("2) pointing only at each other:", !!refA.deref(), !!refB.deref());

const cache = new Map();
let user = { id: 1 };
const refU = new WeakRef(user);
cache.set("u", user);
user = null;
await collect();
console.log("3) while in a Map:", !!refU.deref());
cache.clear();
await collect();
console.log("4) after removing it from the Map:", !!refU.deref());
```

Output (the same in all 3 runs)

```text
1) while variables point at them: true true
2) pointing only at each other: false false
3) while in a Map: true
4) after removing it from the Map: false
```

## Why it works

1. **Why "reachable"**: to use an object, a program has to start from some variable and follow references. With no such path there's no way to use it again, so clearing it is safe. With a path, it stays even if it's never actually used. Most leaks are exactly these "unused but reachable" objects.
2. **Why not reference counting**: it has to update counts on every assignment, and it can never free a cycle like D ↔ E. Mark-and-sweep handles cycles without any special care.
3. **Why generations**: most new objects become garbage quickly, so scanning only the young area often clears a lot for little work. The V8 blog says the Scavenger moves only the survivors, so its cost grows with the number of survivors.

## Where it breaks

- **Common leaks**: event listeners and timers never removed (their callbacks hold big objects), Map caches that keep growing, global variables, and DOM nodes removed from the page but still held by a variable. As in 3) above, a Map holds on to its keys and values. Extra data about an object can live in a WeakMap, so it goes away with the object.
- **You can't know when it runs**: the specification doesn't fix when collection happens. MDN also warns against logic that depends on when a WeakRef target was cleared. The example above was steady only because `--expose-gc` forced it.
- **Cleared ≠ returned to the OS**: cleared memory is usually reused inside the engine's heap. Don't call it a leak just because the process's memory doesn't shrink right away.

::: fold
**If you know Python**

CPython **counts references by default**, so an object is freed on the very line its count reaches 0. Only cycles are found separately, by the gc module's cycle collector.

```python
import gc, weakref

class Node:
    def __init__(self, name):
        self.name = name

gc.disable()                      # turn the cycle collector off for now
a = Node("A")
weakref.finalize(a, print, "  A freed")
del a                             # count 0 -> freed right on this line
print("1) the line after del a")

b, c = Node("B"), Node("C")
b.friend, c.friend = c, b         # a B <-> C cycle
weakref.finalize(b, print, "  B freed")
del b, c
print("2) the line after deleting the cycle (not freed yet)")
gc.collect()
print("3) after gc.collect()")
```

Output

```text
  A freed
1) the line after del a
2) the line after deleting the cycle (not freed yet)
  B freed
3) after gc.collect()
```

V8 has no such immediate freeing. So in JavaScript, don't leave cleanup of resources like files or connections to the GC; close them yourself.
:::

## Check yourself

::: check
D and E point at each other, so their reference counts aren't 0, yet they are cleared. Explain it with the mark phase.

Marks go only on objects reached by the search that starts at the roots. There is no path from the root to D or E, so they never get a mark and the sweep clears them.
:::

::: check
When caching a result per user object, what changes if you use a WeakMap instead of a Map?

A Map holds its key objects firmly, so a user object survives even after the rest of the program drops it. A WeakMap doesn't hold its keys, so once there's no path to the user object, its cache entry disappears too.
:::

::: check
Rebuild it without looking: draw the root, A to F and the arrows, and write the "to visit" list and the marks step by step. If the root also pointed directly at C, as well as A, would a different set of objects survive?

No. C would simply be on the list from the start; the marked objects are still A, B and C, and D, E and F are cleared.
:::
