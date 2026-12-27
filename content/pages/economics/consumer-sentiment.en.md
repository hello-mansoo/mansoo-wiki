---
{
  "title": "Consumer sentiment index",
  "summary": "A number made by asking households about money and the economy, to see whether the mood moves before the wallet."
}
---
## Why bother?

"Consumer sentiment falls for a third month." You see the line in the news all the time. But how do you measure a mood, and why is it news?

Shop sales come out **after** people have spent. Before they cut back, though, people worry. If you feel your pay will not rise next year, you put off the new fridge. Ask about that feeling early, and you can guess at future spending a little sooner. In the United States, household spending is about two-thirds of the economy, so a good guess about spending is a good guess about a large part of the whole.

## Names first

- **Consumer survey**: each month the Bank of Korea asks 2,500 urban households what they think about their finances and the economy.
- **Consumer Survey Index (CSI)**: the answers to one question turned into one number. At 100, good answers and bad answers balance.
- **Composite Consumer Sentiment Index (CCSI)**: the headline number, built from six of those. At 100 it equals its **long-run average** from 2003 to last year.
- **Consumer Price Index (CPI)**: a similar name for a very different number. That one measures prices.

If the CSI counts raised hands for one question, the CCSI compares today's mood in the class with an ordinary day.

## Step by step

Suppose 100 households are asked, "How is the economy now compared with six months ago?" (numbers made up for the example). There are five possible answers.

The rule: **count 1 point for much better, 0.5 for a little better and 0 for the same; count the worse side the same way and subtract it. Turn the difference into a share of all answers (in %) and add 100.**

