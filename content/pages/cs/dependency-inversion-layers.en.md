---
{
  "title": "Dependency Inversion and Layered Structure",
  "summary": "Let the rules own the contract and make the details follow it, so every import arrow points toward the core."
}
---
## Why bother?

One function name changed in the exchange SDK. So why do you have to edit the order service and retest the screen as well?

Robert C. Martin gives an example like this in a 1996 article. A `Copy` module reads characters from the keyboard and sends them to the printer. To make it write to a disk file too, the `Copy` module grows branches: "if printer, this; if disk, that." The more devices there are, the tighter `Copy` is tied to the device modules below it, and the genuinely useful policy, "read and copy across," can no longer be reused in another program.

Martin names three marks of a bad design.

- **Rigidity**: one change forces changes in too many other places, so things are hard to change.
- **Fragility**: a change breaks places you never expected.
- **Immobility**: it's so tangled that you can't lift it out and use it in another program.

The cause is how modules lean on one another. This page looks at how to set that direction, and how to make sure it holds.

## Names first

- **Layered architecture**: group code that does similar work into layers, and fix which way calls may go between them. A common shape is screen (UI) → service (business rules and flow) → repository or adapter (SQL and outside APIs) → database or outside service. Martin's article quotes Grady Booch: well-structured object-oriented architectures have clearly defined layers, each offering its services through a well-defined interface.
- **Dependency**: module A knowing and using module B's names. In code it's one line in A's file, `import B`. When B changes, A may have to change.
- **High-level module**: one that holds policy, meaning "what to do and when." An order rule, say.
- **Low-level module**: one that holds details, meaning "which SDK, which SQL."
- **Dependency Inversion Principle (DIP)**: the principle Martin wrote down in two lines in 1996.
  - A. "High level modules should not depend upon low level modules. Both should depend upon abstractions." High-level modules shouldn't lean on low-level ones; both lean on an abstraction (an interface).
  - B. "Abstractions should not depend upon details. Details should depend upon abstractions." The contract mustn't be shaped by the details; the details fit the contract.
- **Dependency Injection (DI)**: instead of a module creating the implementation it uses, you pass it in from outside. Martin Fowler's 2004 article settled on this name and describes styles such as passing it through the constructor (constructor injection) or through a setter method (setter injection).
- **Composition root**: the starting point of a program, where real implementations are picked and wired together. It's allowed to know everything, so the direction check leaves it out.
- **Import direction check**: a lint rule or a test that finds imports going the wrong way and fails.

Think of a company's report form. If the boss (policy) says "send it to me on this form," the departments (details) fill in that form. When a department changes, the way the boss works stays the same. But if the boss had to memorize a different paper format for every department, the boss would have to change every time a department did.

## Where we start

A small order app built as a plain layered structure.

| Module | What it does | What it imports |
|---|---|---|
| Screen `ui.order_screen` | Places an order when a button is pressed | `service.orders` |
| Order service `service.orders` | Checks the minimum amount (5,000 won), then orders | The `VendorClient` class from the exchange SDK |
| Exchange SDK `vendor_sdk` | Calls the exchange server over the network | Nothing |

Upper layers import lower ones, and calls at run time also flow top to bottom. The screen doesn't import the SDK, but through the order service it's tied to the SDK all the same.

## Step by step

The rule: **Point import arrows toward the policy (the core). The policy owns the contract, the details follow it, and what gets plugged in is decided only at the composition root.**

