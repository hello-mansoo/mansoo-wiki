---
{
  "title": "Units in English",
  "summary": "Inches, feet, miles, pounds, ounces, gallons and Fahrenheit: how to say them, and how to convert in your head"
}
---
## Why bother?

An American weather app shows 90°. The café says 12 oz, a road sign says Exit 2 miles, and someone tells you they are five-seven. You know the words, but **no size comes to mind**.

Your phone can do the exact conversion. For a conversation you need two things: to **read them aloud**, and to know **roughly how much** it is.

## Names first

- **inch (in, ″)**, **foot / feet (ft, ′)**: length. Twelve inches make a foot.
- **mile (mi)**: distance on roads and runs, about 1.6 km.
- **pound (lb)**, **ounce (oz)**: weight. Sixteen ounces make a pound. It is written *lb* and read *pound*.
- **fluid ounce (fl oz)**, **cup**, **gallon (gal)**: volume. The *oz* on a drink is a volume and not a weight.
- **Fahrenheit (°F)**, **Celsius (°C)**: two ways to count temperature (화씨, 섭씨).

## Step by step

Give each unit an object to think of. Objects stay longer than numbers do.

::: sketch
```json
{"kind": "frames", "caption": "One object for each unit", "width": 480, "height": 300, "frames": [{"title": "length: inches and feet", "note": "A thumb is about **one inch** wide. Twelve of them make **a foot**.", "add": [{"id": "ru", "type": "box", "x": 40, "y": 96, "w": 384, "h": 44, "tone": "yellow"}, {"id": "m1", "type": "line", "x": 72, "y": 96, "x2": 72, "y2": 118, "tone": "ink"}, {"id": "m2", "type": "line", "x": 104, "y": 96, "x2": 104, "y2": 118, "tone": "ink"}, {"id": "m3", "type": "line", "x": 136, "y": 96, "x2": 136, "y2": 128, "tone": "ink"}, {"id": "m4", "type": "line", "x": 168, "y": 96, "x2": 168, "y2": 118, "tone": "ink"}, {"id": "m5", "type": "line", "x": 200, "y": 96, "x2": 200, "y2": 118, "tone": "ink"}, {"id": "m6", "type": "line", "x": 232, "y": 96, "x2": 232, "y2": 128, "tone": "ink"}, {"id": "m7", "type": "line", "x": 264, "y": 96, "x2": 264, "y2": 118, "tone": "ink"}, {"id": "m8", "type": "line", "x": 296, "y": 96, "x2": 296, "y2": 118, "tone": "ink"}, {"id": "m9", "type": "line", "x": 328, "y": 96, "x2": 328, "y2": 128, "tone": "ink"}, {"id": "m10", "type": "line", "x": 360, "y": 96, "x2": 360, "y2": 118, "tone": "ink"}, {"id": "m11", "type": "line", "x": 392, "y": 96, "x2": 392, "y2": 118, "tone": "ink"}, {"id": "one", "type": "box", "x": 40, "y": 96, "w": 32, "h": 44, "tone": "red"}, {"id": "oi", "type": "text", "x": 30, "y": 84, "label": "1 inch", "tone": "red", "size": 16}, {"id": "of", "type": "text", "x": 200, "y": 170, "label": "12 inches = 1 foot", "tone": "ink", "size": 18}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "It's twelve inches long.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "About 30.5 cm.", "tone": "ink", "size": 17}], "guess": {"ask": "How do you say a height of 5′7″?", "choices": ["five point seven", "five seven", "fifty-seven"], "answer": ["five seven"]}}, {"title": "height", "note": "For height, read just the two numbers: **five seven**.", "remove": ["ru", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "one", "oi", "of"], "add": [{"id": "head", "type": "circle", "x": 120, "y": 50, "r": 18, "tone": "ink"}, {"id": "bodyl", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 150, "tone": "ink"}, {"id": "arm", "type": "line", "x": 92, "y": 96, "x2": 148, "y2": 96, "tone": "ink"}, {"id": "leg1", "type": "line", "x": 120, "y": 150, "x2": 98, "y2": 214, "tone": "ink"}, {"id": "leg2", "type": "line", "x": 120, "y": 150, "x2": 142, "y2": 214, "tone": "ink"}, {"id": "hl", "type": "line", "x": 190, "y": 32, "x2": 190, "y2": 214, "tone": "red"}, {"id": "h1", "type": "line", "x": 180, "y": 32, "x2": 200, "y2": 32, "tone": "red"}, {"id": "h2", "type": "line", "x": 180, "y": 214, "x2": 200, "y2": 214, "tone": "red"}, {"id": "ht", "type": "text", "x": 214, "y": 116, "label": "5′7″", "tone": "red", "size": 32}, {"id": "hc", "type": "text", "x": 214, "y": 150, "label": "about 170 cm", "tone": "ink", "size": 18}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "I'm five seven.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "Five feet and seven inches.", "tone": "ink", "size": 17}]}, {"title": "volume: from a can to a gallon", "note": "A can holds **12 ounces**. Milk jugs and gas pumps count in **gallons**.", "remove": ["head", "bodyl", "arm", "leg1", "leg2", "hl", "h1", "h2", "ht", "hc"], "add": [{"id": "can", "type": "box", "x": 40, "y": 108, "w": 52, "h": 84, "tone": "blue"}, {"id": "cant", "type": "text", "x": 34, "y": 96, "label": "12 oz", "tone": "blue", "size": 16}, {"id": "canm", "type": "text", "x": 34, "y": 214, "label": "355 ml", "tone": "gray", "size": 15}, {"id": "jug", "type": "box", "x": 180, "y": 40, "w": 120, "h": 152, "tone": "red"}, {"id": "neck", "type": "box", "x": 222, "y": 20, "w": 36, "h": 20, "tone": "red"}, {"id": "jugt", "type": "text", "x": 196, "y": 120, "label": "1 gallon", "tone": "red", "size": 18}, {"id": "jugm", "type": "text", "x": 206, "y": 214, "label": "3.8 L", "tone": "gray", "size": 15}, {"id": "rat", "type": "text", "x": 320, "y": 110, "label": "nearly 11 cans", "tone": "ink", "size": 17}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "Twelve ounces, please.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "One can, or a small coffee.", "tone": "ink", "size": 17}]}, {"title": "weight: pounds and ounces", "note": "**A pound** is a little less than 500 g. Written lb, read pound.", "remove": ["can", "cant", "canm", "jug", "neck", "jugt", "jugm", "rat"], "add": [{"id": "ham", "type": "box", "x": 50, "y": 74, "w": 110, "h": 60, "label": "1 lb", "tone": "red"}, {"id": "hamt", "type": "text", "x": 54, "y": 164, "label": "about 454 g", "tone": "gray", "size": 16}, {"id": "oz00", "type": "box", "x": 230, "y": 44, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz01", "type": "box", "x": 274, "y": 44, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz02", "type": "box", "x": 318, "y": 44, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz03", "type": "box", "x": 362, "y": 44, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz10", "type": "box", "x": 230, "y": 80, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz11", "type": "box", "x": 274, "y": 80, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz12", "type": "box", "x": 318, "y": 80, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz13", "type": "box", "x": 362, "y": 80, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz20", "type": "box", "x": 230, "y": 116, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz21", "type": "box", "x": 274, "y": 116, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz22", "type": "box", "x": 318, "y": 116, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz23", "type": "box", "x": 362, "y": 116, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz30", "type": "box", "x": 230, "y": 152, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz31", "type": "box", "x": 274, "y": 152, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz32", "type": "box", "x": 318, "y": 152, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz33", "type": "box", "x": 362, "y": 152, "w": 38, "h": 30, "tone": "yellow"}, {"id": "ozt", "type": "text", "x": 230, "y": 212, "label": "16 ounces", "tone": "ink", "size": 17}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "Half a pound of ham, please.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "About 227 g.", "tone": "ink", "size": 17}], "guess": {"ask": "About how many km are 2 miles?", "choices": ["1.2 km", "3.2 km", "6 km"], "answer": ["3.2 km"]}}, {"title": "distance: miles", "note": "A mile is about **1.6 km**. Add half, and a little more.", "remove": ["ham", "hamt", "oz00", "oz01", "oz02", "oz03", "oz10", "oz11", "oz12", "oz13", "oz20", "oz21", "oz22", "oz23", "oz30", "oz31", "oz32", "oz33", "ozt"], "add": [{"id": "rd", "type": "line", "x": 24, "y": 170, "x2": 456, "y2": 170, "tone": "gray"}, {"id": "sign", "type": "box", "x": 60, "y": 60, "w": 150, "h": 66, "label": "EXIT 2 MILES", "tone": "ink", "size": 16}, {"id": "post", "type": "line", "x": 135, "y": 126, "x2": 135, "y2": 170, "tone": "gray"}, {"id": "mi", "type": "line", "x": 250, "y": 150, "x2": 440, "y2": 150, "tone": "red"}, {"id": "mit", "type": "text", "x": 262, "y": 138, "label": "2 miles = 3.2 km", "tone": "red", "size": 17}, {"id": "mph", "type": "text", "x": 262, "y": 206, "label": "65 mph = 105 km/h", "tone": "ink", "size": 17}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "It's two miles away.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "A little over 3 km.", "tone": "ink", "size": 17}], "guess": {"ask": "What kind of day is 90°F?", "choices": ["boiling water", "a hot summer day", "a chilly day"], "answer": ["a hot summer day"]}}, {"title": "temperature: Fahrenheit", "note": "**Take away 30 and halve it** to get near Celsius. For weather only.", "remove": ["rd", "sign", "post", "mi", "mit", "mph"], "add": [{"id": "tube", "type": "box", "x": 210, "y": 30, "w": 30, "h": 190, "tone": "ink"}, {"id": "fh", "type": "text", "x": 150, "y": 24, "label": "°F", "tone": "red", "size": 18}, {"id": "ch", "type": "text", "x": 262, "y": 24, "label": "°C", "tone": "blue", "size": 18}, {"id": "t32", "type": "line", "x": 204, "y": 190, "x2": 246, "y2": 190, "tone": "gray"}, {"id": "f32", "type": "text", "x": 160, "y": 196, "label": "32", "tone": "red", "size": 17}, {"id": "c32", "type": "text", "x": 262, "y": 196, "label": "0", "tone": "blue", "size": 17}, {"id": "w32", "type": "text", "x": 316, "y": 196, "label": "freezing", "tone": "ink", "size": 16}, {"id": "t50", "type": "line", "x": 204, "y": 156, "x2": 246, "y2": 156, "tone": "gray"}, {"id": "f50", "type": "text", "x": 160, "y": 162, "label": "50", "tone": "red", "size": 17}, {"id": "c50", "type": "text", "x": 262, "y": 162, "label": "10", "tone": "blue", "size": 17}, {"id": "w50", "type": "text", "x": 316, "y": 162, "label": "chilly", "tone": "ink", "size": 16}, {"id": "t72", "type": "line", "x": 204, "y": 116, "x2": 246, "y2": 116, "tone": "gray"}, {"id": "f72", "type": "text", "x": 160, "y": 122, "label": "72", "tone": "red", "size": 17}, {"id": "c72", "type": "text", "x": 262, "y": 122, "label": "22", "tone": "blue", "size": 17}, {"id": "w72", "type": "text", "x": 316, "y": 122, "label": "just right", "tone": "ink", "size": 16}, {"id": "t90", "type": "line", "x": 204, "y": 82, "x2": 246, "y2": 82, "tone": "gray"}, {"id": "f90", "type": "text", "x": 160, "y": 88, "label": "90", "tone": "red", "size": 17}, {"id": "c90", "type": "text", "x": 262, "y": 88, "label": "32", "tone": "blue", "size": 17}, {"id": "w90", "type": "text", "x": 316, "y": 88, "label": "hot", "tone": "ink", "size": 16}, {"id": "t100", "type": "line", "x": 204, "y": 64, "x2": 246, "y2": 64, "tone": "gray"}, {"id": "f100", "type": "text", "x": 160, "y": 70, "label": "100", "tone": "red", "size": 17}, {"id": "c100", "type": "text", "x": 262, "y": 70, "label": "38", "tone": "blue", "size": 17}, {"id": "w100", "type": "text", "x": 316, "y": 70, "label": "very hot", "tone": "ink", "size": 16}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "It's in the seventies.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "Somewhere between 21 and 26°C.", "tone": "ink", "size": 17}]}]}
```
:::

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **ounce** (온스) | **OWNS** [aʊns] | It's a twelve-ounce can. |
| **pound** (파운드) | **POWND** [paʊnd] | I lost five pounds. |
| **gallon** (갤런) | **GAL**-uhn [ˈɡælən] | We need a gallon of milk. |
| **mile** (마일) | **MYL** [maɪl] | I ran three miles. |
| **Fahrenheit** (화씨) | **FAIR**-uhn-hyt [ˈfɛrənˌhaɪt] | Is that in Fahrenheit? |
| **Celsius** (섭씨) | **SEL**-see-uhs [ˈsɛlsiəs] | It's 20 degrees Celsius. |
| **temperature** (온도, 체온) | **TEM**-pruh-cher [ˈtɛmprətʃər] | What's the temperature? |
| **five foot seven** (5피트 7인치) | fyv-fuut-**SEV**-un | She's five foot seven. |

