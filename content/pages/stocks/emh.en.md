---
{
  "title": "The efficient market hypothesis (EMH) and the evidence",
  "summary": "The idea that prices already contain known information, so that information alone can't earn excess returns, and the evidence for and against it."
}
---
## Why bother?

You saw strong earnings news and bought right away. Can you make money that way?

Chart patterns, earnings analysis and news trading all start from the same premise: "there's information the price hasn't absorbed yet." The efficient market hypothesis is the framework for asking whether that premise holds, and how far. Once you know it, before asking "can this method make money?" you ask "isn't that information already in the price?"

## Names first

- **Efficient market hypothesis (EMH)**: the idea that prices already reflect available information, so that information alone can't consistently earn more than the risk taken (an excess return).
- **Abnormal return**: the actual return minus the "normally expected" return.
- **Weak, semi-strong and strong forms**: three levels set out by Fama (1970). The weak form says past prices are already in the price; semi-strong, all public information; strong, even inside information.
- **Event study**: collecting excess returns day by day around events such as announcements or splits, to see how fast prices adjust.
- **Joint hypothesis problem**: measuring excess returns needs a model of the "normal" return, so when a strange result shows up you can't tell whether the market is inefficient or the model is wrong.

Think of checkout lines in a busy supermarket. When a short line appears, everyone heads for it and it soon gets long. The more people are watching, the less time a "free fast line" lasts.

## Step by step

Starting point: a company's share price is 10,000 won. Right after the close, a surprise contract that should lift the company's value by 10% is announced. Say the price that fits the news is 11,000 won (an assumption). We follow an investor who reads the news and buys at the next day's (day 0) close.

