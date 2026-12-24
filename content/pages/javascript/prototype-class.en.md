---
{
  "title": "Prototypes and class",
  "summary": "A missing property is looked up by climbing the [[Prototype]] links, and class is the syntax that builds those links."
}
---
## Why bother?

If you make ten thousand dog objects, do you need ten thousand copies of the bark method? That would waste memory. JavaScript keeps a method **once, on one object**, and every dog just points at that object. A property a dog doesn't have is looked up by climbing to whatever it points at.

The class syntax builds these links for you. Once you know the links, you can explain where toString comes from, what instanceof checks, and why overriding a method on one object leaves the others alone.

## Names first

- **[[Prototype]]**: a hidden slot every object has. It points at one other object, or at null. Read it with the `Object.getPrototypeOf(obj)` function.
- **Prototype chain**: the line of objects you reach by following [[Prototype]]. It ends at null.
- **The prototype property**: an ordinary property that functions (classes) have. An object made with `new F()` gets a [[Prototype]] pointing at F.prototype. The names are alike, but it's not the same thing as [[Prototype]].
- **Own property**: a property sitting directly on the object itself. Check with the `Object.hasOwn(obj, key)` function.
- **Shadowing**: an own property hiding a property of the same name further up the chain.

Think of **a company where you ask your boss when you don't know**. If the employee (d) doesn't know, they ask the team lead (Dog.prototype); if the lead doesn't know, the manager (Animal.prototype). If even the CEO at the top (Object.prototype) doesn't know, the answer is "nothing" (undefined).

## Step by step

The declaration `class Dog extends Animal` means "Dog inherits from Animal". constructor is the function that runs when an object is made with new, and this is the object being made.

```js
class Animal {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} makes a sound`; }
}
class Dog extends Animal {
  bark() { return `${this.name}: woof`; }
}
const d = new Dog("Rex");
const P = Object.getPrototypeOf;
console.log(P(d) === Dog.prototype, P(Dog.prototype) === Animal.prototype,
            P(Animal.prototype) === Object.prototype, P(Object.prototype));
