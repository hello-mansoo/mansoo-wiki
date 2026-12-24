## 무엇을 배우나

코딩 테스트 문제를 받으면 어디서부터 생각해야 할까요? 입력이 얼마나 큰지 보고, 무엇을 저장해 둘지, 한 번에 무엇을 바꿀지를 정하면 풀이가 보이기 시작해요. 이 토픽은 자료구조가 값을 어떻게 들고 있는지, 탐색·정렬·그래프·설계 기법이 그 값을 어떤 순서로 바꾸는지를 처음 상태부터 한 칸씩 따라가요.

## 추천 순서

1. **기초**: [시간 복잡도](/wiki/algorithms/time-complexity)로 '얼마나 빨라야 하나'부터 정해요. [재귀와 호출 스택](/wiki/algorithms/recursion-call-stack)은 뒤에서 깊이 우선 탐색과 동적 계획법을 읽을 때 다시 나와요.
2. **자료구조**: 배열·스택·큐를 지나 [해시 테이블](/wiki/algorithms/hash-table), [힙과 우선순위 큐](/wiki/algorithms/heap), [유니온 파인드](/wiki/algorithms/union-find)가 각각 무엇을 빠르게 해 주는지 봐요.
3. **탐색·정렬**: [이분 탐색](/wiki/algorithms/binary-search) → 매개 변수 탐색 → 정렬 비교, 그리고 [누적 합](/wiki/algorithms/prefix-sum)과 [투 포인터](/wiki/algorithms/two-pointers)예요.
4. **그래프**: [너비 우선 탐색(BFS)](/wiki/algorithms/bfs) → [깊이 우선 탐색(DFS)](/wiki/algorithms/dfs) → 위상 정렬 → [다익스트라](/wiki/algorithms/dijkstra) 순서로 읽어요. 최소 신장 트리는 유니온 파인드를 본 뒤에 읽으면 편해요.
5. **설계 기법**: 완전 탐색에서 출발해 [그리디와 교환 논증](/wiki/algorithms/greedy), [동적 계획법](/wiki/algorithms/dynamic-programming)으로 넘어가요.
6. **짧은 글**: 비교 정렬이 왜 더 빨라질 수 없는지, 해시 충돌이 왜 생각보다 일찍 생기는지를 숫자로 확인해요.
7. **문제**: 배운 개념을 실제 문제에 대 봐요. [백준 1260 DFS와 BFS](/wiki/algorithms/boj-1260)부터 시작하면 좋아요.

## 문서마다 던질 질문

- 이 문제의 입력 크기라면 어떤 복잡도까지 괜찮을까요?
- 한 단계마다 무엇이 저장되고, 무엇이 바뀌나요?
- 이 규칙은 왜 답을 보장할까요? 바꿔 끼워도 손해가 없다는 교환 논증(exchange argument)이나, 매 단계 참으로 남는 성질인 불변식(invariant)으로 말해 봐요.

목차의 순서가 곧 추천 순서예요. 아래 지도와 '다른 토픽과 이어지는 곳'에서는 문서끼리 왜 이어지는지를 이유와 함께 볼 수 있어요.
