---
{
  "title": "조건부 집계",
  "titleEn": "CASE WHEN · Conditional Aggregation",
  "summary": "집계 함수 안에 CASE WHEN을 넣어, 한 번 묶은 그룹에서 조건별 개수를 나란히 세요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sql","case-when","aggregate","pivot"],
  "links": [
    {"to":"data-db/group-by-aggregation","kind":"builds_on","reason":"조건부 집계는 GROUP BY가 만든 그룹 위에서 SUM과 COUNT가 무엇을 더할지만 행마다 바꾼 거예요. GROUP BY와 집계를 먼저 보면 바로 이어져요."},
    {"to":"data-db/null-three-valued-logic","kind":"builds_on","reason":"ELSE 없는 CASE는 조건이 거짓일 때 NULL을 내고 COUNT는 NULL을 건너뛰어요. NULL 규칙을 알면 COUNT(CASE …)가 맞는 행만 세는 이유가 보여요."},
    {"to":"data-db/where-vs-having","kind":"contrasts","reason":"WHERE는 행을 지워서 개수를 하나만 세게 하지만, CASE WHEN은 행을 남긴 채 조건마다 1과 0을 매겨 여러 개수를 한 번에 세요."},
    {"to":"javascript/array-methods","kind":"related","reason":"JavaScript reduce 안에서 조건이 맞을 때만 1을 더하는 코드가 SUM(CASE WHEN … THEN 1 ELSE 0 END)와 똑같이 누적해요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — Conditional Expressions (CASE)","url":"https://www.postgresql.org/docs/current/functions-conditional.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Aggregate Expressions (FILTER clause)","url":"https://www.postgresql.org/docs/current/sql-expressions.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Aggregate Function Descriptions","url":"https://dev.mysql.com/doc/refman/8.4/en/aggregate-functions.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite Release 3.30.0 — FILTER clause on aggregate functions","url":"https://www.sqlite.org/releaselog/3_30_0.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"문서마다 전체 열람 수와 그중 모바일 열람 수를 한 줄에 나란히 볼 수 있을까요?" `WHERE DEVICE_TYPE = 'MOBILE'`로 거르면 모바일 수는 나오지만 전체 수가 사라져요. 질의를 두 번 돌려 붙이면 길고 느리고요.

조건부 집계는 **행을 지우지 않아요.** 행마다 "조건에 맞으면 1, 아니면 0"을 매겨 더해요. 그래서 한 번 묶은 그룹에서 조건 개수만큼 열을 나란히 셀 수 있어요.

## 이름부터 알고 가요

- **CASE 식(CASE Expression)**: SQL의 "만약 ~라면"이에요. `CASE WHEN 조건 THEN 값 … ELSE 값 END`라고 써요. 위에서부터 처음 참인 조건의 값을 내고, 맞는 게 없으면 ELSE 값을 내요. **ELSE가 없으면 NULL(값 없음)**을 내요.
- **조건부 집계(Conditional Aggregation)**: 집계 함수 안에 CASE를 넣어서 조건에 맞는 행만 세거나 더하는 방법이에요.
- **FILTER 절(FILTER Clause)**: `COUNT(*) FILTER (WHERE 조건)`처럼 쓰는 표준 문법이에요. 같은 일을 해요. PostgreSQL과 SQLite(3.30.0부터)는 지원하고, MySQL 8.4 집계 함수 문서에는 이 절이 없어요.
- **피벗(Pivot)**: 행으로 흩어진 값(PC, MOBILE)을 열로 펼친 표예요.

출석부를 떠올려 보세요. 이름 옆에 "왔으면 1, 안 왔으면 0"을 적고 세로로 더하면 출석 수가 나오죠. 같은 출석부에 "지각이면 1" 칸을 하나 더 두면 지각 수도 함께 나와요.

## 한 칸씩 따라가 봐요

문서 1의 열람 기록은 3건이에요. 1번 MOBILE, 2번 PC, 8번 MOBILE이죠. CASE가 행마다 값을 하나 매기고, 집계 함수가 그 값을 접어요.

::: sketch
```json
{"caption": "CASE가 행마다 1·0·NULL을 매기고 SUM·COUNT가 접는 모습 (문서 1)", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "처음", "add": [{"id": "h0", "type": "text", "x": 20, "y": 34, "label": "문서 1의 행", "tone": "mute", "size": 18}, {"id": "h1", "type": "text", "x": 236, "y": 22, "label": "THEN 1 ELSE 0", "size": 18}, {"id": "h2", "type": "text", "x": 430, "y": 22, "label": "THEN 1 (ELSE 없음)", "size": 18}, {"id": "h1b", "type": "text", "x": 236, "y": 46, "label": "→ SUM", "tone": "mute", "size": 18}, {"id": "h2b", "type": "text", "x": 430, "y": 46, "label": "→ COUNT", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 20, "y": 74, "w": 190, "h": 40, "label": "#1  MOBILE", "size": 20}, {"id": "r2", "type": "box", "x": 20, "y": 124, "w": 190, "h": 40, "label": "#2  PC", "size": 20}, {"id": "r8", "type": "box", "x": 20, "y": 174, "w": 190, "h": 40, "label": "#8  MOBILE", "size": 20}, {"id": "a1", "type": "box", "x": 236, "y": 74, "w": 170, "h": 40, "tone": "gray"}, {"id": "a2", "type": "box", "x": 236, "y": 124, "w": 170, "h": 40, "tone": "gray"}, {"id": "a8", "type": "box", "x": 236, "y": 174, "w": 170, "h": 40, "tone": "gray"}, {"id": "b1", "type": "box", "x": 430, "y": 74, "w": 190, "h": 40, "tone": "gray"}, {"id": "b2", "type": "box", "x": 430, "y": 124, "w": 190, "h": 40, "tone": "gray"}, {"id": "b8", "type": "box", "x": 430, "y": 174, "w": 190, "h": 40, "tone": "gray"}], "note": "문서 1의 세 행이 있어요. 두 CASE 칸은 아직 비어 있어요. 조건은 둘 다 DEVICE_TYPE = 'MOBILE'이고, 다른 건 ELSE뿐이에요.", "guess": {"ask": "#1(MOBILE)의 두 칸 값은?", "choices": ["1 / 1", "1 / NULL", "0 / NULL"], "answer": ["1 / 1"]}}, {"title": "#1", "add": [{"id": "r1", "type": "box", "x": 20, "y": 74, "w": 190, "h": 40, "label": "#1  MOBILE", "tone": "red", "size": 20}, {"id": "a1", "type": "box", "x": 236, "y": 74, "w": 170, "h": 40, "label": "1", "tone": "blue", "size": 20}, {"id": "b1", "type": "box", "x": 430, "y": 74, "w": 190, "h": 40, "label": "1", "tone": "blue", "size": 20}], "note": "MOBILE이라 조건이 참이에요. 두 CASE 모두 THEN 값 **1**을 내요.", "guess": {"ask": "#2(PC)의 두 칸 값은?", "choices": ["0 / 0", "0 / NULL", "NULL / NULL"], "answer": ["0 / NULL"]}}, {"title": "#2", "add": [{"id": "r1", "type": "box", "x": 20, "y": 74, "w": 190, "h": 40, "label": "#1  MOBILE", "size": 20}, {"id": "r2", "type": "box", "x": 20, "y": 124, "w": 190, "h": 40, "label": "#2  PC", "tone": "red", "size": 20}, {"id": "a2", "type": "box", "x": 236, "y": 124, "w": 170, "h": 40, "label": "0", "tone": "blue", "size": 20}, {"id": "b2", "type": "box", "x": 430, "y": 124, "w": 190, "h": 40, "label": "NULL", "tone": "yellow", "fill": "hachure", "size": 20}], "note": "PC라 조건이 거짓이에요. 가운데는 ELSE 값 **0**을, 오른쪽은 ELSE가 없어서 **NULL**을 내요."}, {"title": "#8", "add": [{"id": "r2", "type": "box", "x": 20, "y": 124, "w": 190, "h": 40, "label": "#2  PC", "size": 20}, {"id": "r8", "type": "box", "x": 20, "y": 174, "w": 190, "h": 40, "label": "#8  MOBILE", "tone": "red", "size": 20}, {"id": "a8", "type": "box", "x": 236, "y": 174, "w": 170, "h": 40, "label": "1", "tone": "blue", "size": 20}, {"id": "b8", "type": "box", "x": 430, "y": 174, "w": 190, "h": 40, "label": "1", "tone": "blue", "size": 20}], "note": "#8도 MOBILE이라 두 칸 모두 1이에요. 행은 하나도 지우지 않았어요. 값만 매겼죠.", "guess": {"ask": "가운데 칸을 SUM 하면?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "SUM과 COUNT", "add": [{"id": "r8", "type": "box", "x": 20, "y": 174, "w": 190, "h": 40, "label": "#8  MOBILE", "size": 20}, {"id": "ag0", "type": "text", "x": 20, "y": 258, "label": "집계", "tone": "mute", "size": 18}, {"id": "s1", "type": "box", "x": 236, "y": 238, "w": 170, "h": 40, "label": "SUM = 2", "tone": "blue", "size": 20}, {"id": "s2", "type": "box", "x": 430, "y": 238, "w": 190, "h": 40, "label": "COUNT = 2", "tone": "blue", "size": 20}], "note": "가운데는 1 + 0 + 1 = **2**이에요. 오른쪽은 COUNT가 NULL을 건너뛰어 **2**예요. 둘 다 모바일 수가 맞아요.", "guess": {"ask": "가운데 칸에 COUNT를 쓰면?", "choices": ["0", "2", "3"], "answer": ["3"]}}, {"title": "흔한 실수", "add": [{"id": "bg0", "type": "text", "x": 20, "y": 316, "label": "실수", "tone": "red", "size": 18}, {"id": "bug", "type": "box", "x": 236, "y": 296, "w": 170, "h": 40, "label": "COUNT = 3", "tone": "red", "size": 20}, {"id": "bug2", "type": "text", "x": 430, "y": 316, "label": "= 전체 행 수", "tone": "red", "size": 18}], "note": "COUNT는 NULL이 아닌 값을 모두 세요. 0도 값이라 **3**, 곧 전체 행 수가 돼요. 문서 2·3·4도 각각 2·3·1로 행 수와 같아요. 그래서 SUM에는 ELSE 0, COUNT에는 ELSE 없음이에요."}]}
```
:::

가운데 칸은 `ELSE 0`을 쓴 CASE, 오른쪽 칸은 ELSE를 뺀 CASE예요. 노란 칸이 NULL이에요. 마지막 그림의 빨간 숫자가 흔한 실수예요.

문서마다 같은 계산을 네 가지로 써 봤어요. 마지막 열 `M_BUG`가 그 실수예요.

```sql
SELECT ARTICLE_ID,
       COUNT(*)                                                  AS VIEWS,
       SUM(CASE WHEN DEVICE_TYPE = 'MOBILE' THEN 1 ELSE 0 END)   AS M_SUM,
       COUNT(CASE WHEN DEVICE_TYPE = 'MOBILE' THEN 1 END)        AS M_COUNT,
       COUNT(*) FILTER (WHERE DEVICE_TYPE = 'MOBILE')            AS M_FILTER,
       COUNT(CASE WHEN DEVICE_TYPE = 'MOBILE' THEN 1 ELSE 0 END) AS M_BUG
FROM VIEW_LOGS
GROUP BY ARTICLE_ID
ORDER BY ARTICLE_ID;
```

실행 결과 (sqlite3, PostgreSQL 17도 같은 숫자예요)

```text
ARTICLE_ID  VIEWS  M_SUM  M_COUNT  M_FILTER  M_BUG
----------  -----  -----  -------  --------  -----
1           3      2      2        2         3
2           2      1      1        1         2
3           3      1      1        1         3
4           1      0      0        0         1
```

`M_BUG` 열은 `VIEWS` 열과 똑같아요. `COUNT`는 NULL이 아닌 값을 모두 세는데, 0도 NULL이 아니거든요. 그래서 **SUM에는 ELSE 0, COUNT에는 ELSE 없음**으로 짝을 맞춰요.

조건마다 열을 하나씩 두면 피벗도 한 번에 나와요. 아래 `FOCUS`는 전체 평균(60초) 이상 머문 열람 수예요. 전체 평균은 그룹과 상관없어야 해서, 묶기 전 표 전체에서 서브쿼리로 구해요.

```sql
SELECT A.CATEGORY,
       SUM(CASE WHEN V.DEVICE_TYPE = 'PC'     THEN 1 ELSE 0 END) AS PC,
       SUM(CASE WHEN V.DEVICE_TYPE = 'MOBILE' THEN 1 ELSE 0 END) AS MOBILE,
       SUM(CASE WHEN V.STAY_SECONDS >= (SELECT AVG(STAY_SECONDS) FROM VIEW_LOGS)
                THEN 1 ELSE 0 END)                               AS FOCUS
FROM ARTICLES A JOIN VIEW_LOGS V ON A.ARTICLE_ID = V.ARTICLE_ID
GROUP BY A.CATEGORY
ORDER BY A.CATEGORY;
```

실행 결과 (sqlite3)

```text
CATEGORY  PC  MOBILE  FOCUS
--------  --  ------  -----
account   2   3       4
billing   2   1       1
notice    1   0       1
```

## 왜 이렇게 돼요?

1. 집계 함수는 "그룹의 모든 행을 접는다"는 일만 해요. 무엇을 접을지는 괄호 안의 식이 행마다 정해요.
2. 그래서 그 식을 조건에 따라 1과 0(또는 1과 NULL)으로 바꾸면 조건에 맞는 개수가 돼요.
3. 행을 지우지 않으니 같은 그룹에서 여러 조건을 따로따로 셀 수 있어요. `WHERE`는 모든 열에 같은 거르기를 적용해서 조건을 하나밖에 못 써요.

## 이럴 땐 조심해요

- **참·거짓을 바로 더하면 데이터베이스마다 달라요.** `SUM(DEVICE_TYPE = 'MOBILE')`은 sqlite3에서 2, 1, 1, 0이 나왔지만, PostgreSQL 17은 `function sum(boolean) does not exist` 오류였어요. 어디서나 통하는 건 `SUM(CASE …)`이에요.
- **비율은 정수 나눗셈에 걸려요.** `2 * 100 / 3`은 sqlite3와 PostgreSQL 17 모두 66이었어요. `* 100.0`처럼 소수를 섞거나, 비교만 할 거면 `MOBILE * 2 >= VIEWS`처럼 곱셈으로 바꿔요.
- **CASE는 위의 조건이 이겨요.** `WHEN STAY >= 60 THEN '보통' WHEN STAY >= 120 THEN '길게'`라고 쓰면 130초도 '보통'이 돼서 '길게'는 영영 안 나와요. 좁은 조건을 위에 써요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**WHERE로 거르기**

행을 지워요. 모바일 수는 나오지만 전체 수가 사라져요. 개수는 하나만 셀 수 있어요.
:::
::: col
**CASE로 세기**

행을 남기고 1과 0만 매겨요. 전체 수, 모바일 수, 오래 머문 수를 한 줄에 나란히 세요.
:::
::::

::: fold
**JavaScript를 안다면**

삼항 연산자 `? 1 : 0`이 `CASE WHEN … THEN 1 ELSE 0 END`이고, `reduce`의 누적 덧셈이 `SUM`이에요. JavaScript는 `true + 0`이 1이 되지만, SQL은 데이터베이스마다 달라서 CASE로 적어 줘요.

```javascript
const devices = ["MOBILE", "PC", "MOBILE"];                  // 문서 1의 기록 3건
const mobile = devices.reduce((n, d) => n + (d === "MOBILE" ? 1 : 0), 0);
console.log(mobile, true + 0);
```

실행 결과

```text
2 1
```
:::

## 스스로 확인해 봐요

::: check
`COUNT(CASE WHEN … THEN 1 ELSE 0 END)`가 전체 행 수를 내는 이유를 NULL로 설명해 보세요.

`COUNT`는 NULL이 아닌 값을 세요. `ELSE 0`을 쓰면 조건이 거짓인 행도 0이라는 값을 가져서 모두 세어져요. `COUNT`와 쓸 때는 ELSE를 빼서 거짓인 행을 NULL로 만들어야 해요.
:::

::: check
분류별로 "PC 수, 모바일 수, 60초 이상 머문 모바일 수"를 한 질의로 내 보세요. 세 번째 열의 조건은 어떻게 쓸까요?

`SUM(CASE WHEN V.DEVICE_TYPE = 'MOBILE' AND V.STAY_SECONDS >= 60 THEN 1 ELSE 0 END)`예요. 두 조건을 AND로 이어 CASE 하나에 넣어요.
:::

::: check
안 보고 다시 그려 보기: 문서 3의 기록(4번 PC, 5번 MOBILE, 6번 PC)으로 두 CASE 칸을 채우고 `SUM`과 `COUNT`를 내 보세요.

`ELSE 0` 칸은 0, 1, 0이라 `SUM`은 1이에요. ELSE 없는 칸은 NULL, 1, NULL이라 `COUNT`도 1이에요. 같은 칸에 `COUNT`를 쓰면 3이 돼요.
:::
