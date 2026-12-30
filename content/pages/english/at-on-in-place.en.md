---
{
  "title": "At, on, in: place",
  "summary": "A point takes at, a surface or line takes on, an inside takes in. Many scenes, and the picture behind each"
}
---
## Why bother?

You want to text a friend that you are at the station. Or is it *in* the station? Many languages have one ending for both (역에), so if the rule does not come to mind, you guess.

Here is the good news: both are right. What changes is **the picture**. *At the station* is a dot on a map. *In the station* is the inside of a building. These three words do not belong to places. They tell people **how you are looking at the place**.

## Names first

- **at = a point**: a dot on the map. Meeting places, stops, addresses.
- **on = touching a surface or a line**: a desk, a wall, a floor, a street, a river.
- **in = inside something**: a room, a box, a city, a country.
- **preposition**: a short word before a noun that shows place or relation (전치사).

## Where we start

We will look for Jiu, a made-up person, and come closer each time, from the whole city down to the top of a desk. Each time, ask: **a point, a surface, or an inside?**

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "Looking for Jiu: the word changes as we come closer", "width": 480, "height": 314, "frames": [{"title": "the city", "note": "A city is a wide **inside** with borders.", "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "city", "type": "text", "x": 40, "y": 48, "label": "Seoul", "tone": "red", "size": 18}, {"id": "me", "type": "circle", "x": 250, "y": 130, "r": 9, "tone": "red", "fill": "solid"}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "in", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "I'm in Seoul.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "inside the borders of a city", "tone": "ink", "size": 17}], "guess": {"ask": "Closer now, to a street. ___ Main Street", "choices": ["in", "on", "at"], "answer": ["on"]}}, {"title": "the street", "note": "A street is a **line**. Whatever sits beside it is on it.", "remove": ["city", "me"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "road", "type": "line", "x": 24, "y": 140, "x2": 456, "y2": 140, "tone": "red"}, {"id": "rname", "type": "text", "x": 40, "y": 128, "label": "Main Street", "tone": "red", "size": 16}, {"id": "shop1", "type": "box", "x": 170, "y": 84, "w": 60, "h": 50, "tone": "gray"}, {"id": "shop2", "type": "box", "x": 260, "y": 84, "w": 60, "h": 50, "tone": "red"}, {"id": "shop3", "type": "box", "x": 350, "y": 84, "w": 60, "h": 50, "tone": "gray"}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "on", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "It's on Main Street.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "beside a line, the street", "tone": "ink", "size": 17}], "guess": {"ask": "Now with a number. ___ 12 Main Street", "choices": ["at", "on", "in"], "answer": ["at"]}}, {"title": "the address", "note": "With a number it becomes a **point**. So are at the station and at work.", "remove": ["road", "rname", "shop1", "shop2", "shop3"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "r1", "type": "line", "x": 24, "y": 170, "x2": 456, "y2": 170, "tone": "gray"}, {"id": "r2", "type": "line", "x": 300, "y": 20, "x2": 300, "y2": 220, "tone": "gray"}, {"id": "dot", "type": "circle", "x": 220, "y": 120, "r": 10, "tone": "red", "fill": "solid"}, {"id": "dn", "type": "text", "x": 126, "y": 98, "label": "12 Main Street", "tone": "red", "size": 16}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "at", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "I'm at 12 Main Street.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "one dot on the map", "tone": "ink", "size": 17}]}, {"title": "the room", "note": "The point has opened, and we are **inside**.", "remove": ["r1", "r2", "dot", "dn"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "bld", "type": "box", "x": 120, "y": 40, "w": 240, "h": 160, "tone": "red"}, {"id": "me2", "type": "circle", "x": 240, "y": 110, "r": 14, "tone": "blue", "fill": "solid"}, {"id": "room", "type": "text", "x": 134, "y": 184, "label": "office", "tone": "gray", "size": 15}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "in", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "I'm in my office.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "inside four walls", "tone": "ink", "size": 17}], "guess": {"ask": "The cup touches the desk. ___ the desk", "choices": ["in", "at", "on"], "answer": ["on"]}}, {"title": "the desk", "note": "The cup touches a **surface**. Hanging on a wall is on, too.", "remove": ["bld", "me2", "room"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "desk", "type": "box", "x": 120, "y": 130, "w": 240, "h": 16, "tone": "red", "fill": "solid"}, {"id": "leg1", "type": "line", "x": 140, "y": 146, "x2": 140, "y2": 206, "tone": "gray"}, {"id": "leg2", "type": "line", "x": 340, "y": 146, "x2": 340, "y2": 206, "tone": "gray"}, {"id": "cup", "type": "box", "x": 220, "y": 98, "w": 34, "h": 32, "tone": "blue"}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "on", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "My coffee is on the desk.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "touching a surface", "tone": "ink", "size": 17}], "guess": {"ask": "You are riding a bus. ___ the bus", "choices": ["on", "in", "at"], "answer": ["on"]}}, {"title": "vehicles", "note": "Buses, trains and planes take **on**. Cars and taxis take **in**.", "remove": ["desk", "leg1", "leg2", "cup", "say"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "bus", "type": "box", "x": 60, "y": 70, "w": 210, "h": 96, "tone": "red"}, {"id": "bw1", "type": "circle", "x": 110, "y": 176, "r": 14, "tone": "gray"}, {"id": "bw2", "type": "circle", "x": 220, "y": 176, "r": 14, "tone": "gray"}, {"id": "bt", "type": "text", "x": 130, "y": 124, "label": "on the bus", "tone": "red", "size": 16}, {"id": "car", "type": "box", "x": 320, "y": 116, "w": 110, "h": 50, "tone": "blue"}, {"id": "cw1", "type": "circle", "x": 346, "y": 176, "r": 12, "tone": "gray"}, {"id": "cw2", "type": "circle", "x": 404, "y": 176, "r": 12, "tone": "gray"}, {"id": "ct", "type": "text", "x": 336, "y": 146, "label": "in the car", "tone": "blue", "size": 16}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "on / in", "tone": "red", "size": 30}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "walk around: on. only sit: in", "tone": "ink", "size": 17}]}]}
```
:::

It was the same person all along, and yet the word went in → on → at → in → on as we moved closer. The place did not choose the preposition. **The way of looking** did.

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **corner** (모퉁이, 구석) | **KOR**-ner [ˈkɔrnər] | It's on the corner. |
| **floor** (층, 바닥) | **FLOR** [flɔr] | My office is on the fifth floor. |
| **address** (주소) | uh-**DRES** [əˈdrɛs] | What's your address? |
| **hospital** (병원) | **HAH**-spi-duhl [ˈhɑˌspɪtəl] | She works at a hospital. |
| **kitchen** (부엌) | **KICH**-uhn [ˈkɪtʃən] | I'm in the kitchen. |
| **at the station** (역에서) | at-thuh-**STAY**-shun | Meet me at the station. |
| **on the bus** (버스 안에서) | ahn-thuh-**BUS** | I read on the bus. |
| **in a taxi** (택시 안에서) | in-uh-**TAK**-see | I left it in a taxi. |

## Lines to choose from

### At: seen as a point

| You want to say | Say this | Why *at*? |
|---|---|---|
| Meet at the stop (버스 정류장에서) | Let's meet at the bus stop. | The point where you meet |
| Home and work (집에, 회사에) | I'm at home. / I'm at work. | Less a building than what you do there. No *the* |
| Someone came (문 앞에) | There's someone at the door. | The door is a point |
| A party (파티에서) | We met at a party. | Events count as points |
| A full address (12번지에) | I live at 12 Main Street. | With a number, it is a point |
| A turn (모퉁이에서) | Turn left at the corner. | The turning point |
| The end (끝에) | It's at the end of the book. | An end is a point, too |

### On: touching

| You want to say | Say this | Why *on*? |
|---|---|---|
| The desk (책상 위에) | It's on the desk. | It touches a surface |
| The wall (벽에) | It's on the wall. | Not only on top. Touching is enough |
| A floor (3층에) | It's on the third floor. | A floor is a surface |
| A street (메인가에) | It's on Main Street. | Beside a line |
| A bus (버스 안) | I'm on the bus. | You can stand and walk around |
| A side (왼쪽에) | It's on your left. | A side is like a surface |
| Online (인터넷에서) | I saw it on the internet. | It is on a screen. The same for TV and phones |

### In: inside

| You want to say | Say this | Why *in*? |
|---|---|---|
| A city (서울에) | I live in Seoul. | Inside its borders |
| A taxi (택시 안) | I'm in a taxi. | A small car where you can only sit |
| A room (부엌에) | It's in the kitchen. | Inside the room |
| A line of people (줄 서 있어요) | I'm in line. | You are part of it. In New York you may hear *on line* |
| A photo (사진 속에) | Who's that in the photo? | Inside its frame |
| The back seat (뒷자리에) | It's in the back seat. | A place inside the car |
| The sky (하늘에) | Look at the moon in the sky! | Inside a wide space |

### One small word, another meaning

| Compare | The first | The second |
|---|---|---|
| at the station / in the station | You are there | You are inside, perhaps out of the rain |
| at school / in the school | There to study | Inside the building |
| on the corner / in the corner | Where two streets meet | Where two walls meet |
| at the hospital / in the hospital | There, perhaps on a visit | Staying as a patient (US) |
| on the bus / in the car | You can walk around | You have to sit |

## Why it works

1. **Prepositions choose a shape, not a size.** An airport can be as big as a town, and still it is "at the airport", because you see it as a point on your trip.
2. **A street is a line.** With only the name, the place sits beside that line, so *on*. Add a number and it becomes a point, so *at*.
3. **With vehicles, ask whether you can walk around.** Buses, trains, planes and ships have a floor, so *on*. Cars and taxis are spaces you put yourself into, so *in*. That is why you get **off** a bus, but **out of** a car.

## How people really do it

- **They learn places as whole phrases.** Native speakers do not choose by rule, either. They say "on the bus" because they have heard it a thousand times.
- **They leave out the house.** "I'm at Sam's." *House* or *place* is understood. The same with "I'm at the dentist's".
- **On the phone it is nearly always *at*.** "Where are you?" "I'm at the store." Nobody cares whether you are inside.

## Where it breaks

- **Nothing before *home*, *here* and *there* with movement.** "I'm going home", "Come here". Only when you stay is it "at home".
- **Not *in the third floor*.** Floors always take *on*.
- **Not *arrive to*.** "Arrive **at** the station" for small places, "arrive **in** Seoul" for cities and countries.
- **A farm takes *on*.** "She works on a farm." Think of the land. A few of these are quicker to learn as whole sentences.

::: edge
If you are stuck and the talk has to go on, choose **at**. It works for almost any place where you meet or stop. Using *in* for *at* rarely stops people from understanding you. Speaking and fixing it later teaches you faster than falling silent.
:::

## Compared with

| Korean uses one ending | English | The picture |
|---|---|---|
| Being there (역에 있어요) | at the station | A point |
| Going there (역에 가요) | to the station | An arrow. Movement takes *to* |
| Coming from there (역에서 왔어요) | from the station | The point you left |
| Attached to it (역 벽에 붙어 있어요) | on the station wall | A surface |

One Korean ending does four jobs, and English gives each of them its own word. So do not translate the ending. **Choose the picture first.**

## Check yourself

Cover the English. First say which it is: a point, a surface, or an inside.

::: check
The keys are on the table, and the table is in the kitchen (열쇠는 부엌 탁자 위에).

You choose twice: a surface, then an inside. The keys are on the table in the kitchen. The small place comes first.
:::

::: check
You are riding a bus, and you want to meet at City Hall.

I'm on the bus. Let's meet at City Hall. You can walk on a bus, so *on*. City Hall is the point where you meet, so *at*.
:::

::: check
What is the difference between "She's at the hospital" and "She's in the hospital"?

The first says only that she is there, for work or for a visit. In the US the second sounds as if she is a patient.
:::

::: check
Without looking: say where you are four times, from wide to narrow. The city, the street, the building, the spot in the room.

For example: I'm in Seoul. I'm on Teheran Street. I'm at work. I'm in the meeting room, and my coffee is on the table. If all three words came up, you did it.
:::