::: sketch
```json
{"caption": "Turn import arrows toward the core's contract, inject implementations at the composition root, let a checker guard it", "kind": "frames", "width": 940, "height": 600, "frames": [{"title": "plain layers", "add": [{"id": "ui", "type": "box", "x": 20, "y": 40, "w": 280, "h": 54, "label": "screen", "size": 20}, {"id": "t_ui", "type": "text", "x": 22, "y": 106, "label": "ui", "size": 18, "tone": "gray"}, {"id": "svc", "type": "box", "x": 20, "y": 150, "w": 280, "h": 54, "label": "order service", "size": 20}, {"id": "t_svc", "type": "text", "x": 22, "y": 216, "label": "service", "size": 18, "tone": "gray"}, {"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "exchange SDK", "size": 20}, {"id": "t_sdk", "type": "text", "x": 22, "y": 326, "label": "outside code (SDK)", "size": 18, "tone": "gray"}, {"id": "srv", "type": "box", "x": 20, "y": 370, "w": 280, "h": 54, "label": "exchange server", "size": 20}, {"id": "t_srv", "type": "text", "x": 22, "y": 436, "label": "outside", "size": 18, "tone": "gray"}, {"id": "a_ui_svc", "type": "arrow", "x": 254, "y": 94, "x2": 254, "y2": 150, "tone": "blue"}, {"id": "a_svc_sdk", "type": "arrow", "x": 254, "y": 204, "x2": 254, "y2": 260, "tone": "blue"}, {"id": "a_sdk_srv", "type": "arrow", "x": 254, "y": 314, "x2": 254, "y2": 370, "tone": "gray"}, {"id": "panel", "type": "box", "x": 20, "y": 470, "w": 900, "h": 116}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "Blue arrow A → B: A imports B (A knows about B)", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "Gray arrow: only a call while the program runs", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "Right now imports and calls both flow top to bottom", "size": 19}], "note": "A plain layered structure. The screen ==imports== the order service, and the order service imports the exchange SDK. Calls at run time flow the same way, top to bottom.", "guess": {"ask": "The SDK renames its order function. What has to change?", "choices": ["only the SDK side", "the order service too"], "answer": ["the order service too"]}}, {"title": "a change ripples up", "add": [{"id": "svc", "type": "box", "x": 20, "y": 150, "w": 280, "h": 54, "label": "order service", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "exchange SDK 2.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "a_ui_svc", "type": "arrow", "x": 254, "y": 94, "x2": 254, "y2": 150, "tone": "red"}, {"id": "a_svc_sdk", "type": "arrow", "x": 254, "y": 204, "x2": 254, "y2": 260, "tone": "red"}, {"id": "n_fix", "type": "text", "x": 314, "y": 177, "label": "← must change", "size": 19, "tone": "red"}, {"id": "n_retest", "type": "text", "x": 314, "y": 67, "label": "← test again", "size": 19, "tone": "gray"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "SDK 2.0 renamed place_order to create_order", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "The service uses that name, so it changes; screen retested", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "Dependency carries over: screen → service → SDK", "size": 19}], "note": "SDK 2.0 renamed its order function. The **order service** uses that name, so it has to change, and the screen that leans on the service gets retested. The dependency ==rippled upward==.", "guess": {"ask": "To free the service from the SDK, who should own the contract?", "choices": ["the service side (core)", "the SDK side"], "answer": ["the service side (core)"]}}, {"title": "contract into the core", "remove": ["a_svc_sdk", "n_fix", "n_retest"], "add": [{"id": "svc", "type": "box", "x": 20, "y": 150, "w": 280, "h": 54, "label": "order service", "size": 20}, {"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "exchange SDK", "size": 20}, {"id": "portb", "type": "box", "x": 360, "y": 150, "w": 240, "h": 54, "label": "Broker contract", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "t_portb", "type": "text", "x": 362, "y": 216, "label": "core", "size": 18, "tone": "gray"}, {"id": "vb", "type": "box", "x": 360, "y": 260, "w": 240, "h": 54, "label": "VendorBroker", "size": 20}, {"id": "t_vb", "type": "text", "x": 362, "y": 326, "label": "adapters", "size": 18, "tone": "gray"}, {"id": "a_ui_svc", "type": "arrow", "x": 254, "y": 94, "x2": 254, "y2": 150, "tone": "blue"}, {"id": "a_svc_port", "type": "arrow", "x": 300, "y": 177, "x2": 360, "y2": 177, "tone": "blue"}, {"id": "a_vb_port", "type": "arrow", "x": 480, "y": 260, "x2": 480, "y2": 204, "tone": "red"}, {"id": "a_vb_sdk", "type": "arrow", "x": 360, "y": 287, "x2": 300, "y2": 287, "tone": "blue"}, {"id": "a_call", "type": "arrow", "x": 300, "y": 204, "x2": 360, "y2": 274, "tone": "gray"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "order service → Broker contract ← VendorBroker", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "Both imports point at the contract; red = the flipped arrow", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "At run time the service still calls VendorBroker (gray)", "size": 19}], "note": "Put the contract the order service uses (**Broker**) in the core layer, and move the exchange's vocabulary into the VendorBroker adapter. Now the adapter imports the contract: ==the arrow has flipped==. The call at run time is still service → adapter.", "guess": {"ask": "Who creates the VendorBroker object and hands it to the service?", "choices": ["the order service", "main (the root)", "the screen"], "answer": ["main (the root)"]}}, {"title": "inject at the root", "add": [{"id": "main", "type": "box", "x": 660, "y": 40, "w": 260, "h": 54, "label": "main", "tone": "red", "fill": "hachure", "size": 20}, {"id": "t_main", "type": "text", "x": 662, "y": 26, "label": "composition root", "size": 18, "tone": "gray"}, {"id": "a_vb_port", "type": "arrow", "x": 480, "y": 260, "x2": 480, "y2": 204, "tone": "blue"}, {"id": "a_main_vb", "type": "arrow", "x": 800, "y": 94, "x2": 580, "y2": 260, "tone": "red"}, {"id": "a_main_svc", "type": "arrow", "x": 660, "y": 67, "x2": 300, "y2": 150, "tone": "red"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "main:  broker = VendorBroker()", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "       service = OrderService(broker)   ← injection", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "Only the composition root (main) knows implementation names", "size": 19}], "note": "Who creates the VendorBroker object? **main**, where the program starts, creates it and passes it into the order service's constructor. That's ==dependency injection==, and main is the composition root.", "guess": {"ask": "To leave the real exchange out of tests, what do you change?", "choices": ["main", "the order service", "the screen"], "answer": ["main"]}}, {"title": "test assembly", "remove": ["a_call", "a_main_vb"], "add": [{"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "exchange SDK", "tone": "gray", "size": 20}, {"id": "srv", "type": "box", "x": 20, "y": 370, "w": 280, "h": 54, "label": "exchange server", "tone": "gray", "size": 20}, {"id": "vb", "type": "box", "x": 360, "y": 260, "w": 240, "h": 54, "label": "VendorBroker", "tone": "gray", "size": 20}, {"id": "fb", "type": "box", "x": 660, "y": 260, "w": 260, "h": 54, "label": "FakeBroker", "tone": "red", "fill": "hachure", "size": 20}, {"id": "t_fb", "type": "text", "x": 662, "y": 326, "label": "adapters (for tests)", "size": 18, "tone": "gray"}, {"id": "a_vb_port", "type": "arrow", "x": 480, "y": 260, "x2": 480, "y2": 204, "tone": "gray"}, {"id": "a_vb_sdk", "type": "arrow", "x": 360, "y": 287, "x2": 300, "y2": 287, "tone": "gray"}, {"id": "a_main_fb", "type": "arrow", "x": 790, "y": 94, "x2": 790, "y2": 260, "tone": "red"}, {"id": "a_fb_port", "type": "arrow", "x": 660, "y": 270, "x2": 600, "y2": 194, "tone": "blue"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "test main:  service = OrderService(FakeBroker())", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "Screen, service and contract code: 0 lines changed", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "Result: fake order #1 (0 network calls)", "size": 19}], "note": "For tests, a different main passes in a **FakeBroker** object. The exchange side goes gray, and the screen, service and contract code change by ==0 lines==. The order result is \"fake order #1\".", "guess": {"ask": "core.rules imports adapters.vendor_broker. What happens?", "choices": ["it passes", "violation"], "answer": ["violation"]}}, {"title": "catch a shortcut", "remove": ["fb", "t_fb", "a_main_fb", "a_fb_port"], "add": [{"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "exchange SDK", "size": 20}, {"id": "srv", "type": "box", "x": 20, "y": 370, "w": 280, "h": 54, "label": "exchange server", "size": 20}, {"id": "vb", "type": "box", "x": 360, "y": 260, "w": 240, "h": 54, "label": "VendorBroker", "size": 20}, {"id": "main", "type": "box", "x": 660, "y": 40, "w": 260, "h": 54, "label": "main", "size": 20}, {"id": "a_vb_port", "type": "arrow", "x": 480, "y": 260, "x2": 480, "y2": 204, "tone": "blue"}, {"id": "a_vb_sdk", "type": "arrow", "x": 360, "y": 287, "x2": 300, "y2": 287, "tone": "blue"}, {"id": "a_call", "type": "arrow", "x": 300, "y": 204, "x2": 360, "y2": 274, "tone": "gray"}, {"id": "a_main_vb", "type": "arrow", "x": 800, "y": 94, "x2": 580, "y2": 260, "tone": "blue"}, {"id": "a_main_svc", "type": "arrow", "x": 660, "y": 67, "x2": 300, "y2": 150, "tone": "blue"}, {"id": "a_bad", "type": "arrow", "x": 530, "y": 204, "x2": 530, "y2": 260, "tone": "red"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "Rules: ui→service · service→core · adapters→core · core→core", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "New import: core.rules → adapters.vendor_broker", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "Checker: 1 violation → fail (a lint rule and a test stop it)", "size": 19, "tone": "red"}], "note": "On a busy day someone imported the adapter straight from the core rules. The rules say core may import only core, so the checker flags **core.rules → adapters.vendor_broker** as a ==violation== and fails."}, {"title": "summary", "remove": ["a_bad"], "add": [{"id": "p0", "type": "text", "x": 36, "y": 494, "label": "Imports all point at the contract: details follow policy", "size": 19, "tone": "blue"}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "Calls at run time still flow outward", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "Only main picks implementations; a checker guards direction", "size": 19}], "note": "Summary: every import arrow points ==toward the core==, while calls at run time flow outward. Implementations are chosen only in main, and a checker guards the direction."}]}
```
:::

