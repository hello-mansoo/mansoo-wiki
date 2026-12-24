---
{
  "title": "벨만-포드",
  "titleEn": "Bellman-Ford Algorithm",
  "summary": "모든 간선을 V−1번 되풀이해 완화해서, 음수 간선이 있어도 최단 거리를 구하고 음수 사이클을 찾아요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["graph","shortest-path","negative-cycle"],
  "links": [
    {"to":"algorithms/graph-representation","kind":"builds_on","reason":"벨만-포드는 칸별 이웃 목록이 아니라 (출발, 도착, 비용) 간선 목록 하나를 통째로 반복해서 훑어요. 그래프를 간선 목록으로 담는 법이 먼저 필요해요."},
    {"to":"algorithms/dynamic-programming","kind":"then","reason":"벨만-포드에서 k회차가 끝난 거리 표는 '간선을 k개 이하로 쓰는 최단 거리'예요. 회차가 동적 계획법의 단계이고 완화가 점화식이에요."},
    {"to":"algorithms/floyd-warshall","kind":"then","reason":"벨만-포드와 같은 완화 규칙을 '경유 칸을 하나씩 허용하는' 순서로 돌리면, 모든 쌍의 최단 거리를 구하는 플로이드-워셜이 돼요."},
    {"to":"fx/fx-rates-spread","kind":"related","reason":"환율에 -log 함수를 씌워 간선 비용으로 두면 한 바퀴 환전해 돈이 불어나는 고리가 음수 사이클이 되고, 벨만-포드로 찾을 수 있어요. 실제로는 사고팔 때의 스프레드가 그런 고리를 대부분 지워요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §22.1 The Bellman-Ford algorithm","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"R. Bellman, On a routing problem, Quarterly of Applied Mathematics 16(1), 1958","publisher":"Brown University","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

길을 지나면 오히려 보상을 받는 그래프, 즉 간선 비용이 음수일 수 있는 그래프가 있어요. 이럴 때도 최단 거리를 구할 수 있을까요? 다익스트라는 "한 번 꺼낸 칸은 거리가 확정"이라는 가정 위에 서 있는데, 음수 간선이 있으면 그 가정이 깨져서 틀린 답을 낼 수 있어요. 벨만-포드는 확정을 하지 않고 **모든 간선을 여러 번 다시 완화**해요. 느리지만 음수 간선을 다루고, 돌수록 비용이 줄어드는 고리가 있는지도 알려 줘요.

## 이름부터 알고 가요

- **벨만-포드(Bellman-Ford Algorithm)**: 간선 목록 전체를 정해진 횟수만큼 되풀이해 완화해서, 한 출발점에서 모든 칸까지의 최단 거리를 구하는 방법이에요. 칸이 V개, 간선이 E개면 시간은 O(V·E)예요.
- **완화(Relaxation)**: 간선 u→v(비용 w)에서 "u의 거리 + w"가 v의 거리보다 작으면 v의 거리를 고치는 일이에요.
- **회차(Round)**: 간선 목록 전체를 한 번 훑는 것이에요.
- **음수 사이클(Negative Cycle)**: 비용 합이 음수인 고리예요. 계속 돌면 거리가 끝없이 줄어서 최단 거리가 정해지지 않아요.

비유하면 소문이 퍼지는 것과 같아요. 한 회차마다 모든 사람이 "내가 아는 가장 짧은 길"을 이웃에게 한 번씩 말해 줘요. 회차가 거듭될수록 먼 곳까지 좋은 소식이 닿아요.

## 한 칸씩 따라가 봐요

칸 4개, 간선 4개예요. 간선을 일부러 "늦게 알게 되는" 순서로 적었어요: ① 2→4(2), ② 3→2(−3), ③ 1→2(4), ④ 1→3(5). 처음엔 출발점 1만 거리 0이고 나머지는 ∞(아직 모름)예요. 규칙은 이래요. **간선 ①~④를 순서대로 완화하는 회차를 V − 1 = 3번 해요. 한 번 더 했을 때도 줄어드는 칸이 있으면 음수 사이클이에요.**

::: sketch
```json
{"caption": "1에서 출발하는 벨만-포드: 간선 목록을 회차마다 다시 완화하기", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0}, {"id": "e1", "type": "arrow", "x": 250.0, "y": 244.0, "x2": 250.0, "y2": 99.0}, {"id": "e2", "type": "arrow", "x": 102.4, "y": 156.8, "x2": 225.0, "y2": 84.7}, {"id": "e3", "type": "arrow", "x": 102.4, "y": 183.2, "x2": 225.0, "y2": 255.3}, {"id": "n1", "type": "circle", "x": 80, "y": 170, "r": 26, "label": "1"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "mute", "label": "① 2"}, {"id": "c1", "type": "text", "x": 262, "y": 170, "size": 19, "tone": "mute", "label": "② −3"}, {"id": "c2", "type": "text", "x": 124, "y": 100, "size": 19, "tone": "mute", "label": "③ 4"}, {"id": "c3", "type": "text", "x": 124, "y": 238, "size": 19, "tone": "mute", "label": "④ 5"}, {"id": "d1", "type": "text", "x": 34, "y": 222, "size": 19, "tone": "blue", "label": "거리 0"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "blue", "label": "거리 ∞"}, {"id": "d3", "type": "text", "x": 222, "y": 316, "size": 19, "tone": "blue", "label": "거리 ∞"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "blue", "label": "거리 ∞"}, {"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2"}, {"id": "l1", "type": "text", "x": 486, "y": 176, "size": 19, "label": "② 3→2  −3"}, {"id": "l2", "type": "text", "x": 486, "y": 212, "size": 19, "label": "③ 1→2  4"}, {"id": "l3", "type": "text", "x": 486, "y": 248, "size": 19, "label": "④ 1→3  5"}, {"id": "lh", "type": "text", "x": 486, "y": 100, "size": 19, "tone": "mute", "label": "간선 순서"}, {"id": "n1", "type": "circle", "x": 80, "y": 170, "r": 26, "label": "1", "tone": "blue"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "출발 1: 거리 0, 나머지는 아직 모름(∞)"}], "note": "출발점 1만 거리 0이고 나머지는 ∞(아직 모름)예요. 한 회차마다 오른쪽 간선 목록을 ①부터 ④까지 차례로 보며 완화해요. 칸이 4개라 3회차면 충분하고, 4회차는 검사용이에요.", "guess": {"ask": "1회차에 ① 간선(2→4)을 보면 어떻게 될까요?", "choices": ["4의 거리 = 2", "건너뛰어요(2가 ∞)"], "answer": ["건너뛰어요(2가 ∞)"]}}, {"title": "1회차", "add": [{"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "l2", "type": "text", "x": 486, "y": 212, "size": 19, "label": "③ 1→2  4", "tone": "red"}, {"id": "e2", "type": "arrow", "x": 102.4, "y": 156.8, "x2": 225.0, "y2": 84.7, "tone": "red"}, {"id": "c2", "type": "text", "x": 124, "y": 100, "size": 19, "tone": "red", "label": "③ 4"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "red", "label": "거리 4"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2", "tone": "red"}, {"id": "l3", "type": "text", "x": 486, "y": 248, "size": 19, "label": "④ 1→3  5", "tone": "red"}, {"id": "e3", "type": "arrow", "x": 102.4, "y": 183.2, "x2": 225.0, "y2": 255.3, "tone": "red"}, {"id": "c3", "type": "text", "x": 124, "y": 238, "size": 19, "tone": "red", "label": "④ 5"}, {"id": "d3", "type": "text", "x": 222, "y": 316, "size": 19, "tone": "red", "label": "거리 5"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3", "tone": "red"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "1→2: 0 + 4 = 4 / 1→3: 0 + 5 = 5", "tone": "red"}], "note": "1회차. ①, ②는 출발 칸이 아직 ∞라 건너뛰어요. ③ 1→2: 0 + 4 = 4 < ∞라 2의 거리를 **4**로 고쳐요 / ④ 1→3: 0 + 5 = 5 < ∞라 3의 거리를 **5**로 고쳐요.", "guess": {"ask": "2회차에 거리가 바뀌는 칸은?", "choices": ["2", "3", "4", "없어요"], "answer": ["4"]}}, {"title": "2회차 ①", "add": [{"id": "l2", "type": "text", "x": 486, "y": 212, "size": 19, "label": "③ 1→2  4"}, {"id": "l3", "type": "text", "x": 486, "y": 248, "size": 19, "label": "④ 1→3  5"}, {"id": "e2", "type": "arrow", "x": 102.4, "y": 156.8, "x2": 225.0, "y2": 84.7}, {"id": "e3", "type": "arrow", "x": 102.4, "y": 183.2, "x2": 225.0, "y2": 255.3}, {"id": "c2", "type": "text", "x": 124, "y": 100, "size": 19, "tone": "mute", "label": "③ 4"}, {"id": "c3", "type": "text", "x": 124, "y": 238, "size": 19, "tone": "mute", "label": "④ 5"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "blue", "label": "거리 4"}, {"id": "d3", "type": "text", "x": 222, "y": 316, "size": 19, "tone": "blue", "label": "거리 5"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2", "tone": "red"}, {"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0, "tone": "red"}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "red", "label": "① 2"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "red", "label": "거리 6"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4", "tone": "red"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "2→4: 4 + 2 = 6", "tone": "red"}], "note": "2회차. ① 2→4: 4 + 2 = 6 < ∞라 4의 거리를 **6**으로 고쳐요.", "guess": {"ask": "이어서 ② 간선(3→2, −3)을 보면 2의 거리는?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "2회차 ②", "add": [{"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2"}, {"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "mute", "label": "① 2"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "blue", "label": "거리 6"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "l1", "type": "text", "x": 486, "y": 176, "size": 19, "label": "② 3→2  −3", "tone": "red"}, {"id": "e1", "type": "arrow", "x": 250.0, "y": 244.0, "x2": 250.0, "y2": 99.0, "tone": "red"}, {"id": "c1", "type": "text", "x": 262, "y": 170, "size": 19, "tone": "red", "label": "② −3"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "red", "label": "거리 2"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2", "tone": "red"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "3→2: 5 − 3 = 2", "tone": "red"}], "note": "2회차. ② 3→2: 5 + (−3) = 2 < 4라 2의 거리를 **2**로 고쳐요.", "guess": {"ask": "3회차에 거리가 바뀌는 칸은?", "choices": ["2", "3", "4", "없어요"], "answer": ["4"]}}, {"title": "3회차 ①", "add": [{"id": "l1", "type": "text", "x": 486, "y": 176, "size": 19, "label": "② 3→2  −3"}, {"id": "e1", "type": "arrow", "x": 250.0, "y": 244.0, "x2": 250.0, "y2": 99.0}, {"id": "c1", "type": "text", "x": 262, "y": 170, "size": 19, "tone": "mute", "label": "② −3"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "blue", "label": "거리 2"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2", "tone": "red"}, {"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0, "tone": "red"}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "red", "label": "① 2"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "red", "label": "거리 4"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4", "tone": "red"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "2→4: 2 + 2 = 4", "tone": "red"}], "note": "3회차. ① 2→4: 2 + 2 = 4 < 6이라 4의 거리를 **4**로 고쳐요. 1 → 3 → 2 → 4는 간선 3개짜리 길이라, 이 간선 순서에서는 3회차에야 맞는 값이 나와요.", "guess": {"ask": "4회차(검사)에도 줄어드는 칸이 있을까요?", "choices": ["있어요", "없어요"], "answer": ["없어요"]}}, {"title": "4회차: 검사", "add": [{"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2"}, {"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "mute", "label": "① 2"}, {"id": "n1", "type": "circle", "x": 80, "y": 170, "r": 26, "label": "1", "tone": "blue"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3", "tone": "blue"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4", "tone": "blue"}, {"id": "d1", "type": "text", "x": 34, "y": 222, "size": 19, "tone": "blue", "label": "거리 0"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "blue", "label": "거리 2"}, {"id": "d3", "type": "text", "x": 222, "y": 316, "size": 19, "tone": "blue", "label": "거리 5"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "blue", "label": "거리 4"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "최단 거리  1: 0   2: 2   3: 5   4: 4", "tone": "blue"}], "note": "4회차에는 ①~④ 어느 간선도 거리를 줄이지 못해요. 그래서 음수 사이클이 없고, 지금 거리(0, 2, 5, 4)가 최단 거리예요. 한 회차에 바뀐 게 없으면 거기서 바로 멈춰도 돼요."}]}
```
:::

빨간 간선과 숫자가 이번에 거리를 줄인 곳이에요. 오른쪽은 간선 목록, 칸 옆 파란 글자가 지금까지 아는 거리예요.

```python
def bellman_ford(n, edges, start):
    INF = float("inf")
    dist = {v: INF for v in range(1, n + 1)}
    dist[start] = 0
    for rnd in range(1, n + 1):          # n-1번이면 충분, n번째는 검사용
        changed = False
        for u, v, w in edges:
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w     # 완화
                changed = True
        print(f"{rnd}회차:", dist)
        if not changed:
            return dist, False
    return dist, True                      # n번째에도 줄었으면 음수 사이클

edges = [(2, 4, 2), (3, 2, -3), (1, 2, 4), (1, 3, 5)]
dist, neg = bellman_ford(4, edges, 1)
print("음수 사이클:", neg)
print()
dist, neg = bellman_ford(4, edges + [(4, 3, -2)], 1)
print("음수 사이클:", neg)
```

실행 결과

```text
1회차: {1: 0, 2: 4, 3: 5, 4: inf}
2회차: {1: 0, 2: 2, 3: 5, 4: 6}
3회차: {1: 0, 2: 2, 3: 5, 4: 4}
4회차: {1: 0, 2: 2, 3: 5, 4: 4}
음수 사이클: False

1회차: {1: 0, 2: 4, 3: 5, 4: inf}
2회차: {1: 0, 2: 2, 3: 4, 4: 6}
3회차: {1: 0, 2: 1, 3: 2, 4: 4}
4회차: {1: 0, 2: -1, 3: 1, 4: 3}
음수 사이클: True
```

두 번째 실행은 간선 4→3(비용 −2)을 더해서, 고리 3 → 2 → 4 → 3의 합이 −3 + 2 − 2 = −3이 된 경우예요. 4회차에도 거리가 계속 줄어요.

## 왜 이렇게 돼요?

1. 음수 사이클이 없으면 최단 길은 같은 칸을 두 번 지나지 않아요. 고리를 빼도 비용이 늘지 않으니까요. 그래서 최단 길의 간선은 많아야 V − 1개예요.
2. 회차 하나는 모든 간선을 봐요. 그러니 k회차가 끝나면 "간선 k개 이하로 가는 최단 거리"가 맞춰져 있어요.
3. 따라서 V − 1회차면 모든 칸이 맞아요. 그 뒤에도 줄어든다면 간선 V개 이상 쓰는 길이 더 짧다는 뜻이고, 그건 음수 고리를 돌았다는 뜻이에요.

## 이럴 땐 조심해요

- **∞ 확인을 빼먹지 마요**: 출발 칸의 거리가 아직 ∞인 간선은 건너뛰어요. ∞ 대신 큰 정수를 쓰면 "큰 수 + 음수"가 큰 수보다 작아져서, 닿지 않는 칸이 닿은 것처럼 보일 수 있어요.
- **출발점에서 닿지 않는 음수 사이클**: 거리 표에 영향이 없어서 검사에 안 걸려요. "그래프 어디든 음수 사이클이 있나?"를 물으면 모든 칸을 거리 0으로 시작해요.
- **느려요**: 칸 500개, 간선 6,000개면 최악 약 300만 번(499 × 6,000) 완화라 괜찮지만, 칸과 간선이 수십만이면 시간 초과예요. 음수가 없으면 다익스트라를 써요.
- **일찍 끝내도 돼요**: 한 회차에 바뀐 칸이 없으면 이후에도 바뀌지 않아요. 바로 멈춰도 돼요(위 코드의 `changed` 변수).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**다익스트라**

지금 가장 가까운 칸을 꺼내 확정해요. 빠르지만(힙으로 O(E log V)) 음수 간선이 있으면 못 믿어요.
:::
::: col
**벨만-포드**

확정 없이 모든 간선을 V − 1번 다시 봐요. 느리지만(O(V·E)) 음수 간선을 다루고 음수 사이클도 찾아요.
:::
::::

::: fold
**JavaScript를 안다면**

- ∞는 `Infinity` 값으로 써요. `Infinity + (-3)` 결과도 `Infinity`라서 ∞ 확인 없이도 거리는 안 망가지지만, 확인을 두는 편이 뜻이 분명해요.
- 간선 목록은 `[[2, 4, 2], [3, 2, -3], …]` 배열로 두고 `for (const [u, v, w] of edges)` 반복으로 훑어요.
:::

## 스스로 확인해 봐요

::: check
왜 V − 1회차면 충분할까요? "최단 길의 간선 수"라는 말로 설명해 보세요.

음수 사이클이 없으면 최단 길은 칸을 반복하지 않아서 간선이 많아야 V − 1개예요. 회차 하나마다 그 길의 간선을 적어도 하나 더 맞추니까 V − 1회차면 끝까지 맞아요.
:::

::: check
간선 목록을 ④ ③ ② ① 순서로 바꾸면 몇 회차 만에 최종 거리가 나올까요? 먼저 손으로 구해 보세요.

1회차에 ④로 3 = 5, ③으로 2 = 4, ②로 2 = 2, ①로 4 = 4가 한 번에 맞아요. 2회차에는 바뀐 게 없어서 거기서 멈춰요. 간선 순서가 길 순서와 맞으면 빨리 끝나요.
:::

::: check
안 보고 다시 만들어 보기: 음수 사이클 검사까지 넣은 벨만-포드를 써 보세요. 검사는 어디서 할까요?

V − 1회차를 다 돈 뒤 간선을 한 번 더 훑어서, 그때도 줄어드는 칸이 있으면 음수 사이클이 있다고 답해요.
:::
