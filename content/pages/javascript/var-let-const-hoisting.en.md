---
{
  "title": "var, let, const and hoisting",
  "summary": "Declarations are registered before any code runs: var starts as undefined, let and const start in the temporal dead zone."
}
---
## Why bother?

What happens if you read a variable before declaring it? A var gives undefined, while a let throws an error. A function can be called above its declaration and works fine. And a loop that prints its counter later gives 3 3 3 with var but 0 1 2 with let.

It looks like a list of exceptions to memorize, but there is one cause. **Before running** the code, the engine scans the declarations and builds a name table, and each kind of declaration starts in a different state.

## Names first

- **Declaration**: a statement that makes a name with a word such as var, let, const, function or class.
- **Hoisting**: registering declarations before anything runs. The code is not really moved up. The specification calls this step Declaration Instantiation.
- **Environment Record**: a table of names and their values. A new one appears each time a function is called and each time a block { } is entered.
- **Temporal Dead Zone (TDZ)**: the stretch where a let, const or class name is already in the table but not yet initialized, so even reading it is an error.
- **Block scope**: a range visible only inside { }. let and const have block scope; var has **function scope**, the whole function.

Think of an **attendance sheet** made before class. A var student's row says "not here yet", so calling the name gets "nobody". A let student's row has a sticker saying "don't call before they arrive", and calling the name stops the class.

## Step by step

The code below uses a, b and hello above their declarations. A `try { … } catch (e) { … }` statement runs the catch part instead of stopping when an error is thrown.

```js
console.log("1)", a);
try { console.log(b); } catch (e) { console.log("2)", e.name); }
console.log("3)", hello());
var a = 1;
let b = 2;
const c = 3;
function hello() { return "hi"; }
console.log("4)", a, b, c);
if (true) { var leak = "var"; let inner = "let"; }
console.log("5)", leak, typeof inner);
```

Output

```text
1) undefined
2) ReferenceError
3) hi
4) 1 2 3
5) var undefined
```

