---
{
  "title": "Modules: ES modules vs CommonJS",
  "summary": "CommonJS runs a file at its require line and hands back an exports object; ES modules wire names to slots before anything runs."
}
---
## Why bother?

Put all your code in one file and names collide, and nobody can tell what uses what. Modules give each file its own namespace and let files exchange only what they need.

But Node has two systems living side by side. The "Cannot use import statement outside a module" error, updated values that don't show up, and bundlers that can't remove unused code all come from the two systems differing in **when they connect and what they share**.

## Names first

- **CommonJS (CJS)**: Node's original system. A require() call reads and runs the file at that line, and returns that file's module.exports **object**.
- **ES modules (ECMAScript Modules, ESM)**: the language's standard system. import and export are written statically, so all the wiring is done **before** anything runs. Always in strict mode.
- **Live binding**: an ES module's imported name isn't a copy of a value; it points at the exporting side's variable slot itself. When the exporter changes it, the importer sees the new value. The importing side can't assign to it.
- **Module cache**: a module runs only once, and later imports or requires get the same result.
- **How Node decides**: .mjs is ESM and .cjs is CJS. For .js, it uses the "type" value ("module" or "commonjs") in the nearest package.json.

Think of an ES module as **a theater that finishes all the stage wiring before the show**. Each light (a name) is wired straight to its power source (a slot), so when the power changes, the light changes at once. CommonJS is **a theater that fetches props mid-show when needed**, bringing back a photo (a copy) of how they looked at that moment.

## Step by step

An ES module goes through three phases. ① Construction: follow the imports and find and read every file. ② Linking: wire export slots to import names. ③ Evaluation: dependencies first; a parent runs only after its children finish. CommonJS has no such phases: it reads and runs a file when a require line is reached. Let's compare with four files.

```js
// counter.mjs
console.log("[counter.mjs evaluated]");
export let count = 0;
export function inc() { count += 1; }
```

```js
// main.mjs
console.log("[main.mjs body starts]");
import { count, inc } from "./counter.mjs";
inc(); inc();
console.log("ESM count:", count);
try { count = 10; } catch (e) { console.log(e.constructor.name + ":", e.message); }
```

Output (`node main.mjs`)

```text
[counter.mjs evaluated]
[main.mjs body starts]
ESM count: 2
TypeError: Assignment to constant variable.
```

```js
// counter.cjs
console.log("[counter.cjs evaluated]");
let count = 0;
module.exports = { count, inc() { count += 1; module.exports.count = count; } };
```

```js
// main.cjs
console.log("[main.cjs body starts]");
const { count, inc } = require("./counter.cjs");
const mod = require("./counter.cjs");
inc(); inc();
console.log("CJS count:", count, "| mod.count:", mod.count, "| cached:", mod === require("./counter.cjs"));
console.log("require(ESM):", require("./counter.mjs").count);
```

Output (`node main.cjs`)

```text
[main.cjs body starts]
[counter.cjs evaluated]
CJS count: 0 | mod.count: 2 | cached: true
[counter.mjs evaluated]
require(ESM): 0
```

