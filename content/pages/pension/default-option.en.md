---
{
  "title": "Pre-designated default option",
  "summary": "If a DC or IRP member does not choose an investment, the money is automatically invested in an approved option chosen in advance."
}
---
## Why bother?

Your retirement pension deposit matured, and you were too busy to choose anything. Where is that money now, and what is it doing?

In a DC plan or an IRP, the member has to choose the investments. But many members never choose, or leave the money where it is after a deposit matures. The reasons given for the 2022 amendment named exactly this problem: DC balances sat mostly in capital-guaranteed products because members lacked expertise or interest, so returns were low. The pre-designated investment system (the default option) treats **not choosing as "an approved option chosen in advance" instead of "doing nothing"**. It took effect on 12 July 2022, and companies with existing DC plans had a year to add it to their plan rules (addendum art. 2).

## Names first

- **Pre-designated investment system (default option)**: when a member does not choose an investment, the balance is invested in a method designated in advance (Employee Retirement Benefit Security Act art. 2(15)).
- **Pre-designated option**: an investment method the pension provider got approved by the Minister of Employment and Labor after a review committee's prior review (art. 21-2(1), (2)).
- **Types**: principal-and-interest guaranteed, or, among fund types, ① ones that cut risk as a target date approaches (the target date fund, TDF, family), ② ones spread across assets and rebalanced periodically, ③ short-term money market types, ④ infrastructure investment types, and so on (art. 21-2(1)).
- **Risk grade**: one of the facts members must be told; Ministry material groups options under names such as "stable" and "neutral" (Enforcement Decree art. 13-2).

As an analogy, the default option is a restaurant's "dish of the day". If you don't order, you don't go hungry; the dish chosen in advance arrives, and you can order something else whenever you like.

## Step by step

Let's follow, week by week, how the balance of Lee Seoyun, a made-up DC member, moves into the default option.

| When | Event | State of the balance |
|---|---|---|
| Start | The company put a list of approved default options in its plan rules. Seoyun **picked one in advance** (art. 21-3(2)) | 3-year time deposit |
| Maturity | The deposit matures. Seoyun chooses no new investment | idle cash |
| Maturity + 4 weeks | The provider **notifies** her: "if you do not choose within 2 weeks, the default option will be used" (art. 21-3(3)2) | idle cash |
| Notice + 2 weeks | Still no choice → **automatic investment** in the option picked in advance starts (art. 21-3(4)) | default option |
| Any time after | If she wants, Seoyun chooses another investment herself (art. 21-3(5)) | the option she chose |

::: sketch
```json
{"caption": "If nothing is chosen after a deposit matures: a notice after 4 weeks, then the pre-chosen option 2 weeks later", "kind": "frames", "width": 700, "height": 420, "frames": [{"title": "before maturity", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Before maturity · one picked in advance", "tone": "red"}, {"id": "pk", "type": "text", "x": 24, "y": 66, "label": "default option picked in advance: option A", "size": 20}, {"id": "ax", "type": "line", "x": 30, "y": 300, "x2": 670, "y2": 300}, {"id": "tk0", "type": "line", "x": 75, "y": 290, "x2": 75, "y2": 310}, {"id": "tl0", "type": "text", "x": 35.4, "y": 334, "label": "maturity", "size": 18}, {"id": "tk4", "type": "line", "x": 355, "y": 290, "x2": 355, "y2": 310}, {"id": "tl4", "type": "text", "x": 322, "y": 334, "label": "4 weeks", "size": 18}, {"id": "tk6", "type": "line", "x": 495, "y": 290, "x2": 495, "y2": 310}, {"id": "tl6", "type": "text", "x": 462, "y": 334, "label": "6 weeks", "size": 18}, {"id": "tlz", "type": "text", "x": 567.8, "y": 334, "label": "after that", "size": 18}, {"id": "st", "type": "box", "x": 160, "y": 110, "w": 380, "h": 70, "label": "3-year time deposit", "size": 22}, {"id": "me", "type": "circle", "x": 48, "y": 300, "r": 12, "tone": "red", "fill": "solid"}, {"id": "lk", "type": "line", "x": 48, "y": 286, "x2": 350, "y2": 182, "tone": "red"}], "note": "Lee Seoyun, a made-up DC member, has her balance in a 3-year time deposit. The company's plan rules list the approved default options, and she ==picked option A== from that list in advance."}, {"title": "maturity", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Maturity · nothing chosen", "tone": "red"}, {"id": "st", "type": "box", "x": 160, "y": 110, "w": 380, "h": 70, "label": "idle cash (not invested)", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "me", "type": "circle", "x": 75, "y": 300, "r": 12, "tone": "red", "fill": "solid"}, {"id": "lk", "type": "line", "x": 75, "y": 286, "x2": 350, "y2": 182, "tone": "red"}], "note": "The deposit matures. Seoyun does not choose a new investment, so the money sits as **idle cash**.", "guess": {"ask": "How many weeks after maturity does the notice come?", "choices": ["2 weeks", "4 weeks", "6 weeks"], "answer": ["4 weeks"]}}, {"title": "notice at 4 weeks", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Maturity + 4 weeks · a notice", "tone": "red"}, {"id": "st", "type": "box", "x": 160, "y": 110, "w": 380, "h": 70, "label": "idle cash · notice sent", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "me", "type": "circle", "x": 355, "y": 300, "r": 12, "tone": "red", "fill": "solid"}, {"id": "lk", "type": "line", "x": 355, "y": 286, "x2": 350, "y2": 182, "tone": "red"}, {"id": "nt", "type": "text", "x": 24, "y": 384, "label": "choose within 2 weeks, or option A applies", "tone": "red", "size": 18}], "note": "When **4 weeks** pass after maturity with no choice, the pension provider tells her ==it will invest in option A if she does not choose within 2 weeks==.", "guess": {"ask": "If she does not choose within 2 weeks of the notice…", "choices": ["stays idle cash", "goes into option A"], "answer": ["goes into option A"]}}, {"title": "default at 6 weeks", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Notice + 2 weeks · default starts", "tone": "red"}, {"id": "st", "type": "box", "x": 160, "y": 110, "w": 380, "h": 70, "label": "auto-invested in option A", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "me", "type": "circle", "x": 495, "y": 300, "r": 12, "tone": "red", "fill": "solid"}, {"id": "lk", "type": "line", "x": 495, "y": 286, "x2": 350, "y2": 182, "tone": "red"}, {"id": "nt", "type": "text", "x": 24, "y": 384, "label": "choose within 2 weeks, or option A applies", "size": 18}], "note": "Two weeks after the notice there is still no choice. ==Six weeks== after maturity in all, the money is automatically invested in **option A**, the one she picked in advance."}, {"title": "switching", "remove": ["nt"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Any time after · she switches", "tone": "red"}, {"id": "st", "type": "box", "x": 160, "y": 110, "w": 380, "h": 70, "label": "option B, chosen by her", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "me", "type": "circle", "x": 615, "y": 300, "r": 12, "tone": "red", "fill": "solid"}, {"id": "lk", "type": "line", "x": 615, "y": 286, "x2": 350, "y2": 182, "tone": "red"}], "note": "The default is not the end. Whenever she wants, Seoyun can ==choose another option herself== (here, option B)."}]}
```
:::

