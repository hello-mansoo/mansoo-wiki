---
{
  "title": "Game theory basics",
  "summary": "A tool for seeing where things stop when your payoff depends on others' choices and everyone picks their own best."
}
---
## Why bother?

There are two cafes across the street from each other. If both charge high prices, both do well. So why do they end up in a price-cutting fight?

In a market with hundreds of shops, my price doesn't affect anyone else. But when there are only a few players, like two cafes, three phone carriers, or two countries setting tariffs, **my best move depends on what the other side does.** Then the intuition "if everyone chooses smartly, everyone's better off" often fails. Game theory explains where things stop when everyone picks their own best, and why they can stop somewhere that's bad for both.

## Names first

- **Game**: a situation made of players, the strategies each can choose, and the payoff each gets for every combination of choices.
- **Payoff matrix**: a table listing each player's payoff for every combination of the two players' choices.
- **Best response**: the choice that gives me the highest payoff once the other side's choice is fixed.
- **Dominant strategy**: a choice that's better for me whatever the other side does.
- **Nash equilibrium**: a combination where everyone is already playing a best response, so **nobody has a reason to switch alone**. John Nash defined it (1950).
- **Prisoner's dilemma**: a game where everyone picking their own best ends up worse than if both had cooperated.
- **Repeated game**: playing the same game many times. With a next round, today's betrayal can be punished tomorrow.

It's less like a tug of war and more like a guessing game: you read how the other side will move, then pick yours.

## Step by step

Cafes A and B each set tomorrow's price "high" or "low". Each cell is (A's profit, B's profit), in ₩10,000 a day.

| | B high | B low |
|---|---|---|
| **A high** | (100, 100) | (40, 130) |
| **A low** | (130, 40) | (60, 60) |

One rule. **For each cell, ask both players: "if the other side stays put, would I do better by switching?" If both say no, it's an equilibrium.**

