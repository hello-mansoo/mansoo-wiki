---
{
  "title": "React rendering and state",
  "summary": "A render calls your component function again; the real DOM is changed only where something differs."
}
---
## Why bother?

You call `setCount(count + 1)` three times and the number goes up by only 1. You change an object and put it back, and the screen stays the same. When a parent redraws, even child functions with nothing new get called again. Why?

It all comes from two rules. State is **a photo fixed for each render**, and a set function only **books the next render**. And while a render recomputes the description of the screen from scratch, the real DOM is changed **only where it differs**.

## Names first

- **React**: a library that builds screens out of functions called components. A component is a function that returns "what the screen should look like right now".
- **Render**: React calling a component function to get a description of the screen (an element tree). It is a different step from the browser's rendering, which paints pixels.
- **Reconciliation**: comparing the new element tree with the previous one, position by position, to find what differs.
- **Commit**: applying only those differences to the real DOM.
- **State**: a value React keeps outside the component and hands to it on every render. The useState hook returns "this render's value" and "a set function that books the next value".
- **Snapshot**: within one render, a state value never changes. Event handlers made in that render remember that value too (a closure).
- **Update queue**: the line where set calls pile up. They are applied in order on the next render. Collecting the set calls of one event into a single render is called batching.
- **Hook**: a function whose name starts with use. React tells hooks apart by **the order they are called**.

A render is **drawing a fresh blueprint**; a commit is **construction work on only the walls that changed**. Blueprints are cheap to redraw from scratch every time, but construction is expensive, so only the differences get built.

## Step by step

The Counter component draws a Title child component, a p element showing the number, and two buttons. The plus3 button calls `setCount(count + 1)` three times; the fn3 button calls `setCount((c) => c + 1)` three times. The h function is a short name for the React.createElement function. We run it on jsdom instead of a browser and record what changes in the real DOM with a MutationObserver object.

```js
const { JSDOM } = require("jsdom");                      // jsdom 25.0.1
const dom = new JSDOM("<div id=root></div>");
Object.assign(globalThis, { window: dom.window, document: dom.window.document, IS_REACT_ACT_ENVIRONMENT: true });
const React = require("react");                         // react 19.2.7
const { createRoot } = require("react-dom/client");
const h = React.createElement;

function Title() {
  console.log("  render Title");
  return h("h1", null, "Counter");
}
function Counter() {
  const [count, setCount] = React.useState(0);
  console.log("  render Counter: count =", count);
  const plus3 = () => { setCount(count + 1); setCount(count + 1); setCount(count + 1); };
  const fn3 = () => { setCount((c) => c + 1); setCount((c) => c + 1); setCount((c) => c + 1); };
  return h("div", null, h(Title), h("p", null, count),
    h("button", { id: "plus3", onClick: plus3 }), h("button", { id: "fn3", onClick: fn3 }));
}

const watch = new window.MutationObserver(() => {});
watch.observe(document.body, { subtree: true, childList: true, characterData: true });
React.act(() => createRoot(document.getElementById("root")).render(h(Counter)));
watch.takeRecords();
for (const id of ["plus3", "fn3"]) {
  console.log("click", id);
  React.act(() => document.getElementById(id).click());
  const where = watch.takeRecords().map((m) => m.target.parentNode.nodeName);
  console.log("  changed in the DOM:", where.join(", "), "→", document.querySelector("p").textContent);
}
```

Output (run with node in a folder where jsdom 25.0.1 and react 19.2.7 are installed)

```text
  render Counter: count = 0
  render Title
click plus3
  render Counter: count = 1
  render Title
  changed in the DOM: P → 1
click fn3
  render Counter: count = 4
  render Title
  changed in the DOM: P → 4
```

