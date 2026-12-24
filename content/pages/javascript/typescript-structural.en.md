---
{
  "title": "TypeScript's structural typing",
  "summary": "TypeScript decides assignability by the shape of the properties, not by names, and erases the types before running."
}
---
## Why bother?

If you learned, as in Java, that "it's the same type only if it declares the same interface", TypeScript looks strange. An object of an unrelated class passes as an argument, and the same object passes when stored in a variable but fails when passed directly. A file with type errors still runs under node.

Know **what is compared** (the shape) and **when it is checked** (before running), and all three make sense.

## Names first

- **TypeScript**: JavaScript plus type annotations. A checker (tsc) checks the types before running, and what runs is JavaScript with the types removed.
- **Structural typing**: the rule that a value can be assigned if it has every required property with a matching type. Names and declared inheritance are not looked at.
- **Nominal typing**: the rule that assignment needs the same name or a declared inheritance or implementation. Java and C# work this way.
- **Assignability**: the verdict on whether a value of one type may go where another type is expected.
- **Excess property checking**: an extra check, made only when an object **literal goes straight** into a typed spot, that treats properties missing from the type as errors.
- **Type erasure**: removing every type annotation before running, leaving plain JavaScript. No types remain at run time.

Structural typing is like **a power socket**. Any company's device fits as long as the plug has the right shape (the properties). Nominal typing is a socket that takes "certified products from our company only".

## Step by step

The Point type is an object with number properties x and y. The len function takes a Point. Let's pass it four values. The `class Vec { … }` declaration is a class that declares no relation to Point at all.

```ts
type Point = { x: number; y: number };
class Vec { x = 3; y = 4; z = 0; }
function len(p: Point): number { return Math.hypot(p.x, p.y); }

console.log("a Vec:", len(new Vec()));             // different name, right shape: passes
const extra = { x: 6, y: 8, label: "a" };
console.log("object in a variable:", len(extra));  // an extra property is fine
console.log("literal passed directly:", len({ x: 1, y: 0, label: "b" }));
const bad = { x: "1", y: 2 };
console.log("x is a string:", len(bad));
```

Output (`tsc --noEmit --strict --target es2022 shape.ts`, TypeScript 5.9.3)

```text
shape.ts(8,59): error TS2353: Object literal may only specify known properties, and 'label' does not exist in type 'Point'.
shape.ts(10,35): error TS2345: Argument of type '{ x: string; y: number; }' is not assignable to parameter of type 'Point'.
  Types of property 'x' are incompatible.
    Type 'string' is not assignable to type 'number'.
```

