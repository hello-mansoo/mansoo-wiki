---
{
  "title": "CTE와 재귀 CTE",
  "titleEn": "WITH · WITH RECURSIVE (Common Table Expression)",
  "summary": "WITH로 중간 결과에 이름을 붙이고, 재귀 CTE로 새 행이 안 나올 때까지 질의를 되풀이해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sql","cte","recursion","tree"],
  "links": [
    {"to":"data-db/subquery-exists","kind":"builds_on","reason":"CTE는 서브쿼리에 이름을 붙여 질의 앞으로 뺀 것이라, 서브쿼리가 표 자리에 들어가는 원리를 그대로 써요."},
    {"to":"data-db/set-operations","kind":"builds_on","reason":"재귀 CTE는 기준 부분과 재귀 부분을 집합 연산 UNION ALL(또는 UNION)로 이어요. UNION을 쓰면 중복 행을 버려 순환을 막기도 해요."},
    {"to":"algorithms/bfs","kind":"related","reason":"재귀 CTE가 작업 표를 한 단계씩 바꿔 가는 방식은 너비 우선 탐색이 한 겹씩 넓혀 가는 것과 같아서, 단계 번호가 곧 출발점에서의 거리예요."},
    {"to":"algorithms/recursion-call-stack","kind":"contrasts","reason":"재귀 CTE는 이름만 재귀이고 호출 스택이 쌓이지 않아요. 직전 단계의 결과 표만 들고 반복해서, 깊이 제한도 스택이 아니라 설정값이 정해요."},
    {"to":"data-db/window-functions","kind":"then","reason":"CTE로 단계를 나눈 뒤 바깥 질의에서 윈도 함수 결과로 거르는 모양이 '그룹마다 1등' 문제의 표준 풀이예요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — WITH Queries, 7.8.2 Recursive Queries","url":"https://www.postgresql.org/docs/current/queries-with.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — The WITH Clause (Recursive Query Examples)","url":"https://www.sqlite.org/lang_with.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — WITH (Common Table Expressions)","url":"https://dev.mysql.com/doc/refman/8.4/en/with.html","publisher":"Oracle","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"Kim 아래에 있는 사람을 모두 보여 줘요. 부하의 부하까지요." 이건 JOIN 몇 번으로 고정해 쓸 수가 없어요. 깊이가 3이면 JOIN 3번, 10이면 10번이 필요한데, 몇 단계인지 미리 모르니까요.

서브쿼리가 세 겹, 네 겹 겹치면 안쪽부터 거꾸로 읽어야 하는 불편도 있어요. WITH는 중간 결과에 이름을 붙여 위에서 아래로 읽히게 하고, WITH RECURSIVE는 "새 행이 안 나올 때까지 되풀이"를 질의 하나로 써요.

## 이름부터 알고 가요

- **공통 테이블 식(Common Table Expression, CTE)**: `WITH 이름 AS (SELECT …)` 모양으로 이름을 붙인 중간 결과예요. 바로 뒤 질의에서 표처럼 써요.
- **재귀 CTE(Recursive CTE)**: 자기 이름을 자기 정의 안에서 부르는 CTE예요. 두 부분으로 돼요.
  - **기준 부분(Anchor, Non-recursive Term)**: 출발 행이에요. 한 번만 실행돼요.
  - **재귀 부분(Recursive Term)**: 직전 단계에서 새로 나온 행을 받아 다음 행을 만들어요.
- **작업 표(Working Table)**: 직전 단계에서 새로 나온 행들이에요. PostgreSQL 문서가 이 이름으로 평가 순서를 설명해요.

회사 비상 연락망을 떠올려 보세요. 대표가 팀장들에게 전화하고, 전화 받은 팀장들이 각자 팀원에게 전화해요. 이번 차례에 **새로 전화를 받은 사람만** 다음 차례에 전화를 걸고, 더 걸 사람이 없으면 끝나요.

## 한 칸씩 따라가 봐요

직원 표예요. `MANAGER_ID` 열에는 상사의 번호(`ID`)가 들어 있어요. Kim → Lee → Choi → Jung으로 4단계 줄이 있고, Park도 Kim 밑이에요.

```sql
CREATE TABLE EMP (ID INTEGER PRIMARY KEY, NAME TEXT, MANAGER_ID INTEGER);
INSERT INTO EMP VALUES (1,'Kim',NULL),(2,'Lee',1),(3,'Park',1),(4,'Choi',2),(5,'Jung',4);
```

PostgreSQL 문서의 규칙은 두 줄이에요. ① 기준 부분을 실행해 결과에 넣고 작업 표에도 둬요. ② 작업 표가 빌 때까지, 재귀 부분의 자기 이름 자리에 **작업 표만** 넣어 실행하고, 새 행을 결과에 더한 뒤 작업 표를 새 행으로 바꿔요.

::: sketch
```json
{"caption": "재귀 CTE가 작업 표를 한 단계씩 바꾸며 결과를 쌓는 모습: Kim → Lee, Park → Choi → Jung → 멈춤", "kind": "frames", "width": 680, "height": 360, "frames": [{"title": "처음", "add": [{"id": "he", "type": "text", "x": 20, "y": 30, "label": "EMP", "size": 18}, {"id": "hw", "type": "text", "x": 262, "y": 30, "label": "작업 표", "size": 18}, {"id": "hr", "type": "text", "x": 456, "y": 30, "label": "결과 R", "size": 18}, {"id": "e1", "type": "box", "x": 20, "y": 60, "w": 196, "h": 36, "label": "Kim · 상사 없음", "size": 18}, {"id": "e2", "type": "box", "x": 20, "y": 104, "w": 196, "h": 36, "label": "Lee · 상사 Kim", "size": 18}, {"id": "e3", "type": "box", "x": 20, "y": 148, "w": 196, "h": 36, "label": "Park · 상사 Kim", "size": 18}, {"id": "e4", "type": "box", "x": 20, "y": 192, "w": 196, "h": 36, "label": "Choi · 상사 Lee", "size": 18}, {"id": "e5", "type": "box", "x": 20, "y": 236, "w": 196, "h": 36, "label": "Jung · 상사 Choi", "size": 18}], "note": "직원 표만 있어요. 작업 표와 결과는 아직 비어 있어요. 먼저 **기준 부분**(`WHERE ID = 1`)이 한 번 실행돼요.", "guess": {"ask": "기준 부분이 넣는 행은?", "choices": ["Kim", "Kim, Lee, Park", "5명 모두"], "answer": ["Kim"]}}, {"title": "단계 0", "add": [{"id": "w0", "type": "box", "x": 262, "y": 60, "w": 150, "h": 36, "label": "Kim · 0", "tone": "blue", "size": 18}, {"id": "e1", "type": "box", "x": 20, "y": 60, "w": 196, "h": 36, "label": "Kim · 상사 없음", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "tone": "blue", "size": 18}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "단계 0: 기준 부분", "size": 20}], "note": "단계 0: 기준 부분이 **Kim · 0**을 결과에 넣고, 작업 표에도 둬요. 오른쪽 숫자는 Kim에서 몇 칸 아래인지(DEPTH)예요.", "guess": {"ask": "다음 단계 작업 표에는 누가 들어갈까요?", "choices": ["Lee, Park", "Lee", "Choi"], "answer": ["Lee, Park"]}}, {"title": "단계 1", "add": [{"id": "e1", "type": "box", "x": 20, "y": 60, "w": 196, "h": 36, "label": "Kim · 상사 없음", "tone": "gray", "size": 18}, {"id": "w0", "type": "box", "x": 262, "y": 60, "w": 150, "h": 36, "label": "Lee · 1", "tone": "blue", "size": 18}, {"id": "w1", "type": "box", "x": 262, "y": 104, "w": 150, "h": 36, "label": "Park · 1", "tone": "blue", "size": 18}, {"id": "e2", "type": "box", "x": 20, "y": 104, "w": 196, "h": 36, "label": "Lee · 상사 Kim", "tone": "blue", "size": 18}, {"id": "e3", "type": "box", "x": 20, "y": 148, "w": 196, "h": 36, "label": "Park · 상사 Kim", "tone": "blue", "size": 18}, {"id": "r2", "type": "box", "x": 456, "y": 104, "w": 200, "h": 36, "label": "Lee · 1", "tone": "blue", "size": 18}, {"id": "r3", "type": "box", "x": 456, "y": 148, "w": 200, "h": 36, "label": "Park · 1", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "size": 18}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "단계 1: 재귀 부분", "size": 20}], "note": "단계 1: 재귀 부분은 작업 표(Kim)**만** 보고 그 부하를 찾아요. 새로 나온 사람(**Lee, Park**)이 결과에 더해지고, 작업 표도 이 사람들로 바뀌어요.", "guess": {"ask": "단계 2의 작업 표는?", "choices": ["Choi", "Choi, Jung", "비어요"], "answer": ["Choi"]}}, {"title": "단계 2", "remove": ["w1"], "add": [{"id": "e2", "type": "box", "x": 20, "y": 104, "w": 196, "h": 36, "label": "Lee · 상사 Kim", "tone": "gray", "size": 18}, {"id": "e3", "type": "box", "x": 20, "y": 148, "w": 196, "h": 36, "label": "Park · 상사 Kim", "tone": "gray", "size": 18}, {"id": "w0", "type": "box", "x": 262, "y": 60, "w": 150, "h": 36, "label": "Choi · 2", "tone": "blue", "size": 18}, {"id": "e4", "type": "box", "x": 20, "y": 192, "w": 196, "h": 36, "label": "Choi · 상사 Lee", "tone": "blue", "size": 18}, {"id": "r4", "type": "box", "x": 456, "y": 192, "w": 200, "h": 36, "label": "Choi · 2", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "size": 18}, {"id": "r2", "type": "box", "x": 456, "y": 104, "w": 200, "h": 36, "label": "Lee · 1", "size": 18}, {"id": "r3", "type": "box", "x": 456, "y": 148, "w": 200, "h": 36, "label": "Park · 1", "size": 18}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "단계 2: 재귀 부분", "size": 20}], "note": "단계 2: 재귀 부분은 작업 표(Lee, Park)**만** 보고 그 부하를 찾아요. 새로 나온 사람(**Choi**)이 결과에 더해지고, 작업 표도 이 사람들로 바뀌어요. Park은 부하가 없어요.", "guess": {"ask": "단계 3의 작업 표는?", "choices": ["Jung", "Choi, Jung", "비어요"], "answer": ["Jung"]}}, {"title": "단계 3", "add": [{"id": "e4", "type": "box", "x": 20, "y": 192, "w": 196, "h": 36, "label": "Choi · 상사 Lee", "tone": "gray", "size": 18}, {"id": "w0", "type": "box", "x": 262, "y": 60, "w": 150, "h": 36, "label": "Jung · 3", "tone": "blue", "size": 18}, {"id": "e5", "type": "box", "x": 20, "y": 236, "w": 196, "h": 36, "label": "Jung · 상사 Choi", "tone": "blue", "size": 18}, {"id": "r5", "type": "box", "x": 456, "y": 236, "w": 200, "h": 36, "label": "Jung · 3", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "size": 18}, {"id": "r2", "type": "box", "x": 456, "y": 104, "w": 200, "h": 36, "label": "Lee · 1", "size": 18}, {"id": "r3", "type": "box", "x": 456, "y": 148, "w": 200, "h": 36, "label": "Park · 1", "size": 18}, {"id": "r4", "type": "box", "x": 456, "y": 192, "w": 200, "h": 36, "label": "Choi · 2", "size": 18}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "단계 3: 재귀 부분", "size": 20}], "note": "단계 3: 재귀 부분은 작업 표(Choi)**만** 보고 그 부하를 찾아요. 새로 나온 사람(**Jung**)이 결과에 더해지고, 작업 표도 이 사람들로 바뀌어요.", "guess": {"ask": "Jung의 부하를 찾으면 작업 표는?", "choices": ["비어요", "Kim", "Jung"], "answer": ["비어요"]}}, {"title": "단계 4", "remove": ["w0"], "add": [{"id": "e5", "type": "box", "x": 20, "y": 236, "w": 196, "h": 36, "label": "Jung · 상사 Choi", "tone": "gray", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "size": 18}, {"id": "r2", "type": "box", "x": 456, "y": 104, "w": 200, "h": 36, "label": "Lee · 1", "size": 18}, {"id": "r3", "type": "box", "x": 456, "y": 148, "w": 200, "h": 36, "label": "Park · 1", "size": 18}, {"id": "r4", "type": "box", "x": 456, "y": 192, "w": 200, "h": 36, "label": "Choi · 2", "size": 18}, {"id": "r5", "type": "box", "x": 456, "y": 236, "w": 200, "h": 36, "label": "Jung · 3", "size": 18}, {"id": "wempty", "type": "text", "x": 262, "y": 78, "label": "(비었음)", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "단계 4: 새 행 0개 → 멈춤", "tone": "red", "size": 20}], "note": "Jung의 부하는 아무도 없어요. 새 행이 0개라 **작업 표가 비고**, 반복이 멈춰요. 결과에는 5행이 남아요."}]}
```
:::

가운데가 작업 표, 오른쪽이 쌓여 가는 결과예요. 파랑은 이번 단계에 새로 나온 사람, 회색은 앞 단계에서 이미 나온 사람이에요.

SQL로 쓰면 기준 부분과 재귀 부분을 `UNION ALL` 연산으로 이어요.

```sql
WITH RECURSIVE R(ID, NAME, DEPTH) AS (
  SELECT ID, NAME, 0 FROM EMP WHERE ID = 1          -- 기준 부분
  UNION ALL
  SELECT E.ID, E.NAME, R.DEPTH + 1                  -- 재귀 부분
  FROM EMP E JOIN R ON E.MANAGER_ID = R.ID
)
SELECT * FROM R ORDER BY DEPTH, ID;
```

실행 결과 (sqlite3, PostgreSQL 17도 같은 5행)

```text
ID  NAME  DEPTH
--  ----  -----
1   Kim   0
2   Lee   1
3   Park  1
4   Choi  2
5   Jung  3
```

그림의 상태 변화를 Python으로 그대로 찍어 보면 이래요.

```python
emp = {1: ("Kim", None), 2: ("Lee", 1), 3: ("Park", 1), 4: ("Choi", 2), 5: ("Jung", 4)}
working = [(1, "Kim", 0)]                 # 기준 부분(anchor)의 결과
result = list(working)
step = 0
while working:
    print("단계", step, "작업 표:", [name for _, name, _ in working])
    nxt = [(eid, name, depth + 1)          # 재귀 부분: 작업 표에 있는 사람의 부하 찾기
           for mid, _, depth in working
           for eid, (name, boss) in emp.items() if boss == mid]
    result += nxt
    working = nxt
    step += 1
print("단계", step, "작업 표: [] → 멈춤")
print(result)
```

실행 결과

```text
단계 0 작업 표: ['Kim']
단계 1 작업 표: ['Lee', 'Park']
단계 2 작업 표: ['Choi']
단계 3 작업 표: ['Jung']
단계 4 작업 표: [] → 멈춤
[(1, 'Kim', 0), (2, 'Lee', 1), (3, 'Park', 1), (4, 'Choi', 2), (5, 'Jung', 3)]
```

## 왜 이렇게 돼요?

1. 재귀 부분의 `R` 자리에 들어가는 건 "지금까지의 전체 결과"가 아니라 **직전 단계의 새 행**이에요. 그래서 같은 사람을 다시 찾지 않고 한 겹씩 내려가요.
2. 끝나는 조건은 "새 행이 0개"예요. 맨 아래 Jung의 부하를 찾으면 아무도 없어서 작업 표가 비고 멈춰요.
3. 그래서 깊이를 미리 몰라도 돼요. 단계 번호가 곧 Kim에서 몇 칸 아래인지예요.

## 이럴 땐 조심해요

- **순환이 있으면 끝나지 않아요.** Kim의 상사가 Jung이라고 잘못 들어가 있으면 작업 표가 영원히 비지 않아요. PostgreSQL 문서는 `UNION`(중복 버림), 방문 경로 배열, `CYCLE` 절을 안내해요. PostgreSQL 17에서 `CYCLE ID SET IS_CYCLE USING PATH` 절을 붙이니 Kim이 다시 나온 행에 `t` 표시를 하고 멈췄어요. MySQL은 `cte_max_recursion_depth`(기본 1000)를 넘으면 실행을 끊어요.
- **멈출 조건을 깜빡했다면** 바깥의 `LIMIT` 절이 안전장치가 돼요. 아래 질의는 sqlite3와 PostgreSQL 17 모두 1, 2, 3을 내고 멈췄어요.

```sql
WITH RECURSIVE N(X) AS (SELECT 1 UNION ALL SELECT X + 1 FROM N)   -- 멈출 조건 없음
SELECT X FROM N LIMIT 3;
```

- **재귀 부분의 제약**: MySQL 문서는 재귀 부분에 집계 함수, 윈도 함수, `GROUP BY`, `ORDER BY`, `DISTINCT` 절을 쓸 수 없고, CTE를 `FROM`에서 한 번만 불러야 한다고 적어요.
- **열 타입은 기준 부분이 정해요.** MySQL 문서의 예에서 `'abc'` 값으로 시작한 열에 `CONCAT` 함수로 늘린 문자열을 넣으면 잘리거나(엄격하지 않은 모드) 오류가 나요. 기준 부분에서 `CAST` 함수로 넉넉히 잡아요.
- **순서는 약속이 아니에요.** 결과 순서가 필요하면 바깥에서 `ORDER BY` 절로 정렬해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**재귀 CTE**

한 단계 전체를 표로 만들고 다음 단계로 넘어가요. Lee, Park, Choi, Jung 순서(너비 우선)예요. 직전 단계 표만 들고 있어서 호출 스택이 없어요.
:::
::: col
**재귀 함수**

한 사람씩 끝까지 내려갔다 돌아와요. Lee, Choi, Jung, Park 순서(깊이 우선)예요. 깊이만큼 호출 스택이 쌓여요.
:::
::::

이름만 재귀일 뿐, 재귀 CTE는 실제로 위 Python의 `while working:` 반복문에 가까워요.

::: fold
**JavaScript를 안다면**

재귀 함수로 같은 사람들을 찾으면 순서가 달라요. 깊이 우선이라 Lee 아래를 끝까지 본 뒤에야 Park으로 가요.

```javascript
const emp = [
  { id: 1, name: "Kim", managerId: null }, { id: 2, name: "Lee", managerId: 1 },
  { id: 3, name: "Park", managerId: 1 }, { id: 4, name: "Choi", managerId: 2 },
  { id: 5, name: "Jung", managerId: 4 },
];

function reports(id, depth = 0) {          // 한 사람씩 끝까지 내려가요
  return emp.filter(e => e.managerId === id)
    .flatMap(e => [`${e.name}:${depth + 1}`, ...reports(e.id, depth + 1)]);
}

console.log(reports(1).join(" "));
```

실행 결과

```text
Lee:1 Choi:2 Jung:3 Park:1
```
:::

## 스스로 확인해 봐요

::: check
그림에서 단계 2의 작업 표는 왜 Choi 한 명일까요? Park의 부하는 어디로 갔나요?

단계 2는 단계 1의 작업 표(Lee, Park)의 부하를 찾아요. Lee의 부하는 Choi이고 Park은 부하가 없어서 Choi만 남아요.
:::

::: check
재귀 부분이 작업 표 대신 "지금까지의 전체 결과"를 받는다면 무슨 일이 생길까요? 내 말로 설명해 보세요.

단계마다 Kim부터 다시 부하를 찾아서 Lee, Park이 또 나오고, 같은 사람이 끝없이 다시 더해져요. 작업 표가 비지 않으니 멈추지도 않아요.
:::

::: check
안 보고 써 보기: 0시부터 23시까지 숫자 24개를 만드는 재귀 CTE를 쓰고, 멈추는 조건을 어디에 두는지 말해 보세요.

`WITH RECURSIVE H(X) AS (SELECT 0 UNION ALL SELECT X + 1 FROM H WHERE X < 23) SELECT X FROM H;` 재귀 부분의 조건(`WHERE X < 23`)이 23에서 새 행을 막아 작업 표를 비워요.
:::
