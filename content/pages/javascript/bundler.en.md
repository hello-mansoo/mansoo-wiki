---
{
  "title": "Bundlers: Vite and tree shaking",
  "summary": "Follow the imports from the entry file, gather only the code that's used, and drop the exports nobody uses."
}
---
## Why bother?

App code and npm packages are split into hundreds or thousands of small modules. What happens if the browser fetches them as they are? Every import line it reads means another request, so round trips pile up. An import that names only a package, like the line `import React from "react"`, leaves the browser with no idea where to fetch it. And you download functions nobody even uses.

A bundler follows those connections ahead of time, at build time, and packs only the code you need into a few files.

## Names first

- **Bundler**: a tool that follows imports from the entry file to build a module graph, then merges it into files (chunks) the browser can fetch directly. Rollup, esbuild, webpack and Rolldown are examples.
- **Module graph**: a directed graph with files as dots and imports as arrows.
- **Tree shaking**: keeping only the exports that are actually used and deleting the rest, like shaking a tree so the dead leaves fall. It works because ES module imports and exports are fixed before anything runs.
- **Side effect**: something that happens just by importing a module, such as a top-level console.log call, changing a global variable or injecting CSS. To stay safe, bundlers keep such code.
- **Code splitting**: cutting the graph where there is an `import()` expression (a dynamic import) and making a separate chunk that is downloaded later.
- **Vite**: a tool that serves source files unbundled as browser ES modules during development and bundles only for production builds.

It's like packing for a move. Only the things you use go into the boxes (tree shaking), and things you use now and then go into a separate small box that you open when needed (code splitting).

## Step by step

There are three files. main.js uses only the add function from math.js, and loads heavy.js only when a button is pressed. math.js also has a mul function nobody uses, and a console.log line that runs as soon as the file is imported. The code below keeps the three files in memory and bundles them with Rollup 4.61.1, the tool this repository's Vite 6.4.3 uses for production builds. The memory plugin is a small set of functions that hands back the strings above when given a file name.

```js
const { rollup } = require("rollup");              // rollup 4.61.1
const files = {
  "main.js": `import { add } from "./math.js";
console.log(add(1, 2));
document.querySelector("button").onclick = async () => {
  const { chart } = await import("./heavy.js");
  console.log(chart());
};`,
  "math.js": `export function add(a, b) { return a + b; }
export function mul(a, b) { return a * b; }
console.log("math.js loaded");`,
  "heavy.js": `export const chart = () => "chart";`,
};
const memory = { name: "memory", resolveId: (id) => id.replace("./", ""), load: (id) => files[id] };
(async () => {
  const bundle = await rollup({ input: "main.js", plugins: [memory] });
  const { output } = await bundle.generate({ format: "es" });
  for (const chunk of output) console.log(`--- ${chunk.fileName}\n${chunk.code.trim()}`);
})();
```

Output (run with node in a folder where rollup 4.61.1 is installed)

```text
--- main.js
function add(a, b) { return a + b; }
console.log("math.js loaded");

console.log(add(1, 2));
document.querySelector("button").onclick = async () => {
  const { chart } = await import('./heavy-Brojqwcf.js');
  console.log(chart());
};
--- heavy-Brojqwcf.js
const chart = () => "chart";

export { chart };
```

