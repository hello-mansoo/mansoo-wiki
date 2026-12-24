---
{
  "title": "Interfaces and Abstraction",
  "summary": "Lean on a promise that says only what gets done, and you can swap the implementation while the calling code stays the same."
}
---
## Why bother?

You wrote a rule: "sell when the price is 3% or more above what I paid." The price comes from an exchange. What happens if the rule's code reaches into the exchange's response and reads it directly?

- Switch exchanges and you have to edit the rule, even though the selling threshold hasn't changed.
- Testing the rule means connecting to a real exchange. You can't sit and wait for the price to hit exactly 103,000.
- Reusing the same rule in a backtest or a paper-trading run gets awkward.

The fix is to put a **promise** between the rule and the price: "give me a symbol and I'll return the current price as an integer." The rule looks only at that promise, and anything that keeps it can be plugged in, whether it's an exchange or a table typed in by hand.

## Names first

- **Interface**: a promise that says only what gets done. It fixes the method names, what they take and what they return, and says nothing about how. Also called a contract.
- **Implementation**: code that actually keeps the promise. One promise can have several.
- **Abstraction**: hiding the details and keeping only what the caller needs. An interface is one way to write an abstraction down in code.
- **Caller (client)**: the side that trusts the promise and calls it. Here, the selling rule.
- **Fake**: a simple implementation built for testing. It returns values set by hand, with no network.

Python gives you two ways to write the promise down.

- **Protocol (the `typing.Protocol` class)**: you write "these methods are all I need." An implementation doesn't have to inherit from it; if the method shapes (names and types) match, it counts. This is called structural subtyping, or static duck typing (PEP 544, since Python 3.8).
- **Abstract Base Class (ABC)**: you inherit from the `ABC` class in the `abc` module and mark the required methods with `@abstractmethod`. Implementations must inherit from it, and you can't create an object until every marked method is filled in. It judges by name (the inheritance relation), so it's nominal subtyping.

Think of a wall socket. The socket promises "plug in this shape and you get power." The hair dryer doesn't need to know which power plant the electricity comes from, and anything with the right plug, dryer or charger, can go in.

The first chapter of the Design Patterns book (Gamma et al., 1994) states the same principle: "Program to an interface, not an implementation."

## Where we start

| What | Starting state |
|---|---|
| Selling rule, the `should_sell` function | Bought at 100,000. Sell (True) when "price now × 100 ≥ price paid × 103" |
| Contract `PriceFeed` | One method, `price(symbol: str) -> int` |
| Impl A `ExchangeFeed` | Takes the text out of the exchange response `{"BTC": {"close": "103000"}}` and turns it into an integer |
| Impl B `FakeFeed` | Reads from a hand-made table `{"BTC": 101000}` |

Multiplying both sides by 100 instead of by a decimal like 1.03 keeps the money math in integers. Nothing is plugged into the rule yet.

## Step by step

One rule. **The selling rule calls only the `price` method written in the contract. It never asks what's plugged in behind it.**

