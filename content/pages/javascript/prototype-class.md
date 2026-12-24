---
{
  "title": "프로토타입과 class",
  "titleEn": "Prototype Chain · class",
  "summary": "속성이 없으면 [[Prototype]] 칸을 따라 올라가며 찾고, class는 이 사슬을 만드는 문법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["prototype","class","inheritance"],
  "links": [
    {"to":"algorithms/linked-list","kind":"related","reason":"프로토타입 사슬은 객체마다 '다음' 하나만 가리키는 단방향 연결 리스트예요. 속성 찾기는 null을 만날 때까지 다음 노드로 가는 연결 리스트 순회와 같아요."},
    {"to":"python/dunder-methods","kind":"contrasts","reason":"Python도 인스턴스에 없으면 클래스 쪽을 찾지만, 여러 부모를 MRO라는 한 줄 순서로 펼쳐 따라가요. JavaScript 프로토타입은 부모가 하나뿐인 사슬이라 둘을 견주면 차이가 또렷해요."},
    {"to":"javascript/typescript-structural","kind":"then","reason":"instanceof는 실행 중에 사슬에 특정 prototype이 있는지 보는 검사예요. TypeScript 구조적 타입 검사는 사슬이 아니라 속성의 모양만 봐서, 둘이 왜 다른 답을 내는지 이어서 보면 좋아요."},
    {"to":"javascript/primitive-object","kind":"builds_on","reason":"[[Prototype]] 칸도 다른 객체를 가리키는 참조예요. 프로토타입 객체 하나를 모든 인스턴스가 함께 가리키기 때문에 메서드를 한 벌만 둘 수 있어요."}
  ],
  "sources": [
    {"title":"Inheritance and the prototype chain","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Classes","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Object.setPrototypeOf() — performance warning","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification (draft) — §10.1.8.1 OrdinaryGet","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

강아지 객체를 만 개 만들면 짖는 메서드도 만 벌 있어야 할까요? 그러면 메모리가 아깝죠. JavaScript는 메서드를 **한 객체에 한 벌만** 두고, 강아지들은 그 객체를 가리키기만 해요. 자기한테 없는 속성은 가리키는 쪽으로 올라가서 찾아요.

class 문법은 이 연결을 만들어 줘요. 연결을 알면 toString이 어디서 왔는지, instanceof가 무엇을 검사하는지, 메서드를 덮어썼는데 왜 다른 객체는 멀쩡한지 설명할 수 있어요.

## 이름부터 알고 가요

- **[[Prototype]]**: 모든 객체가 가진 숨은 칸이에요. 다른 객체 하나나 null을 가리켜요. `Object.getPrototypeOf(obj)` 함수로 읽어요.
- **프로토타입 사슬(prototype chain)**: [[Prototype]] 칸을 따라 이어지는 객체들의 줄이에요. 끝은 null이에요.
- **prototype 속성**: 함수(클래스)가 가진 보통 속성이에요. `new F()` 호출로 만든 객체의 [[Prototype]] 칸이 F.prototype을 가리키게 돼요. 이름이 비슷하지만 [[Prototype]] 칸과는 다른 거예요.
- **자기 속성(own property)**: 객체 자신에 직접 있는 속성이에요. `Object.hasOwn(obj, key)` 함수로 확인해요.
- **가림(shadowing)**: 자기 속성이 사슬 위쪽의 같은 이름을 가리는 거예요.

비유하면 **모르는 걸 윗사람에게 묻는 회사**예요. 사원(d)이 모르면 팀장(Dog.prototype)에게, 팀장도 모르면 부장(Animal.prototype)에게 물어요. 맨 위 사장(Object.prototype)도 모르면 "없어요(undefined)"가 답이에요.

## 한 칸씩 따라가 봐요

`class Dog extends Animal` 선언은 "Dog는 Animal을 물려받는다"는 뜻이에요. constructor는 new로 만들 때 도는 함수이고, this는 지금 만들어지는 객체예요.

```js
class Animal {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} 소리`; }
}
class Dog extends Animal {
  bark() { return `${this.name}: 멍`; }
}
const d = new Dog("뭉치");
const P = Object.getPrototypeOf;
console.log(P(d) === Dog.prototype, P(Dog.prototype) === Animal.prototype,
            P(Animal.prototype) === Object.prototype, P(Object.prototype));
console.log(Object.keys(d), Object.hasOwn(d, "speak"));
console.log(d.bark(), "/", d.speak(), "/", typeof d.toString, "/", d.fly);
d.speak = () => "덮어씀";
console.log(d.speak(), "/", new Dog("콩").speak());
```

실행 결과

```text
true true true null
[ 'name' ] false
뭉치: 멍 / 뭉치 소리 / function / undefined
덮어씀 / 콩 소리
```

::: sketch
```json
{"caption":"d.speak와 d.fly를 프로토타입 사슬을 따라 찾고, 쓰기는 d에 자기 속성을 만드는 모습","kind":"frames","width":760,"height":460,"frames":[{"title":"사슬","add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"class와 new가 만든 사슬"},{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58},{"id":"bn0","type":"text","x":38,"y":74,"size":20,"label":"d"},{"id":"bk0","type":"text","x":38,"y":98,"size":18,"tone":"mute","label":"name: \"뭉치\""},{"id":"p0","type":"arrow","x":84,"y":116,"x2":84,"y2":136,"tone":"gray"},{"id":"pl0","type":"text","x":100,"y":127,"size":18,"tone":"mute","label":"[[Prototype]]"},{"id":"b1","type":"box","x":24,"y":140,"w":360,"h":58},{"id":"bn1","type":"text","x":38,"y":158,"size":20,"label":"Dog.prototype"},{"id":"bk1","type":"text","x":38,"y":182,"size":18,"tone":"mute","label":"constructor, bark"},{"id":"p1","type":"arrow","x":84,"y":200,"x2":84,"y2":220,"tone":"gray"},{"id":"pl1","type":"text","x":100,"y":211,"size":18,"tone":"mute","label":"[[Prototype]]"},{"id":"b2","type":"box","x":24,"y":224,"w":360,"h":58},{"id":"bn2","type":"text","x":38,"y":242,"size":20,"label":"Animal.prototype"},{"id":"bk2","type":"text","x":38,"y":266,"size":18,"tone":"mute","label":"constructor, speak"},{"id":"p2","type":"arrow","x":84,"y":284,"x2":84,"y2":304,"tone":"gray"},{"id":"pl2","type":"text","x":100,"y":295,"size":18,"tone":"mute","label":"[[Prototype]]"},{"id":"b3","type":"box","x":24,"y":308,"w":360,"h":58},{"id":"bn3","type":"text","x":38,"y":326,"size":20,"label":"Object.prototype"},{"id":"bk3","type":"text","x":38,"y":350,"size":18,"tone":"mute","label":"toString, hasOwnProperty, …"},{"id":"p3","type":"arrow","x":84,"y":368,"x2":84,"y2":400,"tone":"gray"},{"id":"pl3","type":"text","x":100,"y":379,"size":18,"tone":"mute","label":"[[Prototype]]"},{"id":"nul","type":"text","x":68,"y":416,"size":20,"tone":"mute","label":"null"}],"note":"`new Dog(\"뭉치\")` 호출로 만든 d는 자기 속성으로 name만 가져요. 메서드는 각 클래스의 prototype 객체에 한 벌씩 있고, 객체들은 [[Prototype]] 칸으로 ==한 줄==로 이어져요.","guess":{"ask":"d.speak를 찾을 때 가장 먼저 보는 객체는?","choices":["d","Dog.prototype","Object.prototype"],"answer":["d"]}},{"title":"d 보기","add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"d.speak"},{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58,"tone":"red","fill":"hachure"},{"id":"lg0","type":"text","x":420,"y":80,"size":19,"tone":"red","label":"1. d: 없음"}],"note":"d.speak를 찾아요. 먼저 **d 자신**을 봐요. 자기 속성은 name뿐이라 speak가 없어요. 그러면 [[Prototype]]을 따라 한 칸 올라가요."},{"title":"Dog.prototype","add":[{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58,"tone":"gray"},{"id":"p0","type":"arrow","x":84,"y":116,"x2":84,"y2":136,"tone":"red"},{"id":"b1","type":"box","x":24,"y":140,"w":360,"h":58,"tone":"red","fill":"hachure"},{"id":"lg0","type":"text","x":420,"y":80,"size":19,"label":"1. d: 없음"},{"id":"lg1","type":"text","x":420,"y":114,"size":19,"tone":"red","label":"2. Dog.prototype: 없음"}],"note":"**Dog.prototype**에는 constructor와 bark만 있어요. 여기도 없으니 또 올라가요.","guess":{"ask":"다음 칸 Animal.prototype에서 speak를 찾을까요?","choices":["찾아요","없어요"],"answer":["찾아요"]}},{"title":"Animal.prototype","add":[{"id":"b1","type":"box","x":24,"y":140,"w":360,"h":58,"tone":"gray"},{"id":"p1","type":"arrow","x":84,"y":200,"x2":84,"y2":220,"tone":"red"},{"id":"b2","type":"box","x":24,"y":224,"w":360,"h":58,"tone":"blue","fill":"hachure"},{"id":"lg1","type":"text","x":420,"y":114,"size":19,"label":"2. Dog.prototype: 없음"},{"id":"lg2","type":"text","x":420,"y":148,"size":19,"tone":"red","label":"3. Animal.prototype: 있음!"},{"id":"res","type":"text","x":420,"y":410,"size":20,"tone":"blue","label":"d.speak() → \"뭉치 소리\""}],"note":"**Animal.prototype**에서 찾았어요! 함수는 여기 있지만 `d.speak()` 모양으로 불렀으니 this는 ==d==예요. 그래서 d의 name을 읽어요.","guess":{"ask":"d.fly는 어떻게 될까요?","choices":["TypeError","undefined","null"],"answer":["undefined"]}},{"title":"d.fly","add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"d.fly"},{"id":"b2","type":"box","x":24,"y":224,"w":360,"h":58,"tone":"gray"},{"id":"p2","type":"arrow","x":84,"y":284,"x2":84,"y2":304,"tone":"red"},{"id":"b3","type":"box","x":24,"y":308,"w":360,"h":58,"tone":"gray"},{"id":"p3","type":"arrow","x":84,"y":368,"x2":84,"y2":400,"tone":"red"},{"id":"nul","type":"text","x":68,"y":416,"size":20,"tone":"red","label":"null"},{"id":"lg2","type":"text","x":420,"y":148,"size":19,"label":"3. Animal.prototype: 없음"},{"id":"lg3","type":"text","x":420,"y":182,"size":19,"label":"4. Object.prototype: 없음"},{"id":"lg4","type":"text","x":420,"y":216,"size":19,"tone":"red","label":"5. null: 끝"},{"id":"res","type":"text","x":420,"y":410,"size":20,"tone":"blue","label":"d.fly → undefined"}],"note":"d.fly는 네 객체 어디에도 없어요. 마지막 [[Prototype]]이 **null**이라 더 갈 곳이 없으면 오류가 아니라 ==undefined==예요.","guess":{"ask":"d.speak = …를 실행하면 speak는 어디에 생길까요?","choices":["d","Dog.prototype","Animal.prototype"],"answer":["d"]}},{"title":"d.speak = …","remove":["lg2","lg3","lg4","res"],"add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"d.speak = () => …  (쓰기)"},{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58,"tone":"red","fill":"hachure"},{"id":"bk0","type":"text","x":38,"y":98,"size":18,"tone":"mute","label":"name: \"뭉치\", speak: 함수"},{"id":"p0","type":"arrow","x":84,"y":116,"x2":84,"y2":136,"tone":"gray"},{"id":"b1","type":"box","x":24,"y":140,"w":360,"h":58},{"id":"p1","type":"arrow","x":84,"y":200,"x2":84,"y2":220,"tone":"gray"},{"id":"b2","type":"box","x":24,"y":224,"w":360,"h":58},{"id":"p2","type":"arrow","x":84,"y":284,"x2":84,"y2":304,"tone":"gray"},{"id":"b3","type":"box","x":24,"y":308,"w":360,"h":58},{"id":"p3","type":"arrow","x":84,"y":368,"x2":84,"y2":400,"tone":"gray"},{"id":"nul","type":"text","x":68,"y":416,"size":20,"tone":"mute","label":"null"},{"id":"lg0","type":"text","x":420,"y":80,"size":19,"label":"쓰기는 사슬을 타지 않아요"},{"id":"lg1","type":"text","x":420,"y":114,"size":19,"tone":"red","label":"d에 자기 속성 speak가 생겨요"}],"note":"대입은 사슬을 타지 않아요. Animal.prototype의 speak를 바꾸는 대신 ==d 자신에== speak 속성을 새로 만들어요."},{"title":"가림","remove":["lg1"],"add":[{"id":"ask","type":"text","x":420,"y":30,"size":22,"tone":"red","label":"d.speak"},{"id":"b0","type":"box","x":24,"y":56,"w":360,"h":58,"tone":"blue","fill":"hachure"},{"id":"lg0","type":"text","x":420,"y":80,"size":19,"tone":"red","label":"1. d: 있음!"},{"id":"res","type":"text","x":420,"y":410,"size":20,"tone":"blue","label":"d.speak() → \"덮어씀\""}],"note":"이제 d.speak는 첫 칸(d)에서 바로 찾아져요. 위쪽 speak를 **가린** 거예요. 다른 개 콩은 그대로 Animal.prototype의 speak를 써서 \"콩 소리\"예요."}]}
```
:::

왼쪽 상자들은 사슬의 객체이고, 상자 안 회색 글씨는 그 객체의 자기 속성이에요. 빨간 상자는 지금 보는 객체, 회색은 이미 보고 지나친 객체, 파란 상자는 속성을 찾은 객체예요.

## 왜 이렇게 돼요?

1. **읽기는 올라가고, 쓰기는 자기 자신에 해요.** 읽을 때 사슬을 타야 메서드를 나눠 쓸 수 있어요. 그런데 쓸 때도 사슬을 타면, 강아지 한 마리의 speak를 바꾸는 순간 모든 동물의 speak가 바뀌겠죠. 그래서 대입은 자기 속성을 새로 만들어 가려요.
2. **this는 찾은 곳이 아니라 부른 쪽이에요.** speak는 Animal.prototype에서 찾았지만 `d.speak()` 모양으로 불렀으니 this는 d예요. 그래서 한 벌의 메서드가 모든 인스턴스의 name을 읽어요.
3. **class는 대부분 문법이에요.** 클래스의 typeof 결과는 "function"이고 메서드는 prototype 객체에 들어가요. 다만 옛 생성자 함수보다 실수를 막는 차이가 있어요. new 없이 부르면 오류가 나고, 본문은 엄격 모드이고, 메서드는 Object.keys 목록에 나오지 않아요.

## 이럴 땐 조심해요

```js
class Animal { speak() { return "소리"; } }
class Dog extends Animal {}
const d = new Dog();
console.log(typeof Dog, Object.keys(Dog.prototype));
try { Dog(); } catch (e) { console.log(e.constructor.name + ":", e.message); }
console.log(d instanceof Animal);
Object.setPrototypeOf(d, null);
console.log(d instanceof Animal, d.speak);
```

실행 결과

```text
function []
TypeError: Class constructor Dog cannot be invoked without 'new'
true
false undefined
```

- **instanceof는 사슬 검사예요.** `d instanceof Animal` 식은 "d의 사슬에 Animal.prototype이 있나?"를 물어요. 사슬을 바꾸면 결과도 바뀌어요(위 마지막 줄).
- **실행 중에 사슬 바꾸기**: `Object.setPrototypeOf` 함수는 동작은 하지만, 엔진이 객체 모양을 가정해 만든 최적화를 깨서 느려질 수 있다고 MDN이 경고해요.
- **private 필드(#x)**: 인스턴스마다 숨은 칸에 저장되고 사슬로 찾지 않아요. 클래스 밖에서는 읽을 수 없어요.

::: fold
**Python을 안다면**

```python
class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return f"{self.name} 소리"
class Dog(Animal):
    pass