Blue arrows are imports (A → B means A knows about B), and gray arrows are calls while the program runs. Red marks what changed at that step, and the small gray text under each box is the layer that module belongs to.

Here's code that keeps the contract in the core and passes the implementation in from the composition root. The order service never writes the name `VendorBroker`.

```python
from typing import Protocol

class Broker(Protocol):                       # core/ports.py: the core owns the contract
    def buy(self, symbol: str, krw: int) -> str: ...

class OrderService:                           # service/orders.py: knows no lower-layer names
    def __init__(self, broker: Broker):       # constructor injection: the implementation comes from outside
        self.broker = broker
    def buy(self, symbol, krw):
        if krw < 5_000:                       # this example's minimum order
            return "rejected: under 5,000 won"
        return self.broker.buy(symbol, krw)

class VendorBroker:                           # adapters/vendor_broker.py
    def buy(self, symbol, krw):
        return f"exchange order {symbol} {krw:,} won"

class FakeBroker:                             # adapters/fake_broker.py
    def __init__(self):
        self.orders = []
    def buy(self, symbol, krw):
        self.orders.append((symbol, krw))
        return f"fake order #{len(self.orders)}"

def main(test=False):                         # composition root: the only place that picks
    broker = FakeBroker() if test else VendorBroker()
    return OrderService(broker)

print(main().buy("BTC", 10_000))
print(main(test=True).buy("BTC", 10_000))
print(main(test=True).buy("BTC", 3_000))
```