::: sketch
```json
{"caption":"An ES module finding files, wiring names to slots and running dependencies first, and how CommonJS differs","kind":"frames","width":760,"height":440,"frames":[{"title":"① construction","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"① construction: find and parse files"},{"id":"m","type":"box","x":24,"y":74,"w":330,"h":200,"tone":"red"},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"red","label":"main.mjs"},{"id":"ml0","type":"text","x":38,"y":132,"size":18,"tone":"mute","label":"console.log(\"[main…]\")"},{"id":"ml1","type":"text","x":38,"y":162,"size":18,"tone":"red","label":"import { count, inc } …"},{"id":"ml2","type":"text","x":38,"y":192,"size":18,"tone":"mute","label":"inc(); inc();"},{"id":"ml3","type":"text","x":38,"y":222,"size":18,"tone":"mute","label":"console.log(\"ESM count:\", count)"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200,"tone":"red"},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"red","label":"counter.mjs"},{"id":"cl0","type":"text","x":420,"y":132,"size":18,"tone":"mute","label":"console.log(\"[counter…]\")"},{"id":"cl1","type":"text","x":420,"y":162,"size":18,"tone":"mute","label":"export let count = 0;"},{"id":"cl2","type":"text","x":420,"y":192,"size":18,"tone":"mute","label":"export function inc() {…}"},{"id":"find","type":"arrow","x":358,"y":162,"x2":400,"y2":104,"tone":"red"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"printed: (nothing yet)"}],"note":"Running node main.mjs first reads main.mjs, sees the import line, and finds and reads counter.mjs too. **Not a single line has run yet**."},{"title":"② linking","remove":["find"],"add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"② linking: wire names to slots"},{"id":"m","type":"box","x":24,"y":74,"w":330,"h":200},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"ink","label":"main.mjs"},{"id":"ml1","type":"text","x":38,"y":162,"size":18,"tone":"mute","label":"import { count, inc } …"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"ink","label":"counter.mjs"},{"id":"cell","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"red","fill":"hachure","label":"count: not ready"},{"id":"cellh","type":"text","x":466,"y":366,"size":18,"tone":"mute","label":"counter.mjs's count slot"},{"id":"bind","type":"arrow","x":224,"y":298,"x2":460,"y2":326,"tone":"red","label":"same slot"}],"note":"A count slot is made in counter.mjs, and main's name count is wired to ==that very slot==. No value is copied; it points at the same slot. The slot isn't initialized yet.","guess":{"ask":"Which file's line is printed first?","choices":["main.mjs","counter.mjs"],"answer":["counter.mjs"]}},{"title":"③ evaluate counter","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"③ evaluation: dependencies first"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200,"tone":"red"},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"red","label":"counter.mjs"},{"id":"cl1","type":"text","x":420,"y":162,"size":18,"tone":"red","label":"export let count = 0;"},{"id":"cell","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"blue","fill":"hachure","label":"count: 0"},{"id":"bind","type":"arrow","x":224,"y":298,"x2":460,"y2":326,"tone":"blue","label":"same slot"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"printed: [counter.mjs evaluated]"}],"note":"Evaluation starts with the dependency. counter.mjs runs first, printing **[counter.mjs evaluated]**, and its count slot gets 0. That's before main's first line."},{"title":"③ evaluate main","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"③ evaluation: now main's body"},{"id":"m","type":"box","x":24,"y":74,"w":330,"h":200,"tone":"red"},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"red","label":"main.mjs"},{"id":"ml2","type":"text","x":38,"y":192,"size":18,"tone":"red","label":"inc(); inc();"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"ink","label":"counter.mjs"},{"id":"cl1","type":"text","x":420,"y":162,"size":18,"tone":"mute","label":"export let count = 0;"},{"id":"cell","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"red","fill":"hachure","label":"count: 2"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"printed: [main.mjs body starts]"}],"note":"Now main.mjs's body. It prints its first line and calls inc() twice, so counter's count slot becomes **2**.","guess":{"ask":"What does main read for count?","choices":["0","2"],"answer":["2"]}},{"title":"read count","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"a live binding"},{"id":"ml2","type":"text","x":38,"y":192,"size":18,"tone":"mute","label":"inc(); inc();"},{"id":"ml3","type":"text","x":38,"y":222,"size":18,"tone":"red","label":"console.log(\"ESM count:\", count)"},{"id":"cell","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"blue","fill":"hachure","label":"count: 2"},{"id":"bind","type":"arrow","x":224,"y":298,"x2":460,"y2":326,"tone":"red","label":"same slot"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"printed: ESM count: 2"}],"note":"Reading count in main follows the arrow to the same slot: ==2==. That's a live binding. Assigning to count on the importing side is a TypeError.","guess":{"ask":"In CommonJS, which line prints first?","choices":["[main.cjs …]","[counter.cjs …]"],"answer":["[main.cjs …]"]}},{"title":"CJS: require","remove":["cell","cellh","bind"],"add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"CommonJS: runs when require is reached"},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"red","label":"main.cjs"},{"id":"ml1","type":"text","x":38,"y":162,"size":18,"tone":"red","label":"const { count, inc } = require(…)"},{"id":"ml3","type":"text","x":38,"y":222,"size":18,"tone":"mute","label":"console.log(count, mod.count)"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200,"tone":"red"},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"red","label":"counter.cjs"},{"id":"cl1","type":"text","x":420,"y":162,"size":18,"tone":"mute","label":"let count = 0;"},{"id":"cl2","type":"text","x":420,"y":192,"size":18,"tone":"red","label":"module.exports = { count, inc }"},{"id":"req","type":"arrow","x":358,"y":162,"x2":400,"y2":104,"tone":"red"},{"id":"exp","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"blue","fill":"hachure","label":"exports.count: 0"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"printed: [counter.cjs evaluated]"}],"note":"CommonJS has no phases. main.cjs's first line prints **first**, and counter.cjs is read and run only when the require line is reached.","guess":{"ask":"After inc() twice, what is main's count?","choices":["0","2"],"answer":["0"]}},{"title":"CJS: a copy","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"CommonJS: destructuring copies"},{"id":"m","type":"box","x":24,"y":74,"w":330,"h":200},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"ink","label":"main.cjs"},{"id":"ml1","type":"text","x":38,"y":162,"size":18,"tone":"mute","label":"const { count, inc } = require(…)"},{"id":"ml3","type":"text","x":38,"y":222,"size":18,"tone":"red","label":"console.log(count, mod.count)"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"ink","label":"counter.cjs"},{"id":"cl2","type":"text","x":420,"y":192,"size":18,"tone":"mute","label":"module.exports = { count, inc }"},{"id":"req","type":"arrow","x":358,"y":162,"x2":400,"y2":104,"tone":"gray"},{"id":"exp","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"blue","fill":"hachure","label":"exports.count: 2"},{"id":"local","type":"box","x":84,"y":304,"w":220,"h":44,"size":20,"tone":"red","fill":"hachure","label":"main's count: 0"},{"id":"copy","type":"text","x":84,"y":366,"size":18,"tone":"mute","label":"0 was copied at require"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"printed: CJS count: 0 | mod.count: 2 | cached: true"}],"note":"Destructuring ==copies== the value of count on the exports object at that moment, 0, into main's variable. When inc() changes exports.count to 2, main's count stays **0**."}]}
```
:::

