---
{
  "title": "Behavioral finance: loss aversion and the disposition effect",
  "summary": "How feeling gains and losses differently leaves marks on trading decisions and on prices."
}
---
## Why bother?

You want to sell the stock that went up right away, and you hang on to the one that fell, telling yourself "I'll sell when I'm back to even". Why?

Traditional finance assumes investors choose consistently, looking only at expected return and risk. Real people feel a 100,000-won loss more than a 100,000-won gain, and they decide whether to sell based on the price they paid. If those habits show up again and again in trading records and market prices, you can't explain your own trades, or some price patterns, without knowing them.

## Names first

- **Behavioral finance**: the field that explains investment decisions and prices using judgment habits uncovered by psychology.
- **Prospect theory**: the model of Kahneman & Tversky (1979). People judge outcomes not by final wealth but as **gains and losses from a reference point**; they avoid risk on the gain side, take risk on the loss side, and feel a loss more than a gain of the same size.
- **Loss aversion**: the tendency to feel a loss more strongly than an equal gain. The multiple is called the loss-aversion coefficient.
- **Disposition effect**: the tendency to sell winners too early and hold losers too long. Shefrin & Statman (1985) gave it the name.
- **Proportion of gains realized (PGR) and proportion of losses realized (PLR)**: Odean's (1998) measures. PGR = realized gains ÷ (realized gains + paper gains), and PLR works the same way. Paper gains and losses belong to stocks held, not sold, on a day the investor sold something.

Think of a theme-park ticket. Even when it rains, you stay to the end because "the ticket was expensive". Money already spent holds on to today's choice.

## Step by step

Treat each day a made-up investor sells something as an event, and sort every stock held that day by "sold or kept" and "at a gain or at a loss". All four cells start at 0.