::: sketch
```json
{"caption":"Rollup following imports from main.js, keeping add, dropping mul, and splitting off the dynamic import","kind":"frames","width":800,"height":412,"frames":[{"title":"entry file","add":[{"id":"hg","type":"text","x":24,"y":32,"size":18,"tone":"mute","label":"module graph"},{"id":"main","type":"box","x":24,"y":56,"w":180,"h":48,"size":20,"label":"main.js","tone":"red"},{"id":"used","type":"text","x":24,"y":384,"size":19,"tone":"blue","label":"names used: none yet"}],"note":"The bundler starts by reading the entry file, main.js. It knows no other file yet. The import lines it reads tell it where to go next.","guess":{"ask":"Which file does main.js load directly through its top import line?","choices":["math.js","heavy.js","both"],"answer":["math.js"]}},{"title":"static import","add":[{"id":"main","type":"box","x":24,"y":56,"w":180,"h":48,"size":20,"label":"main.js"},{"id":"math","type":"box","x":24,"y":172,"w":260,"h":170,"tone":"red"},{"id":"math_n","type":"text","x":40,"y":196,"size":19,"tone":"red","label":"math.js"},{"id":"e1","type":"arrow","x":90,"y":106,"x2":90,"y2":168,"tone":"blue"},{"id":"e1l","type":"text","x":102,"y":138,"size":18,"tone":"blue","label":"import { add }"},{"id":"r_add","type":"box","x":40,"y":214,"w":228,"h":34,"size":18,"label":"add(a, b)"},{"id":"r_mul","type":"box","x":40,"y":254,"w":228,"h":34,"size":18,"label":"mul(a, b)"},{"id":"r_side","type":"box","x":40,"y":294,"w":228,"h":34,"size":18,"label":"log line (side effect)"},{"id":"used","type":"text","x":24,"y":384,"size":19,"tone":"blue","label":"names used: add"}],"note":"Following the import line at the top, it reads math.js. The only name main.js takes from it is **add**."},{"title":"dynamic import","add":[{"id":"math","type":"box","x":24,"y":172,"w":260,"h":170},{"id":"math_n","type":"text","x":40,"y":196,"size":19,"tone":"mute","label":"math.js"},{"id":"heavy","type":"box","x":320,"y":172,"w":180,"h":80,"tone":"red"},{"id":"heavy_n","type":"text","x":336,"y":196,"size":19,"tone":"red","label":"heavy.js"},{"id":"r_chart","type":"box","x":336,"y":210,"w":148,"h":34,"size":18,"label":"chart"},{"id":"e2","type":"arrow","x":204,"y":92,"x2":370,"y2":168,"tone":"yellow"},{"id":"e2l","type":"text","x":300,"y":104,"size":18,"tone":"ink","label":"import() split"},{"id":"used","type":"text","x":24,"y":384,"size":19,"tone":"blue","label":"names used: add, chart"}],"note":"The `import()` expression inside the button handler is a ==split point==. heavy.js goes into the graph too, marked as a file to split off. The name used from it is chart.","guess":{"ask":"Will the mul function stay in the output?","choices":["it stays","it's deleted"],"answer":["it's deleted"]}},{"title":"mark","add":[{"id":"r_add","type":"box","x":40,"y":214,"w":228,"h":34,"size":18,"label":"add(a, b)","tone":"blue","fill":"hachure"},{"id":"r_mul","type":"box","x":40,"y":254,"w":228,"h":34,"size":18,"label":"mul(a, b)","tone":"red","fill":"hachure"},{"id":"r_side","type":"box","x":40,"y":294,"w":228,"h":34,"size":18,"label":"log line (side effect)","tone":"yellow","fill":"solid"},{"id":"heavy","type":"box","x":320,"y":172,"w":180,"h":80},{"id":"heavy_n","type":"text","x":336,"y":196,"size":19,"tone":"mute","label":"heavy.js"},{"id":"r_chart","type":"box","x":336,"y":210,"w":148,"h":34,"size":18,"label":"chart","tone":"blue","fill":"hachure"}],"note":"Mark the code reachable from the entry point. The add and chart functions are used. Nobody imports mul. The console.log line is a **side effect** that runs just by loading the file, so it must stay.","guess":{"ask":"What about math.js's console.log line?","choices":["it stays","it's deleted"],"answer":["it stays"]}},{"title":"shake","add":[{"id":"r_mul","type":"box","x":40,"y":254,"w":228,"h":34,"size":18,"label":"mul(a, b)  ✕","tone":"gray"}],"note":"Shake off the unmarked mul function. Rollup's own record agrees: math.js keeps one export, add, and removes one, mul.","guess":{"ask":"How many output files will there be?","choices":["1","2","3"],"answer":["2"]}},{"title":"split into chunks","remove":["r_mul"],"add":[{"id":"ho","type":"text","x":560,"y":32,"size":18,"tone":"mute","label":"output files"},{"id":"c1","type":"box","x":560,"y":56,"w":216,"h":166},{"id":"c1n","type":"text","x":574,"y":80,"size":19,"tone":"blue","label":"main.js"},{"id":"c1r0","type":"box","x":574,"y":96,"w":188,"h":34,"size":18,"label":"add(a, b)","tone":"blue","fill":"hachure"},{"id":"c1r1","type":"box","x":574,"y":136,"w":188,"h":34,"size":18,"label":"log line","tone":"yellow","fill":"solid"},{"id":"c1r2","type":"box","x":574,"y":176,"w":188,"h":34,"size":18,"label":"main.js body","tone":"blue","fill":"hachure"},{"id":"c2","type":"box","x":560,"y":250,"w":216,"h":92},{"id":"c2n","type":"text","x":574,"y":274,"size":18,"tone":"blue","label":"heavy-Brojqwcf.js"},{"id":"c2r","type":"box","x":574,"y":292,"w":188,"h":34,"size":18,"label":"chart","tone":"blue","fill":"hachure"}],"note":"Pack what's left into files. ==main.js== gets the add function, the side-effect line and main's body; the heavy code comes out separately as **heavy-Brojqwcf.js**, with a content hash in its name."}]}
```
:::

