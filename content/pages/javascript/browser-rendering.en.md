---
{
  "title": "How a browser renders a page (the critical rendering path)",
  "summary": "HTML and CSS become the screen through the DOM and CSSOM, the render tree, layout, paint and compositing."
}
---
## Why bother?

"The first screen is slow." "Scrolling stutters." "The animation is choppy." Most of these come from one rendering step getting stuck. One CSS file can make the whole screen wait, and one line of JavaScript that reads a height can make the browser redo layout on the spot.

You need to know what each step waits for, and which step has to rerun when you change something, to see where to fix it.

## Names first

- **Critical rendering path**: the sequence of steps that turns HTML, CSS and JavaScript into pixels on the screen.
- **DOM (Document Object Model)**: the tree of nodes built by reading (parsing) the HTML. It grows **bit by bit** as parsing goes on.
- **CSSOM (CSS Object Model)**: the structure built by reading the CSS rules. Later rules can override earlier ones, so it is usable only **once all of it has arrived**.
- **Render tree**: the DOM and CSSOM combined, holding **only the nodes that will appear on screen**, with their computed styles.
- **Layout**: computing the size and position of every box in the render tree. Doing it again later is called reflow.
- **Paint**: filling the boxes in as pixels. It can be done in several layers.
- **Compositing**: stacking the painted layers in the right order to make the final screen.
- **Render-blocking**: the first screen isn't drawn until this finishes (CSS). **Parser-blocking** means HTML reading stops until this finishes (a script tag without async or defer attributes).

Think of **an interior fit-out**. Only with the floor plan (DOM) and the list of finishes (CSSOM) do you get the list of rooms to actually build (the render tree); then you measure (layout), paint (paint), and put it all together like taking a photo (compositing).

## Step by step

The document below has arrived. Nothing is drawn yet, and the DOM is empty. The file a.css has two rules. The `display: none` declaration means "make no box at all"; the `visibility: hidden` declaration means "keep the box but don't show it".

```html
<!doctype html>
<html>
  <head><link rel="stylesheet" href="a.css"></head>
  <body>
    <h1>Title</h1>
    <p class="hide">hidden</p>
    <p class="ghost">invisible</p>
  </body>
</html>
```

```css
/* a.css */
.hide { display: none }
.ghost { visibility: hidden }
```