::: sketch
```json
{"caption": "The selling rule knows only the PriceFeed contract. Swap implementations and the rule changes by 0 lines", "kind": "frames", "width": 900, "height": 480, "frames": [{"title": "start", "add": [{"id": "rule", "type": "box", "x": 20, "y": 40, "w": 250, "h": 130}, {"id": "r0", "type": "text", "x": 36, "y": 70, "label": "selling rule", "size": 20}, {"id": "r1", "type": "text", "x": 36, "y": 108, "label": "should_sell", "size": 19}, {"id": "r2", "type": "text", "x": 36, "y": 144, "label": "sell at +3% and up", "size": 18}, {"id": "contract", "type": "box", "x": 320, "y": 40, "w": 270, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "c0", "type": "text", "x": 336, "y": 70, "label": "contract PriceFeed", "size": 20}, {"id": "c1", "type": "text", "x": 336, "y": 108, "label": "price(symbol) → int", "size": 19}, {"id": "c2", "type": "text", "x": 336, "y": 144, "label": "says what, not how", "size": 18}, {"id": "slot", "type": "box", "x": 640, "y": 40, "w": 245, "h": 130, "label": "empty slot", "tone": "yellow", "fill": "hachure", "size": 21}, {"id": "card", "type": "box", "x": 20, "y": 210, "w": 600, "h": 250}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "What the selling rule knows", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "  feed.price(symbol) → int", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "What it does not know", "size": 19}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "  which exchange, what the response looks like", "size": 18}, {"id": "side", "type": "box", "x": 640, "y": 210, "w": 245, "h": 250}, {"id": "sd0", "type": "text", "x": 656, "y": 244, "label": "rule lines changed", "size": 18}, {"id": "sd1", "type": "text", "x": 656, "y": 320, "label": "0 lines", "size": 44}, {"id": "sd2", "type": "text", "x": 656, "y": 410, "label": "tried: none", "size": 18, "tone": "mute"}], "note": "The selling rule on the left knows only the ==contract== in the middle: give `price` a symbol and an integer price comes back. The slot on the right is still empty.", "guess": {"ask": "How will impl A hand the exchange's text \"103000\" to the rule?", "choices": ["as text", "as the integer 103000"], "answer": ["as the integer 103000"]}}, {"title": "plug in impl A", "add": [{"id": "contract", "type": "box", "x": 320, "y": 40, "w": 270, "h": 130}, {"id": "slot", "type": "box", "x": 640, "y": 40, "w": 245, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "s0", "type": "text", "x": 656, "y": 70, "label": "impl A: exchange", "size": 20}, {"id": "s1", "type": "text", "x": 656, "y": 108, "label": "ExchangeFeed", "size": 19}, {"id": "s2", "type": "text", "x": 656, "y": 144, "label": "\"103000\" → 103000", "size": 18}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "What happens inside impl A", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "  exchange response {\"BTC\": {\"close\": \"103000\"}}", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  int(\"103000\") → 103000", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "  turning text into a number is impl A's job", "size": 18}, {"id": "sd2", "type": "text", "x": 656, "y": 410, "label": "tried: A", "size": 18, "tone": "mute"}], "note": "Plug in impl A. The exchange answers `{\"close\": \"103000\"}`, with the price as **text**. Turning text into an integer happens ==only inside impl A==.", "guess": {"ask": "Bought at 100,000, price 103,000. What does the rule say?", "choices": ["True (sell)", "False (hold)"], "answer": ["True (sell)"]}}, {"title": "decide with impl A", "add": [{"id": "a1", "type": "arrow", "x": 270, "y": 105, "x2": 320, "y2": 105, "tone": "red"}, {"id": "a2", "type": "arrow", "x": 590, "y": 105, "x2": 640, "y2": 105, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "should_sell(impl A, \"BTC\", 100,000)", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "price(\"BTC\") → 103000", "size": 19}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  price now 103,000 × 100 = 10,300,000", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "  bought at 100,000 × 103 = 10,300,000", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 420, "label": "10,300,000 ≥ 10,300,000 → True: sell", "size": 19, "tone": "red"}], "note": "The rule calls `price(\"BTC\")` as the contract says and gets **103,000**. 10,300,000 ≥ 10,300,000, so ==True==: sell. The rule never saw the exchange's response shape.", "guess": {"ask": "Swap in impl B, the fake. How many rule lines change?", "choices": ["0", "1", "almost all"], "answer": ["0"]}}, {"title": "swap to impl B", "add": [{"id": "s0", "type": "text", "x": 656, "y": 70, "label": "impl B: fake", "size": 20}, {"id": "s1", "type": "text", "x": 656, "y": 108, "label": "FakeFeed", "size": 19}, {"id": "s2", "type": "text", "x": 656, "y": 144, "label": "BTC → 101,000", "size": 18}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "should_sell(impl B, \"BTC\", 100,000)", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "price(\"BTC\") → 101000", "size": 19}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  price now 101,000 × 100 = 10,100,000", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 420, "label": "10,100,000 < 10,300,000 → False: hold", "size": 19, "tone": "red"}, {"id": "sd1", "type": "text", "x": 656, "y": 320, "label": "0 lines", "size": 44, "tone": "red"}, {"id": "sd2", "type": "text", "x": 656, "y": 410, "label": "tried: A, B", "size": 18, "tone": "mute"}], "note": "Swap in impl B, the fake. It returns the hand-set **101,000**, and 10,100,000 < 10,300,000, so ==False==. Lines changed in the rule: still **0**.", "guess": {"ask": "What if the fake price is 102,999?", "choices": ["sell (True)", "hold (False)"], "answer": ["hold (False)"]}}, {"title": "boundary tests", "remove": ["k4"], "add": [{"id": "s2", "type": "text", "x": 656, "y": 144, "label": "103,000 / 102,999", "size": 18}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "Boundary tests with the fake", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "  103,000 → True  ✓", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  102,999 → False  ✓", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "  0 network calls, 0 seconds of waiting", "size": 18}, {"id": "sd1", "type": "text", "x": 656, "y": 320, "label": "0 lines", "size": 44}], "note": "Feed boundary values to the fake. 103,000 gives True, 102,999 gives False. We make any price we want ==without waiting== for a real exchange.", "guess": {"ask": "An impl writes prices for price under an ABC contract. Then?", "choices": ["TypeError at creation", "unknown until called"], "answer": ["TypeError at creation"]}}, {"title": "a broken impl", "remove": ["a1", "a2"], "add": [{"id": "slot", "type": "box", "x": 640, "y": 40, "w": 245, "h": 130, "tone": "red", "fill": "hachure"}, {"id": "s0", "type": "text", "x": 656, "y": 70, "label": "broken impl", "size": 20}, {"id": "s1", "type": "text", "x": 656, "y": 108, "label": "Forgetful", "size": 19}, {"id": "s2", "type": "text", "x": 656, "y": 144, "label": "prices ← typo", "size": 18}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "Abstract base class (ABC) contract:", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "  Forgetful() → TypeError", "size": 18, "tone": "red"}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  Can't instantiate abstract class Forgetful", "size": 18, "tone": "red"}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "Protocol: a type checker flags it first", "size": 19}, {"id": "sd2", "type": "text", "x": 656, "y": 410, "label": "tried: A, B, ✕", "size": 18, "tone": "mute"}], "note": "This impl wrote `prices` instead of `price`. With an abstract base class contract, `TypeError` is raised **the moment you create the object**. With a protocol, a ==type checker== tells you before running."}, {"title": "summary", "remove": ["s0", "s1", "s2"], "add": [{"id": "contract", "type": "box", "x": 320, "y": 40, "w": 270, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "slot", "type": "box", "x": 640, "y": 40, "w": 245, "h": 130, "label": "A · B · anything", "tone": "blue", "fill": "hachure", "size": 21}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "rule: calls only the contract's price", "size": 19, "tone": "blue"}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "impls A, B: anything keeping the contract", "size": 19}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "broken impl: stopped at creation or check", "size": 19}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "response shape → impl, threshold → rule", "size": 19}, {"id": "sd1", "type": "text", "x": 656, "y": 320, "label": "0 lines", "size": 44, "tone": "blue"}], "note": "Summary: the rule knows only the contract, and an implementation only has to keep it. Swapping implementations changes the rule by ==0 lines==; a new exchange response changes only the implementation."}]}
```
:::

The box on the left is the selling rule, the middle one is the contract, and the slot on the right holds whatever implementation is plugged in. The card below shows the values computed at that step, and the number at the bottom right counts lines changed in the rule.

Here's the same story in code. Notice that neither implementation inherits from `PriceFeed`.

```python
from typing import Protocol

class PriceFeed(Protocol):                 # the contract: says what, not how
    def price(self, symbol: str) -> int: ...

def should_sell(feed: PriceFeed, symbol: str, bought: int) -> bool:
    now = feed.price(symbol)               # call only what the contract lists
    return now * 100 >= bought * 103       # sell at +3% or more

class ExchangeFeed:                        # impl A: reads an exchange response (faked here)
    def __init__(self):
        self.response = {"BTC": {"close": "103000"}}
    def price(self, symbol):
        return int(self.response[symbol]["close"])

class FakeFeed:                            # impl B: for tests, values set by hand
    def __init__(self, prices):
        self.prices = prices
    def price(self, symbol):
        return self.prices[symbol]

print("exchange feed:", should_sell(ExchangeFeed(), "BTC", 100_000))
print("fake feed 101,000:", should_sell(FakeFeed({"BTC": 101_000}), "BTC", 100_000))

# Test the boundary with the fake. No network, no waiting.
assert should_sell(FakeFeed({"BTC": 103_000}), "BTC", 100_000) is True
assert should_sell(FakeFeed({"BTC": 102_999}), "BTC", 100_000) is False
print("2 tests passed")
```

Output

```text
exchange feed: True
fake feed 101,000: False
2 tests passed
```

## Why it works

1. All the rule knows is the method name in the contract, what it takes and what it returns. The shape of the exchange response (the `close` key, a number written as text) is locked inside impl A.
2. So the reasons to change split apart. A new exchange response means editing impl A only; a new selling threshold means editing the rule only.
3. Which implementation to plug in is decided outside the rule. The caller picks one and passes it in, as in `should_sell(FakeFeed(...), ...)`, and the rule just uses what it gets.
4. A fake is just one more implementation that keeps the contract. That's why boundary values like 102,999 and 103,000 can be tested right away without changing a line of the rule.

::: why
Two things lock together: "the caller knows only the contract" and "implementations keep the contract." That's why the caller stays the same when you swap implementations. As Gamma put it in an interview: "Once you depend on interfaces only, you're decoupled from the implementation."
:::

## Where it breaks

**When does an implementation that breaks the contract get caught?** With an abstract base class, inheriting is mandatory, but in return a missing method is caught the moment you create the object.

```python
from abc import ABC, abstractmethod

class PriceFeed(ABC):                      # the contract as a parent class
    @abstractmethod
    def price(self, symbol: str) -> int: ...

class GoodFeed(PriceFeed):                 # inherits and fills in price
    def price(self, symbol):
        return 103_000

class Forgetful(PriceFeed):                # inherits, but
    def prices(self, symbol):              # misspells the name
        return 103_000

print(GoodFeed().price("BTC"))
try:
    Forgetful()                            # stopped at creation
except TypeError as e:
    print("TypeError:", e)
```

Output

```text
103000
TypeError: Can't instantiate abstract class Forgetful with abstract method price
```

That's the Python 3.9 wording; the message may read a little differently in other versions.

A protocol is the other way round. A static type checker such as mypy compares shapes before the program runs. While it runs, nobody checks anything. Mark the protocol `@runtime_checkable` and you can ask with `isinstance()`, but as the official docs say, it only checks that the methods **exist**, not what they take or return.

```python
from typing import Protocol, runtime_checkable

@runtime_checkable
class PriceFeed(Protocol):
    def price(self, symbol: str) -> int: ...

class WrongShape:
    def price(self):                       # takes no symbol
        return "103,000 won"               # and returns text, not an int

feed = WrongShape()
print("isinstance:", isinstance(feed, PriceFeed))   # looks at names only
try:
    feed.price("BTC")
except TypeError as e:
    print("TypeError:", e)
```

Output

```text
isinstance: True
TypeError: price() takes 1 positional argument but 2 were given
```

- **Leaky abstractions**: in 2002 Spolsky wrote, "All non-trivial abstractions, to some degree, are leaky." The `price` contract only says "returns an integer," but a real exchange can be slow or down for maintenance. If the contract doesn't say how failure is reported (which exception gets raised), the caller ends up having to know the exchange's quirks anyway.
- **Promises cut too fine**: if there's only one implementation and nothing will be swapped or tested with a fake, writing a contract first just adds one more hop when you read the code. This wiki suggests making the contract once a second implementation appears or you need a fake for tests.
- **Changing a published promise**: add one method to the contract and every implementation has to follow. With an abstract base class, an implementation that hasn't been updated can't even be created. Gamma, too, says to treat published interfaces as "immutable."

## Compared with

:::: compare
::: col
**Protocol (the `typing.Protocol` class)**

Judges by shape. No inheritance needed; matching method shapes are enough. So you can check whether a class from an outside library, which you can't edit, fits the contract. The type checker does the checking before the program runs. If you do inherit on purpose, you also get any default implementations written in the protocol (PEP 544).
:::
::: col
**Abstract base class (the `abc.ABC` class)**

Judges by name. Implementations must inherit from the contract class. A missing method stops you with a `TypeError` exception when the object is created at run time. Code shared by several implementations can live in the parent class.
:::
::::

Plain duck typing, where you write nothing down at all, also works in Python. As the saying goes, "if it walks like a duck and quacks like a duck, it's a duck": as long as a `price` method exists, the code runs. A protocol writes that promise down so checking tools can read it too.

::: fold
**If you know JavaScript**

A TypeScript `interface` sits on the same side as a Python protocol. The official handbook says TypeScript's type compatibility is based on structural subtyping. Without an `implements` declaration, a value with the same shape can be assigned; a different shape is rejected before anything runs.

```ts
interface PriceFeed {
  price(symbol: string): number;
}

class FakeFeed {                         // no "implements PriceFeed"
  price(symbol: string) { return 101000; }
}
const ok: PriceFeed = new FakeFeed();    // OK: same shape

class Forgetful {
  prices(symbol: string) { return 0; }
}
const bad: PriceFeed = new Forgetful();  // error
```

What `tsc --noEmit --strict` reports (TypeScript 5.9)

```text
feed.ts(13,7): error TS2741: Property 'price' is missing in type 'Forgetful' but required in type 'PriceFeed'.
```

There's a difference too. TypeScript types are erased before the code runs, so at run time you can't ask about an interface with `instanceof`. A Python protocol stays around as a class, so with `@runtime_checkable` you can ask with `isinstance()` (though it only checks method names).
:::

## Check yourself

::: check
You want to add impl C, `CsvFeed`, which reads prices from a file. How many lines of `should_sell` must change? What does impl C have to keep?

Zero lines. Impl C needs a `price(symbol)` method that returns an integer. The text "103000" read from the file has to be turned into an integer inside impl C.
:::

::: check
Bought at 100,000: do we sell if the price is now 102,999? What about 103,001? Work it out with the rule's formula.

102,999 × 100 = 10,299,900 is less than 100,000 × 103 = 10,300,000, so hold (False). 103,001 × 100 = 10,300,100 is greater than or equal to it, so sell (True).
:::

::: check
The `WrongShape` object passed the `isinstance()` check, so why did calling it fail right away? Explain it in your own words.

A protocol marked `@runtime_checkable` only checks that a method named `price` exists. `WrongShape`'s `price` takes no symbol, so passing one value, as in `price("BTC")`, gives the wrong number of arguments. Comparing full shapes is the type checker's job, before running.
:::

::: check
Rebuild it without looking: write the `PriceFeed` contract as a protocol, a fake implementation with hand-set values, and two boundary tests (103,000 gives True, 102,999 gives False).

The contract is one line inside `class PriceFeed(Protocol)`: `def price(self, symbol: str) -> int: ...`. The fake takes a table and returns `self.prices[symbol]`, and a test reads `assert should_sell(FakeFeed({"BTC": 103_000}), "BTC", 100_000) is True`.
:::
