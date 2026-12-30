---
{
  "title": "Giving directions",
  "summary": "Helping someone who is lost: the line, the transfer, the exit and the walk, one step at a time"
}
---
## Why bother?

At the station, somebody with a map asks, "Excuse me, how do I get to the museum?" You know the way by heart, and all that comes out is *This way, and... that way*.

The trouble is trying to put a long explanation into one sentence. Giving directions means **laying short commands in a row**. "Take Line 2." "Get off at Central." Commands need care when you ask for a favor, but here they are the kindest form there is, because you are not telling people what to do for you. You are handing them the steps they need.

## Names first

- **take**: choose and use a line, a bus, an exit or a road. *Take Line 2*, *Take Exit 3*.
- **toward …**: in the direction of (… 방면). It tells people which side of the platform.
- **transfer / change**: move to another line. The first is more common in the US, the second in Britain.
- **block**: the stretch between one street and the next. North American cities measure walks in blocks.
- **landmark**: a building that is easy to spot and helps people find the way.

## Step by step

Jiho, a made-up person, meets a lost visitor at a station and gives the way to the museum, one line at a time.

::: sketch
```json
{"kind": "frames", "caption": "To the museum: one step in each line", "width": 480, "height": 244, "frames": [{"title": "going over first", "note": "The visitor answers, \"The museum.\" To **look for** something is to try to find it.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "hello", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "the train", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "transfer", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "walking", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Are you looking for something?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the visitor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Someone is here to help.", "tone": "ink", "size": 17}], "guess": {"ask": "How do you tell someone to use Line 2?", "choices": ["Go to Line 2.", "Take Line 2.", "Ride on Line 2 please."], "answer": ["Take Line 2."]}}, {"title": "what to take", "note": "**Take** is for lines, buses, exits and roads. The direction comes after **toward**.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "the train", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "transfer", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "walking", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Take Line 2 toward City Hall.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "It's this platform.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the visitor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "The line and the direction.", "tone": "ink", "size": 17}]}, {"title": "where to get off", "note": "Name the station, then the number of stops, so they can count.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "the train", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "transfer", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "walking", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Get off at Central. It's four stops.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the visitor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "How many stops to count.", "tone": "ink", "size": 17}], "guess": {"ask": "The visitor must switch to Line 4. What do you say?", "choices": ["transfer to Line 4", "exchange to Line 4", "go up Line 4"], "answer": ["transfer to Line 4"]}}, {"title": "changing lines", "note": "**Transfer** in the US, **change** in Britain.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "the train", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "transfer", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "walking", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Then transfer to Line 4.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the visitor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Where to change, and to what.", "tone": "ink", "size": 17}]}, {"title": "out and along", "note": "You **take** an exit too. A **block** is from one street to the next.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "the train", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "transfer", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "walking", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Take Exit 3 and go straight", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "for two blocks.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the visitor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Which exit, and how far to walk.", "tone": "ink", "size": 17}], "guess": {"ask": "The museum is on the left. Which one?", "choices": ["It's in your left.", "It's on your left.", "It's left you."], "answer": ["It's on your left."]}}, {"title": "there it is", "note": "**On your left** is left as they walk, not as you stand.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "the train", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "transfer", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "walking", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It's on your left.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "You can't miss it.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the visitor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "The whole way, without a guide.", "tone": "ink", "size": 17}]}]}
```
:::

Look at the order: **what to take → where to get off → which way out → which side**. It is the order in which the visitor will meet each step, so there is nothing to memorize.

Now find the street words on a map, one at a time.

::: sketch
```json
{"kind": "frames", "caption": "Street words on a map", "width": 480, "height": 308, "frames": [{"title": "intersection", "note": "Where two streets meet. With traffic lights, **at the light** works as well.", "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "ix", "type": "box", "x": 130, "y": 96, "w": 56, "h": 48, "tone": "red", "fill": "hachure"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "gray", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "gray", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "gray", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "gray", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "gray", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "gray"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "gray"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "intersection", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "Turn left at the intersection.", "tone": "blue", "size": 20}]}, {"title": "crosswalk", "note": "**Cross** plus walk.", "remove": ["ix"], "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "red", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "red", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "red", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "red", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "red", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "gray"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "gray"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "crosswalk", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "Use the crosswalk.", "tone": "blue", "size": 20}], "guess": {"ask": "From one intersection to the next is one …", "choices": ["block", "line", "road"], "answer": ["block"]}}, {"title": "block", "note": "From one intersection to the next is **one block**.", "remove": ["z0", "z1", "z2", "z3", "z4"], "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "gray"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "gray"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "one", "type": "arrow", "x": 190, "y": 120, "x2": 404, "y2": 120, "tone": "red"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "block", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "Go straight for one block.", "tone": "blue", "size": 20}]}, {"title": "on the corner", "note": "It touches both streets, so it is **on**.", "remove": ["one"], "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "gray", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "gray", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "gray", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "gray", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "gray", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "red"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "gray"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "on the corner", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "The bank is on the corner.", "tone": "blue", "size": 20}], "guess": {"ask": "The bank and the cafe face each other. The cafe is ___ the bank.", "choices": ["next to", "across from", "behind"], "answer": ["across from"]}}, {"title": "across from", "note": "On the other side, **facing** it.", "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "gray", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "gray", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "gray", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "gray", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "gray", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "red"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "red"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "over", "type": "arrow", "x": 234, "y": 92, "x2": 234, "y2": 150, "tone": "red"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "across from", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "The cafe is across from the bank.", "tone": "blue", "size": 20}]}, {"title": "next to", "note": "Nothing in the middle. With one on each side, it is **between**.", "remove": ["over"], "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "gray", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "gray", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "gray", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "gray", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "gray", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "gray"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "red"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "red"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "next to", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "The gym is next to the cafe.", "tone": "blue", "size": 20}]}]}
```
:::

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **direction** (방향 길 안내는 directions) | duh-**REK**-shuhn [dəˈrɛkʃən] | Could you give me directions? |
| **straight** (똑바로) | **STRAYT** [streɪt] | Go straight for two blocks. |
| **intersection** (교차로) | in-ter-**SEK**-shuhn [ˌɪntərˈsɛkʃən] | Turn left at the intersection. |
| **crosswalk** (횡단보도) | **KRAWS**-wawk [ˈkrɔsˌwɔk] | Use the crosswalk. |
| **entrance** (입구) | **EN**-truhns [ˈɛntrəns] | The entrance is around the back. |
| **opposite** (맞은편) | **AH**-puh-zuht [ˈɑpəzət] | It's opposite the bank. |
| **turn left at** (…에서 왼쪽으로) | turn-**LEF**-tat | Turn left at the bank. |
| **you can't miss it** (바로 보여요) | yuh-**KANT**-mis-it | It's huge. You can't miss it. |

