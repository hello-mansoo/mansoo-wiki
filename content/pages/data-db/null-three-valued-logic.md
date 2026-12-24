---
{
  "title": "NULL과 3값 논리",
  "titleEn": "NULL · Three-Valued Logic",
  "summary": "NULL은 값이 아니라 '모름'이라서, 비교 결과에도 참·거짓 말고 '모름'이 생겨요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["null","logic","sql"],
  "links": [
    {"to":"data-db/relational-model","kind":"builds_on","reason":"순수 관계형 모델에는 빈 칸이 없었는데, SQL이 NULL을 더하면서 참·거짓 두 값 논리가 세 값으로 늘었어요."},
    {"to":"data-db/subquery-exists","kind":"applies","reason":"NOT IN 목록에 NULL이 하나라도 있으면 비교가 모두 '모름'이 되어 0행이 나와요. NOT EXISTS가 그 함정을 피하는 방법이에요."},
    {"to":"data-db/joins","kind":"then","reason":"외부 조인은 짝이 없는 쪽 열을 NULL로 채워요. 그래서 조인 뒤의 WHERE와 COUNT는 3값 논리를 따라 움직여요."},
    {"to":"data-db/conditional-aggregation","kind":"then","reason":"ELSE 없는 CASE가 NULL을 내고 COUNT가 NULL을 건너뛰는 성질 덕분에, 조건부 집계의 COUNT(CASE WHEN …)가 맞는 행만 세요."},
    {"to":"javascript/equality-coercion","kind":"contrasts","reason":"JavaScript의 null === null은 true지만 SQL의 NULL = NULL은 '모름'이에요. 오히려 자기 자신과도 같지 않은 NaN이 SQL NULL과 닮았어요."}
  ],
  "sources": [
    {"title":"NULL Handling in SQLite Versus Other Database Engines","url":"https://www.sqlite.org/nulls.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Comparison Functions and Operators","url":"https://www.postgresql.org/docs/current/functions-comparison.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Comparison Functions and Operators (<=>)","url":"https://dev.mysql.com/doc/refman/8.4/en/comparison-operators.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"Three-Valued Logic (Markus Winand)","url":"https://modern-sql.com/concept/three-valued-logic","publisher":"modern-sql.com","kind":"article","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"PC가 아닌 열람을 모두 보여 줘요"라고 물었는데 기록 하나가 조용히 빠진다면 어떨까요? 기기 종류를 기록하지 못한 열람이었어요.

현실 데이터에는 빈 칸이 있어요. 그 빈 칸에 0이나 빈 문자열을 넣으면 "0초 머물렀다" 같은 **틀린 사실**이 돼요. 그래서 SQL은 "모른다"를 뜻하는 NULL을 따로 둬요. 그런데 모르는 값과 비교하면 결과도 모르게 돼요. 이 규칙을 모르면 `WHERE`가 행을 빠뜨려도 알아채지 못해요.

## 이름부터 알고 가요

- **NULL**: 값이 없거나 알 수 없다는 표시예요. 0도, 빈 문자열도 아니에요.
- **3값 논리(Three-Valued Logic)**: 참(TRUE), 거짓(FALSE)에 **모름(UNKNOWN)**을 더한 논리예요. NULL과 비교하면 UNKNOWN이 돼요.
- **IS NULL / IS NOT NULL**: NULL인지 묻는 연산이에요. 결과는 늘 참 아니면 거짓이에요.
- **IS DISTINCT FROM**: NULL끼리는 같다고, NULL과 값은 다르다고 보는 비교예요. MySQL에서는 `<=>`(NULL-safe equal)가 `IS NOT DISTINCT FROM`과 같은 뜻이에요.
- **COALESCE(a, b, …)**: 앞에서부터 처음으로 NULL이 아닌 값을 돌려주는 함수예요.

봉투에 든 시험 점수를 떠올려 보세요. "봉투 속 점수가 80점과 같나요?"라고 물으면 답은 "열어 봐야 알아요"죠. 봉투 두 개를 두고 "둘이 같나요?"라고 물어도 마찬가지예요.

## 한 칸씩 따라가 봐요

표 `T`에 행이 3개 있어요. 3번 행은 기기를 몰라서 NULL이에요. 여기에 `WHERE DEVICE <> 'PC'`를 걸면 어떻게 될까요?

::: sketch
```json
{"caption": "NULL과의 비교가 UNKNOWN이 되고, WHERE가 TRUE만 남기는 모습", "kind": "frames", "width": 680, "height": 330, "frames": [{"title": "처음", "add": [{"id": "q", "type": "text", "x": 20, "y": 30, "label": "SELECT ID FROM T WHERE DEVICE <> 'PC'", "size": 20}, {"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "size": 20}, {"id": "r2", "type": "box", "x": 20, "y": 128, "w": 150, "h": 44, "label": "#2  ·  MOBILE", "size": 20}, {"id": "r3", "type": "box", "x": 20, "y": 186, "w": 150, "h": 44, "label": "#3  ·  NULL", "tone": "yellow", "fill": "hachure", "size": 20}], "note": "행이 3개예요. #3은 기기를 몰라서 NULL이에요. WHERE는 행마다 조건을 따져 볼 거예요.", "guess": {"ask": "#1의 'PC' <> 'PC'는?", "choices": ["TRUE", "FALSE", "UNKNOWN"], "answer": ["FALSE"]}}, {"title": "#1", "add": [{"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "tone": "red", "size": 20}, {"id": "e1", "type": "box", "x": 186, "y": 70, "w": 320, "h": 44, "label": "'PC' <> 'PC'", "size": 20}, {"id": "v1", "type": "box", "x": 522, "y": 70, "w": 138, "h": 44, "label": "FALSE", "tone": "gray", "size": 20}], "note": "'PC'와 'PC'는 같으니 '다르다'는 **거짓(FALSE)**이에요.", "guess": {"ask": "#2의 'MOBILE' <> 'PC'는?", "choices": ["TRUE", "FALSE", "UNKNOWN"], "answer": ["TRUE"]}}, {"title": "#2", "add": [{"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "size": 20}, {"id": "r2", "type": "box", "x": 20, "y": 128, "w": 150, "h": 44, "label": "#2  ·  MOBILE", "tone": "red", "size": 20}, {"id": "e2", "type": "box", "x": 186, "y": 128, "w": 320, "h": 44, "label": "'MOBILE' <> 'PC'", "size": 20}, {"id": "v2", "type": "box", "x": 522, "y": 128, "w": 138, "h": 44, "label": "TRUE", "tone": "blue", "size": 20}], "note": "'MOBILE'은 'PC'와 다르니 **참(TRUE)**이에요.", "guess": {"ask": "#3의 NULL <> 'PC'는?", "choices": ["TRUE", "FALSE", "UNKNOWN"], "answer": ["UNKNOWN"]}}, {"title": "#3", "add": [{"id": "r2", "type": "box", "x": 20, "y": 128, "w": 150, "h": 44, "label": "#2  ·  MOBILE", "size": 20}, {"id": "r3", "type": "box", "x": 20, "y": 186, "w": 150, "h": 44, "label": "#3  ·  NULL", "tone": "red", "size": 20}, {"id": "e3", "type": "box", "x": 186, "y": 186, "w": 320, "h": 44, "label": "NULL <> 'PC'", "size": 20}, {"id": "v3", "type": "box", "x": 522, "y": 186, "w": 138, "h": 44, "label": "UNKNOWN", "tone": "yellow", "fill": "hachure", "size": 20}], "note": "NULL은 무엇인지 몰라요. 'PC'일 수도, 아닐 수도 있죠. 그래서 결과도 **모름(UNKNOWN)**이에요.", "guess": {"ask": "WHERE를 통과하는 행은?", "choices": ["#2만", "#2, #3", "#1, #2, #3"], "answer": ["#2만"]}}, {"title": "WHERE", "add": [{"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "tone": "done", "fill": "solid", "size": 20}, {"id": "r3", "type": "box", "x": 20, "y": 186, "w": 150, "h": 44, "label": "#3  ·  NULL", "tone": "done", "fill": "solid", "size": 20}, {"id": "out", "type": "text", "x": 20, "y": 280, "label": "결과: #2", "tone": "blue", "size": 22}], "note": "WHERE는 **TRUE인 행만** 남겨요. FALSE인 #1도, UNKNOWN인 #3도 버려요. 그래서 'PC가 아닌' #3이 조용히 빠졌어요.", "guess": {"ask": "IS DISTINCT FROM 'PC'로 바꾸면 #3은?", "choices": ["TRUE", "FALSE", "UNKNOWN"], "answer": ["TRUE"]}}, {"title": "IS DISTINCT FROM", "add": [{"id": "q", "type": "text", "x": 20, "y": 30, "label": "SELECT ID FROM T WHERE DEVICE IS DISTINCT FROM 'PC'", "size": 20}, {"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "size": 20}, {"id": "e1", "type": "box", "x": 186, "y": 70, "w": 320, "h": 44, "label": "'PC' IS DISTINCT FROM 'PC'", "size": 18}, {"id": "r2", "type": "box", "x": 20, "y": 128, "w": 150, "h": 44, "label": "#2  ·  MOBILE", "size": 20}, {"id": "e2", "type": "box", "x": 186, "y": 128, "w": 320, "h": 44, "label": "'MOBILE' IS DISTINCT FROM 'PC'", "size": 18}, {"id": "r3", "type": "box", "x": 20, "y": 186, "w": 150, "h": 44, "label": "#3  ·  NULL", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "e3", "type": "box", "x": 186, "y": 186, "w": 320, "h": 44, "label": "NULL IS DISTINCT FROM 'PC'", "size": 18}, {"id": "v3", "type": "box", "x": 522, "y": 186, "w": 138, "h": 44, "label": "TRUE", "tone": "blue", "size": 20}, {"id": "out", "type": "text", "x": 20, "y": 280, "label": "결과: #2, #3", "tone": "blue", "size": 22}], "note": "IS DISTINCT FROM은 NULL도 하나의 값처럼 비교해서 **모름을 만들지 않아요**. NULL은 'PC'와 다르니 #3이 TRUE가 되고, 결과는 #2, #3이에요."}]}
```
:::

가운데 칸은 행마다 따진 비교식, 오른쪽 칸은 그 결과예요. 파랑은 참, 회색은 거짓, 노랑은 모름이에요. `WHERE`는 **참인 행만** 남기고, 버린 행은 옅게 칠했어요.

sqlite3로 확인해 봐요. NULL이 눈에 보이도록 `sqlite3 -nullvalue NULL`로 돌렸고, sqlite3는 참을 1, 거짓을 0으로 보여 줘요.

```sql
CREATE TABLE T (ID INTEGER, DEVICE TEXT);
INSERT INTO T VALUES (1, 'PC'), (2, 'MOBILE'), (3, NULL);
SELECT ID, DEVICE <> 'PC' AS TEST FROM T;           -- 행마다 비교 결과
SELECT ID FROM T WHERE DEVICE <> 'PC';              -- 참만 남아요
SELECT ID FROM T WHERE DEVICE IS DISTINCT FROM 'PC';
SELECT COUNT(*) AS ALL_ROWS, COUNT(DEVICE) AS NON_NULL FROM T;
```

실행 결과 (sqlite3)

```text
ID  TEST
--  ----
1   0
2   1
3   NULL
ID
--
2
ID
--
2
3
ALL_ROWS  NON_NULL
--------  --------
3         2
```

`COUNT(*)`는 행을 세고, `COUNT(열)`은 NULL이 아닌 값만 세요. `SUM`, `AVG`도 NULL을 건너뛰어서 `AVG`의 분모가 줄어요.

## 왜 이렇게 돼요?

"모름"은 "참일 수도, 거짓일 수도 있다"는 뜻이에요. 두 경우를 다 넣어 봐서 결과가 같으면 결과가 정해지고, 다르면 결과도 모름이에요.

| 식 | 결과 | 이유 |
|---|---|---|
| `NULL = NULL` | 모름 | 두 값을 모르니 같은지도 몰라요 |
| `NULL AND 거짓` | 거짓 | 모름이 무엇이든 거짓 |
| `NULL OR 참` | 참 | 모름이 무엇이든 참 |
| `NULL AND 참` | 모름 | 모름이 참이면 참, 거짓이면 거짓 |
| `2 NOT IN (1, NULL)` | 모름 | `2 <> 1` 참 AND `2 <> NULL` 모름 |

```sql
SELECT NULL = NULL        AS EQ,
       NULL IS NULL       AS IS_NULL,
       NULL AND 0         AS AND_FALSE,
       NULL OR 1          AS OR_TRUE,
       2 NOT IN (1, NULL) AS NOT_IN,
       COALESCE(NULL, 0)  AS FILLED;
```

실행 결과 (sqlite3)

```text
EQ    IS_NULL  AND_FALSE  OR_TRUE  NOT_IN  FILLED
----  -------  ---------  -------  ------  ------
NULL  1        0          1        NULL    0
```

## 이럴 땐 조심해요

- **PostgreSQL은 참·거짓 타입이 엄격해요.** 위 질의를 PostgreSQL 17에서 돌리면 `argument of AND must be type boolean, not type integer` 오류가 나요. `0`, `1` 대신 `FALSE`, `TRUE`를 쓰면 같은 결과(모름, 참, 거짓, 참, 모름, 0)가 나와요.
- **NOT IN과 서브쿼리**: 위 표 `T`에서 `ID NOT IN (SELECT ID FROM BLOCKED)`를 했는데 `BLOCKED`에 1과 NULL이 있으면, sqlite3와 PostgreSQL 17 모두 **0행**이었어요. 같은 뜻의 `NOT EXISTS`는 2행(2, 3)을 돌려줬어요.
- **정렬 위치가 달라요.** `ORDER BY DEVICE`에서 sqlite3는 NULL을 맨 앞(3, 2, 1)에, PostgreSQL 17은 맨 뒤(2, 1, 3)에 뒀어요. 지원하는 데이터베이스에서는 `NULLS FIRST`나 `NULLS LAST`를 적어요.
- **UNIQUE 열**: NULL끼리는 같지 않아서 NULL이 여러 개 들어가요. sqlite3와 PostgreSQL 17 모두 NULL 두 개는 받고 같은 이메일 두 개는 거부했어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**0이나 빈 문자열**

진짜 값이에요. `0 = 0`은 참이고, 합계와 평균에도 들어가요.
:::
::: col
**NULL**

값이 없다는 표시예요. `NULL = NULL`도 모름이고, `SUM`과 `AVG`는 건너뛰어요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript의 `null`은 그냥 값이라 자기 자신과 같아요. SQL NULL과 닮은 건 오히려 `NaN`이에요. 자기 자신과도 같지 않아서 전용 검사 함수가 필요하죠. `??`는 `COALESCE`와 같은 역할이에요.

```javascript
console.log(null === null, NaN === NaN, Number.isNaN(NaN), null ?? 0);
```

실행 결과

```text
true false true 0
```
:::

## 스스로 확인해 봐요

::: check
`WHERE DEVICE <> 'PC'`가 NULL 행을 빠뜨리는 이유를 3값 논리로 설명하고, 고치는 방법 두 가지를 말해 보세요.

NULL과 비교하면 모름이 되고, `WHERE`는 참만 남겨요. `OR DEVICE IS NULL`을 더하거나 `IS DISTINCT FROM 'PC'`(MySQL은 `NOT (DEVICE <=> 'PC')`)로 써요.
:::

::: check
`NULL OR 1`은 참인데 `NULL AND 1`은 모름인 이유는 무엇일까요?

OR는 한쪽이 참이면 다른 쪽과 상관없이 참이에요. AND는 다른 쪽(모름)이 참이냐 거짓이냐에 따라 결과가 달라져서 정할 수 없어요.
:::

::: check
안 보고 다시 해 보기: 표 `T`에 `WHERE DEVICE = 'PC' OR DEVICE <> 'PC'`를 걸면 몇 행이 남을까요?

#1과 #2, 2행만 남아요. 3번 행은 모름 OR 모름이라 모름이고, `WHERE`를 통과하지 못해요. "참 아니면 거짓"이 늘 성립하지는 않는다는 뜻이에요.
:::