::: sketch
```json
{"caption":"The HTML and a.css going through DOM, CSSOM, render tree, layout, paint and compositing to the first screen","kind":"frames","width":860,"height":396,"frames":[{"title":"HTML arrives","add":[{"id":"st0","type":"box","x":24,"y":20,"w":126,"h":34,"size":18,"label":"DOM","tone":"red","fill":"hachure"},{"id":"st1","type":"box","x":162,"y":20,"w":126,"h":34,"size":18,"label":"CSSOM","tone":"gray"},{"id":"st2","type":"box","x":300,"y":20,"w":126,"h":34,"size":18,"label":"render tree","tone":"gray"},{"id":"st3","type":"box","x":438,"y":20,"w":126,"h":34,"size":18,"label":"layout","tone":"gray"},{"id":"st4","type":"box","x":576,"y":20,"w":126,"h":34,"size":18,"label":"paint","tone":"gray"},{"id":"st5","type":"box","x":714,"y":20,"w":126,"h":34,"size":18,"label":"composite","tone":"gray"},{"id":"d0","type":"box","x":24,"y":80,"w":220,"h":30,"size":18,"label":"html","tone":"red"},{"id":"d1","type":"box","x":42,"y":116,"w":202,"h":30,"size":18,"label":"head","tone":"red"},{"id":"d2","type":"box","x":60,"y":152,"w":184,"h":30,"size":18,"label":"link a.css","tone":"red"},{"id":"hc","type":"text","x":268,"y":92,"size":18,"tone":"mute","label":"CSSOM"},{"id":"wait","type":"box","x":268,"y":108,"w":300,"h":32,"size":18,"label":"fetching a.css…","tone":"yellow","fill":"solid"},{"id":"hs","type":"text","x":592,"y":92,"size":18,"tone":"mute","label":"screen (400px wide)"},{"id":"scr","type":"box","x":592,"y":104,"w":244,"h":160},{"id":"blank","type":"text","x":622,"y":184,"size":18,"tone":"mute","label":"(nothing drawn yet)"}],"note":"As the HTML is read, the DOM grows from the top. At the link tag the browser requests a.css and keeps reading the HTML.","guess":{"ask":"Will h1 be drawn before a.css arrives?","choices":["drawn first","waits for CSS"],"answer":["waits for CSS"]}},{"title":"reading body","add":[{"id":"d0","type":"box","x":24,"y":80,"w":220,"h":30,"size":18,"label":"html"},{"id":"d1","type":"box","x":42,"y":116,"w":202,"h":30,"size":18,"label":"head"},{"id":"d2","type":"box","x":60,"y":152,"w":184,"h":30,"size":18,"label":"link a.css"},{"id":"d3","type":"box","x":42,"y":188,"w":202,"h":30,"size":18,"label":"body","tone":"red"},{"id":"d4","type":"box","x":60,"y":224,"w":184,"h":30,"size":18,"label":"h1","tone":"red"},{"id":"d5","type":"box","x":60,"y":260,"w":184,"h":30,"size":18,"label":"p.hide","tone":"red"},{"id":"d6","type":"box","x":60,"y":296,"w":184,"h":30,"size":18,"label":"p.ghost","tone":"red"}],"note":"The h1 and p elements in the body are in the DOM too. The screen is still empty: it can't be drawn until all the CSS is here, so the first screen is ==render-blocked==."},{"title":"a.css arrives","remove":["wait"],"add":[{"id":"st0","type":"box","x":24,"y":20,"w":126,"h":34,"size":18,"label":"DOM","tone":"blue"},{"id":"st1","type":"box","x":162,"y":20,"w":126,"h":34,"size":18,"label":"CSSOM","tone":"red","fill":"hachure"},{"id":"d3","type":"box","x":42,"y":188,"w":202,"h":30,"size":18,"label":"body"},{"id":"d4","type":"box","x":60,"y":224,"w":184,"h":30,"size":18,"label":"h1"},{"id":"d5","type":"box","x":60,"y":260,"w":184,"h":30,"size":18,"label":"p.hide"},{"id":"d6","type":"box","x":60,"y":296,"w":184,"h":30,"size":18,"label":"p.ghost"},{"id":"r0","type":"box","x":268,"y":108,"w":300,"h":32,"size":18,"label":".hide → display: none","tone":"red"},{"id":"r1","type":"box","x":268,"y":146,"w":300,"h":32,"size":18,"label":".ghost → visibility: hidden","tone":"red"}],"note":"a.css arrives and the **CSSOM** is complete. Now the browser can work out which styles apply to each node.","guess":{"ask":"Pick every element that goes into the render tree.","choices":["h1","p.hide","p.ghost"],"answer":["h1","p.ghost"]}},{"title":"render tree","add":[{"id":"st1","type":"box","x":162,"y":20,"w":126,"h":34,"size":18,"label":"CSSOM","tone":"blue"},{"id":"st2","type":"box","x":300,"y":20,"w":126,"h":34,"size":18,"label":"render tree","tone":"red","fill":"hachure"},{"id":"d1","type":"box","x":42,"y":116,"w":202,"h":30,"size":18,"label":"head","tone":"gray"},{"id":"d2","type":"box","x":60,"y":152,"w":184,"h":30,"size":18,"label":"link a.css","tone":"gray"},{"id":"d5","type":"box","x":60,"y":260,"w":184,"h":30,"size":18,"label":"p.hide","tone":"gray"},{"id":"r0","type":"box","x":268,"y":108,"w":300,"h":32,"size":18,"label":".hide → display: none"},{"id":"r1","type":"box","x":268,"y":146,"w":300,"h":32,"size":18,"label":".ghost → visibility: hidden"},{"id":"hr","type":"text","x":268,"y":208,"size":18,"tone":"mute","label":"render tree"},{"id":"t0","type":"box","x":268,"y":224,"w":300,"h":30,"size":18,"label":"body","tone":"red"},{"id":"t1","type":"box","x":286,"y":260,"w":282,"h":30,"size":18,"label":"h1","tone":"red"},{"id":"t2","type":"box","x":286,"y":296,"w":282,"h":30,"size":18,"label":"p.ghost","tone":"red"},{"id":"tout","type":"text","x":268,"y":346,"size":18,"tone":"mute","label":"left out: head, p.hide"}],"note":"The DOM and CSSOM are combined, keeping **only the nodes that will appear**. head has nothing to draw, and p.hide is display: none, so both are left out. p.ghost stays: it's invisible but takes up space."},{"title":"layout","remove":["blank"],"add":[{"id":"st2","type":"box","x":300,"y":20,"w":126,"h":34,"size":18,"label":"render tree","tone":"blue"},{"id":"st3","type":"box","x":438,"y":20,"w":126,"h":34,"size":18,"label":"layout","tone":"red","fill":"hachure"},{"id":"t0","type":"box","x":268,"y":224,"w":300,"h":30,"size":18,"label":"body","tone":"blue"},{"id":"t1","type":"box","x":286,"y":260,"w":282,"h":30,"size":18,"label":"h1","tone":"blue"},{"id":"t2","type":"box","x":286,"y":296,"w":282,"h":30,"size":18,"label":"p.ghost","tone":"blue"},{"id":"bh1","type":"box","x":597,"y":117,"w":234,"h":23,"tone":"red","size":18},{"id":"bgh","type":"box","x":597,"y":153,"w":234,"h":11,"tone":"red"},{"id":"n1","type":"text","x":592,"y":300,"size":18,"label":"h1: y 21, 384×37","tone":"red"},{"id":"n2","type":"text","x":592,"y":330,"size":18,"label":"p.ghost: y 80, 384×18","tone":"red"},{"id":"n3","type":"text","x":592,"y":360,"size":18,"tone":"mute","label":"p.hide: no box"}],"note":"On a 400px-wide screen, every box gets a position and size. Chromium measured the h1 box at y 21, 384×37, and the p.ghost box at y 80, 384×18. p.hide ==has no box==.","guess":{"ask":"What gets painted in the p.ghost box?","choices":["text","nothing"],"answer":["nothing"]}},{"title":"paint, composite","add":[{"id":"st3","type":"box","x":438,"y":20,"w":126,"h":34,"size":18,"label":"layout","tone":"blue"},{"id":"st4","type":"box","x":576,"y":20,"w":126,"h":34,"size":18,"label":"paint","tone":"red","fill":"hachure"},{"id":"st5","type":"box","x":714,"y":20,"w":126,"h":34,"size":18,"label":"composite","tone":"red","fill":"hachure"},{"id":"bh1","type":"box","x":597,"y":117,"w":234,"h":23,"tone":"blue","size":18,"label":"Title"},{"id":"bgh","type":"box","x":597,"y":153,"w":234,"h":11,"tone":"gray"},{"id":"n1","type":"text","x":592,"y":300,"size":18,"label":"h1: y 21, 384×37"},{"id":"n2","type":"text","x":592,"y":330,"size":18,"label":"p.ghost: y 80, 384×18"}],"note":"The h1 box gets its text (Title) painted, and the layers are stacked into the first screen. The p.ghost spot stays **empty**, 18px tall."}]}
```
:::

