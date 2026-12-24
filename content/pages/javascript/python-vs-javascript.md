---
{
  "title": "Python과 JavaScript 대응",
  "titleEn": "Python ↔ JavaScript",
  "summary": "같은 일을 하는 Python과 JavaScript 표현을 짝짓고, 값이 달라지는 함정을 확인해요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["python","comparison","translation"],
  "links": [
    {"to":"python/builtin-collections","kind":"builds_on","reason":"Python의 list·dict·set이 JavaScript의 Array·Map·Set에 대응해요. 정확히 옮기려면 Python 기본 자료형이 무엇을 키로 받고 무엇을 복사하는지부터 알아야 해요."},
    {"to":"python/arbitrary-precision-int","kind":"contrasts","reason":"Python int는 자릿수 제한이 없어 2**53 + 1 계산이 정확하지만, JavaScript number는 64비트 실수라 2의 53제곱을 넘으면 홀수를 못 나타내요. 큰 정수를 BigInt로 옮겨야 하는 이유를 임의 정밀도 정수에서 확인하세요."},
    {"to":"python/sorting-key","kind":"contrasts","reason":"Python은 key 함수가 돌려준 값(튜플도 돼요)으로 비교하고, JavaScript sort는 두 원소를 받아 음수·0·양수를 돌려주는 비교 함수를 써요. 여러 기준 정렬을 튜플에서 || 연결로 옮기는 방법이 key 정렬과 이어져요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"Python dict는 해시할 수 있는 값을 그대로 키로 쓰지만, JavaScript 일반 객체는 키를 문자열로 바꿔 1과 '1'이 같은 칸이 돼요. 값 그대로 키가 필요할 때 Map을 쓰는 이유를 해시 테이블에서 볼 수 있어요."},
    {"to":"javascript/equality-coercion","kind":"related","reason":"빈 배열이 JavaScript에서는 참이고 Python에서는 거짓인 것처럼, 참거짓과 비교의 차이는 두 언어의 형 변환 규칙에서 나와요. JavaScript 쪽 규칙은 동등 비교와 형 변환에서 이어서 보세요."}
  ],
  "sources": [
    {"title":"The Python Language Reference — Binary arithmetic operations (floor division, modulo)","url":"https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Built-in Functions — round()","url":"https://docs.python.org/3/library/functions.html#round","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Math.round()","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Number.MAX_SAFE_INTEGER","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

코딩 테스트는 Python으로, 일은 JavaScript로 하면 머릿속에서 계속 옮겨 적게 돼요. 대부분은 1:1로 옮겨지는데, 몇 군데는 **같은 모양의 식이 다른 값을 내요.** 음수 나머지, 반올림, 큰 정수, 빈 컨테이너의 참거짓, 딕셔너리 키가 대표적이에요.

오류도 없이 답만 틀리니까 무서워요. 미리 짝을 알아 두면 옮길 때 멈칫할 곳이 보여요.

## 이름부터 알고 가요

- **대응(mapping)**: 같은 목적을 가진 두 언어의 표현 짝이에요. 문법이 아니라 **동작**이 같아야 대응이에요.
- **바닥 나눗셈(floor division)**: 몫을 음의 무한대 쪽으로 내리는 나눗셈이에요. Python의 `//` 연산자가 이렇게 해요.
- **버림(truncation)**: 0 쪽으로 잘라 내는 거예요. JavaScript의 Math.trunc 함수가 이렇게 해요.
- **은행가 반올림(round half to even)**: 딱 .5면 짝수 쪽으로 반올림해요. Python의 round 함수가 이렇게 해요.
- **안전한 정수(safe integer)**: JavaScript number가 정확히 나타내는 정수 범위예요. ±(2의 53제곱 − 1)이고, Number.MAX_SAFE_INTEGER 상수에 들어 있어요.
- **비교 함수(comparator)**: JavaScript sort 메서드가 받는 함수예요. 두 값을 받아 앞이 먼저면 음수, 같으면 0, 뒤가 먼저면 양수를 돌려줘요. Python은 대신 key 함수를 받아요.

외국어 공부의 **가짜 친구(false friend)**를 떠올려 보세요. 생김새는 같은데 뜻이 다른 단어요. 위 함정들이 딱 그래요.

## 한 칸씩 따라가 봐요

작은 문제 하나를 옮겨 볼게요. "단어 개수를 세고, 많은 순으로(같으면 사전순) 두 개를 뽑아요." 단어는 b a c a b c a, 일곱 개예요.

```python
from collections import Counter
words = "b a c a b c a".split()
cnt = Counter(words)
top = sorted(cnt.items(), key=lambda kv: (-kv[1], kv[0]))[:2]
print(cnt)
print(top)
```

실행 결과

```text
Counter({'a': 3, 'b': 2, 'c': 2})
[('a', 3), ('b', 2)]
```

```js
const words = "b a c a b c a".split(" ");
const cnt = new Map();
for (const w of words) cnt.set(w, (cnt.get(w) ?? 0) + 1);
const top = [...cnt].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).slice(0, 2);
console.log(cnt);
console.log(top);
```

실행 결과

```text
Map(3) { 'b' => 2, 'a' => 3, 'c' => 2 }
[ [ 'a', 3 ], [ 'b', 2 ] ]
```

::: sketch
```json
{"caption":"단어 일곱 개를 Python Counter와 JavaScript Map으로 세고, 튜플 key와 || 비교 함수로 정렬하는 과정","kind":"frames","width":800,"height":362,"frames":[{"title":"처음","add":[{"id":"hw","type":"text","x":24,"y":30,"size":18,"tone":"mute","label":"단어"},{"id":"w0","type":"box","x":92,"y":12,"w":46,"h":40,"size":22,"label":"b"},{"id":"w1","type":"box","x":148,"y":12,"w":46,"h":40,"size":22,"label":"a"},{"id":"w2","type":"box","x":204,"y":12,"w":46,"h":40,"size":22,"label":"c"},{"id":"w3","type":"box","x":260,"y":12,"w":46,"h":40,"size":22,"label":"a"},{"id":"w4","type":"box","x":316,"y":12,"w":46,"h":40,"size":22,"label":"b"},{"id":"w5","type":"box","x":372,"y":12,"w":46,"h":40,"size":22,"label":"c"},{"id":"w6","type":"box","x":428,"y":12,"w":46,"h":40,"size":22,"label":"a"},{"id":"hp","type":"text","x":24,"y":92,"size":19,"tone":"blue","label":"Python: Counter"},{"id":"hj","type":"text","x":420,"y":92,"size":19,"tone":"blue","label":"JavaScript: Map"},{"id":"pe","type":"text","x":24,"y":130,"size":18,"tone":"mute","label":"(비었어요)"},{"id":"je","type":"text","x":420,"y":130,"size":18,"tone":"mute","label":"(비었어요)"}],"note":"단어 일곱 개를 차례로 세요. Counter도 Map도 아직 비어 있어요.","guess":{"ask":"첫 단어를 셀 때 cnt.get(\"b\") 결과는?","choices":["undefined","0","1"],"answer":["undefined"]}},{"title":"첫 단어","remove":["pe","je"],"add":[{"id":"w0","type":"box","x":92,"y":12,"w":46,"h":40,"size":22,"label":"b","tone":"red","fill":"hachure"},{"id":"pb","type":"box","x":24,"y":112,"w":180,"h":36,"size":20,"label":"'b': 1","tone":"red","fill":"hachure"},{"id":"jb","type":"box","x":420,"y":112,"w":180,"h":36,"size":20,"label":"'b' => 1","tone":"red","fill":"hachure"},{"id":"get","type":"text","x":420,"y":176,"size":18,"tone":"red","label":"cnt.get(\"b\") → undefined → ?? 0 → +1"}],"note":"첫 단어(b)를 세요. Map에서 cnt.get 결과는 ==undefined== 값이라서 ?? 연산자가 0으로 바꾸고, 1을 더해 넣어요. Python Counter는 없는 키를 0으로 쳐 줘요."},{"title":"세 단어째","remove":["get"],"add":[{"id":"w0","type":"box","x":92,"y":12,"w":46,"h":40,"size":22,"label":"b","tone":"gray"},{"id":"w1","type":"box","x":148,"y":12,"w":46,"h":40,"size":22,"label":"a","tone":"red","fill":"hachure"},{"id":"w2","type":"box","x":204,"y":12,"w":46,"h":40,"size":22,"label":"c","tone":"red","fill":"hachure"},{"id":"pb","type":"box","x":24,"y":112,"w":180,"h":36,"size":20,"label":"'b': 1"},{"id":"jb","type":"box","x":420,"y":112,"w":180,"h":36,"size":20,"label":"'b' => 1"},{"id":"pa","type":"box","x":24,"y":156,"w":180,"h":36,"size":20,"label":"'a': 1","tone":"red","fill":"hachure"},{"id":"ja","type":"box","x":420,"y":156,"w":180,"h":36,"size":20,"label":"'a' => 1","tone":"red","fill":"hachure"},{"id":"pc","type":"box","x":24,"y":200,"w":180,"h":36,"size":20,"label":"'c': 1","tone":"red","fill":"hachure"},{"id":"jc","type":"box","x":420,"y":200,"w":180,"h":36,"size":20,"label":"'c' => 1","tone":"red","fill":"hachure"}],"note":"세 단어(b, a, c)를 셌어요. 둘 다 **처음 본 순서**로 키를 넣어요."},{"title":"모두 셈","add":[{"id":"w1","type":"box","x":148,"y":12,"w":46,"h":40,"size":22,"label":"a","tone":"gray"},{"id":"w2","type":"box","x":204,"y":12,"w":46,"h":40,"size":22,"label":"c","tone":"gray"},{"id":"w3","type":"box","x":260,"y":12,"w":46,"h":40,"size":22,"label":"a","tone":"gray"},{"id":"w4","type":"box","x":316,"y":12,"w":46,"h":40,"size":22,"label":"b","tone":"gray"},{"id":"w5","type":"box","x":372,"y":12,"w":46,"h":40,"size":22,"label":"c","tone":"gray"},{"id":"w6","type":"box","x":428,"y":12,"w":46,"h":40,"size":22,"label":"a","tone":"gray"},{"id":"pb","type":"box","x":24,"y":112,"w":180,"h":36,"size":20,"label":"'b': 2"},{"id":"jb","type":"box","x":420,"y":112,"w":180,"h":36,"size":20,"label":"'b' => 2"},{"id":"pa","type":"box","x":24,"y":156,"w":180,"h":36,"size":20,"label":"'a': 3"},{"id":"ja","type":"box","x":420,"y":156,"w":180,"h":36,"size":20,"label":"'a' => 3"},{"id":"pc","type":"box","x":24,"y":200,"w":180,"h":36,"size":20,"label":"'c': 2"},{"id":"jc","type":"box","x":420,"y":200,"w":180,"h":36,"size":20,"label":"'c' => 2"}],"note":"일곱 단어를 다 셌어요. a 3번, b 2번, c 2번이에요. 두 언어의 칸 내용이 한 단어도 빠짐없이 같았어요.","guess":{"ask":"단어 b, c 모두 2번이에요. 누가 앞에 설까요?","choices":["b","c","들어온 순서대로"],"answer":["b"]}},{"title":"정렬 기준","remove":["pb","jb","pa","ja","pc","jc"],"add":[{"id":"kh","type":"text","x":24,"y":130,"size":18,"tone":"mute","label":"key 튜플 (작은 것이 앞)"},{"id":"pka","type":"box","x":24,"y":150,"w":220,"h":36,"size":20,"label":"(-3, 'a')"},{"id":"pkb","type":"box","x":24,"y":194,"w":220,"h":36,"size":20,"label":"(-2, 'b')","tone":"red"},{"id":"pkc","type":"box","x":24,"y":238,"w":220,"h":36,"size":20,"label":"(-2, 'c')","tone":"red"},{"id":"ch","type":"text","x":420,"y":130,"size":18,"tone":"mute","label":"단어 b, c 비교"},{"id":"c1","type":"text","x":420,"y":166,"size":19,"label":"y[1] - x[1] = 2 - 2 = 0"},{"id":"c2","type":"text","x":420,"y":202,"size":19,"tone":"red","label":"|| \"b\".localeCompare(\"c\") = -1"},{"id":"c3","type":"text","x":420,"y":238,"size":19,"tone":"blue","label":"음수 → b 먼저"}],"note":"Python은 key 튜플을 비교해요. 앞 칸(-3, -2, -2)이 같으면 뒤 칸(글자)을 봐요. JavaScript 비교 함수는 단어 b, c 쌍에서 2 − 2 = 0이 나와 **||** 뒤 식을 계산하고, \"b\".localeCompare(\"c\") 결과(-1)에 따라 b 단어를 앞에 둬요.","guess":{"ask":"앞에서 두 개를 자르면?","choices":["a, b","a, c","b, c"],"answer":["a, b"]}},{"title":"앞 두 개","remove":["ch","c1","c2","c3"],"add":[{"id":"pka","type":"box","x":24,"y":150,"w":220,"h":36,"size":20,"label":"(-3, 'a')","tone":"blue","fill":"hachure"},{"id":"pkb","type":"box","x":24,"y":194,"w":220,"h":36,"size":20,"label":"(-2, 'b')","tone":"blue","fill":"hachure"},{"id":"pkc","type":"box","x":24,"y":238,"w":220,"h":36,"size":20,"label":"(-2, 'c')","tone":"gray"},{"id":"jsa","type":"box","x":420,"y":150,"w":180,"h":36,"size":20,"label":"['a', 3]","tone":"blue","fill":"hachure"},{"id":"jsb","type":"box","x":420,"y":194,"w":180,"h":36,"size":20,"label":"['b', 2]","tone":"blue","fill":"hachure"},{"id":"jsc","type":"box","x":420,"y":238,"w":180,"h":36,"size":20,"label":"['c', 2]","tone":"gray"},{"id":"res","type":"text","x":24,"y":330,"size":20,"tone":"blue","label":"[:2] / .slice(0, 2) → a 3, b 2"}],"note":"정렬 결과에서 앞 두 개를 잘라요. 두 언어 모두 a(3), b(2)예요. 위 두 실행 결과와 같아요."}]}
```
:::

위 줄은 단어, 왼쪽은 Python의 Counter, 오른쪽은 JavaScript의 Map이에요. 빨간 칸이 이번에 바뀐 곳이에요. Counter를 찍으면 많은 순으로 보여 주지만, 안에 든 순서는 Map처럼 처음 본 순서(b, a, c)예요.

| Python | JavaScript | 옮길 때 생각할 것 |
|---|---|---|
| `Counter(words)` | `Map` + `get(w) ?? 0` | Counter가 없어서 "없으면 0"을 직접 써요 |
| `cnt.items()` | `[...cnt]` | Map을 펼치면 [키, 값] 배열이 나와요 |
| `key=lambda kv: (-kv[1], kv[0])` | `y[1] - x[1] \|\| x[0].localeCompare(y[0])` | 앞 기준이 0(같음)일 때만 다음 기준을 봐요 |
| `[:2]` | `.slice(0, 2)` | 둘 다 새 배열을 만들어요 |

## 이럴 땐 조심해요

결과가 갈리는 식을 두 언어로 돌려 봤어요.

```js
console.log("몫:", Math.floor(-7 / 2), Math.trunc(-7 / 2), "| -7 % 3:", -7 % 3);
console.log("반올림 2.5, 3.5, -2.5:", Math.round(2.5), Math.round(3.5), Math.round(-2.5));
console.log("2**53 + 1:", 2 ** 53 + 1, "| BigInt:", 2n ** 53n + 1n);
console.log("빈 배열 참?:", Boolean([]));
console.log("객체 키:", Object.keys({ 1: "a", "1": "b" }));
function f(x = []) { x.push(1); return x.length; }
console.log("기본값 인자 두 번:", f(), f());
```

실행 결과

```text
몫: -4 -3 | -7 % 3: -1
반올림 2.5, 3.5, -2.5: 3 4 -2
2**53 + 1: 9007199254740992 | BigInt: 9007199254740993n
빈 배열 참?: true
객체 키: [ '1' ]
기본값 인자 두 번: 1 1
```

```python
print("몫:", -7 // 2, int(-7 / 2), "| -7 % 3:", -7 % 3)
print("반올림 2.5, 3.5, -2.5:", round(2.5), round(3.5), round(-2.5))
print("2**53 + 1:", 2 ** 53 + 1)
print("빈 리스트 참?:", bool([]))
print("dict 키:", list({1: "a", "1": "b"}.keys()))
def f(x=[]):
    x.append(1)
    return len(x)
print("기본값 인자 두 번:", f(), f())
```

실행 결과

```text
몫: -4 -3 | -7 % 3: 2
반올림 2.5, 3.5, -2.5: 2 4 -2
2**53 + 1: 9007199254740993
빈 리스트 참?: False
dict 키: [1, '1']
기본값 인자 두 번: 1 2
```

- **나머지**: JavaScript의 % 연산자는 왼쪽 수의 부호를 따라서 -1이 나와요. Python은 오른쪽 수의 부호를 따라서 2가 나와요. Python은 `a == (a // b) * b + a % b` 식이 늘 맞도록 바닥 나눗셈과 짝을 맞췄어요. JavaScript에서 Python식 나머지는 `((a % b) + b) % b` 식으로 구해요.
- **반올림**: Python은 2.5를 짝수 쪽(2)으로, JavaScript의 Math.round 함수는 .5를 늘 위쪽으로 올려요(2.5는 3, -2.5는 -2).
- **큰 정수**: JavaScript는 2의 53제곱을 넘으면 정수가 틀려요. 큰 곱이나 누적합은 BigInt(숫자 뒤에 n)로 옮겨요.
- **빈 컨테이너**: Python은 빈 리스트가 거짓이지만 JavaScript는 빈 배열도 참이에요. 비었는지는 length 속성으로 봐요.
- **객체 키**: JavaScript 일반 객체는 키를 문자열로 바꿔서 1과 "1"이 한 칸이 돼요. 값 그대로 키가 필요하면 Map을 써요.
- **기본값 인자**: Python 기본값은 def 문이 실행될 때 **한 번만** 만들어져 호출끼리 함께 써요(1, 2). JavaScript는 호출마다 새로 계산해요(1, 1).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**같은 점**

이름은 값을 가리키고, 리스트·객체를 대입하면 같은 것을 함께 써요. 함수는 값처럼 넘길 수 있고 클로저를 만들어요. 비동기는 이벤트 루프 하나 위의 async/await예요.
:::
::: col
**다른 점**

정수는 자릿수 제한 없음 ↔ 64비트 실수(+BigInt)예요. 빈 컨테이너는 거짓 ↔ 빈 배열·객체도 참이에요. 내용 비교는 == 연산자 ↔ 내용을 비교하는 연산자가 따로 없어요.
:::
::::

## 스스로 확인해 봐요

::: check
Python의 `-7 // 2` 식과 `-7 % 3` 식을 JavaScript로 정확히 옮겨 보세요.

몫은 `Math.floor(-7 / 2)` 식으로 -4, 나머지는 `((-7 % 3) + 3) % 3` 식으로 2예요. Math.trunc 함수나 % 연산자를 그대로 쓰면 -3, -1이 나와서 틀려요.
:::

::: check
그림에서 단어 b, c 모두 2번이에요. JavaScript 비교 함수에서 `||` 연산자가 둘의 순서를 어떻게 정하는지 말해 보세요.

첫 기준의 차(2 − 2)가 0이면 거짓으로 취급돼서 `||` 연산자가 다음 식(`"b".localeCompare("c")`)을 계산해요. 그 값이 음수(-1)라 b 단어가 앞에 서요. 차가 0이 아니면 그 값이 그대로 결과예요.
:::

::: check
안 보고 다시 만들어 보기: 단어 목록 "x y x z y x"로 위 두 코드를 종이에 따라가서, 두 언어의 Counter·Map 상태와 최종 결과를 적어 보세요.

두 언어 모두 x 3, y 2, z 1이고, 결과는 x와 y예요. Map은 처음 본 순서(x, y, z)로 들어 있어요.
:::
