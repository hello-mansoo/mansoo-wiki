---
{
  "title": "트라이",
  "titleEn": "Trie (Prefix Tree)",
  "summary": "단어를 글자 하나씩 나무 길로 저장해, 접두사로 찾기를 단어 길이만큼의 시간에 해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["trie","string","tree"],
  "links": [
    {"to":"algorithms/tree-bst","kind":"builds_on","reason":"트라이는 뿌리·자식·잎 같은 트리 용어와 '뿌리부터 한 칸씩 내려가며 찾기'를 그대로 써요. 갈림 기준만 이진 탐색 트리의 대소 비교에서 글자로 바뀌어요."},
    {"to":"algorithms/hash-table","kind":"builds_on","reason":"트라이 노드마다 '글자 → 자식 노드'를 해시 테이블(dict)에 담아서, 다음 글자로 내려가는 한 걸음이 평균 O(1)이에요."},
    {"to":"algorithms/binary-search","kind":"contrasts","reason":"단어를 정렬해 두면 같은 접두사를 가진 단어들이 연속 구간이라, 이분 탐색(bisect) 두 번으로도 접두사 개수를 세요. 트라이는 단어가 계속 들어오는 상황에서 유리해요."},
    {"to":"data-db/index-btree","kind":"related","reason":"LIKE 'ab%' 같은 접두사 검색은 정렬 순서에서 연속 구간이에요. 그래서 B+트리 인덱스가 그 구간만 범위 스캔해 트라이 없이도 답해요."}
  ],
  "sources": [
    {"title":"Algorithms, 4th ed. (Sedgewick & Wayne), §5.2 Tries","url":"https://algs4.cs.princeton.edu/52trie/","publisher":"Addison-Wesley / Princeton University","kind":"book","accessed":"2026-12-21"},
    {"title":"Competitive Programmer's Handbook, §26.2 Trie structure","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

검색창에 "ca"까지 치면 "ca로 시작하는 단어"가 바로 떠요. 단어가 수십만 개인데 어떻게 그렇게 빠를까요?

단어 목록을 매번 처음부터 훑으면 단어 수 × 접두사 길이만큼 들어요. 집합(해시)은 "car가 있나?"에는 O(1)로 답하지만 "ca로 시작하는 것"은 몰라요. 해시 값이 글자 구조를 지워 버리거든요. 트라이는 **같은 접두사를 같은 길로 저장**해서, 접두사를 따라 내려간 자리에 답을 미리 적어 둬요.

## 이름부터 알고 가요

- **트라이(Trie, Prefix Tree)**: 뿌리에서 아래로 내려가는 간선마다 글자 하나가 붙은 트리. 뿌리에서 어떤 노드까지의 글자를 이으면, 그 노드가 나타내는 접두사가 돼요.
- **접두사(Prefix)**: 단어의 앞부분. car의 접두사는 c, ca, car예요.
- **끝 표시(End Marker)**: "여기서 끝나는 단어가 있다"는 표시. 없으면 car를 넣었을 때 ca도 단어로 착각해요.
- **통과 수(count)**: 그 노드를 지나간 단어 수. 이 접두사로 시작하는 단어 수와 같아요.

사전에서 단어를 찾을 때를 떠올려 보세요. 첫 글자로 범위를 좁히고, 그 안에서 둘째 글자로 또 좁히죠. 트라이는 그 좁혀 가는 길을 글자마다 한 갈래씩 미리 만들어 둔 나무예요.

## 한 칸씩 따라가 봐요

처음엔 빈 뿌리 하나뿐이에요. car, cat, cart, dog를 차례로 넣고, 마지막에 "ca"를 물어봐요. 노드는 dict이고, 글자 키는 자식, `"cnt"` 키는 통과 수, `"$"` 키는 끝 표시예요.

::: sketch
```json
{"caption": "트라이에 car, cat, cart, dog 넣고 \"ca\" 묻기", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "처음", "add": [{"id": "n_root", "type": "circle", "x": 330, "y": 52, "r": 26, "label": "뿌리", "size": 18}], "note": "빈 뿌리 하나뿐이에요. 뿌리는 아직 아무 글자도 안 고른 자리예요.", "guess": {"ask": "car를 넣으면 새 노드는 몇 개 생길까요?", "choices": ["1", "2", "3"], "answer": ["3"]}}, {"title": "car 넣기", "add": [{"id": "e_c", "type": "line", "x": 309.0, "y": 67.3, "x2": 241.0, "y2": 116.7}, {"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "e_ca", "type": "line", "x": 220.0, "y": 158.0, "x2": 220.0, "y2": 186.0}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "e_car", "type": "line", "x": 202.9, "y": 231.6, "x2": 167.1, "y2": 272.4}, {"id": "n_car", "type": "circle", "x": 150, "y": 292, "r": 26, "label": "r", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_car", "type": "text", "x": 184, "y": 292, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "d_car", "type": "text", "x": 102, "y": 292, "size": 22, "tone": "blue", "label": "$"}], "note": "car를 넣어요. 처음 보는 글자라 c, a, r 노드를 모두 새로 만들고, 각각 cnt 1이에요. 끝 글자에 `$` 표시를 달아요.", "guess": {"ask": "cat을 넣으면 새 노드는 몇 개 생길까요?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "cat 넣기", "add": [{"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 2"}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 2"}, {"id": "n_car", "type": "circle", "x": 150, "y": 292, "r": 26, "label": "r", "size": 22}, {"id": "c_car", "type": "text", "x": 184, "y": 292, "size": 18, "label": "cnt 1"}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 2", "tone": "red"}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 2", "tone": "red"}, {"id": "e_cat", "type": "line", "x": 238.4, "y": 230.4, "x2": 281.6, "y2": 273.6}, {"id": "n_cat", "type": "circle", "x": 300, "y": 292, "r": 26, "label": "t", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_cat", "type": "text", "x": 334, "y": 292, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "d_cat", "type": "text", "x": 252, "y": 292, "size": 22, "tone": "blue", "label": "$"}], "note": "cat을 넣어요. c, a 노드는 이미 있어서 같이 쓰고, t 노드만 새로 만들어요. 지나간 노드마다 cnt가 1씩 늘어요. 끝 글자에 `$` 표시를 달아요.", "guess": {"ask": "cart를 넣은 뒤 a 노드의 cnt는?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "cart 넣기", "add": [{"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 3"}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3"}, {"id": "n_cat", "type": "circle", "x": 300, "y": 292, "r": 26, "label": "t", "size": 22}, {"id": "c_cat", "type": "text", "x": 334, "y": 292, "size": 18, "label": "cnt 1"}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 3", "tone": "red"}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3", "tone": "red"}, {"id": "c_car", "type": "text", "x": 184, "y": 292, "size": 18, "label": "cnt 2", "tone": "red"}, {"id": "e_cart", "type": "line", "x": 150.0, "y": 318.0, "x2": 150.0, "y2": 346.0}, {"id": "n_cart", "type": "circle", "x": 150, "y": 372, "r": 26, "label": "t", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_cart", "type": "text", "x": 184, "y": 372, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "d_cart", "type": "text", "x": 102, "y": 372, "size": 22, "tone": "blue", "label": "$"}], "note": "cart를 넣어요. c, a, r 노드는 이미 있어서 같이 쓰고, t 노드만 새로 만들어요. 지나간 노드마다 cnt가 1씩 늘어요. 끝 글자에 `$` 표시를 달아요.", "guess": {"ask": "dog를 넣으면 새 노드는 몇 개 생길까요?", "choices": ["1", "2", "3"], "answer": ["3"]}}, {"title": "dog 넣기", "add": [{"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 3"}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3"}, {"id": "n_car", "type": "circle", "x": 150, "y": 292, "r": 26, "label": "r", "size": 22}, {"id": "c_car", "type": "text", "x": 184, "y": 292, "size": 18, "label": "cnt 2"}, {"id": "n_cart", "type": "circle", "x": 150, "y": 372, "r": 26, "label": "t", "size": 22}, {"id": "c_cart", "type": "text", "x": 184, "y": 372, "size": 18, "label": "cnt 1"}, {"id": "e_d", "type": "line", "x": 351.6, "y": 66.4, "x2": 428.4, "y2": 117.6}, {"id": "n_d", "type": "circle", "x": 450, "y": 132, "r": 26, "label": "d", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_d", "type": "text", "x": 484, "y": 132, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "e_do", "type": "line", "x": 450.0, "y": 158.0, "x2": 450.0, "y2": 186.0}, {"id": "n_do", "type": "circle", "x": 450, "y": 212, "r": 26, "label": "o", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_do", "type": "text", "x": 484, "y": 212, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "e_dog", "type": "line", "x": 450.0, "y": 238.0, "x2": 450.0, "y2": 266.0}, {"id": "n_dog", "type": "circle", "x": 450, "y": 292, "r": 26, "label": "g", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_dog", "type": "text", "x": 484, "y": 292, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "d_dog", "type": "text", "x": 402, "y": 292, "size": 22, "tone": "blue", "label": "$"}], "note": "dog를 넣어요. 처음 보는 글자라 d, o, g 노드를 모두 새로 만들고, 각각 cnt 1이에요. 끝 글자에 `$` 표시를 달아요.", "guess": {"ask": "\"ca\"로 시작하는 단어는 몇 개일까요?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "\"ca\"로 시작하는 단어 수", "add": [{"id": "n_d", "type": "circle", "x": 450, "y": 132, "r": 26, "label": "d", "size": 22}, {"id": "c_d", "type": "text", "x": 484, "y": 132, "size": 18, "label": "cnt 1"}, {"id": "n_do", "type": "circle", "x": 450, "y": 212, "r": 26, "label": "o", "size": 22}, {"id": "c_do", "type": "text", "x": 484, "y": 212, "size": 18, "label": "cnt 1"}, {"id": "n_dog", "type": "circle", "x": 450, "y": 292, "r": 26, "label": "g", "size": 22}, {"id": "c_dog", "type": "text", "x": 484, "y": 292, "size": 18, "label": "cnt 1"}, {"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22, "tone": "yellow", "fill": "hachure"}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22, "tone": "yellow", "fill": "hachure"}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3", "tone": "red"}], "note": "뿌리에서 c, a 두 칸만 내려가요. a 노드의 **cnt 3**이 답이에요. 단어가 몇 개 들어 있든 접두사 길이만큼만 걸어요.", "guess": {"ask": "\"ca\" 자체는 단어로 들어 있을까요?", "choices": ["예", "아니요"], "answer": ["아니요"]}}, {"title": "\"ca\"는 단어일까?", "add": [{"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3"}, {"id": "ans", "type": "text", "x": 24, "y": 212, "size": 20, "tone": "red", "label": "a에는 $ 없음 →"}], "note": "같은 길을 내려가 a 노드에서 `$` 표시를 찾아요. 없으니 \"ca\"는 단어가 **아니에요**(False). car, cat처럼 `$`가 달린 노드에서 끝나는 길만 단어예요."}]}
```
:::

빨간 동그라미는 새로 만든 노드, 빨간 숫자는 이번에 1 늘어난 통과 수예요. 파란 `$` 글자는 끝 표시, 노란 칠은 질문이 따라 내려간 길이에요.

같은 일을 코드로 해 봐요.

```python
END = "$"                                   # 단어가 여기서 끝난다는 표시

def insert(root, word):
    node = root
    created = 0
    for ch in word:
        if ch not in node:
            node[ch] = {"cnt": 0}           # 처음 보는 글자면 자식 노드를 만들어요
            created += 1
        node = node[ch]
        node["cnt"] += 1                    # 이 접두사로 시작하는 단어 수
    node[END] = True
    return created

def count_prefix(root, prefix):
    node = root
    for ch in prefix:
        if ch not in node:
            return 0
        node = node[ch]
    return node["cnt"]

def has_word(root, word):
    node = root
    for ch in word:
        if ch not in node:
            return False
        node = node[ch]
    return END in node

root = {}
for w in ["car", "cat", "cart", "dog"]:
    print(w, "→ 새 노드", insert(root, w))
print("ca로 시작:", count_prefix(root, "ca"), "| car로 시작:", count_prefix(root, "car"))
print("단어 car:", has_word(root, "car"), "| 단어 ca:", has_word(root, "ca"))
```

실행 결과

```text
car → 새 노드 3
cat → 새 노드 1
cart → 새 노드 1
dog → 새 노드 3
ca로 시작: 3 | car로 시작: 2
단어 car: True | 단어 ca: False
```

cat은 c와 a 노드를 car와 함께 쓰고 마지막 t만 새로 만들어요. 그래서 a 노드의 통과 수 3이 곧 "ca로 시작하는 단어 수"예요. a 노드에는 끝 표시가 없으니 ca는 단어가 아니에요.

## 왜 이렇게 돼요?

1. 같은 접두사를 가진 단어들은 같은 노드를 지나가요. 그래서 접두사 하나가 노드 하나에 대응해요.
2. 단어를 넣을 때 지나간 노드마다 통과 수를 1씩 올려 두면, 그 노드에 "이 접두사로 시작하는 단어 수"가 미리 계산돼 있어요.
3. 질문은 접두사 글자 수만큼 내려가는 것뿐이에요. 단어가 몇 개 들어 있든 O(접두사 길이)예요.

## 이럴 땐 조심해요

- **시간은 단어 길이 L에 비례해요.** 넣기와 찾기가 O(L)이고, 들어 있는 단어 수와는 상관없어요.
- **메모리가 커요.** 글자마다 노드(여기서는 dict 하나)를 만들어요. Python dict는 무거워서, 단어가 수십만 개이고 총 글자가 수백만이면 메모리 제한에 걸릴 수 있어요. 알파벳 26자로 정해져 있으면 `[0] * 26` 같은 배열 노드를 쓰거나, 아래의 정렬 + bisect 방식을 먼저 생각해요.
- **끝 표시를 빼먹지 마세요.** `has_word` 함수에서 끝 표시를 안 보면 "ca"도 있다고 답해요.
- **지우기**: 지나간 노드의 통과 수를 1씩 줄이고, 0이 된 노드는 떼어 내요. 끝 표시도 함께 지워요.
- **정렬 + bisect 대안**: 단어를 정렬하면 접두사 p로 시작하는 단어들이 붙어 있어요. `bisect_left(words, p)` 값과 `bisect_left(words, p + "￿")` 값의 차이가 개수예요. 문자열 `"￿"` 하나는 보통 글자보다 뒤에 정렬되는 문자예요. 단어가 고정이면 이쪽이 가벼워요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**해시 집합**

단어 전체를 숫자 하나로 바꿔요. "이 단어가 있나?"는 O(1)이지만 접두사 정보는 사라져요.
:::
::: col
**트라이**

단어를 글자 단위로 나눠 저장해요. 접두사 질문에 O(접두사 길이)로 답하지만 메모리를 더 써요.
:::
::::

::: fold
**JavaScript를 안다면**

노드를 `Map` 객체나 `{}` 객체로 만들어 같은 코드를 써요. Python의 `ch not in node` 검사는 Map이면 `!node.has(ch)`, 일반 객체면 `!(ch in node)` 검사에 해당해요.
:::

## 스스로 확인해 봐요

::: check
위 트라이에 "card"를 넣으면 새 노드가 몇 개 생기고, "car로 시작하는 단어 수"는 얼마가 될까요? 그림의 마지막 모양에서 따라가 보세요.

c, a, r 노드는 이미 있어서 d 하나만 새로 생겨요. r 노드의 통과 수가 3이 되어 "car로 시작"은 3(car, cart, card)이에요.
:::

::: check
트라이에 끝 표시가 왜 필요한지 예를 들어 설명해 보세요.

car만 넣어도 c → a → r 길이 생겨요. 끝 표시가 없으면 "ca"를 찾을 때도 길이 있으니 단어라고 착각해요. 끝 표시는 "이 길에서 끝나는 단어가 실제로 있다"를 구분해 줘요.
:::

::: check
안 보고 다시 그려 보기: 빈 트라이에 "to", "tea", "ten"을 넣어 보세요. 노드는 뿌리 말고 몇 개이고, t 노드의 통과 수는 얼마일까요?

t, o, e, a, n으로 5개예요(te는 tea와 ten이 함께 써요). t 노드는 세 단어가 다 지나가서 통과 수 3이에요.
:::