::: sketch
```json
{"caption": "Two cafes' price game: ask of every cell 'does anyone gain by switching alone?' to find the Nash equilibrium", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "payoff matrix", "add": [{"id": "legend", "type": "text", "x": 24, "y": 28, "label": "cell = (A's profit, B's profit), ₩10,000 a day", "tone": "mute", "size": 18}, {"id": "ch0", "type": "text", "x": 223.8, "y": 70, "label": "B high", "size": 20}, {"id": "ch1", "type": "text", "x": 479.3, "y": 70, "label": "B low", "size": 20}, {"id": "rh0", "type": "text", "x": 24, "y": 140, "label": "A high", "size": 20}, {"id": "rh1", "type": "text", "x": 24, "y": 284, "label": "A low", "size": 20}, {"id": "c00", "type": "box", "x": 150, "y": 92, "w": 210, "h": 96, "label": "(100, 100)", "size": 24}, {"id": "c01", "type": "box", "x": 400, "y": 92, "w": 210, "h": 96, "label": "(40, 130)", "size": 24}, {"id": "c10", "type": "box", "x": 150, "y": 236, "w": 210, "h": 96, "label": "(130, 40)", "size": 24}, {"id": "c11", "type": "box", "x": 400, "y": 236, "w": 210, "h": 96, "label": "(60, 60)", "size": 24}, {"id": "l1", "type": "text", "x": 24, "y": 370, "label": "For each cell: does anyone gain by switching alone?", "tone": "mute", "size": 20}], "note": "Cafe A picks a row (high/low) and cafe B picks a column (high/low). Let's check the four cells one by one. The test: ==does anyone gain by switching alone?==", "guess": {"ask": "At (high, high), A switches alone to low. A's profit?", "choices": ["40", "100", "130"], "answer": ["130"]}}, {"title": "(high, high)", "add": [{"id": "c10", "type": "box", "x": 150, "y": 236, "w": 210, "h": 96, "label": "(130, 40)", "tone": "yellow", "fill": "hachure", "size": 24}, {"id": "c00", "type": "box", "x": 150, "y": 92, "w": 210, "h": 96, "label": "(100, 100)", "tone": "red", "size": 24}, {"id": "mA", "type": "arrow", "x": 255, "y": 192, "x2": 255, "y2": 232, "tone": "red"}, {"id": "l1", "type": "text", "x": 24, "y": 370, "label": "A switches alone to low: 100 → 130", "tone": "red", "size": 20}, {"id": "l2", "type": "text", "x": 24, "y": 402, "label": "a reason to switch → not an equilibrium", "size": 20}], "note": "With both high, A switching alone to low raises its profit **100 → 130**. There's a reason to switch, so it's ==not an equilibrium==, even though this cell is good for both."}, {"title": "(high, low)", "add": [{"id": "c00", "type": "box", "x": 150, "y": 92, "w": 210, "h": 96, "label": "(100, 100)", "size": 24}, {"id": "t00", "type": "text", "x": 183, "y": 170, "label": "not equilibrium", "tone": "mute", "size": 18}, {"id": "c10", "type": "box", "x": 150, "y": 236, "w": 210, "h": 96, "label": "(130, 40)", "size": 24}, {"id": "c11", "type": "box", "x": 400, "y": 236, "w": 210, "h": 96, "label": "(60, 60)", "tone": "yellow", "fill": "hachure", "size": 24}, {"id": "c01", "type": "box", "x": 400, "y": 92, "w": 210, "h": 96, "label": "(40, 130)", "tone": "red", "size": 24}, {"id": "mA", "type": "arrow", "x": 505, "y": 192, "x2": 505, "y2": 232, "tone": "red"}, {"id": "l1", "type": "text", "x": 24, "y": 370, "label": "A switches alone to low: 40 → 60", "tone": "red", "size": 20}], "note": "With A high and B low, A gets 40. Switching to low gives A **40 → 60**, so A switches. ==Not an equilibrium==.", "guess": {"ask": "At (low, high), who wants to switch alone?", "choices": ["A", "B", "nobody"], "answer": ["B"]}}, {"title": "(low, high)", "remove": ["mA"], "add": [{"id": "c01", "type": "box", "x": 400, "y": 92, "w": 210, "h": 96, "label": "(40, 130)", "size": 24}, {"id": "t01", "type": "text", "x": 433, "y": 170, "label": "not equilibrium", "tone": "mute", "size": 18}, {"id": "c10", "type": "box", "x": 150, "y": 236, "w": 210, "h": 96, "label": "(130, 40)", "tone": "red", "size": 24}, {"id": "mB", "type": "arrow", "x": 364, "y": 284, "x2": 396, "y2": 284, "tone": "red"}, {"id": "l1", "type": "text", "x": 24, "y": 370, "label": "B switches alone to low: 40 → 60", "tone": "red", "size": 20}], "note": "With A low and B high, B gets 40. B switching to low gives **40 → 60**. ==Not an equilibrium== either.", "guess": {"ask": "At (low, low), who wants to switch alone?", "choices": ["A", "B", "nobody"], "answer": ["nobody"]}}, {"title": "(low, low)", "remove": ["l2"], "add": [{"id": "c10", "type": "box", "x": 150, "y": 236, "w": 210, "h": 96, "label": "(130, 40)", "size": 24}, {"id": "t10", "type": "text", "x": 183, "y": 314, "label": "not equilibrium", "tone": "mute", "size": 18}, {"id": "c11", "type": "box", "x": 400, "y": 236, "w": 210, "h": 96, "label": "(60, 60)", "tone": "blue", "fill": "solid", "size": 24}, {"id": "t11", "type": "text", "x": 427.4, "y": 314, "label": "Nash equilibrium", "tone": "blue", "size": 18}, {"id": "mA", "type": "arrow", "x": 505, "y": 232, "x2": 505, "y2": 192, "tone": "mute"}, {"id": "mB", "type": "arrow", "x": 396, "y": 284, "x2": 364, "y2": 284, "tone": "mute"}, {"id": "l1", "type": "text", "x": 24, "y": 370, "label": "A: 60 → 40, B: 60 → 40. Nobody wants to switch", "tone": "blue", "size": 20}], "note": "With both low, A switching to high gives 60 → 40, and so does B. **Nobody wants to switch alone.** This cell is the ==Nash equilibrium==."}, {"title": "summary", "remove": ["mA", "mB"], "add": [{"id": "c00", "type": "box", "x": 150, "y": 92, "w": 210, "h": 96, "label": "(100, 100)", "tone": "red", "size": 24}, {"id": "t00", "type": "text", "x": 185.2, "y": 170, "label": "better for both", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 24, "y": 370, "label": "Low wins whatever the rival does (dominant)", "size": 20}, {"id": "l2", "type": "text", "x": 24, "y": 402, "label": "So both stop at (60, 60), not (100, 100)", "tone": "blue", "size": 20}], "note": "Low is better whether the rival goes high or low (130 > 100, 60 > 40), so both choose low and stop at ==(60, 60)==, even though both high, (100, 100), is better. That's the **prisoner's dilemma**."}]}
```
:::