::: sketch
```json
{"caption": "Counting the disposition effect: each selling day, every holding goes into one of four cells (a made-up investor)", "kind": "frames", "width": 880, "height": 430, "frames": [{"title": "start", "add": [{"id": "ch0", "type": "text", "x": 222, "y": 194, "label": "sold (realized)", "tone": "mute", "size": 18}, {"id": "ch1", "type": "text", "x": 466.8, "y": 194, "label": "kept (paper)", "tone": "mute", "size": 18}, {"id": "rh0", "type": "text", "x": 20, "y": 262, "label": "at a gain", "tone": "mute", "size": 18}, {"id": "rh1", "type": "text", "x": 20, "y": 352, "label": "at a loss", "tone": "mute", "size": 18}, {"id": "hl", "type": "text", "x": 20, "y": 97, "label": "held that day", "tone": "mute", "size": 18}, {"id": "cell_rg", "type": "box", "x": 190, "y": 230, "w": 200, "h": 64, "label": "realized gain 0", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "cell_pg", "type": "box", "x": 420, "y": 230, "w": 200, "h": 64, "label": "paper gain 0", "size": 20}, {"id": "cell_rl", "type": "box", "x": 190, "y": 320, "w": 200, "h": 64, "label": "realized loss 0", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "cell_pl", "type": "box", "x": 420, "y": 320, "w": 200, "h": 64, "label": "paper loss 0", "size": 20}], "note": "All four cells start at ==0==. On each day with a sale, every stock held that day is sorted by **sold or kept** and **at a gain or at a loss**, and counted once.", "guess": {"ask": "Day 1: A (+20%) is sold. Which cell is A?", "choices": ["realized gain", "paper gain", "realized loss"], "answer": ["realized gain"]}}, {"title": "day 1: sell A", "add": [{"id": "cell_rg", "type": "box", "x": 190, "y": 230, "w": 200, "h": 64, "label": "realized gain 1", "tone": "red", "fill": "hachure", "size": 20}, {"id": "cell_pg", "type": "box", "x": 420, "y": 230, "w": 200, "h": 64, "label": "paper gain 1", "tone": "red", "size": 20}, {"id": "cell_pl", "type": "box", "x": 420, "y": 320, "w": 200, "h": 64, "label": "paper loss 2", "tone": "red", "size": 20}, {"id": "chip0", "type": "box", "x": 172, "y": 70, "w": 120, "h": 54, "label": "A +20%", "tone": "red", "fill": "hachure", "size": 20}, {"id": "soldt", "type": "text", "x": 212.2, "y": 52, "label": "sold", "tone": "red", "size": 18}, {"id": "chip1", "type": "box", "x": 312, "y": 70, "w": 120, "h": 54, "label": "B +5%", "size": 20}, {"id": "chip2", "type": "box", "x": 452, "y": 70, "w": 120, "h": 54, "label": "C −10%", "size": 20}, {"id": "chip3", "type": "box", "x": 592, "y": 70, "w": 120, "h": 54, "label": "D −15%", "size": 20}], "note": "Stock A (+20%) is sold: A is a ==realized gain==. B (+5%), kept, is a paper gain. C and D are at a loss and kept: **paper losses**, 2.", "guess": {"ask": "Day 2: B is sold. The paper-loss count?", "choices": ["2", "4", "5"], "answer": ["4"]}}, {"title": "day 2: sell B", "remove": ["chip3"], "add": [{"id": "cell_rg", "type": "box", "x": 190, "y": 230, "w": 200, "h": 64, "label": "realized gain 2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "cell_pg", "type": "box", "x": 420, "y": 230, "w": 200, "h": 64, "label": "paper gain 1", "size": 20}, {"id": "cell_pl", "type": "box", "x": 420, "y": 320, "w": 200, "h": 64, "label": "paper loss 4", "tone": "red", "size": 20}, {"id": "chip0", "type": "box", "x": 172, "y": 70, "w": 120, "h": 54, "label": "B +8%", "tone": "red", "fill": "hachure", "size": 20}, {"id": "chip1", "type": "box", "x": 312, "y": 70, "w": 120, "h": 54, "label": "C −12%", "size": 20}, {"id": "chip2", "type": "box", "x": 452, "y": 70, "w": 120, "h": 54, "label": "D −5%", "size": 20}], "note": "Stock B (+8%) is sold: realized gains 2. C (−12%) and D (−5%) are kept again, so paper losses reach ==4==."}, {"title": "day 3: sell C", "remove": ["chip2"], "add": [{"id": "cell_rg", "type": "box", "x": 190, "y": 230, "w": 200, "h": 64, "label": "realized gain 2", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "cell_pg", "type": "box", "x": 420, "y": 230, "w": 200, "h": 64, "label": "paper gain 2", "tone": "red", "size": 20}, {"id": "cell_rl", "type": "box", "x": 190, "y": 320, "w": 200, "h": 64, "label": "realized loss 1", "tone": "red", "fill": "hachure", "size": 20}, {"id": "cell_pl", "type": "box", "x": 420, "y": 320, "w": 200, "h": 64, "label": "paper loss 4", "size": 20}, {"id": "chip0", "type": "box", "x": 172, "y": 70, "w": 120, "h": 54, "label": "C −10%", "tone": "red", "fill": "hachure", "size": 20}, {"id": "chip1", "type": "box", "x": 312, "y": 70, "w": 120, "h": 54, "label": "D +2%", "size": 20}], "note": "This time stock C (−10%), at a loss, is sold: realized losses ==1==. D (+2%), at a gain, is kept: paper gains 2.", "guess": {"ask": "Share of gains sold (PGR)?", "choices": ["0.20", "0.50", "0.67"], "answer": ["0.50"]}}, {"title": "the two ratios", "remove": ["hl", "chip0", "soldt", "chip1"], "add": [{"id": "cell_pg", "type": "box", "x": 420, "y": 230, "w": 200, "h": 64, "label": "paper gain 2", "size": 20}, {"id": "cell_rl", "type": "box", "x": 190, "y": 320, "w": 200, "h": 64, "label": "realized loss 1", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "pgrl", "type": "text", "x": 645, "y": 236, "label": "share of gains sold", "tone": "mute", "size": 18}, {"id": "pgr", "type": "text", "x": 645, "y": 274, "label": "0.50", "tone": "red", "size": 30}, {"id": "plrl", "type": "text", "x": 645, "y": 326, "label": "share of losses sold", "tone": "mute", "size": 18}, {"id": "plr", "type": "text", "x": 645, "y": 364, "label": "0.20", "tone": "blue", "size": 30}, {"id": "f1", "type": "text", "x": 150, "y": 96, "label": "PGR = 2 / (2 + 2) = 0.50", "size": 20}, {"id": "f2", "type": "text", "x": 470, "y": 96, "label": "PLR = 1 / (1 + 4) = 0.20", "size": 20}], "note": "On selling days, ==half== (0.50) of the stocks at a gain were sold, but only **1 in 5** (0.20) of those at a loss. PGR above PLR is read as a disposition effect."}]}
```
:::

The top row is what was held that day and its return; the red one was sold that day. The four cells below are the counts so far.

