---
{
  "title": "Python 정수는 왜 넘치지 않나",
  "titleEn": "Arbitrary-Precision Integer",
  "summary": "Python 정수는 30비트 칸을 필요한 만큼 이어 붙여 담아서, 크기 제한 없이 정확해요",
  "kind": "note",
  "difficulty": 1,
  "tags": ["integer","bignum","overflow"],
  "links": [
    {"to":"cs/binary-twos-complement","kind":"related","reason":"C나 Java의 고정 폭 정수는 32비트나 64비트 2의 보수라서 범위를 넘으면 부호가 뒤집혀요. Python 정수가 칸 수를 늘려 넘치지 않는 것과 비교해 보면 차이가 또렷해요."},
    {"to":"cs/floating-point","kind":"contrasts","reason":"부동소수점 수는 가수 52비트로 근사해서 2의 53제곱을 넘는 정수를 정확히 담지 못해요. Python 정수를 / 연산으로 나누면 결과가 float라 이 한계로 돌아가는 이유를 부동소수점에서 볼 수 있어요."},
    {"to":"javascript/primitive-object","kind":"contrasts","reason":"JavaScript의 number는 64비트 부동소수점 하나라 2의 53제곱 너머가 틀어지고, 큰 정수는 BigInt라는 다른 원시 타입을 써야 해요. Python 정수 하나가 둘을 다 맡는 것과 견줘 볼 수 있어요."}
  ],
  "sources": [
    {"title":"Built-in Types — Numeric Types (\"Integers have unlimited precision.\")","url":"https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Built-in Types — Integer string conversion length limitation","url":"https://docs.python.org/3/library/stdtypes.html#int-max-str-digits","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 237 – Unifying Long Integers and Integers","url":"https://peps.python.org/pep-0237/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Number.MAX_SAFE_INTEGER — MDN","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER","publisher":"Mozilla","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

10의 18제곱끼리 곱하면 어떻게 될까요? C++의 int 자료형은 약 21억을 넘으면 값이 틀어져서, 코딩 테스트에서는 "답을 1,000,000,007로 나눈 나머지"를 묻곤 해요. Python 정수는 공식 문서 말대로 "정밀도에 제한이 없어서" 그런 곱셈도, 100의 계승(100!)도 끝자리까지 정확해요. 어떻게 그럴 수 있을까요?

## 이름부터 알고 가요

- **비트(bit)**: 0이나 1 하나를 담는 가장 작은 단위예요. 30비트로는 0부터 2의 30제곱 − 1(1,073,741,823)까지 담아요.
- **임의 정밀도 정수(arbitrary-precision integer)**: 값이 커지면 저장 공간을 늘려 정확하게 담는 정수예요. 흔히 큰 수(bignum)라고 불러요.
- **자릿수 칸(digit)**: CPython(가장 널리 쓰는 Python 구현)이 정수를 담는 단위예요. 칸 하나에 30비트를 담아요.

비유하면 주판이에요. 줄이 모자라면 옆에 줄을 하나 더 대면 돼요. 다만 한 줄이 10이 아니라 2의 30제곱에서 받아올림해요.

## 한 칸씩 따라가 봐요

`x = 10 ** 20`(1 뒤에 0이 20개)에서 시작해요. 이진수로 67비트짜리 수예요.

::: sketch
```json
{"caption": "10의 20제곱을 30비트 칸으로 나눠 담고, 칸이 꽉 찼을 때 한 칸 늘리는 모습", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "처음", "add": [{"id": "x", "type": "text", "x": 24, "y": 34, "label": "x = 10 ** 20", "size": 22}, {"id": "unit", "type": "text", "x": 330, "y": 34, "label": "한 칸 = 30비트", "tone": "mute", "size": 20}, {"id": "q", "type": "text", "x": 24, "y": 78, "label": "남은 몫: 100000000000000000000", "size": 20, "tone": "ink"}], "note": "x는 67비트짜리 수예요. CPython은 이 수를 **30비트 칸** 여러 개로 나눠 담아요. 2의 30제곱(1073741824)으로 나눈 나머지가 한 칸이에요.", "guess": {"ask": "가장 먼저 채워지는 칸은 어느 자리일까요?", "choices": ["가장 낮은 자리", "가장 높은 자리"], "answer": ["가장 낮은 자리"]}}, {"title": "칸 0", "add": [{"id": "q", "type": "text", "x": 24, "y": 78, "label": "남은 몫: 93132257461", "size": 20, "tone": "ink"}, {"id": "d0", "type": "box", "x": 24, "y": 120, "w": 170, "h": 60, "label": "588251136", "tone": "red", "fill": "hachure", "size": 22}, {"id": "w0", "type": "text", "x": 32, "y": 204, "label": "칸 0 (× 1)", "size": 18}, {"id": "step", "type": "text", "x": 24, "y": 254, "label": "100000000000000000000 ÷ 2**30", "size": 20}, {"id": "step2", "type": "text", "x": 24, "y": 290, "label": "→ 나머지 588251136, 몫 93132257461", "size": 20, "tone": "red"}], "note": "2의 30제곱으로 나눈 **나머지**가 가장 낮은 자리, ==칸 0==에 들어가요. 몫은 남은 몫이 되어 다음 단계로 넘어가요."}, {"title": "칸 1", "add": [{"id": "q", "type": "text", "x": 24, "y": 78, "label": "남은 몫: 86", "size": 20, "tone": "ink"}, {"id": "d0", "type": "box", "x": 24, "y": 120, "w": 170, "h": 60, "label": "588251136", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "d1", "type": "box", "x": 234, "y": 120, "w": 170, "h": 60, "label": "790460597", "tone": "red", "fill": "hachure", "size": 22}, {"id": "w1", "type": "text", "x": 242, "y": 204, "label": "칸 1 (× 2**30)", "size": 18}, {"id": "step", "type": "text", "x": 24, "y": 254, "label": "93132257461 ÷ 2**30", "size": 20}, {"id": "step2", "type": "text", "x": 24, "y": 290, "label": "→ 나머지 790460597, 몫 86", "size": 20, "tone": "red"}], "note": "남은 몫을 또 2의 30제곱으로 나눠요. 나머지가 ==칸 1==이에요. 남은 몫(86)은 30비트 안에 들어가는 작은 수예요.", "guess": {"ask": "남은 몫 86은 어떻게 될까요?", "choices": ["칸 2에 들어가고 끝", "더 나눠야 해요"], "answer": ["칸 2에 들어가고 끝"]}}, {"title": "칸 2", "add": [{"id": "q", "type": "text", "x": 24, "y": 78, "label": "남은 몫: 0", "size": 20, "tone": "red"}, {"id": "d1", "type": "box", "x": 234, "y": 120, "w": 170, "h": 60, "label": "790460597", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "d2", "type": "box", "x": 444, "y": 120, "w": 170, "h": 60, "label": "86", "tone": "red", "fill": "hachure", "size": 22}, {"id": "w2", "type": "text", "x": 452, "y": 204, "label": "칸 2 (× 2**60)", "size": 18}, {"id": "step", "type": "text", "x": 24, "y": 254, "label": "86 ÷ 2**30", "size": 20}, {"id": "step2", "type": "text", "x": 24, "y": 290, "label": "→ 나머지 86, 몫 0", "size": 20, "tone": "red"}, {"id": "size", "type": "text", "x": 24, "y": 326, "label": "몫이 0이라 멈춰요. 칸 3개 → 36바이트", "size": 20, "tone": "blue"}], "note": "86이 ==칸 2==에 들어가고 몫이 0이 됐어요. 칸 3개로 끝이에요. 칸마다 4바이트라서 크기도 칸 수만큼 늘어요."}, {"title": "다시 합치기", "remove": ["step", "step2", "size"], "add": [{"id": "q", "type": "text", "x": 24, "y": 78, "label": "남은 몫: 0", "size": 20, "tone": "ink"}, {"id": "d2", "type": "box", "x": 444, "y": 120, "w": 170, "h": 60, "label": "86", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "sum", "type": "text", "x": 24, "y": 254, "label": "588251136 + 790460597 × 2**30 + 86 × 2**60", "size": 20}, {"id": "sum2", "type": "text", "x": 24, "y": 290, "label": "= 100000000000000000000  ✓", "size": 20, "tone": "blue"}], "note": "칸마다 자기 자리의 무게(1, 2의 30제곱, 2의 60제곱)를 곱해 더하면 **원래 수**로 정확히 돌아와요. 잃은 자리가 하나도 없어요.", "guess": {"ask": "꽉 찬 칸 하나(1073741823)에 1을 더하면 칸은?", "choices": ["1개 그대로", "2개로 늘어요"], "answer": ["2개로 늘어요"]}}, {"title": "칸이 꽉 차면", "remove": ["x", "unit", "q", "d0", "w0", "d1", "w1", "d2", "w2", "sum", "sum2"], "add": [{"id": "y", "type": "text", "x": 24, "y": 34, "label": "y = 2**30 - 1 = 1073741823", "size": 22}, {"id": "yb", "type": "box", "x": 24, "y": 64, "w": 170, "h": 60, "label": "1073741823", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ys", "type": "text", "x": 214, "y": 94, "label": "칸 1개가 꽉 찼어요, 28바이트", "size": 20}, {"id": "plus", "type": "arrow", "x": 109, "y": 130, "x2": 109, "y2": 196, "tone": "red"}, {"id": "plust", "type": "text", "x": 124, "y": 163, "label": "+ 1", "tone": "red", "size": 22}, {"id": "z0", "type": "box", "x": 24, "y": 206, "w": 170, "h": 60, "label": "0", "tone": "red", "fill": "hachure", "size": 22}, {"id": "zw0", "type": "text", "x": 32, "y": 290, "label": "칸 0 (× 1)", "size": 18}, {"id": "z1", "type": "box", "x": 234, "y": 206, "w": 170, "h": 60, "label": "1", "tone": "red", "fill": "hachure", "size": 22}, {"id": "zw1", "type": "text", "x": 242, "y": 290, "label": "칸 1 (× 2**30)", "size": 18}, {"id": "zs", "type": "text", "x": 24, "y": 326, "label": "칸 0은 0, 받아올림 1이 칸 1로. 32바이트", "size": 20, "tone": "blue"}], "note": "칸 하나가 꽉 찬 수에 1을 더하면 칸 0은 0이 되고 받아올림 1이 **새 칸**에 들어가요. 넘치는 대신 칸이 늘어서 ==넘칠 일이 없어요==."}]}
```
:::

파란 칸이 채워진 칸, 빨간 칸이 이번에 채운 칸이에요. 칸 0이 가장 낮은 자리예요.

```python
import sys
print(2 ** 53 + 1, 2 ** 100)
print(sys.int_info)
x, digits = 10 ** 20, []
q = x
while q:                          # 2의 30제곱으로 나눈 나머지가 한 칸
    q, r = divmod(q, 2 ** 30)
    digits.append(r)
print(digits, sum(d * 2 ** (30 * i) for i, d in enumerate(digits)) == x)
for v in [1, 2 ** 30 - 1, 2 ** 30, 2 ** 60, x]:
    print(v.bit_length(), "비트 →", sys.getsizeof(v), "바이트")
```

실행 결과

```text
9007199254740993 1267650600228229401496703205376
sys.int_info(bits_per_digit=30, sizeof_digit=4)
[588251136, 790460597, 86] True
1 비트 → 28 바이트
30 비트 → 28 바이트
31 비트 → 32 바이트
61 비트 → 36 바이트
67 비트 → 36 바이트
```

30비트까지는 28바이트, 31비트부터 32바이트, 61비트부터 36바이트예요. 칸이 하나 늘 때마다 4바이트씩 커져요. 고정된 칸 수가 없으니 넘칠 곳도 없어요. 크기는 3.9 기준이에요.

## 이럴 땐 조심해요

- **정확하지만 공짜는 아니에요.** 칸이 늘면 곱셈, 나눗셈도 칸 수에 따라 느려져요.
- **`/` 연산은 float로 돌아가요.** `10**20 / 3` 결과는 float라 끝자리가 틀어져요. 정수 결과는 `//` 연산으로 얻어요.
- **float로 못 바꾸는 크기**: `float(10**400)` 호출은 OverflowError가 나요.
- **문자열 변환 한도**: 3.11부터(3.10.7, 3.9.14에도 들어감) 10진 문자열 변환이 기본 4,300자리로 제한돼요(공식 문서, 서비스 거부 공격 대비). 이 페이지의 3.9.6에는 아직 없어요.

```python
import sys
print(10 ** 20 // 3, 10 ** 20 / 3, int(10 ** 20 / 3), -7 // 2)
try:
    float(10 ** 400)
except OverflowError as e:
    print("OverflowError:", e)
print(len(str(2 ** 20000)), hasattr(sys, "set_int_max_str_digits"))
```

실행 결과

```text
33333333333333333333 3.333333333333333e+19 33333333333333331968 -4
OverflowError: int too large to convert to float
6021 False
```

::: fold
**JavaScript를 안다면**

- JavaScript의 number는 64비트 부동소수점이라 `2 ** 53 + 1` 계산이 9007199254740992로 틀어져요.
- 큰 정수는 끝에 `n` 글자를 붙인 BigInt라는 다른 타입을 쓰고, number와 섞으면 TypeError가 나요. Python은 int 하나가 작은 수와 큰 수를 다 맡아요.
- BigInt 나눗셈도 정수를 주지만, 음수에서는 0 쪽으로 버려요. `-7n / 2n` 결과는 −3이고, Python의 `-7 // 2` 결과는 내림이라 −4예요.
:::

## 스스로 확인해 봐요

::: check
`2 ** 53 + 1` 계산이 Python에서 정확한 이유를 칸 그림으로 설명해 보세요.

Python 정수는 30비트 칸을 필요한 만큼 늘려 담아요. 54비트짜리 수라 칸 2개에 정확히 들어가서 9007199254740993이 그대로 남아요.
:::

::: check
`10**20 / 3` 식과 `10**20 // 3` 식의 결과가 다른 이유는 뭘까요?

`/` 연산은 결과를 float로 만들어 약 16자리까지만 정확하고, `//` 연산은 정수끼리 계산해서 끝자리까지 정확해요.
:::