Output

```text
exchange order BTC 10,000 won
fake order #1
rejected: under 5,000 won
```

### Let a checker guard the direction

Write the direction only in a document, and on some busy day someone adds a shortcut import. So a checker counts the imports. Below is a tiny checker that finds violations from nothing but a "layer → layers it may import" table and each module's list of imports.

```python
ALLOWED = {                       # this layer -> may import only these layers
    "ui":       {"ui", "service"},
    "service":  {"service", "core"},
    "adapters": {"adapters", "core"},
    "core":     {"core"},
}
ROOTS = {"main"}                  # the composition root is not checked

MODULES = {                       # module -> the modules it imports
    "core.ports": [],
    "core.rules": ["core.ports"],
    "service.orders": ["core.rules", "core.ports"],
    "adapters.vendor_broker": ["core.ports"],
    "adapters.fake_broker": ["core.ports"],
    "ui.order_screen": ["service.orders"],
    "main": ["ui.order_screen", "service.orders", "adapters.vendor_broker"],
}

def layer(module):
    return module.split(".")[0]

def violations(modules):
    found = []
    for mod, imports in modules.items():
        if mod in ROOTS:
            continue
        for imp in imports:
            if layer(imp) not in ALLOWED[layer(mod)]:
                found.append(f"{mod} → {imp}")
    return found

print("1 start:", violations(MODULES) or "no violations")

MODULES["core.rules"].append("adapters.vendor_broker")       # the rules call exchange code directly
print("2 shortcut:", violations(MODULES))
MODULES["core.rules"].remove("adapters.vendor_broker")

DEBT = {"ui.order_screen → adapters.vendor_broker"}          # violations that were already there (debt)
MODULES["ui.order_screen"].append("adapters.vendor_broker")
found = set(violations(MODULES))
print("3 new:", sorted(found - DEBT) or "none", "/ tolerated, on the list:", sorted(found & DEBT))

MODULES["ui.order_screen"].remove("adapters.vendor_broker")  # the debt is paid off
found = set(violations(MODULES))
print("4 remove from the list:", sorted(DEBT - found))
```

