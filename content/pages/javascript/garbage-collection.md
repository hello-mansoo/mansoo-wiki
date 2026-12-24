---
{
  "title": "가비지 컬렉션",
  "titleEn": "Garbage Collection · Mark-and-Sweep",
  "summary": "루트에서 참조를 따라 닿는 객체만 표시하고, 나머지 메모리를 치워요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["memory","gc","v8"],
  "links": [
    {"to":"javascript/primitive-object","kind":"builds_on","reason":"객체에는 참조로만 닿을 수 있어요. 원시값과 객체의 차이를 알면, 어떤 변수에서도 참조가 이어지지 않는 객체는 다시 쓸 길이 없어서 가비지 컬렉션이 치워도 된다는 게 보여요."},
    {"to":"algorithms/dfs","kind":"builds_on","reason":"표시 단계는 루트에서 출발하는 그래프 탐색이에요. 깊이 우선 탐색의 방문 표시가 곧 '살아 있음' 표시이고, 끝까지 방문하지 못한 객체가 쓰레기예요."},
    {"to":"python/names-objects","kind":"contrasts","reason":"CPython은 객체마다 참조 수를 세어 0이 되는 순간 바로 풀고, 순환만 따로 찾아요. V8의 표시-쓸기와 나란히 보면 언제 메모리가 풀리는지가 왜 다른지 보여요."},
    {"to":"cs/virtual-memory","kind":"related","reason":"가비지 컬렉션이 객체를 치워도 그 메모리가 바로 운영체제에 돌아가지는 않아요. 엔진이 페이지 단위로 받아 둔 힙 안에서 다시 쓰는 구조를 가상 메모리에서 이어서 보세요."}
  ],
  "sources": [
    {"title":"Memory management","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Trash talk: the Orinoco garbage collector (2019-01-03)","url":"https://v8.dev/blog/trash-talk","publisher":"V8 project","kind":"article","accessed":"2026-12-21"},
    {"title":"WeakRef","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"gc — Garbage Collector interface","url":"https://docs.python.org/3/library/gc.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

JavaScript에는 메모리를 돌려주는 free 같은 명령이 없어요. 객체를 계속 만들기만 하는데 메모리가 왜 넘치지 않을까요? 엔진이 "더 이상 쓸 수 없는 객체"를 찾아 치워 주기 때문이에요.

그런데도 몇 시간 켜 둔 웹 앱이나 Node 서버의 메모리가 계속 늘어나는 누수(leak)는 생겨요. 엔진이 무엇을 "아직 쓸 수 있음"으로 보는지 알아야, 지운 줄 알았던 객체가 왜 남아 있는지 찾을 수 있어요.

## 이름부터 알고 가요

- **가비지 컬렉션(garbage collection, GC)**: 프로그램이 더 이상 닿을 수 없는 객체의 메모리를 자동으로 되찾는 일이에요.
- **도달 가능성(reachability)**: 루트에서 참조를 따라가 닿을 수 있으면 살아 있다고 봐요. "앞으로 쓸지"는 알 수 없으니 "닿을 수 있는지"로 대신해요.
- **루트(root)**: 처음부터 살아 있다고 보는 출발점이에요. 지금 실행 중인 함수의 지역 변수, 전역 객체 같은 것들이에요.
- **표시-쓸기(mark-and-sweep)**: 루트에서 닿는 객체에 표시(mark)하고, 표시가 없는 객체를 쓸어(sweep) 치우는 방식이에요.
- **참조 세기(reference counting)**: 객체마다 자기를 가리키는 참조 수를 세다가 0이 되면 푸는 방식이에요. 서로를 가리키는 순환은 영영 0이 안 돼서 못 풀어요.
- **세대별 수집(generational collection)**: 대부분의 객체는 일찍 죽는다는 세대 가설에 따라, 새 객체 구역(young generation)은 자주, 오래된 구역(old generation)은 드물게 훑는 방식이에요. V8은 앞쪽을 Scavenger, 뒤쪽을 Mark-Compact로 처리해요.
- **약한 참조(WeakRef)**: 대상을 살려 두지 않는 참조예요. 대상이 치워지면 deref 메서드가 undefined 값을 돌려줘요.

비유하면 표시-쓸기는 **정전 뒤 손전등 점검**이에요. 출입구(루트)에서 복도(참조)를 따라 닿는 방마다 스티커를 붙이고, 스티커 없는 방은 비어 있다고 보고 정리하는 거예요.

## 한 칸씩 따라가 봐요

객체 여섯 개와 루트 하나가 있어요. 루트(전역 변수 app)는 A 객체를 가리키고, A 객체는 B 객체를, B 객체는 C 객체를, C 객체는 다시 A 객체를 가리켜요. D 객체와 E 객체는 서로만 가리키고, F 객체는 아무도 가리키지 않아요. 표시 단계는 "아직 볼 객체" 목록을 들고 하는 그래프 탐색이에요.

::: sketch
```json
{"caption":"루트에서 참조를 따라 A, B, C를 표시하고, 닿지 않는 D, E, F를 쓸어 내는 표시-쓸기","kind":"frames","width":760,"height":440,"frames":[{"title":"처음","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"ink","label":"표시 단계"},{"id":"root","type":"box","x":24,"y":172,"w":112,"h":56,"size":19,"label":"루트: app"},{"id":"e_root_A","type":"arrow","x":131,"y":173,"x2":218,"y2":127,"tone":"gray"},{"id":"e_A_B","type":"arrow","x":284,"y":110,"x2":384,"y2":110,"tone":"gray"},{"id":"e_B_C","type":"arrow","x":403,"y":140,"x2":353,"y2":229,"tone":"gray"},{"id":"e_C_A","type":"arrow","x":318,"y":230,"x2":268,"y2":141,"tone":"gray"},{"id":"e_D_E","type":"arrow","x":594,"y":118,"x2":664,"y2":118,"tone":"gray"},{"id":"e_E_D","type":"arrow","x":666,"y":102,"x2":596,"y2":102,"tone":"gray"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C"},{"id":"o_D","type":"circle","x":560,"y":110,"r":30,"size":22,"label":"D"},{"id":"o_E","type":"circle","x":700,"y":110,"r":30,"size":22,"label":"E"},{"id":"o_F","type":"circle","x":630,"y":270,"r":30,"size":22,"label":"F"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"볼 목록: []","tone":"ink"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"표시: 없음"}],"note":"힙에 객체 여섯 개가 있어요. 아직 아무것도 표시하지 않았어요. 표시는 **루트**에서만 출발해요.","guess":{"ask":"루트에서 가장 먼저 표시되는 객체는?","choices":["A","B","D"],"answer":["A"]}},{"title":"루트에서 A","add":[{"id":"root","type":"box","x":24,"y":172,"w":112,"h":56,"size":19,"label":"루트: app","tone":"red"},{"id":"e_root_A","type":"arrow","x":131,"y":173,"x2":218,"y2":127,"tone":"blue"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A","tone":"blue","fill":"hachure"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"볼 목록: [A]","tone":"ink"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"표시: A"}],"note":"루트가 가리키는 A 객체에 표시를 붙이고 볼 목록에 넣어요."},{"title":"A 꺼내기","add":[{"id":"root","type":"box","x":24,"y":172,"w":112,"h":56,"size":19,"label":"루트: app"},{"id":"e_A_B","type":"arrow","x":284,"y":110,"x2":384,"y2":110,"tone":"blue"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A","tone":"red","fill":"hachure"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B","tone":"blue","fill":"hachure"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"볼 목록: [B]","tone":"ink"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"표시: A, B"}],"note":"볼 목록에서 A 객체를 꺼내요. 그 객체가 가리키는 B 객체는 처음 보니까 ==표시==하고 목록에 넣어요."},{"title":"B 꺼내기","add":[{"id":"e_B_C","type":"arrow","x":403,"y":140,"x2":353,"y2":229,"tone":"blue"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A","tone":"blue","fill":"hachure"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B","tone":"red","fill":"hachure"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C","tone":"blue","fill":"hachure"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"볼 목록: [C]","tone":"ink"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"표시: A, B, C"}],"note":"B 객체를 꺼내요. 그 객체가 가리키는 C 객체에 표시를 붙여요.","guess":{"ask":"C 객체가 가리키는 A 객체는 어떻게 할까요?","choices":["다시 표시해요","건너뛰어요"],"answer":["건너뛰어요"]}},{"title":"C 꺼내기","add":[{"id":"e_C_A","type":"arrow","x":318,"y":230,"x2":268,"y2":141,"tone":"blue"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B","tone":"blue","fill":"hachure"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C","tone":"red","fill":"hachure"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"볼 목록: []","tone":"ink"}],"note":"C 객체를 꺼내요. 그 객체가 가리키는 A 객체는 **이미 표시돼** 있어서 건너뛰어요. 볼 목록이 비었으니 표시 단계가 끝나요.","guess":{"ask":"쓸기에서 치워지는 객체를 모두 고르세요.","choices":["A","C","D","E","F"],"answer":["D","E","F"]}},{"title":"쓸기","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"쓸기 단계"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C","tone":"blue","fill":"hachure"},{"id":"o_D","type":"circle","x":560,"y":110,"r":30,"size":22,"label":"D","tone":"gray"},{"id":"o_E","type":"circle","x":700,"y":110,"r":30,"size":22,"label":"E","tone":"gray"},{"id":"o_F","type":"circle","x":630,"y":270,"r":30,"size":22,"label":"F","tone":"gray"},{"id":"sweepx","type":"text","x":548,"y":340,"size":19,"tone":"red","label":"치울 것: D, E, F"},{"id":"todo","type":"text","x":24,"y":372,"size":19,"label":"볼 목록: []","tone":"mute"}],"note":"이제 힙 전체를 훑어요. 표시가 없는 D, E, F 객체를 쓸어 내요. D 객체와 E 객체는 서로 가리키지만 ==루트에서 닿지 않아요==."},{"title":"끝","remove":["e_D_E","e_E_D","o_D","o_E","o_F","sweepx"],"add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"ink","label":"다음 수집까지"},{"id":"e_root_A","type":"arrow","x":131,"y":173,"x2":218,"y2":127,"tone":"gray"},{"id":"e_A_B","type":"arrow","x":284,"y":110,"x2":384,"y2":110,"tone":"gray"},{"id":"e_B_C","type":"arrow","x":403,"y":140,"x2":353,"y2":229,"tone":"gray"},{"id":"e_C_A","type":"arrow","x":318,"y":230,"x2":268,"y2":141,"tone":"gray"},{"id":"o_A","type":"circle","x":250,"y":110,"r":30,"size":22,"label":"A"},{"id":"o_B","type":"circle","x":420,"y":110,"r":30,"size":22,"label":"B"},{"id":"o_C","type":"circle","x":335,"y":260,"r":30,"size":22,"label":"C"},{"id":"marks","type":"text","x":24,"y":408,"size":19,"tone":"blue","label":"표시: 없음"}],"note":"A, B, C 객체만 남았어요. 표시는 지우고, 다음 수집 때 루트에서 처음부터 다시 표시해요. 실제 V8에서 같은 모양을 만들어 수집했더니 살아남은 것도 A, B, C 객체였어요."}]}
```
:::

파란 동그라미는 표시된(살아 있는) 객체, 빨간 동그라미는 지금 꺼내 보는 객체예요. 아래 줄에 "볼 목록"이 바뀌어요. D 객체와 E 객체는 서로를 가리켜 참조 수가 1씩이지만, 루트에서 닿지 않아 치워져요.

실제 V8에서도 확인해 볼게요. `node --expose-gc` 옵션을 주면 globalThis.gc 함수로 수집을 직접 부를 수 있어요. WeakRef의 대상은 같은 작업이 끝날 때까지는 살려 두니까, 수집 앞뒤로 setTimeout 한 번씩 기다려요.

```js
// node --expose-gc gc.mjs
const tick = () => new Promise((r) => setTimeout(r, 0));
const collect = async () => { await tick(); globalThis.gc(); await tick(); };

let a = { name: "A" }, b = { name: "B" };
a.friend = b; b.friend = a;                   // A ↔ B 서로 가리켜요
const refA = new WeakRef(a), refB = new WeakRef(b);
await collect();
console.log("1) 변수가 가리킬 때:", !!refA.deref(), !!refB.deref());
a = null; b = null;                           // 루트에서 끊어요
await collect();
console.log("2) 서로만 가리킬 때:", !!refA.deref(), !!refB.deref());

const cache = new Map();
let user = { id: 1 };
const refU = new WeakRef(user);
cache.set("u", user);
user = null;
await collect();
console.log("3) Map에 들어 있을 때:", !!refU.deref());
cache.clear();
await collect();
console.log("4) Map에서 지운 뒤:", !!refU.deref());
```

실행 결과 (3번 실행해 모두 같았어요)

```text
1) 변수가 가리킬 때: true true
2) 서로만 가리킬 때: false false
3) Map에 들어 있을 때: true
4) Map에서 지운 뒤: false
```

## 왜 이렇게 돼요?

1. **"닿을 수 있음"인 이유**: 프로그램이 객체를 쓰려면 어떤 변수에서 출발해 참조를 따라가야 해요. 그 길이 없으면 다시 쓸 방법이 없으니 치워도 안전해요. 반대로 길이 있으면 실제로 안 쓰더라도 남겨요. 누수는 대부분 이 "안 쓰지만 닿는" 객체예요.
2. **참조 세기가 아닌 이유**: 참조 세기는 대입할 때마다 수를 고쳐야 하고, D ↔ E 같은 순환은 영영 못 풀어요. 표시-쓸기는 순환을 따로 신경 쓰지 않아도 돼요.
3. **세대를 나누는 이유**: 새 객체 대부분이 금방 쓰레기가 되니, 새 구역만 자주 훑으면 적은 일로 많이 치워요. V8 블로그에 따르면 Scavenger는 살아남은 객체만 옮기니 비용이 살아남은 수에 비례해요.

## 이럴 땐 조심해요

- **흔한 누수**: 지우지 않은 이벤트 리스너와 타이머(콜백이 큰 객체를 붙잡아요), 계속 커지는 Map 캐시, 전역 변수, 화면에서 뺐지만 변수가 잡고 있는 DOM 노드예요. 위 3)처럼 Map은 키와 값을 붙잡아요. 객체에 덧붙일 정보는 WeakMap에 두면 객체와 함께 사라져요.
- **언제 치울지는 몰라요**: 명세는 수집 시점을 정하지 않아요. MDN도 WeakRef로 "언제 지워졌는지"에 기대는 로직을 짜지 말라고 해요. 위 예제는 `--expose-gc` 옵션으로 강제해서 결과가 일정했어요.
- **치운다 ≠ 운영체제에 돌려준다**: 치운 메모리는 보통 엔진의 힙 안에서 다시 써요. 프로세스 메모리가 바로 줄지 않는다고 누수라고 단정하면 안 돼요.

::: fold
**Python을 안다면**

CPython은 **참조 세기가 기본**이라, 참조가 0이 되는 그 줄에서 바로 풀어요. 순환만 gc 모듈의 순환 수집기가 따로 찾아요.

```python
import gc, weakref

class Node:
    def __init__(self, name):
        self.name = name

gc.disable()                      # 순환 수집기를 잠시 꺼요
a = Node("A")
weakref.finalize(a, print, "  A 풀림")
del a                             # 참조 0 → 이 줄에서 바로 풀려요
print("1) del a 다음 줄")

b, c = Node("B"), Node("C")
b.friend, c.friend = c, b         # B ↔ C 순환
weakref.finalize(b, print, "  B 풀림")
del b, c
print("2) 순환 del 다음 줄 (아직 안 풀림)")
gc.collect()
print("3) gc.collect() 뒤")
```

실행 결과

```text
  A 풀림
1) del a 다음 줄
2) 순환 del 다음 줄 (아직 안 풀림)
  B 풀림
3) gc.collect() 뒤
```

V8에는 이런 즉시 해제가 없어요. 그래서 JavaScript에서는 파일이나 연결 같은 자원 정리를 GC에 맡기지 말고 직접 닫아야 해요.
:::

## 스스로 확인해 봐요

::: check
D 객체와 E 객체는 서로를 가리켜 참조 수가 0이 아닌데도 치워져요. 표시 단계로 설명해 보세요.

표시는 루트에서 출발한 탐색으로 닿는 객체에만 붙어요. 루트에서 D 객체나 E 객체로 가는 길이 없으니 표시가 안 붙고, 쓸기 단계에서 치워져요.
:::

::: check
사용자 객체마다 계산 결과를 캐시할 때 Map 대신 WeakMap을 쓰면 무엇이 달라질까요?

Map은 키 객체를 꽉 붙잡아서, 사용자 객체를 다른 곳에서 버려도 살아남아요. WeakMap은 키를 붙잡지 않아서 사용자 객체에 닿을 길이 없어지면 캐시 항목도 함께 사라져요.
:::

::: check
안 보고 다시 그려 보기: 루트와 A~F, 화살표를 그리고 "볼 목록"과 표시를 한 칸씩 적어 보세요. 루트가 A 객체에 더해 C 객체도 직접 가리키면, 살아남는 객체가 달라질까요?

달라지지 않아요. C 객체가 처음부터 볼 목록에 들어갈 뿐, 표시되는 객체는 A, B, C 그대로이고 D, E, F 객체가 치워져요.
:::