The red cell is the one being checked, and the arrow points to the yellow cell a lone switch leads to. Gray text marks cells already ruled out; the blue cell is the Nash equilibrium.

For both cafes, "if the rival goes high, I go low (130 > 100); if the rival goes low, I still go low (60 > 40)", so low is a dominant strategy. Yet the result, (60, 60), is worse than both going high, (100, 100).

Now repeat the same game for 10 days. **Tit-for-tat** goes high on day one, then copies whatever the rival did the day before.

```python
pay = {("high", "high"): (100, 100), ("high", "low"): (40, 130),
       ("low", "high"): (130, 40), ("low", "low"): (60, 60)}

def tit_for_tat(seen):          # seen: the rival's choices so far
    return "high" if not seen else seen[-1]

def always_low(seen):
    return "low"

def play(sa, sb, days=10):
    seen_a, seen_b, ta, tb = [], [], 0, 0
    for _ in range(days):
        a, b = sa(seen_a), sb(seen_b)
        ta, tb = ta + pay[(a, b)][0], tb + pay[(a, b)][1]
        seen_a.append(b)
        seen_b.append(a)
    return ta, tb

print("tit-for-tat vs tit-for-tat:", play(tit_for_tat, tit_for_tat))
print("tit-for-tat vs always low:", play(tit_for_tat, always_low))
print("always low vs always low:", play(always_low, always_low))
```

Output

```text
tit-for-tat vs tit-for-tat: (1000, 1000)
tit-for-tat vs always low: (580, 670)
always low vs always low: (600, 600)
```

Two tit-for-tat players stay high all 10 days and earn 1,000 each. "Always low" gets 130 only on the first day against tit-for-tat, then is stuck at 60 and ends with 670. When the game repeats, betrayal pays once and the loss keeps coming.

## Why it works

1. In a one-off game you can't change the other side's choice. So each player takes the rival's choice as given and picks their best.
2. Low is better in every case, so both choose low. Individual rationality clashes with the group's interest.
3. When the game repeats, today's choice changes the rival's choice tomorrow. Betrayal invites punishment, so sticking with cooperation pays more over the long run.
4. So "the chance of another round" is the key condition for cooperation.

## What this assumes

::: assume
We assumed the players know the payoff matrix exactly and each wants only to maximize their own payoff. The payoff numbers are for illustration.
:::

- **Experimental evidence**: Dal Bó and Fréchette (2011) had people play repeated prisoner's dilemmas in the lab. Cooperation was more common when another round was more likely and when cooperating paid more, and the pattern grew stronger with experience. That's the same direction as the theory that repetition creates cooperation.
- **Tournament results**: in Axelrod's computer tournaments, the simple tit-for-tat strategy scored well. But that depends on which strategies entered, so it doesn't mean tit-for-tat is always best.
- **Another explanation**: people cooperate more often than theory predicts even in one-off games, perhaps because fairness or altruism is part of their payoff. In that case the problem isn't the calculation; the payoff matrix differs from reality.

## Where it breaks

- **Repetition with a known end**: if the last day is certain, there's no punishment on that day, so both betray; knowing that, they betray the day before too, and it unravels backward. In theory cooperation collapses, but in experiments quite a lot of cooperation survives until near the end.
- **Several equilibria**: when there's more than one, like choosing where to meet, theory alone can't tell where things will stop.
- **Mistakes and misreadings**: with tit-for-tat, a single slip (going low by accident) can set off a chain of punishments, with each side taking turns to lose.

## Compared with

:::: compare
::: col
**A one-off game**

There's no tomorrow, so betrayal always pays. Both go low and stop at 60 each.
:::
::: col
**A repeated game**

Today's betrayal invites tomorrow's punishment. Two tit-for-tat players stay high all 10 days and earn 1,000 each.
:::
::::

## Check yourself

::: check
(high, high) is better for both. Why isn't it an equilibrium?

If the rival stays high and I switch to low, my profit rises from 100 to 130, so I have a reason to switch alone. An equilibrium isn't "the point that's good for everyone"; it's "the point nobody wants to leave alone".
:::

::: check
Rebuild the payoff matrix without looking. What has to be true of the numbers for low to be a dominant strategy?

Betrayal 130 > cooperation 100, and both betraying 60 > cooperating alone 40. If both inequalities hold, low is better whatever the rival does.
:::

::: check
Tit-for-tat didn't beat "always low" (580 < 670). Why call it a good strategy?

Against that one rival it loses, but two tit-for-tat players earn 1,000 each, far more than the 600 two "always low" players get. Where you meet many rivals, the side that builds high scores with cooperators comes out ahead in total.
:::