::: sketch
```json
{"caption":"Each click re-renders Counter's whole tree; React compares it with the old tree and changes only the p text","kind":"frames","width":800,"height":420,"frames":[{"title":"first render","add":[{"id":"hl","type":"text","x":24,"y":36,"size":18,"tone":"mute","label":"tree on screen now"},{"id":"L0","type":"box","x":24,"y":64,"w":330,"h":36,"size":19,"label":"Counter  count = 0"},{"id":"L1","type":"box","x":46,"y":108,"w":308,"h":36,"size":19,"label":"div"},{"id":"L2","type":"box","x":68,"y":152,"w":286,"h":36,"size":19,"label":"Title → h1  Counter"},{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  0"},{"id":"L4","type":"box","x":68,"y":240,"w":286,"h":36,"size":19,"label":"button  plus3"},{"id":"L5","type":"box","x":68,"y":284,"w":286,"h":36,"size":19,"label":"button  fn3"},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"mute","label":"update queue: (empty)"},{"id":"dom","type":"text","x":24,"y":392,"size":19,"tone":"mute","label":"DOM change: none"}],"note":"On the first render the Counter function builds a tree with count = 0, and the DOM is created from it. The Title function ran once too.","guess":{"ask":"Press plus3. What is count on the next render?","choices":["1","3"],"answer":["1"]}},{"title":"click plus3","add":[{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"red","label":"update queue: make it 1 × 3 (snapshot count = 0)"}],"note":"The plus3 handler was made in the first render, so it remembers that render's count, ==0==. It just puts \"make it 0 + 1\" on the queue three times; nothing is redrawn yet."},{"title":"render again","add":[{"id":"hr","type":"text","x":430,"y":36,"size":18,"tone":"mute","label":"newly rendered tree"},{"id":"R0","type":"box","x":430,"y":64,"w":346,"h":36,"size":19,"label":"Counter  count = 1","tone":"blue"},{"id":"R1","type":"box","x":452,"y":108,"w":324,"h":36,"size":19,"label":"div","tone":"blue"},{"id":"R2","type":"box","x":474,"y":152,"w":302,"h":36,"size":19,"label":"Title → h1  Counter","tone":"blue"},{"id":"R3","type":"box","x":474,"y":196,"w":302,"h":36,"size":19,"label":"p  1","tone":"blue"},{"id":"R4","type":"box","x":474,"y":240,"w":302,"h":36,"size":19,"label":"button  plus3","tone":"blue"},{"id":"R5","type":"box","x":474,"y":284,"w":302,"h":36,"size":19,"label":"button  fn3","tone":"blue"},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"ink","label":"update queue: make it 1 × 3 (snapshot count = 0)"}],"note":"When the handler ends, the queue is processed: 1, 1, 1, so the result is **1**. React calls the Counter function again and gets the new tree on the right. The Title function, with nothing new, is called again too.","guess":{"ask":"What changes in the real DOM?","choices":["the whole div","h1 and p","only the p text"],"answer":["only the p text"]}},{"title":"compare by position","add":[{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  0","tone":"red","fill":"hachure"},{"id":"R0","type":"box","x":430,"y":64,"w":346,"h":36,"size":19,"label":"Counter  count = 1"},{"id":"R1","type":"box","x":452,"y":108,"w":324,"h":36,"size":19,"label":"div"},{"id":"R2","type":"box","x":474,"y":152,"w":302,"h":36,"size":19,"label":"Title → h1  Counter"},{"id":"R3","type":"box","x":474,"y":196,"w":302,"h":36,"size":19,"label":"p  1","tone":"red","fill":"hachure"},{"id":"R4","type":"box","x":474,"y":240,"w":302,"h":36,"size":19,"label":"button  plus3"},{"id":"R5","type":"box","x":474,"y":284,"w":302,"h":36,"size":19,"label":"button  fn3"},{"id":"c0","type":"text","x":384,"y":82,"size":22,"tone":"gray","label":"="},{"id":"c1","type":"text","x":384,"y":126,"size":22,"tone":"gray","label":"="},{"id":"c2","type":"text","x":384,"y":170,"size":22,"tone":"gray","label":"="},{"id":"c3","type":"text","x":384,"y":214,"size":22,"tone":"red","label":"≠"},{"id":"c4","type":"text","x":384,"y":258,"size":22,"tone":"gray","label":"="},{"id":"c5","type":"text","x":384,"y":302,"size":22,"tone":"gray","label":"="},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"mute","label":"update queue: (empty)"}],"note":"The two trees are compared position by position. Element types and text all match, **except the p text**."},{"title":"commit","remove":["hr","R0","R1","R2","R3","R4","R5","c0","c1","c2","c3","c4","c5"],"add":[{"id":"L0","type":"box","x":24,"y":64,"w":330,"h":36,"size":19,"label":"Counter  count = 1"},{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  1","tone":"red","fill":"hachure"},{"id":"dom","type":"text","x":24,"y":392,"size":19,"tone":"blue","label":"DOM change: p text 0 → 1 (one place)"}],"note":"The commit applies only the difference to the DOM. The MutationObserver recorded ==one change, in p==. This tree is now what's on screen.","guess":{"ask":"Now the fn3 button. What is count on the next render?","choices":["2","4"],"answer":["4"]}},{"title":"click fn3","add":[{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  1"},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"red","label":"update queue: c → c + 1 × 3: 1 → 2 → 3 → 4"},{"id":"dom","type":"text","x":24,"y":392,"size":19,"tone":"mute","label":"DOM change: none"}],"note":"The fn3 button queues \"add 1 to the previous value\" three times. Each step takes the previous result: 1 → 2 → 3 → 4."},{"title":"render and commit","add":[{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  1","tone":"red","fill":"hachure"},{"id":"hr","type":"text","x":430,"y":36,"size":18,"tone":"mute","label":"newly rendered tree"},{"id":"R0","type":"box","x":430,"y":64,"w":346,"h":36,"size":19,"label":"Counter  count = 4"},{"id":"R1","type":"box","x":452,"y":108,"w":324,"h":36,"size":19,"label":"div"},{"id":"R2","type":"box","x":474,"y":152,"w":302,"h":36,"size":19,"label":"Title → h1  Counter"},{"id":"R3","type":"box","x":474,"y":196,"w":302,"h":36,"size":19,"label":"p  4","tone":"red","fill":"hachure"},{"id":"R4","type":"box","x":474,"y":240,"w":302,"h":36,"size":19,"label":"button  plus3"},{"id":"R5","type":"box","x":474,"y":284,"w":302,"h":36,"size":19,"label":"button  fn3"},{"id":"c0","type":"text","x":384,"y":82,"size":22,"tone":"gray","label":"="},{"id":"c1","type":"text","x":384,"y":126,"size":22,"tone":"gray","label":"="},{"id":"c2","type":"text","x":384,"y":170,"size":22,"tone":"gray","label":"="},{"id":"c3","type":"text","x":384,"y":214,"size":22,"tone":"red","label":"≠"},{"id":"c4","type":"text","x":384,"y":258,"size":22,"tone":"gray","label":"="},{"id":"c5","type":"text","x":384,"y":302,"size":22,"tone":"gray","label":"="},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"mute","label":"update queue: (empty)"},{"id":"dom","type":"text","x":24,"y":392,"size":19,"tone":"blue","label":"DOM change: p text 1 → 4 (one place)"}],"note":"A new tree (count = 4) is built and compared, and again only the p text is changed. The Title function ran three times, but the h1 element never changed."}]}
```
:::