::: sketch
```json
{"caption": "A made-up stock with good news announced after the close: closing prices in an efficient and a slow market", "kind": "frames", "width": 900, "height": 420, "frames": [{"title": "before the news", "add": [{"id": "fl", "type": "line", "x": 70, "y": 140, "x2": 530, "y2": 140, "tone": "mute"}, {"id": "flt", "type": "text", "x": 70, "y": 122, "label": "new value 11,000 (assumed)", "tone": "mute", "size": 18}, {"id": "ax", "type": "line", "x": 70, "y": 354, "x2": 530, "y2": 354, "tone": "mute"}, {"id": "lgE", "type": "line", "x": 565, "y": 240, "x2": 599, "y2": 240, "tone": "blue"}, {"id": "lgEt", "type": "text", "x": 609, "y": 240, "label": "efficient market", "tone": "blue", "size": 19}, {"id": "lgS", "type": "line", "x": 565, "y": 276, "x2": 599, "y2": 276}, {"id": "lgSt", "type": "text", "x": 609, "y": 276, "label": "slow market", "size": 19}, {"id": "x0", "type": "text", "x": 70.3, "y": 378, "label": "before", "tone": "red", "size": 18}, {"id": "e0", "type": "circle", "x": 100, "y": 306.7, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ev", "type": "text", "x": 114, "y": 288.7, "label": "10,000", "size": 19}], "note": "The price is ==10,000 won==. After the close, a surprise contract that should lift the company's value by 10% is announced. Say the price that fits the news is **11,000 won** (an assumption).", "guess": {"ask": "If the market is efficient, the day-0 close?", "choices": ["10,300", "11,000", "12,000"], "answer": ["11,000"]}}, {"title": "day-0 close", "add": [{"id": "x0", "type": "text", "x": 70.3, "y": 378, "label": "before", "tone": "mute", "size": 18}, {"id": "e0", "type": "circle", "x": 100, "y": 306.7, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "x1", "type": "text", "x": 206.9, "y": 378, "label": "day 0", "tone": "red", "size": 18}, {"id": "e1", "type": "circle", "x": 230, "y": 140, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "s1", "type": "circle", "x": 230, "y": 256.7, "r": 7, "tone": "red", "fill": "solid"}, {"id": "le1", "type": "line", "x": 100, "y": 306.7, "x2": 230, "y2": 140, "tone": "blue"}, {"id": "ls1", "type": "line", "x": 100, "y": 306.7, "x2": 230, "y2": 256.7}, {"id": "ev", "type": "text", "x": 244, "y": 162, "label": "11,000", "tone": "blue", "size": 19}, {"id": "sv", "type": "text", "x": 244, "y": 260.7, "label": "10,300", "tone": "red", "size": 19}], "note": "In an efficient market, people who see the news buy at once and it closes at ==11,000== on day 0. The slow market only gets to **10,300**.", "guess": {"ask": "Buy the slow market at 10,300 on day 0. Return by day 2?", "choices": ["0%", "about 6.8%", "10%"], "answer": ["about 6.8%"]}}, {"title": "day-1 close", "add": [{"id": "x1", "type": "text", "x": 206.9, "y": 378, "label": "day 0", "tone": "mute", "size": 18}, {"id": "e1", "type": "circle", "x": 230, "y": 140, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s1", "type": "circle", "x": 230, "y": 256.7, "r": 5, "fill": "solid"}, {"id": "x2", "type": "text", "x": 336.9, "y": 378, "label": "day 1", "tone": "red", "size": 18}, {"id": "e2", "type": "circle", "x": 360, "y": 140, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "s2", "type": "circle", "x": 360, "y": 190, "r": 7, "tone": "red", "fill": "solid"}, {"id": "le2", "type": "line", "x": 230, "y": 140, "x2": 360, "y2": 140, "tone": "blue"}, {"id": "ls2", "type": "line", "x": 230, "y": 256.7, "x2": 360, "y2": 190}, {"id": "ev", "type": "text", "x": 374, "y": 162, "label": "11,000", "tone": "blue", "size": 19}, {"id": "sv", "type": "text", "x": 374, "y": 194, "label": "10,700", "tone": "red", "size": 19}], "note": "The slow market catches up another day, to **10,700**. The efficient market is already done and stays put."}, {"title": "day-2 close", "remove": ["sv"], "add": [{"id": "x2", "type": "text", "x": 336.9, "y": 378, "label": "day 1", "tone": "mute", "size": 18}, {"id": "e2", "type": "circle", "x": 360, "y": 140, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s2", "type": "circle", "x": 360, "y": 190, "r": 5, "fill": "solid"}, {"id": "x3", "type": "text", "x": 466.9, "y": 378, "label": "day 2", "tone": "red", "size": 18}, {"id": "e3", "type": "circle", "x": 490, "y": 140, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "s3", "type": "circle", "x": 490, "y": 140, "r": 7, "tone": "red", "fill": "solid"}, {"id": "le3", "type": "line", "x": 360, "y": 140, "x2": 490, "y2": 140, "tone": "blue"}, {"id": "ls3", "type": "line", "x": 360, "y": 190, "x2": 490, "y2": 140}, {"id": "ev", "type": "text", "x": 504, "y": 162, "label": "11,000", "tone": "red", "size": 19}], "note": "On day 2 the slow market also reaches ==11,000==. Both markets end in the same place; they took different times to get there."}, {"title": "return from buying on day 0", "add": [{"id": "x3", "type": "text", "x": 466.9, "y": 378, "label": "day 2", "tone": "mute", "size": 18}, {"id": "e3", "type": "circle", "x": 490, "y": 140, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s3", "type": "circle", "x": 490, "y": 140, "r": 5, "fill": "solid"}, {"id": "ev", "type": "text", "x": 504, "y": 162, "label": "11,000", "size": 19}, {"id": "buyE", "type": "box", "x": 218, "y": 128, "w": 24, "h": 24, "tone": "red"}, {"id": "buyS", "type": "box", "x": 218, "y": 244.7, "w": 24, "h": 24, "tone": "red"}, {"id": "bt", "type": "text", "x": 565, "y": 44, "label": "day-0 buyer, by day 2", "tone": "mute", "size": 19}, {"id": "rE", "type": "text", "x": 565, "y": 80, "label": "efficient: 11,000 → 0.00%", "tone": "blue", "size": 19}, {"id": "rS", "type": "text", "x": 565, "y": 114, "label": "slow: 10,300 → 6.80%", "tone": "red", "size": 19}], "note": "Reading the news and buying at the day-0 close earns ==0.00%== in the efficient market and **6.80%** in the slow one. That 6.80%, earned from public information, is a counterexample to semi-strong efficiency."}]}
```
:::

