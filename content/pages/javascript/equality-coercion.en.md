---
{
  "title": "== vs ===, and type coercion",
  "summary": "When the types differ, == converts one side in a fixed order and compares again; === just says false."
}
---
## Why bother?

Is the "3" typed into a form the same as the number 3? Form input is always a string, and numbers in an API response sometimes arrive as strings. Yet `"3" + 1` gives "31" while `"3" - 1` gives 2. `[] == false` is true, but an empty array passes an if test as true.

These results look strange, but there's nothing to memorize. They all come from **one conversion order written in the specification**. Follow that order once and you'll also see why most code uses ===.

## Names first

- **Strict equality (===)**: different types give false right away. Same types compare values, or for objects, whether it's the same object. The specification calls it IsStrictlyEqual.
- **Loose equality (==)**: different types get one side converted, then it **compares again**. The specification calls it IsLooselyEqual.
- **Type coercion**: values being converted automatically to the type an operation needs. There's ToNumber (to a number), ToString (to a string) and ToPrimitive (an object to a primitive). ToPrimitive calls the object's valueOf() first, and if that isn't a primitive, toString().
- **Truthy and falsy**: how an if statement reads a value as true or false (ToBoolean). The only falsy values are false, 0, -0, 0n, the empty string, null, undefined and NaN.

Think of == as **a conversation through an interpreter**. If the two sides speak different languages, one is translated and they try again. The trouble is that a chain of translations can drift far from what was first said.

## Step by step

Let's follow `[] == false` in the specification's order. One rule: **until the types match, convert one side using the first rule in the list on the left that fits, then compare again.**