## Lines to choose from

### Starting, and the subway part

| You want to say | Say this | How it feels |
|---|---|---|
| Offering help (도와드릴까요?) | Do you need any help? / Are you looking for something? | The second suits someone looking around with a map |
| Line and direction (2호선 시청 방면 타세요) | Take Line 2 toward City Hall. | The line first, then the direction |
| How far (네 정거장이에요) | It's four stops from here. | Counted from where you both stand |
| Changing lines (중앙역에서 갈아타세요) | Transfer at Central to Line 4. | Where first, then to what |
| Wrong side (반대쪽 승강장이에요) | It's the platform on the other side. | Point as you say it |
| A better way (버스가 더 빨라요) | The bus is actually faster. | *Actually* makes the correction gentle |

### The walk

| You want to say | Say this | How it feels |
|---|---|---|
| The exit (3번 출구로 나가세요) | Take Exit 3. | Shorter and clearer than *go out* |
| Straight on (두 블록 쭉 가세요) | Go straight for two blocks. | *Keep going* also works |
| A turn (은행에서 왼쪽으로 도세요) | Turn left at the bank. | Name the turning point with *at* |
| Which side (오른쪽에 있어요) | It's on your right. | *Your* shows it is seen from their side |
| Next to something (편의점 바로 옆이에요) | It's right next to the convenience store. | *Right* means "directly" here |
| How long (걸어서 10분쯤이에요) | It's about a ten-minute walk. | No *s* on *minute* |

### When you are not sure, or going the same way

| You want to say | Say this | How it feels |
|---|---|---|
| I don't know the area (저도 여기 사람이 아니라서요) | Sorry, I'm not from around here. | Warmer than a bare *I don't know* |
| I'll check (지도로 찾아볼게요) | Let me look it up for you. | Said while taking out your phone |
| Going together (저도 그쪽으로 가요) | I'm heading that way. I'll walk with you. | Takes the weight off them |

## How people really do it

- **Time, not distance.** "It's about a five-minute walk" lands faster than "500 meters", and many people in the US do not think in meters at all.
- **They finish with "You can't miss it."** It means the place is easy to see. Leave it out if the place is hard to find.
- **They warn you about going too far.** "If you see the river, you've gone too far." One line like that saves a lost visitor ten minutes.

## Where it breaks

- ***Go to straight* is wrong.** *Straight* is not a place, so there is no *to*. "Go straight."
- **Two *rights* in a row confuse people.** Instead of "Turn right, right at the corner", say "Turn right just at the corner".
- ***You should take Line 2* sounds like advice.** It is not wrong, but "Take Line 2" or "You can take Line 2" is easier on the ear.
- **Three steps at a time.** Any longer and the first one is forgotten. "And then you can ask again there" is a fine way to stop.

::: edge
If you are not certain, say so. "I think it's Exit 3, but please double-check." That is far kinder than a confident wrong answer. Looking at the map together and pointing works even when words run out.
:::

## Check yourself

Cover the English, look only at the situation, and say your line out loud.

::: check
Line 2 toward City Hall, then off after four stops (2호선 시청 방면, 네 정거장).

Take Line 2 toward City Hall and get off after four stops. If you know the name of the station, *get off at Central* is even easier.
:::

::: check
Out of Exit 3, straight on, on the left (3번 출구, 쭉, 왼쪽).

Take Exit 3, go straight, and it's on your left. Three steps, in order.
:::

::: check
Somebody asks you the way, and you are a visitor too.

Sorry, I'm not from around here. If you want to help, add: Let me look it up for you.
:::

::: check
Without looking: guide somebody from the nearest station to your front door. Include the exit, the walk, a building that stands out, and which side.

For example: Take Exit 5. Go straight for about five minutes. You'll see a big bookstore. It's right next to it, on your right. You can't miss it.
:::
