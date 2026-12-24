---
{
  "title": "var·let·const와 호이스팅",
  "titleEn": "Hoisting · Temporal Dead Zone (TDZ)",
  "summary": "선언은 실행 전에 먼저 등록돼요. var는 undefined로, let·const는 TDZ로 시작해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["scope","hoisting","tdz"],
  "links": [
    {"to":"javascript/primitive-object","kind":"builds_on","reason":"const가 막는 것은 변수 칸에 다시 넣는 일뿐이에요. 칸과 그 칸이 가리키는 객체를 구분하는 원시값·객체 이야기를 알아야 const 객체가 왜 바뀌는지 보여요."},
    {"to":"javascript/closure","kind":"then","reason":"let 반복문은 반복마다 새 칸을 만들어서, 그 안에서 만든 함수가 각자 다른 값을 기억해요. 칸이 언제 생기는지가 클로저의 결과를 정하니 호이스팅 다음에 보면 좋아요."},
    {"to":"python/scope-closure","kind":"contrasts","reason":"Python도 함수 안 어디든 대입이 있으면 실행 전에 그 이름을 지역으로 정해요. 그래서 대입 전에 읽으면 JavaScript TDZ와 같은 자리에서 UnboundLocalError가 나요."},
    {"to":"javascript/modules-esm-cjs","kind":"related","reason":"모듈 최상위의 var는 전역 객체 속성이 되지 않아요. 같은 var 선언이라도 스크립트인지 모듈인지에 따라 전역으로 새는지가 달라져요."}
  ],
  "sources": [
    {"title":"let — TDZ","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"var","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Hoisting (Glossary)","url":"https://developer.mozilla.org/en-US/docs/Glossary/Hoisting","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification — GlobalDeclarationInstantiation, FunctionDeclarationInstantiation","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

변수를 선언하기도 전에 읽으면 어떻게 될까요? var로 만든 변수는 undefined가 나오고, let으로 만든 변수는 오류가 나요. 함수는 선언보다 위에서 불러도 잘 돌아요. 반복문 안에서 나중에 값을 찍으면 var는 3 3 3, let은 0 1 2가 나오기도 하죠.

외울 예외 목록처럼 보이지만 원인은 하나예요. 엔진이 코드를 **실행하기 전에** 선언을 먼저 훑어서 이름표를 만들어 두는데, 선언 종류마다 이름표의 처음 상태가 달라요.

## 이름부터 알고 가요

- **선언(declaration)**: var, let, const, function, class 같은 낱말로 이름을 만드는 문장이에요.
- **호이스팅(hoisting)**: 실행 전에 선언을 먼저 등록하는 일이에요. 코드를 정말 위로 옮기는 건 아니에요. 명세에서는 선언 인스턴스화(Declaration Instantiation) 단계라고 불러요.
- **환경 레코드(Environment Record)**: 이름과 값을 적어 둔 표예요. 함수를 부를 때마다, 블록 { }에 들어갈 때마다 하나씩 생겨요.
- **일시적 사각지대(Temporal Dead Zone, TDZ)**: let·const·class 이름이 표에 등록은 됐지만 아직 초기화 전이라, 읽기만 해도 오류가 나는 구간이에요.
- **블록 스코프(block scope)**: { } 안에서만 보이는 범위예요. let과 const는 블록 스코프이고, var는 함수 전체가 범위인 **함수 스코프(function scope)**예요.

비유하면 수업 전에 미리 만든 **출석부**예요. var 학생 칸에는 "아직 안 옴"이라고 적혀 있어서 불러도 대답이 "없음"이에요. let 학생 칸에는 "들어오기 전엔 부르지 마세요" 딱지가 붙어 있어서, 부르면 선생님이 멈춰요.

## 한 칸씩 따라가 봐요

아래 코드는 선언보다 위에서 a, b, hello를 먼저 써 봐요. `try { … } catch (e) { … }` 문은 오류가 나면 멈추지 않고 catch 쪽을 실행해요.

```js
console.log("1)", a);
try { console.log(b); } catch (e) { console.log("2)", e.name); }
console.log("3)", hello());
var a = 1;
let b = 2;
const c = 3;
function hello() { return "hi"; }
console.log("4)", a, b, c);
if (true) { var leak = "var"; let inner = "let"; }
console.log("5)", leak, typeof inner);
```

실행 결과

```text
1) undefined
2) ReferenceError
3) hi
4) 1 2 3
5) var undefined
```

::: sketch
```json
{"caption":"실행 전에 등록된 이름표가 줄마다 바뀌는 모습: var는 undefined, let·const는 TDZ에서 시작해요","kind":"frames","width":720,"height":400,"frames":[{"title":"실행 전","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"실행 전: 선언부터 등록"},{"id":"oh","type":"text","x":24,"y":72,"size":18,"tone":"mute","label":"바깥 환경 (이름표)"},{"id":"na","type":"text","x":24,"y":127,"size":20,"label":"a"},{"id":"ka","type":"text","x":104,"y":127,"size":18,"tone":"mute","label":"var"},{"id":"va","type":"box","x":210,"y":108,"w":220,"h":38,"size":19,"label":"undefined","tone":"red"},{"id":"nb","type":"text","x":24,"y":173,"size":20,"label":"b"},{"id":"kb","type":"text","x":104,"y":173,"size":18,"tone":"mute","label":"let"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"초기화 전 (TDZ)","tone":"red","fill":"hachure"},{"id":"nc","type":"text","x":24,"y":219,"size":20,"label":"c"},{"id":"kc","type":"text","x":104,"y":219,"size":18,"tone":"mute","label":"const"},{"id":"vc","type":"box","x":210,"y":200,"w":220,"h":38,"size":19,"label":"초기화 전 (TDZ)","tone":"red","fill":"hachure"},{"id":"nhello","type":"text","x":24,"y":265,"size":20,"label":"hello"},{"id":"khello","type":"text","x":104,"y":265,"size":18,"tone":"mute","label":"function"},{"id":"vhello","type":"box","x":210,"y":246,"w":220,"h":38,"size":19,"label":"함수","tone":"red"},{"id":"nleak","type":"text","x":24,"y":311,"size":20,"label":"leak"},{"id":"kleak","type":"text","x":104,"y":311,"size":18,"tone":"mute","label":"var"},{"id":"vleak","type":"box","x":210,"y":292,"w":220,"h":38,"size":19,"label":"undefined","tone":"red"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"출력: (아직 없음)"}],"note":"첫 줄을 실행하기 **전에** 엔진이 선언을 모두 훑어 이름표를 만들어요. var 이름은 ==undefined==로, let·const 이름은 **초기화 전(TDZ)**으로, 함수 선언은 함수 통째로 들어가요.","guess":{"ask":"첫 줄 console.log(\"1)\", a)는 무엇을 찍을까요?","choices":["1) undefined","1) 1","ReferenceError"],"answer":["1) undefined"]}},{"title":"a 읽기","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"1)\", a);"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"초기화 전 (TDZ)","tone":"yellow","fill":"hachure"},{"id":"vc","type":"box","x":210,"y":200,"w":220,"h":38,"size":19,"label":"초기화 전 (TDZ)","tone":"yellow","fill":"hachure"},{"id":"vhello","type":"box","x":210,"y":246,"w":220,"h":38,"size":19,"label":"함수"},{"id":"vleak","type":"box","x":210,"y":292,"w":220,"h":38,"size":19,"label":"undefined"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"방금 출력: 1) undefined"}],"note":"a는 이미 표에 있고 값이 undefined라 오류 없이 **undefined**를 찍어요.","guess":{"ask":"b를 읽으면 어떻게 될까요?","choices":["undefined","2","ReferenceError"],"answer":["ReferenceError"]}},{"title":"b 읽기","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"try { console.log(b); } …"},{"id":"va","type":"box","x":210,"y":108,"w":220,"h":38,"size":19,"label":"undefined"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"초기화 전 (TDZ)","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"방금 출력: 2) ReferenceError"}],"note":"b도 표에 있지만 TDZ라서 읽는 순간 **ReferenceError**가 나요. 그래서 try로 감싸 오류 이름만 찍었어요."},{"title":"hello() 호출","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"3)\", hello());"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"초기화 전 (TDZ)","tone":"yellow","fill":"hachure"},{"id":"vhello","type":"box","x":210,"y":246,"w":220,"h":38,"size":19,"label":"함수","tone":"red"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"방금 출력: 3) hi"}],"note":"hello는 실행 전에 함수가 통째로 준비돼서, 선언보다 위에서 불러도 **hi**를 돌려줘요."},{"title":"var a = 1","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"var a = 1;"},{"id":"va","type":"box","x":210,"y":108,"w":220,"h":38,"size":19,"label":"1","tone":"red"},{"id":"vhello","type":"box","x":210,"y":246,"w":220,"h":38,"size":19,"label":"함수"}],"note":"선언은 이미 처리됐으니 이 줄은 ==대입만== 해요. a가 undefined에서 **1**이 돼요.","guess":{"ask":"let b = 2 뒤 b 칸은?","choices":["2","초기화 전 (TDZ)"],"answer":["2"]}},{"title":"let b = 2","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"let b = 2;"},{"id":"va","type":"box","x":210,"y":108,"w":220,"h":38,"size":19,"label":"1"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"2","tone":"red"}],"note":"선언 줄에 도착했으니 b가 초기화돼요. 여기서 b의 TDZ가 끝나고 값은 **2**예요."},{"title":"const c = 3","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const c = 3;"},{"id":"vb","type":"box","x":210,"y":154,"w":220,"h":38,"size":19,"label":"2"},{"id":"vc","type":"box","x":210,"y":200,"w":220,"h":38,"size":19,"label":"3","tone":"red"}],"note":"c도 **3**으로 초기화돼요. const라서 이제 다른 값을 넣을 수 없어요. 함수 선언 줄은 실행 중에 할 일이 없어요."},{"title":"블록 안","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"if (true) { var leak = \"var\"; let inner = \"let\";"},{"id":"vc","type":"box","x":210,"y":200,"w":220,"h":38,"size":19,"label":"3"},{"id":"vleak","type":"box","x":210,"y":292,"w":220,"h":38,"size":19,"label":"\"var\"","tone":"red"},{"id":"blk","type":"box","x":470,"y":96,"w":226,"h":96,"tone":"blue"},{"id":"bh","type":"text","x":484,"y":116,"size":18,"tone":"blue","label":"블록 { } 환경"},{"id":"bn","type":"text","x":484,"y":162,"size":20,"label":"inner"},{"id":"bv","type":"box","x":556,"y":143,"w":126,"h":38,"size":19,"tone":"red","label":"\"let\""},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"방금 출력: 4) 1 2 3"}],"note":"블록 { }에 들어가면 ==블록용 새 표==가 생겨 inner가 거기에 들어가요. var인 leak은 바깥 표에 있던 칸에 \"var\"가 대입돼요.","guess":{"ask":"블록이 끝난 뒤 typeof inner는?","choices":["\"string\"","\"undefined\"","ReferenceError"],"answer":["\"undefined\""]}},{"title":"블록 밖","remove":["blk","bh","bn","bv"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"5)\", leak, typeof inner);"},{"id":"out","type":"text","x":24,"y":366,"size":20,"tone":"blue","label":"방금 출력: 5) var undefined"}],"note":"블록이 끝나면 블록 표는 사라져요. leak은 바깥에 남아 **var**를 찍고, inner는 이름조차 없어서 typeof 결과가 undefined예요."}]}
```
:::

왼쪽 표는 바깥 환경의 이름표, 오른쪽 파란 상자는 블록에 들어갔을 때만 생기는 표예요. 빨간 칸은 이번 줄에서 바뀐 값이고, 노란 빗금은 아직 TDZ인 칸이에요.

## 왜 이렇게 돼요?

1. 함수끼리 서로 부르는 코드는 어느 쪽을 먼저 써도 돌아야 해요. 그래서 함수 선언은 실행 전에 통째로 준비해요.
2. var를 미리 undefined로 채운 건 초기 설계의 선택이에요. 하지만 "선언 전에 읽어도 조용히 undefined"는 버그를 숨겨요.
3. 2015년 표준(ES2015)의 let·const는 이름은 미리 등록하되, 선언 전 접근은 오류로 드러내도록 TDZ를 뒀어요. 이름을 미리 등록하니까, 블록 안 같은 이름이 선언 줄 앞에서는 바깥 변수를, 뒤에서는 안쪽 변수를 가리키는 혼란도 없어요.
4. const가 선언 전에 undefined로 읽힌다면 "한 번 정하면 안 바뀌는 값"이라는 약속이 깨지죠. 그래서 TDZ가 특히 필요해요.

## 이럴 땐 조심해요

**반복문과 칸**: let 반복 변수는 반복마다 새 칸이 생겨요. var는 함수 전체에 칸이 하나라서, 나중에 도는 콜백들이 같은 칸의 마지막 값 3을 봐요.

```js
const out = [];
for (var i = 0; i < 3; i++) setTimeout(() => out.push("var " + i));
for (let j = 0; j < 3; j++) setTimeout(() => out.push("let " + j));
setTimeout(() => console.log(out.join(", ")));
```

실행 결과

```text
var 3, var 3, var 3, let 0, let 1, let 2
```

- **전역 객체에 새는 var**: 브라우저의 일반 스크립트 맨 바깥에서 만든 var와 함수 선언은 전역 객체(window, globalThis)의 속성이 돼요. let과 const는 안 돼요. Node의 CommonJS 파일과 ES 모듈은 파일마다 따로 감싸져 있어서 var도 새지 않아요. 같은 한 줄을 node -e로 돌리면 전역에 1이 보였고, .cjs 파일이나 .mjs 파일에서는 undefined였어요.
- **함수 표현식**: `const f = function () {}` 모양은 함수 선언이 아니라 const 선언이에요. 선언 전에 부르면 TDZ 오류가 나요.

::: fold
**Python을 안다면**

```python
x = "global"
def f():
    print(x)      # 아래에 대입이 있어서 x는 처음부터 지역 이름
    x = "local"
try:
    f()
except UnboundLocalError as e:
    print("UnboundLocalError:", e)
if True:
    inside = "if 블록"
print(inside)
```

실행 결과

```text
UnboundLocalError: local variable 'x' referenced before assignment
if 블록
```

- 같은 점: Python도 실행 전에 함수 몸통을 훑어 "대입이 있는 이름은 지역"으로 정해요. 그래서 대입 전에 읽으면 오류가 나요. JavaScript TDZ와 같은 구조예요.
- 다른 점: Python의 def는 실행되는 문장이라 선언보다 위에서 부를 수 없어요. if 블록도 범위를 만들지 않아서, JavaScript의 var처럼 블록 안 이름이 밖에 남아요.
:::

## 스스로 확인해 봐요

::: check
`console.log(x); let x = 1;` 코드와 `console.log(y); var y = 1;` 코드의 결과가 다른 이유를 "등록"과 "초기화"라는 말로 설명해 보세요.

둘 다 실행 전에 등록돼요. var는 등록과 함께 undefined로 초기화되고, let은 선언 줄에 닿을 때 초기화돼요. 그 전에 읽으면 TDZ 오류예요.
:::

::: check
var 반복문이 3 3 3을 찍는 걸 let 없이 0 1 2로 고치려면 무엇을 바꾸면 될까요?

반복마다 새 칸을 직접 만들어 주면 돼요. 함수를 한 번 불러 그 인자 칸에 i의 지금 값을 복사하는 거예요. 예: `for (var i = 0; i < 3; i++) ((k) => setTimeout(() => out.push(k)))(i);`
:::

::: check
안 보고 다시 만들어 보기: 위 코드의 첫 줄이 돌기 직전 이름표를 종이에 그려 보세요. a, b, c, hello, leak 다섯 칸이에요.

a와 leak은 undefined, b와 c는 초기화 전(TDZ), hello는 함수예요. inner는 블록에 들어가야 생기니까 아직 없어요.
:::
