---
{
  "title": "Region · Availability Zone",
  "summary": "A Region is an area about the size of a city; an availability zone is a group of data centers in it with its own power and network."
}
---
## Why bother?

Create a server in the cloud and it always asks: which Region? Which AZ? If it's all "in the cloud", why do you have to pick a place?

Because a cloud server is still **a real computer in a real building**. Its place decides two things. If it's far from your visitors, it is slow. If that building loses power, your server goes with it. Regions exist for the first problem, zones for the second.

## Names first

- **Data center**: a building that holds a great many servers and supplies power, cooling and network lines.
- **Availability Zone (AZ)**: one data center, or a group of them, with its own power and network.
- **Region**: an area holding several AZs. AWS says each of its Regions has at least three, physically apart. The Seoul Region (`ap-northeast-2`) has four.
- **Latency**: how long a signal takes to go there and back.

Think of a Region as a **city**, and an AZ as a **cluster of buildings on its own substation**. One cluster can go dark while the next one keeps its lights on, and going between them takes hardly any time.

People often say "AZ zone". The Z already means zone, so it says zone twice. Everyone still understands.

## Where we start

Start with how the names look. The code of the Seoul Region is `ap-northeast-2`. An AZ adds one letter: `ap-northeast-2a`, `ap-northeast-2c`. So the name itself tells you which Region an AZ belongs to.