::: sketch
```json
{"caption": "How the answers of 100 households become one index (made-up numbers)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Collect the answers", "add": [{"id": "q", "type": "text", "x": 24, "y": 28, "label": "The economy vs six months ago? (100 homes)", "tone": "gray", "size": 18}, {"id": "base", "type": "line", "x": 24, "y": 250, "x2": 616, "y2": 250, "tone": "gray"}, {"id": "b0", "type": "box", "x": 34, "y": 232, "w": 90, "h": 18, "tone": "blue", "fill": "hachure"}, {"id": "c0", "type": "text", "x": 67, "y": 218, "label": "5", "size": 18}, {"id": "n0", "type": "text", "x": 34, "y": 272, "label": "much better", "size": 15}, {"id": "b1", "type": "box", "x": 152, "y": 178, "w": 90, "h": 72, "tone": "blue", "fill": "hachure"}, {"id": "c1", "type": "text", "x": 185, "y": 164, "label": "20", "size": 18}, {"id": "n1", "type": "text", "x": 152, "y": 272, "label": "a bit better", "size": 15}, {"id": "b2", "type": "box", "x": 270, "y": 88, "w": 90, "h": 162, "tone": "gray", "fill": "hachure"}, {"id": "c2", "type": "text", "x": 303, "y": 74, "label": "45", "size": 18}, {"id": "n2", "type": "text", "x": 270, "y": 272, "label": "the same", "size": 15}, {"id": "b3", "type": "box", "x": 388, "y": 160, "w": 90, "h": 90, "tone": "gray", "fill": "hachure"}, {"id": "c3", "type": "text", "x": 421, "y": 146, "label": "25", "size": 18}, {"id": "n3", "type": "text", "x": 388, "y": 272, "label": "a bit worse", "size": 15}, {"id": "b4", "type": "box", "x": 506, "y": 232, "w": 90, "h": 18, "tone": "gray", "fill": "hachure"}, {"id": "c4", "type": "text", "x": 539, "y": 218, "label": "5", "size": 18}, {"id": "n4", "type": "text", "x": 506, "y": 272, "label": "much worse", "size": 15}], "note": "Each of 100 households picked one of five answers. ==The same== is the most common, with 45.", "guess": {"ask": "How many points has the good side? (1 and 0.5)", "choices": ["25", "15", "12.5"], "answer": ["15"]}}, {"title": "Count the good side", "add": [{"id": "b0", "type": "box", "x": 34, "y": 232, "w": 90, "h": 18, "tone": "red", "fill": "hachure"}, {"id": "w0", "type": "text", "x": 58, "y": 300, "label": "×1", "tone": "red", "size": 17}, {"id": "b1", "type": "box", "x": 152, "y": 178, "w": 90, "h": 72, "tone": "red", "fill": "hachure"}, {"id": "w1", "type": "text", "x": 176, "y": 300, "label": "×0.5", "tone": "red", "size": 17}, {"id": "g", "type": "text", "x": 24, "y": 334, "label": "good 15", "tone": "red", "size": 21}], "note": "Count the good side first. Much better 5 × 1 + a bit better 20 × 0.5 = **15 points**."}, {"title": "Count the bad side", "add": [{"id": "b0", "type": "box", "x": 34, "y": 232, "w": 90, "h": 18, "tone": "blue", "fill": "hachure"}, {"id": "w0", "type": "text", "x": 58, "y": 300, "label": "×1", "tone": "gray", "size": 17}, {"id": "b1", "type": "box", "x": 152, "y": 178, "w": 90, "h": 72, "tone": "blue", "fill": "hachure"}, {"id": "w1", "type": "text", "x": 176, "y": 300, "label": "×0.5", "tone": "gray", "size": 17}, {"id": "w2", "type": "text", "x": 294, "y": 300, "label": "×0", "tone": "red", "size": 17}, {"id": "b3", "type": "box", "x": 388, "y": 160, "w": 90, "h": 90, "tone": "red", "fill": "hachure"}, {"id": "w3", "type": "text", "x": 412, "y": 300, "label": "×0.5", "tone": "red", "size": 17}, {"id": "b4", "type": "box", "x": 506, "y": 232, "w": 90, "h": 18, "tone": "red", "fill": "hachure"}, {"id": "w4", "type": "text", "x": 530, "y": 300, "label": "×1", "tone": "red", "size": 17}, {"id": "g", "type": "text", "x": 24, "y": 334, "label": "good 15", "tone": "blue", "size": 21}, {"id": "bd", "type": "text", "x": 220, "y": 334, "label": "bad 17.5", "tone": "red", "size": 21}], "note": "Count the bad side the same way. A bit worse 25 × 0.5 + much worse 5 × 1 = **17.5 points**. The same scores 0.", "guess": {"ask": "Good 15, bad 17.5. Is the index above 100?", "choices": ["above", "below"], "answer": ["below"]}}, {"title": "Subtract, add 100", "add": [{"id": "w2", "type": "text", "x": 294, "y": 300, "label": "×0", "tone": "gray", "size": 17}, {"id": "b3", "type": "box", "x": 388, "y": 160, "w": 90, "h": 90, "tone": "gray", "fill": "hachure"}, {"id": "w3", "type": "text", "x": 412, "y": 300, "label": "×0.5", "tone": "gray", "size": 17}, {"id": "b4", "type": "box", "x": 506, "y": 232, "w": 90, "h": 18, "tone": "gray", "fill": "hachure"}, {"id": "w4", "type": "text", "x": 530, "y": 300, "label": "×1", "tone": "gray", "size": 17}, {"id": "bd", "type": "text", "x": 220, "y": 334, "label": "bad 17.5", "size": 21}, {"id": "r", "type": "text", "x": 24, "y": 384, "label": "difference −2.5 → −2.5% of 100 → index 97.5", "tone": "red", "size": 22}], "note": "15 − 17.5 = −2.5 points, or −2.5% of 100 households. Add 100 and you get ==97.5==. It is below 100, so the bad side is slightly stronger.", "guess": {"ask": "Five homes move from a bit worse to the same.", "choices": ["the index rises", "it stays", "it falls"], "answer": ["the index rises"]}}, {"title": "Next month", "add": [{"id": "q", "type": "text", "x": 24, "y": 28, "label": "Next month, the same question", "tone": "gray", "size": 18}, {"id": "b2", "type": "box", "x": 270, "y": 70, "w": 90, "h": 180, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "text", "x": 303, "y": 56, "label": "50", "size": 18}, {"id": "b3", "type": "box", "x": 388, "y": 178, "w": 90, "h": 72, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "text", "x": 421, "y": 164, "label": "20", "size": 18}, {"id": "bd", "type": "text", "x": 220, "y": 334, "label": "bad 15", "tone": "red", "size": 21}, {"id": "r", "type": "text", "x": 24, "y": 384, "label": "difference 0 → 0% of 100 → index 100", "tone": "red", "size": 22}], "note": "Next month five households move from a bit worse to the same. The bad side falls to 15 points and the index is ==100==, an even balance. The index can rise although nobody new says better."}]}
```
:::

