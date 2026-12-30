---
{
  "title": "Ordering coffee",
  "summary": "Picking a size, changing the milk or adding a shot, and giving your name at a busy counter"
}
---
## Why bother?

There is a long line behind you. The barista says quickly, "Hi, what can I get started for you?" You know every word, and still your mind goes blank. You get out "Americano", and more questions come. "Hot or iced? What size? For here or to go? Room for cream?"

The words are not the hard part. **The questions come in small pieces, one after another.** But they are always the same questions. Say the size, the temperature and the drink in one line, and half of them never come.

## Names first

- **Can I get a …?**: how an order begins. Everything you want goes after it.
- **iced**: with ice in it. It ends in a *d*.
- **shot**: one pull of espresso. One more is *an extra shot* (샷 추가).
- **light / extra / no**: less, more, none. Put them before *ice*, *foam* or *syrup*.
- **room**: empty space at the top of the cup, for milk or cream.

## Step by step

Yuna, a made-up person, is ordering at Starbucks.

::: sketch
```json
{"kind": "frames", "caption": "Yuna's coffee: from the counter to the cup", "width": 480, "height": 244, "frames": [{"title": "one line", "note": "**Size → temperature → drink.** Do not lose the **d** in iced.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "order", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "changes", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "name", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "pick-up", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Hi, can I get a grande", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "iced latte, please?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the barista does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Notes size, temperature and drink at once.", "tone": "ink", "size": 17}], "guess": {"ask": "Yuna would like oat milk instead. Which line?", "choices": ["Change milk to oat.", "With oat milk, please.", "I hate milk."], "answer": ["With oat milk, please."]}}, {"title": "another milk", "note": "**Do that with …** changes the drink you just named.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "order", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "changes", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "name", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "pick-up", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could you do that with oat milk?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the barista does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Sure, no problem.”", "tone": "ink", "size": 17}], "guess": {"ask": "How do you ask for one more shot of espresso?", "choices": ["service shot", "one more gun", "an extra shot"], "answer": ["an extra shot"]}}, {"title": "shot and ice", "note": "**Extra** is more, **light** is less. They work for foam and syrup too.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "order", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "changes", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "name", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "pick-up", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "And an extra shot,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "with light ice, please.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the barista does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Writes two more things on the cup.", "tone": "ink", "size": 17}]}, {"title": "that's all", "note": "**That's it** means nothing more. The questions stop here.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "order", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "changes", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "name", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "pick-up", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "That's it. To go, please.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the barista does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Can I get a name for that?”", "tone": "ink", "size": 17}]}, {"title": "the name", "note": "They ask so that they can call you. Spelling it out helps.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "order", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "changes", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "name", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "pick-up", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It's Yuna. Y, U, N, A.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the barista does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Writes it on the cup.", "tone": "ink", "size": 17}], "guess": {"ask": "Yuna ordered iced, and a hot one comes. Which line is best?", "choices": ["You made it wrong.", "I ordered an iced one.", "Hot is no."], "answer": ["I ordered an iced one."]}}, {"title": "it came hot", "note": "Say **what you ordered**, not who made the mistake.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "order", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "changes", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "name", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "pick-up", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Sorry, I think this one's hot.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "I ordered an iced one.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the barista does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Oh, sorry about that!” Makes it again.", "tone": "ink", "size": 17}]}]}
```
:::

The first line is the longest, and each one after it is shorter. **Size + temperature + drink** came first, and then the changes, one at a time.

Here are the cup sizes, and the words you need at the counter.

::: sketch
```json
{"kind": "frames", "caption": "Cup sizes, and what comes with them", "width": 480, "height": 308, "frames": [{"title": "small", "note": "It differs from shop to shop, but **12 ounces** (355 ml) is common. Some call it a tall.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "red"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "red", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "small", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Can I get a small latte?", "tone": "blue", "size": 20}]}, {"title": "medium", "note": "About **16 ounces**. At Starbucks it is a grande.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "red"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "red", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "medium", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "A medium, please.", "tone": "blue", "size": 20}], "guess": {"ask": "You forget the shop's own name for the big cup. What works?", "choices": ["large", "long", "high"], "answer": ["large"]}}, {"title": "large", "note": "About **20 ounces**. At Starbucks it is a venti, but large works everywhere.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "red"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "red", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "large", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Make it a large, please.", "tone": "blue", "size": 20}]}, {"title": "lid", "note": "The **cover** of a cup to go.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "red"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "lid", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Could I get a lid?", "tone": "blue", "size": 20}], "guess": {"ask": "The cup is hot. What goes around it?", "choices": ["a belt", "a sleeve", "a scarf"], "answer": ["a sleeve"]}}, {"title": "sleeve", "note": "The same word as on a shirt. A **cup holder** is the place for a cup in a car.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "red"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "sleeve", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Can I have a sleeve?", "tone": "blue", "size": 20}]}, {"title": "straw", "note": "**Straw** was first the dry stem of a plant.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "red", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "straw", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Where are the straws?", "tone": "blue", "size": 20}]}]}
```
:::

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **latte** (라떼) | **LAH**-tay [ˈlɑˌteɪ] | A hot latte, please. |
| **vanilla** (바닐라) | vuh-**NIL**-uh [vəˈnɪlə] | With vanilla syrup? |
| **Americano** (아메리카노) | uh-mair-i-**KAH**-noh [əˌmɛrɪˈkɑnoʊ] | One iced Americano. |
| **decaf** (디카페인) | **DEE**-kaf [ˈdikæf] | Is this decaf? |
| **oat** (귀리 oat milk) | **OHT** [oʊt] | Can I get oat milk? |
| **pastry** (빵, 페이스트리) | **PAY**-stree [ˈpeɪstri] | Any pastries left? |
| **for here or to go** (드시고 가세요, 가져가세요?) | fer-**HEER**-er-tuh-**GOH** | Is that for here or to go? |
| **can I get a** (… 주세요) | kuh-ny-**GED**-uh | Can I get a small coffee? |

