---
{
  "title": "Event propagation: capturing, bubbling and delegation",
  "summary": "A click travels from the outside down to the target (capturing), then back up (bubbling), calling listeners on the way."
}
---
## Why bother?

Have you ever clicked a "Delete" button inside a list item and had the item open as well? A click on the button is not only a click on the button. The li, the ul and the document around it receive the same click event.

That causes bugs, but it is also very useful. Even with a thousand items, one listener on the ul can handle every item's clicks. Once you know who gets called in what order, and where you can stop it, you can handle both.

## Names first

- **Event propagation**: one event calling listeners on several nodes, one after another, along a path through the DOM tree. The DOM (Document Object Model) is the tree the browser builds from an HTML document.
- **Listener**: a function attached to a node with the addEventListener method. It is called when the event arrives.
- **Target**: the innermost node where the event actually happened. Inside a listener you read it as the e.target property.
- **Path**: the list of nodes collected by walking up from the target through its parents to window.
- **Capturing phase**: walking the path from the outside in toward the target, calling listeners added with the `capture: true` option.
- **At target**: calling the listeners on the target itself.
- **Bubbling phase**: walking from the target's parent outward, calling ordinary listeners. Events that don't bubble (their bubbles property is false), such as focus, skip this phase.
- **Event delegation**: putting one listener on an ancestor and using the e.target property to tell which item was really clicked.

Drop a stone in a pond: the stone sinks to the bottom, and bubbles rise back to the surface. Capturing is the way down; bubbling is the bubbles coming back up.

## Step by step

We click the button in a `<ul><li data-id="7"><button>` structure. The path is button → li → ul → document (→ window). The document and the ul each get one capturing and one bubbling listener; the button gets two, and its bubbling one is registered **first**. The ul also gets a delegation listener.

Instead of a browser we use jsdom, a library that implements the DOM standard in Node. The e.eventPhase property tells the current phase as a number: 1 (capturing), 2 (at target), 3 (bubbling).

```js
const { JSDOM } = require("jsdom");                 // jsdom 25.0.1
const { window } = new JSDOM(`<ul><li data-id="7"><button>Delete</button></li></ul>`);
const doc = window.document;
const ul = doc.querySelector("ul"), btn = doc.querySelector("button");
const phase = ["", "capture", "target", "bubble"];  // e.eventPhase: 1, 2, 3
const on = (node, name, capture) =>
  node.addEventListener("click", (e) => console.log(`${name}: ${phase[e.eventPhase]}`), { capture });

on(doc, "document", true);
on(ul, "ul", true);
on(btn, "button(bubbling)", false);                 // registered first, but…
on(btn, "button(capturing)", true);
on(ul, "ul", false);
on(doc, "document", false);
ul.addEventListener("click", (e) => console.log("delegated: li", e.target.closest("li").dataset.id));

btn.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
```

Output (run with node in a folder where jsdom 25.0.1 is installed)

```text
document: capture
ul: capture
button(capturing): target
button(bubbling): target
ul: bubble
delegated: li 7
document: bubble
```

