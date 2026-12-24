---
{
  "title": "스코프와 클로저",
  "titleEn": "Lexical Scope · Closure",
  "summary": "함수는 만들어진 자리의 변수 표를 기억해서, 호출이 끝난 뒤에도 그 변수를 읽고 고쳐요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["scope","closure","environment"],
  "links": [
    {"to":"javascript/var-let-const-hoisting","kind":"builds_on","reason":"환경에 이름이 언제 등록되고 언제부터 쓸 수 있는지가 호이스팅 규칙이에요. 클로저는 그 환경을 함수가 붙잡고 있는 거예요."},
    {"to":"algorithms/recursion-call-stack","kind":"builds_on","reason":"호출마다 새 프레임이 생기듯 호출마다 새 환경이 생겨요. 다른 점은, 프레임은 반환하면 사라지지만 함수가 붙잡은 환경은 남는다는 거예요."},
    {"to":"python/scope-closure","kind":"contrasts","reason":"Python 클로저는 셀(cell)에 바깥 이름을 담고, 거기에 대입하려면 nonlocal이 필요해요. 반복마다 새 칸을 만들지 않아서 반복문 lambda가 모두 마지막 값을 봐요."},
    {"to":"javascript/this-binding","kind":"contrasts","reason":"변수는 함수가 만들어진 자리에서 찾지만, 일반 함수의 this는 부르는 방식으로 정해져요. 화살표 함수만 this도 변수처럼 바깥에서 찾아요."},
    {"to":"javascript/garbage-collection","kind":"then","reason":"함수가 환경을 가리키는 동안 그 환경과 안의 객체는 '닿을 수 있음'이라 회수되지 않아요. 클로저가 메모리를 붙잡는 원리가 여기서 나와요."},
    {"to":"javascript/react-rendering","kind":"applies","reason":"렌더마다 컴포넌트 함수가 새로 불려 새 환경이 생기고, 그 안에서 만든 핸들러는 그 렌더의 state를 기억해요. 오래된 클로저(stale closure)가 이렇게 생겨요."}
  ],
  "sources": [
    {"title":"Closures","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification (draft) — §9.1 Environment Records, §14.7.4.4 CreatePerIterationEnvironment","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"},
    {"title":"WeakRef","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Private elements","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

버튼을 누를 때마다 1, 2, 3… 하고 오르는 카운터를 만든다고 해 봐요. 지금 숫자를 어딘가에 기억해 둬야 하는데, 함수 안에서 만든 변수는 함수가 끝나면 사라진다고 하죠. 그럼 숫자는 어디에 남겨 둘까요?

프로그램 전체가 같이 쓰는 변수(전역 변수)에 두면 아무 코드나 숫자를 바꿀 수 있어요. 카운터를 두 개 만들면 숫자가 섞이고요. 클릭 핸들러나 타이머 콜백처럼 **나중에, 다른 곳에서** 불리는 함수도 만들 당시의 변수를 써야 해요.

JavaScript의 답은 이거예요. **함수는 자기가 만들어진 자리의 변수 표를 기억하고, 함수가 살아 있는 한 그 표도 사라지지 않아요.** 이 묶음을 클로저라고 불러요. React의 훅, 입력을 잠깐 모았다가 한 번에 처리하는 디바운스(debounce), 계산 결과를 저장해 두는 메모이제이션이 모두 이 위에 서 있어요.

## 이름부터 알고 가요

- **스코프(scope)**: 어떤 이름(변수)이 보이는 코드 범위예요.
- **렉시컬 스코프(lexical scope)**: 이름을 찾는 범위가 **코드를 쓴 위치**로 정해진다는 규칙이에요. 정적 스코프(static scope)라고도 해요. 어디서 부르는지는 상관없어요.
- **환경 레코드(Environment Record)**: JavaScript의 공식 규격(ECMAScript 명세)이 쓰는 "이름 → 값" 표예요. 함수를 **부를 때마다**, 그리고 변수 선언(`let`, `const`)이 든 블록(중괄호로 묶인 코드 덩어리)에 **들어갈 때마다** 새로 하나 생겨요. 이 페이지에서는 줄여서 "환경"이라고 할게요.
- **바깥 환경 참조(outer environment reference)**: 환경마다 하나씩 있는 "바로 바깥 표" 화살표예요. 이름을 못 찾으면 이 화살표를 따라 바깥으로 가요. 이렇게 이어진 사슬을 흔히 스코프 체인(scope chain)이라고 불러요.
- **함수가 기억하는 환경**: 함수가 만들어지는 순간 함수 안에 붙는 숨은 칸이에요. 그 순간의 환경을 가리켜요. 명세는 이중 대괄호를 써서 [[Environment]]라고 적고, 코드에서 직접 읽을 수는 없어요.
- **클로저(closure)**: 함수와, 그 함수가 기억하는 환경의 묶음이에요. JavaScript에서는 모든 함수가 클로저예요. 보통은 "바깥 함수가 끝난 뒤에도 바깥 변수를 쓰는 함수"를 가리킬 때 이 말을 써요.

비유하면 **배낭**이에요. 함수는 만들어질 때 그 자리의 변수 표를 배낭에 넣어 메고 나가요. 어디서 불리든 배낭 속 표를 꺼내 봐요. 복사본이 아니라 원래 표라서, 같은 배낭을 나눠 멘 다른 함수가 고친 값도 그대로 보여요.

## 처음엔 이렇게 생겼어요

카운터를 만드는 함수예요.

```js
function makeCounter(start) {
  let count = start;
  return function inc() {
    count += 1;
    return count;
  };
}
const a = makeCounter(0);
const b = makeCounter(10);
console.log(a(), a(), b(), a());
```

실행 결과

```text
1 2 11 3
```

JavaScript를 처음 보는 분을 위해 한 줄씩 읽어 볼게요.

- `function makeCounter(start) { … }` 줄은 함수를 만들어요. 이름은 makeCounter이고, 부를 때 값 하나를 받아 start라는 이름으로 써요. 중괄호 안이 본문이에요.
- `let count = start;` 줄은 변수 count를 만들고 start 값을 넣어요. `let` 선언으로 만든 변수는 나중에 값을 바꿀 수 있어요.
- `return function inc() { … };` 줄은 함수 inc를 **만들어서 돌려줘요**. JavaScript에서는 함수도 숫자처럼 값이라서, 돌려주거나 변수에 담을 수 있어요.
- `count += 1;` 줄은 count에 1을 더해요.
- `const a = makeCounter(0);` 줄은 makeCounter를 부르고, 돌려받은 함수를 a에 담아요. `const` 선언으로 만든 변수에는 다시 대입할 수 없어요.
- `console.log(…)` 호출은 괄호 안 값들을 빈칸으로 이어 한 줄로 찍어요. 그 안의 `a()` 모양은 "a에 담긴 함수를 불러요"라는 뜻이고, 왼쪽부터 차례로 불려요.

a와 b는 같은 함수에서 나왔는데 숫자를 따로 세요. a를 두 번 부른 뒤 b를 부르면 11이고, 다시 a를 부르면 3이에요.

프로그램이 시작되기 직전에는 전역 환경(global environment) 하나만 있어요. makeCounter는 함수 선언이라 처음부터 함수가 들어 있고, a와 b는 `const` 선언으로 만들어서 아직 쓸 수 없는 "초기화 전" 상태예요.

| 환경 | 안에 든 것 | 바깥 |
|---|---|---|
| 전역 | makeCounter: 함수, a: 초기화 전, b: 초기화 전 | 없음 |

## 한 칸씩 따라가 봐요

규칙은 두 가지예요.

1. **함수를 부르면 새 환경을 만들고, 그 바깥은 함수가 기억하는 환경으로 이어요.** 부른 자리가 아니에요.
2. **이름은 지금 환경부터 바깥 화살표를 따라가며 찾아요.** 처음 찾은 곳의 값을 읽고 고쳐요.

::: sketch
```json
{"caption":"makeCounter를 두 번 부르고 a(), a(), b(), a()를 부를 때 환경이 생기고 바뀌는 모습","kind":"frames","width":760,"height":440,"frames":[{"title":"실행 전","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"mute","label":"실행 전"},{"id":"g","type":"box","x":24,"y":60,"w":220,"h":150},{"id":"gt","type":"text","x":40,"y":84,"size":18,"tone":"mute","label":"전역 환경"},{"id":"g0","type":"text","x":40,"y":118,"size":18,"label":"makeCounter: 함수"},{"id":"ga","type":"text","x":40,"y":150,"size":18,"label":"a: 초기화 전"},{"id":"gb","type":"text","x":40,"y":182,"size":18,"label":"b: 초기화 전"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"출력: (아직 없음)"}],"note":"아직 아무 줄도 실행하지 않았어요. 전역 환경 하나만 있고, a와 b는 const로 만들어서 아직 쓸 수 없는 **초기화 전** 상태예요.","guess":{"ask":"makeCounter(0)을 부르면 새 환경이 몇 개 생길까요?","choices":["0개","1개","2개"],"answer":["1개"]}},{"title":"makeCounter(0) 호출","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"makeCounter(0) 실행 중"},{"id":"f1","type":"box","x":280,"y":90,"w":150,"h":44,"size":20,"tone":"red","label":"함수 inc①"},{"id":"m1","type":"arrow","x":434,"y":112,"x2":494,"y2":112,"tone":"blue","label":"기억"},{"id":"e1","type":"box","x":500,"y":60,"w":236,"h":150,"tone":"red"},{"id":"et1","type":"text","x":516,"y":84,"size":18,"tone":"mute","label":"E1 · makeCounter(0)"},{"id":"es1","type":"text","x":516,"y":118,"size":18,"label":"start: 0"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"label":"count: 0"},{"id":"eo1","type":"text","x":516,"y":182,"size":18,"label":"바깥: 전역"}],"note":"makeCounter(0)을 부르면 **새 환경 E1**이 생겨요(start: 0, count: 0). 그 안에서 만든 함수 inc①은 태어난 자리인 ==E1을 기억해요==(파란 화살표).","guess":{"ask":"makeCounter(0) 호출이 끝나면 E1은 어떻게 될까요?","choices":["사라져요","남아요"],"answer":["남아요"]}},{"title":"a에 담기","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const a = makeCounter(0);"},{"id":"ga","type":"text","x":40,"y":150,"size":18,"tone":"red","label":"a: 함수 inc①"},{"id":"ra","type":"arrow","x":248,"y":150,"x2":274,"y2":112,"tone":"red"},{"id":"f1","type":"box","x":280,"y":90,"w":150,"h":44,"size":20,"label":"함수 inc①"},{"id":"e1","type":"box","x":500,"y":60,"w":236,"h":150}],"note":"makeCounter 호출이 끝나고 inc①이 a에 담겼어요. 보통은 끝난 호출의 변수가 사라지지만, inc①이 E1을 가리키고 있어서 **E1은 남아요**."},{"title":"makeCounter(10)","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const b = makeCounter(10);"},{"id":"ga","type":"text","x":40,"y":150,"size":18,"label":"a: 함수 inc①"},{"id":"ra","type":"arrow","x":248,"y":150,"x2":274,"y2":112},{"id":"gb","type":"text","x":40,"y":182,"size":18,"tone":"red","label":"b: 함수 inc②"},{"id":"rb","type":"arrow","x":248,"y":182,"x2":274,"y2":284,"tone":"red"},{"id":"f2","type":"box","x":280,"y":262,"w":150,"h":44,"size":20,"tone":"red","label":"함수 inc②"},{"id":"m2","type":"arrow","x":434,"y":284,"x2":494,"y2":284,"tone":"blue","label":"기억"},{"id":"e2","type":"box","x":500,"y":240,"w":236,"h":150,"tone":"red"},{"id":"et2","type":"text","x":516,"y":264,"size":18,"tone":"mute","label":"E2 · makeCounter(10)"},{"id":"es2","type":"text","x":516,"y":298,"size":18,"label":"start: 10"},{"id":"ec2","type":"text","x":516,"y":330,"size":18,"label":"count: 10"},{"id":"eo2","type":"text","x":516,"y":362,"size":18,"label":"바깥: 전역"}],"note":"같은 함수를 또 불렀으니 **또 새 환경 E2**가 생겨요(count: 10). inc②는 E2를 기억해요. E1과 E2는 서로 몰라요.","guess":{"ask":"a()는 무엇을 돌려줄까요?","choices":["1","2","11"],"answer":["1"]}},{"title":"a() 첫 번째","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"a() → 1"},{"id":"gb","type":"text","x":40,"y":182,"size":18,"label":"b: 함수 inc②"},{"id":"rb","type":"arrow","x":248,"y":182,"x2":274,"y2":284},{"id":"f2","type":"box","x":280,"y":262,"w":150,"h":44,"size":20,"label":"함수 inc②"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"tone":"red","label":"count: 1"},{"id":"e2","type":"box","x":500,"y":240,"w":236,"h":150},{"id":"call0","type":"box","x":280,"y":152,"w":150,"h":44,"size":18,"tone":"red","label":"a() 호출 환경"},{"id":"callo0","type":"arrow","x":434,"y":174,"x2":494,"y2":174,"tone":"red","label":"바깥"},{"id":"lk0","type":"text","x":24,"y":262,"size":18,"tone":"mute","label":"count 찾기"},{"id":"lk1","type":"text","x":24,"y":294,"size":18,"label":"1. a() 호출 환경 → 없음"},{"id":"lk2","type":"text","x":24,"y":326,"size":18,"label":"2. E1 → 찾음, 0 → 1"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"출력: 1"}],"note":"a()를 부르면 그 호출용 환경이 하나 생기고, 그 바깥은 부른 자리(전역)가 아니라 ==inc①이 기억하는 E1==이에요. count를 E1에서 찾아 0을 **1**로 바꿔요."},{"title":"a() 두 번째","remove":["call0","callo0"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"a() → 2"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"tone":"red","label":"count: 2"},{"id":"call1","type":"box","x":280,"y":152,"w":150,"h":44,"size":18,"tone":"red","label":"a() 호출 환경"},{"id":"callo1","type":"arrow","x":434,"y":174,"x2":494,"y2":174,"tone":"red","label":"바깥"},{"id":"lk2","type":"text","x":24,"y":326,"size":18,"label":"2. E1 → 찾음, 1 → 2"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"출력: 1 2"}],"note":"새 호출 환경이 또 생기고 같은 길로 E1의 count를 **2**로 바꿔요. 앞 호출의 환경은 아무도 안 가리켜서 버려졌어요.","guess":{"ask":"b()는 무엇을 돌려줄까요?","choices":["3","11","12"],"answer":["11"]}},{"title":"b()","remove":["call1","callo1"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"b() → 11"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"label":"count: 2"},{"id":"ec2","type":"text","x":516,"y":330,"size":18,"tone":"red","label":"count: 11"},{"id":"call2","type":"box","x":280,"y":324,"w":150,"h":44,"size":18,"tone":"red","label":"b() 호출 환경"},{"id":"callo2","type":"arrow","x":434,"y":346,"x2":494,"y2":346,"tone":"red","label":"바깥"},{"id":"lk1","type":"text","x":24,"y":294,"size":18,"label":"1. b() 호출 환경 → 없음"},{"id":"lk2","type":"text","x":24,"y":326,"size":18,"label":"2. E2 → 찾음, 10 → 11"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"출력: 1 2 11"}],"note":"b()의 호출 환경은 바깥이 **E2**예요. E2의 count 10을 11로 바꿔요. E1의 2와는 상관없어요.","guess":{"ask":"마지막 a()는 무엇을 돌려줄까요?","choices":["3","12"],"answer":["3"]}},{"title":"a() 세 번째","remove":["call2","callo2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"a() → 3"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"tone":"red","label":"count: 3"},{"id":"ec2","type":"text","x":516,"y":330,"size":18,"label":"count: 11"},{"id":"call3","type":"box","x":280,"y":152,"w":150,"h":44,"size":18,"tone":"red","label":"a() 호출 환경"},{"id":"callo3","type":"arrow","x":434,"y":174,"x2":494,"y2":174,"tone":"red","label":"바깥"},{"id":"lk1","type":"text","x":24,"y":294,"size":18,"label":"1. a() 호출 환경 → 없음"},{"id":"lk2","type":"text","x":24,"y":326,"size":18,"label":"2. E1 → 찾음, 2 → 3"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"출력: 1 2 11 3"}],"note":"다시 a()예요. E1의 count가 **3**이 돼요. 출력은 ==1 2 11 3==이고, a와 b가 살아 있는 동안 E1과 E2도 계속 남아요."}]}
```
:::

왼쪽 상자는 전역 환경, 가운데 상자는 함수, 오른쪽 상자는 makeCounter를 부를 때마다 생긴 환경이에요. 파란 화살표는 "이 함수가 기억하는 환경"이고, 빨간색은 이번 줄에서 새로 생기거나 바뀐 곳이에요. 왼쪽 아래 글은 count를 찾아간 길이에요.

## 왜 이렇게 돼요?

1. 함수의 바깥을 "부른 자리"로 정하는 방식(동적 스코프, dynamic scope)이라면, 같은 함수라도 부르는 곳마다 다른 변수를 보게 돼요. 코드만 읽어서는 count가 무엇인지 알 수 없죠.
2. "만든 자리"로 정하면 **코드를 읽는 것만으로** 이름이 무엇을 가리키는지 정해져요. 그래서 함수는 만들어질 때 그 자리의 환경을 기록해 둬요.
3. 환경도 메모리 위의 객체처럼 다뤄요. 누군가(함수 inc①)가 가리키는 동안은 지우지 않아요. 반환하면 바로 사라지는 호출 스택의 칸과 다른 점이에요.
4. 부를 때마다 새 표를 만드는 데도 이유가 있어요. 표가 함수마다 하나뿐이면 a와 b가 count 하나를 나눠 쓰게 되고, 재귀 호출끼리 지역 변수를 덮어써요.

아래 코드로 두 가지를 확인해 봐요. 같은 호출에서 만든 두 함수는 환경 하나를 **같이** 쓰고, 함수는 부른 자리가 아니라 만든 자리의 이름을 봐요.

```js
function make() {
  let n = 0;
  return { up: () => ++n, read: () => n };
}
const m = make();
m.up();
m.up();
console.log("read:", m.read());

let x = "전역";
function show() { return x; }
function caller() { let x = "caller 지역"; return show(); }
console.log("show():", caller());
```

실행 결과

```text
read: 2
show(): 전역
```

`() => ++n` 모양은 화살표 함수(arrow function)예요. 이름 없는 함수를 짧게 쓰는 방법이고, 화살표 오른쪽 식의 값을 돌려줘요. 여기서 식(`++n`)은 n에 1을 더한 뒤 그 값을 내놓아요. `{ up: …, read: … }` 모양은 이름 붙은 칸 두 개(up, read)를 가진 객체예요.

up과 read는 **같은 호출**에서 만들어져서 같은 환경을 기억해요. 그래서 up이 고친 n을 read가 봐요. 값을 복사해 간 게 아니라 **같은 칸을 같이 써요**. show는 caller 안에서 불렸지만, 만들어진 자리(전역)의 x를 봤어요.

::: why
"부를 때마다 새 환경"과 "함수는 만든 자리의 환경을 기억해요", 이 두 가지가 합쳐져서 a와 b가 각자 숫자를 세고, 끝난 호출의 변수가 살아남아요.
:::

## 이럴 땐 조심해요

**반복문에서 만든 함수.** `for (let i = 0; i < 3; i++)` 모양의 반복문은 i를 0에서 시작해 1씩 늘리며, i가 3보다 작은 동안 본문을 되풀이해요. `let` 선언으로 만든 반복 변수는 반복마다 새 환경에 따로 생겨요(명세의 CreatePerIterationEnvironment 단계). 옛 방식인 `var` 선언은 함수 전체에 칸이 하나뿐이에요.

```js
const fs = [];
for (let i = 0; i < 3; i++) fs.push(() => i);
console.log("let:", fs.map((f) => f()));
const gs = [];
for (var j = 0; j < 3; j++) gs.push(() => j);
console.log("var:", gs.map((g) => g()));
```

실행 결과

```text
let: [ 0, 1, 2 ]
var: [ 3, 3, 3 ]
```

배열의 push 메서드는 배열 끝에 값을 넣고, map 메서드는 칸마다 함수를 불러 결과를 새 배열로 모아요. var 쪽 함수 셋은 같은 칸(j)을 같이 쓰고, 반복이 끝났을 때 그 값이 3이라 모두 3을 돌려줘요.

- **오래된 클로저(stale closure)**: 함수가 기억하는 것은 **자기가 만들어진 그 환경**이에요. React 컴포넌트는 화면을 그릴 때마다(렌더마다) 새로 불려요. 그래서 예전 렌더에서 만든 핸들러는 예전 렌더의 값을 계속 봐요.
- **메모리를 붙잡아요**: 오래 사는 함수(전역 이벤트 리스너, 반복 타이머)가 큰 데이터 옆에서 만들어지면, 그 함수가 사는 동안 환경도, 환경이 가리키는 데이터도 같이 살아요.

::: fold
**더 깊이: 쓰지 않는 변수도 붙잡힐 수 있어요 (V8 엔진)**

명세는 함수가 환경 전체를 기억한다고 설명해요. Node와 Chrome이 쓰는 V8 엔진은 안쪽 함수가 실제로 쓰는 변수만 따로 담는 최적화를 해요. 그런데 **같은 호출에서 만든 안쪽 함수들은 그 담는 곳을 같이 써요.** 아래 makeB에서 남은 함수는 big을 쓰지 않는데도, 버려진 unused 함수가 big을 쓴다는 이유로 big이 회수되지 않았어요.

확인에는 두 도구를 썼어요. `node --expose-gc` 명령으로 실행하면 `globalThis.gc()` 호출로 메모리 정리(가비지 컬렉션, garbage collection)를 직접 시킬 수 있어요. 약한 참조(WeakRef)는 대상을 붙잡지 않는 참조라서, 대상이 회수되면 deref 메서드가 undefined를 돌려줘요.

```js
// node --expose-gc leak.mjs
const tick = () => new Promise((r) => setTimeout(r, 0));
function makeA() {            // 큰 객체를 쓰는 안쪽 함수가 없음
  const big = { tag: "A" };
  const ref = new WeakRef(big);
  return [() => 1, ref];
}
function makeB() {            // 쓰지 않는 안쪽 함수가 big을 참조
  const big = { tag: "B" };
  const ref = new WeakRef(big);
  function unused() { return big; }
  return [() => 1, ref];
}
const [fa, ra] = makeA();
const [fb, rb] = makeB();
await tick(); globalThis.gc(); await tick();
console.log("A의 big 살아 있나:", ra.deref() !== undefined);
console.log("B의 big 살아 있나:", rb.deref() !== undefined, "(남은 함수 fb는 big을 안 씀)");
console.log(fa(), fb());
```

실행 결과 (Node 26.3.0, 5번 실행 모두 같음)

```text
A의 big 살아 있나: false
B의 big 살아 있나: true (남은 함수 fb는 big을 안 씀)
1 1
```

엔진 구현 세부라서 다른 엔진이나 다른 버전에서는 다를 수 있어요.
:::

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**클로저에 상태 두기**

makeCounter처럼 변수를 환경 안에 두면, 바깥에서는 돌려받은 함수로만 만질 수 있어요. 숫자에 바로 닿는 길이 없어서 실수로 바꿀 일이 없어요. 대신 지금 값이 몇인지 들여다보기도 어려워요.
:::
::: col
**객체 속성에 상태 두기**

`{ count: 0, inc() { … } }` 모양의 객체에 두면 누구나 `counter.count = 999` 한 줄로 바꿀 수 있어요. 대신 값을 들여다보기 쉬워요. class 문법의 비공개 필드(private field, `#count`처럼 #으로 시작하는 이름)를 쓰면 바깥에서 못 만지게 막을 수 있어요.
:::
::::

동적 스코프와도 견줘 봐요. 위의 show 예제에서 JavaScript는 만든 자리(전역)의 x를 봤어요. 부른 자리의 x를 보는 규칙이었다면 "caller 지역"이 나왔을 거예요. 어느 쪽이든 결과가 코드 한 곳만 보고 정해지는 건 만든 자리 규칙뿐이에요.

::: fold
**Python을 안다면**

Python도 렉시컬 스코프이고, 같은 카운터가 같은 결과를 내요. 다른 점은 두 가지예요.

```python
fs = [lambda: i for i in range(3)]
print("기본:", [f() for f in fs])
gs = [lambda i=i: i for i in range(3)]
print("기본값 고정:", [g() for g in gs])

def make_counter(start):
    count = start
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

a, b = make_counter(0), make_counter(10)
print(a(), a(), b(), a())
```

실행 결과

```text
기본: [2, 2, 2]
기본값 고정: [0, 1, 2]
1 2 11 3
```

- **nonlocal 선언**: Python은 함수 안에서 대입한 이름을 그 함수의 지역 이름으로 봐요. 그래서 바깥 칸에 쓰려면 nonlocal 선언이 필요해요. JavaScript는 선언(`let`, `const`)으로 새 이름을 만들지 않는 한 대입도 바깥 칸으로 가요.
- **반복마다 새 칸이 없어요**: Python 컴프리헨션의 for는 반복마다 새 칸을 만들지 않아요. 그래서 lambda 셋이 같은 칸의 마지막 값(2)을 봐요. 기본값 인자(`i=i`)로 만드는 순간의 값을 복사해야 해요. JavaScript의 `let` 반복문은 언어가 이 일을 대신 해 줘요.
:::

## 스스로 확인해 봐요

::: check
a()를 부를 때 새로 생기는 환경의 바깥이 전역이 아니라 E1인 이유를 한 문장으로 말해 보세요.

바깥은 부른 자리가 아니라 함수가 기억하는 환경으로 정해지고, 함수 inc①은 E1 안에서 만들어졌기 때문이에요.
:::

::: check
makeCounter를 세 번 부르고 결과 중 하나만 변수에 남기면, makeCounter가 만든 환경은 몇 개가 남을까요?

1개예요. 변수에 남은 함수가 가리키는 환경만 남아요. 나머지 두 함수는 아무도 가리키지 않아서, 그 함수들과 환경이 함께 회수 대상이 돼요.
:::

::: check
안 보고 makeCounter를 다시 쓰고, reset 함수도 함께 돌려주도록 고쳐 보세요. reset이 inc와 같은 count를 고치는 이유는 뭘까요?

`return { inc: () => ++count, reset: () => { count = 0; } };` 꼴이면 돼요. 두 함수가 같은 호출에서 만들어져서 같은 환경을 기억하기 때문이에요.
:::

::: check
반복문에서 `let` 대신 `var` 선언을 쓰면 왜 함수 셋이 모두 3을 돌려줄까요? 환경 그림으로 설명해 보세요.

`var` 선언은 반복마다 새 환경을 만들지 않아서, 세 함수가 j 칸 하나를 같이 가리켜요. 함수를 부르는 시점에는 반복이 끝나 그 칸의 값이 3이에요. `let` 반복문은 반복마다 새 환경에 i를 따로 두니까 0, 1, 2가 나와요.
:::