console.log(Object.keys(d), Object.hasOwn(d, "speak"));
console.log(d.bark(), "/", d.speak(), "/", typeof d.toString, "/", d.fly);
d.speak = () => "overridden";
console.log(d.speak(), "/", new Dog("Max").speak());
```

Output

```text
true true true null
[ 'name' ] false
Rex: woof / Rex makes a sound / function / undefined
overridden / Max makes a sound
```

::: sketch
```json
{"caption":"Looking up d.speak and d.fly along the prototype chain, and a write making an own property on d","kind":"frames","width":760,"height":460,"frames":[{"title":"the chain","add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"the chain class and new built"},{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58},{"id":"bn0","type":"text","x":38,"y":74,"size":20,"label":"d"},{"id":"bk0","type":"text","x":38,"y":98,"size":18,"tone":"mute","label":"name: \"Rex\""},{"id":"p0","type":"arrow","x":84,"y":116,"x2":84,"y2":136,"tone":"gray"},{"id":"pl0","type":"text","x":100,"y":127,"size":18,"tone":"mute","label":"[[Prototype]]"},{"id":"b1","type":"box","x":24,"y":140,"w":360,"h":58},{"id":"bn1","type":"text","x":38,"y":158,"size":20,"label":"Dog.prototype"},{"id":"bk1","type":"text","x":38,"y":182,"size":18,"tone":"mute","label":"constructor, bark"},{"id":"p1","type":"arrow","x":84,"y":200,"x2":84,"y2":220,"tone":"gray"},{"id":"pl1","type":"text","x":100,"y":211,"size":18,"tone":"mute","label":"[[Prototype]]"},{"id":"b2","type":"box","x":24,"y":224,"w":360,"h":58},{"id":"bn2","type":"text","x":38,"y":242,"size":20,"label":"Animal.prototype"},{"id":"bk2","type":"text","x":38,"y":266,"size":18,"tone":"mute","label":"constructor, speak"},{"id":"p2","type":"arrow","x":84,"y":284,"x2":84,"y2":304,"tone":"gray"},{"id":"pl2","type":"text","x":100,"y":295,"size":18,"tone":"mute","label":"[[Prototype]]"},{"id":"b3","type":"box","x":24,"y":308,"w":360,"h":58},{"id":"bn3","type":"text","x":38,"y":326,"size":20,"label":"Object.prototype"},{"id":"bk3","type":"text","x":38,"y":350,"size":18,"tone":"mute","label":"toString, hasOwnProperty, …"},{"id":"p3","type":"arrow","x":84,"y":368,"x2":84,"y2":400,"tone":"gray"},{"id":"pl3","type":"text","x":100,"y":379,"size":18,"tone":"mute","label":"[[Prototype]]"},{"id":"nul","type":"text","x":68,"y":416,"size":20,"tone":"mute","label":"null"}],"note":"d, made with `new Dog(\"Rex\")`, has only name as its own property. Each class keeps its methods once, on its prototype object, and the objects are linked ==in one line== by their [[Prototype]] slots.","guess":{"ask":"Looking up d.speak, which object is checked first?","choices":["d","Dog.prototype","Object.prototype"],"answer":["d"]}},{"title":"look at d","add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"d.speak"},{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58,"tone":"red","fill":"hachure"},{"id":"lg0","type":"text","x":420,"y":80,"size":19,"tone":"red","label":"1. d: not here"}],"note":"Looking up d.speak. First look at **d itself**. Its only own property is name, so no speak. Follow [[Prototype]] one step up."},{"title":"Dog.prototype","add":[{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58,"tone":"gray"},{"id":"p0","type":"arrow","x":84,"y":116,"x2":84,"y2":136,"tone":"red"},{"id":"b1","type":"box","x":24,"y":140,"w":360,"h":58,"tone":"red","fill":"hachure"},{"id":"lg0","type":"text","x":420,"y":80,"size":19,"label":"1. d: not here"},{"id":"lg1","type":"text","x":420,"y":114,"size":19,"tone":"red","label":"2. Dog.prototype: not here"}],"note":"**Dog.prototype** has only constructor and bark. Not here either, so up again.","guess":{"ask":"Will speak be found on the next one, Animal.prototype?","choices":["yes","no"],"answer":["yes"]}},{"title":"Animal.prototype","add":[{"id":"b1","type":"box","x":24,"y":140,"w":360,"h":58,"tone":"gray"},{"id":"p1","type":"arrow","x":84,"y":200,"x2":84,"y2":220,"tone":"red"},{"id":"b2","type":"box","x":24,"y":224,"w":360,"h":58,"tone":"blue","fill":"hachure"},{"id":"lg1","type":"text","x":420,"y":114,"size":19,"label":"2. Dog.prototype: not here"},{"id":"lg2","type":"text","x":420,"y":148,"size":19,"tone":"red","label":"3. Animal.prototype: found!"},{"id":"res","type":"text","x":420,"y":410,"size":20,"tone":"blue","label":"d.speak() → \"Rex makes a sound\""}],"note":"Found on **Animal.prototype**! The function lives here, but we called `d.speak()`, so this is ==d==, and it reads d's name.","guess":{"ask":"What happens with d.fly?","choices":["TypeError","undefined","null"],"answer":["undefined"]}},{"title":"d.fly","add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"d.fly"},{"id":"b2","type":"box","x":24,"y":224,"w":360,"h":58,"tone":"gray"},{"id":"p2","type":"arrow","x":84,"y":284,"x2":84,"y2":304,"tone":"red"},{"id":"b3","type":"box","x":24,"y":308,"w":360,"h":58,"tone":"gray"},{"id":"p3","type":"arrow","x":84,"y":368,"x2":84,"y2":400,"tone":"red"},{"id":"nul","type":"text","x":68,"y":416,"size":20,"tone":"red","label":"null"},{"id":"lg2","type":"text","x":420,"y":148,"size":19,"label":"3. Animal.prototype: not here"},{"id":"lg3","type":"text","x":420,"y":182,"size":19,"label":"4. Object.prototype: not here"},{"id":"lg4","type":"text","x":420,"y":216,"size":19,"tone":"red","label":"5. null: the end"},{"id":"res","type":"text","x":420,"y":410,"size":20,"tone":"blue","label":"d.fly → undefined"}],"note":"d.fly isn't on any of the four objects. The last [[Prototype]] is **null**, and with nowhere left to go the answer is ==undefined==, not an error.","guess":{"ask":"After d.speak = …, where does speak live?","choices":["d","Dog.prototype","Animal.prototype"],"answer":["d"]}},{"title":"d.speak = …","remove":["lg2","lg3","lg4","res"],"add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"d.speak = () => …  (a write)"},{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58,"tone":"red","fill":"hachure"},{"id":"bk0","type":"text","x":38,"y":98,"size":18,"tone":"mute","label":"name: \"Rex\", speak: function"},{"id":"p0","type":"arrow","x":84,"y":116,"x2":84,"y2":136,"tone":"gray"},{"id":"b1","type":"box","x":24,"y":140,"w":360,"h":58},{"id":"p1","type":"arrow","x":84,"y":200,"x2":84,"y2":220,"tone":"gray"},{"id":"b2","type":"box","x":24,"y":224,"w":360,"h":58},{"id":"p2","type":"arrow","x":84,"y":284,"x2":84,"y2":304,"tone":"gray"},{"id":"b3","type":"box","x":24,"y":308,"w":360,"h":58},{"id":"p3","type":"arrow","x":84,"y":368,"x2":84,"y2":400,"tone":"gray"},{"id":"nul","type":"text","x":68,"y":416,"size":20,"tone":"mute","label":"null"},{"id":"lg0","type":"text","x":420,"y":80,"size":19,"label":"a write doesn't climb the chain"},{"id":"lg1","type":"text","x":420,"y":114,"size":19,"tone":"red","label":"d gets its own speak"}],"note":"Assignment doesn't climb the chain. Instead of changing Animal.prototype's speak, it makes a new speak property ==on d itself==."},{"title":"shadowing","remove":["lg1"],"add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"d.speak"},{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58,"tone":"blue","fill":"hachure"},{"id":"lg0","type":"text","x":420,"y":80,"size":19,"tone":"red","label":"1. d: found!"},{"id":"res","type":"text","x":420,"y":410,"size":20,"tone":"blue","label":"d.speak() → \"overridden\""}],"note":"Now d.speak is found right at the first stop, d. It **shadows** the speak above. The other dog, Max, still uses Animal.prototype's speak and says \"Max makes a sound\"."}]}
```
:::

The boxes on the left are the objects in the chain, and the gray text inside each is that object's own properties. The red box is the object being checked now, gray ones have been checked and passed, and the blue box is where the property was found.

## Why it works

1. **Reads climb; writes stay on the object itself.** Reads have to climb the chain so methods can be shared. If writes climbed too, changing one dog's speak would change every animal's speak. So assignment makes a new own property that shadows the one above.
2. **this is the caller, not where the method was found.** speak was found on Animal.prototype, but it was called as `d.speak()`, so this is d. That's how one copy of a method reads every instance's name.
3. **class is mostly syntax.** A class's typeof is "function", and its methods go on the prototype object. But it has differences that prevent mistakes the old constructor functions allowed: calling it without new is an error, its body runs in strict mode, and its methods don't show up in Object.keys.

## Where it breaks

```js
class Animal { speak() { return "a sound"; } }
class Dog extends Animal {}
const d = new Dog();
console.log(typeof Dog, Object.keys(Dog.prototype));
try { Dog(); } catch (e) { console.log(e.constructor.name + ":", e.message); }
console.log(d instanceof Animal);
Object.setPrototypeOf(d, null);
console.log(d instanceof Animal, d.speak);
```

Output

```text
function []
TypeError: Class constructor Dog cannot be invoked without 'new'
true
false undefined
```

- **instanceof checks the chain.** `d instanceof Animal` asks "is Animal.prototype somewhere in d's chain?". Change the chain and the answer changes (last line above).
- **Changing the chain while running**: the `Object.setPrototypeOf` function works, but MDN warns it can make code slower by breaking optimizations the engine built on the object's shape.
- **Private fields (#x)**: they're stored in a hidden slot on each instance and are never looked up through the chain. Code outside the class can't read them.

::: fold
**If you know Python**

```python
class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return f"{self.name} makes a sound"
class Dog(Animal):
    pass