Output

```text
1 start: no violations
2 shortcut: ['core.rules → adapters.vendor_broker']
3 new: none / tolerated, on the list: ['ui.order_screen → adapters.vendor_broker']
4 remove from the list: ['ui.order_screen → adapters.vendor_broker']
```

A new violation, as in step 2, fails the check. Step 3 is an old violation, put on a list and tolerated. If it stays on the list after it's been fixed, as in step 4, that counts as a failure too, so the list can only shrink.

You can do exactly this in a real repository. For example, write the layer direction down as `platform` ← `shared` ← `orders` · `payments` ← `overview`, and never let `orders` and `payments` import each other. When the lint rule and the test read the same rule file, the two cannot drift apart. Violations that already existed go into a list file, and the rule is never to add a new pair but to fix the import or invert the dependency. If a fixed pair must leave the list before the test passes, the list only shrinks.

## Why it works

1. **Dependencies carry over.** In Martin's words, "Dependency is transitive." If a Policy layer uses a Mechanism layer and the Mechanism layer uses a Utility layer, the Policy layer is shaken even by changes in the Utility layer.
2. **Policy is the app's identity.** Martin says the important policy decisions and business models live in the high-level modules. So the details should change to follow the policy; the policy changing to follow the details is backwards.
3. **Put the contract on the policy side and the arrow flips.** The detail (`VendorBroker`) imports the core's contract (`Broker`), so the arrow now runs detail → policy. Martin explains that he called it "inversion" because in traditional structured design, high-level modules depend on low-level ones, and this is the reverse.
4. **The flow of execution stays the same.** At run time the order service still calls the adapter. Martin's 2012 article calls this "source code dependencies that oppose the flow of control."
5. **Someone still has to pick the real implementation.** Put that job in one place, the composition root (dependency injection), and for tests you only swap in a fake there.

::: why
"Keep the contract on the policy side, and pass implementations in from outside." Together, those two make imports point inward while execution flows outward.
:::

## Where it breaks

