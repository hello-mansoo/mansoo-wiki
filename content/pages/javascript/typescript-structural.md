---
{
  "title": "TypeScript 구조적 타입",
  "titleEn": "Structural Typing",
  "summary": "TypeScript는 이름이 아니라 속성의 모양으로 대입을 판정하고, 실행 전에 타입을 지워요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["typescript","types","structural"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"javascript/prototype-class","kind":"contrasts","reason":"instanceof는 실행 중에 프로토타입 체인을 따라가며 '어느 클래스로 만들었나'를 봐요. TypeScript 타입 검사는 실행 전에 속성 모양만 보니, 둘을 견주면 다른 클래스의 객체가 왜 통과하는지 보여요."},
    {"to":"python/type-hints","kind":"contrasts","reason":"Python 타입 힌트도 실행 중에는 검사되지 않고, 모양으로 판정하려면 Protocol을 따로 선언해야 해요. TypeScript는 객체 타입이 처음부터 모양으로 판정되니 나란히 보면 차이가 또렷해져요."},
    {"to":"javascript/bundler","kind":"then","reason":"Node의 타입 지우기와 번들러는 타입을 지우기만 하고 검사하지 않아요. 그래서 번들러로 빌드할 때도 tsc --noEmit을 따로 돌려야 하는 이유가 번들러에서 이어져요."}
  ],
  "sources": [
    {"title":"TypeScript Handbook — Type Compatibility","url":"https://www.typescriptlang.org/docs/handbook/type-compatibility.html","publisher":"Microsoft (TypeScript)","kind":"official","accessed":"2026-12-21"},
    {"title":"TypeScript Handbook — Object Types (excess property checks)","url":"https://www.typescriptlang.org/docs/handbook/2/objects.html","publisher":"Microsoft (TypeScript)","kind":"official","accessed":"2026-12-21"},
    {"title":"Node.js — Modules: TypeScript (type stripping: no type checking, stable since v25.2.0)","url":"https://nodejs.org/api/typescript.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"PEP 544 – Protocols: Structural subtyping (static duck typing)","url":"https://peps.python.org/pep-0544/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

Java처럼 "같은 인터페이스를 선언해야 같은 타입"이라고 배웠다면 TypeScript가 이상해 보여요. 아무 관계 없는 클래스의 객체가 인자로 통과하고, 같은 객체가 변수에 담으면 통과하는데 바로 넘기면 오류가 나요. 타입 오류가 있는 파일도 node 명령으로는 그냥 돌아가요.

**무엇을 비교하는지**(모양)와 **언제 검사하는지**(실행 전)를 알면 셋 다 설명돼요.

## 이름부터 알고 가요

- **TypeScript**: JavaScript에 타입 표기를 더한 언어예요. 검사기(tsc)가 실행 전에 타입을 확인하고, 실행할 때는 타입을 지운 JavaScript가 돌아요.
- **구조적 타입(structural typing)**: 필요한 속성을 모두 맞는 타입으로 가지고 있으면 대입할 수 있다고 보는 규칙이에요. 이름이나 선언한 상속 관계는 보지 않아요.
- **명목적 타입(nominal typing)**: 같은 이름이거나 상속·구현을 선언해야 대입할 수 있다고 보는 규칙이에요. Java와 C# 같은 언어가 이 방식이에요.
- **대입 가능성(assignability)**: 한 타입의 값을 다른 타입 자리에 넣어도 되는지에 대한 판정이에요.
- **여분 속성 검사(excess property checking)**: 객체 **리터럴을 바로** 타입 자리에 넣을 때만, 타입에 없는 속성을 오류로 보는 추가 검사예요.
- **타입 지우기(type erasure)**: 실행 전에 타입 표기를 모두 지워 순수 JavaScript로 만드는 일이에요. 실행 중에는 타입이 남지 않아요.

비유하면 구조적 타입은 **콘센트**예요. 어느 회사 제품이든 플러그 모양(속성)만 맞으면 꽂혀요. 명목적 타입은 "우리 회사 인증 제품만" 받는 콘센트고요.

## 한 칸씩 따라가 봐요

Point 타입은 숫자 속성 두 개(x, y)가 있는 객체예요. len 함수는 Point 타입 값을 받아요. 여기에 네 가지 값을 넣어 볼게요. `class Vec { … }` 선언은 Point 타입과 아무 관계를 선언하지 않은 클래스예요.

```ts
type Point = { x: number; y: number };
class Vec { x = 3; y = 4; z = 0; }
function len(p: Point): number { return Math.hypot(p.x, p.y); }

console.log("Vec 객체:", len(new Vec()));          // 이름이 달라도 모양이 맞으면 통과
const extra = { x: 6, y: 8, label: "a" };
console.log("변수에 담은 객체:", len(extra));        // 남는 속성은 괜찮아요
console.log("리터럴 그대로:", len({ x: 1, y: 0, label: "b" }));
const bad = { x: "1", y: 2 };
console.log("x가 문자열:", len(bad));
```

실행 결과 (`tsc --noEmit --strict --target es2022 shape.ts`, TypeScript 5.9.3)

```text
shape.ts(8,43): error TS2353: Object literal may only specify known properties, and 'label' does not exist in type 'Point'.
shape.ts(10,28): error TS2345: Argument of type '{ x: string; y: number; }' is not assignable to parameter of type 'Point'.
  Types of property 'x' are incompatible.
    Type 'string' is not assignable to type 'number'.
```

::: sketch
```json
{"caption":"len(p: Point)에 넣은 값마다 검사기가 Point의 x, y를 하나씩 찾아 맞춰 보는 과정","kind":"frames","width":760,"height":372,"frames":[{"title":"Vec 객체","add":[{"id":"slot","type":"box","x":24,"y":64,"w":230,"h":170},{"id":"slot_n","type":"text","x":40,"y":88,"size":19,"tone":"mute","label":"Point 자리"},{"id":"sx","type":"box","x":40,"y":106,"w":198,"h":40,"size":20,"label":"x: number"},{"id":"sy","type":"box","x":40,"y":156,"w":198,"h":40,"size":20,"label":"y: number"},{"id":"val","type":"box","x":430,"y":64,"w":300,"h":224},{"id":"val_n","type":"text","x":446,"y":88,"size":19,"tone":"mute","label":"new Vec()"},{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"label":"x: 3"},{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"label":"y: 4"},{"id":"v2","type":"box","x":446,"y":206,"w":268,"h":40,"size":20,"label":"z: 0"}],"note":"len 함수의 자리는 Point 타입이에요. 숫자 속성 두 개(x, y)가 있으면 돼요. 넣으려는 값은 new Vec() 객체예요. Vec 클래스는 Point 타입과 아무 관계를 선언하지 않았어요.","guess":{"ask":"Vec 클래스는 Point 타입과 관계가 없어요. len(new Vec()) 호출은 통과할까요?","choices":["통과","오류"],"answer":["통과"]}},{"title":"x 맞추기","add":[{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"tone":"blue","label":"x: 3"},{"id":"l0","type":"line","x":424,"y":126,"x2":244,"y2":126,"size":18,"tone":"blue","label":"number ✓"}],"note":"검사기는 **자리 쪽 속성**을 하나씩 값에서 찾아요. x 속성은 값에도 있고 number 타입이에요. 맞아요."},{"title":"y, 그리고 z","add":[{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"tone":"blue","label":"y: 4"},{"id":"l1","type":"line","x":424,"y":176,"x2":244,"y2":176,"size":18,"tone":"blue","label":"number ✓"},{"id":"v2","type":"box","x":446,"y":206,"w":268,"h":40,"size":20,"tone":"gray","label":"z: 0"},{"id":"ig2","type":"text","x":290,"y":226,"size":18,"tone":"mute","label":"안 봐요"},{"id":"verdict","type":"text","x":24,"y":330,"size":22,"tone":"blue","label":"판정: 통과"}],"note":"y 속성도 맞아요. z 속성은 Point 타입이 묻지 않아서 ==보지 않아요==. 클래스 이름이 달라도 모양이 맞으니 통과예요."},{"title":"변수 extra","add":[{"id":"val_n","type":"text","x":446,"y":88,"size":19,"tone":"mute","label":"변수 extra"},{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"tone":"blue","label":"x: 6"},{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"tone":"blue","label":"y: 8"},{"id":"v2","type":"box","x":446,"y":206,"w":268,"h":40,"size":20,"tone":"gray","label":"label: \"a\""}],"note":"변수 extra에는 label 속성이 더 있어요. x, y 속성이 맞고 label 속성은 안 보니 통과예요.","guess":{"ask":"같은 모양을 리터럴로 바로 넘기면?","choices":["통과","오류"],"answer":["오류"]}},{"title":"리터럴 그대로","add":[{"id":"val_n","type":"text","x":446,"y":88,"size":19,"tone":"mute","label":"리터럴 { … }"},{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"tone":"blue","label":"x: 1"},{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"tone":"blue","label":"y: 0"},{"id":"v2","type":"box","x":446,"y":206,"w":268,"h":40,"size":20,"tone":"red","fill":"hachure","label":"label: \"b\""},{"id":"ig2","type":"text","x":290,"y":226,"size":18,"tone":"red","label":"TS2353"},{"id":"verdict","type":"text","x":24,"y":330,"size":22,"tone":"red","label":"판정: 오류 TS2353"}],"note":"같은 모양을 리터럴로 바로 넘기면 label 속성이 **여분 속성**으로 걸려요(TS2353). 바로 넘긴 리터럴의 label 속성은 아무도 읽을 수 없으니 오타로 보는 거예요.","guess":{"ask":"x 속성이 문자열(\"1\")인 값은 Point 자리에 들어갈까요?","choices":["들어가요","못 들어가요"],"answer":["못 들어가요"]}},{"title":"문자열 x","remove":["v2","ig2"],"add":[{"id":"val","type":"box","x":430,"y":64,"w":300,"h":174},{"id":"val_n","type":"text","x":446,"y":88,"size":19,"tone":"mute","label":"변수 bad"},{"id":"v0","type":"box","x":446,"y":106,"w":268,"h":40,"size":20,"tone":"red","fill":"hachure","label":"x: \"1\""},{"id":"l0","type":"line","x":424,"y":126,"x2":244,"y2":126,"size":18,"tone":"red","label":"string ≠ number"},{"id":"v1","type":"box","x":446,"y":156,"w":268,"h":40,"size":20,"tone":"blue","label":"y: 2"},{"id":"verdict","type":"text","x":24,"y":330,"size":22,"tone":"red","label":"판정: 오류 TS2345"}],"note":"변수 bad의 x 속성은 문자열이에요. 문자열은 숫자 자리에 못 들어가서 오류(==TS2345==)가 나요. y 속성이 맞아도 소용없어요.","guess":{"ask":"tsc 검사에서 오류가 난 이 파일을 node 명령으로 실행하면?","choices":["실행 안 돼요","끝까지 돌아요"],"answer":["끝까지 돌아요"]}},{"title":"실행하면","remove":["val","val_n","v0","l0","v1","l1"],"add":[{"id":"runh","type":"text","x":430,"y":88,"size":19,"tone":"blue","label":"node shape.ts 실행"},{"id":"ln0","type":"text","x":430,"y":128,"size":18,"label":"Vec 객체: 5"},{"id":"ln1","type":"text","x":430,"y":162,"size":18,"label":"변수에 담은 객체: 10"},{"id":"ln2","type":"text","x":430,"y":196,"size":18,"label":"리터럴 그대로: 1"},{"id":"ln3","type":"text","x":430,"y":230,"size":18,"tone":"red","label":"x가 문자열: 2.23606797749979"},{"id":"verdict","type":"text","x":24,"y":300,"size":20,"tone":"mute","label":"타입은 지워져요: 검사는 실행 전에만"}],"note":"검사기(tsc)는 오류 두 개를 냈지만, node 명령은 타입을 **지우고** 그냥 실행해요. 네 줄이 모두 찍히고, 마지막 줄도 숫자(2.23606797749979)로 나와요."}]}
```
:::

왼쪽은 Point 자리, 오른쪽은 넣으려는 값이에요. 파란 선은 맞은 속성, 빨간 곳은 걸린 곳, 회색은 검사기가 보지 않는 속성이에요.

그런데 같은 파일을 node 26으로 바로 실행하면, 타입을 지우고 끝까지 돌아요(종료 코드 0).

실행 결과 (`node shape.ts`)

```text
Vec 객체: 5
변수에 담은 객체: 10
리터럴 그대로: 1
x가 문자열: 2.23606797749979
```

마지막 줄은 Math.hypot 함수가 문자열 "1"을 숫자로 바꿔 계산한 값이에요.

## 왜 이렇게 돼요?

1. **모양으로 보는 이유**: JavaScript 코드는 객체 리터럴과 "필요한 속성만 있으면 된다"는 덕 타이핑(duck typing)으로 짜여 왔어요. 핸드북도 구조적 타입이 JavaScript의 흔한 작성 방식을 따르려고 고른 설계라고 설명해요.
2. **남는 속성이 괜찮은 이유**: Point 타입을 받는 함수는 속성 x, y만 읽으니, 더 있어도 안전해요.
3. **리터럴만 막는 이유**: 리터럴을 바로 넘기면 그 남는 속성은 **누구도 다시 읽을 수 없어요**. 그런 속성은 오타(`lable` 같은)일 가능성이 높아서 이때만 추가로 검사해요. 변수에 담으면 다른 곳에서 label 속성을 쓸 수 있으니 검사하지 않아요.
4. **지우는 이유**: 실제로 실행되는 건 JavaScript예요. 타입을 남기지 않으니 실행 비용은 없지만, 실행 중 보장도 없어요.

## 이럴 땐 조심해요

- **모양이 같으면 구분이 안 돼요.** 사용자 번호와 주문 번호가 둘 다 문자열(string)이면 서로 바꿔 넣어도 통과해요. 가짜 속성(브랜드)을 붙이면 막을 수 있어요. 아래 마지막 줄에서 검사기(tsc)는 TS2345 오류를 냈어요(OrderId 값을 UserId 자리에 넣을 수 없다고요).

```ts
type UserId = string & { readonly __brand: "UserId" };
type OrderId = string & { readonly __brand: "OrderId" };
function loadUser(id: UserId) { return id; }
loadUser("u-1" as UserId);   // 통과
loadUser("o-1" as OrderId);  // 둘 다 string인데 막혀요
```

- **바깥 데이터**: `await res.json() as User` 식은 검사가 아니라 "믿어 달라"는 선언이에요. 서버가 다른 모양을 보내도 모르니 실행 중 검증이 따로 필요해요.
- **private 멤버**: 핸드북에 따르면 private·protected 멤버가 있는 클래스는 같은 선언에서 나온 것끼리만 호환돼요.
- **Node의 타입 지우기**: Node 문서에 따르면 v23.6.0부터 기본으로 켜졌고 v25.2.0부터 안정 기능이에요. 타입을 공백으로 바꿀 뿐이라 enum 문법처럼 새 JavaScript 코드가 필요한 문법은 ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX 오류가 나요(node 26에서 확인).

::: fold
**Python을 안다면**

Python 타입 힌트도 실행 중에는 검사하지 않아요. 다만 보통 클래스 타입은 명목적이라, 모양으로 판정하려면 Protocol을 선언해야 해요(PEP 544).

```python
from typing import Protocol, runtime_checkable

@runtime_checkable
class HasArea(Protocol):
    def area(self) -> float: ...

class Square:                       # HasArea를 상속하지 않아요
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2

def length(x: int, y: int) -> float:
    return (x * x + y * y) ** 0.5

print("모양으로 판정:", isinstance(Square(2), HasArea))
print("상속 관계:", HasArea in Square.__mro__)
try:
    length("3", 4)                  # 힌트는 실행 중에 검사하지 않아요
except TypeError as e:
    print("TypeError:", e)
```

실행 결과

```text
모양으로 판정: True
상속 관계: False
TypeError: can't multiply sequence by non-int of type 'str'
```

runtime_checkable 데코레이터를 붙인 Protocol은 실행 중에 메서드 **이름이 있는지만** 봐요. TypeScript는 타입을 완전히 지우고, 객체 타입은 처음부터 모양으로 판정해요.
:::

## 스스로 확인해 봐요

::: check
`len(extra)` 호출은 통과하는데 `len({ x: 1, y: 0, label: "b" })` 호출은 오류인 이유는 뭘까요?

리터럴을 바로 넘길 때만 여분 속성 검사를 해요. 바로 넘긴 리터럴의 label 속성은 아무도 읽을 수 없어 오타일 가능성이 높으니까요. extra 변수의 객체는 다른 곳에서 label 속성을 쓸 수 있어서 모양(x, y)만 봐요.
:::

::: check
tsc 검사에서 오류가 난 파일이 node 명령으로는 끝까지 실행되는 이유는 뭘까요?

Node는 타입 표기를 공백으로 바꿔 지우기만 하고 타입 검사를 하지 않아요. 실행되는 건 타입이 없는 JavaScript예요.
:::

::: check
안 보고 다시 그려 보기: 왼쪽에 Point 자리(x, y), 오른쪽에 `{ x: 6, y: 8, label: "a" }` 값을 그리고 선을 이어 보세요. 왼쪽 Point 자리에 숫자 속성 z 하나를 더하면 판정이 어떻게 바뀔까요?

x, y 속성은 맞고 label 속성은 안 봐서 통과예요. Point 타입에 z 속성이 생기면 오른쪽 값에 그 속성이 없어서 오류가 나요. 검사기는 **자리 쪽 속성**을 하나씩 찾아보거든요.
:::