::: sketch
```json
{"caption":"The name table, made before the code runs, changing line by line: var starts as undefined, let and const in the TDZ","kind":"frames","width":720,"height":400,"frames":[{"title":"before line 1","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"before line 1: declarations first"},{"id":"oh","type":"text","x":24,"y":72,"size":18,"tone":"mute","label":"outer environment (name table)"},{"id":"na","type":"text","x":24,"y":127,"size":20,"label":"a"},{"id":"ka","type":"text","x":104,"y":127,"size":18,"tone":"mute","label":"var"},{"id":"va","type":"box","x":210,"y":108,"w":220,"h":38,"size":19,"label":"undefined","tone":"red"},{"id":"nb","type":"text","x":24,"y":173,"size":20,"label":"b"},{"id":"kb","type":"text","x":104,"y":173,"size":18,"tone":"mute","label":"let"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"not ready (TDZ)","tone":"red","fill":"hachure"},{"id":"nc","type":"text","x":24,"y":219,"size":20,"label":"c"},{"id":"kc","type":"text","x":104,"y":219,"size":18,"tone":"mute","label":"const"},{"id":"vc","type":"box","x":210,"y":200,"w":220,"h":38,"size":19,"label":"not ready (TDZ)","tone":"red","fill":"hachure"},{"id":"nhello","type":"text","x":24,"y":265,"size":20,"label":"hello"},{"id":"khello","type":"text","x":104,"y":265,"size":18,"tone":"mute","label":"function"},{"id":"vhello","type":"box","x":210,"y":246,"w":220,"h":38,"size":19,"label":"function","tone":"red"},{"id":"nleak","type":"text","x":24,"y":311,"size":20,"label":"leak"},{"id":"kleak","type":"text","x":104,"y":311,"size":18,"tone":"mute","label":"var"},{"id":"vleak","type":"box","x":210,"y":292,"w":220,"h":38,"size":19,"label":"undefined","tone":"red"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"printed: (nothing yet)"}],"note":"**Before** the first line runs, the engine scans every declaration and builds the name table. var names start as ==undefined==, let and const names as **not ready (TDZ)**, and a function declaration goes in as the whole function.","guess":{"ask":"What does the first line, console.log(\"1)\", a), print?","choices":["1) undefined","1) 1","ReferenceError"],"answer":["1) undefined"]}},{"title":"read a","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"1)\", a);"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"not ready (TDZ)","tone":"yellow","fill":"hachure"},{"id":"vc","type":"box","x":210,"y":200,"w":220,"h":38,"size":19,"label":"not ready (TDZ)","tone":"yellow","fill":"hachure"},{"id":"vhello","type":"box","x":210,"y":246,"w":220,"h":38,"size":19,"label":"function"},{"id":"vleak","type":"box","x":210,"y":292,"w":220,"h":38,"size":19,"label":"undefined"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"just printed: 1) undefined"}],"note":"a is already in the table with the value undefined, so it prints **undefined** with no error.","guess":{"ask":"What happens when b is read?","choices":["undefined","2","ReferenceError"],"answer":["ReferenceError"]}},{"title":"read b","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"try { console.log(b); } …"},{"id":"va","type":"box","x":210,"y":108,"w":220,"h":38,"size":19,"label":"undefined"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"not ready (TDZ)","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"just printed: 2) ReferenceError"}],"note":"b is in the table too, but it's in the TDZ, so reading it throws a **ReferenceError**. That's why it's wrapped in try and only the error's name is printed."},{"title":"call hello()","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"3)\", hello());"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"not ready (TDZ)","tone":"yellow","fill":"hachure"},{"id":"vhello","type":"box","x":210,"y":246,"w":220,"h":38,"size":19,"label":"function","tone":"red"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"just printed: 3) hi"}],"note":"hello was prepared as a whole function before anything ran, so calling it above its declaration returns **hi**."},{"title":"var a = 1","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"var a = 1;"},{"id":"va","type":"box","x":210,"y":108,"w":220,"h":38,"size":19,"label":"1","tone":"red"},{"id":"vhello","type":"box","x":210,"y":246,"w":220,"h":38,"size":19,"label":"function"}],"note":"The declaration was already handled, so this line ==only assigns==. a goes from undefined to **1**.","guess":{"ask":"After let b = 2, what is in b's slot?","choices":["2","not ready (TDZ)"],"answer":["2"]}},{"title":"let b = 2","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"let b = 2;"},{"id":"va","type":"box","x":210,"y":108,"w":220,"h":38,"size":19,"label":"1"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"2","tone":"red"}],"note":"We've reached the declaration line, so b is initialized. b's TDZ ends here and its value is **2**."},{"title":"const c = 3","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const c = 3;"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"2"},{"id":"vc","type":"box","x":210,"y":200,"w":220,"h":38,"size":19,"label":"3","tone":"red"}],"note":"c is initialized to **3** too. It's const, so nothing else can be put in it now. The function declaration line has nothing to do at run time."},{"title":"inside the block","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"if (true) { var leak = \"var\"; let inner = \"let\";"},{"id":"vc","type":"box","x":210,"y":200,"w":220,"h":38,"size":19,"label":"3"},{"id":"vleak","type":"box","x":210,"y":292,"w":220,"h":38,"size":19,"label":"\"var\"","tone":"red"},{"id":"blk","type":"box","x":470,"y":96,"w":226,"h":96,"tone":"blue"},{"id":"bh","type":"text","x":484,"y":116,"size":18,"tone":"blue","label":"block { } environment"},{"id":"bn","type":"text","x":484,"y":162,"size":20,"label":"inner"},{"id":"bv","type":"box","x":556,"y":143,"w":126,"h":38,"size":19,"tone":"red","label":"\"let\""},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"just printed: 4) 1 2 3"}],"note":"Entering the block { } makes ==a new table for the block==, and inner goes there. leak is a var, so \"var\" is assigned to the slot it already had in the outer table.","guess":{"ask":"After the block ends, what is typeof inner?","choices":["\"string\"","\"undefined\"","ReferenceError"],"answer":["\"undefined\""]}},{"title":"after the block","remove":["blk","bh","bn","bv"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"5)\", leak, typeof inner);"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"just printed: 5) var undefined"}],"note":"When the block ends, its table goes away. leak stays outside and prints **var**; inner doesn't even exist, so typeof gives undefined."}]}
```
:::

