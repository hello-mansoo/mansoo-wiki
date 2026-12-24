---
{
  "title": "Waves · wavelength · frequency · Doppler effect",
  "summary": "A wave is a shake being passed along; when the source comes toward you, the crests ahead bunch up and you hear a higher pitch."
}
---
## Why bother?

An ambulance siren sounds high as it comes toward you and low after it passes. The siren makes the same sound the whole time. So why does it sound different?

This Doppler effect is used in speed-trap radar, in ultrasound that watches blood flow, and in astronomy to spot galaxies moving away. To use it you first need to know exactly *what* moves in a wave.

## Names first

- **Wave**: a shake (vibration) passed on to its neighbors. Air molecules only jiggle around where they are; what travels far is the **shape** of the shake and its energy.
- **Medium**: the material a wave passes through, like air or water.
- **Crest**: the highest point of a wave. For sound, it is where the air is most squeezed.
- **Wavelength**: the distance between two neighboring crests. Its symbol is λ (lambda), in meters.
- **Frequency**: how many crests pass each second. Its symbol is f, in hertz (Hz). Higher frequency means a higher pitch.
- **Wave speed**: f crests pass each second, λ apart, so the wave advances f·λ each second: v = f·λ. Sound in 20 °C air travels about 343 m/s (OpenStax §17.2).
- **Doppler effect**: the change in the frequency you hear because the source or the listener is moving.

Think of a stadium wave. Each fan just stands up and sits down in place, yet the "standing-up shape" travels all the way around the stadium. That shape is the wave.

## Step by step

Let's use toy numbers that are easy to follow by hand. Sound travels at 10 m/s. The source sends one crest per second (1 Hz) while moving right at 2 m/s. At 0 s it is at 0 m. If the source stood still, the wavelength would be 10 m.

The event is "send one crest each second". There is one rule: **a crest spreads out at 10 m/s in every direction from where the source was when it sent it.** Wherever the source goes afterwards doesn't matter.

