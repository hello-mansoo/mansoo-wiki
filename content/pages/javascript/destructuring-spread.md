---
{
  "title": "구조 분해와 스프레드",
  "titleEn": "Destructuring · Spread Syntax",
  "summary": "모양을 맞춰 값을 꺼내 담는 구조 분해와, 펼쳐서 한 겹만 복사하는 스프레드",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["destructuring","spread","copy"],
  "links": [
    {"to":"javascript/primitive-object","kind":"builds_on","reason":"스프레드는 속성 값을 한 겹만 복사해요. 그 값이 객체면 참조가 복사되어 원본과 같은 안쪽 객체를 함께 가리키니, 원시값과 객체의 차이를 먼저 알면 좋아요."},
    {"to":"python/function-arguments","kind":"contrasts","reason":"Python의 *args, **kwargs와 호출할 때 쓰는 *, **가 JavaScript의 나머지(rest)·스프레드와 같은 일을 해요. 다만 Python 언패킹은 개수가 안 맞으면 오류이고 JavaScript는 undefined로 채워요."},
    {"to":"javascript/react-rendering","kind":"applies","reason":"{...state, page: 2} 모양은 새 객체를 만들어 참조가 달라지고, React는 Object.is 비교로 바뀐 걸 알아채요. 안쪽 객체는 함께 쓰이니 React 상태를 고칠 땐 고칠 층마다 다시 펼쳐야 해요."},
    {"to":"algorithms/recursion-call-stack","kind":"related","reason":"f(...arr) 호출은 원소 하나하나를 인자로 호출 스택에 올려요. 원소가 수십만 개면 재귀가 깊을 때처럼 스택 한도를 넘어 RangeError가 나니, 호출 스택 한도를 함께 보면 좋아요."}
  ],
  "sources": [
    {"title":"Destructuring","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Spread syntax (...)","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

서버 응답에서 필요한 값 두세 개만 꺼내고 싶을 때, `const name = state.user.name;` 같은 줄을 여러 번 쓰고 있지 않나요? 구조 분해는 "이 모양에서 이 자리의 값"을 한 줄로 꺼내 줘요. 스프레드는 배열이나 객체를 펼쳐서 새 것을 만들어요.

편한 만큼 함정도 있어요. 기본값이 언제 쓰이는지, 복사가 **몇 겹**인지 모르면 원본이 몰래 바뀌는 버그가 생겨요.

## 이름부터 알고 가요

- **구조 분해 할당(destructuring assignment)**: 왼쪽에 배열·객체 모양의 패턴을 쓰고, 오른쪽 값의 같은 자리를 이름에 담는 문법이에요.
- **기본값(default value)**: 패턴 안의 `size = 20` 부분이에요. 그 자리 값이 **undefined일 때만** 쓰여요.
- **나머지(rest)**: 패턴 안의 `...rest` 부분이에요. 남은 원소나 속성을 새 배열·객체로 모아요.
- **스프레드(spread)**: 값 앞에 붙는 `...` 표시예요. 배열 리터럴이나 함수 호출에서는 **이터러블**(배열, 문자열, Set처럼 하나씩 꺼낼 수 있는 값)을 펼쳐요. 객체 리터럴에서는 자기 소유의 열거 가능한 속성을 복사해요.
- **얕은 복사(shallow copy)**: 한 겹만 새로 만들고, 안쪽 객체는 참조만 복사하는 거예요.

비유하면 구조 분해는 **택배 상자 안내문**이에요. "위 칸의 이름표는 name 서랍에, 없으면 size 서랍엔 20을 넣으세요" 하고 모양대로 꺼내 담아요. 스프레드는 상자를 **한 겹만** 새로 포장하는 거예요. 안에 든 작은 상자는 그대로 옮겨 담죠.

## 한 칸씩 따라가 봐요

```js
const state = { user: { name: "kim" }, page: 1, theme: "dark" };
const { user: { name }, page = 10, size = 20, ...rest } = state;
console.log(name, page, size, rest);
const copy = { ...state, page: 2 };
copy.user.name = "lee";
console.log(state.user.name, copy.user === state.user, name);
```

실행 결과

```text
kim 1 20 { theme: 'dark' }
lee true kim
```

::: sketch
```json
{"caption":"구조 분해가 state에서 값을 꺼내 변수 넷을 채우고, 스프레드 복사가 안쪽 객체를 함께 쓰는 모습","kind":"frames","width":760,"height":440,"frames":[{"title":"처음","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"{ user: { name }, page = 10, size = 20, ...rest } = state"},{"id":"st","type":"box","x":24,"y":56,"w":230,"h":140},{"id":"stt","type":"text","x":38,"y":78,"size":18,"tone":"mute","label":"state"},{"id":"st0","type":"text","x":38,"y":106,"size":19,"label":"user: →"},{"id":"st1","type":"text","x":38,"y":136,"size":19,"label":"page: 1"},{"id":"st2","type":"text","x":38,"y":166,"size":19,"label":"theme: \"dark\""},{"id":"lk","type":"arrow","x":258,"y":106,"x2":274,"y2":103,"tone":"blue"},{"id":"inner","type":"box","x":280,"y":80,"w":176,"h":46,"size":19,"label":"{ name: \"kim\" }"},{"id":"vnname","type":"text","x":510,"y":92,"size":20,"label":"name"},{"id":"vname","type":"box","x":570,"y":70,"w":170,"h":44,"size":20,"tone":"gray","label":"?"},{"id":"vnpage","type":"text","x":510,"y":156,"size":20,"label":"page"},{"id":"vpage","type":"box","x":570,"y":134,"w":170,"h":44,"size":20,"tone":"gray","label":"?"},{"id":"vnsize","type":"text","x":510,"y":220,"size":20,"label":"size"},{"id":"vsize","type":"box","x":570,"y":198,"w":170,"h":44,"size":20,"tone":"gray","label":"?"},{"id":"vnrest","type":"text","x":510,"y":284,"size":20,"label":"rest"},{"id":"vrest","type":"box","x":570,"y":262,"w":170,"h":44,"size":18,"tone":"gray","label":"?"}],"note":"왼쪽 패턴 모양대로 state에서 값을 꺼내 오른쪽 변수에 담을 거예요. 아직 네 변수는 비어 있어요(**?**). 패턴은 ==왼쪽부터== 차례로 처리돼요.","guess":{"ask":"변수 name에 담길 값은?","choices":["\"kim\"","{ name: \"kim\" }","undefined"],"answer":["\"kim\""]}},{"title":"user: { name }","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"user: { name }"},{"id":"st0","type":"text","x":38,"y":106,"size":19,"tone":"red","label":"user: →"},{"id":"inner","type":"box","x":280,"y":80,"w":176,"h":46,"size":19,"tone":"red","label":"{ name: \"kim\" }"},{"id":"vname","type":"box","x":570,"y":70,"w":170,"h":44,"size":20,"tone":"red","label":"\"kim\""},{"id":"pick","type":"arrow","x":460,"y":103,"x2":500,"y2":92,"tone":"red"},{"id":"say","type":"text","x":24,"y":236,"size":18,"tone":"mute","label":"user라는 변수는 안 생겨요"}],"note":"state.user 안으로 한 겹 들어가 name을 꺼내요. 변수 name에 **\"kim\"**이 담겨요. 중간의 user는 길 안내일 뿐 변수가 되지 않아요.","guess":{"ask":"page = 10 다음 변수 page의 값은?","choices":["1","10"],"answer":["1"]}},{"title":"page = 10","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"page = 10"},{"id":"st0","type":"text","x":38,"y":106,"size":19,"label":"user: →"},{"id":"st1","type":"text","x":38,"y":136,"size":19,"tone":"red","label":"page: 1"},{"id":"inner","type":"box","x":280,"y":80,"w":176,"h":46,"size":19,"label":"{ name: \"kim\" }"},{"id":"vname","type":"box","x":570,"y":70,"w":170,"h":44,"size":20,"label":"\"kim\""},{"id":"vpage","type":"box","x":570,"y":134,"w":170,"h":44,"size":20,"tone":"red","label":"1"},{"id":"pick","type":"arrow","x":144,"y":136,"x2":500,"y2":156,"tone":"red"},{"id":"say","type":"text","x":24,"y":236,"size":18,"tone":"mute","label":"값 1이 있어서 기본값 10은 안 써요"}],"note":"state.page는 1이에요. 기본값은 그 자리가 ==undefined일 때만== 쓰여서, 10은 버리고 **1**을 담아요.","guess":{"ask":"size = 20 다음 변수 size의 값은?","choices":["undefined","20"],"answer":["20"]}},{"title":"size = 20","remove":["pick"],"add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"size = 20"},{"id":"st1","type":"text","x":38,"y":136,"size":19,"label":"page: 1"},{"id":"vpage","type":"box","x":570,"y":134,"w":170,"h":44,"size":20,"label":"1"},{"id":"vsize","type":"box","x":570,"y":198,"w":170,"h":44,"size":20,"tone":"red","label":"20"},{"id":"say","type":"text","x":24,"y":236,"size":18,"tone":"mute","label":"state.size → undefined → 기본값 20"}],"note":"state에는 size가 없어요. 없는 속성을 읽으면 undefined라서 이번엔 기본값 **20**이 들어가요."},{"title":"...rest","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"...rest"},{"id":"st2","type":"text","x":38,"y":166,"size":19,"tone":"red","label":"theme: \"dark\""},{"id":"vsize","type":"box","x":570,"y":198,"w":170,"h":44,"size":20,"label":"20"},{"id":"vrest","type":"box","x":570,"y":262,"w":170,"h":44,"size":18,"tone":"red","label":"{ theme: 'dark' }"},{"id":"pick","type":"arrow","x":184,"y":166,"x2":500,"y2":284,"tone":"red"},{"id":"say","type":"text","x":24,"y":236,"size":18,"tone":"mute","label":"아직 안 꺼낸 속성만 모아요"}],"note":"...rest는 앞에서 꺼내지 않은 속성을 ==새 객체==에 모아요. user와 page는 이미 꺼냈으니 **{ theme: \"dark\" }**만 남아요.","guess":{"ask":"copy.user === state.user일까요?","choices":["true","false"],"answer":["true"]}},{"title":"스프레드 복사","remove":["pick","say"],"add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"const copy = { ...state, page: 2 };"},{"id":"st2","type":"text","x":38,"y":166,"size":19,"label":"theme: \"dark\""},{"id":"vrest","type":"box","x":570,"y":262,"w":170,"h":44,"size":18,"label":"{ theme: 'dark' }"},{"id":"cp","type":"box","x":24,"y":250,"w":230,"h":140},{"id":"cpt","type":"text","x":38,"y":272,"size":18,"tone":"mute","label":"copy"},{"id":"cp0","type":"text","x":38,"y":300,"size":19,"tone":"red","label":"user: →"},{"id":"cp1","type":"text","x":38,"y":330,"size":19,"tone":"red","label":"page: 2"},{"id":"cp2","type":"text","x":38,"y":360,"size":19,"tone":"red","label":"theme: \"dark\""},{"id":"lk2","type":"arrow","x":258,"y":300,"x2":368,"y2":130,"tone":"red"}],"note":"스프레드로 copy를 만들어요. 속성을 ==한 겹만== 복사해서, copy.user에는 안쪽 객체의 **참조**가 복사돼요. 화살표 둘이 같은 객체를 가리켜요.","guess":{"ask":"copy.user.name을 고치면 state.user.name은?","choices":["\"kim\"","\"lee\""],"answer":["\"lee\""]}},{"title":"안쪽 고치기","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"copy.user.name = \"lee\";"},{"id":"inner","type":"box","x":280,"y":80,"w":176,"h":46,"size":19,"tone":"red","label":"{ name: \"lee\" }"},{"id":"cp0","type":"text","x":38,"y":300,"size":19,"label":"user: →"},{"id":"cp1","type":"text","x":38,"y":330,"size":19,"label":"page: 2"},{"id":"cp2","type":"text","x":38,"y":360,"size":19,"label":"theme: \"dark\""},{"id":"lk2","type":"arrow","x":258,"y":300,"x2":368,"y2":130,"tone":"blue"},{"id":"read","type":"text","x":290,"y":410,"size":20,"tone":"blue","label":"state.user.name → \"lee\""}],"note":"copy를 통해 안쪽 name을 \"lee\"로 고쳤더니 **state.user.name도 \"lee\"**예요. 같은 객체니까요. 변수 name은 꺼낼 때 복사한 \"kim\" 그대로예요."}]}
```
:::

왼쪽은 state 객체와 그 안쪽 user 객체, 오른쪽은 패턴이 채우는 변수예요. 빨간 화살표가 이번에 꺼낸 값의 길이고, 파란 화살표는 참조예요.

## 왜 이렇게 돼요?

1. **기본값이 undefined에만 반응하는 이유**: undefined는 "값이 없음", null은 "값이 없다는 걸 일부러 넣음"이에요. 서버가 보낸 null을 기본값으로 덮으면 그 뜻이 사라져요.
2. **배열과 객체 스프레드가 다른 이유**: 배열 스프레드는 순서 있는 값을 차례로 꺼내야 해서 이터러블 규칙을 써요. 객체 스프레드는 "속성 목록 복사"라서 이터러블이 아니어도 돼요.
3. **한 겹만 복사하는 이유**: 깊은 복사는 서로를 가리키는 객체, 함수, 클래스 인스턴스를 어떻게 할지 정해야 하고 비싸요. 스프레드는 빠르고 단순한 한 겹 복사만 약속해요. 깊게 필요하면 `structuredClone` 함수를 써요.

## 이럴 땐 조심해요

```js
const { x = 1 } = { x: null };
const [p, q = "기본", ...others] = [1, undefined, 3, 4];
const [m, n] = [1];
console.log(x, p, q, others, n);
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b, [..."가나"], { ..."hi" });
try { [...{ a: 1 }]; } catch (e) { console.log(e.constructor.name + ":", e.message); }
```

실행 결과

```text
null 1 기본 [ 3, 4 ] undefined
2 1 [ '가', '나' ] { '0': 'h', '1': 'i' }
TypeError: {(intermediate value)} is not iterable
```

- **null은 기본값을 부르지 않아요.** 위에서 x는 null 그대로예요.
- **모자라면 undefined예요.** 배열 패턴이 값보다 길면 남는 이름은 undefined가 돼요(위의 n). 오류가 나지 않아서 눈치채기 어려워요.
- **배열 스프레드는 이터러블만 받아요.** 보통 객체를 배열로 펼치면 TypeError가 나요. 반대로 문자열을 객체로 펼치면 글자마다 번호 속성이 생겨요.
- **null을 구조 분해하면 TypeError예요.** 함수 매개변수라면 `function f({ a } = {})` 모양처럼 기본값을 둬요.
- **긴 배열을 인자로 펼치기**: `Math.max(...arr)` 호출은 원소마다 인자 하나가 되어 호출 스택에 올라가요. 이 기계(node 26 기본 설정)에서는 10만 개는 됐고 20만 개는 RangeError가 났어요. 한도는 엔진과 스택 크기마다 달라요. 큰 배열은 reduce나 반복문으로 구해요.

```js
for (const n of [1e5, 2e5]) {
  try { Math.max(...new Array(n).fill(1)); console.log(n, "OK"); }
  catch (e) { console.log(n, e.constructor.name + ":", e.message); }
}
```

실행 결과

```text
100000 OK
200000 RangeError: Maximum call stack size exceeded
```

::: fold
**Python을 안다면**

```python
first, *others = [1, 2, 3]
try:
    p, q = [1]
except ValueError as e:
    print("ValueError:", e)
state = {"page": 1, "user": {"name": "kim"}}
copy = {**state, "page": 2}
copy["user"]["name"] = "lee"
print(first, others, state["user"]["name"], copy["user"] is state["user"])
```

실행 결과

```text
ValueError: not enough values to unpack (expected 2, got 1)
1 [2, 3] lee True
```

- 같은 점: `{**state}` 모양도 한 겹 복사라 안쪽 dict를 함께 써요. 교환 `a, b = b, a` 문장은 JavaScript의 `[a, b] = [b, a]` 문장과 같아요.
- 다른 점: Python 언패킹은 개수가 안 맞으면 ValueError, JavaScript는 모자란 자리를 undefined로 채워요. Python에는 dict를 **키 이름으로** 꺼내는 대입 문법이 없어요.
:::

## 스스로 확인해 봐요

::: check
`const { size = 20 } = { size: null }` 문장에서 size는 무엇이고, 왜 그럴까요?

null이에요. 기본값은 그 자리 값이 undefined일 때만 쓰이고, null은 일부러 넣은 값으로 봐요.
:::

::: check
`next = { ...state, user: { ...state.user, name: "lee" } }` 문장처럼 두 번 펼치는 이유를 참조로 설명해 보세요.

바깥만 펼치면 next.user가 state.user와 같은 객체라서 이름을 바꾸면 원본도 바뀌어요. 바꿀 층(user)도 새 객체로 만들어야 원본과 떨어져요.
:::

::: check
안 보고 다시 그려 보기: 위 그림처럼 state, 안쪽 user 객체, copy를 그리고 화살표를 이어 보세요. copy.user.name을 고친 뒤 state.user.name은 무엇일까요?

copy.user와 state.user의 화살표가 같은 안쪽 객체를 가리켜요. 그래서 state.user.name도 "lee"예요.
:::
