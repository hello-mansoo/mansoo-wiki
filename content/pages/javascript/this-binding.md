---
{
  "title": "this 결정 규칙",
  "titleEn": "this Binding",
  "summary": "일반 함수의 this는 만든 곳이 아니라 부르는 모양으로 호출마다 정해져요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["this","function","binding"],
  "links": [
    {"to":"javascript/prototype-class","kind":"then","reason":"메서드는 프로토타입에 하나만 두고 여러 인스턴스가 나눠 써요. this가 부르는 순간 점 왼쪽 객체로 정해지니까 함수 하나로 모든 인스턴스를 다룰 수 있어요."},
    {"to":"python/dunder-methods","kind":"contrasts","reason":"Python은 obj.method를 읽는 순간 함수의 __get__이 self를 묶은 bound method를 만들어요. 그래서 메서드를 떼어 내도 self가 남고, JavaScript처럼 this를 잃지 않아요."},
    {"to":"javascript/event-propagation","kind":"applies","reason":"DOM은 리스너를 부를 때 this로 currentTarget을 넘겨요. 전파 중에 리스너가 붙은 요소가 바뀌면 일반 함수 리스너의 this도 함께 바뀌어요."},
    {"to":"javascript/react-rendering","kind":"applies","reason":"클래스 컴포넌트에서 메서드를 핸들러로 넘기면 점 호출이 아니라서 this를 잃어 bind가 필요했어요. 함수 컴포넌트와 훅은 this 대신 클로저로 상태를 읽어서 이 문제를 없앴어요."}
  ],
  "sources": [
    {"title":"this","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification (draft) — §10.2.1.2 OrdinaryCallBindThis, §9.4.4 ResolveThisBinding, §20.2.3.2 Function.prototype.bind","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"},
    {"title":"HTML Standard — Timers (timer initialization steps: thisArg)","url":"https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html","publisher":"WHATWG","kind":"official","accessed":"2026-12-21"},
    {"title":"Descriptor Guide — Functions and methods","url":"https://docs.python.org/3/howto/descriptor.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

`alice.who()` 호출은 잘 되는데, 똑같은 함수를 변수에 담아 부르면 왜 undefined가 나올까요?

실제로 자주 만나는 모습은 이래요. 메서드를 변수에 꺼내 `const f = obj.method; f();` 두 줄처럼 부르면, ES 모듈 파일에서는 `TypeError: Cannot read properties of undefined (reading 'name')` 오류가 나요(Node 26으로 확인). `setTimeout(obj.method, 0)`처럼 타이머에 넘기거나 버튼 클릭 핸들러로 넘길 때도 this가 원래 객체가 아니게 돼서, 엉뚱한 값이 나오거나 비슷한 오류가 나요. 같은 함수인데 `obj.method()` 모양으로 부르면 되고, 다른 곳에 넘겨서 부르면 안 돼요.

이유는 하나예요. 변수는 함수가 **만들어진 자리**에서 찾지만(클로저), 일반 함수의 this는 **부르는 모양**으로 호출마다 정해져요. 규칙 여섯 개와 그 우선순위만 알면 어떤 호출이든 this를 맞힐 수 있어요.

## 이름부터 알고 가요

- **this**: 함수 본문에서 "지금 이 일을 맡긴 객체"를 가리키는 특별한 이름이에요. 보통 변수와 달리 함수를 **부를 때마다** 값이 정해져요.
- **this 바인딩(this binding)**: 함수 호출 한 번이 받는 숨은 인자예요. 그 호출의 환경에 저장되고, 본문의 this가 이 값을 읽어요.
- **호출 자리(call site)**: 함수를 부르는 식의 모양이에요. `f()`, `o.f()`, `new F()`, `f.call(x)` 같은 것들이요.
- **참조(Reference Record)**: 명세(ECMAScript, JavaScript의 공식 규격)에서 `alice.who` 같은 식을 계산한 결과예요. "기준 객체 alice의 속성 who"라는 정보를 담아요. 이걸 바로 부르면 기준 객체가 this로 넘어가요.
- **엄격 모드(strict mode)**: 실수를 오류로 바꿔 주는 실행 방식이에요. 파일 맨 위의 `"use strict"`, ES 모듈(import·export를 쓰는 표준 모듈 파일), class 본문에서 켜져요. 엄격 모드에서는 this가 넘어온 그대로예요. 엄격 모드가 아니면 undefined나 null을 전역 객체(globalThis, 프로그램 전체가 공유하는 객체)로 바꿔요.
- **call과 apply**: `f.call(x, …)` 호출은 이번 한 번만 this를 x로 정해서 f를 불러요. apply 메서드도 같은데 인자를 배열로 받아요.
- **bind**: `f.bind(x)` 호출은 this를 x로 고정한 **새 함수**(묶인 함수, bound function)를 만들어요.
- **화살표 함수(arrow function)**: `() => …` 모양의 짧은 함수예요. 자기 this가 없어서 this를 **변수처럼 바깥에서** 찾아요(렉시컬 this).
- **new 연산자**: `new F()` 모양으로 부르면 새 빈 객체를 만들어 this로 주고, 함수가 끝나면 그 객체를 돌려줘요. 이렇게 쓰는 함수를 생성자(constructor)라고 해요.

비유하면 this는 말할 때의 **"나"**예요. "나는 alice야"라는 같은 문장도 누가 말하느냐에 따라 뜻이 바뀌죠. 함수 본문이 같아도 어떤 모양으로 불렀느냐에 따라 this가 달라져요.

## 처음엔 이렇게 생겼어요

아래 코드는 ES 모듈 파일(.mjs)이라 엄격 모드예요.

```js
function who() { return this === undefined ? "undefined" : this.name; }
const alice = { name: "alice", who };
const bob = { name: "bob" };
function Person(name) { this.name = name; }
const team = {
  name: "team",
  arrow() { return [1].map(() => this.name)[0]; },
};
```

처음 보는 문법을 풀어 볼게요.

- `{ name: "alice", who }` 모양은 객체예요. 이름 붙은 칸(속성) 두 개를 가져요. 칸 name에는 문자열 "alice"가, 칸 who에는 함수 who가 들어 있어요(이름 하나(`who`)만 쓰면 `who: who` 모양을 줄인 거예요).
- `this.name` 식은 "this가 가리키는 객체의 칸 name"을 읽어요.
- `조건 ? 가 : 나` 모양은 조건이 참이면 가, 거짓이면 나를 내놓아요. `===` 연산자는 두 값이 정확히 같은지 물어요.
- `arrow() { … }` 모양은 객체 안에 메서드를 만드는 짧은 문법이에요.
- `[1].map(함수)` 호출은 배열 [1]의 칸마다 함수를 불러 새 배열을 만들어요. 맨 뒤의 `[0]` 부분은 그 배열의 첫 칸을 꺼내요.

| 이름 | 값 |
|---|---|
| who | 일반 함수 |
| alice | `{ name: "alice", who }` (함수 who와 **같은 함수**를 칸에 담음) |
| bob | `{ name: "bob" }` |
| Person | new로 부를 함수 |
| team | `{ name: "team", arrow }` |

아직 아무 함수도 부르지 않았으니 정해진 this는 하나도 없어요.

## 한 칸씩 따라가 봐요

규칙을 위에서부터 검사하고 **처음 맞는 것**을 써요.

1. 화살표 함수면 바깥의 this를 써요.
2. new 연산자로 불렀으면 새 객체예요.
3. bind로 묶인 함수면 묶어 둔 값이에요.
4. call이나 apply로 불렀으면 넘긴 값이에요.
5. `점 왼쪽.함수()` 모양이면 점 왼쪽 객체예요.
6. 아무것도 아니면 undefined예요(엄격 모드가 아니면 globalThis).

::: sketch
```json
{"caption":"함수를 부르는 모양 일곱 가지와, 그때마다 this가 가리키는 곳","kind":"frames","width":720,"height":420,"frames":[{"title":"처음","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"mute","label":"아직 아무것도 부르지 않았어요"},{"id":"rh","type":"text","x":24,"y":62,"size":18,"tone":"mute","label":"위에서부터 검사해요"},{"id":"th","type":"text","x":468,"y":62,"size":18,"tone":"mute","label":"this가 가리키는 것"},{"id":"r0","type":"box","x":24,"y":82,"w":260,"h":38,"size":18,"label":"① 화살표 함수인가?"},{"id":"r1","type":"box","x":24,"y":128,"w":260,"h":38,"size":18,"label":"② new로 불렀나?"},{"id":"r2","type":"box","x":24,"y":174,"w":260,"h":38,"size":18,"label":"③ bind로 묶었나?"},{"id":"r3","type":"box","x":24,"y":220,"w":260,"h":38,"size":18,"label":"④ call·apply인가?"},{"id":"r4","type":"box","x":24,"y":266,"w":260,"h":38,"size":18,"label":"⑤ 점 왼쪽이 있나?"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ 그 밖: 그냥 호출"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"객체 alice"},{"id":"t_bob","type":"box","x":468,"y":140,"w":236,"h":44,"size":20,"label":"객체 bob"},{"id":"t_team","type":"box","x":468,"y":198,"w":236,"h":44,"size":20,"label":"객체 team"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (없음)"},{"id":"tag","type":"box","x":322,"y":198,"w":92,"h":44,"size":22,"label":"this","tone":"blue"}],"note":"함수 who, 객체 셋(alice, bob, team), new로 부를 함수 Person이 있어요. 왼쪽 규칙을 ==위에서부터 검사해서 처음 맞는 것==이 this를 정해요. 파일은 ES 모듈이라 엄격 모드예요."},{"title":"who()","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"who()"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ 그 밖: 그냥 호출","tone":"red","fill":"hachure"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (없음)","tone":"blue","fill":"hachure"},{"id":"ptr1","type":"arrow","x":418,"y":220,"x2":462,"y2":278,"tone":"red"},{"id":"rule2tag1","type":"arrow","x":288,"y":331,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"돌려준 값: undefined"}],"note":"점 왼쪽도, call도, bind도, new도 없는 **그냥 호출**이에요. 엄격 모드라 this는 ==undefined== 그대로예요.","guess":{"ask":"alice.who()의 this는 무엇일까요?","choices":["alice","bob","undefined"],"answer":["alice"]}},{"title":"alice.who()","remove":["ptr1","rule2tag1"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"alice.who()"},{"id":"r4","type":"box","x":24,"y":266,"w":260,"h":38,"size":18,"label":"⑤ 점 왼쪽이 있나?","tone":"red","fill":"hachure"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ 그 밖: 그냥 호출"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"객체 alice","tone":"blue","fill":"hachure"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (없음)"},{"id":"ptr2","type":"arrow","x":418,"y":220,"x2":462,"y2":104,"tone":"red"},{"id":"rule2tag2","type":"arrow","x":288,"y":285,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"돌려준 값: alice"}],"note":"점 왼쪽의 객체(**alice**)가 this가 돼요. 함수가 alice 안에 들어 있어서가 아니라, 부르는 모양이 'alice.무엇()'이라서예요.","guess":{"ask":"loose = alice.who; loose()의 this는?","choices":["alice","undefined"],"answer":["undefined"]}},{"title":"loose()","remove":["ptr2","rule2tag2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const loose = alice.who;  loose()"},{"id":"r4","type":"box","x":24,"y":266,"w":260,"h":38,"size":18,"label":"⑤ 점 왼쪽이 있나?"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ 그 밖: 그냥 호출","tone":"red","fill":"hachure"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"객체 alice"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (없음)","tone":"blue","fill":"hachure"},{"id":"ptr3","type":"arrow","x":418,"y":220,"x2":462,"y2":278,"tone":"red"},{"id":"rule2tag3","type":"arrow","x":288,"y":331,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"돌려준 값: undefined"}],"note":"같은 함수를 변수(loose)에 담으면 함수 값만 담겨요. 부를 때 점 왼쪽이 없으니 다시 **그냥 호출**이고 this는 undefined예요."},{"title":"who.call(bob)","remove":["ptr3","rule2tag3"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"who.call(bob)"},{"id":"r3","type":"box","x":24,"y":220,"w":260,"h":38,"size":18,"label":"④ call·apply인가?","tone":"red","fill":"hachure"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ 그 밖: 그냥 호출"},{"id":"t_bob","type":"box","x":468,"y":140,"w":236,"h":44,"size":20,"label":"객체 bob","tone":"blue","fill":"hachure"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (없음)"},{"id":"ptr4","type":"arrow","x":418,"y":220,"x2":462,"y2":162,"tone":"red"},{"id":"rule2tag4","type":"arrow","x":288,"y":239,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"돌려준 값: bob"}],"note":"call 메서드는 첫 인자를 이번 한 번의 this로 정해서 불러요. 그래서 this는 **bob**이에요.","guess":{"ask":"who.bind(alice)로 만든 함수에 call(bob)을 하면 this는?","choices":["alice","bob"],"answer":["alice"]}},{"title":"bound.call(bob)","remove":["ptr4","rule2tag4"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const bound = who.bind(alice);  bound.call(bob)"},{"id":"r2","type":"box","x":24,"y":174,"w":260,"h":38,"size":18,"label":"③ bind로 묶었나?","tone":"red","fill":"hachure"},{"id":"r3","type":"box","x":24,"y":220,"w":260,"h":38,"size":18,"label":"④ call·apply인가?"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"객체 alice","tone":"blue","fill":"hachure"},{"id":"t_bob","type":"box","x":468,"y":140,"w":236,"h":44,"size":20,"label":"객체 bob"},{"id":"ptr5","type":"arrow","x":418,"y":220,"x2":462,"y2":104,"tone":"red"},{"id":"rule2tag5","type":"arrow","x":288,"y":193,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"돌려준 값: alice"}],"note":"bind로 alice를 묶어 둔 함수예요. call로 bob을 넘겨도 묶인 함수가 그 값을 버리고 ==묶어 둔 alice==로 원래 함수를 불러요."},{"title":"new Person(\"carol\")","remove":["ptr5","rule2tag5"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"new Person(\"carol\")"},{"id":"r1","type":"box","x":24,"y":128,"w":260,"h":38,"size":18,"label":"② new로 불렀나?","tone":"red","fill":"hachure"},{"id":"r2","type":"box","x":24,"y":174,"w":260,"h":38,"size":18,"label":"③ bind로 묶었나?"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"객체 alice"},{"id":"t_fresh","type":"box","x":468,"y":314,"w":236,"h":44,"size":18,"label":"새 객체 { name: \"carol\" }","tone":"blue","fill":"hachure"},{"id":"ptr6","type":"arrow","x":418,"y":220,"x2":462,"y2":336,"tone":"red"},{"id":"rule2tag6","type":"arrow","x":288,"y":147,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"돌려준 값: { name: \"carol\" }"}],"note":"함수 Person에 new를 붙이면 **새 빈 객체**가 만들어지고 그게 this가 돼요. 본문이 this.name에 carol을 적고, 이 새 객체가 결과로 나와요.","guess":{"ask":"team.arrow() 안의 화살표 콜백에서 this는?","choices":["team","undefined"],"answer":["team"]}},{"title":"화살표 콜백","remove":["t_fresh","ptr6","rule2tag6"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"team.arrow()  // 안쪽 () => this.name"},{"id":"r0","type":"box","x":24,"y":82,"w":260,"h":38,"size":18,"label":"① 화살표 함수인가?","tone":"red","fill":"hachure"},{"id":"r1","type":"box","x":24,"y":128,"w":260,"h":38,"size":18,"label":"② new로 불렀나?"},{"id":"t_team","type":"box","x":468,"y":198,"w":236,"h":44,"size":20,"label":"객체 team","tone":"blue","fill":"hachure"},{"id":"ptr7","type":"arrow","x":418,"y":220,"x2":462,"y2":220,"tone":"red"},{"id":"rule2tag7","type":"arrow","x":288,"y":101,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"돌려준 값: team"}],"note":"화살표 함수는 자기 this가 없어요. 변수처럼 바깥(team.arrow 호출)의 this를 찾아서 ==team==을 봐요. 일반 함수 콜백이었다면 그냥 호출이라 undefined예요."}]}
```
:::

왼쪽은 규칙 사다리, 가운데 파란 칸이 이번 호출의 this, 오른쪽이 this가 가리킬 수 있는 곳이에요. 빨간색은 이번 호출에서 맞은 규칙과 this가 향한 곳이에요.

같은 호출들을 실제로 돌려 확인해 봐요.

```js
// ES 모듈 파일(.mjs)은 자동으로 엄격 모드
function who() { return this === undefined ? "undefined" : this.name; }
const alice = { name: "alice", who };
const bob = { name: "bob" };

console.log("1 who()              →", who());
console.log("2 alice.who()        →", alice.who());
const loose = alice.who;
console.log("3 loose()            →", loose());
console.log("4 who.call(bob)      →", who.call(bob));
const bound = who.bind(alice);
console.log("5 bound.call(bob)    →", bound.call(bob));
function Person(name) { this.name = name; }
const p = new Person("carol");
console.log("6 new Person('carol') →", p.name);
const team = {
  name: "team",
  regular() { return [1].map(function () { return this === undefined ? "undefined" : this.name; })[0]; },
  arrow()   { return [1].map(() => this.name)[0]; },
};
console.log("7 team.regular()     →", team.regular());
console.log("7 team.arrow()       →", team.arrow());
console.log("모듈 최상위 this     →", this);
```

실행 결과

```text
1 who()              → undefined
2 alice.who()        → alice
3 loose()            → undefined
4 who.call(bob)      → bob
5 bound.call(bob)    → alice
6 new Person('carol') → carol
7 team.regular()     → undefined
7 team.arrow()       → team
모듈 최상위 this     → undefined
```

`alice.who === who` 식도 true예요. 함수는 어느 객체에도 속하지 않아요. this는 함수가 아니라 **호출 한 번**에 붙는 값이에요.

## 왜 이렇게 돼요?

1. **부르는 모양으로 정하는 이유**: 메서드는 보통 프로토타입(prototype, 같은 종류의 객체들이 함께 쓰는 공용 객체)에 **하나만** 두고 수많은 객체가 나눠 써요. 함수 하나가 "지금 누구의 일을 하는지" 알려면 부르는 순간에 받아야 해요. 그래서 this는 함수가 아니라 호출에 붙어요.
2. **점 왼쪽인 이유**: `alice.who` 식을 계산하면 "alice의 who"라는 참조가 생기고, 그 참조를 바로 부르면 기준 객체가 this로 넘어가요(명세의 EvaluateCall 단계). 변수에 담으면 함수 값만 남고 기준 객체 정보는 사라져요.
3. **bind가 call을 이기는 이유**: bind가 만든 함수는 원래 함수와 다른 객체예요. 이 묶인 함수는 받은 this를 버리고 저장해 둔 값으로 원래 함수를 불러요. call은 바깥 껍데기에 this를 줄 뿐이에요.
4. **new가 bind를 이기는 이유**: new의 목적은 새 객체를 초기화하는 거예요. 묶인 함수를 new로 부르면 묶어 둔 this를 무시하고 원래 함수를 생성자로 불러요.
5. **화살표 함수가 생긴 이유**: 콜백 안에서 바깥 메서드의 this를 쓰려고 `const self = this;` 줄이나 `.bind(this)` 호출을 반복해서 썼어요. ES2015의 화살표 함수는 자기 this를 만들지 않아서, 클로저 규칙대로 바깥 this를 찾아요.

::: why
this는 "함수의 것"이 아니라 "호출의 것"이에요. 그래서 함수가 어디 들어 있는지가 아니라, 마지막에 어떤 모양으로 불렸는지만 보면 돼요.
:::

## 이럴 땐 조심해요

Node 파일에는 두 종류가 있어요. 옛 방식 CommonJS(.cjs, `require` 함수로 불러옴)와 표준 ES 모듈(.mjs, `import` 문으로 불러옴)이에요. 아래는 CommonJS 파일이라 엄격 모드가 꺼져 있어요.

```js
function sloppy() { return this === globalThis; }
console.log("엄격 아님, 그냥 호출: this === globalThis →", sloppy());
console.log("CommonJS 최상위 this === module.exports →", this === module.exports);
setTimeout(function () { console.log("Node setTimeout 콜백의 this →", this.constructor.name); }, 0);
class C { m() { return this; } }
const c = new C(); const f = c.m;
console.log("class 메서드 떼어 호출 →", f());
const bf = function () { return this.name; }.bind({ name: "first" });
console.log("bind 두 번 →", bf.bind({ name: "second" })());
const arrow = () => this;
console.log("화살표 call 무시 →", arrow.call({ x: 1 }) === module.exports);
console.log("new bound →", new (function (n) { this.n = n; }.bind({ ignored: true }))(5));
```

실행 결과 (`b.cjs`, CommonJS 파일)

```text
엄격 아님, 그냥 호출: this === globalThis → true
CommonJS 최상위 this === module.exports → true
class 메서드 떼어 호출 → undefined
bind 두 번 → first
화살표 call 무시 → true
new bound → { n: 5 }
Node setTimeout 콜백의 this → Timeout
```

- **최상위 this는 파일 종류마다 달라요**: ES 모듈은 undefined, CommonJS는 `module.exports` 객체, 브라우저의 일반 스크립트는 window 객체예요.
- **타이머 콜백의 this는 실행 환경마다 달라요**: Node는 Timeout 객체를 넘겼어요(위 출력 마지막 줄). 브라우저는 HTML 표준의 타이머 초기화 단계에 따라 window를 넘겨요. 어느 쪽이든 "원래 객체"는 아니라서, bind나 화살표 함수로 감싸서 넘겨요.
- **class 본문은 늘 엄격 모드예요**: 그래서 CommonJS 파일 안에서도 떼어 낸 메서드의 this는 globalThis가 아니라 undefined예요.
- **bind는 한 번만 먹혀요**: 묶인 함수를 다시 bind해도 첫 번째 값이 남아요.
- **괄호의 함정**: `(alice.who)()` 모양은 참조가 유지돼서 alice예요. 하지만 `(0, alice.who)()` 모양은 쉼표 연산자가 함수 값만 돌려줘서 undefined예요(Node 26으로 확인). 번들러가 만든 코드에서 이 모양을 자주 봐요.

출력 순서도 눈여겨보세요. setTimeout 콜백은 0ms를 줬는데도 맨 마지막에 찍혔어요. 왜 그런지는 이벤트 루프 페이지에서 봐요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**변수 찾기 (만든 자리)**

함수 안에서 이름 x를 쓰면, 함수가 **만들어진 자리**의 환경부터 바깥으로 찾아가요. 어디서 부르든 같은 x예요. 코드만 읽어도 답이 나와요.
:::
::: col
**일반 함수의 this (부르는 모양)**

함수 안의 this는 **부르는 순간** 정해져요. 같은 함수라도 `alice.who()`면 alice, `loose()`면 undefined예요. 호출하는 줄을 봐야 답이 나와요.
:::
::::

화살표 함수는 이 둘 사이를 잇는 다리예요. 화살표 함수 안의 this는 왼쪽 규칙(변수 찾기)을 따라요.

::: fold
**Python을 안다면**

Python에서는 메서드를 떼어 내도 self를 잃지 않아요.

```python
class Person:
    def __init__(self, name):
        self.name = name
    def who(self):
        return self.name

alice = Person("alice")
loose = alice.who               # 이 순간 self가 alice로 묶인 bound method가 생김
print("loose():", loose())
print("type:", type(loose).__name__, "| __self__ is alice:", loose.__self__ is alice)
print("Person.who(alice):", Person.who(alice))   # 클래스에서 꺼내면 그냥 함수, self를 직접 넘김
bob = Person("bob")
print("Person.who.__get__(bob)():", Person.who.__get__(bob)())
print("alice.who is alice.who:", alice.who is alice.who)
```

실행 결과

```text
loose(): alice
type: method | __self__ is alice: True
Person.who(alice): alice
Person.who.__get__(bob)(): bob
alice.who is alice.who: False
```

- **묶는 시점이 달라요**: Python은 `alice.who` 식을 **읽는 순간** 함수의 `__get__` 메서드(디스크립터 규칙)가 self를 묶은 bound method 객체를 새로 만들어요. 그래서 떼어 내도 self가 남고, 읽을 때마다 새 객체라 `is` 연산 결과가 False예요. JavaScript는 읽을 때 아무것도 묶지 않고, **부르는 순간** 점 왼쪽을 this로 넘겨요.
- **self는 보이는 인자예요**: Python의 self는 첫 번째 매개변수라 `Person.who(alice)`처럼 직접 넘길 수 있어요. JavaScript에서 이에 해당하는 것이 `who.call(alice)` 호출이에요.
- Python에는 화살표 함수 같은 "this만 바깥에서 찾는 함수"가 필요 없어요. self가 보통 변수라서 클로저로 그냥 잡혀요.
:::

## 스스로 확인해 봐요

::: check
`setTimeout(obj.m, 0)`에서 메서드 m이 obj를 this로 받지 못하는 이유를 "참조"라는 말로 설명하고, 고치는 방법 두 가지를 적어 보세요.

`obj.m` 식을 인자로 넘길 때 기준 객체 정보는 빠지고 함수 값만 넘어가요. 타이머가 그 함수를 점 없이 부르니까 obj가 this가 아니에요. `setTimeout(obj.m.bind(obj), 0)` 또는 `setTimeout(() => obj.m(), 0)` 모양으로 고쳐요.
:::

::: check
`who.bind(alice).call(bob)`의 this가 alice인 이유와, `new (who.bind(alice))()`의 this가 alice가 아닌 이유를 각각 말해 보세요.

묶인 함수를 보통으로 부르면 받은 this(bob)를 버리고 묶어 둔 alice를 써요. 반면 new로 부르면 묶어 둔 this를 무시하고 새 객체를 만들어 this로 줘요.
:::

::: check
안 보고 규칙 여섯 개를 우선순위대로 적고, `[1].map(function () { return this; }, team)` 호출에서 콜백의 this를 맞혀 보세요.

화살표 → new → bind → call·apply → 점 호출 → 그냥 호출 순서예요. map 메서드의 두 번째 인자(thisArg)는 map이 콜백을 call하듯 넘기는 값이라 4번 규칙이 맞고, this는 team이에요.
:::
