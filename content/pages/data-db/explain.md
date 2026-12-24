---
{
  "title": "실행 계획",
  "titleEn": "EXPLAIN · Query Plan",
  "summary": "DBMS가 질의를 어떤 순서·방법(훑기, 인덱스, 해시 조인)으로 처리할지 보여 주는 나무 모양 계획표예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["explain","query-plan","performance"],
  "links": [
    {"to":"data-db/index-btree","kind":"builds_on","reason":"실행 계획에서 가장 먼저 보는 건 표를 다 훑는지 인덱스로 찾는지예요. 그 차이가 왜 큰지는 B+트리 인덱스가 읽는 페이지 수에서 나와요."},
    {"to":"data-db/logical-query-order","kind":"contrasts","reason":"논리적 실행 순서는 결과의 뜻을 정할 뿐이고, 실행 계획은 같은 결과를 내는 실제 처리 순서예요. 둘이 달라도 결과가 같으면 옳아요."},
    {"to":"data-db/joins","kind":"builds_on","reason":"실행 계획의 Nested Loop, Hash Join, Merge Join은 같은 JOIN 결과를 내는 세 가지 짝 찾기 방법이고, 계획은 그중 하나를 고른 결과예요."},
    {"to":"algorithms/time-complexity","kind":"related","reason":"실행 계획의 전체 훑기는 행 수에 비례하고 인덱스 찾기는 트리 높이에 비례해서, 계획을 읽는 일이 곧 질의의 시간 복잡도를 읽는 일이에요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — Using EXPLAIN","url":"https://www.postgresql.org/docs/current/using-explain.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — EXPLAIN","url":"https://www.postgresql.org/docs/current/sql-explain.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — EXPLAIN Statement (EXPLAIN ANALYZE)","url":"https://dev.mysql.com/doc/refman/8.4/en/explain.html","publisher":"Oracle","kind":"official","accessed":"2026-12-22"},
    {"title":"MySQL 8.4 Reference Manual — EXPLAIN Output Format","url":"https://dev.mysql.com/doc/refman/8.4/en/explain-output.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — EXPLAIN QUERY PLAN","url":"https://www.sqlite.org/eqp.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

어제까지 0.1초 걸리던 질의가 오늘 10초 걸린다면, 어디부터 볼까요? SQL 문장은 "무엇을" 원하는지만 적고, "어떻게" 할지는 DBMS의 플래너(Planner, 옵티마이저라고도 해요)가 정해요. 그래서 문장만 봐서는 느린 이유를 알 수 없어요.

인덱스를 만들었는데 안 쓰였는지, JOIN이 짝을 이중 반복으로 찾는지, 플래너가 행 수를 크게 잘못 짐작했는지는 **계획을 꺼내 봐야** 알아요. `EXPLAIN` 명령이 그 계획을 보여 줘요.

## 이름부터 알고 가요

- **실행 계획(Query Plan)**: 질의를 처리하는 단계들의 나무예요. 각 마디(Node)는 자식 마디가 낸 행을 받아 가공해서 위로 올려요.
- **EXPLAIN**: 계획만 보여 줘요. 질의는 실행하지 않아요.
- **EXPLAIN ANALYZE**: 질의를 **실제로 실행**하고, 마디마다 추정 행 수와 실제 행 수를 함께 보여 줘요. SQLite에서는 `EXPLAIN QUERY PLAN` 명령이 사람이 읽는 계획이에요.
- **훑기(Seq Scan, SQLite의 SCAN)**: 표 전체를 처음부터 읽어요.
- **인덱스 찾기(Index Scan, SQLite의 SEARCH)**: 인덱스로 필요한 행만 찾아가요.
- **조인 방법**: 중첩 반복(Nested Loop), 해시 조인(Hash Join: 한쪽으로 해시 표를 만들고 다른 쪽을 훑으며 찾아보기), 병합 조인(Merge Join: 두 쪽을 정렬해 나란히 읽기)이 있어요.
- **추정 행 수(Estimated Rows)**: 플래너가 통계로 짐작한 행 수예요. 어떤 계획을 고를지의 근거예요.

내비게이션 앱의 "경로 미리 보기"와 비슷해요. 출발 전에 어느 길로 갈지 보여 주고(EXPLAIN), 실제로 달려 본 뒤에는 예상 시간과 실제 시간을 나란히 보여 주는(EXPLAIN ANALYZE) 셈이에요.

## 한 칸씩 따라가 봐요

글 1,000개(분류 5개)와 열람 기록 2만 개를 PostgreSQL 17에 만들었어요. 값은 `generate_series`(수열을 만드는 함수)로 정해진 규칙에 따라 채워서, 다시 돌려도 같은 표가 나와요.

```sql
CREATE TABLE ARTICLES (ARTICLE_ID INT PRIMARY KEY, CATEGORY TEXT);
INSERT INTO ARTICLES SELECT i, (ARRAY['account','billing','notice','guide','event'])[1 + i % 5]
FROM generate_series(1, 1000) AS i;
CREATE TABLE LOGS (LOG_ID INT PRIMARY KEY, ARTICLE_ID INT, STAY INT);
INSERT INTO LOGS SELECT i, 1 + (i * 7919) % 1000, (i * 37) % 301
FROM generate_series(1, 20000) AS i;
VACUUM ANALYZE ARTICLES, LOGS;
```

"체류 290초 이상인 기록을 분류별로 세요"의 계획을 꺼내 봐요.

```sql
EXPLAIN (ANALYZE, TIMING OFF, SUMMARY OFF)
SELECT A.CATEGORY, COUNT(*)
FROM LOGS L JOIN ARTICLES A ON A.ARTICLE_ID = L.ARTICLE_ID
WHERE L.STAY >= 290
GROUP BY A.CATEGORY;
```

실행 결과 (PostgreSQL 17)

```text
                                                 QUERY PLAN
------------------------------------------------------------------------------------------------------------
 HashAggregate  (cost=393.43..393.48 rows=5 width=15) (actual rows=5 loops=1)
   Group Key: a.category
   Batches: 1  Memory Usage: 24kB
   ->  Hash Join  (cost=28.50..389.55 rows=776 width=7) (actual rows=732 loops=1)
         Hash Cond: (l.article_id = a.article_id)
         ->  Seq Scan on logs l  (cost=0.00..359.00 rows=776 width=4) (actual rows=732 loops=1)
               Filter: (stay >= 290)
               Rows Removed by Filter: 19268
         ->  Hash  (cost=16.00..16.00 rows=1000 width=11) (actual rows=1000 loops=1)
               Buckets: 1024  Batches: 1  Memory Usage: 51kB
               ->  Seq Scan on articles a  (cost=0.00..16.00 rows=1000 width=11) (actual rows=1000 loops=1)
(11 rows)
```

`->` 표시가 붙은 줄이 마디예요. **가장 깊이 들여 쓴 마디부터** 읽어요. 행이 아래에서 위로 흐르니까요.

::: sketch
```json
{"caption": "PostgreSQL 17 실행 계획을 가장 깊은 마디부터 위로 읽는 모습(행 수는 EXPLAIN ANALYZE 실제 값)", "kind": "frames", "width": 680, "height": 400, "frames": [{"title": "계획 나무", "add": [{"id": "nHashAggregate", "type": "box", "x": 225, "y": 24, "w": 230, "h": 44, "label": "HashAggregate", "size": 20}, {"id": "nHashJoin", "type": "box", "x": 225, "y": 118, "w": 230, "h": 44, "label": "Hash Join", "size": 20}, {"id": "nSeqScanonlogs", "type": "box", "x": 30, "y": 226, "w": 240, "h": 44, "label": "Seq Scan on logs", "size": 20}, {"id": "nHash", "type": "box", "x": 420, "y": 226, "w": 200, "h": 44, "label": "Hash", "size": 20}, {"id": "nSeqScanonarticles", "type": "box", "x": 400, "y": 330, "w": 250, "h": 44, "label": "Seq Scan on articles", "size": 20}, {"id": "e1", "type": "arrow", "x": 525, "y": 328, "x2": 520, "y2": 272}, {"id": "e2", "type": "arrow", "x": 520, "y": 224, "x2": 380, "y2": 164}, {"id": "e3", "type": "arrow", "x": 150, "y": 224, "x2": 300, "y2": 164}, {"id": "e4", "type": "arrow", "x": 340, "y": 116, "x2": 340, "y2": 70}], "note": "EXPLAIN이 보여 준 계획을 나무로 그렸어요. 들여쓰기가 깊은 줄일수록 아래 마디이고, **행은 아래에서 위로** 올라가요.", "guess": {"ask": "어느 줄부터 읽어야 할까요?", "choices": ["맨 위 줄", "가장 깊이 들여 쓴 줄"], "answer": ["가장 깊이 들여 쓴 줄"]}}, {"title": "articles 읽기", "add": [{"id": "nSeqScanonarticles", "type": "box", "x": 400, "y": 330, "w": 250, "h": 44, "label": "Seq Scan on articles", "tone": "red", "size": 20}, {"id": "e1", "type": "arrow", "x": 525, "y": 328, "x2": 520, "y2": 272, "tone": "red"}, {"id": "cA", "type": "text", "x": 296, "y": 352, "label": "1,000행", "tone": "red", "size": 18}], "note": "가장 깊은 마디부터 봐요. Seq Scan on articles 마디가 글 표를 처음부터 끝까지 읽어 **1,000행**을 위로 올려요.", "guess": {"ask": "Hash 마디는 이 행들로 무엇을 할까요?", "choices": ["해시 표를 만들어요", "정렬해요", "버려요"], "answer": ["해시 표를 만들어요"]}}, {"title": "Hash", "add": [{"id": "nSeqScanonarticles", "type": "box", "x": 400, "y": 330, "w": 250, "h": 44, "label": "Seq Scan on articles", "tone": "blue", "size": 20}, {"id": "e1", "type": "arrow", "x": 525, "y": 328, "x2": 520, "y2": 272, "tone": "blue"}, {"id": "cA", "type": "text", "x": 296, "y": 352, "label": "1,000행", "tone": "blue", "size": 18}, {"id": "nHash", "type": "box", "x": 420, "y": 226, "w": 200, "h": 44, "label": "Hash · 해시 표 51kB", "tone": "red", "size": 20}], "note": "Hash 마디가 글 1,000행으로 **문서 번호 → 분류** 해시 표를 만들어요. 메모리 51kB에 다 들어갔어요.", "guess": {"ask": "기록 2만 행 중 STAY >= 290을 통과하는 행은?", "choices": ["732", "7,320", "20,000"], "answer": ["732"]}}, {"title": "logs 읽기", "add": [{"id": "nHash", "type": "box", "x": 420, "y": 226, "w": 200, "h": 44, "label": "Hash · 해시 표 51kB", "tone": "blue", "size": 20}, {"id": "nSeqScanonlogs", "type": "box", "x": 30, "y": 226, "w": 240, "h": 44, "label": "Seq Scan on logs", "tone": "red", "size": 20}, {"id": "e3", "type": "arrow", "x": 150, "y": 224, "x2": 300, "y2": 164, "tone": "red"}, {"id": "cL", "type": "text", "x": 30, "y": 296, "label": "실제 732행 · 추정 776", "tone": "red", "size": 18}, {"id": "rL", "type": "text", "x": 30, "y": 326, "label": "버림 19,268", "tone": "gray", "size": 18}], "note": "Seq Scan on logs 마디가 기록 2만 행을 훑으며 조건을 따져요. **19,268행을 버리고 732행**을 올려요. 플래너의 추정은 776행이었어요."}, {"title": "Hash Join", "add": [{"id": "nSeqScanonlogs", "type": "box", "x": 30, "y": 226, "w": 240, "h": 44, "label": "Seq Scan on logs", "tone": "blue", "size": 20}, {"id": "e3", "type": "arrow", "x": 150, "y": 224, "x2": 300, "y2": 164, "tone": "blue"}, {"id": "cL", "type": "text", "x": 30, "y": 296, "label": "실제 732행 · 추정 776", "tone": "blue", "size": 18}, {"id": "e2", "type": "arrow", "x": 520, "y": 224, "x2": 380, "y2": 164, "tone": "blue"}, {"id": "nHashJoin", "type": "box", "x": 225, "y": 118, "w": 230, "h": 44, "label": "Hash Join", "tone": "red", "size": 20}, {"id": "e4", "type": "arrow", "x": 340, "y": 116, "x2": 340, "y2": 70, "tone": "red"}, {"id": "cJ", "type": "text", "x": 468, "y": 140, "label": "732행", "tone": "red", "size": 18}], "note": "Hash Join 마디는 올라온 기록마다 해시 표에서 글을 찾아 분류를 붙여요. 짝이 다 있어서 **732행** 그대로예요.", "guess": {"ask": "HashAggregate가 내는 행 수는?", "choices": ["5", "732", "1,000"], "answer": ["5"]}}, {"title": "HashAggregate", "add": [{"id": "nHashJoin", "type": "box", "x": 225, "y": 118, "w": 230, "h": 44, "label": "Hash Join", "tone": "blue", "size": 20}, {"id": "e4", "type": "arrow", "x": 340, "y": 116, "x2": 340, "y2": 70, "tone": "blue"}, {"id": "cJ", "type": "text", "x": 468, "y": 140, "label": "732행", "tone": "blue", "size": 18}, {"id": "nHashAggregate", "type": "box", "x": 225, "y": 24, "w": 230, "h": 44, "label": "HashAggregate", "tone": "red", "size": 20}, {"id": "cG", "type": "text", "x": 468, "y": 46, "label": "5행", "tone": "red", "size": 18}], "note": "맨 위 HashAggregate 마디가 분류별로 묶어 세요. 분류가 5개라 **5행**이 결과예요."}]}
```
:::

빨강은 지금 읽는 마디, 파랑은 다 읽은 마디예요. 각 마디의 `rows=776` 값은 추정, `actual rows=732` 값은 실제예요. 이번에는 둘이 가까워서 계획이 합리적이었어요. `cost` 값은 플래너가 쓰는 상대 비용 단위이지 밀리초가 아니에요.

SQLite에서 비슷한 모양의 질의(9행짜리 작은 표)를 보면 이래요.

```sql
EXPLAIN QUERY PLAN
SELECT A.CATEGORY, COUNT(*)
FROM VIEW_LOGS V JOIN ARTICLES A ON A.ARTICLE_ID = V.ARTICLE_ID
WHERE V.STAY_SECONDS >= 60
GROUP BY A.CATEGORY;
```

실행 결과 (sqlite3, 표는 [서브쿼리와 EXISTS](/wiki/data-db/subquery-exists)의 것과 같아요)

```text
QUERY PLAN
|--SCAN V
|--SEARCH A USING INTEGER PRIMARY KEY (rowid=?)
`--USE TEMP B-TREE FOR GROUP BY
```

기록 표를 훑으면서(SCAN), 기록마다 글을 기본 키로 찾아가고(SEARCH, 중첩 반복 + 인덱스), 임시 B-트리로 묶어요.

## 이럴 땐 조심해요

- **ANALYZE는 진짜로 실행해요.** PostgreSQL 문서는 `UPDATE`·`DELETE` 문을 분석할 때 `BEGIN; EXPLAIN ANALYZE …; ROLLBACK;` 순서로 감싸라고 안내해요. MySQL 8.4의 EXPLAIN ANALYZE도 문장을 실행하고, 출력은 늘 TREE 형식이에요(MySQL 문서).
- **인덱스가 있어도 안 쓸 수 있어요.** 위 표에 `STAY` 인덱스를 만들고 다시 보니, 2만 행 중 3.7%만 남는 `>= 290` 조건은 `Bitmap Index Scan` 마디로 바뀌었어요. 반면 3분의 2쯤 남는 `>= 100` 조건은 그대로 `Seq Scan` 마디였어요. 많이 남길수록 인덱스를 거치는 게 더 비싸서예요.
- **추정이 크게 틀리면 계획도 틀려요.** 대량 적재 직후처럼 통계가 낡으면, 플래너가 몇 행뿐일 거라 믿고 중첩 반복을 골랐다가 실제로는 수백만 행을 돌기도 해요. 추정과 실제가 열 배 넘게 다르면 통계 갱신(`ANALYZE` 명령)부터 해 봐요.
- **작은 표는 훑는 게 정상이에요.** "Seq Scan = 나쁨"이 아니에요.
- **개발 환경과 운영 환경의 계획은 다를 수 있어요.** 데이터 양과 통계가 다르니까요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**논리적 실행 순서**

FROM → WHERE → GROUP BY → SELECT… 결과의 **뜻**을 정하는 약속이에요. 늘 같아요.
:::
::: col
**실행 계획**

그 뜻을 지키는 **실제 방법**이에요. 데이터 양과 통계에 따라 플래너가 매번 다르게 고를 수 있어요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript로 같은 일을 하면 계획을 **내가** 정해요. 글 배열로 `Map`(해시)을 만들고, 기록 배열에 `filter` 메서드를 걸고(훑기 + 필터), `Map.get` 메서드로 붙이고(해시 조인), 객체로 세요(해시 집계). PostgreSQL이 고른 계획이 바로 이 모양이에요. 다른 점은, 데이터가 바뀌면 플래너는 스스로 다른 방법을 고를 수 있다는 거예요.
:::

## 스스로 확인해 봐요

::: check
위 계획에서 해시 표는 어느 표로 만들었고, 왜 그쪽이 유리할까요?

글 표(1,000행)로 만들었어요. 작은 쪽으로 해시 표를 만들어야 메모리에 들어가고(51kB), 큰 쪽(기록)은 한 번 훑으면서 찾아보기만 하면 돼요.
:::

::: check
`EXPLAIN ANALYZE DELETE FROM LOGS WHERE STAY > 100;` 문장을 운영 DB에서 그냥 실행하면 무슨 일이 생길까요?

ANALYZE는 문장을 실제로 실행하니까 행이 정말 지워져요. 트랜잭션으로 감싸고 ROLLBACK 해야 해요.
:::

::: check
안 보고 다시 해 보기: 그림을 보지 않고 위 계획의 마디 다섯 개를 읽는 순서대로 적고, 각 마디가 위로 올린 행 수를 써 보세요.

Seq Scan on articles 1,000 → Hash 1,000 → Seq Scan on logs 732 → Hash Join 732 → HashAggregate 5 순서예요.
:::