The top strip shows the current step, the left the DOM, the middle the CSSOM and render tree, and the right a 400px-wide screen. The layout numbers were measured by loading this document in Chromium 148 at 400px wide.

After the first screen, whenever JavaScript changes the DOM or styles, the browser reruns from the step that's needed. The HTML standard's event loop queues "update the rendering" as a task whenever it's time to render (about every 16.7 ms on a 60 Hz screen).

| What changed | Steps usually redone |
|---|---|
| text color | style → paint → composite (the size is the same, so layout is skipped) |
| width, font size, added nodes | style → **layout** → paint → composite |

## Why it works

1. **Why CSS blocks the first screen**: CSS is a cascade in which later rules override earlier ones, so drawing with only part of it means the look changes a moment later. Browsers chose to draw correctly a little later rather than flash an unstyled page.
2. **Why a script tag blocks parsing**: a script can change the rest of the HTML itself (the document.write method) and reads the DOM built so far. So without async or defer attributes, HTML reading stops until the script is fetched and run (HTML standard).
3. **The defer and async attributes**: both fetch the script **while** the HTML is being read. defer runs scripts in order after parsing ends; async runs each one as soon as it arrives (no order guarantee). A script with the `type="module"` attribute behaves like defer by default.
4. **Forced synchronous layout**: browsers usually collect changes and do layout once, at the rendering update. But if you read a size, like the offsetHeight property, right after changing a style, the browser has to lay out **on the spot** to give you an exact value.