::: sketch
```json
{"caption":"A button click going down from document to button (capturing) and back up (bubbling), calling listeners","kind":"frames","width":780,"height":440,"frames":[{"title":"before the click","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"ink","label":"before the click: the path"},{"id":"document","type":"box","x":24,"y":56,"w":420,"h":360},{"id":"document_n","type":"text","x":40,"y":82,"size":19,"label":"document"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"label":"ul"},{"id":"li","type":"box","x":80,"y":152,"w":308,"h":216},{"id":"li_n","type":"text","x":96,"y":178,"size":19,"label":"li  data-id=7"},{"id":"button","type":"box","x":108,"y":210,"w":252,"h":130,"size":20,"label":"button  Delete"},{"id":"outh","type":"text","x":494,"y":82,"size":18,"tone":"mute","label":"printed"}],"note":"When the button is clicked, the browser first fixes the **path**: button → li → ul → document. No listener has run yet.","guess":{"ask":"Which node holds the listener that runs first?","choices":["document","ul","button"],"answer":["document"]}},{"title":"capture: document","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"pass 1: outside → in (capturing)"},{"id":"document","type":"box","x":24,"y":56,"w":420,"h":360,"tone":"red"},{"id":"document_n","type":"text","x":40,"y":82,"size":19,"tone":"red","label":"document"},{"id":"dir","type":"arrow","x":462,"y":84,"x2":462,"y2":330,"tone":"blue"},{"id":"o0","type":"text","x":494,"y":118,"size":18,"tone":"red","label":"document: capture"}],"note":"Pass 1 goes from the outside in. The outermost document's ==capturing listener== runs first and prints \"document: capture\"."},{"title":"capture: ul","add":[{"id":"document","type":"box","x":24,"y":56,"w":420,"h":360},{"id":"document_n","type":"text","x":40,"y":82,"size":19,"label":"document"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288,"tone":"red"},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"tone":"red","label":"ul"},{"id":"o0","type":"text","x":494,"y":118,"size":18,"label":"document: capture"},{"id":"o1","type":"text","x":494,"y":152,"size":18,"tone":"red","label":"ul: capture"}],"note":"One level in, the ul's capturing listener runs (\"ul: capture\"). The li has no listener, so the event just passes through.","guess":{"ask":"On the button, which listener runs first?","choices":["bubbling (added first)","capturing (added later)"],"answer":["capturing (added later)"]}},{"title":"target: capturing","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"at the target"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"label":"ul"},{"id":"button","type":"box","x":108,"y":210,"w":252,"h":130,"size":20,"tone":"red","fill":"hachure","label":"button  Delete"},{"id":"o1","type":"text","x":494,"y":152,"size":18,"label":"ul: capture"},{"id":"o2","type":"text","x":494,"y":186,"size":18,"tone":"red","label":"button(capturing): target"}],"note":"Now the target, button. Its capturing listener was registered later but **runs first** (\"button(capturing): target\"), because pass 1 calls only capturing listeners."},{"title":"target: bubbling","add":[{"id":"o2","type":"text","x":494,"y":186,"size":18,"label":"button(capturing): target"},{"id":"o3","type":"text","x":494,"y":220,"size":18,"tone":"red","label":"button(bubbling): target"}],"note":"Pass 2 (inside → out) starts. The target's ordinary listener runs (\"button(bubbling): target\").","guess":{"ask":"After the target, which node's listener runs next?","choices":["li","ul","document"],"answer":["ul"]}},{"title":"bubble: ul","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"blue","label":"pass 2: inside → out (bubbling)"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288,"tone":"red"},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"tone":"red","label":"ul"},{"id":"button","type":"box","x":108,"y":210,"w":252,"h":130,"size":20,"label":"button  Delete"},{"id":"dir","type":"arrow","x":462,"y":330,"x2":462,"y2":84,"tone":"blue"},{"id":"o3","type":"text","x":494,"y":220,"size":18,"label":"button(bubbling): target"},{"id":"o4","type":"text","x":494,"y":254,"size":18,"tone":"red","label":"ul: bubble"},{"id":"o5","type":"text","x":494,"y":288,"size":18,"tone":"red","label":"delegated: li 7"}],"note":"Bubbling up, the event reaches the ul. Its bubbling listener runs, then the **delegation listener**, which goes from the target (button) to the li with closest and reads ==7==.","guess":{"ask":"How many listeners are still left to run?","choices":["0","1","2"],"answer":["1"]}},{"title":"bubble: document","add":[{"id":"document","type":"box","x":24,"y":56,"w":420,"h":360,"tone":"red"},{"id":"document_n","type":"text","x":40,"y":82,"size":19,"tone":"red","label":"document"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"label":"ul"},{"id":"o4","type":"text","x":494,"y":254,"size":18,"label":"ul: bubble"},{"id":"o5","type":"text","x":494,"y":288,"size":18,"label":"delegated: li 7"},{"id":"o6","type":"text","x":494,"y":322,"size":18,"tone":"red","label":"document: bubble"}],"note":"Finally the document's bubbling listener runs and propagation ends. The 7 lines on the right match the output above."}]}
```
:::

The red box is the node whose listener is being called, and the blue arrow shows which way the event is going. Printed lines pile up on the right.

## Why it works

1. **Why ancestors get it too**: even if you click an icon inside a button, you feel you clicked the button. The event has to reach the ancestors so they can handle it no matter what is nested inside.
2. **Why two directions**: capturing is for when an ancestor must step in before anything inside (say, a page-wide shortcut); bubbling is for ordinary handling and delegation.
3. **Why the capturing listener runs first on the target**: the DOM standard's dispatch algorithm walks the path twice. The first pass (outside → in) calls only capturing listeners; the second (inside → out) only ordinary ones. The target is in both passes, so its capturing listener comes first whatever the registration order.
4. **Why delegation works**: there is one listener no matter how many items there are. Clicks on items added later still bubble up to the ul, so they need no listener of their own.

## Where it breaks

- **The stopPropagation method only stops the move to the next node.** The remaining listeners on the same node still run. To stop those too, use the stopImmediatePropagation method. In jsdom, with two listeners on a span and stopPropagation called in the first, the second still ran and the ul's did not.
- **The preventDefault method has nothing to do with propagation.** It only cancels the default action, such as following a link or submitting a form. Listeners added with the `passive: true` option ignore it.
- **A real click and a click() call run in different orders.** With a real click, the call stack empties after each listener, so microtasks (Promise callbacks) run in between. When a script calls the click method, the calling code stays on the stack, so microtasks wait until after all listeners. Checked in Chromium 148 with listeners L1 (which queues a Promise callback) and L2: a real click gave L1 → L1-micro → L2, the click call gave L1 → L2 → click returned → L1-micro. That's why test code and real use can behave differently.
- **With delegation the target may be deeper than you think.** An icon span inside the button can be the target, so find the ancestor you want with the closest method and check with the contains method that it is inside the delegating ul.
- **React delegates too.** Since React 17 it puts its listeners on the root container. There are capturing-phase names as well, such as onClickCapture.

## Check yourself

::: check
On the target node, a bubbling listener is registered first and a capturing listener second. Which runs first, and why?

The capturing one. The first pass (outside → in) calls the target's capturing listener and the second pass (inside → out) calls ordinary ones, so the pass decides before the registration order does.
:::

::: check
If you add one more bubbling listener on the li in the example above, where among the seven lines would it appear? Guess first, then step through the picture again.

Right after "button(bubbling): target" and before "ul: bubble". Bubbling starts at the target's parent (the li) and goes outward.
:::

::: check
A to-do list has 1,000 items, each with a delete button. Sketch the delegation code, and say why it keeps working when new items are added.

`ul.addEventListener("click", (e) => { const b = e.target.closest("button.delete"); if (b && ul.contains(b)) remove(b.closest("li").dataset.id); })`. Clicks on new items bubble up to the ul too, so they need no listener of their own.
:::