On the left is the module graph the bundler followed; on the right, the files it produced. Blue cells are code that stays, red is code that is deleted, and yellow is code kept because it is a side effect.

## Why it works

1. **Why it must be ES modules**: imports and exports are fixed syntax at the top of the file, so "who uses what" can be settled without running anything. A CommonJS `require(variable)` call or a `module.exports[name] = …` assignment can only be known by running the code, so it is hard to delete safely.
2. **Why side effects stay**: if the bundler can't prove a line leaves global state alone, deleting it might change behavior. So it deletes only when there is a "this is pure" marker, such as the `"sideEffects": false` setting in package.json or a `/*#__PURE__*/` comment.
3. **Why no bundling during development**: the Vite docs say it pre-bundles the rarely changing dependencies once and serves the often-changing source on demand, file by file, as ES modules. So the dev server starts right away even as the app grows.
4. **Why production is still bundled**: the same docs say the extra network round trips from nested imports are why bundling is still needed for production.

## Where it breaks

- **It depends on the tool version.** This repository's Vite 6.4.3 uses esbuild for pre-bundling dependencies and Rollup for production builds (checked in package.json). The current Vite docs introduce Rolldown, which merges the two. Upgrading can change what the output looks like.
- **No type checking.** Vite and esbuild only strip TypeScript types. To catch type errors, run the `tsc --noEmit` command separately.
- **Barrel files**: in a package whose index.js re-exports dozens of things, importing one can still keep the rest if side effects are hard to judge.
- **Dynamic import paths**: the Vite docs say an import path that contains a variable is bundled only if it follows rules, such as starting with `./` and ending with a file extension.
- **The hash in file names**: the end of a name like heavy-Brojqwcf.js is computed from the content. When the content changes, so does the name, so the browser never serves an old file from its cache by mistake.

::: fold
**If you know Python**

Python has no bundling step. When it meets an import statement it finds the file on sys.path, **runs the whole module** and loads even unused functions into memory. A server program starts once and runs for a long time, so download size doesn't matter. JavaScript in the browser is downloaded over the network by every user, so analyzing the graph at build time to make it smaller matters a lot.
:::

## Check yourself

::: check
Why was the mul function deleted while math.js's console.log line stayed?

Nobody imports mul, so it can't be reached from the entry point. The console.log line is a side effect that runs just by loading the module, and deleting it would change behavior, so it stays.
:::

::: check
Why did heavy.js come out as its own file instead of being merged into the main.js chunk, and why is that good?

A dynamic `import()` expression is a split point that says "load this when it's needed at run time". Kept separate, it isn't fetched for the first screen, only when the button is pressed.
:::

::: check
Rebuild it without looking: draw main.js, math.js and heavy.js as dots, connect the arrows, and circle the exports that stay. If main.js also imported and used the mul function, how would the output files change?

The add and chart functions get circles. If mul is used too, it goes into the main.js chunk as well, and the heavy chunk stays the same.
:::
