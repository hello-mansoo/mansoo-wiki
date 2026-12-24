---
{
  "title": "배열 메서드",
  "titleEn": "Array Methods · map · filter · reduce",
  "summary": "콜백을 원소마다 불러 새 배열이나 값 하나를 만드는 메서드들, 원본을 바꾸는 것과 안 바꾸는 것",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["array","higher-order","reduce"],
  "links": [
    {"to":"javascript/closure","kind":"builds_on","reason":"map·filter에 넘기는 콜백은 바깥 변수를 기억한 채 원소마다 불려요. 콜백이 바깥 값을 읽을 수 있는 건 클로저 덕분이라, 클로저를 알면 배열 메서드 콜백이 훨씬 자연스러워요."},
    {"to":"python/comprehension","kind":"contrasts","reason":"Python은 같은 변환을 컴프리헨션 한 식으로 쓰고, map·filter는 게으른 이터레이터를 돌려줘요. JavaScript 배열 메서드는 단계마다 새 배열을 바로 만들어서, 둘을 견주면 메모리 쓰임새가 보여요."},
    {"to":"python/iterator-generator","kind":"related","reason":"JavaScript 이터레이터 헬퍼(values().map())는 Python 이터레이터처럼 값을 요청할 때만 하나씩 계산해요. 필요한 만큼만 당겨 쓰는 원리를 Python 쪽에서 더 자세히 볼 수 있어요."},
    {"to":"python/sorting-key","kind":"contrasts","reason":"Python sorted는 값끼리 그대로 비교하고 key 함수로 기준을 바꿔요. JavaScript sort는 비교 함수가 없으면 문자열로 바꿔 비교해서 [10, 9, 1] 배열이 [1, 10, 9] 순서가 되니, 정렬 기준을 어떻게 주는지 견줘 보세요."}
  ],
  "sources": [
    {"title":"Array.prototype.reduce()","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Array.prototype.sort()","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Iterator.prototype.map() (Baseline 2025)","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/map","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification (draft) — §23.1.3.24 Array.prototype.reduce, §23.1.3.30 Array.prototype.sort","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

점수 목록에서 "10배로 바꾸고, 15점 넘는 것만 골라, 다 더하기"를 하고 싶다고 해 봐요. for 문으로 쓰면 인덱스, 빈 배열, push 같은 "어떻게"가 줄줄이 붙어서 정작 "무엇을" 하는지가 묻혀요.

배열 메서드 map, filter, reduce는 반복을 대신 맡아 줘요. 우리는 원소 하나에 할 일만 함수로 넘기면 돼요. 다만 그 함수가 **어떤 인자를 받는지**, 메서드가 **원본을 바꾸는지**를 모르면 엉뚱한 값이 나와요.

## 이름부터 알고 가요

- **고차 함수(higher-order function)**: 함수를 인자로 받거나 돌려주는 함수예요. 배열 메서드가 그래요.
- **콜백(callback)**: 메서드가 원소마다 불러 주는 함수예요. (값, 인덱스, 배열) 세 인자를 받아요.
- **화살표 함수(arrow function)**: `(x) => x * 10` 모양처럼 함수를 짧게 쓰는 문법이에요. "x를 받아 x * 10을 돌려줘"라는 뜻이에요.
- **map / filter**: 콜백이 돌려준 값으로 새 배열을 만들어요 / 콜백이 참을 돌려준 원소만 모아 새 배열을 만들어요.
- **reduce**: 누적값(accumulator) 하나를 원소마다 갱신해서, 마지막에 값 하나를 돌려줘요.
- **변경 메서드(mutating method)**: 원본을 바꾸는 메서드예요. sort, reverse, splice, push가 그래요. 2023년 표준의 toSorted, toReversed, toSpliced는 원본은 두고 새 배열을 돌려줘요.

비유하면 **공장의 컨베이어 벨트**예요. map 공정은 물건마다 같은 가공을 하고, filter 공정은 불량을 골라내고, reduce 공정은 남은 물건을 상자 하나에 차곡차곡 담아요.

## 한 칸씩 따라가 봐요

메서드를 점(.)으로 이어 붙이면 앞 메서드가 돌려준 배열에 다음 메서드를 불러요.

```js
const result = [3, 1, 4]
  .map((x) => x * 10)
  .filter((x) => x > 15)
  .reduce((acc, x) => {
    console.log(`acc=${acc} x=${x} → ${acc + x}`);
    return acc + x;
  }, 0);
console.log("result:", result);
```

실행 결과

```text
acc=0 x=30 → 30
acc=30 x=40 → 70
result: 70
```

::: sketch
```json
{"caption":"[3, 1, 4]가 map, filter, reduce를 차례로 거치며 새 배열과 값 하나가 되는 모습","kind":"frames","width":760,"height":420,"frames":[{"title":"원본","add":[{"id":"hin","type":"text","x":24,"y":75,"size":20,"tone":"red","label":"원본 배열"},{"id":"in0","type":"box","x":300,"y":52,"w":84,"h":46,"size":22,"label":"3"},{"id":"in1","type":"box","x":410,"y":52,"w":84,"h":46,"size":22,"label":"1"},{"id":"in2","type":"box","x":520,"y":52,"w":84,"h":46,"size":22,"label":"4"}],"note":"원본 배열 [3, 1, 4]에서 시작해요. 메서드마다 콜백을 **원소마다 한 번씩** 부르고, 다음 메서드는 앞 메서드가 ==다 끝난 뒤==에 시작해요.","guess":{"ask":"map이 끝나면 새 배열은?","choices":["[3, 1, 4]","[30, 10, 40]","[30, 40]"],"answer":["[30, 10, 40]"]}},{"title":"map","add":[{"id":"hin","type":"text","x":24,"y":75,"size":20,"tone":"mute","label":"원본 배열"},{"id":"hmap","type":"text","x":24,"y":173,"size":20,"tone":"red","label":".map(x => x * 10)"},{"id":"map0","type":"box","x":300,"y":150,"w":84,"h":46,"size":22,"label":"30","tone":"red"},{"id":"map1","type":"box","x":410,"y":150,"w":84,"h":46,"size":22,"label":"10","tone":"red"},{"id":"map2","type":"box","x":520,"y":150,"w":84,"h":46,"size":22,"label":"40","tone":"red"},{"id":"am0","type":"arrow","x":342,"y":102,"x2":342,"y2":144,"tone":"red"},{"id":"am1","type":"arrow","x":452,"y":102,"x2":452,"y2":144,"tone":"red"},{"id":"am2","type":"arrow","x":562,"y":102,"x2":562,"y2":144,"tone":"red"}],"note":"map은 콜백을 세 번 불러 돌려받은 값으로 **새 배열** [30, 10, 40]을 만들어요. 원본 [3, 1, 4]는 그대로예요.","guess":{"ask":"filter(x > 15) 뒤에 남는 것은?","choices":["[30, 10, 40]","[30, 40]","[10]"],"answer":["[30, 40]"]}},{"title":"filter","add":[{"id":"hmap","type":"text","x":24,"y":173,"size":20,"tone":"mute","label":".map(x => x * 10)"},{"id":"map0","type":"box","x":300,"y":150,"w":84,"h":46,"size":22,"label":"30"},{"id":"map1","type":"box","x":410,"y":150,"w":84,"h":46,"size":22,"label":"10 ✕","tone":"gray"},{"id":"map2","type":"box","x":520,"y":150,"w":84,"h":46,"size":22,"label":"40"},{"id":"am0","type":"arrow","x":342,"y":102,"x2":342,"y2":144,"tone":"gray"},{"id":"am1","type":"arrow","x":452,"y":102,"x2":452,"y2":144,"tone":"gray"},{"id":"am2","type":"arrow","x":562,"y":102,"x2":562,"y2":144,"tone":"gray"},{"id":"hfilter","type":"text","x":24,"y":271,"size":20,"tone":"red","label":".filter(x => x > 15)"},{"id":"filter0","type":"box","x":300,"y":248,"w":84,"h":46,"size":22,"label":"30","tone":"red"},{"id":"filter1","type":"box","x":410,"y":248,"w":84,"h":46,"size":22,"label":"40","tone":"red"},{"id":"af0","type":"arrow","x":342,"y":200,"x2":342,"y2":242,"tone":"red"},{"id":"af2","type":"arrow","x":562,"y":200,"x2":452,"y2":242,"tone":"red"},{"id":"why","type":"text","x":24,"y":320,"size":18,"tone":"mute","label":"10 > 15는 false라 빠져요"}],"note":"filter는 콜백이 참을 돌려준 원소만 모아요. 10은 15보다 크지 않아서 빠지고 **[30, 40]**이 남아요."},{"title":"reduce 시작","remove":["why"],"add":[{"id":"hfilter","type":"text","x":24,"y":271,"size":20,"tone":"mute","label":".filter(x => x > 15)"},{"id":"filter0","type":"box","x":300,"y":248,"w":84,"h":46,"size":22,"label":"30","tone":"yellow","fill":"solid"},{"id":"filter1","type":"box","x":410,"y":248,"w":84,"h":46,"size":22,"label":"40"},{"id":"af0","type":"arrow","x":342,"y":200,"x2":342,"y2":242,"tone":"gray"},{"id":"af2","type":"arrow","x":562,"y":200,"x2":452,"y2":242,"tone":"gray"},{"id":"hreduce","type":"text","x":24,"y":369,"size":20,"tone":"red","label":".reduce(…, 0)"},{"id":"acc","type":"box","x":300,"y":346,"w":194,"h":46,"size":22,"tone":"blue","fill":"hachure","label":"acc = 0"}],"note":"reduce는 누적값 acc 하나를 들고 다녀요. 두 번째 인자 ==0==이 첫 acc예요. 노란 칸이 이번에 넣을 원소예요.","guess":{"ask":"30을 넣은 뒤 acc는?","choices":["0","30","70"],"answer":["30"]}},{"title":"reduce 1번째","add":[{"id":"filter0","type":"box","x":300,"y":248,"w":84,"h":46,"size":22,"label":"30","tone":"done"},{"id":"filter1","type":"box","x":410,"y":248,"w":84,"h":46,"size":22,"label":"40","tone":"yellow","fill":"solid"},{"id":"acc","type":"box","x":300,"y":346,"w":194,"h":46,"size":22,"tone":"blue","fill":"hachure","label":"acc = 30"},{"id":"step","type":"text","x":516,"y":369,"size":20,"tone":"red","label":"0 + 30 = 30"},{"id":"ar","type":"arrow","x":342,"y":298,"x2":397,"y2":340,"tone":"red"}],"note":"첫 원소 30을 넣어요. 콜백은 acc + x를 돌려주고, 그 값이 다음 acc가 돼요. **0 + 30 = 30**이에요.","guess":{"ask":"reduce가 돌려주는 값은?","choices":["40","70","[30, 40]"],"answer":["70"]}},{"title":"reduce 2번째","add":[{"id":"filter1","type":"box","x":410,"y":248,"w":84,"h":46,"size":22,"label":"40","tone":"done"},{"id":"acc","type":"box","x":300,"y":346,"w":194,"h":46,"size":22,"tone":"blue","fill":"hachure","label":"acc = 70"},{"id":"step","type":"text","x":516,"y":369,"size":20,"tone":"red","label":"30 + 40 = 70"},{"id":"ar","type":"arrow","x":452,"y":298,"x2":397,"y2":340,"tone":"red"}],"note":"다음 원소 40을 넣어요. **30 + 40 = 70**이고 원소가 끝났으니, reduce는 마지막 acc ==70== 하나를 돌려줘요."}]}
```
:::

줄마다 한 메서드가 끝난 뒤의 배열이에요. 빨간 칸은 이번에 새로 생긴 값, 회색 ✕는 filter에서 빠진 원소예요. reduce 단계의 노란 칸은 지금 넣을 원소, 파란 상자는 누적값이에요.

## 왜 이렇게 돼요?

1. **map과 filter가 새 배열을 만드는 이유**: 원본을 그대로 두면 같은 배열을 다른 곳에서 안심하고 쓸 수 있어요. 그래서 결과는 늘 새 배열이에요.
2. **reduce가 값 하나를 들고 다니는 이유**: 합계, 최댓값, 개수 세기는 모두 "지금까지의 결과 + 이번 원소 → 새 결과"를 반복하는 일이에요. 그 "지금까지의 결과"가 누적값이에요.
3. **reduce 초기값이 중요한 이유**: 초기값이 없으면 첫 원소를 누적값으로 쓰고 두 번째부터 돌아요. 빈 배열이면 쓸 첫 원소가 없어서 TypeError가 나요. 그래서 초기값은 늘 주는 편이 안전해요.

## 이럴 땐 조심해요

```js
console.log(["1", "2", "3"].map(parseInt), ["1", "2", "3"].map(Number));
console.log([10, 9, 1].sort(), [10, 9, 1].sort((a, b) => a - b));
const arr = [3, 1, 2];
console.log(arr.toSorted((a, b) => a - b), arr);
try { [].reduce((a, b) => a + b); } catch (e) { console.log(e.constructor.name + ":", e.message); }
const lazy = [1, 2, 3, 4].values()
  .map((x) => { console.log("  map", x); return x * 10; })
  .filter((x) => x > 15).take(1);
console.log("toArray:", lazy.toArray());
```

실행 결과

```text
[ 1, NaN, NaN ] [ 1, 2, 3 ]
[ 1, 10, 9 ] [ 1, 9, 10 ]
[ 1, 2, 3 ] [ 3, 1, 2 ]
TypeError: Reduce of empty array with no initial value
  map 1
  map 2
toArray: [ 20 ]
```

- **parseInt 함정**: map은 콜백에 (값, 인덱스, 배열)을 모두 넘겨요. parseInt 함수의 두 번째 인자는 진법(radix)이라서, `parseInt("2", 1)` 호출과 `parseInt("3", 2)` 호출이 불려 NaN이 나와요. 인자를 하나만 쓰는 Number 함수는 괜찮아요.
- **sort의 기본 순서**: 배열에는 숫자, 문자열, 객체가 섞일 수 있어요. 모두에 통하는 순서가 필요해서, 비교 함수가 없으면 명세는 **문자열로 바꿔** 비교해요. 문자열로는 "10"이 "9"보다 앞이라 결과가 [1, 10, 9] 순서예요. 그리고 sort는 원본을 바꿔요. 원본을 두려면 toSorted를 써요.
- **단계마다 새 배열**: map 다음 filter는 중간 배열을 하나 더 만들어요. 원소가 수백만 개면 메모리를 그만큼 더 써요. 이터레이터 헬퍼(values().map().filter().take())는 값을 요청받을 때 하나씩 계산해서, 위처럼 원소 두 개만 보고 멈췄어요. MDN 기준 2025년부터 주요 브라우저가 지원해요.
- **구멍(hole)**: [1, , 3]처럼 비어 있는 칸은 map과 forEach가 건너뛰어요. undefined가 든 칸과는 달라요.
- **중간에 멈추기**: forEach는 break로 멈출 수 없어요. 멈춰야 하면 for…of 반복문, some, find를 써요.

::: fold
**Python을 안다면**

```python
from functools import reduce
m = map(lambda x: x * 10, [3, 1, 4])
print(type(m).__name__, list(m), list(m))
print(reduce(lambda acc, x: acc + x, [x * 10 for x in [3, 1, 4] if x * 10 > 15], 0))
print(sorted([10, 9, 1]))
```

실행 결과

```text
map [30, 10, 40] []
70
[1, 9, 10]
```

- Python의 map은 리스트가 아니라 **게으른 이터레이터**를 돌려줘요. 한 번 다 꺼내면 비어서 두 번째 list(m)은 빈 리스트예요. JavaScript의 배열 map은 바로 배열을 만들어서 몇 번이든 읽을 수 있어요.
- Python은 reduce를 functools 모듈로 옮겨 두었고, 바꾸기·고르기는 컴프리헨션을 권해요.
- Python sorted는 숫자를 숫자로 비교해서 결과가 [1, 9, 10] 순서예요. 타입이 섞이면 문자열로 바꾸지 않고 TypeError를 내요.
:::

## 스스로 확인해 봐요

::: check
`["1", "2", "3"].map(parseInt)` 결과가 [1, NaN, NaN]인 이유를 실제로 불리는 호출 세 개를 적어서 설명해 보세요.

parseInt("1", 0)은 진법을 자동으로 정해 1이에요. parseInt("2", 1)은 1진법이 없어서 NaN, parseInt("3", 2)는 2진법에 3이 없어서 NaN이에요.
:::

::: check
안 보고 다시 만들어 보기: reduce로 배열 ["a", "b", "a"] 안의 글자 개수를 세는 객체를 만들어 보세요. 초기값을 빼면 무엇이 잘못될까요?

`arr.reduce((acc, w) => { acc[w] = (acc[w] ?? 0) + 1; return acc; }, {})` 식이고 결과는 { a: 2, b: 1 }이에요. 초기값이 없으면 첫 원소인 문자열 "a"가 누적값이 돼서 문자열에 속성을 쓰려고 해요. 엄격 모드면 TypeError가 나고, 아니면 조용히 무시돼 결과가 그냥 "a"예요.
:::

::: check
React 상태(state) 배열을 정렬해 보여 줄 때 sort 대신 toSorted를 써야 하는 이유는 뭘까요?

sort는 원본, 곧 지금 상태를 직접 바꿔요. 같은 배열 참조가 바뀌니 React가 변화를 놓치거나 이전 화면의 값이 바뀌어요. toSorted는 새 배열을 돌려줘요.
:::