## Where it breaks

- **Long tasks**: the rendering update is a task too, so while an event handler runs for 100 ms the screen isn't updated even once. MDN explains that for 60 fps, a frame's work has to finish within 16.7 ms.
- **Interleaving reads and writes (layout thrashing)**: writing a style and reading a size in turns inside a loop forces layout every time. Do all the reads first and the writes afterwards.

```js
// bad: write → read on every pass, so layout runs every time
for (const el of items) { el.style.width = "50%"; total += el.offsetHeight; }
// good: all reads first, writes afterwards
const heights = items.map((el) => el.offsetHeight);
items.forEach((el) => { el.style.width = "50%"; });
```

- **Images of unknown size**: without width and height attributes, an image's size is settled only when it arrives, causing a reflow that pushes the text down (the example in MDN's How browsers work). Giving the size up front prevents it.
- **Too many layers**: putting some elements on their own layer can be fast because only that layer is recomposited, but MDN warns that layers use a lot of memory and overusing them makes things slower. Which properties skip layout or paint differs between browser implementations.

## Compared with

:::: compare
::: col
**A React render**

Calls component functions again to recompute the screen description (the element tree), compares it with the previous one and changes only the DOM that differs. It's pure JavaScript computation, nothing to do with pixels.
:::
::: col
**The browser's rendering**

Builds the render tree from the DOM and CSSOM, then does layout, paint and compositing. It happens **after** React has changed the DOM, taking turns with JavaScript on the main thread.
:::
::::

Same word, "render", but different steps. Even when React renders fast, a DOM change that shakes up layout can make the browser side slow.

## Check yourself

::: check
How do elements with the `display: none` declaration and the `visibility: hidden` declaration differ in the render tree? Explain with the numbers in the picture.

A display: none element and all its children leave the render tree, so it has no box. A visibility: hidden element is just invisible; it still takes up space, so it stays in the render tree and got an 18px-tall box in layout (the numbers in the picture).
:::

::: check
If `<head>` holds a big script tag without async or defer attributes, why is the first screen late? Explain it with step names.

When the parser reaches the script tag, HTML reading stops until the script is fetched and run. The body's DOM isn't built, so the render tree, layout and paint can't start either. With the defer attribute, it's fetched alongside and run after parsing ends.
:::

::: check
Rebuild it without looking: draw the seven DOM rows, the two CSSOM lines, the render tree and the screen, and write down what appears at each step. After the first screen, if JavaScript changes only the text color of the h1 element to red, which step does the browser restart from?

DOM → CSSOM → render tree (body, h1, p.ghost) → layout → paint → composite. A color change keeps the size, so layout is usually skipped: after style calculation, it repaints from the paint step.
:::