::: sketch
```json
{"caption":"[] == false compared step by step, converting one side in the order the specification gives","kind":"frames","width":760,"height":400,"frames":[{"title":"start","add":[{"id":"lh","type":"text","x":24,"y":30,"size":18,"tone":"mute","label":"rules are tried from the top"},{"id":"r0","type":"text","x":24,"y":64,"size":18,"tone":"mute","label":"① same type? → compare with ==="},{"id":"r1","type":"text","x":24,"y":106,"size":18,"tone":"mute","label":"② null vs undefined? → true"},{"id":"r2","type":"text","x":24,"y":148,"size":18,"tone":"mute","label":"③ number vs string? → string to number"},{"id":"r3","type":"text","x":24,"y":190,"size":18,"tone":"mute","label":"④ a boolean? → make it a number"},{"id":"r4","type":"text","x":24,"y":232,"size":18,"tone":"mute","label":"⑤ object vs primitive? → make it primitive"},{"id":"r5","type":"text","x":24,"y":274,"size":18,"tone":"mute","label":"⑥ anything else → false"},{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"[]"},{"id":"eqs","type":"text","x":556,"y":102,"size":24,"label":"=="},{"id":"by","type":"box","x":596,"y":74,"w":104,"h":56,"size":24,"label":"false"},{"id":"tx","type":"text","x":448,"y":150,"size":18,"tone":"mute","label":"object"},{"id":"ty","type":"text","x":604,"y":150,"size":18,"tone":"mute","label":"boolean"},{"id":"ch0","type":"text","x":440,"y":254,"size":18,"tone":"blue","label":"[] == false"}],"note":"The left side is an array (an object), the right side a boolean. When the types differ, loose equality goes down the rule list ==from the top== and converts one side by the first rule that fits.","guess":{"ask":"Which rule fires first?","choices":["①","④","⑤"],"answer":["④"]}},{"title":"④ boolean to number","add":[{"id":"r3","type":"text","x":24,"y":190,"size":18,"tone":"red","label":"④ a boolean? → make it a number"},{"id":"by","type":"box","x":596,"y":74,"w":104,"h":56,"size":24,"label":"0","tone":"red"},{"id":"ty","type":"text","x":604,"y":150,"size":18,"tone":"mute","label":"number"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"false → number 0"},{"id":"ch0","type":"text","x":440,"y":254,"size":18,"tone":"mute","label":"[] == false"},{"id":"ch1","type":"text","x":440,"y":282,"size":18,"tone":"blue","label":"→ [] == 0"}],"note":"①–③ don't fit, so **④ a boolean?** fires. false as a number is **0**. Now [] == 0 is compared again from the top.","guess":{"ask":"For [] == 0, which rule fires next?","choices":["③","④","⑤","⑥"],"answer":["⑤"]}},{"title":"⑤ valueOf()","add":[{"id":"r3","type":"text","x":24,"y":190,"size":18,"tone":"mute","label":"④ a boolean? → make it a number"},{"id":"r4","type":"text","x":24,"y":232,"size":18,"tone":"red","label":"⑤ object vs primitive? → make it primitive"},{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"[]","tone":"red"},{"id":"by","type":"box","x":596,"y":74,"w":104,"h":56,"size":24,"label":"0"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"valueOf() → []"},{"id":"why","type":"text","x":440,"y":218,"size":18,"tone":"mute","label":"an object, so it's dropped"}],"note":"An object and a number, so **⑤** fires. To turn the object into a primitive, valueOf() is called first. An array's valueOf() returns ==the array itself==, which isn't a primitive, so it's dropped."},{"title":"⑤ toString()","add":[{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"\"\"","tone":"red"},{"id":"tx","type":"text","x":448,"y":150,"size":18,"tone":"mute","label":"string"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"toString() → \"\""},{"id":"why","type":"text","x":440,"y":218,"size":18,"tone":"mute","label":"a primitive, so it's used"},{"id":"ch1","type":"text","x":440,"y":282,"size":18,"tone":"mute","label":"→ [] == 0"},{"id":"ch2","type":"text","x":440,"y":310,"size":18,"tone":"blue","label":"→ \"\" == 0"}],"note":"So toString() is called. An empty array becomes the empty string **\"\"**. Now it's \"\" == 0.","guess":{"ask":"In \"\" == 0, what does \"\" become?","choices":["0","NaN","false"],"answer":["0"]}},{"title":"③ string to number","remove":["why"],"add":[{"id":"r2","type":"text","x":24,"y":148,"size":18,"tone":"red","label":"③ number vs string? → string to number"},{"id":"r4","type":"text","x":24,"y":232,"size":18,"tone":"mute","label":"⑤ object vs primitive? → make it primitive"},{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"0","tone":"red"},{"id":"tx","type":"text","x":448,"y":150,"size":18,"tone":"mute","label":"number"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"\"\" → number 0"},{"id":"ch2","type":"text","x":440,"y":310,"size":18,"tone":"mute","label":"→ \"\" == 0"},{"id":"ch3","type":"text","x":440,"y":338,"size":18,"tone":"blue","label":"→ 0 == 0"}],"note":"A string and a number, so **③** fires. The empty string as a number is **0**.","guess":{"ask":"What is the final result of 0 == 0?","choices":["true","false"],"answer":["true"]}},{"title":"① same type","add":[{"id":"r0","type":"text","x":24,"y":64,"size":18,"tone":"red","label":"① same type? → compare with ==="},{"id":"r2","type":"text","x":24,"y":148,"size":18,"tone":"mute","label":"③ number vs string? → string to number"},{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"0","tone":"blue"},{"id":"by","type":"box","x":596,"y":74,"w":104,"h":56,"size":24,"label":"0","tone":"blue"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"0 === 0 → true"},{"id":"fin","type":"text","x":440,"y":372,"size":22,"tone":"blue","label":"result: true"}],"note":"At last both are numbers. By **①** they're compared strictly, and 0 equals 0, so the result is ==true==. It took four rules."}]}
```
:::

The list on the left is the steps of IsLooselyEqual in order, shortened (the bigint rules are left out). The red line is the rule that fired this time, and the red box is the side that changed. The blue lines below are the expression as it changed so far.

Let's run several expressions through the same rules. The `padEnd(18)` method pads a string with spaces so the columns line up.

```js
const rows = [
  ['1 == "1"', 1 == "1"], ['0 == ""', 0 == ""], ['"0" == ""', "0" == ""],
  ['[] == false', [] == false], ['null == undefined', null == undefined],
  ['null == 0', null == 0], ['null >= 0', null >= 0],
  ['NaN == NaN', NaN == NaN], ['[1,2] == "1,2"', [1, 2] == "1,2"],
];
for (const [k, v] of rows) console.log(k.padEnd(18), v);
console.log('"3" + 1 =', "3" + 1, '| "3" - 1 =', "3" - 1);
```

