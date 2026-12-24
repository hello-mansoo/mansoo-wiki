---
{
  "title": "GROUP BY와 집계",
  "titleEn": "GROUP BY · Aggregate Functions",
  "summary": "같은 값끼리 행을 묶고, 묶음마다 개수·합계·평균 같은 값 하나로 접어요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["sql","group-by","aggregate"],
  "links": [
    {"to":"data-db/logical-query-order","kind":"builds_on","reason":"논리적 실행 순서에서 GROUP BY는 WHERE 뒤, SELECT 앞이에요. 그래서 SELECT에는 그룹마다 값 하나로 정해지는 것만 올 수 있어요."},
    {"to":"data-db/where-vs-having","kind":"then","reason":"GROUP BY로 묶은 결과를 다시 거르려면 HAVING이 필요해요. 그룹이 생긴 뒤에야 집계 조건을 따질 수 있거든요."},
    {"to":"data-db/conditional-aggregation","kind":"then","reason":"집계 함수 안에 CASE WHEN을 넣으면, GROUP BY로 한 번 묶은 그룹에서 조건별 개수를 여러 개 나란히 셀 수 있어요."},
    {"to":"data-db/window-functions","kind":"contrasts","reason":"GROUP BY는 그룹을 한 줄로 접고, 윈도 함수는 행을 그대로 둔 채 그룹 계산값을 옆에 붙여요. 행을 남겨야 하면 윈도 함수로 가요."},
    {"to":"python/collections","kind":"related","reason":"파이썬 defaultdict나 Counter로 키마다 누적하는 코드가 GROUP BY의 해시 집계와 똑같이 상태를 바꿔 가요."}
  ],
  "sources": [
    {"title":"SQLite — Built-in Aggregate Functions","url":"https://www.sqlite.org/lang_aggfunc.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — SELECT, 2.5 Bare columns in an aggregate query","url":"https://www.sqlite.org/lang_select.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — MySQL Handling of GROUP BY (ONLY_FULL_GROUP_BY)","url":"https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Aggregate Functions","url":"https://www.postgresql.org/docs/current/functions-aggregate.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

열람 기록이 100만 줄이어도 사람이 알고 싶은 건 "기기별로 몇 번, 평균 몇 초 머물렀나요?" 같은 몇 줄짜리 요약이에요. 100만 줄을 앱으로 받아 와서 세면 네트워크와 메모리가 아깝죠. GROUP BY는 데이터베이스 안에서 묶고 세어 **요약만** 돌려줘요.

## 이름부터 알고 가요

- **GROUP BY 절(GROUP BY Clause)**: 정한 열(또는 식)의 값이 같은 행끼리 한 그룹으로 묶어요. 결과는 그룹마다 한 줄이에요.
- **그룹 키(Grouping Key)**: 묶는 기준 값이에요. 여기서는 기기 종류 `DEVICE_TYPE`이에요.
- **집계 함수(Aggregate Function)**: 그룹의 여러 행을 값 하나로 접어요.
  - `COUNT(*)`는 행 수, `COUNT(열)`은 그 열이 NULL(값 없음)이 아닌 행 수, `COUNT(DISTINCT 열)`은 서로 다른 값의 수예요.
  - `SUM`, `AVG`, `MIN`, `MAX`는 합계, 평균, 최솟값, 최댓값이에요. 모두 NULL을 건너뛰어요.
- **누적 상태(Accumulator)**: 집계하는 동안 그룹마다 들고 있는 중간 값이에요. 평균이라면 (행 수, 합계) 두 개예요.

반 아이들의 시험지를 반별 상자에 넣으면서, 상자마다 "몇 장, 점수 합계"를 포스트잇에 고쳐 적는 모습을 떠올려 보세요. 다 넣은 뒤 합계를 장수로 나누면 반 평균이죠. 이게 해시 집계(Hash Aggregation)예요.

## 한 칸씩 따라가 봐요

열람 기록 9행을 기기별로 묶어 평균 머문 시간을 내요. 데이터베이스가 하는 일을 파이썬으로 따라 하면, **행이 하나 들어올 때마다 그 행의 그룹 상태만** 바뀌어요.

```python
logs = [(1, "MOBILE", 90), (2, "PC", 30), (3, "MOBILE", 70), (4, "PC", 20), (5, "MOBILE", 100),
        (6, "PC", 50), (7, "PC", 60), (8, "MOBILE", 60), (9, "PC", 60)]
acc = {}                                   # 그룹 키 → [행 수, 합계]
for log_id, device, stay in logs:
    state = acc.setdefault(device, [0, 0])  # 처음 보는 키면 [0, 0]으로 새 그룹을 만들어요
    state[0] += 1
    state[1] += stay
    print(log_id, acc)
for device, (n, total) in sorted(acc.items()):
    print(device, "COUNT", n, "AVG", total / n)
```

실행 결과

```text
1 {'MOBILE': [1, 90]}
2 {'MOBILE': [1, 90], 'PC': [1, 30]}
3 {'MOBILE': [2, 160], 'PC': [1, 30]}
4 {'MOBILE': [2, 160], 'PC': [2, 50]}
5 {'MOBILE': [3, 260], 'PC': [2, 50]}
6 {'MOBILE': [3, 260], 'PC': [3, 100]}
7 {'MOBILE': [3, 260], 'PC': [4, 160]}
8 {'MOBILE': [4, 320], 'PC': [4, 160]}
9 {'MOBILE': [4, 320], 'PC': [5, 220]}
MOBILE COUNT 4 AVG 80.0
PC COUNT 5 AVG 44.0
```

::: sketch
```json
{"caption": "해시 집계: 행이 하나 들어올 때마다 그 그룹의 (행 수, 합계)만 바뀌어요", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "처음", "add": [{"id": "head", "type": "text", "x": 290, "y": 36, "label": "그룹 상태 (행 수, 합계)", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 20, "y": 20, "w": 190, "h": 30, "label": "#1  MOBILE  90초", "size": 18}, {"id": "r2", "type": "box", "x": 20, "y": 56, "w": 190, "h": 30, "label": "#2  PC  30초", "size": 18}, {"id": "r3", "type": "box", "x": 20, "y": 92, "w": 190, "h": 30, "label": "#3  MOBILE  70초", "size": 18}, {"id": "r4", "type": "box", "x": 20, "y": 128, "w": 190, "h": 30, "label": "#4  PC  20초", "size": 18}, {"id": "r5", "type": "box", "x": 20, "y": 164, "w": 190, "h": 30, "label": "#5  MOBILE  100초", "size": 18}, {"id": "r6", "type": "box", "x": 20, "y": 200, "w": 190, "h": 30, "label": "#6  PC  50초", "size": 18}, {"id": "r7", "type": "box", "x": 20, "y": 236, "w": 190, "h": 30, "label": "#7  PC  60초", "size": 18}, {"id": "r8", "type": "box", "x": 20, "y": 272, "w": 190, "h": 30, "label": "#8  MOBILE  60초", "size": 18}, {"id": "r9", "type": "box", "x": 20, "y": 308, "w": 190, "h": 30, "label": "#9  PC  60초", "size": 18}], "note": "들어올 행이 9개 있고, 그룹 상태는 아직 비어 있어요. 행을 위에서부터 하나씩 받아요.", "guess": {"ask": "1번 행(MOBILE 90초)이 들어오면 MOBILE 상태는?", "choices": ["1행 · 합계 90", "0행 · 합계 0", "1행 · 합계 0"], "answer": ["1행 · 합계 90"]}}, {"title": "1번 행", "add": [{"id": "r1", "type": "box", "x": 20, "y": 20, "w": 190, "h": 30, "label": "#1  MOBILE  90초", "tone": "red", "size": 18}, {"id": "kMOBILE", "type": "box", "x": 290, "y": 74, "w": 120, "h": 44, "label": "MOBILE", "size": 20}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "1행 · 합계 90", "tone": "red", "size": 19}, {"id": "a1", "type": "arrow", "x": 214, "y": 35, "x2": 286, "y2": 96, "tone": "red"}], "note": "MOBILE은 처음 보는 키라 새 그룹을 [0, 0]으로 만들고, 행 수 +1, 합계 +90을 해요.", "guess": {"ask": "2번 행(PC 30초)은 어디로 갈까요?", "choices": ["MOBILE에 더해요", "새 PC 그룹", "버려요"], "answer": ["새 PC 그룹"]}}, {"title": "2번 행", "remove": ["a1"], "add": [{"id": "r1", "type": "box", "x": 20, "y": 20, "w": 190, "h": 30, "label": "#1  MOBILE  90초", "tone": "done", "fill": "solid", "size": 18}, {"id": "r2", "type": "box", "x": 20, "y": 56, "w": 190, "h": 30, "label": "#2  PC  30초", "tone": "red", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "1행 · 합계 90", "size": 19}, {"id": "kPC", "type": "box", "x": 290, "y": 150, "w": 120, "h": 44, "label": "PC", "size": 20}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "1행 · 합계 30", "tone": "red", "size": 19}, {"id": "a2", "type": "arrow", "x": 214, "y": 71, "x2": 286, "y2": 172, "tone": "red"}], "note": "PC도 처음 보는 키라 새 그룹이 생겨요. MOBILE 상태는 **그대로**예요."}, {"title": "3번 행", "remove": ["a2"], "add": [{"id": "r2", "type": "box", "x": 20, "y": 56, "w": 190, "h": 30, "label": "#2  PC  30초", "tone": "done", "fill": "solid", "size": 18}, {"id": "r3", "type": "box", "x": 20, "y": 92, "w": 190, "h": 30, "label": "#3  MOBILE  70초", "tone": "red", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "2행 · 합계 160", "tone": "red", "size": 19}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "1행 · 합계 30", "size": 19}, {"id": "a3", "type": "arrow", "x": 214, "y": 107, "x2": 286, "y2": 96, "tone": "red"}], "note": "MOBILE에 70초를 더해요. MOBILE은 2행, 합계 160이 돼요. 바뀐 곳은 이 그룹 하나뿐이에요.", "guess": {"ask": "4~6번 행이 들어온 뒤 PC 상태는?", "choices": ["2행 · 합계 50", "3행 · 합계 100", "4행 · 합계 160"], "answer": ["3행 · 합계 100"]}}, {"title": "4~6번 행", "remove": ["a3"], "add": [{"id": "r3", "type": "box", "x": 20, "y": 92, "w": 190, "h": 30, "label": "#3  MOBILE  70초", "tone": "done", "fill": "solid", "size": 18}, {"id": "r4", "type": "box", "x": 20, "y": 128, "w": 190, "h": 30, "label": "#4  PC  20초", "tone": "red", "size": 18}, {"id": "r5", "type": "box", "x": 20, "y": 164, "w": 190, "h": 30, "label": "#5  MOBILE  100초", "tone": "red", "size": 18}, {"id": "r6", "type": "box", "x": 20, "y": 200, "w": 190, "h": 30, "label": "#6  PC  50초", "tone": "red", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "3행 · 합계 260", "tone": "red", "size": 19}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "3행 · 합계 100", "tone": "red", "size": 19}, {"id": "a4", "type": "arrow", "x": 214, "y": 143, "x2": 286, "y2": 172, "tone": "red"}, {"id": "a5", "type": "arrow", "x": 214, "y": 179, "x2": 286, "y2": 96, "tone": "red"}, {"id": "a6", "type": "arrow", "x": 214, "y": 215, "x2": 286, "y2": 172, "tone": "red"}], "note": "PC 20초, MOBILE 100초, PC 50초가 차례로 들어와요. PC는 **3행 · 합계 100**, MOBILE은 3행 · 합계 260이에요."}, {"title": "7~9번 행", "remove": ["a4", "a5", "a6"], "add": [{"id": "r4", "type": "box", "x": 20, "y": 128, "w": 190, "h": 30, "label": "#4  PC  20초", "tone": "done", "fill": "solid", "size": 18}, {"id": "r5", "type": "box", "x": 20, "y": 164, "w": 190, "h": 30, "label": "#5  MOBILE  100초", "tone": "done", "fill": "solid", "size": 18}, {"id": "r6", "type": "box", "x": 20, "y": 200, "w": 190, "h": 30, "label": "#6  PC  50초", "tone": "done", "fill": "solid", "size": 18}, {"id": "r7", "type": "box", "x": 20, "y": 236, "w": 190, "h": 30, "label": "#7  PC  60초", "tone": "red", "size": 18}, {"id": "r8", "type": "box", "x": 20, "y": 272, "w": 190, "h": 30, "label": "#8  MOBILE  60초", "tone": "red", "size": 18}, {"id": "r9", "type": "box", "x": 20, "y": 308, "w": 190, "h": 30, "label": "#9  PC  60초", "tone": "red", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "4행 · 합계 320", "tone": "red", "size": 19}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "5행 · 합계 220", "tone": "red", "size": 19}, {"id": "a7", "type": "arrow", "x": 214, "y": 251, "x2": 286, "y2": 172, "tone": "red"}, {"id": "a8", "type": "arrow", "x": 214, "y": 287, "x2": 286, "y2": 96, "tone": "red"}, {"id": "a9", "type": "arrow", "x": 214, "y": 323, "x2": 286, "y2": 172, "tone": "red"}], "note": "마지막 세 행까지 받으면 MOBILE 4행 · 합계 320, PC 5행 · 합계 220이에요. 표는 9행이지만 상태는 두 줄뿐이에요.", "guess": {"ask": "PC의 평균(AVG)은?", "choices": ["40", "44", "48", "55"], "answer": ["44"]}}, {"title": "나누기", "remove": ["a7", "a8", "a9"], "add": [{"id": "r7", "type": "box", "x": 20, "y": 236, "w": 190, "h": 30, "label": "#7  PC  60초", "tone": "done", "fill": "solid", "size": 18}, {"id": "r8", "type": "box", "x": 20, "y": 272, "w": 190, "h": 30, "label": "#8  MOBILE  60초", "tone": "done", "fill": "solid", "size": 18}, {"id": "r9", "type": "box", "x": 20, "y": 308, "w": 190, "h": 30, "label": "#9  PC  60초", "tone": "done", "fill": "solid", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "4행 · 합계 320", "size": 19}, {"id": "vMOBILE", "type": "text", "x": 290, "y": 236, "label": "MOBILE AVG = 320 ÷ 4 = 80.0", "tone": "blue", "size": 20}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "5행 · 합계 220", "size": 19}, {"id": "vPC", "type": "text", "x": 290, "y": 282, "label": "PC AVG = 220 ÷ 5 = 44.0", "tone": "blue", "size": 20}], "note": "다 받은 뒤 그룹마다 **한 번만** 나눠요. MOBILE 320 ÷ 4 = 80.0, PC 220 ÷ 5 = 44.0이에요."}]}
```
:::

왼쪽은 들어오는 행, 오른쪽은 그룹마다 적어 둔 (행 수, 합계)예요. 빨간색이 지금 들어온 행과 방금 바뀐 상태예요. 평균은 마지막에 합계 ÷ 행 수로 한 번만 나눠요.

같은 일을 SQL로 쓰면 한 문장이에요.

```sql
SELECT DEVICE_TYPE,
       COUNT(*)                   AS N,
       COUNT(DISTINCT ARTICLE_ID) AS ARTICLES,
       AVG(STAY_SECONDS)          AS AVG_STAY,
       MIN(STAY_SECONDS)          AS MIN_STAY,
       MAX(STAY_SECONDS)          AS MAX_STAY
FROM VIEW_LOGS
GROUP BY DEVICE_TYPE;
```

실행 결과 (sqlite3)

```text
DEVICE_TYPE  N  ARTICLES  AVG_STAY  MIN_STAY  MAX_STAY
-----------  -  --------  --------  --------  --------
MOBILE       4  3         80.0      60        100
PC           5  4         44.0      20        60
```

모바일 4건은 문서 1, 2, 3, 1을 봐서 서로 다른 문서는 3개예요.

## 이럴 땐 조심해요

- **SELECT에는 그룹 키나 집계만 써요.** 모바일 그룹에는 `LOG_ID`가 1, 3, 5, 8로 넷인데, 한 줄에는 하나만 보여 줄 수 있어요. 아래 질의는 데이터베이스마다 결과가 갈려요.

```sql
SELECT DEVICE_TYPE, LOG_ID, MAX(STAY_SECONDS) AS MAX_STAY FROM VIEW_LOGS GROUP BY DEVICE_TYPE;
```

실행 결과 (sqlite3, 그다음 PostgreSQL 17)

```text
DEVICE_TYPE  LOG_ID  MAX_STAY
-----------  ------  --------
MOBILE       5       100
PC           7       60
ERROR:  column "view_logs.log_id" must appear in the GROUP BY clause or be used in an aggregate function
LINE 1: SELECT DEVICE_TYPE, LOG_ID, MAX(STAY_SECONDS) AS MAX_STAY FR...
                            ^
```

SQLite는 이런 "묶지 않은 열(bare column)"을 자체 확장으로 받아 주고, `MAX`가 하나면 최댓값인 행의 값을 써요. PC는 60초가 7번, 9번 둘인데 7번을 골랐어요. 동점이면 어느 행일지 보장되지 않아요. MySQL 8.4는 `ONLY_FULL_GROUP_BY`가 기본으로 켜져 있어서 PostgreSQL처럼 거부해요.

- **평균의 모양이 달라요.** 같은 `AVG`가 sqlite3에서는 `80.0`, PostgreSQL 17에서는 `80.0000000000000000`이었어요. 자릿수는 `ROUND`로 맞춰요.
- **NULL끼리는 한 그룹이에요.** 기기가 NULL인 행 2개를 더하자 sqlite3와 PostgreSQL 17 모두 NULL 그룹 한 줄(2행)을 냈어요.
- **빈 입력**: 행이 0개면 `GROUP BY`가 있을 땐 결과도 0행, 없을 땐 `COUNT(*)` = 0인 한 줄이 나와요.

## 비슷한 것과 견줘 봐요

묶는 방법은 데이터베이스가 골라요. 같은 질의의 실행 계획을 보면 PostgreSQL 17은 `HashAggregate`(위 파이썬처럼 해시로 묶기), SQLite는 `USE TEMP B-TREE FOR GROUP BY`(정렬된 임시 트리로 묶기)였어요. 결과는 같고 가는 길만 달라요.

::: fold
**JavaScript를 안다면**

JavaScript에서는 누적 객체를 직접 만들고 행마다 고쳐요. SQL에서는 그 누적 상태를 데이터베이스가 들고 있어요.

```javascript
const logs = [["MOBILE", 90], ["PC", 30], ["MOBILE", 70], ["PC", 20], ["MOBILE", 100],
  ["PC", 50], ["PC", 60], ["MOBILE", 60], ["PC", 60]];
const acc = {};
for (const [device, stay] of logs) {
  acc[device] ??= { n: 0, total: 0 };
  acc[device].n += 1;
  acc[device].total += stay;
}
console.log(acc);
```

실행 결과

```text
{ MOBILE: { n: 4, total: 320 }, PC: { n: 5, total: 220 } }
```
:::

## 스스로 확인해 봐요

::: check
파이썬 따라 하기에서 6번 행이 들어올 때 바뀐 것과 안 바뀐 것은 무엇일까요?

PC 그룹만 [2, 50]에서 [3, 100]으로 바뀌어요. 6번은 PC 기록이라 MOBILE 그룹의 [3, 260]은 그대로예요.
:::

::: check
`COUNT(*)`, `COUNT(DEVICE_TYPE)`, `COUNT(DISTINCT ARTICLE_ID)`가 서로 다른 값이 되는 예를 하나 만들어 보세요.

기기가 NULL인 기록이 섞여 있고 같은 문서를 여러 번 본 경우예요. 기록 3건이 (문서 1, NULL), (문서 1, PC), (문서 1, MOBILE)이라면 차례로 3, 2, 1이에요.
:::

::: check
안 보고 다시 해 보기: 평균을 낼 때 왜 행마다 평균을 고치지 않고 (행 수, 합계)를 들고 다닐까요?

평균끼리는 바로 합칠 수 없어서예요. (행 수, 합계)는 새 행이 오면 더하기만 하면 되고, 마지막에 한 번 나누면 정확한 평균이 나와요.
:::