::: sketch
```json
{"caption": "A source moving right at 2 m/s, one crest per second: crests bunch up ahead and spread out behind", "kind": "frames", "width": 780, "height": 500, "frames": [{"title": "0 s", "add": [{"id": "axis", "type": "line", "x": 25.5, "y": 228, "x2": 461, "y2": 228, "tone": "gray"}, {"id": "t", "type": "text", "x": 24, "y": 26, "label": "t = 0 s", "size": 22}, {"id": "sub", "type": "text", "x": 24, "y": 474, "label": "sound 10 m/s · source 2 m/s to the right · 1 crest/s", "tone": "gray", "size": 19}, {"id": "e0", "type": "circle", "x": 240, "y": 228, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "src", "type": "circle", "x": 240, "y": 228, "r": 8, "tone": "red", "fill": "solid"}, {"id": "srcL", "type": "text", "x": 210, "y": 258, "label": "source", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 486, "y": 120, "label": "crest centers", "size": 20}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "0 m", "tone": "gray", "size": 22}, {"id": "r3", "type": "text", "x": 486, "y": 210, "label": "radius now", "size": 20}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "0 m", "size": 22}], "note": "At 0 s the source (red dot) has just sent out its first crest at 0 m. Gray dots mark where each crest was sent. The source moves right at **2 m/s**; sound spreads every way at **10 m/s**.", "guess": {"ask": "Where is the source after 1 s?", "choices": ["0 m", "2 m", "10 m"], "answer": ["2 m"]}}, {"title": "1 s", "remove": ["srcL"], "add": [{"id": "t", "type": "text", "x": 24, "y": 26, "label": "t = 1 s", "size": 22}, {"id": "c0", "type": "circle", "x": 240, "y": 228, "r": 65}, {"id": "e1", "type": "circle", "x": 253, "y": 228, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "src", "type": "circle", "x": 253, "y": 228, "r": 8, "tone": "red", "fill": "solid"}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "0, 2 m", "tone": "gray", "size": 22}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "10, 0 m", "size": 22}], "note": "One second later the first crest has spread to a radius of **10 m** around 0 m. The source has moved to 2 m and sends the second crest."}, {"title": "2 s", "add": [{"id": "t", "type": "text", "x": 24, "y": 26, "label": "t = 2 s", "size": 22}, {"id": "c0", "type": "circle", "x": 240, "y": 228, "r": 130}, {"id": "c1", "type": "circle", "x": 253, "y": 228, "r": 65}, {"id": "e2", "type": "circle", "x": 266, "y": 228, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "src", "type": "circle", "x": 266, "y": 228, "r": 8, "tone": "red", "fill": "solid"}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "0, 2, 4 m", "tone": "gray", "size": 22}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "20, 10, 0 m", "size": 22}], "note": "At 2 s the first crest has radius 20 m; the second is 10 m around 2 m. The ==circle centers slide right by 2 m== each time.", "guess": {"ask": "Radius of the first crest at 3 s?", "choices": ["20 m", "30 m", "36 m"], "answer": ["30 m"]}}, {"title": "3 s", "add": [{"id": "t", "type": "text", "x": 24, "y": 26, "label": "t = 3 s", "size": 22}, {"id": "c0", "type": "circle", "x": 240, "y": 228, "r": 195}, {"id": "c1", "type": "circle", "x": 253, "y": 228, "r": 130}, {"id": "c2", "type": "circle", "x": 266, "y": 228, "r": 65}, {"id": "e3", "type": "circle", "x": 279, "y": 228, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "src", "type": "circle", "x": 279, "y": 228, "r": 8, "tone": "red", "fill": "solid"}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "0, 2, 4, 6 m", "tone": "gray", "size": 22}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "30, 20, 10, 0 m", "size": 22}], "note": "At 3 s the four circles are centred at 0, 2, 4 and 6 m. Their right edges are at 30, 22, 14 and 6 m; their left edges at −30, −18, −6 and 6 m.", "guess": {"ask": "Gap between crests ahead (right)?", "choices": ["8 m", "10 m", "12 m"], "answer": ["8 m"]}}, {"title": "Measure the gaps", "add": [{"id": "gf0", "type": "text", "x": 392.8, "y": 212, "label": "8 m", "tone": "red", "size": 19}, {"id": "gb0", "type": "text", "x": 62.2, "y": 248, "label": "12 m", "tone": "blue", "size": 19}, {"id": "gf1", "type": "text", "x": 340.8, "y": 212, "label": "8 m", "tone": "red", "size": 19}, {"id": "gb1", "type": "text", "x": 140.2, "y": 248, "label": "12 m", "tone": "blue", "size": 19}, {"id": "gf2", "type": "text", "x": 288.8, "y": 212, "label": "8 m", "tone": "red", "size": 19}, {"id": "gb2", "type": "text", "x": 218.2, "y": 248, "label": "12 m", "tone": "blue", "size": 19}, {"id": "r1", "type": "text", "x": 486, "y": 120, "label": "gap ahead (right)", "size": 20}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "10 − 2 = 8 m", "tone": "red", "size": 22}, {"id": "r3", "type": "text", "x": 486, "y": 210, "label": "gap behind (left)", "size": 20}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "10 + 2 = 12 m", "tone": "blue", "size": 22}, {"id": "r5", "type": "text", "x": 486, "y": 300, "label": "standing still: 10 m", "tone": "gray", "size": 20}], "note": "Crests ahead are **8 m** apart; behind, **12 m**. The source chased its crest 2 m in each second, so the gap ahead shrank by 2 m and the gap behind grew by 2 m.", "guess": {"ask": "Frequency heard ahead?", "choices": ["0.8 Hz", "1 Hz", "1.25 Hz"], "answer": ["1.25 Hz"]}}, {"title": "Frequency heard", "add": [{"id": "r1", "type": "text", "x": 486, "y": 120, "label": "heard ahead", "size": 20}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "10 ÷ 8 = 1.25 Hz", "tone": "red", "size": 22}, {"id": "r3", "type": "text", "x": 486, "y": 210, "label": "heard behind", "size": 20}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "10 ÷ 12 = 0.833 Hz", "tone": "blue", "size": 22}, {"id": "r5", "type": "text", "x": 486, "y": 300, "label": "standing still: 1 Hz", "tone": "gray", "size": 20}], "note": "Crests arrive at 10 m/s either way. With 8 m gaps, **1.25** crests reach the ear each second; with 12 m gaps, ==0.833==. Higher ahead, lower behind.", "guess": {"ask": "A 700 Hz siren approaches at 20 m/s. You hear?", "choices": ["680.0 Hz", "720.0 Hz", "743.3 Hz"], "answer": ["743.3 Hz"]}}, {"title": "A real siren", "add": [{"id": "r1", "type": "text", "x": 486, "y": 90, "label": "Real numbers", "size": 22}, {"id": "r2", "type": "text", "x": 486, "y": 132, "label": "siren 700 Hz", "size": 20}, {"id": "r3", "type": "text", "x": 486, "y": 164, "label": "car 20 m/s", "size": 20}, {"id": "r6", "type": "text", "x": 486, "y": 196, "label": "sound 343 m/s", "size": 20}, {"id": "r4", "type": "text", "x": 486, "y": 244, "label": "approaching 743.3 Hz", "tone": "red", "size": 22}, {"id": "r5", "type": "text", "x": 486, "y": 284, "label": "going away 661.4 Hz", "tone": "blue", "size": 22}], "note": "A real 700 Hz siren approaching at 20 m/s sounds like 700 × 343 ÷ 323 ≈ **743.3 Hz**; going away, 700 × 343 ÷ 363 ≈ ==661.4 Hz==."}]}
```
:::

The red dot is the source and each circle is a crest. The small gray dot in the middle of each circle is where the source was when it sent that crest. Compare the gaps between crests ahead (right) and behind (left).