The table on the left is the outer environment's name table; the blue box on the right is the table that exists only while we're inside the block. Red marks a value this line changed, and yellow hatching marks a slot still in the TDZ.

## Why it works

1. Functions that call each other must work whichever is written first. So function declarations are prepared whole before anything runs.
2. Filling var with undefined up front was a choice in the original design. But "reading before the declaration quietly gives undefined" hides bugs.
3. let and const, from the 2015 standard (ES2015), register the name in advance but surface early access as an error: the TDZ. Registering in advance also avoids a confusing case where the same name inside a block would mean the outer variable before its declaration line and the inner one after.
4. If a const could be read as undefined before its declaration, the promise "set once, never changes" would break. That's why the TDZ matters most for const.

## Where it breaks

**Loops and slots**: a let loop variable gets a new slot on every pass. A var has one slot for the whole function, so callbacks that run later all see that slot's last value, 3.

```js
const out = [];
for (var i = 0; i < 3; i++) setTimeout(() => out.push("var " + i));
for (let j = 0; j < 3; j++) setTimeout(() => out.push("let " + j));
setTimeout(() => console.log(out.join(", ")));
```

Output

```text
var 3, var 3, var 3, let 0, let 1, let 2
```

- **var leaking onto the global object**: at the top level of an ordinary browser script, var and function declarations become properties of the global object (window, globalThis). let and const don't. Node's CommonJS files and ES modules are each wrapped separately, so even var doesn't leak. The same one line showed 1 on the global object when run with node -e, and undefined in a .cjs or .mjs file.
- **Function expressions**: `const f = function () {}` is a const declaration, not a function declaration. Calling it before the declaration is a TDZ error.

::: fold
**If you know Python**

```python
x = "global"
def f():
    print(x)      # x is local from the start, because it is assigned below
    x = "local"
try:
    f()
except UnboundLocalError as e:
    print("UnboundLocalError:", e)
if True:
    inside = "if block"
print(inside)
```

Output

```text
UnboundLocalError: local variable 'x' referenced before assignment
if block
```

- Same: Python also scans a function body before running it and marks "names assigned here are local". So reading one before its assignment is an error, the same shape as JavaScript's TDZ.
- Different: Python's def is a statement that runs, so you can't call a function above it. An if block doesn't make a scope either, so names made inside it stay afterwards, like JavaScript's var.
:::

## Check yourself

::: check
Explain, using the words "registered" and "initialized", why `console.log(x); let x = 1;` and `console.log(y); var y = 1;` behave differently.

Both are registered before anything runs. var is initialized to undefined at the same moment; let is initialized only when its declaration line is reached, so reading it earlier is a TDZ error.
:::

::: check
The var loop prints 3 3 3. Without let, what would you change to get 0 1 2?

Make a new slot for each pass yourself: call a function once per pass so its argument slot gets a copy of i's current value. For example: `for (var i = 0; i < 3; i++) ((k) => setTimeout(() => out.push(k)))(i);`
:::

::: check
Rebuild it without looking: on paper, draw the name table just before the first line of the code above runs. It has five rows: a, b, c, hello and leak.

a and leak are undefined, b and c are not ready (TDZ), and hello is the function. inner doesn't exist yet; it only appears when the block is entered.
:::
