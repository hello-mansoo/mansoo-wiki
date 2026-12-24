---
{
  "title": "비교 정렬은 왜 N log N보다 빨라질 수 없나",
  "titleEn": "Comparison Sort Lower Bound (Ω(N log N))",
  "summary": "예·아니오 비교 한 번은 후보 순서를 많아야 절반으로 줄여서, 약 N log N번이 꼭 필요해요",
  "kind": "note",
  "difficulty": 2,
  "tags": ["sorting","lower-bound","decision-tree"],
  "links": [
    {"to":"algorithms/sorting-compare","kind":"builds_on","reason":"삽입·병합·퀵 정렬은 모두 두 원소를 비교해서만 순서를 정해요. 이 공통점이 비교 정렬 하한의 전제라서, 정렬들을 먼저 보면 하한이 왜 모두에게 걸리는지 보여요."},
    {"to":"algorithms/counting-sort","kind":"contrasts","reason":"계수 정렬은 값을 칸 번호로 바로 써서 예·아니오 비교를 하지 않아요. 그래서 비교 정렬의 N log N 하한에 묶이지 않고 O(N + K)가 돼요."},
    {"to":"algorithms/binary-search","kind":"related","reason":"이분 탐색과 비교 정렬 하한은 '한 번 물을 때마다 후보가 많아야 절반으로 준다'는 같은 계산이에요. 후보가 N개면 log N번, 순서 N!가지면 log(N!)번이에요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §8.1 Lower bounds for sorting","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

병합 정렬은 O(N log N)이에요. 그럼 더 똑똑한 비교 정렬로 O(N)을 만들 수는 없을까요? 답은 "비교만 쓰는 한 불가능"이에요. 이걸 알면 정렬을 더 빠르게 짜려고 애쓰는 대신, 정렬 자체를 피하거나(해시) 비교를 버리는(계수 정렬) 쪽으로 생각이 가요.

## 이름부터 알고 가요

- **비교 정렬(Comparison Sort)**: "a ≤ b인가?" 같은 예·아니오 비교로만 순서 정보를 얻는 정렬이에요.
- **결정 트리(Decision Tree)**: 비교 하나를 상자로, 예·아니오를 두 갈래로 그린 나무예요. 맨 아래 잎(leaf) 하나가 최종 순서 하나예요.
- **N!(N 팩토리얼)**: 1부터 N까지의 곱이에요. 서로 다른 원소 N개를 늘어놓는 순서의 수예요.
- **하한(Lower Bound)**: 어떤 방법을 써도 최악에 이보다 적게는 못 한다는 한계예요. Ω(N log N)처럼 써요(Ω는 "적어도 이만큼"을 뜻하는 기호, 오메가예요).

스무고개와 같아요. 답이 될 수 있는 게 6개면 예·아니오 질문 2번(4가지 구분)으로는 부족하고 3번이 필요해요.

## 한 칸씩 따라가 봐요

원소 3개 a, b, c를 정렬해요. 처음엔 가능한 순서가 3! = 6가지 모두 후보예요. 삽입 정렬이 실제로 묻는 질문을 따라가며 후보가 어떻게 갈라지는지 봐요.

::: sketch
```json
{"caption": "원소 3개를 정렬하는 삽입 정렬의 결정 트리: 질문마다 후보가 갈라져요", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "처음: 순서 6가지", "add": [{"id": "lg", "type": "text", "x": 24, "y": 30, "size": 18, "tone": "mute", "label": "왼쪽 = 예, 오른쪽 = 아니오"}, {"id": "nR", "type": "box", "x": 278, "y": 40, "w": 84, "h": 40, "label": "a ≤ b ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kR", "type": "text", "x": 368, "y": 60, "size": 18, "tone": "mute", "label": "6가지"}], "note": "세 원소 a, b, c를 늘어놓는 순서는 3! = 6가지예요. 정렬은 이 중 진짜 순서 하나를 알아내는 일이에요. 비교 정렬이 할 수 있는 건 '예/아니오' 질문뿐이에요. 삽입 정렬은 먼저 a ≤ b인지 물어요.", "guess": {"ask": "질문 하나에 답하면 '예' 쪽에 남는 순서는 몇 가지일까요?", "choices": ["2", "3", "6"], "answer": ["3"]}}, {"title": "첫 번째 질문", "remove": ["kR"], "add": [{"id": "eY", "type": "line", "x": 320, "y": 80, "x2": 160, "y2": 125}, {"id": "nY", "type": "box", "x": 118, "y": 125, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kY", "type": "text", "x": 208, "y": 145, "size": 18, "tone": "mute", "label": "3가지"}, {"id": "eN", "type": "line", "x": 320, "y": 80, "x2": 470, "y2": 125}, {"id": "nN", "type": "box", "x": 428, "y": 125, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kN", "type": "text", "x": 518, "y": 145, "size": 18, "tone": "mute", "label": "3가지"}, {"id": "nR", "type": "box", "x": 278, "y": 40, "w": 84, "h": 40, "label": "a ≤ b ?", "size": 20}], "note": "a ≤ b라면(예) 남는 순서는 a가 b보다 앞인 3가지, 아니라면 나머지 3가지예요. 질문 하나는 후보를 많아야 절반으로 줄여요. 노란 상자는 아직 후보가 둘 이상이라 더 물어야 하는 곳이에요.", "guess": {"ask": "두 번째 질문 뒤 바로 끝나는(후보 1가지) 곳은 몇 군데일까요?", "choices": ["0", "1", "2", "4"], "answer": ["2"]}}, {"title": "두 번째 질문", "remove": ["kY", "kN"], "add": [{"id": "eYY", "type": "line", "x": 160, "y": 165, "x2": 60, "y2": 210}, {"id": "nYY", "type": "box", "x": 18, "y": 210, "w": 84, "h": 40, "label": "a b c", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eYN", "type": "line", "x": 160, "y": 165, "x2": 220, "y2": 210}, {"id": "nYN", "type": "box", "x": 178, "y": 210, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kYN", "type": "text", "x": 268, "y": 230, "size": 18, "tone": "mute", "label": "2가지"}, {"id": "eNY", "type": "line", "x": 470, "y": 165, "x2": 390, "y2": 210}, {"id": "nNY", "type": "box", "x": 348, "y": 210, "w": 84, "h": 40, "label": "b a c", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eNN", "type": "line", "x": 470, "y": 165, "x2": 530, "y2": 210}, {"id": "nNN", "type": "box", "x": 488, "y": 210, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kNN", "type": "text", "x": 578, "y": 230, "size": 18, "tone": "mute", "label": "2가지"}, {"id": "nY", "type": "box", "x": 118, "y": 125, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20}, {"id": "nN", "type": "box", "x": 428, "y": 125, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20}], "note": "두 번째 질문으로 운 좋은 두 갈래는 바로 끝나요(a b c, b a c, 파란 상자). 잎의 'a b c'는 작은 것부터 a, b, c 순서라는 뜻이에요. 나머지 두 갈래에는 아직 2가지씩 남아서 세 번째 질문이 필요해요.", "guess": {"ask": "가장 운이 나쁜 입력은 질문을 몇 번 받을까요?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "세 번째 질문", "remove": ["kYN", "kNN"], "add": [{"id": "eYNY", "type": "line", "x": 220, "y": 250, "x2": 160, "y2": 300}, {"id": "nYNY", "type": "box", "x": 118, "y": 300, "w": 84, "h": 40, "label": "a c b", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eYNN", "type": "line", "x": 220, "y": 250, "x2": 280, "y2": 300}, {"id": "nYNN", "type": "box", "x": 238, "y": 300, "w": 84, "h": 40, "label": "c a b", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eNNY", "type": "line", "x": 530, "y": 250, "x2": 470, "y2": 300}, {"id": "nNNY", "type": "box", "x": 428, "y": 300, "w": 84, "h": 40, "label": "b c a", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eNNN", "type": "line", "x": 530, "y": 250, "x2": 580, "y2": 300}, {"id": "nNNN", "type": "box", "x": 538, "y": 300, "w": 84, "h": 40, "label": "c b a", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nYN", "type": "box", "x": 178, "y": 210, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20}, {"id": "nNN", "type": "box", "x": 488, "y": 210, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20}], "note": "세 번째 질문으로 남은 2가지가 하나씩 갈려요. 이제 잎(파란 상자)이 6개, 가능한 순서 하나에 잎 하나씩이에요.", "guess": {"ask": "질문 2번만으로 구분할 수 있는 순서는 많아야 몇 가지일까요?", "choices": ["2", "4", "6"], "answer": ["4"]}}, {"title": "최악의 길: 질문 3번", "add": [{"id": "nYY", "type": "box", "x": 18, "y": 210, "w": 84, "h": 40, "label": "a b c", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nYNY", "type": "box", "x": 118, "y": 300, "w": 84, "h": 40, "label": "a c b", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nNY", "type": "box", "x": 348, "y": 210, "w": 84, "h": 40, "label": "b a c", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nYNN", "type": "box", "x": 238, "y": 300, "w": 84, "h": 40, "label": "c a b", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nNNY", "type": "box", "x": 428, "y": 300, "w": 84, "h": 40, "label": "b c a", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nNNN", "type": "box", "x": 538, "y": 300, "w": 84, "h": 40, "label": "c b a", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eY", "type": "line", "x": 320, "y": 80, "x2": 160, "y2": 125, "tone": "red"}, {"id": "eYN", "type": "line", "x": 160, "y": 165, "x2": 220, "y2": 210, "tone": "red"}, {"id": "eYNY", "type": "line", "x": 220, "y": 250, "x2": 160, "y2": 300, "tone": "red"}, {"id": "nR", "type": "box", "x": 278, "y": 40, "w": 84, "h": 40, "label": "a ≤ b ?", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "nY", "type": "box", "x": 118, "y": 125, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "nYN", "type": "box", "x": 178, "y": 210, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "sum", "type": "text", "x": 24, "y": 376, "size": 20, "tone": "red", "label": "질문 2번 → 잎 최대 4개 < 6,  질문 3번 → 최대 8개 ≥ 6"}], "note": "빨간 길이 가장 긴 길이에요. 질문 k번으로 갈라지는 잎은 많아야 2를 k번 곱한 수(2^k)라서, 잎 6개를 담으려면 2^k ≥ 6, 곧 k ≥ 3이어야 해요. 원소가 N개면 같은 계산으로 k ≥ log₂(N!)이에요."}]}
```
:::

노란 상자는 아직 후보가 둘 이상 남은 질문, 파란 상자는 순서가 하나로 정해진 잎이에요.

질문 k번으로 구분할 수 있는 경우는 많아야 2^k가지예요. 그래서 질문 수는 2^k ≥ N!을 만족해야 하고, 곧 k ≥ log₂(N!)이에요. N마다 계산해 볼게요.

```python
import math

for n in [3, 4, 10, 500, 100_000]:
    orders = math.factorial(n)                  # 가능한 순서의 수 N!
    need = (orders - 1).bit_length()            # 2^k >= N!인 가장 작은 k
    print(f"N = {n:>7,}: 질문 최소 {need:>9,}번 | N·log2(N) ≈ {n * math.log2(n):>9,.0f}")
```

실행 결과

```text
N =       3: 질문 최소         3번 | N·log2(N) ≈         5
N =       4: 질문 최소         5번 | N·log2(N) ≈         8
N =      10: 질문 최소        22번 | N·log2(N) ≈        33
N =     500: 질문 최소     3,768번 | N·log2(N) ≈     4,483
N = 100,000: 질문 최소 1,516,705번 | N·log2(N) ≈ 1,660,964
```

## 왜 이렇게 돼요?

1. 잎이 N!개 미만이면 서로 다른 두 입력이 같은 잎에 닿아, 둘 중 하나는 틀리게 정렬돼요.
2. 깊이 k인 이진 트리의 잎은 많아야 2^k개라서, 최악의 비교 수는 log₂(N!) 이상이에요.
3. N!의 큰 쪽 절반만 봐도 N/2 이상인 수가 N/2개라, N! ≥ (N/2)^(N/2)예요. 양쪽에 로그를 씌우면 log₂(N!) 값은 N·log₂N 값과 같은 모양으로 자라요.
4. 그래서 하한은 Ω(N log N)이고, 병합 정렬은 이 하한과 같은 모양이라 더 줄일 여지가 없어요.

## 이럴 땐 조심해요

- **최악의 이야기예요.** 이미 정렬된 입력처럼 어떤 입력은 더 빨리 끝나요. 삽입 정렬은 정렬된 500개를 499번 비교로 끝내요. 하한은 "가장 나쁜 입력에서" 피할 수 없다는 뜻이에요.
- **비교를 안 쓰면 예외예요.** 계수 정렬, 기수 정렬은 값을 칸 번호나 자릿수로 직접 써서 시간이 O(N + K)예요(K 자리는 값의 범위). 값의 범위라는 추가 정보를 쓰기 때문이에요.

## 스스로 확인해 봐요

::: check
원소 4개를 정렬하는 비교 정렬이 최악에도 4번 비교로 끝날 수 없는 이유를 설명해 보세요.

4! = 24가지 순서를 구분해야 하는데, 예·아니오 질문 4번으로 구분되는 경우는 2⁴ = 16가지뿐이에요. 최소 5번(2⁵ = 32 ≥ 24)이 필요해요.
:::

::: check
이분 탐색이 log₂N번인 것과 정렬이 log₂(N!)번인 것을 한 문장으로 설명해 보세요.

둘 다 "예·아니오 질문 한 번은 후보를 많아야 절반으로 줄인다"에서 나와요. 후보가 N개면 log₂N번, 가능한 순서 N!가지면 log₂(N!)번이 필요해요.
:::

::: check
안 보고 다시 만들어 보기: 원소 3개의 결정 트리를 종이에 그려 보세요. 잎은 몇 개이고, 가장 깊은 잎은 몇 번째 질문 아래에 있나요?

잎은 6개이고, 가장 깊은 잎은 세 번째 질문 아래에 있어요. 두 잎(a b c, b a c)은 두 번째 질문에서 끝나요.
:::