## Lines to choose from

### Height, weight, distance

| Written | Read | How much is it? |
|---|---|---|
| 5′7″ | five seven / five foot seven | About 170 cm. Just "I'm five seven" |
| 6′ | six feet / six foot | About 183 cm. For height, *foot* is common, too |
| 150 lb | a hundred and fifty pounds | About 68 kg |
| 1/4 lb | a quarter pound | About 113 g. You see it on burgers |
| 2 mi | two miles | About 3.2 km |
| 65 mph | sixty-five miles an hour | About 105 km/h |
| 13-inch laptop | a thirteen-inch laptop | A screen of about 33 cm. Before a noun, *inch* has no plural |
| 1,000 sq ft | a thousand square feet | About 93 ㎡ (28평) |

### Eating, drinking, filling up

| Written | Read | How much is it? |
|---|---|---|
| 12 fl oz | twelve ounces | About 355 ml. One can of soda |
| 16 fl oz | sixteen ounces | About 473 ml, which is one US pint |
| 1 cup | a cup / one cup | In a recipe, about 237 ml |
| 1 gal | a gallon | About 3.8 L. A big jug of milk |
| 30 mpg | thirty miles per gallon | About 12.8 km/L |
| half a pound of ham | half a pound of ham | About 227 g. For ham and cheese at the counter |

