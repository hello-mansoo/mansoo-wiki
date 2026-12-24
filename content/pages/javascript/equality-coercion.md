---
{
  "title": "==와 ===, 형 변환",
  "titleEn": "Equality Operators · Type Coercion",
  "summary": "느슨한 비교는 타입이 다르면 정해진 순서로 한쪽을 바꾸고, 엄격 비교는 바로 false예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["equality","coercion","types"],
  "links": [
    {"to":"javascript/primitive-object","kind":"builds_on","reason":"객체가 느슨한 비교(==)에 끼면 먼저 원시값으로 바뀌어요(ToPrimitive). 원시값과 객체의 차이를 알아야 이 변환 단계가 왜 있는지 보여요."},
    {"to":"python/is-vs-eq","kind":"contrasts","reason":"Python의 같음 비교(==)는 타입이 다르면 대개 바꾸지 않고 False이고, 같은 객체인지는 is로 따로 봐요. JavaScript는 느슨한 비교(==)가 형 변환을 하고 엄격 비교(===)가 객체 동일성을 보니, 두 언어의 같음 규칙을 나란히 놓고 보면 좋아요."},
    {"to":"cs/floating-point","kind":"related","reason":"NaN이 자기 자신과도 같지 않은 건 JavaScript 형 변환 규칙이 아니라 IEEE 754 부동소수점 규칙이에요. Python의 float('nan')도 똑같이 동작해요."},
    {"to":"javascript/array-methods","kind":"then","reason":"비교 함수 없이 배열 sort를 부르면 원소를 문자열로 바꿔 비교해요. 형 변환 규칙이 정렬 결과까지 바꾸는 대표 사례라 다음에 보면 좋아요."}
  ],
  "sources": [
    {"title":"ECMAScript Language Specification (draft) — §7.2.13 IsLooselyEqual, §7.2.14 IsStrictlyEqual, §7.1.1 ToPrimitive","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"},
    {"title":"Equality comparisons and sameness","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

폼에 입력한 "3"과 숫자 3은 같은 걸까요? 입력값은 늘 문자열이고, API 응답의 숫자도 가끔 문자열로 와요. 그런데 `"3" + 1` 식은 "31"이고 `"3" - 1` 식은 2예요. `[] == false` 식은 true인데, 빈 배열은 if 문에서 참으로 통과해요.

이상해 보이는 결과들이지만 외울 필요는 없어요. **명세에 적힌 변환 순서** 하나에서 모두 나오거든요. 그 순서를 한 번 따라가 보면 왜 대부분의 코드가 엄격 동등(===)을 쓰는지도 보여요.

## 이름부터 알고 가요

- **엄격 동등(strict equality, ===)**: 타입이 다르면 바로 false예요. 같으면 값을 비교하고, 객체면 같은 객체인지 봐요. 명세 이름은 IsStrictlyEqual이에요.
- **느슨한 동등(loose equality, ==)**: 타입이 다르면 한쪽을 바꿔서 **다시 비교**해요. 명세 이름은 IsLooselyEqual이에요.
- **형 변환(type coercion)**: 연산에 맞는 타입으로 값을 저절로 바꾸는 일이에요. 숫자로 바꾸는 ToNumber, 문자열로 바꾸는 ToString, 객체를 원시값으로 바꾸는 ToPrimitive가 있어요. ToPrimitive는 객체의 valueOf() 메서드를 먼저 부르고, 결과가 원시값이 아니면 toString() 메서드를 불러요.
- **참 같은 값·거짓 같은 값(truthy·falsy)**: if 문이 값을 참·거짓으로 읽는 규칙(ToBoolean)이에요. 거짓 같은 값은 false, 0, -0, 0n, 빈 문자열, null, undefined, NaN뿐이에요.

비유하면 느슨한 동등은 **통역사를 끼운 대화**예요. 말이 다르면 한쪽을 통역해서 다시 맞춰 보죠. 문제는 통역이 여러 번 이어지면 처음 뜻과 멀어진다는 거예요.

## 한 칸씩 따라가 봐요

`[] == false` 식을 명세 순서대로 따라가 볼게요. 규칙은 하나예요. **타입이 같아질 때까지, 왼쪽 목록에서 처음 맞는 규칙으로 한쪽을 바꿔 다시 비교해요.**

::: sketch
```json
{"caption":"[] == false를 명세의 규칙 순서대로 바꿔 가며 비교하는 과정","kind":"frames","width":760,"height":400,"frames":[{"title":"처음","add":[{"id":"lh","type":"text","x":24,"y":30,"size":18,"tone":"mute","label":"규칙은 위에서부터 차례로 봐요"},{"id":"r0","type":"text","x":24,"y":64,"size":18,"tone":"mute","label":"① 타입이 같나? → 엄격 비교(===)"},{"id":"r1","type":"text","x":24,"y":106,"size":18,"tone":"mute","label":"② null과 undefined끼리? → true"},{"id":"r2","type":"text","x":24,"y":148,"size":18,"tone":"mute","label":"③ 숫자와 문자열? → 문자열을 숫자로"},{"id":"r3","type":"text","x":24,"y":190,"size":18,"tone":"mute","label":"④ 불리언이 있나? → 숫자로"},{"id":"r4","type":"text","x":24,"y":232,"size":18,"tone":"mute","label":"⑤ 객체와 원시값? → 객체를 원시값으로"},{"id":"r5","type":"text","x":24,"y":274,"size":18,"tone":"mute","label":"⑥ 그 밖 → false"},{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"[]"},{"id":"eqs","type":"text","x":556,"y":102,"size":24,"label":"=="},{"id":"by","type":"box","x":596,"y":74,"w":104,"h":56,"size":24,"label":"false"},{"id":"tx","type":"text","x":448,"y":150,"size":18,"tone":"mute","label":"객체"},{"id":"ty","type":"text","x":604,"y":150,"size":18,"tone":"mute","label":"불리언"},{"id":"ch0","type":"text","x":440,"y":254,"size":18,"tone":"blue","label":"[] == false"}],"note":"왼쪽은 배열(객체), 오른쪽은 불리언이에요. 느슨한 비교는 타입이 다르면 왼쪽 규칙 목록을 ==위에서부터== 보다가, 처음 맞는 규칙으로 한쪽을 바꿔요.","guess":{"ask":"처음 걸리는 규칙은 무엇일까요?","choices":["①","④","⑤"],"answer":["④"]}},{"title":"④ 불리언을 숫자로","add":[{"id":"r3","type":"text","x":24,"y":190,"size":18,"tone":"red","label":"④ 불리언이 있나? → 숫자로"},{"id":"by","type":"box","x":596,"y":74,"w":104,"h":56,"size":24,"label":"0","tone":"red"},{"id":"ty","type":"text","x":604,"y":150,"size":18,"tone":"mute","label":"숫자"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"false → 숫자 0"},{"id":"ch0","type":"text","x":440,"y":254,"size":18,"tone":"mute","label":"[] == false"},{"id":"ch1","type":"text","x":440,"y":282,"size":18,"tone":"blue","label":"→ [] == 0"}],"note":"①~③은 맞지 않고 **④ 불리언이 있나?**가 걸려요. false를 숫자로 바꾸면 **0**이에요. 이제 [] == 0을 처음부터 다시 비교해요.","guess":{"ask":"[] == 0에서 다음에 걸리는 규칙은?","choices":["③","④","⑤","⑥"],"answer":["⑤"]}},{"title":"⑤ valueOf()","add":[{"id":"r3","type":"text","x":24,"y":190,"size":18,"tone":"mute","label":"④ 불리언이 있나? → 숫자로"},{"id":"r4","type":"text","x":24,"y":232,"size":18,"tone":"red","label":"⑤ 객체와 원시값? → 객체를 원시값으로"},{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"[]","tone":"red"},{"id":"by","type":"box","x":596,"y":74,"w":104,"h":56,"size":24,"label":"0"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"valueOf() → []"},{"id":"why","type":"text","x":440,"y":218,"size":18,"tone":"mute","label":"객체라서 버려요"}],"note":"객체와 숫자라 **⑤**가 걸려요. 객체를 원시값으로 바꾸려고 먼저 valueOf() 메서드를 불러요. 배열의 valueOf() 메서드는 ==배열 자신==을 돌려줘서, 원시값이 아니니 버려요."},{"title":"⑤ toString()","add":[{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"\"\"","tone":"red"},{"id":"tx","type":"text","x":448,"y":150,"size":18,"tone":"mute","label":"문자열"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"toString() → \"\""},{"id":"why","type":"text","x":440,"y":218,"size":18,"tone":"mute","label":"원시값이라 이걸 써요"},{"id":"ch1","type":"text","x":440,"y":282,"size":18,"tone":"mute","label":"→ [] == 0"},{"id":"ch2","type":"text","x":440,"y":310,"size":18,"tone":"blue","label":"→ \"\" == 0"}],"note":"그래서 toString() 메서드를 불러요. 빈 배열은 빈 문자열 **\"\"**이 돼요. 이제 \"\" == 0이에요.","guess":{"ask":"\"\" == 0에서 \"\"는 무엇으로 바뀔까요?","choices":["0","NaN","false"],"answer":["0"]}},{"title":"③ 문자열을 숫자로","remove":["why"],"add":[{"id":"r2","type":"text","x":24,"y":148,"size":18,"tone":"red","label":"③ 숫자와 문자열? → 문자열을 숫자로"},{"id":"r4","type":"text","x":24,"y":232,"size":18,"tone":"mute","label":"⑤ 객체와 원시값? → 객체를 원시값으로"},{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"0","tone":"red"},{"id":"tx","type":"text","x":448,"y":150,"size":18,"tone":"mute","label":"숫자"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"\"\" → 숫자 0"},{"id":"ch2","type":"text","x":440,"y":310,"size":18,"tone":"mute","label":"→ \"\" == 0"},{"id":"ch3","type":"text","x":440,"y":338,"size":18,"tone":"blue","label":"→ 0 == 0"}],"note":"문자열과 숫자라 **③**이 걸려요. 빈 문자열을 숫자로 바꾸면 **0**이에요.","guess":{"ask":"0 == 0의 최종 결과는?","choices":["true","false"],"answer":["true"]}},{"title":"① 같은 타입","add":[{"id":"r0","type":"text","x":24,"y":64,"size":18,"tone":"red","label":"① 타입이 같나? → 엄격 비교(===)"},{"id":"r2","type":"text","x":24,"y":148,"size":18,"tone":"mute","label":"③ 숫자와 문자열? → 문자열을 숫자로"},{"id":"bx","type":"box","x":440,"y":74,"w":104,"h":56,"size":24,"label":"0","tone":"blue"},{"id":"by","type":"box","x":596,"y":74,"w":104,"h":56,"size":24,"label":"0","tone":"blue"},{"id":"what","type":"text","x":440,"y":190,"size":20,"tone":"red","label":"0 === 0 → true"},{"id":"fin","type":"text","x":440,"y":372,"size":22,"tone":"blue","label":"결과: true"}],"note":"드디어 둘 다 숫자예요. **①**에 따라 엄격 비교로 보고, 0과 0은 같아서 결과는 ==true==예요. 규칙 네 번을 거쳤어요."}]}
```
:::

왼쪽 목록은 IsLooselyEqual의 단계를 순서대로 줄인 거예요(큰 정수 bigint 규칙은 뺐어요). 빨간 줄이 이번에 걸린 규칙, 빨간 상자가 바뀐 쪽이에요. 아래 파란 줄은 지금까지 바뀐 식이에요.

같은 규칙으로 여러 식을 실제로 돌려 볼게요. `padEnd(18)` 메서드는 문자열 뒤를 공백으로 채워 줄을 맞춰요.

```js
const rows = [
  ['1 == "1"', 1 == "1"], ['0 == ""', 0 == ""], ['"0" == ""', "0" == ""],
  ['[] == false', [] == false], ['null == undefined', null == undefined],
  ['null == 0', null == 0], ['null >= 0', null >= 0],
  ['NaN == NaN', NaN == NaN], ['[1,2] == "1,2"', [1, 2] == "1,2"],
];
for (const [k, v] of rows) console.log(k.padEnd(18), v);
console.log('"3" + 1 =', "3" + 1, '| "3" - 1 =', "3" - 1);
```

실행 결과

```text
1 == "1"           true
0 == ""            true
"0" == ""          false
[] == false        true
null == undefined  true
null == 0          false
null >= 0          true
NaN == NaN         false
[1,2] == "1,2"     true
"3" + 1 = 31 | "3" - 1 = 2
```

## 왜 이렇게 돼요?

1. JavaScript는 처음에 폼 문자열을 다루는 짧은 스크립트용이었어요. 그래서 문자열 "5"와 숫자 5를 그냥 같다고 보기를 바랐어요.
2. 그래서 느슨한 동등은 **숫자 쪽으로** 맞춰 비교해요. 불리언은 숫자로, 객체는 원시값으로 먼저 바꿔요.
3. 하지만 변환이 이어지면 "A와 B가 같고 B와 C가 같으면 A와 C도 같다"는 성질(추이성, transitivity)이 깨져요. 0과 빈 문자열이 같고 0과 문자열 "0"도 같은데, 빈 문자열과 "0"은 달라요. 둘 다 문자열이라 변환 없이 글자를 비교하거든요.
4. 더하기(+)만 문자열 쪽으로 가는 이유는, 더하기 연산자가 문자열 이어 붙이기도 하기 때문이에요. 한쪽이라도 문자열이면 문자열로 바꿔요. 빼기·곱하기·나누기는 숫자 연산뿐이라 숫자로 바꿔요.

## 이럴 땐 조심해요

- **null은 느슨한 비교에서 특별해요.** null은 undefined와만 같고 0과는 달라요. 그런데 null >= 0 비교는 true예요. 크기 비교는 이 규칙을 쓰지 않고 null을 숫자 0으로 바꾸거든요. 그래서 `x == null` 식은 "null이거나 undefined" 검사로 흔히 써요. 권할 만한 거의 유일한 == 사용법이에요.
- **NaN은 자기 자신과도 달라요.** 확인은 `Number.isNaN(x)` 함수로 해요. 배열 메서드 indexOf는 엄격 동등(===)을 써서 NaN을 못 찾고, includes는 NaN끼리 같다고 보는 SameValueZero 규칙이라 찾아요. `Object.is` 함수(SameValue 규칙)는 여기에 더해 0과 -0까지 구분해요.
- **객체와 비교하면 사용자 코드가 돌 수 있어요.** 느슨한 비교가 객체의 valueOf() 메서드를 불러서, 비교 한 번에 우리가 만든 함수가 실행돼요.
- **truthy와 `== true` 비교는 달라요.** 빈 배열은 if를 통과하지만 `[] == true` 식은 false예요(true는 1로, 빈 배열은 빈 문자열을 거쳐 0으로).

```js
console.log([NaN].includes(NaN), [NaN].indexOf(NaN));
console.log(Object.is(NaN, NaN), Object.is(0, -0), 0 === -0);
const obj = { valueOf() { console.log("  valueOf 호출"); return 42; } };
console.log("obj == 42:", obj == 42);
console.log("[] == true:", [] == true, "| Boolean([]):", Boolean([]));
```

실행 결과

```text
true -1
true false true
  valueOf 호출
obj == 42: true
[] == true: false | Boolean([]): true
```

::: fold
**Python을 안다면**

```python
print(1 == "1", True == 1, [] == False, bool([]))
try:
    print("3" + 1)
except TypeError as e:
    print("TypeError:", e)
nan = float("nan")
print(nan == nan, nan in [nan], float("nan") in [nan])
```

실행 결과

```text
False True False False
TypeError: can only concatenate str (not "int") to str
False True False
```

- Python은 문자열과 숫자를 섞으면 바꾸지 않아요. 같은지 비교하면 False, 더하면 TypeError예요. 다만 bool이 int의 하위 클래스라 True와 1은 같아요.
- Python의 in 연산자는 먼저 **같은 객체인지** 보고, 그다음 값이 같은지(==) 봐요. 그래서 같은 nan 객체는 찾고 새로 만든 nan은 못 찾아요. JavaScript includes는 아무 NaN이나 찾아요.
- 빈 리스트와 빈 문자열은 Python에서 둘 다 거짓이에요. JavaScript에서는 빈 문자열만 거짓이에요.
:::

## 스스로 확인해 봐요

::: check
빈 문자열과 "0"을 느슨하게(==) 비교하면 false인데, 0과 빈 문자열, 0과 "0"은 둘 다 true예요. 왜 그럴까요?

빈 문자열과 "0"은 둘 다 문자열이라(규칙 ①) 바꾸지 않고 글자를 비교해요. 나머지 둘은 숫자와 문자열이라(규칙 ③) 문자열을 숫자로 바꾸는데, 빈 문자열과 "0" 모두 0이 돼요.
:::

::: check
안 보고 다시 만들어 보기: `[1,2] == "1,2"` 식이 true가 되는 과정을 그림처럼 규칙 번호와 함께 적어 보세요.

객체와 문자열이니 ⑤로 배열을 원시값으로 바꿔요. valueOf() 메서드는 배열 자신을 돌려줘서 버리고, toString() 메서드는 "1,2"를 돌려줘요. 이제 둘 다 문자열이라 ①로 "1,2" === "1,2", 결과는 true예요.
:::

::: check
값이 null이나 undefined인지 한 번에 검사하는 식을 쓰고, 그 식이 0이나 빈 문자열을 잡지 않는 이유를 말해 보세요.

`x == null` 식이에요. null은 규칙 ②에서 undefined와만 같다고 정해져 있고, 숫자나 문자열로 바뀌는 규칙을 타지 않아요. 그래서 0과 빈 문자열은 ⑥까지 내려가 false예요.
:::