On the left is the tree on screen now, on the right the newly rendered tree. Red cells are where the two trees differ; the bottom lines show the update queue and the real DOM change.

## Why it works

1. **Why a render is a function call**: with the screen as a function of state, React can recompute the screen from scratch for any state. You don't have to track "what needs fixing" yourself.
2. **Why only differences are committed**: changing the DOM makes the browser redo layout and paint, which is expensive. So React compares with the previous tree and changes only what differs. Above, the Title function ran every time, but the h1 element never changed once.
3. **Why a snapshot**: if a value changed in the middle of a render, the screen and the handlers made in that same render would see different values (react.dev, "State as a Snapshot").
4. **Why batch**: rendering on every set call would show in-between states and add work. So the queue is applied all at once after the handler ends. The plus3 button's queue is "make it 1" three times, so the result is 1; the fn3 button's queue is "add 1 to the previous value" three times, so it goes 1 → 2 → 3 → 4.

## Where it breaks

- **Changing the same object and putting it back changes nothing.** React compares the new state with the old one using the Object.is function. The code `user.name = "lee"; setUser(user)` passes the same reference, so the render is skipped. In the same setup the render count stayed at 1 and the screen still said kim. Passing a new object, as in `setUser({ ...user, name: "park" })`, ran one more render and the screen changed too (park).
- **Stale closure**: a setInterval callback inside a useEffect hook with an empty dependency array keeps seeing the first render's count. Pass a function such as `c => c + 1` instead.
- **Hook order**: calling a hook inside an if statement changes the call order between renders, wiring up the wrong state (Rules of Hooks).
- **key**: using the index as the key in a list shifts the keys when you insert at the front, so one item's state ends up on another row. Use each item's own id.
- **Children are called again too.** When a parent renders, its children's functions are called again by default (Title above). Wrap a child in the React.memo function to skip it while its props stay the same.

## Check yourself

::: check
Explain, using the words "snapshot" and "queue", why the plus3 button raises the number by only 1.

All three lines read the same render's snapshot of count (0) and put "make it 1" on the queue three times. Processing the queue gives 1, 1, 1, so the result is 1.
:::

::: check
Why didn't the code `user.name = "lee"; setUser(user)` change the screen? Write the fixed code.

It's the same object reference, so Object.is returns true and React skips the render. Put in a new object instead, as in `setUser({ ...user, name: "lee" })`.
:::

::: check
Rebuild it without looking: draw the previous and the new tree side by side and compare them position by position. If you then press the fn3 button once more, what will the number be, and what changes in the DOM?

The number goes from 4 to 7. The only difference between the trees is the text of the p element, so that text is the only change in the real DOM.
:::
