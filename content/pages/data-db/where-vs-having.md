---
{
  "title": "WHERE와 HAVING",
  "titleEn": "WHERE vs HAVING",
  "summary": "WHERE는 묶기 전에 행을 하나씩, HAVING은 묶은 뒤에 그룹을 하나씩 걸러요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["sql","where","having","group-by"],
  "links": [
    {"to":"data-db/logical-query-order","kind":"builds_on","reason":"논리적 실행 순서에서 WHERE는 GROUP BY 앞, HAVING은 뒤에 있어요. 그 자리 때문에 WHERE는 행을, HAVING은 그룹을 보게 돼요."},
    {"to":"data-db/group-by-aggregation","kind":"builds_on","reason":"HAVING이 거르는 그룹은 GROUP BY가 만들고, 그룹의 성질은 COUNT 같은 집계 함수로만 물을 수 있어요. 그래서 GROUP BY와 집계를 먼저 보면 HAVING이 쉬워요."},
    {"to":"data-db/conditional-aggregation","kind":"contrasts","reason":"WHERE로 모바일 행만 남기면 개수를 하나만 셀 수 있지만, 조건부 집계는 행을 지우지 않고 조건마다 따로 세요. 여러 개수를 한 줄에 내야 할 때 비교해 보세요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — SELECT, HAVING Clause","url":"https://www.postgresql.org/docs/current/sql-select.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — MySQL Handling of GROUP BY","url":"https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"모바일로 두 번 이상 열린 문서는 어느 것일까요?" 이 질문에는 거르기가 두 번 들어 있어요.

- "모바일인가요?"는 **행 하나만 보고** 알 수 있어요.
- "두 번 이상인가요?"는 문서별로 **묶어서 세어 봐야** 알아요.

SQL은 이 둘을 서로 다른 절에 맡겨요. 앞의 것은 `WHERE`, 뒤의 것은 `HAVING`이에요. 둘을 헷갈려서 `WHERE COUNT(*) >= 2`라고 쓰면 오류가 나요.

## 이름부터 알고 가요

- **WHERE 절(WHERE Clause)**: 표의 **행 하나하나**에 조건을 따져서, 참인 행만 다음 단계로 넘겨요. 아직 묶기 전이라 집계 함수를 못 써요.
- **GROUP BY 절(GROUP BY Clause)**: 정한 열의 값이 같은 행끼리 한 **그룹(Group)**으로 묶어요.
- **집계 함수(Aggregate Function)**: 그룹 안의 여러 행을 값 하나로 접어요. `COUNT(*)`는 행 수를 세요.
- **HAVING 절(HAVING Clause)**: GROUP BY가 만든 **그룹 하나하나**에 조건을 따져서, 참인 그룹만 남겨요. 조건에는 집계 함수나 묶는 기준 열을 써요.

택배 분류장을 떠올려 보세요. 컨베이어에서 상자를 하나씩 보고 젖은 상자를 빼는 일이 `WHERE`예요. 동네별로 묶은 뒤 "상자가 두 개 이상인 동네에만 트럭을 보낸다"가 `HAVING`이고요.

## 한 칸씩 따라가 봐요

열람 기록 표 `VIEW_LOGS`의 9행에서 시작해요. `ARTICLE_ID`는 어느 문서를 봤는지, `DEVICE_TYPE`은 어떤 기기로 봤는지예요.

| LOG_ID | ARTICLE_ID | DEVICE_TYPE |
|---|---|---|
| 1 | 1 | MOBILE |
| 2 | 1 | PC |
| 3 | 2 | MOBILE |
| 4 | 3 | PC |
| 5 | 3 | MOBILE |
| 6 | 3 | PC |
| 7 | 2 | PC |
| 8 | 1 | MOBILE |
| 9 | 4 | PC |

질의는 이래요. 거르기가 두 군데 있어요.

```sql
SELECT ARTICLE_ID, COUNT(*) AS MOBILE_VIEWS
FROM VIEW_LOGS
WHERE DEVICE_TYPE = 'MOBILE'   -- ① 행 거르기
GROUP BY ARTICLE_ID            -- ② 문서별로 묶기
HAVING COUNT(*) >= 2           -- ③ 그룹 거르기
ORDER BY ARTICLE_ID;
```

::: sketch
```json
{"caption": "WHERE가 행을 거르고, GROUP BY가 묶고, HAVING이 그룹을 거르는 모습", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "FROM", "add": [{"id": "st0", "type": "box", "x": 16, "y": 30, "w": 128, "h": 40, "label": "FROM", "size": 18}, {"id": "st1", "type": "box", "x": 16, "y": 92, "w": 128, "h": 40, "label": "WHERE", "size": 18}, {"id": "st2", "type": "box", "x": 16, "y": 154, "w": 128, "h": 40, "label": "GROUP BY", "size": 18}, {"id": "st3", "type": "box", "x": 16, "y": 216, "w": 128, "h": 40, "label": "HAVING", "size": 18}, {"id": "st4", "type": "box", "x": 16, "y": 278, "w": 128, "h": 40, "label": "SELECT", "size": 18}, {"id": "cur", "type": "box", "x": 11, "y": 25, "w": 138, "h": 50, "tone": "red"}, {"id": "r1", "type": "box", "x": 176, "y": 20, "w": 270, "h": 30, "label": "#1   문서 1   MOBILE", "size": 18}, {"id": "r2", "type": "box", "x": 176, "y": 56, "w": 270, "h": 30, "label": "#2   문서 1   PC", "size": 18}, {"id": "r3", "type": "box", "x": 176, "y": 92, "w": 270, "h": 30, "label": "#3   문서 2   MOBILE", "size": 18}, {"id": "r4", "type": "box", "x": 176, "y": 128, "w": 270, "h": 30, "label": "#4   문서 3   PC", "size": 18}, {"id": "r5", "type": "box", "x": 176, "y": 164, "w": 270, "h": 30, "label": "#5   문서 3   MOBILE", "size": 18}, {"id": "r6", "type": "box", "x": 176, "y": 200, "w": 270, "h": 30, "label": "#6   문서 3   PC", "size": 18}, {"id": "r7", "type": "box", "x": 176, "y": 236, "w": 270, "h": 30, "label": "#7   문서 2   PC", "size": 18}, {"id": "r8", "type": "box", "x": 176, "y": 272, "w": 270, "h": 30, "label": "#8   문서 1   MOBILE", "size": 18}, {"id": "r9", "type": "box", "x": 176, "y": 308, "w": 270, "h": 30, "label": "#9   문서 4   PC", "size": 18}], "note": "표의 **9행**을 그대로 받아요. 모바일은 #1, #3, #5, #8 네 행이에요.", "guess": {"ask": "WHERE DEVICE_TYPE = 'MOBILE' 뒤에 남는 행은?", "choices": ["3행", "4행", "5행", "9행"], "answer": ["4행"]}}, {"title": "WHERE", "add": [{"id": "cur", "type": "box", "x": 11, "y": 87, "w": 138, "h": 50, "tone": "red"}, {"id": "r2", "type": "box", "x": 176, "y": 56, "w": 270, "h": 30, "label": "#2   문서 1   PC", "tone": "gray", "size": 18}, {"id": "x2", "type": "text", "x": 474, "y": 71, "label": "PC ✕", "tone": "red", "size": 18}, {"id": "r4", "type": "box", "x": 176, "y": 128, "w": 270, "h": 30, "label": "#4   문서 3   PC", "tone": "gray", "size": 18}, {"id": "x4", "type": "text", "x": 474, "y": 143, "label": "PC ✕", "tone": "red", "size": 18}, {"id": "r6", "type": "box", "x": 176, "y": 200, "w": 270, "h": 30, "label": "#6   문서 3   PC", "tone": "gray", "size": 18}, {"id": "x6", "type": "text", "x": 474, "y": 215, "label": "PC ✕", "tone": "red", "size": 18}, {"id": "r7", "type": "box", "x": 176, "y": 236, "w": 270, "h": 30, "label": "#7   문서 2   PC", "tone": "gray", "size": 18}, {"id": "x7", "type": "text", "x": 474, "y": 251, "label": "PC ✕", "tone": "red", "size": 18}, {"id": "r9", "type": "box", "x": 176, "y": 308, "w": 270, "h": 30, "label": "#9   문서 4   PC", "tone": "gray", "size": 18}, {"id": "x9", "type": "text", "x": 474, "y": 323, "label": "PC ✕", "tone": "red", "size": 18}], "note": "행을 **하나씩** 따져요. PC인 5행은 거짓이라 빠지고 4행이 남아요. 아직 그룹이 없어서 여기서는 COUNT(*)를 못 써요.", "guess": {"ask": "문서별로 묶으면 그룹은 몇 개?", "choices": ["2개", "3개", "4개"], "answer": ["3개"]}}, {"title": "GROUP BY", "remove": ["r2", "r4", "r6", "r7", "r9", "x2", "x4", "x6", "x7", "x9"], "add": [{"id": "cur", "type": "box", "x": 11, "y": 149, "w": 138, "h": 50, "tone": "red"}, {"id": "g1", "type": "box", "x": 170, "y": 16, "w": 282, "h": 74, "tone": "blue"}, {"id": "r1", "type": "box", "x": 176, "y": 20, "w": 270, "h": 30, "label": "#1   문서 1   MOBILE", "size": 18}, {"id": "r8", "type": "box", "x": 176, "y": 56, "w": 270, "h": 30, "label": "#8   문서 1   MOBILE", "size": 18}, {"id": "n1", "type": "text", "x": 474, "y": 35, "label": "2행", "tone": "blue", "size": 18}, {"id": "g2", "type": "box", "x": 170, "y": 104, "w": 282, "h": 38, "tone": "blue"}, {"id": "r3", "type": "box", "x": 176, "y": 108, "w": 270, "h": 30, "label": "#3   문서 2   MOBILE", "size": 18}, {"id": "n2", "type": "text", "x": 474, "y": 123, "label": "1행", "tone": "blue", "size": 18}, {"id": "g3", "type": "box", "x": 170, "y": 156, "w": 282, "h": 38, "tone": "blue"}, {"id": "r5", "type": "box", "x": 176, "y": 160, "w": 270, "h": 30, "label": "#5   문서 3   MOBILE", "size": 18}, {"id": "n3", "type": "text", "x": 474, "y": 175, "label": "1행", "tone": "blue", "size": 18}], "note": "같은 문서끼리 묶였어요. 이제 한 덩어리가 **그룹 하나**예요. 문서 1 2행, 문서 2 1행, 문서 3 1행이에요.", "guess": {"ask": "HAVING COUNT(*) >= 2에서 남는 그룹은?", "choices": ["문서 1", "문서 2", "문서 3", "없음"], "answer": ["문서 1"]}}, {"title": "HAVING", "add": [{"id": "cur", "type": "box", "x": 11, "y": 211, "w": 138, "h": 50, "tone": "red"}, {"id": "g2", "type": "box", "x": 170, "y": 104, "w": 282, "h": 38, "tone": "gray"}, {"id": "r3", "type": "box", "x": 176, "y": 108, "w": 270, "h": 30, "label": "#3   문서 2   MOBILE", "tone": "gray", "size": 18}, {"id": "n2", "type": "text", "x": 474, "y": 123, "label": "1 < 2 ✕", "tone": "red", "size": 18}, {"id": "g3", "type": "box", "x": 170, "y": 156, "w": 282, "h": 38, "tone": "gray"}, {"id": "r5", "type": "box", "x": 176, "y": 160, "w": 270, "h": 30, "label": "#5   문서 3   MOBILE", "tone": "gray", "size": 18}, {"id": "n3", "type": "text", "x": 474, "y": 175, "label": "1 < 2 ✕", "tone": "red", "size": 18}], "note": "이번엔 **그룹을 하나씩** 따져요. 문서 2와 문서 3은 1행뿐이라 COUNT(*) >= 2가 거짓이에요. 그룹이 생긴 뒤라 집계 조건을 쓸 수 있어요.", "guess": {"ask": "결과의 MOBILE_VIEWS 값은?", "choices": ["1", "2", "3", "4"], "answer": ["2"]}}, {"title": "SELECT", "remove": ["g1", "n1", "r1", "r8", "g2", "n2", "r3", "g3", "n3", "r5"], "add": [{"id": "cur", "type": "box", "x": 11, "y": 273, "w": 138, "h": 50, "tone": "red"}, {"id": "o1", "type": "box", "x": 176, "y": 20, "w": 270, "h": 40, "label": "문서 1  ·  MOBILE_VIEWS 2", "tone": "blue", "size": 19}], "note": "남은 그룹마다 한 줄씩 내요. 결과는 **문서 1, MOBILE_VIEWS 2** 한 줄이에요."}]}
```
:::

왼쪽 칸은 처리 순서이고, 빨간 테두리가 지금 일하는 절이에요. 회색은 걸러져 빠지는 것, 파란 테두리는 그룹이에요. 그림의 마지막 상태는 실제 실행 결과와 같아요.

실행 결과 (sqlite3, PostgreSQL 17도 같아요)

```text
ARTICLE_ID  MOBILE_VIEWS
----------  ------------
1           2
```

## 왜 이렇게 돼요?

1. `WHERE`가 일할 때는 아직 그룹이 없어요. "이 행이 속한 그룹은 몇 행인가요?"를 물을 수 없으니 집계 함수를 못 써요.
2. `HAVING`이 일할 때는 한 줄이 그룹 하나예요. 그룹 안의 `DEVICE_TYPE`은 여러 값일 수 있어서, 행 하나의 열은 집계로 감싸야 뜻이 정해져요.
3. 묶는 기준 열의 조건(`ARTICLE_ID <> 1`)은 어느 쪽에 써도 결과가 같아요. 그래도 `WHERE`에 두면 묶기 전에 행이 줄어서 일이 적어요.

## 이럴 땐 조심해요

- **WHERE에 집계를 쓰면 오류예요.** `WHERE COUNT(*) >= 2`는 PostgreSQL 17에서 `aggregate functions are not allowed in WHERE`, sqlite3에서 `misuse of aggregate: COUNT()` 오류가 났어요.
- **HAVING에 별칭을 쓰면 데이터베이스마다 달라요.** `HAVING MOBILE_VIEWS >= 2`는 SQLite와 MySQL에서는 되지만 PostgreSQL 17에서는 `column "mobile_views" does not exist` 오류였어요. PostgreSQL은 별칭을 `GROUP BY`와 `ORDER BY`에서만 받아요. 어디서나 통하게 하려면 `HAVING COUNT(*) >= 2`처럼 식을 다시 적어요.
- **HAVING에 묶지 않은 열을 쓰면 뜻이 없어요.** 아래 질의에서 문서 1의 그룹에는 MOBILE, PC, MOBILE이 섞여 있어요. PostgreSQL은 거부하지만, SQLite는 그룹 안 아무 행의 값으로 따져서 **조용히 결과를 내요.** 게다가 `N`은 모바일만 센 값도 아니에요.

```sql
SELECT ARTICLE_ID, COUNT(*) AS N FROM VIEW_LOGS
GROUP BY ARTICLE_ID HAVING DEVICE_TYPE = 'MOBILE';
```

실행 결과 (sqlite3, 그다음 PostgreSQL 17)

```text
ARTICLE_ID  N
----------  -
1           3
2           2
ERROR:  column "view_logs.device_type" must appear in the GROUP BY clause or be used in an aggregate function
LINE 2: GROUP BY ARTICLE_ID HAVING DEVICE_TYPE = 'MOBILE';
                                   ^
```

- **GROUP BY 없는 HAVING**은 표 전체를 그룹 하나로 봐요. `SELECT COUNT(*) FROM VIEW_LOGS HAVING COUNT(*) > 100`은 9행뿐이라 결과가 0행이에요(PostgreSQL 17과 sqlite3에서 확인했어요).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**WHERE**

`GROUP BY` 앞에서 일해요. 행 하나를 받아 참·거짓을 정해요. 집계 함수는 못 써요.
:::
::: col
**HAVING**

`GROUP BY` 뒤에서 일해요. 그룹 하나를 받아 참·거짓을 정해요. `COUNT(*)` 같은 집계를 써요.
:::
::::

::: fold
**JavaScript를 안다면**

둘 다 `filter`지만 받는 것이 달라요. 앞의 `filter`는 행 객체를, 뒤의 `filter`는 그룹(행 배열)을 받아요. 그래서 뒤에서만 `rows.length` 같은 "묶음의 성질"을 물을 수 있어요. `Object.groupBy`는 Node 21부터 있어요.

```javascript
const logs = [[1, 1, "MOBILE"], [2, 1, "PC"], [3, 2, "MOBILE"], [4, 3, "PC"], [5, 3, "MOBILE"],
  [6, 3, "PC"], [7, 2, "PC"], [8, 1, "MOBILE"], [9, 4, "PC"]]
  .map(([id, articleId, device]) => ({ id, articleId, device }));

const mobile = logs.filter(r => r.device === "MOBILE");        // WHERE: 행 하나를 받아요
const groups = Object.groupBy(mobile, r => r.articleId);        // GROUP BY
const kept = Object.entries(groups)
  .filter(([, rows]) => rows.length >= 2)                       // HAVING: 그룹(행 배열)을 받아요
  .map(([articleId, rows]) => ({ articleId, mobileViews: rows.length }));
console.log(kept);
```

실행 결과

```text
[ { articleId: '1', mobileViews: 2 } ]
```
:::

## 스스로 확인해 봐요

::: check
위 질의에서 `WHERE` 줄을 지우고 `HAVING`만 남기면 결과가 어떻게 바뀔까요?

모든 기기를 세게 돼요. 문서 1은 3건, 문서 2는 2건, 문서 3은 3건이라 셋 다 남아요. 문서 4는 1건이라 빠져요. "모바일만"이라는 행 조건이 사라졌기 때문이에요.
:::

::: check
`ARTICLE_ID <> 1`은 `WHERE`와 `HAVING` 중 어디에 쓰는 게 좋을까요? 이유도 말해 보세요.

`WHERE`예요. 결과는 같지만, 묶기 전에 행을 줄여서 `GROUP BY`와 `COUNT`가 할 일이 줄어요.
:::

::: check
안 보고 다시 그려 보기: 9행에서 출발해 `WHERE` 뒤, `GROUP BY` 뒤, `HAVING` 뒤에 무엇이 남는지 적어 보세요.

`WHERE` 뒤에는 모바일 4행(#1, #3, #5, #8)이 남아요. `GROUP BY` 뒤에는 문서 1(#1, #8), 문서 2(#3), 문서 3(#5)의 세 그룹이 돼요. `HAVING` 뒤에는 문서 1 하나만 남아요.
:::