### Temperature

| Written | Read | What it feels like |
|---|---|---|
| 32°F | thirty-two degrees | 0°C. Water freezes |
| 50°F | fifty | 10°C. You want a jacket |
| 72°F | seventy-two | About 22°C. A pleasant room |
| 90°F | ninety / in the nineties | About 32°C. Hot |
| 98.6°F | ninety-eight point six | 37°C. The usual figure for body temperature |
| 350°F | three fifty | About 177°C. The most common oven setting |

### Asking about size

| You want to say | Say this | How it feels |
|---|---|---|
| Height (키가 얼마예요?) | How tall are you? | The answer: I'm five seven |
| Distance (얼마나 멀어요?) | How far is it? | People answer in miles or in minutes |
| In your own unit (섭씨로 몇 도예요?) | What's that in Celsius? | *In* changes the unit |
| Saying yours (저는 킬로그램으로 말해요) | I use kilograms. That's about 60 kilos. | *Kilos* is the short form |
| Roughly (대충 …쯤이요) | It's about ten miles. / roughly ten miles | It does not have to be exact |

## Converting in your head

- **Miles to kilometers**: add half, and a little more. Ten miles are 10 + 5 + 1 = 16 km.
- **Pounds to kilograms**: take half, then take off 10%. 150 → 75 → about 68.
- **Fahrenheit to Celsius**: take away 30, then halve. 90°F → 60 → 30. The exact value is 32.2, so it is a little off. That is fine for the weather, but not for a fever.
- **Feet to meters**: divide by 3. Thirty feet are about 10 m, or 9.1 m to be exact.