The blue line is the efficient market's closes and the black line the slow market's. The gray horizontal line is the new value after the news.

| Day | Efficient market | Slow market |
|---|---|---|
| Before the news | 10,000 | 10,000 |
| Day-0 close | **11,000** | **10,300** |
| Day-1 close | 11,000 | 10,700 |
| Day-2 close | 11,000 | 11,000 |
| Return from buying at the day-0 close | **0.00%** | **6.80%** |

In the slow market, the investor who read the news and bought earns 11,000 ÷ 10,300 − 1 = 6.80%. That's an excess return from public information, so it's a counterexample to semi-strong efficiency. An event study gathers hundreds of real events to see whether the right-hand pattern (slowly catching up) shows up.

## Why it works

1. If the price has under-reflected some information, whoever sees it can buy and profit.
2. The more such people there are, the harder they buy, the faster the price rises, and the smaller the opportunity becomes.
3. So the more competitors a market has, the smaller and shorter-lived the leftover opportunities.
4. But if opportunities were exactly zero, nobody would gather information. Grossman & Stiglitz (1980) showed that as long as gathering information costs something, prices reflect information only **partly**, and the gap settles where it just pays for the cost of gathering.

::: assume
**Assumptions**: a model of the "normal" return (CAPM, say) is assumed to be right, and results are judged after trading costs. So any test checks market efficiency and that model at the same time (the joint hypothesis problem).

**Does real data agree?** Fama, Fisher, Jensen & Roll (1969) studied stock splits and reported results supporting the conclusion that prices adjust very quickly to new information. The paper became the starting point of the event-study method. On the other side, results where public information seems to earn excess returns (anomalies) have also been reported, such as momentum and long-term reversal, where past returns partly predict the next ones.

**Other explanations**: an anomaly could be ① real inefficiency, ② payment for a risk the normal-return model left out, ③ a lucky pick among many attempts, or ④ small enough to vanish after costs. Telling them apart means subtracting costs, replicating in other countries and periods, and checking performance after publication.
:::

## Where it breaks

- **It doesn't mean "prices are always right"**: the hypothesis doesn't say prices are never wrong; it says the errors are **hard to know in advance and exploit consistently**. Bubbles and crashes need not contradict it if their timing can't be called ahead.
- **Markets differ in degree**: inefficiencies can last longer in thinly traded stocks that few analysts follow than in big stocks where many participants spread information fast.
- **The strong form breaks easily**: you can profit from inside information, which is also why insider trading is banned by law.

## Compared with

:::: compare
::: col
**Efficient market hypothesis**

If someone makes a mistake, others soon fix it by chasing the arbitrage profit. So price errors are small and brief.
:::
::: col
**Behavioral finance**

People's mistakes can pile up in one direction, and fixing them costs money and risk, so errors can persist.
:::
::::

The two views read the same anomaly data in different ways.

## Check yourself

::: check
In the picture, why is the 6.80% earned by buying at the slow market's day-0 close a counterexample to semi-strong efficiency?

The investor bought after seeing public information (the announcement) and still earned an excess return while the price was slow to absorb it. The semi-strong form says public information can't earn excess returns.
:::

::: check
Explain why, because of the joint hypothesis problem, one anomaly isn't enough to declare "the market is inefficient".

An excess return is the actual return minus the normal return the model predicts. If the model left out some risk, payment for that risk can look like an excess return.
:::

::: check
Without looking, restate Grossman & Stiglitz (1980) in three sentences.

If prices fully reflected all information, gathering information would earn nothing. Then nobody would pay to gather it, and prices couldn't reflect it. So in equilibrium, just enough inefficiency remains to pay for the cost of gathering information.
:::