Output

```text
1 == "1"           true
0 == ""            true
"0" == ""          false
[] == false        true
null == undefined  true
null == 0          false
null >= 0          true
NaN == NaN         false
[1,2] == "1,2"     true
"3" + 1 = 31 | "3" - 1 = 2
```

## Why it works

1. JavaScript started as a language for short scripts handling form strings. So it wanted the string "5" and the number 5 to simply count as equal.
2. That's why == compares **toward numbers**: booleans become numbers and objects become primitives first.
3. But chained conversions break the property "if A equals B and B equals C, then A equals C" (transitivity). 0 equals the empty string, and 0 equals the string "0", yet the empty string and "0" are different: both are strings, so their letters are compared with no conversion.
4. Only plus (+) goes toward strings, because + also joins strings. If either side is a string, both become strings. Minus, times and divide only do arithmetic, so they convert to numbers.

## Where it breaks

- **null is special in ==.** null equals only undefined, not 0. Yet null >= 0 is true: size comparisons don't use these rules and turn null into the number 0. That's why `x == null` is a common check for "null or undefined". It's about the only use of == worth recommending.
- **NaN isn't even equal to itself.** Check for it with the `Number.isNaN(x)` function. The array method indexOf uses === and can't find NaN; includes uses the SameValueZero rule, where NaN equals NaN, and finds it. The `Object.is` function (the SameValue rule) goes one step further and also tells 0 from -0.
- **Comparing with an object can run your own code.** == calls the object's valueOf(), so a single comparison runs a function you wrote.
- **Truthy is not the same as == true.** An empty array passes an if, but `[] == true` is false (true becomes 1; the empty array becomes the empty string, then 0).

```js
console.log([NaN].includes(NaN), [NaN].indexOf(NaN));
console.log(Object.is(NaN, NaN), Object.is(0, -0), 0 === -0);
const obj = { valueOf() { console.log("  valueOf called"); return 42; } };
console.log("obj == 42:", obj == 42);
console.log("[] == true:", [] == true, "| Boolean([]):", Boolean([]));
```

Output

```text
true -1
true false true
  valueOf called
obj == 42: true
[] == true: false | Boolean([]): true
```

::: fold
**If you know Python**

```python
print(1 == "1", True == 1, [] == False, bool([]))
try:
    print("3" + 1)
except TypeError as e:
    print("TypeError:", e)
nan = float("nan")
print(nan == nan, nan in [nan], float("nan") in [nan])
```

Output

```text
False True False False
TypeError: can only concatenate str (not "int") to str
False True False
```

- Python doesn't convert when strings and numbers mix: == gives False and + raises TypeError. But bool is a subclass of int, so True equals 1.
- Python's in operator first checks for **the same object**, then ==. So it finds the same nan object but not a newly made nan. JavaScript's includes finds any NaN.
- An empty list and an empty string are both falsy in Python. In JavaScript only the empty string is.
:::

## Check yourself

::: check
Comparing the empty string with "0" using == gives false, yet 0 with the empty string and 0 with "0" are both true. Why?

The empty string and "0" are both strings (rule ①), so their letters are compared without conversion. The other two are a number and a string (rule ③), so the string becomes a number, and both the empty string and "0" become 0.
:::

::: check
Rebuild it without looking: write out how `[1,2] == "1,2"` becomes true, step by step with rule numbers, like the picture.

An object and a string, so ⑤ turns the array into a primitive: valueOf() is the array itself and is dropped; toString() gives "1,2". Now both are strings, so by ① "1,2" === "1,2", and the result is true.
:::

::: check
Write one expression that checks whether a value is null or undefined, and say why it doesn't catch 0 or the empty string.

`x == null`. Rule ② says null equals only undefined, and null never goes through the rules that convert to numbers or strings. So 0 and the empty string fall through to ⑥ and give false.
:::
