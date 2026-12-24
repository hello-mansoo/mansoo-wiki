---
{
  "title": "서브쿼리와 EXISTS",
  "titleEn": "Subquery · EXISTS",
  "summary": "질의 안에 질의를 넣어 값·목록·표로 쓰고, EXISTS로 짝이 하나라도 있는지만 물어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sql","subquery","exists"],
  "links": [
    {"to":"data-db/relational-model","kind":"builds_on","reason":"질의 결과가 다시 표라는 관계형 모델의 닫힘 성질 덕분에, 서브쿼리를 값·목록·표 자리에 그대로 넣을 수 있어요."},
    {"to":"data-db/null-three-valued-logic","kind":"builds_on","reason":"NOT IN 서브쿼리의 목록에 NULL이 하나 끼면 3값 논리 때문에 비교가 모두 '모름'이 되어 행이 사라져요. NOT EXISTS가 이 함정을 피해요."},
    {"to":"data-db/joins","kind":"contrasts","reason":"JOIN은 짝마다 행을 만들어 바깥 행이 여러 번 나오지만, EXISTS는 짝이 있는지만 보고 바깥 행을 한 번만 남겨요."},
    {"to":"data-db/cte-recursive","kind":"then","reason":"WITH(CTE)는 서브쿼리에 이름을 붙여 질의 앞으로 뺀 것이라, 서브쿼리가 여러 겹 겹칠 때 위에서 아래로 읽히게 해 줘요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — Subquery Expressions (EXISTS, IN, NOT IN)","url":"https://www.postgresql.org/docs/current/functions-subquery.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Subqueries with EXISTS or NOT EXISTS","url":"https://dev.mysql.com/doc/refman/8.4/en/exists-and-not-exists-subqueries.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Derived Tables","url":"https://dev.mysql.com/doc/refman/8.4/en/derived-tables.html","publisher":"Oracle","kind":"official","accessed":"2026-12-22"},
    {"title":"SQLite — SQL Language Expressions (subqueries)","url":"https://www.sqlite.org/lang_expr.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — EXPLAIN QUERY PLAN","url":"https://www.sqlite.org/eqp.html","publisher":"SQLite","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"평균보다 오래 머문 열람만 보여 줘요"라고 하려면 먼저 평균을 알아야 해요. 평균을 따로 구해 60이라는 숫자를 손으로 적어 넣으면, 데이터가 바뀔 때마다 질의를 고쳐야 하죠.

"열람 기록이 하나도 없는 문서는 뭐예요?"도 비슷해요. JOIN으로 붙이면 기록 수만큼 행이 불어나서 "없음"을 찾기가 번거로워요. 서브쿼리는 필요한 값·목록·표를 **질의 안에서 바로** 만들고, EXISTS는 "짝이 하나라도 있나요?"라는 예/아니오만 물어요.

## 이름부터 알고 가요

- **서브쿼리(Subquery)**: 괄호 안에 넣은 또 하나의 `SELECT` 문이에요. 놓인 자리에 따라 쓰임이 달라요.
  - **스칼라 서브쿼리(Scalar Subquery)**: 1행 1열, 값 하나를 내요. 예: `>= (SELECT AVG(…) FROM …)`.
  - **목록 서브쿼리**: `IN (SELECT …)`처럼 값 여러 개를 내요.
  - **파생 테이블(Derived Table)**: `FROM (SELECT …) AS T`처럼 표 자리에 들어가요.
- **상관 서브쿼리(Correlated Subquery)**: 안쪽 질의가 바깥 질의의 열을 가리켜서, 바깥 행마다 다시 계산되는(뜻으로 보면) 서브쿼리예요.
- **EXISTS / NOT EXISTS**: 서브쿼리가 한 행이라도 내면 참 / 거짓이에요. 무엇을 SELECT하는지는 상관없어서 관례로 숫자 하나만 골라요(`SELECT 1`).
- **세미 조인(Semi-join) / 안티 조인(Anti-join)**: "짝이 있는 왼쪽 행만" / "짝이 없는 왼쪽 행만" 남기는 연산이에요. EXISTS와 NOT EXISTS가 바로 이거예요.

반마다 "우리 반에 결석생이 한 명이라도 있나요?"라고 묻는다고 해 봐요. 한 명만 찾으면 대답은 "네"로 끝나요. 몇 명인지는 세지 않죠. EXISTS가 딱 그래요.

## 한 칸씩 따라가 봐요

도움말 문서 표 `ARTICLES`(문서 1~5)와 열람 기록 표 `VIEW_LOGS`(9건)로 시작해요. 문서 5만 기록이 없어요.

```sql
CREATE TABLE ARTICLES (ARTICLE_ID INTEGER PRIMARY KEY, CATEGORY TEXT);
INSERT INTO ARTICLES VALUES (1,'account'),(2,'account'),(3,'billing'),(4,'notice'),(5,'notice');
CREATE TABLE VIEW_LOGS (LOG_ID INTEGER PRIMARY KEY, ARTICLE_ID INTEGER, DEVICE_TYPE TEXT, STAY_SECONDS INTEGER);
INSERT INTO VIEW_LOGS VALUES (1,1,'MOBILE',90),(2,1,'PC',30),(3,2,'MOBILE',70),(4,3,'PC',20),(5,3,'MOBILE',100),
  (6,3,'PC',50),(7,2,'PC',60),(8,1,'MOBILE',60),(9,4,'PC',60);
```

"기록이 없는 문서"를 NOT EXISTS로 물으면, 바깥 문서마다 안쪽 질의가 기록을 위에서부터 훑어요.

::: sketch
```json
{"caption": "NOT EXISTS가 문서마다 기록을 훑다가 짝을 찾으면 멈추는 모습", "kind": "frames", "width": 680, "height": 380, "frames": [{"title": "처음", "add": [{"id": "ha", "type": "text", "x": 20, "y": 24, "label": "ARTICLES", "size": 18}, {"id": "hl", "type": "text", "x": 400, "y": 22, "label": "VIEW_LOGS", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 50, "w": 170, "h": 40, "label": "문서 1", "size": 20}, {"id": "a2", "type": "box", "x": 20, "y": 110, "w": 170, "h": 40, "label": "문서 2", "size": 20}, {"id": "a3", "type": "box", "x": 20, "y": 170, "w": 170, "h": 40, "label": "문서 3", "size": 20}, {"id": "a4", "type": "box", "x": 20, "y": 230, "w": 170, "h": 40, "label": "문서 4", "size": 20}, {"id": "a5", "type": "box", "x": 20, "y": 290, "w": 170, "h": 40, "label": "문서 5", "size": 20}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · 문서 1", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · 문서 1", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · 문서 2", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · 문서 3", "size": 18}, {"id": "l5", "type": "box", "x": 400, "y": 188, "w": 180, "h": 30, "label": "#5 · 문서 3", "size": 18}, {"id": "l6", "type": "box", "x": 400, "y": 224, "w": 180, "h": 30, "label": "#6 · 문서 3", "size": 18}, {"id": "l7", "type": "box", "x": 400, "y": 260, "w": 180, "h": 30, "label": "#7 · 문서 2", "size": 18}, {"id": "l8", "type": "box", "x": 400, "y": 296, "w": 180, "h": 30, "label": "#8 · 문서 1", "size": 18}, {"id": "l9", "type": "box", "x": 400, "y": 332, "w": 180, "h": 30, "label": "#9 · 문서 4", "size": 18}], "note": "바깥 표의 문서마다 안쪽 질의를 물어요. 질문은 하나예요. **이 문서 번호를 가진 기록이 하나라도 있나요?**", "guess": {"ask": "문서 1의 짝을 찾으려면 기록을 몇 건 봐야 할까요?", "choices": ["1건", "3건", "9건"], "answer": ["1건"]}}, {"title": "문서 1", "add": [{"id": "cur", "type": "box", "x": 14, "y": 44, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · 문서 1", "tone": "blue", "size": 18}, {"id": "ar", "type": "arrow", "x": 194, "y": 70, "x2": 396, "y2": 59, "tone": "blue"}, {"id": "stop", "type": "text", "x": 590, "y": 59, "label": "멈춤", "tone": "blue", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 50, "w": 170, "h": 40, "label": "문서 1  버림", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "본 기록 1건 · 짝 #1", "size": 18}], "note": "첫 기록(#1)이 바로 문서 1의 기록이에요. 하나 찾았으니 **더 보지 않고 멈춰요**. EXISTS가 참이라 NOT EXISTS는 거짓, 문서 1은 버려요."}, {"title": "문서 2", "add": [{"id": "cur", "type": "box", "x": 14, "y": 104, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · 문서 1", "tone": "gray", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · 문서 1", "tone": "gray", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · 문서 2", "tone": "blue", "size": 18}, {"id": "ar", "type": "arrow", "x": 194, "y": 130, "x2": 396, "y2": 131, "tone": "blue"}, {"id": "stop", "type": "text", "x": 590, "y": 131, "label": "멈춤", "tone": "blue", "size": 18}, {"id": "a2", "type": "box", "x": 20, "y": 110, "w": 170, "h": 40, "label": "문서 2  버림", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "본 기록 3건 · 짝 #3", "size": 18}], "note": "문서 2: #3에서 짝을 찾았어요. 그 앞 2건은 다른 문서라 회색이에요. 역시 버려요.", "guess": {"ask": "문서 2는 몇 번 기록에서 멈출까요?", "choices": ["#2", "#3", "#7"], "answer": ["#3"]}}, {"title": "문서 3", "add": [{"id": "cur", "type": "box", "x": 14, "y": 164, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · 문서 1", "tone": "gray", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · 문서 1", "tone": "gray", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · 문서 2", "tone": "gray", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · 문서 3", "tone": "blue", "size": 18}, {"id": "ar", "type": "arrow", "x": 194, "y": 190, "x2": 396, "y2": 167, "tone": "blue"}, {"id": "stop", "type": "text", "x": 590, "y": 167, "label": "멈춤", "tone": "blue", "size": 18}, {"id": "a3", "type": "box", "x": 20, "y": 170, "w": 170, "h": 40, "label": "문서 3  버림", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "본 기록 4건 · 짝 #4", "size": 18}], "note": "문서 3: #4에서 짝을 찾았어요. 그 앞 3건은 다른 문서라 회색이에요. 역시 버려요.", "guess": {"ask": "문서 4는 기록을 몇 건 봐야 할까요?", "choices": ["4건", "6건", "9건"], "answer": ["9건"]}}, {"title": "문서 4", "add": [{"id": "cur", "type": "box", "x": 14, "y": 224, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · 문서 1", "tone": "gray", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · 문서 1", "tone": "gray", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · 문서 2", "tone": "gray", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · 문서 3", "tone": "gray", "size": 18}, {"id": "l5", "type": "box", "x": 400, "y": 188, "w": 180, "h": 30, "label": "#5 · 문서 3", "tone": "gray", "size": 18}, {"id": "l6", "type": "box", "x": 400, "y": 224, "w": 180, "h": 30, "label": "#6 · 문서 3", "tone": "gray", "size": 18}, {"id": "l7", "type": "box", "x": 400, "y": 260, "w": 180, "h": 30, "label": "#7 · 문서 2", "tone": "gray", "size": 18}, {"id": "l8", "type": "box", "x": 400, "y": 296, "w": 180, "h": 30, "label": "#8 · 문서 1", "tone": "gray", "size": 18}, {"id": "l9", "type": "box", "x": 400, "y": 332, "w": 180, "h": 30, "label": "#9 · 문서 4", "tone": "blue", "size": 18}, {"id": "ar", "type": "arrow", "x": 194, "y": 250, "x2": 396, "y2": 347, "tone": "blue"}, {"id": "stop", "type": "text", "x": 590, "y": 347, "label": "멈춤", "tone": "blue", "size": 18}, {"id": "a4", "type": "box", "x": 20, "y": 230, "w": 170, "h": 40, "label": "문서 4  버림", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "본 기록 9건 · 짝 #9", "size": 18}], "note": "문서 4의 기록은 맨 끝 #9 하나뿐이라 **9건을 다 봤어요**. 짝이 있으니 버려요.", "guess": {"ask": "문서 5는 남을까요, 버려질까요?", "choices": ["남김", "버림"], "answer": ["남김"]}}, {"title": "문서 5", "remove": ["ar", "stop"], "add": [{"id": "cur", "type": "box", "x": 14, "y": 284, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · 문서 1", "tone": "gray", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · 문서 1", "tone": "gray", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · 문서 2", "tone": "gray", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · 문서 3", "tone": "gray", "size": 18}, {"id": "l5", "type": "box", "x": 400, "y": 188, "w": 180, "h": 30, "label": "#5 · 문서 3", "tone": "gray", "size": 18}, {"id": "l6", "type": "box", "x": 400, "y": 224, "w": 180, "h": 30, "label": "#6 · 문서 3", "tone": "gray", "size": 18}, {"id": "l7", "type": "box", "x": 400, "y": 260, "w": 180, "h": 30, "label": "#7 · 문서 2", "tone": "gray", "size": 18}, {"id": "l8", "type": "box", "x": 400, "y": 296, "w": 180, "h": 30, "label": "#8 · 문서 1", "tone": "gray", "size": 18}, {"id": "l9", "type": "box", "x": 400, "y": 332, "w": 180, "h": 30, "label": "#9 · 문서 4", "tone": "gray", "size": 18}, {"id": "a5", "type": "box", "x": 20, "y": 290, "w": 170, "h": 40, "label": "문서 5  남김", "tone": "blue", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "본 기록 9건 · 짝 없음", "size": 18}], "note": "문서 5는 9건을 끝까지 봐도 짝이 없어요. EXISTS가 거짓이니 **NOT EXISTS는 참**, 문서 5를 남겨요."}, {"title": "결과", "remove": ["cur"], "add": [{"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · 문서 1", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · 문서 1", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · 문서 2", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · 문서 3", "size": 18}, {"id": "l5", "type": "box", "x": 400, "y": 188, "w": 180, "h": 30, "label": "#5 · 문서 3", "size": 18}, {"id": "l6", "type": "box", "x": 400, "y": 224, "w": 180, "h": 30, "label": "#6 · 문서 3", "size": 18}, {"id": "l7", "type": "box", "x": 400, "y": 260, "w": 180, "h": 30, "label": "#7 · 문서 2", "size": 18}, {"id": "l8", "type": "box", "x": 400, "y": 296, "w": 180, "h": 30, "label": "#8 · 문서 1", "size": 18}, {"id": "l9", "type": "box", "x": 400, "y": 332, "w": 180, "h": 30, "label": "#9 · 문서 4", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 50, "w": 170, "h": 40, "label": "문서 1  버림", "tone": "gray", "size": 20}, {"id": "a2", "type": "box", "x": 20, "y": 110, "w": 170, "h": 40, "label": "문서 2  버림", "tone": "gray", "size": 20}, {"id": "a3", "type": "box", "x": 20, "y": 170, "w": 170, "h": 40, "label": "문서 3  버림", "tone": "gray", "size": 20}, {"id": "a4", "type": "box", "x": 20, "y": 230, "w": 170, "h": 40, "label": "문서 4  버림", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "결과: 문서 5 한 행", "tone": "blue", "size": 18}], "note": "결과는 문서 5 한 행이에요. 문서 1은 기록이 3건이지만 **한 번도 복제되지 않았어요**. 문서마다 참/거짓 하나만 정했으니까요."}]}
```
:::

왼쪽이 바깥 표, 오른쪽이 안쪽 질의가 훑는 기록이에요. 회색은 봤지만 짝이 아닌 기록, 파랑은 찾은 짝이에요. 짝을 찾는 순간 멈춰요.

이제 실제로 돌려 봐요. 스칼라 서브쿼리도 함께 넣었어요. 평균은 (90+30+70+20+100+50+60+60+60) ÷ 9 = 60초예요.

```sql
SELECT LOG_ID, STAY_SECONDS FROM VIEW_LOGS
WHERE STAY_SECONDS >= (SELECT AVG(STAY_SECONDS) FROM VIEW_LOGS)
ORDER BY LOG_ID;
SELECT A.ARTICLE_ID FROM ARTICLES A
WHERE NOT EXISTS (SELECT 1 FROM VIEW_LOGS V WHERE V.ARTICLE_ID = A.ARTICLE_ID);
```

실행 결과 (sqlite3, PostgreSQL 17도 같은 행)

```text
LOG_ID  STAY_SECONDS
------  ------------
1       90
3       70
5       100
7       60
8       60
9       60
ARTICLE_ID
----------
5
```

- 스칼라 서브쿼리는 바깥과 상관없어서 한 번만 계산돼요(60). 비교가 '이상'(`>=`)이라서 딱 60초인 7, 8, 9도 들어가요.
- 상관 서브쿼리는 바깥 문서마다 `A.ARTICLE_ID` 자리에 그 번호를 넣어 다시 물어요. 그림이 바로 그 과정이에요.

## 왜 이렇게 돼요?

1. EXISTS가 묻는 건 "하나라도 있나요?"뿐이에요. 그래서 짝을 **하나 찾으면 답이 정해지고** 더 볼 필요가 없어요.
2. 바깥 행마다 참/거짓 하나만 정해지니, 짝이 세 건인 문서 1도 결과에 한 번만 나와요. JOIN처럼 행이 불어나지 않아요.
3. "바깥 행마다 다시 실행"은 뜻을 이해하는 모델이에요. sqlite3의 실행 계획(`EXPLAIN QUERY PLAN`)은 실제로 문서마다 기록 표를 훑는다(`CORRELATED SCALAR SUBQUERY`)고 보여 줬어요. PostgreSQL 17은 같은 질의를 `Hash Right Anti Join` 한 번으로 바꿨고, 결과는 같았어요.

## 이럴 땐 조심해요

**NOT IN과 NULL.** 문서 번호가 빠진 기록이 하나만 끼어도 NOT IN은 아무것도 돌려주지 않아요. `5 NOT IN (1, 2, 3, 4, NULL)` 식의 뜻은 "5 ≠ 1 그리고 … 그리고 5 ≠ NULL"인데, 마지막이 '모름'이라 전체가 '모름'이 되거든요.

```sql
INSERT INTO VIEW_LOGS VALUES (10, NULL, 'PC', 40);   -- 문서 번호가 빠진 기록
.print '-- NOT IN'
SELECT A.ARTICLE_ID FROM ARTICLES A
WHERE A.ARTICLE_ID NOT IN (SELECT ARTICLE_ID FROM VIEW_LOGS);
.print '-- NOT EXISTS'
SELECT A.ARTICLE_ID FROM ARTICLES A
WHERE NOT EXISTS (SELECT 1 FROM VIEW_LOGS V WHERE V.ARTICLE_ID = A.ARTICLE_ID);
```

실행 결과 (sqlite3, 구분선은 `.print` 명령으로 찍었어요)

```text
-- NOT IN
-- NOT EXISTS
ARTICLE_ID
----------
5
```

PostgreSQL 17에서도 NOT IN은 `(0 rows)`, NOT EXISTS는 5였어요.

- **스칼라 자리에 여러 행**: `(SELECT LOG_ID FROM VIEW_LOGS WHERE ARTICLE_ID = 1)` 서브쿼리는 3행을 내요. PostgreSQL 17은 `more than one row returned by a subquery used as an expression` 오류를 냈고, sqlite3는 **오류 없이 첫 행(1)을 썼어요**. 조용히 틀릴 수 있으니 집계나 `ORDER BY … LIMIT 1` 조합으로 한 행을 보장해요.
- **파생 테이블의 별칭**: MySQL 문서는 `FROM (SELECT …)` 뒤의 별칭이 꼭 있어야 한다고 적어요. PostgreSQL 17과 sqlite3는 별칭 없이도 돌았지만, 늘 붙이는 습관이 어디서나 안전해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**JOIN**

짝마다 행을 하나씩 만들어요. 문서 1은 기록이 3건이라 결과에 3번 나와요. 짝의 열(체류 시간 같은)이 필요할 때 써요.
:::
::: col
**EXISTS**

짝이 있는지만 봐요. 문서 1은 한 번만 나와요. "있나요, 없나요?"만 궁금할 때 써요.
:::
::::

::: fold
**JavaScript를 안다면**

`some` 메서드는 조건에 맞는 원소를 찾자마자 멈추고 참(`true`)을 돌려줘요. EXISTS와 같은 "하나라도 있으면 끝" 규칙이에요. NOT IN에 해당하는 `includes` 메서드는 `null` 값도 그냥 값으로 비교해서 SQL 같은 함정이 없어요.

```javascript
const articles = [1, 2, 3, 4, 5];
const logs = [1, 1, 2, 3, 3, 3, 2, 1, 4, null];   // 기록마다 문서 번호
console.log(articles.filter(a => !logs.some(v => v === a)));
console.log(articles.filter(a => !logs.includes(a)));
```

실행 결과

```text
[ 5 ]
[ 5 ]
```
:::

## 스스로 확인해 봐요

::: check
`NOT IN (SELECT …)` 조건이 0행을 낸 이유를 3값 논리로 설명하고, 고치는 방법 두 가지를 말해 보세요.

목록에 NULL이 있으면 "≠ NULL"이 '모름'이 되어 AND로 이은 전체가 '모름'이 되고, WHERE는 참인 행만 남겨요. `NOT EXISTS` 조건으로 바꾸거나, 서브쿼리에 `WHERE ARTICLE_ID IS NOT NULL` 조건을 넣어요.
:::

::: check
그림에서 문서 4는 기록을 9건 다 봤어요. 기록 #9가 맨 위에 있었다면 몇 건만 보면 될까요?

1건이에요. 짝을 찾는 순간 멈추니까요. 결과는 그대로이고 일하는 양만 달라져요.
:::

::: check
안 보고 다시 써 보기: "열람 기록이 있는 문서"를 EXISTS로 쓰고, 문서 1이 몇 번 나오는지 말해 보세요.

`SELECT A.ARTICLE_ID FROM ARTICLES A WHERE EXISTS (SELECT 1 FROM VIEW_LOGS V WHERE V.ARTICLE_ID = A.ARTICLE_ID);` 결과는 1, 2, 3, 4이고 문서 1은 한 번만 나와요.
:::
