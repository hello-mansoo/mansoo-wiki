---
{
  "title": "비트마스크",
  "titleEn": "Bitmask · Subset as an Integer",
  "summary": "정수의 2진수 자리 하나를 원소 하나의 포함 여부로 읽어, 집합을 정수 하나로 다뤄요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["bitmask","subset","bitwise"],
  "links": [
    {"to":"cs/binary-twos-complement","kind":"builds_on","reason":"비트마스크는 정수의 2진수 자리를 원소 표시로 읽어요. 뒤집기 연산(~)이 음수를 내는 까닭도 2의 보수 표현에 있어서, 2진수와 2의 보수를 먼저 보면 헷갈리지 않아요."},
    {"to":"algorithms/brute-force","kind":"builds_on","reason":"원소 N개의 모든 부분집합을 보는 완전 탐색은, 비트마스크로 0부터 2^N − 1까지 정수를 하나씩 세는 반복문 하나가 돼요."},
    {"to":"algorithms/dynamic-programming","kind":"then","reason":"'지금까지 방문한 곳들의 집합'을 비트마스크로 정수 하나로 만들면 표의 칸 번호로 쓸 수 있어서, 집합이 상태인 동적 계획법(비트마스크 DP)으로 이어져요."},
    {"to":"python/arbitrary-precision-int","kind":"related","reason":"Python 정수는 자릿수 제한이 없어서 비트마스크에서 1 << 40도 그대로 쓰고, ~5는 -6처럼 앞쪽이 1로 끝없이 이어진 음수로 나와요. 이 성질을 알면 비트 연산 결과가 이해돼요."}
  ],
  "sources": [
    {"title":"Competitive Programmer's Handbook, Ch. 10 Bit manipulation","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen (draft, 2018)","kind":"book","accessed":"2026-12-21"},
    {"title":"Bitwise Operations on Integer Types — Python documentation","url":"https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"원소 몇 개 중 무엇을 골랐나", "스위치 중 어느 게 켜져 있나"는 원소마다 예/아니오 하나예요. 이걸 리스트나 집합으로 들고 다니면 복사하고 비교하고 사전 키로 쓰기가 번거로워요. 그렇다면 정수 하나에 다 담을 수는 없을까요? 비트마스크는 **정수의 2진수 자리마다 원소 하나를 맡겨서**, 집합 전체를 정수 하나로 나타내요. 넣기, 빼기, 확인이 연산 한 번이고, 모든 부분집합은 0부터 차례로 세기만 하면 돼요.

## 이름부터 알고 가요

- **비트마스크(Bitmask)**: 정수의 각 비트를 원소 하나의 "있음(1) / 없음(0)"으로 읽어, 집합을 정수 하나로 다루는 기법이에요.
- **비트(Bit)**: 2진수의 한 자리예요. 0 아니면 1이에요.
- **k번 비트**: 오른쪽 끝을 0번으로 세어 k번째 자리예요. 값으로는 2의 k제곱이고, 코드로는 `1 << k`라고 써요.
- **왼쪽 시프트(Left Shift, `<<`)**: 비트를 왼쪽으로 밀어요. `1 << 2` 계산의 결과는 2진수 100, 곧 4예요.
- **AND(`&`)**: 두 수에서 둘 다 1인 자리만 1이에요. "이 비트가 켜져 있나" 확인에 써요.
- **OR(`|`)**: 하나라도 1이면 1이에요. 비트 켜기에 써요.
- **XOR(`^`)**: 두 자리가 서로 다르면 1이에요. 비트 뒤집기에 써요.
- **NOT(`~`)**: 모든 비트를 뒤집어요. `& ~(1 << k)` 모양으로 k번 비트 끄기에 써요.

전등 스위치가 일렬로 붙은 판을 떠올려 보세요. 켜진 스위치를 1, 꺼진 스위치를 0으로 읽으면 판 전체가 2진수 하나예요.

## 한 칸씩 따라가 봐요

원소 a, b, c를 각각 0번, 1번, 2번 비트에 맡겨요. 무게는 a = 2, b = 3, c = 5예요. 처음엔 정수 `mask`의 값이 0(2진수 000)이라 아무것도 고르지 않은 빈 집합이에요.

여기에 다섯 가지 일을 차례로 해 봐요. a 넣기, c 넣기, b가 있는지 확인, a 뒤집기, c 빼기예요.

::: sketch
```json
{"caption": "정수 하나로 집합 다루기: 넣기, 확인, 뒤집기, 빼기를 비트별로 계산해요", "kind": "frames", "width": 640, "height": 340, "frames": [{"title": "처음: 빈 집합", "add": [{"id": "hn0", "type": "text", "x": 419, "y": 24, "size": 20, "label": "a"}, {"id": "hd0", "type": "text", "x": 411, "y": 50, "size": 18, "tone": "mute", "label": "0번"}, {"id": "hn1", "type": "text", "x": 347, "y": 24, "size": 20, "label": "b"}, {"id": "hd1", "type": "text", "x": 339, "y": 50, "size": 18, "tone": "mute", "label": "1번"}, {"id": "hn2", "type": "text", "x": 275, "y": 24, "size": 20, "label": "c"}, {"id": "hd2", "type": "text", "x": 267, "y": 50, "size": 18, "tone": "mute", "label": "2번"}, {"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 0"}], "note": "원소 a, b, c를 오른쪽 끝부터 0번, 1번, 2번 비트에 맡겨요. 비트가 1이면 '들어 있음'이에요. 지금 정수 mask의 값은 0, 2진수로 000이라 아무것도 없는 빈 집합이에요.", "guess": {"ask": "a를 넣으면 mask의 값은?", "choices": ["1", "2", "4"], "answer": ["1"]}}, {"title": "a 넣기", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "| 1 << 0"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "결과"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 0"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 1"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask |= 1 << 0"}], "note": "a의 자리(0번 비트)만 1인 수를 OR(|)로 합쳐요. 둘 중 하나라도 1이면 1이라, 다른 자리는 그대로 두고 0번 자리만 켜져요. 000 | 001 = 001, 값은 **1**이에요.", "guess": {"ask": "c 넣기를 하면 mask의 값은?", "choices": ["1", "5", "6"], "answer": ["5"]}}, {"title": "c 넣기", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "| 1 << 2"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "결과"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 1"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 5"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask |= 1 << 2"}], "note": "c의 자리(2번 비트)만 1인 수를 OR(|)로 합쳐요. 둘 중 하나라도 1이면 1이라, 다른 자리는 그대로 두고 2번 자리만 켜져요. 001 | 100 = 101, 값은 **5**예요.", "guess": {"ask": "mask = 5일 때 b는 들어 있을까요?", "choices": ["있어요", "없어요"], "answer": ["없어요"]}}, {"title": "b 있나?", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "& 1 << 1"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "결과"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 5"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 0"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask & (1 << 1)"}], "note": "b가 있는지 보려면 1번 자리만 1인 수와 AND(&)를 해요. 둘 다 1인 자리만 1로 남아요. 101 & 010 = 000, 결과가 **0**이라 b는 없어요. 확인만 했으니 mask는 그대로 5예요.", "guess": {"ask": "a 뒤집기를 하면 mask의 값은?", "choices": ["2", "4", "5"], "answer": ["4"]}}, {"title": "a 뒤집기", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "^ 1 << 0"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "결과"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 5"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 4"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask ^= 1 << 0"}], "note": "XOR(^) 연산은 두 자리가 다르면 1이에요. 0번 자리만 1인 수와 XOR하면 0번 자리만 뒤집혀요. 켜져 있던 a가 꺼졌어요. 101 ^ 001 = 100, 값은 **4**예요.", "guess": {"ask": "c 빼기를 하면 mask의 값은?", "choices": ["0", "3", "4"], "answer": ["0"]}}, {"title": "c 빼기", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "& ~(1 << 2)"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "결과"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 4"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 0"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask &= ~(1 << 2)"}], "note": "c를 빼려면 2번 자리만 0이고 나머지는 모두 1인 수(코드로는 ~(1 << 2))와 AND를 해요. 2번 자리만 0이 되고 나머지는 그대로예요(그림은 아래 세 자리만 보여요). 100 & 011 = 000, 값은 **0**이에요."}]}
```
:::

위 줄이 지금의 값, 가운데 줄이 연산에 쓰는 수, 아래 줄이 결과예요. 파란 칸은 연산이 겨냥한 자리, 빨간 칸은 결과에서 바뀐 자리예요.

이번엔 0부터 7까지 세면서, 각 수를 집합 하나로 읽어 봐요.

::: sketch
```json
{"caption": "0부터 7까지 세면 {a, b, c}의 부분집합 8개가 하나씩 나와요", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "m = 0, 1", "add": [{"id": "hm", "type": "text", "x": 30, "y": 34, "size": 18, "tone": "mute", "label": "m"}, {"id": "hb", "type": "text", "x": 90, "y": 34, "size": 18, "tone": "mute", "label": "c b a 비트"}, {"id": "hs", "type": "text", "x": 250, "y": 34, "size": 18, "tone": "mute", "label": "집합"}, {"id": "hw", "type": "text", "x": 470, "y": 34, "size": 18, "tone": "mute", "label": "무게 합"}, {"id": "m0", "type": "text", "x": 30, "y": 80, "size": 20, "label": "0", "tone": "red"}, {"id": "b0_2", "type": "box", "x": 90, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_1", "type": "box", "x": 130, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_0", "type": "box", "x": 170, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s0", "type": "text", "x": 250, "y": 80, "size": 20, "label": "{ } 빈 집합", "tone": "red"}, {"id": "w0", "type": "text", "x": 470, "y": 80, "size": 20, "label": "0", "tone": "red"}, {"id": "m1", "type": "text", "x": 30, "y": 120, "size": 20, "label": "1", "tone": "red"}, {"id": "b1_2", "type": "box", "x": 90, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_1", "type": "box", "x": 130, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_0", "type": "box", "x": 170, "y": 104, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s1", "type": "text", "x": 250, "y": 120, "size": 20, "label": "{a}", "tone": "red"}, {"id": "w1", "type": "text", "x": 470, "y": 120, "size": 20, "label": "2", "tone": "red"}], "note": "0부터 7까지 세면서, 각 수의 비트를 '들어 있음(1) / 없음(0)'으로 읽어요. 0은 000이라 빈 집합, 1은 001이라 {a}예요. 무게는 a = 2, b = 3, c = 5예요.", "guess": {"ask": "m = 3은 어떤 집합일까요?", "choices": ["{a, b}", "{a, c}", "{b, c}", "{a, b, c}"], "answer": ["{a, b}"]}}, {"title": "m = 2, 3", "add": [{"id": "m0", "type": "text", "x": 30, "y": 80, "size": 20, "label": "0"}, {"id": "b0_2", "type": "box", "x": 90, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_1", "type": "box", "x": 130, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_0", "type": "box", "x": 170, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s0", "type": "text", "x": 250, "y": 80, "size": 20, "label": "{ } 빈 집합"}, {"id": "w0", "type": "text", "x": 470, "y": 80, "size": 20, "label": "0"}, {"id": "m1", "type": "text", "x": 30, "y": 120, "size": 20, "label": "1"}, {"id": "b1_2", "type": "box", "x": 90, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_1", "type": "box", "x": 130, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_0", "type": "box", "x": 170, "y": 104, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s1", "type": "text", "x": 250, "y": 120, "size": 20, "label": "{a}"}, {"id": "w1", "type": "text", "x": 470, "y": 120, "size": 20, "label": "2"}, {"id": "m2", "type": "text", "x": 30, "y": 160, "size": 20, "label": "2", "tone": "red"}, {"id": "b2_2", "type": "box", "x": 90, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b2_1", "type": "box", "x": 130, "y": 144, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b2_0", "type": "box", "x": 170, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s2", "type": "text", "x": 250, "y": 160, "size": 20, "label": "{b}", "tone": "red"}, {"id": "w2", "type": "text", "x": 470, "y": 160, "size": 20, "label": "3", "tone": "red"}, {"id": "m3", "type": "text", "x": 30, "y": 200, "size": 20, "label": "3", "tone": "red"}, {"id": "b3_2", "type": "box", "x": 90, "y": 184, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b3_1", "type": "box", "x": 130, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b3_0", "type": "box", "x": 170, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s3", "type": "text", "x": 250, "y": 200, "size": 20, "label": "{a, b}", "tone": "red"}, {"id": "w3", "type": "text", "x": 470, "y": 200, "size": 20, "label": "5", "tone": "red"}], "note": "2 = 010 → {b}, 3 = 011 → {a, b}. 오른쪽 끝 비트가 a, 가운데가 b, 왼쪽 끝이 c예요.", "guess": {"ask": "m = 5는 어떤 집합일까요?", "choices": ["{a, b}", "{a, c}", "{b, c}", "{a, b, c}"], "answer": ["{a, c}"]}}, {"title": "m = 4, 5", "add": [{"id": "m2", "type": "text", "x": 30, "y": 160, "size": 20, "label": "2"}, {"id": "b2_2", "type": "box", "x": 90, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b2_1", "type": "box", "x": 130, "y": 144, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b2_0", "type": "box", "x": 170, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s2", "type": "text", "x": 250, "y": 160, "size": 20, "label": "{b}"}, {"id": "w2", "type": "text", "x": 470, "y": 160, "size": 20, "label": "3"}, {"id": "m3", "type": "text", "x": 30, "y": 200, "size": 20, "label": "3"}, {"id": "b3_2", "type": "box", "x": 90, "y": 184, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b3_1", "type": "box", "x": 130, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b3_0", "type": "box", "x": 170, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s3", "type": "text", "x": 250, "y": 200, "size": 20, "label": "{a, b}"}, {"id": "w3", "type": "text", "x": 470, "y": 200, "size": 20, "label": "5"}, {"id": "m4", "type": "text", "x": 30, "y": 240, "size": 20, "label": "4", "tone": "red"}, {"id": "b4_2", "type": "box", "x": 90, "y": 224, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b4_1", "type": "box", "x": 130, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b4_0", "type": "box", "x": 170, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s4", "type": "text", "x": 250, "y": 240, "size": 20, "label": "{c}", "tone": "red"}, {"id": "w4", "type": "text", "x": 470, "y": 240, "size": 20, "label": "5", "tone": "red"}, {"id": "m5", "type": "text", "x": 30, "y": 280, "size": 20, "label": "5", "tone": "red"}, {"id": "b5_2", "type": "box", "x": 90, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b5_1", "type": "box", "x": 130, "y": 264, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b5_0", "type": "box", "x": 170, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s5", "type": "text", "x": 250, "y": 280, "size": 20, "label": "{a, c}", "tone": "red"}, {"id": "w5", "type": "text", "x": 470, "y": 280, "size": 20, "label": "7", "tone": "red"}], "note": "4 = 100 → {c}, 5 = 101 → {a, c}. 오른쪽 끝 비트가 a, 가운데가 b, 왼쪽 끝이 c예요.", "guess": {"ask": "m = 7은 어떤 집합일까요?", "choices": ["{a, b}", "{a, c}", "{b, c}", "{a, b, c}"], "answer": ["{a, b, c}"]}}, {"title": "m = 6, 7", "add": [{"id": "m4", "type": "text", "x": 30, "y": 240, "size": 20, "label": "4"}, {"id": "b4_2", "type": "box", "x": 90, "y": 224, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b4_1", "type": "box", "x": 130, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b4_0", "type": "box", "x": 170, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s4", "type": "text", "x": 250, "y": 240, "size": 20, "label": "{c}"}, {"id": "w4", "type": "text", "x": 470, "y": 240, "size": 20, "label": "5"}, {"id": "m5", "type": "text", "x": 30, "y": 280, "size": 20, "label": "5"}, {"id": "b5_2", "type": "box", "x": 90, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b5_1", "type": "box", "x": 130, "y": 264, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b5_0", "type": "box", "x": 170, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s5", "type": "text", "x": 250, "y": 280, "size": 20, "label": "{a, c}"}, {"id": "w5", "type": "text", "x": 470, "y": 280, "size": 20, "label": "7"}, {"id": "m6", "type": "text", "x": 30, "y": 320, "size": 20, "label": "6", "tone": "red"}, {"id": "b6_2", "type": "box", "x": 90, "y": 304, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b6_1", "type": "box", "x": 130, "y": 304, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b6_0", "type": "box", "x": 170, "y": 304, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s6", "type": "text", "x": 250, "y": 320, "size": 20, "label": "{b, c}", "tone": "red"}, {"id": "w6", "type": "text", "x": 470, "y": 320, "size": 20, "label": "8", "tone": "red"}, {"id": "m7", "type": "text", "x": 30, "y": 360, "size": 20, "label": "7", "tone": "red"}, {"id": "b7_2", "type": "box", "x": 90, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b7_1", "type": "box", "x": 130, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b7_0", "type": "box", "x": 170, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s7", "type": "text", "x": 250, "y": 360, "size": 20, "label": "{a, b, c}", "tone": "red"}, {"id": "w7", "type": "text", "x": 470, "y": 360, "size": 20, "label": "10", "tone": "red"}], "note": "6 = 110 → {b, c}, 7 = 111 → {a, b, c}. 오른쪽 끝 비트가 a, 가운데가 b, 왼쪽 끝이 c예요. 7(111)까지 세면 세 원소의 부분집합 2³ = 8개가 빠짐없이, 겹치지 않고 한 번씩 나왔어요.", "guess": {"ask": "무게 합이 5인 부분집합은 몇 개일까요?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "무게 합 5 찾기", "add": [{"id": "m0", "type": "text", "x": 30, "y": 80, "size": 20, "label": "0", "tone": "gray"}, {"id": "b0_2", "type": "box", "x": 90, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_1", "type": "box", "x": 130, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_0", "type": "box", "x": 170, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s0", "type": "text", "x": 250, "y": 80, "size": 20, "label": "{ } 빈 집합", "tone": "gray"}, {"id": "w0", "type": "text", "x": 470, "y": 80, "size": 20, "label": "0", "tone": "gray"}, {"id": "m1", "type": "text", "x": 30, "y": 120, "size": 20, "label": "1", "tone": "gray"}, {"id": "b1_2", "type": "box", "x": 90, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_1", "type": "box", "x": 130, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_0", "type": "box", "x": 170, "y": 104, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s1", "type": "text", "x": 250, "y": 120, "size": 20, "label": "{a}", "tone": "gray"}, {"id": "w1", "type": "text", "x": 470, "y": 120, "size": 20, "label": "2", "tone": "gray"}, {"id": "m2", "type": "text", "x": 30, "y": 160, "size": 20, "label": "2", "tone": "gray"}, {"id": "b2_2", "type": "box", "x": 90, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b2_1", "type": "box", "x": 130, "y": 144, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b2_0", "type": "box", "x": 170, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s2", "type": "text", "x": 250, "y": 160, "size": 20, "label": "{b}", "tone": "gray"}, {"id": "w2", "type": "text", "x": 470, "y": 160, "size": 20, "label": "3", "tone": "gray"}, {"id": "m3", "type": "text", "x": 30, "y": 200, "size": 20, "label": "3", "tone": "red"}, {"id": "b3_2", "type": "box", "x": 90, "y": 184, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b3_1", "type": "box", "x": 130, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "b3_0", "type": "box", "x": 170, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "s3", "type": "text", "x": 250, "y": 200, "size": 20, "label": "{a, b}", "tone": "red"}, {"id": "w3", "type": "text", "x": 470, "y": 200, "size": 20, "label": "5", "tone": "red"}, {"id": "m4", "type": "text", "x": 30, "y": 240, "size": 20, "label": "4", "tone": "red"}, {"id": "b4_2", "type": "box", "x": 90, "y": 224, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "b4_1", "type": "box", "x": 130, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b4_0", "type": "box", "x": 170, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s4", "type": "text", "x": 250, "y": 240, "size": 20, "label": "{c}", "tone": "red"}, {"id": "w4", "type": "text", "x": 470, "y": 240, "size": 20, "label": "5", "tone": "red"}, {"id": "m5", "type": "text", "x": 30, "y": 280, "size": 20, "label": "5", "tone": "gray"}, {"id": "b5_2", "type": "box", "x": 90, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b5_1", "type": "box", "x": 130, "y": 264, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b5_0", "type": "box", "x": 170, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s5", "type": "text", "x": 250, "y": 280, "size": 20, "label": "{a, c}", "tone": "gray"}, {"id": "w5", "type": "text", "x": 470, "y": 280, "size": 20, "label": "7", "tone": "gray"}, {"id": "m6", "type": "text", "x": 30, "y": 320, "size": 20, "label": "6", "tone": "gray"}, {"id": "b6_2", "type": "box", "x": 90, "y": 304, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b6_1", "type": "box", "x": 130, "y": 304, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b6_0", "type": "box", "x": 170, "y": 304, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s6", "type": "text", "x": 250, "y": 320, "size": 20, "label": "{b, c}", "tone": "gray"}, {"id": "w6", "type": "text", "x": 470, "y": 320, "size": 20, "label": "8", "tone": "gray"}, {"id": "m7", "type": "text", "x": 30, "y": 360, "size": 20, "label": "7", "tone": "gray"}, {"id": "b7_2", "type": "box", "x": 90, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b7_1", "type": "box", "x": 130, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b7_0", "type": "box", "x": 170, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s7", "type": "text", "x": 250, "y": 360, "size": 20, "label": "{a, b, c}", "tone": "gray"}, {"id": "w7", "type": "text", "x": 470, "y": 360, "size": 20, "label": "10", "tone": "gray"}], "note": "이 반복 하나가 곧 완전 탐색이에요. 부분집합 8개의 무게 합을 다 보면 5인 것은 m = 3({a, b})과 m = 4({c}), 두 개예요."}]}
```
:::

비트가 1인 칸(파란 칸)이 집합에 들어 있는 원소예요. 마지막 그림은 그중 무게 합이 5인 부분집합을 찾은 결과예요.

코드로 두 그림을 그대로 돌려 볼게요.

```python
names = ["a", "b", "c"]          # a는 0번 비트, b는 1번, c는 2번
weights = [2, 3, 5]

mask = 0
def show(event):
    print(f"{event}: mask={mask}, 2진수 {mask:03b}")

show("처음")
mask |= 1 << 0;  show("a 넣기")
mask |= 1 << 2;  show("c 넣기")
print("b 있나?", mask & (1 << 1) != 0)
mask ^= 1 << 0;  show("a 뒤집기")
mask &= ~(1 << 2); show("c 빼기")

print("모든 부분집합:")
for m in range(1 << len(names)):
    members = [names[i] for i in range(len(names)) if m & (1 << i)]
    total = sum(weights[i] for i in range(len(names)) if m & (1 << i))
    print(f"  {m} {m:03b} {members} 합={total} 개수={bin(m).count('1')}")

print("~5 =", ~5, "| 5 & ~(1 << 2) =", 5 & ~(1 << 2))
```

실행 결과

```text
처음: mask=0, 2진수 000
a 넣기: mask=1, 2진수 001
c 넣기: mask=5, 2진수 101
b 있나? False
a 뒤집기: mask=4, 2진수 100
c 빼기: mask=0, 2진수 000
모든 부분집합:
  0 000 [] 합=0 개수=0
  1 001 ['a'] 합=2 개수=1
  2 010 ['b'] 합=3 개수=1
  3 011 ['a', 'b'] 합=5 개수=2
  4 100 ['c'] 합=5 개수=1
  5 101 ['a', 'c'] 합=7 개수=2
  6 110 ['b', 'c'] 합=8 개수=2
  7 111 ['a', 'b', 'c'] 합=10 개수=3
~5 = -6 | 5 & ~(1 << 2) = 1
```

## 왜 이렇게 돼요?

1. 부분집합 하나는 원소마다 "넣음 / 안 넣음"을 정한 것이고, N자리 2진수 하나도 자리마다 1 / 0을 정한 것이에요.
2. 0부터 2^N − 1까지의 정수는 N자리 2진수를 하나도 빠짐없이, 겹치지 않고 한 번씩 만들어요.
3. 그래서 정수와 부분집합이 하나씩 짝지어지고, `range(1 << N)` 반복 하나가 모든 부분집합을 돌아요.
4. 집합 연산이 자리별 연산이라서, 합집합은 OR, 교집합은 AND처럼 연산 한 번으로 끝나요.

## 이럴 땐 조심해요

- **크기**: 부분집합이 2^N개라 원소가 20개면 1,048,576개, 30개면 약 10억 개예요. 보통 원소가 20개 안팎일 때 써요.
- **NOT의 결과**: Python에서 `~5` 계산의 결과는 -6이에요. 자릿수 제한이 없는 정수라서, 앞쪽이 1로 끝없이 채워진 음수로 읽히거든요. 끄기용 `& ~(1 << k)` 모양으로 쓰면 결과는 맞아요.
- **켜진 비트 수**: Python 3.10부터는 `bit_count` 메서드가 있지만, 3.9에서는 위처럼 2진수 문자열의 1을 세요(`bin(m).count("1")`).
- **연산자 우선순위**: 언어마다 달라요. Python에서는 `&` 연산자가 `==` 연산자보다 먼저 묶여서 아래 두 줄이 같은 뜻이에요. 헷갈리면 언제나 괄호를 쳐요.

```python
mask = 5
print(mask & 1 << 1 == 0)      # (5 & 2) == 0 으로 묶여요
print(mask & (1 << 1) == 0)    # 괄호를 쳐도 같아요
```

실행 결과

```text
True
True
```

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**비트마스크**

정수 하나라서 복사, 비교, 사전 키가 공짜예요. 원소가 수십 개 이하이고 번호가 정해져 있을 때 좋아요.
:::
::: col
**Python 집합(set)**

원소 수에 제한이 없고 읽기 쉬워요. 대신 사전 키로 쓰려면 변하지 않는 집합(frozenset)으로 바꿔야 하고, 무거워요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript는 `==` 연산자가 `&` 연산자보다 먼저 묶여서 같은 식의 뜻이 달라져요. 또 비트 연산을 32비트 정수로 잘라 계산해서, 32번 비트 이상은 쓸 수 없어요.

```javascript
const mask = 5;
console.log(mask & 1 << 1 == 0);    // groups as 5 & ((1 << 1) == 0)
console.log((mask & (1 << 1)) == 0);
console.log(1 << 31, 1 << 32);
```

실행 결과

```text
0
true
-2147483648 1
```

첫 줄은 `5 & false` 계산이 되어 0이 나와요. Python은 자릿수 제한이 없어서 이런 잘림이 없어요.
:::

## 스스로 확인해 봐요

::: check
변수 `mask`의 값이 6(2진수 110)이면 집합에 들어 있는 원소는 무엇일까요? 여기에 a를 넣으면 값은 얼마가 될까요?

1번과 2번 비트가 켜져 있으니 b와 c예요. a(0번 비트)를 넣으면 6 | 1 = 7(111)이에요.
:::

::: check
원소 4개의 부분집합을 모두 돌려면 반복 범위를 어떻게 쓰고, 몇 번 돌까요?

`range(1 << 4)` 반복으로 0부터 15까지 16번 돌아요.
:::

::: check
안 보고 다시 만들어 보기: "k번 비트 켜기, 끄기, 뒤집기, 확인" 네 줄을 써 보세요.

켜기 `mask |= 1 << k`, 끄기 `mask &= ~(1 << k)`, 뒤집기 `mask ^= 1 << k`, 확인 `mask & (1 << k) != 0`이에요.
:::