```python
v, vs = 10.0, 2.0          # sound speed, source speed (m/s): toy values easy to follow by hand
T = 1.0                    # the source sends one crest every second (1 Hz)
now = 3.0
front, back = [], []
for k in range(4):
    t_emit = k * T
    x_src = vs * t_emit                  # where the source was when it sent this crest
    radius = v * (now - t_emit)          # how far the crest has spread since then
    front.append(x_src + radius)
    back.append(x_src - radius)
    print(f"crest sent at {t_emit:.0f} s: source at {x_src:.0f} m, front edge {x_src + radius:.0f} m, back edge {x_src - radius:.0f} m")
print("gap ahead:", front[0] - front[1], "m, gap behind:", back[1] - back[0], "m")
print("heard ahead:", v / (front[0] - front[1]), "Hz, behind:", round(v / (back[1] - back[0]), 3), "Hz")

f, c_sound, siren = 700.0, 343.0, 20.0   # siren 700 Hz, sound at 20 °C 343 m/s, car 20 m/s
print("approaching:", round(f * c_sound / (c_sound - siren), 1), "Hz, going away:", round(f * c_sound / (c_sound + siren), 1), "Hz")
print("if I move toward it at 20 m/s:", round(f * (c_sound + siren) / c_sound, 1), "Hz")
```

Output

```text
crest sent at 0 s: source at 0 m, front edge 30 m, back edge -30 m
crest sent at 1 s: source at 2 m, front edge 22 m, back edge -18 m
crest sent at 2 s: source at 4 m, front edge 14 m, back edge -6 m
crest sent at 3 s: source at 6 m, front edge 6 m, back edge 6 m
gap ahead: 8.0 m, gap behind: 12.0 m
heard ahead: 1.25 Hz, behind: 0.833 Hz
approaching: 743.3 Hz, going away: 661.4 Hz
if I move toward it at 20 m/s: 740.8 Hz
```

| | Gap between crests (wavelength) | Frequency heard |
|---|---|---|
| source standing still | 10 m | 1 Hz |
| ahead of the source | **8 m** | **1.25 Hz** (higher) |
| behind the source | **12 m** | **0.833 Hz** (lower) |

With real numbers: a car with a 700 Hz siren approaching at 20 m/s (72 km/h) sounds like about 743.3 Hz, and about 661.4 Hz as it drives away.

## Why it works

1. After sending a crest, the source moves 2 m forward in one second and sends the next one. Meanwhile the earlier crest has gone 10 m. So the gap ahead is 10 − 2 = 8 m and the gap behind is 10 + 2 = 12 m.
2. The speed of sound in air doesn't care how fast the source moves. Same speed, smaller gap, so more crests reach your ear each second: f = v ÷ λ.
3. As a formula: frequency heard = original frequency × v ÷ (v ∓ source speed). Minus when approaching, plus when going away. If the listener moves, the listener's speed is added to or taken from the top instead (OpenStax §17.7).

## Where it breaks

- **When the source is as fast as sound**: the gap ahead becomes 0 and the crests pile up in one place. Faster than that, you get a shock wave: a sonic boom.
- **It matters who moves**: for sound, "the source approaches at 20 m/s" (743.3 Hz) and "I approach at 20 m/s" (740.8 Hz) give slightly different answers, because the air, the medium, is the reference.
- **When the wind blows**: if the medium itself moves, the speed of sound differs by direction and the calculation changes.
- **Getting louder is not the Doppler effect**: sound grows louder as it gets closer simply because of the distance. The Doppler effect is about pitch (frequency).

## Compared with

Light has a Doppler effect too. Light from a star moving away gets a longer wavelength and shifts toward red: a redshift. But light needs no medium and has the same speed for every observer, so its formula comes from special relativity instead.

::: fold
**If you know JavaScript**

The code above only stores an event log, "when and where each crest was sent", and recomputes every crest's position for the current time. Rebuilding the present from a log of events instead of updating state moment by moment is the same shape as event sourcing.

```javascript
const v = 10, vs = 2, now = 3;
const log = [0, 1, 2, 3].map((t) => ({ t, x: vs * t }));   // event log: when and where each crest was sent
const crests = log.map(({ t, x }) => [x - v * (now - t), x + v * (now - t)]);
console.log(crests);
```

Output

```text
[ [ -30, 30 ], [ -18, 22 ], [ -6, 14 ], [ 6, 6 ] ]
```
:::

## Check yourself

::: check
In the toy example, raise the source speed to 4 m/s. What are the gap ahead and the frequency heard there?

The gap is 10 − 4 = 6 m and the frequency is 10 ÷ 6 ≈ 1.67 Hz.
:::

::: check
Explain whether the Doppler effect makes a sound "louder" or "higher", and keep the two apart.

Higher. More crests reach your ear each second, which means a higher frequency. Louder comes from being closer, so the energy has spread out less; that's a separate thing.
:::

::: check
Redraw it without looking: at 3 s, draw the crests sent at 0, 1, 2 and 3 s as circles and measure the gaps ahead and behind.

The centers are at 0, 2, 4 and 6 m with radii 30, 20, 10 and 0 m. The front edges sit at 30, 22, 14 and 6 m, 8 m apart; the back edges at −30, −18, −6 and 6 m, 12 m apart.
:::