The height of a bar is the number of households that gave that answer. The gray bar in the middle ("the same") scores 0, so however tall it is, it does not move the result.

```python
def csi(much_better, better, same, worse, much_worse):
    total = much_better + better + same + worse + much_worse
    good = much_better * 1.0 + better * 0.5
    bad = worse * 0.5 + much_worse * 1.0
    return good, bad, (good - bad) / total * 100 + 100

for month, answers in [("this month", (5, 20, 45, 25, 5)), ("next month", (5, 20, 50, 20, 5))]:
    good, bad, value = csi(*answers)
    print(f"{month}: good {good}, bad {bad}, CSI {value:.1f}")

ccsi = 102.0                                 # published for December 2026
print(f"CCSI {ccsi}: {(ccsi - 100) / 10:.1f} standard deviations above its long-run average")
```

Output

```text
this month: good 15.0, bad 17.5, CSI 97.5
next month: good 15.0, bad 15.0, CSI 100.0
CCSI 102.0: 0.2 standard deviations above its long-run average
```

Now six questions become one: living conditions now, living conditions ahead, income ahead, spending ahead, the economy now and the economy ahead. Each has its own usual level and its own usual swing, so each is first turned into **how far it is from its usual average**. Those are added up and rescaled so that the long-run average is 100 and the usual swing (standard deviation) is 10.

### Reading a real one

In December 2026 the CCSI was **102.0**, down 1.1 from the month before and lower for a third month. That month, the view of the economy now stood at 75 and living conditions now at 90. Isn't that odd? With a 75 and a 90 inside, the combined number is above 100.

The two 100s mean different things. For a single question, 100 means good and bad answers balance. For the combined index, 100 means an ordinary month. A combined number above 100 says the six answers together are a little brighter than usual. Turn that around, and you learn that answers below 100 are common even in ordinary times.

## Why it works

1. **Why "much" and "a little" count differently**: to keep the strength of the feeling. A month where everyone says "a little" is not a month where everyone says "much".
2. **Why distance from the average**: so that one question that always swings widely does not drag the rest along.
3. **Why it matters**: when spending falls, shop sales, company profits and jobs follow one after another. That is why central banks, companies and investors all watch it.

Does it help to look ahead? Wilcox (2008), writing for the San Francisco Fed, used US data from 1960 to 2006 and found that adding sentiment questions to income, wealth and interest rates improved forecasts of spending. It helped most **when the economy was weak**; in boom years forecasts were better without it. A single question, such as whether now is a good time to buy big things for the home, sometimes did better than the combined index.

## Where it breaks

- **The mood is not the wallet.** People worry and still spend. A lower index does not have to mean lower spending, so read it next to real numbers such as retail sales.
- **One month wobbles.** Only some households are asked, so the number moves a little by chance alone. Look for a direction that lasts about three months.
- **News changes the mood.** Ask in the week of a market plunge and the answers turn dark. Cause and effect can also run the other way: the economy makes the mood.
- **Do not compare countries by the number.** The University of Michigan's index for the US uses five questions and takes 1966 as its base. If the US stands at 70 and Korea at 102, Koreans are not necessarily more hopeful.

## Compared with

:::: compare
::: col
**Consumer sentiment (CCSI)**

- Asks what people **think**
- 100 is the long-run average
- Up means a brighter mood
- For guessing at future spending
:::
::: col
**Consumer prices (CPI)**

- Collects **prices** in shops
- 100 is the price level of the base year
- Up means things cost more
- For interest rates and real income
:::
::::

Companies are asked too. The purchasing managers' index (PMI) asks the people who buy for a company. There, 50 means "the same as last month".

## Check yourself

::: check
Of 200 households, 10 say much better, 60 a little better, 80 the same, 40 a little worse and 10 much worse. What is the index for this question?

The good side is 10 + 30 = 40 points and the bad side 20 + 10 = 30. The difference of 10 points over 200 households is 5%, so the index is 105.
:::

::: check
Explain to a friend how the view of the economy can be 75 while the sentiment index is 102.

The 75 is measured against "good and bad balance", the 102 against "an ordinary month". If people are gloomy about the economy even in ordinary times, 75 may not be far from usual.
:::

::: check
Without looking: find this month's index and write one line each on its direction over three months, its distance from 100, and the question that moved most.

All three are on the first page of the consumer survey the Bank of Korea publishes late each month. Then carry on: "and what did retail sales do?"
:::