The left box is the main file, the right box the counter file. The red line is what's happening now, and the blue box below is the slot where the value actually lives. An arrow means main's name points at that slot.

## Why it works

1. **Why ESM wires everything before running**: a browser has to fetch files over the network. Stopping to fetch every time an import is met mid-run would be far too slow. With static imports, every needed file can be found and fetched **together** before anything runs.
2. **Why the binding is live**: linking wires names straight to slots, so there's no moment at which a copy would be made. Even with circular dependencies, where modules import each other, a name can point at a slot that gets filled later.
3. **Why CJS looks like a copy**: require returns an ordinary object, and destructuring copies its property values into local variables at that moment. You have to read through the object, as in mod.count, to see the latest value.

## Where it breaks

- **Loading an ES module with require**: according to the official Node docs, this is no longer experimental as of v25.4.0 (last line above). But an ES module with top-level await can't be loaded with require; trying it on node 26 gave an ERR_REQUIRE_ASYNC_MODULE error. The other way round, an ES module can import a CommonJS file.
- **ES modules have no require or __dirname.** Use import.meta.dirname instead. Printing the typeof of all three in a node 26 .mjs file gave undefined, undefined, string.
- **Circular dependencies**: CJS hands back the **unfinished exports** of a module that hasn't finished running. ESM throws a TDZ error when it reaches a let or const name that isn't initialized yet.
- **Extensions**: ES module imports in browsers and Node don't drop the file extension (./counter.mjs). Leaving it out only works thanks to a bundler or TypeScript settings.

::: fold
**If you know Python**

Python's import resembles CommonJS. It runs the module when the import statement is reached and caches it in sys.modules. The statement `from counter import count` binds **the object at that moment** to a new name, so, as in the example above, count stays 0 even after calling inc() twice. Read through the module object, as counter.count, to see 2. The same two files written in Python 3.9 confirmed 0 and 2. There's nothing like ES modules' live binding.
:::

## Check yourself

::: check
In main.mjs the import is on the second line, yet "[counter.mjs evaluated]" prints first. Why?

An ES module finishes construction and linking, then evaluates dependencies first. import isn't a statement that runs; it's a declaration handled before running, so the dependency runs first no matter where the line sits in the file.
:::

::: check
In CJS, after `const { count } = require(…)`, count stays 0. How should you read it to avoid that?

Keep the module object in a variable and read mod.count. Destructuring copies the value at that moment, while an object property reads the updated value.
:::

::: check
Redraw it without looking: draw the main.mjs and counter.mjs boxes, the count slot and the arrow, and write what appears at each phase ①②③. Then use the drawing to explain why a bundler can drop unused exports in ESM.

① both files are read; ② the count slot and the arrow appear; ③ counter runs, then main. Which names are imported is fixed by syntax in phases ① and ② before anything runs, so a bundler can see unused exports without running the code. CJS's require and exports can be computed while running, which makes that hard.
:::