d = Dog("Rex")
print([c.__name__ for c in Dog.__mro__], d.__dict__, d.speak())
class A: pass
class B: pass
class C(A, B): pass
print([k.__name__ for k in C.__mro__])
```

Output

```text
['Dog', 'Animal', 'object'] {'name': 'Rex'} Rex makes a sound
['C', 'A', 'B', 'object']
```

- Same: the instance holds only data (name), and the methods sit once on the class. Anything the instance lacks is looked up on the class.
- Different: Python searches **classes** along a precomputed line called the MRO (Method Resolution Order), and a class can have several parents. JavaScript links **objects to objects** through a single [[Prototype]], so there's only one parent, and any object can be another object's prototype (the `Object.create(proto)` call).
:::

## Check yourself

::: check
Why does assigning a speak to d leave every other Dog's speak unchanged?

Assignment doesn't climb the chain; it makes an own property on d itself. Animal.prototype's speak is untouched, and only on d does the own property shadow it.
:::

::: check
Rebuild it without looking: list, in order, the objects visited before d.toString turns out to be a function.

d (not here) → Dog.prototype (not here) → Animal.prototype (not here) → Object.prototype (found).
:::

::: check
Using the chain, explain what happens if you call toString() on an object made with `Object.create(null)`.

Its [[Prototype]] is null, so the lookup never reaches Object.prototype. toString isn't found, which gives undefined, and calling undefined as a function throws a TypeError.
:::
