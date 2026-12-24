## What you will learn

To write coding-test solutions and scripts in Python, it pays to learn how names point to objects, and what the standard library already offers, before worrying about syntax. The pages are written so you can follow along even if you are new to programming, and comparisons with other languages sit in a folded box on each page.

## Suggested order

1. **Basics**: read [names and objects](/wiki/python/names-objects) → [mutable and immutable](/wiki/python/mutable-immutable) first. Built-in collections, slicing, comprehensions, function arguments, scope and closures, and exceptions all sit on top of these two pages.
2. **Coding-test tools**: [fast input](/wiki/python/fast-input), sorting with a key, deque from the [collections module](/wiki/python/collections), [heapq](/wiki/python/heapq), [bisect](/wiki/python/bisect), and [the recursion limit and RecursionError](/wiki/python/recursion-limit).
3. **Inside the language**: [iterators and generators](/wiki/python/iterator-generator) → decorators → classes and special methods → type hints → modules and import → [the GIL and concurrency](/wiki/python/gil-concurrency) → virtual environments and packages.
4. **Short notes**: two pieces, [why Python integers never overflow](/wiki/python/arbitrary-precision-int) and [is vs ==](/wiki/python/is-vs-eq). The second one covers the difference between `is`, which asks whether two names are the same object, and `==`, which asks whether the values are equal.

## Questions to carry

- In this code, do the two names point to the same object?
- Does this operation change the original object, or make a new one?
- Is there already a tool in the standard library that does this?

The table of contents is in the suggested order. The map below and "Links to other topics" show why the pages connect, with a reason for each link.