::: sketch
```json
{"caption":"For each value passed to len(p: Point), the checker looks up Point's x and y one by one","kind":"frames","width":760,"height":372,"frames":[{"title":"a Vec","add":[{"id":"slot","type":"box","x":24,"y":64,"w":230,"h":170},{"id":"slot_n","type":"text","x":40,"y":88,"size":19,"tone":"mute","label":"Point slot"},{"id":"sx","type":"box","x":40,"y":106,"w":198,"h":40,"size":20,"label":"x: number"},{"id":"sy","type":"box","x":40,"y":156,"w":198,"h":40,"size":20,"label":"y: number"},{"id":"val","type":"box","x":430,"y":64,"w":300,"h":224},{"id":"val_n","type":"text","x":446,"y":88,"size":19,"tone":"mute","label":"new Vec()"},{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"label":"x: 3"},{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"label":"y: 4"},{"id":"v2","type":"box","x":446,"y":206,"w":268,"h":40,"size":20,"label":"z: 0"}],"note":"The len function's slot is a Point: x and y must be numbers. The value going in is new Vec(). The Vec class declares no relation to Point.","guess":{"ask":"Vec has no relation to Point. Does len(new Vec()) pass?","choices":["passes","error"],"answer":["passes"]}},{"title":"match x","add":[{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"tone":"blue","label":"x: 3"},{"id":"l0","type":"line","x":424,"y":126,"x2":244,"y2":126,"size":18,"tone":"blue","label":"number ✓"}],"note":"The checker looks up **the slot's properties** in the value, one by one. x is in the value and is a number. It matches."},{"title":"y, then z","add":[{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"tone":"blue","label":"y: 4"},{"id":"l1","type":"line","x":424,"y":176,"x2":244,"y2":176,"size":18,"tone":"blue","label":"number ✓"},{"id":"v2","type":"box","x":446,"y":206,"w":268,"h":40,"size":20,"tone":"gray","label":"z: 0"},{"id":"ig2","type":"text","x":290,"y":226,"size":18,"tone":"mute","label":"not checked"},{"id":"verdict","type":"text","x":24,"y":330,"size":22,"tone":"blue","label":"verdict: passes"}],"note":"y matches too. z is a property Point doesn't ask about, so it is ==not checked==. The name is Vec, but the shape fits, so it passes."},{"title":"variable extra","add":[{"id":"val_n","type":"text","x":446,"y":88,"size":19,"tone":"mute","label":"variable extra"},{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"tone":"blue","label":"x: 6"},{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"tone":"blue","label":"y: 8"},{"id":"v2","type":"box","x":446,"y":206,"w":268,"h":40,"size":20,"tone":"gray","label":"label: \"a\""}],"note":"The variable extra has an extra label property. x and y match and label isn't checked, so it passes.","guess":{"ask":"What if the same shape is passed directly as a literal?","choices":["passes","error"],"answer":["error"]}},{"title":"a direct literal","add":[{"id":"val_n","type":"text","x":446,"y":88,"size":19,"tone":"mute","label":"literal { … }"},{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"tone":"blue","label":"x: 1"},{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"tone":"blue","label":"y: 0"},{"id":"v2","type":"box","x":446,"y":206,"w":268,"h":40,"size":20,"tone":"red","fill":"hachure","label":"label: \"b\""},{"id":"ig2","type":"text","x":290,"y":226,"size":18,"tone":"red","label":"TS2353"},{"id":"verdict","type":"text","x":24,"y":330,"size":22,"tone":"red","label":"verdict: error TS2353"}],"note":"Pass the same shape directly as a literal and label is caught as an **excess property** (TS2353). Nobody can ever read a direct literal's label, so it's treated as a typo.","guess":{"ask":"Does a value whose x is the string \"1\" fit the Point slot?","choices":["it fits","it doesn't"],"answer":["it doesn't"]}},{"title":"x is a string","remove":["v2","ig2"],"add":[{"id":"val","type":"box","x":430,"y":64,"w":300,"h":174},{"id":"val_n","type":"text","x":446,"y":88,"size":19,"tone":"mute","label":"variable bad"},{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"tone":"red","fill":"hachure","label":"x: \"1\""},{"id":"l0","type":"line","x":424,"y":126,"x2":244,"y2":126,"size":18,"tone":"red","label":"string ≠ number"},{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"tone":"blue","label":"y: 2"},{"id":"verdict","type":"text","x":24,"y":330,"size":22,"tone":"red","label":"verdict: error TS2345"}],"note":"The variable bad has a string x. A string can't go where a number is expected, so it fails with ==TS2345==. A matching y doesn't help.","guess":{"ask":"Run this file, which has tsc errors, with node?","choices":["it won't run","it runs to the end"],"answer":["it runs to the end"]}},{"title":"run it","remove":["val","val_n","v0","l0","v1","l1"],"add":[{"id":"runh","type":"text","x":430,"y":88,"size":19,"tone":"blue","label":"node shape.ts runs"},{"id":"ln0","type":"text","x":430,"y":128,"size":18,"label":"a Vec: 5"},{"id":"ln1","type":"text","x":430,"y":162,"size":18,"label":"object in a variable: 10"},{"id":"ln2","type":"text","x":430,"y":196,"size":18,"label":"literal passed directly: 1"},{"id":"ln3","type":"text","x":430,"y":230,"size":18,"tone":"red","label":"x is a string: 2.23606797749979"},{"id":"verdict","type":"text","x":24,"y":300,"size":20,"tone":"mute","label":"types are erased: checks happen only before running"}],"note":"tsc reported two errors, but node **erases** the types and simply runs. All four lines print, and the last value is 2.23606797749979."}]}
```
:::