```python
days = [  # each day with a sale: (stocks held that day with return %, stock sold)
    ({"A": 20, "B": 5, "C": -10, "D": -15}, "A"),
    ({"B": 8, "C": -12, "D": -5}, "B"),
    ({"C": -10, "D": 2}, "C"),
]
rg = pg = rl = pl = 0          # realized gains, paper gains, realized losses, paper losses
for held, sold in days:
    for name, ret in held.items():
        if ret > 0:
            if name == sold: rg += 1
            else: pg += 1
        else:
            if name == sold: rl += 1
            else: pl += 1
    print(f"after selling {sold}: realized gains {rg}, paper gains {pg}, realized losses {rl}, paper losses {pl}")
print(f"PGR = {rg}/({rg}+{pg}) = {rg / (rg + pg):.2f}")
print(f"PLR = {rl}/({rl}+{pl}) = {rl / (rl + pl):.2f}")
```

Output

```text
after selling A: realized gains 1, paper gains 1, realized losses 0, paper losses 2
after selling B: realized gains 2, paper gains 1, realized losses 0, paper losses 4
after selling C: realized gains 2, paper gains 2, realized losses 1, paper losses 4
PGR = 2/(2+2) = 0.50
PLR = 1/(1+4) = 0.20
```

On selling days, half the stocks at a gain were sold, but only one in five of those at a loss. A PGR above the PLR is read as a disposition effect.

## Why it works

1. In prospect theory, the purchase price becomes the reference point.
2. On the gain side people avoid risk, so they want to lock in the sure gain now (sell).
3. On the loss side they take risk, so instead of locking in the loss they bet on "it might come back" and keep holding.
4. Losses feel bigger than gains, so locking in a loss hurts most of all, and the sale gets put off.

In numbers: for someone who feels a loss 2.25 times as much as a gain, a 50/50 bet of +100,000 or −100,000 won feels like 0.5 × 10 − 0.5 × 22.5 = −6.25 (in units of 10,000 won). To accept the bet they'd need to win at least 225,000 won.

::: assume
**Assumptions**: prospect theory is a model that describes observed choices. That the reference point is the purchase price, and that everyone has the same loss-aversion coefficient, are simplifications.

**Does real data agree?** Tversky & Kahneman (1992) reported a median loss-aversion coefficient of 2.25 among their participants. It was an experiment with a small group of graduate students, and later studies have reported smaller values and debated how big the effect is. The 2.25 above is only for illustration. Odean (1998) showed, in trading records from 10,000 accounts at one discount broker (1987–1993), that investors realized winners far more often than losers. Rebalancing and the trading costs of low-priced stocks didn't explain it, later performance didn't justify it, and selling for tax reasons was clearest in December.

**Another explanation**: the disposition effect could also come from a belief in mean reversion, that "the fallen stock will bounce". Odean reported that the winners investors sold went on to do better over the following months than the losers they kept, showing that belief didn't hold in his sample.
:::

## Where it breaks

- **An individual's bias isn't automatically a price error**: if some people make mistakes and others fix them by chasing the arbitrage profit, prices keep no trace. For a bias to stay in prices, mistakes must pile up in one direction and fixing them must be costly and risky.
- **A stop-loss rule isn't always the answer**: cutting every loss at once to avoid the disposition effect brings other damage through costs and frequent trading. The point is to judge by **what you expect from here**, not by the price you paid.
- **Beware of explaining after the fact**: you can pin a plausible psychological label on almost any price move. Count as evidence only predictions made in advance and checked against data.

## Check yourself

::: check
Recount the example from the start, in words, to get PGR 0.50 and PLR 0.20.

On the day A was sold, A is a realized gain, B a paper gain, and C and D paper losses. On the day B was sold, B is a realized gain and C and D paper losses. On the day C was sold, C is a realized loss and D a paper gain. In total: realized gains 2, paper gains 2, realized losses 1, paper losses 4.
:::

::: check
Show with numbers why someone with a loss-aversion coefficient of 2.25 turns down a 50/50 bet of ±100,000 won.

They feel the 100,000-won loss like 225,000, so 0.5 × 10 − 0.5 × 22.5 = −6.25: it feels like a loss.
:::

::: check
Using the words "sunk cost", explain why the purchase price shouldn't be the yardstick.

The price you paid is a sunk cost: you can't get it back whether you sell or not. The only choice left is whether to keep holding at today's price, and that should be judged on expected return and risk from here.
:::