d = Dog("뭉치")
print([c.__name__ for c in Dog.__mro__], d.__dict__, d.speak())
class A: pass
class B: pass
class C(A, B): pass
print([k.__name__ for k in C.__mro__])
```

실행 결과

```text
['Dog', 'Animal', 'object'] {'name': '뭉치'} 뭉치 소리
['C', 'A', 'B', 'object']
```

- 같은 점: 인스턴스에는 데이터(name)만 있고, 메서드는 클래스 쪽에 한 벌 있어요. 인스턴스에 없으면 클래스 쪽을 찾아요.
- 다른 점: Python은 **클래스들**을 MRO(메서드 결정 순서, Method Resolution Order)라는 미리 계산한 줄로 찾고, 부모를 여럿 둘 수 있어요. JavaScript는 **객체끼리** [[Prototype]] 하나로 이어져서 부모가 하나뿐이고, 아무 객체나 다른 객체의 프로토타입이 될 수 있어요(`Object.create(proto)` 호출).
:::

## 스스로 확인해 봐요

::: check
d에 speak를 대입해도 다른 Dog 인스턴스의 speak가 그대로인 이유는 뭘까요?

대입은 사슬을 타지 않고 d 자신에 자기 속성을 만들어요. Animal.prototype의 speak는 그대로이고, d에서만 자기 속성이 그걸 가려요.
:::

::: check
안 보고 다시 그려 보기: d.toString이 함수로 나오기까지 들르는 객체를 순서대로 적어 보세요.

d(없음) → Dog.prototype(없음) → Animal.prototype(없음) → Object.prototype(있음)이에요.
:::

::: check
`Object.create(null)` 호출로 만든 객체에서 toString() 메서드를 부르면 어떻게 될지 사슬로 설명해 보세요.

[[Prototype]] 칸이 null이라 Object.prototype까지 가지 못해요. toString을 못 찾아 undefined가 되고, undefined를 함수처럼 부르니 TypeError가 나요.
:::