## Lines to choose from

### Size and drink

| You want to say | Say this | How it feels |
|---|---|---|
| A tall iced americano (아이스 아메리카노 톨이요) | Can I get a tall iced americano, please? | Size, temperature, drink |
| A hot one (따뜻한 걸로요) | Hot, please. | Answers "Hot or iced?" |
| Ordinary coffee (그냥 커피 주세요) | Just a regular coffee, please. / A drip coffee, please. | Brewed coffee, not an espresso drink |
| No caffeine (카페인 없는 걸로요) | Can I get that decaf? | *Decaf* is short for *decaffeinated* |
| Asking for ideas (뭐가 맛있어요?) | What do you recommend? / What's good here? | The second is more casual |

Starbucks has its own size names. A **Tall** is 12 fluid ounces (about 355 ml) and a **Grande** is 16 (about 473 ml). A **Venti** is 20 when hot (about 591 ml) and 24 when cold (about 710 ml), which leaves space for ice. Elsewhere, *small, medium, large* will do.

### Changes

| You want to say | Say this | How it feels |
|---|---|---|
| Another milk (우유를 귀리 우유로요) | With oat milk, please. / Could you do that with oat milk? | Add it at the end, or ask on its own |
| One more shot (샷 하나 추가요) | Can I add an extra shot? | It may cost more |
| Less ice (얼음 조금만요) | Light ice, please. | For none at all, *no ice* |
| Less sweet (덜 달게 해 주세요) | Half the syrup, please. / Can you make it less sweet? | The first is clearer |
| No whipped cream (휘핑크림 빼고요) | No whip, please. | *Whip* is short for *whipped cream* |

### Picking it up and sitting down

| You want to say | Say this | How it feels |
|---|---|---|
| Wrong drink (이거 제 거 아닌 것 같아요) | Sorry, I think I ordered an iced one. | Say what you ordered |
| Some water (물 한 잔 주실 수 있어요?) | Could I get a cup of water, please? | Many cafés give it for free |
| Wi-Fi (와이파이 비밀번호가 뭐예요?) | What's the Wi-Fi password? | Sometimes it is on the receipt |
| A free chair (이 의자 써도 돼요?) | Is anyone using this chair? | If it is free, the answer is *no* |

## How people really do it

- **Everything in one line.** Regulars say "Can I get a grande iced latte with oat milk, to go?" Size → temperature → drink → changes → to go. In that order, there is almost nothing left to ask.
- ***Medium* works everywhere.** If *grande* will not come to you at Starbucks, say "medium". Plenty of native speakers do.
- **Some people have a coffee name.** If yours is hard to catch over the noise, "It's Sam" is fine. It is less a lie than a number on a buzzer.
- **The tip screen is a choice.** In a US survey only about a quarter of people said they always or often tip at a coffee shop. Pressing *No tip* is not rude.

## Where it breaks

- **It is *iced* americano, not *ice* americano.** The *d* is only hard to hear.
- **"Room for cream?" is not about a room.** It asks whether to leave space in the cup. If you drink it black: "No room, thanks."
- **At the counter, *to go* rather than *take out*.** *Takeout* is the name for food you carry away. In the US "To go, please" is understood at once. In Britain it is *takeaway*.
- **"I can help whoever's next" may mean you.** If you are at the front of the line, step up.

::: edge
With a milk or nut allergy, changing the milk is not enough. Use the word: "I'm **allergic** to milk, so could you use a clean pitcher?" That turns a preference into a safety matter.
:::

## Check yourself

Cover the English, look only at the situation, and say your line out loud.

::: check
A grande iced latte, and you are leaving with it (아이스 라테 그란데, 가져갈게요).

Can I get a grande iced latte to go, please? In another café, *medium* instead of *grande*.
:::

::: check
You want only a little ice and one more shot.

Light ice and an extra shot, please. *And* is all you need between them.
:::

::: check
"Room for cream?" You drink it black.

No room, thanks. It means they can fill the cup.
:::

::: check
Without looking: your usual drink in one line. Size, temperature, drink, one change, and whether you are taking it away.

For example: Can I get a large iced americano with an extra shot, to go? Once the line comes in one breath, a long queue behind you stops mattering.
:::