The line at the bottom is time in weeks from maturity, and the red dot is now. The box above is the state of the balance at that moment. Yellow is money waiting uninvested; blue is money being invested.

When an existing product matures, 4 + 2 = 6 weeks pass before automatic investment starts. A member who first joins and chooses nothing also gets a notice (art. 21-3(3)1). The 6 weeks on this page are for the maturity case.

::: assume
The default option rests on the observation that people stay with whatever is set as the default. Madrian and Shea (2001) showed that when US 401(k) plans introduced automatic enrolment, participation rose sharply, and many people stayed at the default contribution rate and fund. Korean data also point to defaults shaping results. The Ministry of Employment and Labor and the Financial Supervisory Service (2026-05-20) reported that default-option balances were 53.3 trillion won at the end of 2025, with a return of 3.7%. The same release attributes the low return to the large share of the stable type (85.4%), run only in deposits and similar products, and gives returns of 10.8% for the neutral type and 13.7% for TDFs. Other readings are possible. Choosing the stable type may be a deliberate wish to avoid losing principal rather than inertia. And 2025 was a year when stock markets rose sharply, so the gap between stable and invested types is not this large every year.
:::

## Where it breaks

- **The money goes where you chose in advance.** The default option does not decide for you what to choose. If you picked the stable type in advance, the automatic investment is the stable type too.
- **If only fund types are picked**: a selection made only of fund types must include a target-date type (TDF family) or a diversified, rebalanced type (art. 21-3(2), proviso).
- **If the provider changes the product**: it must notify members within 7 days of the change being approved, and can switch to the new method 14 days after approval. Members can choose a different method (Enforcement Decree art. 13-4).
- **Where it applies**: DC plans and IRPs (art. 24(4) applies it to IRPs). In a DB plan the company invests, and pension savings accounts fall outside the pension act, so neither is covered.
- **A principal-guaranteed product can be a default option too.** "Default option = an investment fund" is not true.

## Check yourself

::: check
Why can someone under the default option still earn a low return? Explain it in your own words.

Because the money goes into the option the member picked in advance. If they picked a principal-guaranteed or stable option, the automatic investment is that option. At the end of 2025, 85.4% of default-option balances were in the stable type.
:::

::: check
A member does nothing after a deposit matures. After how many weeks does automatic investment start? Give the steps in order.

Four weeks after maturity the provider sends a notice (art. 21-3(3)2), and if nothing is chosen within 2 weeks of the notice, the default option is used (art. 21-3(4)). Six weeks in all.
:::

::: check
Redraw it without looking. Draw a time line on paper and mark maturity, the notice, automatic investment and switching, in order.

Maturity (week 0) → notice (week 4) → automatic investment in the option picked in advance (week 6) → any time after, the member can choose another option.
:::