Now let's place a server for visitors in Seoul. First the city, then the buildings.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "Choose a Region by distance, and zones so that one accident can't take everything", "width": 480, "height": 380, "frames": [{"title": "a far Region", "note": "The server is in Virginia. Every round trip takes at least **111.4 ms**. One page needs several, so people feel it.", "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "visitor in Seoul", "size": 16}, {"id": "reg", "type": "box", "x": 90, "y": 230, "w": 300, "h": 120, "tone": "gray"}, {"id": "regt", "type": "text", "x": 104, "y": 250, "label": "Virginia Region us-east-1", "tone": "gray", "size": 16}, {"id": "s1", "type": "box", "x": 184, "y": 284, "w": 112, "h": 40, "label": "server 1", "size": 16}, {"id": "go", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 226, "tone": "red"}, {"id": "ms", "type": "text", "x": 252, "y": 140, "label": "≥ 111.4 ms", "tone": "red", "size": 18}], "guess": {"ask": "What should change to make it fast for Seoul?", "choices": ["the Region", "AZ", "how many servers"], "answer": ["the Region"]}}, {"title": "a near Region", "note": "Now it is the **Seoul Region**. Inside are several AZs, groups of data centers kept apart. Three of the four are drawn.", "remove": ["s1", "ms"], "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "visitor in Seoul", "size": 16}, {"id": "reg", "type": "box", "x": 12, "y": 112, "w": 456, "h": 250, "tone": "red"}, {"id": "regt", "type": "text", "x": 26, "y": 132, "label": "Seoul Region ap-northeast-2", "tone": "red", "size": 16}, {"id": "z0", "type": "box", "x": 24, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt0", "type": "text", "x": 34, "y": 174, "label": "2a", "tone": "gray", "size": 15}, {"id": "z1", "type": "box", "x": 172, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt1", "type": "text", "x": 182, "y": 174, "label": "2b", "tone": "gray", "size": 15}, {"id": "z2", "type": "box", "x": 320, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt2", "type": "text", "x": 330, "y": 174, "label": "2c", "tone": "gray", "size": 15}, {"id": "go", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 108}]}, {"title": "all in one AZ", "note": "Both servers went into `2a`. They share the ==same power and lines==.", "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "visitor in Seoul", "size": 16}, {"id": "reg", "type": "box", "x": 12, "y": 112, "w": 456, "h": 250, "tone": "blue"}, {"id": "regt", "type": "text", "x": 26, "y": 132, "label": "Seoul Region ap-northeast-2", "tone": "blue", "size": 16}, {"id": "z0", "type": "box", "x": 24, "y": 154, "w": 136, "h": 190, "tone": "ink"}, {"id": "zt0", "type": "text", "x": 34, "y": 174, "label": "2a", "tone": "ink", "size": 15}, {"id": "z1", "type": "box", "x": 172, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt1", "type": "text", "x": 182, "y": 174, "label": "2b", "tone": "gray", "size": 15}, {"id": "z2", "type": "box", "x": 320, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt2", "type": "text", "x": 330, "y": 174, "label": "2c", "tone": "gray", "size": 15}, {"id": "s1", "type": "box", "x": 36, "y": 204, "w": 112, "h": 40, "label": "server 1", "size": 16}, {"id": "s2", "type": "box", "x": 36, "y": 270, "w": 112, "h": 40, "label": "server 2", "size": 16}, {"id": "go", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 108}], "guess": {"ask": "2a loses power. How many servers are left?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "2a goes dark", "note": "**Both** are gone. More servers in the same place don't help.", "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "visitor in Seoul", "size": 16}, {"id": "reg", "type": "box", "x": 12, "y": 112, "w": 456, "h": 250, "tone": "blue"}, {"id": "regt", "type": "text", "x": 26, "y": 132, "label": "Seoul Region ap-northeast-2", "tone": "blue", "size": 16}, {"id": "z0", "type": "box", "x": 24, "y": 154, "w": 136, "h": 190, "tone": "red", "fill": "hachure"}, {"id": "zt0", "type": "text", "x": 34, "y": 174, "label": "2a", "tone": "red", "size": 15}, {"id": "z1", "type": "box", "x": 172, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt1", "type": "text", "x": 182, "y": 174, "label": "2b", "tone": "gray", "size": 15}, {"id": "z2", "type": "box", "x": 320, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt2", "type": "text", "x": 330, "y": 174, "label": "2c", "tone": "gray", "size": 15}, {"id": "s1", "type": "box", "x": 36, "y": 204, "w": 112, "h": 40, "label": "server 1", "size": 16, "tone": "red"}, {"id": "s2", "type": "box", "x": 36, "y": 270, "w": 112, "h": 40, "label": "server 2", "size": 16, "tone": "red"}, {"id": "go", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 108}], "guess": {"ask": "Where should server 2 go?", "choices": ["stay in 2a", "2c", "another country"], "answer": ["2c"]}}, {"title": "spread out", "note": "Server 2 moved to `2c`. AZs are at most about 100 km apart, roughly 1.0 ms there and back. They ==fail apart and work together==.", "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "visitor in Seoul", "size": 16}, {"id": "reg", "type": "box", "x": 12, "y": 112, "w": 456, "h": 250, "tone": "blue"}, {"id": "regt", "type": "text", "x": 26, "y": 132, "label": "Seoul Region ap-northeast-2", "tone": "blue", "size": 16}, {"id": "z0", "type": "box", "x": 24, "y": 154, "w": 136, "h": 190, "tone": "red", "fill": "hachure"}, {"id": "zt0", "type": "text", "x": 34, "y": 174, "label": "2a", "tone": "red", "size": 15}, {"id": "z1", "type": "box", "x": 172, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt1", "type": "text", "x": 182, "y": 174, "label": "2b", "tone": "gray", "size": 15}, {"id": "z2", "type": "box", "x": 320, "y": 154, "w": 136, "h": 190, "tone": "blue"}, {"id": "zt2", "type": "text", "x": 330, "y": 174, "label": "2c", "tone": "blue", "size": 15}, {"id": "s1", "type": "box", "x": 36, "y": 204, "w": 112, "h": 40, "label": "server 1", "size": 16, "tone": "red"}, {"id": "s2", "type": "box", "x": 332, "y": 270, "w": 112, "h": 40, "label": "server 2", "size": 16, "tone": "blue"}, {"id": "go", "type": "arrow", "x": 280, "y": 54, "x2": 388, "y2": 150, "tone": "blue"}]}]}
```
:::

The outer box is a Region and the inner boxes are AZs. The times are the shortest possible round trips, as if light in fiber went in a straight line. Real routes bend and pass through equipment, so they take longer. This is the calculation.

```python
from math import radians, sin, cos, asin, sqrt

def km(a, b):                              # shortest distance on a round Earth
    (la, lo), (lb, lp) = [(radians(x), radians(y)) for x, y in (a, b)]
    h = sin((lb - la) / 2) ** 2 + cos(la) * cos(lb) * sin((lp - lo) / 2) ** 2
    return 2 * 6371 * asin(sqrt(h))

seoul = (37.57, 126.98)
places = {"another AZ, same Region": 100, "Tokyo": km(seoul, (35.68, 139.69)), "Northern Virginia": km(seoul, (39.04, -77.49))}
for name, d in places.items():             # light in fiber covers about 200,000 km a second
    print(f"{name}: {d:,.0f} km, at least {2 * d / 200_000 * 1000:.1f} ms there and back")
```

Output

```text
another AZ, same Region: 100 km, at least 1.0 ms there and back
Tokyo: 1,153 km, at least 11.5 ms there and back
Northern Virginia: 11,137 km, at least 111.4 ms there and back
```

100 km is the greatest distance between AZs that AWS gives (about 60 miles).

## Why it works

1. **Too close, and they fail together.** The same building means the same power cut, fire and flood. So AZs have separate power and lines, and some distance between them.
2. **Too far, and they can't work together.** A database sometimes answers only after both places have written the data down. At 1 ms you never notice. At 111 ms every save waits a tenth of a second.
3. **So the distance is in between.** AZs are at most about 100 km apart, a single-digit number of milliseconds. They take disasters separately and still do the work together.
4. **Regions are strangers on purpose.** That keeps a large failure in one Region from spreading to another. It also means that copying between Regions is something you set up yourself.

## Where it breaks

- **If you don't choose, everything may land in one AZ.** You make three servers and all three may sit together. Check the AZ of the subnet you create them in.
- **Your `2a` may not be someone else's `2a`.** The same name can point to a different physical place in another account. With several accounts, match by AZ ID (such as `use1-az1`), which means the same place in every account.
- **Changing Region later is moving house.** Servers, databases and storage must be made again and the data carried over. First check where your visitors are and in which countries the data may be kept.
- **Some Regions have no AZs.** Azure says "many" of its regions provide them, so not all do. Read the page for the Region you plan to use.

## Compared with

| | Data center | AZ | Region | Edge (a CDN location) |
| --- | --- | --- | --- | --- |
| Size | one building | one building or several | several AZs | a small site in many cities |
| What fails together | that building | that AZ | rarely, the whole Region | that site |
| What you do | you don't choose | spread servers over them | choose one near your visitors | the CDN chooses |

Google Cloud simply says **zone**; Azure says **availability zone** too. The names differ a little, but each means a group with its own power, cooling and network.

## Check yourself

::: check
What problem makes you choose a Region, and what problem makes you choose AZs? One sentence each.

You choose a Region for distance (speed) and for the country the data may live in. You spread over AZs so that one accident, such as a power cut, doesn't take everything.
:::

::: check
AZs 1,000 km apart would be safer. Why not do that?

The round trip would be at least 10 ms. A database that writes in both places before answering would wait that long on every save. If you need that much distance, use a second Region.
:::

::: check
In `ap-northeast-2c`, which part is the Region and which letter names the AZ?

`ap-northeast-2` is the Seoul Region, and the last letter, `c`, points to one AZ inside it.
:::