The exact formula is °C = (°F − 32) × 5 ÷ 9.

## How people really do it

- **They leave the unit out.** Height is "five seven", temperature "It's in the seventies", speed "I was doing sixty". Everybody knows what is meant, so only the number stays.
- **They answer distance with time.** To "How far is it?" comes "About ten minutes". Ask back: "Walking or driving?"
- ***A ton of* and *miles better* are not units.** They mean "a lot of" and "much better". "I have a ton of work."

## Where it breaks

- **The same name can have two sizes.** A British gallon is about 4.55 L, and an American one 3.79 L. British pints are bigger as well.
- **Britain mixes them.** Celsius for the weather, miles on the road, and *stone* for body weight, which is 14 pounds or about 6.35 kg.
- **Not *five feets*.** One is a *foot*, and from two on it is *feet*. In front of a noun it stays *foot*: "a six-foot table".
- **There are two ounces.** One is a weight, about 28 g, and the other a volume, about 30 ml. With drinks it is the volume, with meat and letters the weight.

::: edge
Never estimate a dose of medicine. Read the mg and ml on the bottle as they are, and ask the pharmacist if you are not sure. The same goes for body temperature. "It's 100.4" is 38.0°C, and you say it with the digit after the point.
:::

## Check yourself

::: check
A form says 5′4″ and 150 lb. Read it, and guess the size.

Five four, a hundred and fifty pounds. About 163 cm and 68 kg.
:::

::: check
The weather app shows 86°F. About how much is it in Celsius?

Take away 30, which leaves 56, and half of that is 28. The exact value is 30°C. You know at once that it is hot.
:::

::: check
A sign says "Next gas 30 miles". How many kilometers?

30 + 15 + 3 = about 48 km. There is no gas station for a long while, so fill up now.
:::

::: check
Without looking: tell an American your height, the way to work and today's temperature.

I'm five nine. It's about six miles to work. It's in the forties today. When you are guessing, add *about* or *around*.
:::
