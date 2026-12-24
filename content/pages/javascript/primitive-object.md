---
{
  "title": "원시값과 객체",
  "titleEn": "Primitive Values · Objects",
  "summary": "원시값은 칸에 값이 그대로 들어가고, 객체는 칸에 참조만 들어가요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["types","reference","mutability"],
  "links": [
    {"to":"python/names-objects","kind":"contrasts","reason":"Python은 정수까지 모두 객체이고 이름은 객체를 가리키기만 해요. JavaScript처럼 원시값을 따로 두지 않아도 '대입은 같은 것을 가리키게 하기'라는 점은 같아서, 둘을 나란히 보면 참조가 더 또렷해져요."},
    {"to":"python/mutable-immutable","kind":"related","reason":"JavaScript 원시값이 불변이라 대입으로 나눠 써도 안전하듯, Python의 int·str·tuple도 불변이라 여러 이름이 같은 객체를 가리켜도 문제가 없어요. 불변이 왜 공유를 안전하게 만드는지 Python 쪽에서 다시 확인해 보세요."},
    {"to":"javascript/equality-coercion","kind":"then","reason":"엄격 동등(===)은 원시값이면 값을, 객체면 같은 객체인지를 비교해요. 원시값과 객체의 차이를 알고 나면 비교 규칙이 왜 그렇게 생겼는지 보여요."},
    {"to":"javascript/react-rendering","kind":"applies","reason":"React는 이전 상태와 새 상태를 Object.is로 비교해요. 객체를 고쳐서 같은 참조로 넘기면 '안 바뀜'으로 보고 다시 그리지 않으니, 참조 규칙을 알면 상태 갱신 버그를 피할 수 있어요."},
    {"to":"javascript/garbage-collection","kind":"then","reason":"객체에는 참조로만 닿을 수 있어요. 어떤 변수에서도 참조가 이어지지 않으면 가비지 컬렉션이 그 객체를 치우니, 참조를 알면 메모리가 언제 풀리는지도 보여요."}
  ],
  "sources": [
    {"title":"JavaScript data types and data structures","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Primitive (Glossary)","url":"https://developer.mozilla.org/en-US/docs/Glossary/Primitive","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification — ECMAScript Language Types","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

변수 b에 a를 옮겨 담고 b만 고쳤는데 a까지 바뀌어 있으면 당황스럽죠? 그런데 숫자로 똑같이 해 보면 a는 그대로예요. 왜 어떤 값은 따로 놀고, 어떤 값은 같이 바뀔까요?

답은 **변수 칸에 무엇이 들어 있느냐**예요. 숫자나 문자열은 값 자체가 칸에 들어가요. 객체는 "저기 있는 그 객체"를 가리키는 표시만 칸에 들어가요. 이 차이 하나로 대입, 함수 인자, 같은지 비교하기, React가 화면을 다시 그리는지까지 설명돼요.

## 이름부터 알고 가요

- **원시값(primitive value)**: 객체가 아닌 값이에요. 문자열(string), 숫자(number), 큰 정수(bigint), 참·거짓(boolean), undefined, 심볼(symbol), null, 이렇게 7가지예요. 모두 **불변(immutable)**이라 한번 만든 값은 고칠 수 없어요.
- **객체(object)**: 이름 붙은 속성(property)들의 모음이에요. 배열, 함수, Map도 객체예요. 속성을 고칠 수 있어서 **가변(mutable)**이라고 해요.
- **참조(reference)**: 객체는 메모리 어딘가에 따로 있고, 변수 칸에는 그 객체를 가리키는 값이 들어가요. 이 가리키는 값을 흔히 참조라고 불러요. 명세의 공식 용어는 아니지만 동작을 그대로 설명해 줘요.
- **힙(heap)**: 객체들이 사는 메모리 영역을 부르는 이름이에요. 아래 그림의 오른쪽이에요.

비유하면 원시값은 **쪽지에 적힌 숫자**이고, 참조는 **사물함 번호표**예요. 쪽지를 베껴 주면 각자 쪽지를 갖지만, 번호표를 베껴 주면 둘이 같은 사물함을 열게 되죠.

## 한 칸씩 따라가 봐요

변수 넷을 차례로 만들고 하나씩 고쳐 볼게요. `{ n: 1 }` 모양은 속성 n의 값이 1인 객체를 만드는 문법(객체 리터럴)이고, `[1, 2]` 모양은 배열을 만드는 문법이에요. `===` 연산자는 두 값이 같은지 보는 엄격 동등 비교예요.

```js
let a = 1;
let b = a;      // 값 1을 복사해요
b = b + 1;
const o = { n: 1 };
const p = o;    // 같은 객체를 가리키는 참조를 복사해요
p.n = 2;
console.log(a, b, o.n, o === p);
console.log([1, 2] === [1, 2]);
```

실행 결과

```text
1 2 2 true
false
```

::: sketch
```json
{"caption":"원시값은 칸에 값이 복사되고, 객체는 참조만 복사되어 같은 객체를 함께 가리키는 모습","kind":"frames","width":720,"height":400,"frames":[{"title":"let a = 1","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"let a = 1;"},{"id":"lh","type":"text","x":24,"y":66,"size":18,"tone":"mute","label":"변수 칸"},{"id":"rh","type":"text","x":430,"y":66,"size":18,"tone":"mute","label":"객체가 사는 곳 (힙)"},{"id":"na","type":"text","x":44,"y":114,"size":22,"label":"a"},{"id":"sa","type":"box","x":84,"y":92,"w":150,"h":44,"size":22,"tone":"red","label":"1"}],"note":"칸 a에 숫자 **1**이 그대로 들어가요. 원시값은 값 자체가 칸에 담겨요."},{"title":"let b = a","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"let b = a;"},{"id":"sa","type":"box","x":84,"y":92,"w":150,"h":44,"size":22,"label":"1"},{"id":"nb","type":"text","x":44,"y":174,"size":22,"label":"b"},{"id":"sb","type":"box","x":84,"y":152,"w":150,"h":44,"size":22,"tone":"red","label":"1"}],"note":"칸 b에 a의 값 1이 ==복사==돼요. 이제 a와 b는 각자 1을 하나씩 가져요.","guess":{"ask":"b = b + 1 뒤 칸 a의 값은?","choices":["1","2"],"answer":["1"]}},{"title":"b = b + 1","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"b = b + 1;"},{"id":"sb","type":"box","x":84,"y":152,"w":150,"h":44,"size":22,"tone":"red","label":"2"}],"note":"b에 새 값 **2**를 넣어요. a는 자기 칸에 1을 따로 갖고 있어서 그대로예요."},{"title":"객체 만들기","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"const o = { n: 1 };"},{"id":"sb","type":"box","x":84,"y":152,"w":150,"h":44,"size":22,"label":"2"},{"id":"no","type":"text","x":44,"y":234,"size":22,"label":"o"},{"id":"so","type":"box","x":84,"y":212,"w":150,"h":44,"size":22,"tone":"red","label":"참조 →"},{"id":"ro","type":"arrow","x":238,"y":234,"x2":424,"y2":189,"tone":"red"},{"id":"o1","type":"box","x":430,"y":172,"w":220,"h":50,"size":22,"label":"#1  { n: 1 }"}],"note":"`{ n: 1 }` 객체는 오른쪽(힙)에 생기고, 칸 o에는 그 객체를 가리키는 ==참조==만 들어가요.","guess":{"ask":"const p = o 뒤 오른쪽 객체는 몇 개일까요?","choices":["1개","2개"],"answer":["1개"]}},{"title":"const p = o","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"const p = o;"},{"id":"so","type":"box","x":84,"y":212,"w":150,"h":44,"size":22,"label":"참조 →"},{"id":"ro","type":"arrow","x":238,"y":234,"x2":424,"y2":189,"tone":"blue"},{"id":"np","type":"text","x":44,"y":294,"size":22,"label":"p"},{"id":"sp","type":"box","x":84,"y":272,"w":150,"h":44,"size":22,"tone":"red","label":"참조 →"},{"id":"rp","type":"arrow","x":238,"y":294,"x2":424,"y2":205,"tone":"red"}],"note":"p에는 o의 참조가 복사돼요. 화살표가 둘이지만 **객체는 #1 하나**예요.","guess":{"ask":"p.n = 2 뒤 o.n으로 읽으면?","choices":["1","2"],"answer":["2"]}},{"title":"p.n = 2","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"p.n = 2;"},{"id":"sp","type":"box","x":84,"y":272,"w":150,"h":44,"size":22,"label":"참조 →"},{"id":"rp","type":"arrow","x":238,"y":294,"x2":424,"y2":205,"tone":"blue"},{"id":"o1","type":"box","x":430,"y":172,"w":220,"h":50,"size":22,"tone":"red","fill":"hachure","label":"#1  { n: 2 }"},{"id":"read","type":"text","x":24,"y":352,"size":20,"tone":"blue","label":"o.n으로 읽어도 → 2"}],"note":"p를 통해 #1의 n을 **2**로 고쳤어요. o도 같은 #1을 가리키니까 o.n으로 읽어도 2예요.","guess":{"ask":"[1, 2] === [1, 2]의 결과는?","choices":["true","false"],"answer":["false"]}},{"title":"[1, 2] === [1, 2]","remove":["read"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"[1, 2] === [1, 2]"},{"id":"o1","type":"box","x":430,"y":172,"w":220,"h":50,"size":22,"label":"#1  { n: 2 }"},{"id":"o2","type":"box","x":430,"y":262,"w":220,"h":50,"size":22,"tone":"red","fill":"hachure","label":"#2  [1, 2]"},{"id":"o3","type":"box","x":430,"y":326,"w":220,"h":50,"size":22,"tone":"red","fill":"hachure","label":"#3  [1, 2]"},{"id":"eq","type":"text","x":24,"y":352,"size":20,"tone":"red","label":"#2 === #3 → false  (서로 다른 객체)"}],"note":"`[1, 2]` 배열 리터럴을 두 번 쓰면 배열 객체가 ==두 개== 생겨요. 내용은 같아도 서로 다른 객체라 `===` 결과는 **false**예요."}]}
```
:::

왼쪽은 변수 칸, 오른쪽은 객체가 사는 곳이에요. 빨간 칸은 이번 줄에서 바뀐 곳, 파란 화살표는 참조예요. #1, #2 같은 번호는 설명하려고 붙인 이름이에요.

## 왜 이렇게 돼요?

1. 원시값은 바뀌지 않아요. 바뀌지 않는 값은 복사하든 나눠 쓰든 겉으로 차이가 없어요. 그래서 "값이 복사된다"고 생각해도 틀리지 않아요.
2. 객체는 크고 바뀔 수 있어요. 대입할 때마다 통째로 복사하면 느리고, 여러 곳에서 같은 객체를 함께 고칠 수도 없어요. 그래서 참조만 복사해요.
3. 같은 이유로 엄격 동등 비교는 객체 내용을 훑지 않고 "같은 객체인가"만 봐요. 내용 비교는 끝없이 깊거나 서로를 가리키는 객체(순환 참조) 때문에 정하기 어렵고 비싸거든요.

## 이럴 땐 조심해요

**함수 인자도 참조를 복사해요.** 함수 안에서 인자에 새 객체를 대입하면 바깥과 상관없지만, 속성을 고치면 바깥 객체가 바뀌어요. 이걸 공유에 의한 호출(call by sharing)이라고 불러요.

```js
"use strict";
const o = { n: 1 };
function reassign(x) { x = { n: 99 }; }
function mutate(x) { x.n = 99; }
reassign(o); console.log("reassign 뒤:", o.n);
mutate(o);   console.log("mutate 뒤:", o.n);

const s = "abc";
console.log(s.toUpperCase(), s);
try { s[0] = "X"; } catch (e) { console.log(e.constructor.name + ":", e.message); }
console.log(typeof null);
const frozen = Object.freeze({ inner: { n: 1 } });
frozen.inner.n = 2;
console.log("얕은 freeze:", frozen.inner.n);
```

실행 결과

```text
reassign 뒤: 1
mutate 뒤: 99
ABC abc
TypeError: Cannot assign to read only property '0' of string 'abc'
object
얕은 freeze: 2
```

- **원시값은 고칠 수 없어요.** `toUpperCase()` 메서드는 새 문자열을 돌려줄 뿐, 원래 문자열은 그대로예요. 맨 위의 `"use strict"` 줄로 켜는 엄격 모드(strict mode)가 아니면, 글자를 바꾸는 줄은 오류도 없이 **조용히 무시돼요**.
- **원시값에 메서드가 있는 이유**: 원시값에서 속성을 읽으면 엔진이 잠깐 래퍼 객체(wrapper object, String·Number 같은 것)를 만들어 읽고 버려요.
- **`typeof null` 결과는 "object"예요.** 초기 구현의 실수가 호환성 때문에 남은 거예요. null인지는 `x === null` 식으로 확인해요.
- **const는 칸을 잠글 뿐 객체를 잠그지 않아요.** `Object.freeze` 함수도 한 겹만 잠가요(위에서 inner.n은 바뀌었죠). 깊게 복사하려면 `structuredClone` 함수를 써요. 함수가 든 객체는 복사하지 못해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**원시값 (쪽지)**

칸에 값 자체가 들어가요. 대입하면 값이 복사되고, 고칠 수 없어서 늘 새 값을 만들어요. 엄격 동등 비교는 값을 봐요.
:::
::: col
**객체 (사물함 번호표)**

칸에 참조가 들어가요. 대입하면 참조만 복사되어 같은 객체를 함께 써요. 엄격 동등 비교는 같은 객체인지를 봐요.
:::
::::

::: fold
**Python을 안다면**

```python
a = 1
b = a
b = b + 1
o = {"n": 1}
p = o
p["n"] = 2
print(a, b, o["n"], o is p)
print([1, 2] == [1, 2], [1, 2] is [1, 2])
```

실행 결과

```text
1 2 2 True
True False
```

- 같은 점: 대입은 "같은 것을 가리키게 하기"예요. dict도 p로 고치면 o에서 보여요.
- 다른 점: Python에는 원시값이 따로 없어요. 정수 1도 int 객체지만, 불변이라 JavaScript 원시값처럼 동작해요.
- Python의 `==` 연산자는 리스트 **내용**을 비교하고, 같은 객체인지는 `is` 연산자로 봐요. JavaScript의 `===` 연산자는 객체일 때 Python의 `is` 연산자와 같은 일을 해요.
:::

## 스스로 확인해 봐요

::: check
`function f(arr) { arr = []; }` 함수와 `function g(arr) { arr.length = 0; }` 함수를 각각 부르면 바깥 배열은 어떻게 될까요?

f는 인자 칸에 새 배열을 넣을 뿐이라 바깥 배열은 그대로예요. g는 같은 배열 객체의 속성을 고치니까 바깥 배열이 비워져요.
:::

::: check
const로 만든 객체의 속성을 바꿀 수 있는 이유를 "칸"과 "객체"라는 말로 설명해 보세요.

const는 변수 칸에 다른 것을 넣지 못하게 막을 뿐이에요. 칸이 가리키는 객체 자체는 여전히 고칠 수 있어요.
:::

::: check
안 보고 다시 그려 보기: 종이에 왼쪽 칸 넷(a, b, o, p)과 오른쪽 객체 자리를 그리고, 위 코드 여섯 줄을 한 줄씩 따라가 보세요.

a=1, b=2이고, o와 p의 화살표는 같은 객체 하나를 가리켜요. 그 객체는 마지막에 { n: 2 }예요.
:::