On the left is the Point slot, on the right the value going in. Blue lines are properties that match, red is where it gets caught, and gray is a property the checker doesn't look at.

Yet run the same file directly with node 26 and it strips the types and runs to the end (exit code 0).

Output (`node shape.ts`)

```text
a Vec: 5
object in a variable: 10
literal passed directly: 1
x is a string: 2.23606797749979
```

The last line is the Math.hypot function converting the string "1" to a number before computing.

## Why it works

1. **Why shape**: JavaScript has long been written with object literals and duck typing, where "having the properties you need is enough". The handbook also says structural typing was chosen to match how JavaScript is typically written.
2. **Why extra properties are fine**: a function that takes a Point reads only x and y, so having more is safe.
3. **Why only literals are stopped**: when you pass a literal directly, its extra property **can never be read by anyone**. Such a property is probably a typo (like `lable`), so only then is the extra check made. Stored in a variable, the label property might be used elsewhere, so it isn't checked.
4. **Why erase**: what actually runs is JavaScript. Leaving no types costs nothing at run time, but also guarantees nothing at run time.

## Where it breaks

- **Same shape, no difference.** If user IDs and order IDs are both strings, you can swap them and it passes. A fake property (a brand) stops that. On the last line below, tsc reported TS2345 (an OrderId can't go where a UserId is expected).

```ts
type UserId = string & { readonly __brand: "UserId" };
type OrderId = string & { readonly __brand: "OrderId" };
function loadUser(id: UserId) { return id; }
loadUser("u-1" as UserId);   // passes
loadUser("o-1" as OrderId);  // both are strings, yet it's stopped
```

- **Outside data**: an expression like `await res.json() as User` is not a check but a "trust me" statement. If the server sends a different shape, nothing notices, so you need run-time validation as well.
- **private members**: the handbook says classes with private or protected members are compatible only with ones from the same declaration.
- **Node's type stripping**: the Node docs say it was on by default from v23.6.0 and stable from v25.2.0. It only turns types into spaces, so syntax that needs new JavaScript code, such as enum, fails with ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX (checked on node 26).

::: fold
**If you know Python**

Python type hints aren't checked at run time either. But ordinary class types are nominal, so to judge by shape you declare a Protocol (PEP 544).

```python
from typing import Protocol, runtime_checkable

@runtime_checkable
class HasArea(Protocol):
    def area(self) -> float: ...

class Square:                       # does not inherit from HasArea
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2

def length(x: int, y: int) -> float:
    return (x * x + y * y) ** 0.5

print("judged by shape:", isinstance(Square(2), HasArea))
print("inheritance:", HasArea in Square.__mro__)
try:
    length("3", 4)                  # hints aren't checked at run time
except TypeError as e:
    print("TypeError:", e)
```

Output

```text
judged by shape: True
inheritance: False
TypeError: can't multiply sequence by non-int of type 'str'
```

A Protocol marked runtime_checkable only checks at run time **whether the method names exist**. TypeScript erases its types completely, and its object types are judged by shape from the start.
:::

## Check yourself

::: check
Why does the `len(extra)` call pass while the `len({ x: 1, y: 0, label: "b" })` call fails?

The excess property check is made only when a literal is passed directly. A directly passed literal's label property can never be read, so it is probably a typo. The variable extra might have its label property used elsewhere, so only the shape (x, y) is checked.
:::

::: check
Why does a file that fails tsc still run to the end under node?

Node only turns the type annotations into spaces; it does no type checking. What runs is JavaScript without types.
:::

::: check
Rebuild it without looking: draw the Point slot (x, y) on the left and the value `{ x: 6, y: 8, label: "a" }` on the right, and connect them. If the Point slot gets a number property z as well, how does the verdict change?

x and y match and label isn't looked at, so it passes. Once Point has a z property, the value on the right has no z, so it fails. The checker looks up **the slot's properties** one by one.
:::