- **More hops to follow**: reading the code, to learn "what is this `broker` object, really?" you have to go all the way to the composition root. The more contracts, the more of these hops.
- **Too much for small scripts**: four layers and three contracts in a hundred-line script cost more to read than they give back. This wiki suggests splitting things up once you need to swap an implementation or test with a fake.
- **A contract on the detail side is not inversion**: put the `Broker` contract in the `adapters` layer and the order service has to import the `adapters` layer. You used an interface, but the arrow still points down. The contract has to be owned by the side that uses it, the core.
- **Creating implementations outside the composition root ties things back up**: if the order service creates a `VendorBroker()` object itself, that one line makes the service import the adapter layer again.
- **A checker sees only written imports**: this page's checker counts only the imports listed in the `MODULES` dictionary. Code that loads a module by a string name at run time may slip past a check like this.
- **A growing list wears the rule down**: allow "just add it to the list for now" and the violation list only grows. Block new pairs and require fixed ones to be removed, and the list shrinks.

## Compared with

:::: compare
::: col
**Plain layers**

Screen → service → SDK. Imports and calls go the same way (top to bottom). Simple and easy to follow. But when a lower layer changes, the upper ones follow, and upper layers are hard to test without the lower ones.
:::
::: col
**Layers with dependencies inverted**

Service → contract ← adapter → SDK. Calls still go top to bottom, but imports go from the details toward the policy. Swap a lower layer, or replace it with a fake, and the upper layers stay the same. The price is one more contract and a composition root.
:::
::::

Martin's 2012 article boils this down to the Dependency Rule: "source code dependencies can only point inwards," meaning code dependencies may point only inward, toward policy. The same article lists Cockburn's Ports and Adapters among the architectures that share this goal.

Fowler gives the Service Locator as the alternative to dependency injection: when a module needs something, it goes to a registry itself and asks, "give me a Broker." Fowler calls the choice between the two the fundamental one. Receive it through the constructor, as in the code above, and what a module depends on shows up right in its constructor.

::: fold
**If you know JavaScript**

ESLint's built-in rule `no-restricted-imports` can also block a direction. The official docs describe it as "Disallow specified modules when loaded by import." Give each config block a `files` scope and you can set it per layer, like "files in the core folder may not import adapters." If your rules are more complex than that, you can write your own lint rule that reads a table of layer directions.

```js
// eslint.config.js
export default [
  {
    files: ["src/core/**/*.js"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{ group: ["**/adapters/**"], message: "core must not import adapters" }],
      }],
    },
  },
];
```

What `eslint .` reports when `src/core/rules.js` imports `../adapters/vendorBroker.js` (ESLint 9.39, path shortened)

```text
src/core/rules.js
  1:1  error  '../adapters/vendorBroker.js' import is restricted from being used by a pattern. core must not import adapters  no-restricted-imports
```

With the same config, a file in the `adapters` folder importing from `core` is not blocked, because that arrow goes from the outside in.
:::

## Check yourself

::: check
In the checker, what happens if the screen (`ui.order_screen`) imports `adapters.vendor_broker` directly? Why block it?

You get the violation `ui.order_screen → adapters.vendor_broker`, because the `ui` layer may import only the `ui` and `service` layers. If the screen knows the exchange adapter, swapping the adapter means editing the screen too.
:::

::: check
What changes if you move the `Broker` contract into the `adapters` layer? Explain it with the checker's rule table.

The order service would have to import a contract from the `adapters` layer, giving a `service.orders → adapters.…` violation. Change the table to allow that import and the policy leans on the detail layer again. Only when the core, the side that uses it, owns the contract do the arrows point inward.
:::

::: check
If the order service created its own `VendorBroker()` object, what would get harder in tests? How does the code above solve it? Explain it in your own words.

Every service you create would drag the real adapter along, with no way to swap in a fake. The code above takes a `broker` value through the constructor (constructor injection) and decides what to pass only in the `main` function (the composition root). That's why `main(test=True)` can test it with a fake.
:::

::: check
Rebuild it without looking: write the allowed table for four layers (ui, service, adapters, core), an import dictionary for five modules, and a function that finds violations. Then add one import from the `core` layer to the `adapters` layer and check that it's caught.

In the table, `core` allows only itself, `adapters` and `service` allow themselves plus `core`, and `ui` allows itself plus `service`. The function walks each module's imports and collects a violation whenever the imported module's layer isn't on the importing layer's allowed list.
:::
