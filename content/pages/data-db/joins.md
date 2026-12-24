---
{
  "title": "JOIN 종류",
  "titleEn": "INNER · OUTER · SELF JOIN",
  "summary": "두 표에서 짝이 맞는 행을 옆으로 붙이고, 짝 없는 행은 버릴지 NULL로 남길지 골라요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sql","join","outer-join"],
  "links": [
    {"to":"data-db/keys","kind":"builds_on","reason":"가장 흔한 JOIN 조건은 '외래 키 값 = 기본 키 값'이에요. 키 관계가 1 대 N이면 JOIN 뒤에 1쪽 행이 N번 복제돼요."},
    {"to":"data-db/null-three-valued-logic","kind":"builds_on","reason":"외부 조인은 짝 없는 쪽을 NULL로 채워요. 그 뒤 WHERE의 비교가 '모름'이 되면서 행이 사라지는 함정이 생겨요."},
    {"to":"data-db/subquery-exists","kind":"then","reason":"짝이 '있는지'만 궁금하면 행을 복제하는 JOIN 대신 EXISTS를 써요. 결과 행 수가 왼쪽 표를 넘지 않아요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"해시 조인은 작은 표의 키로 해시 표를 만들고 큰 표를 한 번 훑으며 짝을 찾아요. 이중 반복 대신 해시 조회를 쓰는 거예요."},
    {"to":"algorithms/two-pointers","kind":"related","reason":"병합 조인은 두 표를 키로 정렬한 뒤 두 포인터를 앞으로만 옮기며 같은 키를 찾아요."}
  ],
  "sources": [
    {"title":"SQLite — SELECT, Determination of input data (FROM clause processing)","url":"https://www.sqlite.org/lang_select.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite Release 3.39.0 — RIGHT and FULL OUTER JOIN","url":"https://www.sqlite.org/releaselog/3_39_0.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — JOIN Clause","url":"https://dev.mysql.com/doc/refman/8.4/en/join.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Table Expressions, Joined Tables","url":"https://www.postgresql.org/docs/current/queries-table-expressions.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"VLOOKUP function","url":"https://support.microsoft.com/en-us/office/vlookup-function-0bbc8083-26fe-4963-8ab8-93a18ad188a1","publisher":"Microsoft","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"분류별 열람 수"를 알고 싶어요. 그런데 열람 기록 표에는 문서 번호만 있고, 분류는 문서 표에 있어요. 어떻게 세면 될까요?

표를 주제별로 나눠 두면 한 화면에 필요한 정보가 여러 표에 흩어져요. 그래서 기록마다 그 문서의 분류를 **옆에 붙이는** 일이 필요해요. 이게 JOIN이에요. 진짜 고민은 짝이 없는 행이에요. 열람이 0인 문서를 결과에 남길지, 지워진 문서를 가리키는 기록을 남길지에 따라 JOIN 종류가 갈려요. 잘못 고르면 숫자가 오류도 없이 조용히 틀려요.

## 이름부터 알고 가요

- **조인(JOIN)**: 두 표의 행을 조건에 맞게 짝지어 옆으로 붙이는 연산이에요.
- **조인 조건(Join Condition)**: 어떤 행끼리 짝인지 정하는 식이에요. 예를 들면 `ON A.ARTICLE_ID = V.ARTICLE_ID`.
- **내부 조인(INNER JOIN)**: 짝이 있는 행 쌍만 남겨요. 그냥 `JOIN`이라고 써도 같아요.
- **왼쪽 외부 조인(LEFT OUTER JOIN)**: 짝 있는 쌍에 더해, 짝 없는 **왼쪽 표의 행**도 오른쪽 칸을 비운 채 남겨요. `RIGHT JOIN`은 방향만 반대예요.
- **완전 외부 조인(FULL OUTER JOIN)**: 양쪽의 짝 없는 행을 모두 남겨요.
- **널(NULL)**: "값이 없어요"라는 표시예요. 외부 조인은 빈칸을 NULL로 채워요.
- **교차 조인(CROSS JOIN)**: 조건 없이 모든 쌍을 만들어요. 3행과 4행이면 12행이에요.
- **셀프 조인(Self Join)**: 같은 표를 이름 두 개로 불러 자기 자신과 붙여요.
- **팬아웃(Fan-out)**: 1 대 N으로 붙이면서 1쪽 행이 N번 복제되는 현상이에요.

단체 사진으로 생각해 보세요. 짝지은 두 사람만 찍으면 INNER, 왼쪽 사람은 짝이 없어도 옆자리를 비우고 찍으면 LEFT, 양쪽 누구든 짝이 없어도 다 찍으면 FULL이에요.

## 처음엔 이렇게 생겼어요

문서 표 `A` 3행과 열람 기록 표 `V` 4행이에요. 문서 3(notice)은 기록이 없어요. 기록 13은 없는 문서 9를 가리켜요. 다른 표의 키를 가리키는 열(외래 키)을 검사하지 않아서 들어간 "고아 행"이에요.

| A.ARTICLE_ID | CATEGORY |
|---|---|
| 1 | account |
| 2 | billing |
| 3 | notice |

| V.LOG_ID | ARTICLE_ID | DEVICE |
|---|---|---|
| 10 | 1 | MOBILE |
| 11 | 1 | PC |
| 12 | 2 | PC |
| 13 | 9 | MOBILE |

## 한 칸씩 따라가 봐요

머릿속 모델은 **이중 반복(Nested Loop)**이에요. **왼쪽 표의 행을 하나씩 꺼내, 오른쪽 표 전체에서 조건이 참인 행을 찾아 쌍을 만들어요.** 짝이 없을 때 어떻게 하느냐가 JOIN의 종류예요. 실제 데이터베이스는 해시나 정렬로 더 빨리 찾지만 결과는 같아요.

::: sketch
```json
{"caption": "이중 반복으로 본 JOIN: 짝 있는 쌍과 짝 없는 행이 어느 JOIN에 남는지", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "처음", "add": [{"id": "ha", "type": "text", "x": 24, "y": 22, "label": "문서 표 A", "size": 18}, {"id": "hv", "type": "text", "x": 380, "y": 22, "label": "기록 표 V", "size": 18}, {"id": "hr", "type": "text", "x": 24, "y": 228, "label": "결과", "size": 18}, {"id": "a1", "type": "box", "x": 24, "y": 50, "w": 170, "h": 36, "label": "1 · account", "size": 20}, {"id": "a2", "type": "box", "x": 24, "y": 96, "w": 170, "h": 36, "label": "2 · billing", "size": 20}, {"id": "a3", "type": "box", "x": 24, "y": 142, "w": 170, "h": 36, "label": "3 · notice", "size": 20}, {"id": "v10", "type": "box", "x": 380, "y": 44, "w": 236, "h": 34, "label": "10 · 문서 1 · MOBILE", "size": 18}, {"id": "v11", "type": "box", "x": 380, "y": 86, "w": 236, "h": 34, "label": "11 · 문서 1 · PC", "size": 18}, {"id": "v12", "type": "box", "x": 380, "y": 128, "w": 236, "h": 34, "label": "12 · 문서 2 · PC", "size": 18}, {"id": "v13", "type": "box", "x": 380, "y": 170, "w": 236, "h": 34, "label": "13 · 문서 9 · MOBILE", "size": 18}], "note": "문서 3(notice)은 기록이 하나도 없어요. 기록 13은 없는 문서 9를 가리켜요. 왼쪽 행을 하나씩 꺼내 오른쪽 전체에서 짝을 찾을 거예요.", "guess": {"ask": "문서 1은 쌍을 몇 개 만들까요?", "choices": ["0개", "1개", "2개", "4개"], "answer": ["2개"]}}, {"title": "문서 1 꺼냄", "add": [{"id": "a1", "type": "box", "x": 24, "y": 50, "w": 170, "h": 36, "label": "1 · account", "tone": "red", "size": 20}, {"id": "p1_10", "type": "line", "x": 194, "y": 68, "x2": 380, "y2": 61, "tone": "blue"}, {"id": "r0", "type": "box", "x": 24, "y": 250, "w": 270, "h": 30, "label": "1 · account · 10", "tone": "blue", "size": 18}, {"id": "t0", "type": "text", "x": 308, "y": 265, "label": "세 JOIN 모두", "tone": "blue", "size": 18}, {"id": "p1_11", "type": "line", "x": 194, "y": 68, "x2": 380, "y2": 103, "tone": "blue"}, {"id": "r1", "type": "box", "x": 24, "y": 284, "w": 270, "h": 30, "label": "1 · account · 11", "tone": "blue", "size": 18}, {"id": "t1", "type": "text", "x": 308, "y": 299, "label": "세 JOIN 모두", "tone": "blue", "size": 18}], "note": "문서 1을 꺼내 기록 4개를 모두 봐요. 기록 10과 11이 맞아서 **쌍 2개**가 생겨요. 문서 1의 행이 두 번 복제됐어요.", "guess": {"ask": "문서 2는 쌍을 몇 개 만들까요?", "choices": ["0개", "1개", "2개"], "answer": ["1개"]}}, {"title": "문서 2 꺼냄", "add": [{"id": "a1", "type": "box", "x": 24, "y": 50, "w": 170, "h": 36, "label": "1 · account", "size": 20}, {"id": "a2", "type": "box", "x": 24, "y": 96, "w": 170, "h": 36, "label": "2 · billing", "tone": "red", "size": 20}, {"id": "p2_12", "type": "line", "x": 194, "y": 114, "x2": 380, "y2": 145, "tone": "blue"}, {"id": "r2", "type": "box", "x": 24, "y": 318, "w": 270, "h": 30, "label": "2 · billing · 12", "tone": "blue", "size": 18}, {"id": "t2", "type": "text", "x": 308, "y": 333, "label": "세 JOIN 모두", "tone": "blue", "size": 18}], "note": "문서 2는 기록 12 하나와 맞아요. 여기까지 세 쌍은 짝이 있으니 **INNER, LEFT, FULL 모두**에 나와요.", "guess": {"ask": "문서 3은 INNER JOIN 결과에 몇 행을 남길까요?", "choices": ["0행", "1행", "2행"], "answer": ["0행"]}}, {"title": "문서 3 꺼냄", "add": [{"id": "a2", "type": "box", "x": 24, "y": 96, "w": 170, "h": 36, "label": "2 · billing", "size": 20}, {"id": "a3", "type": "box", "x": 24, "y": 142, "w": 170, "h": 36, "label": "3 · notice", "tone": "red", "size": 20}, {"id": "r3", "type": "box", "x": 24, "y": 352, "w": 270, "h": 30, "label": "3 · notice · NULL", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t3", "type": "text", "x": 308, "y": 367, "label": "LEFT · FULL", "size": 18}], "note": "문서 3은 짝이 없어요. **INNER는 아무것도 안 남기고**, LEFT와 FULL은 오른쪽 칸을 NULL로 채운 행 하나를 남겨요(노란 줄).", "guess": {"ask": "한 번도 짝이 안 된 기록 13은 어디에 남을까요?", "choices": ["INNER", "LEFT", "FULL"], "answer": ["FULL"]}}, {"title": "남은 기록 13", "add": [{"id": "a3", "type": "box", "x": 24, "y": 142, "w": 170, "h": 36, "label": "3 · notice", "size": 20}, {"id": "v13", "type": "box", "x": 380, "y": 170, "w": 236, "h": 34, "label": "13 · 문서 9 · MOBILE", "tone": "red", "size": 18}, {"id": "r4", "type": "box", "x": 24, "y": 386, "w": 270, "h": 30, "label": "NULL · NULL · 13", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t4", "type": "text", "x": 308, "y": 401, "label": "FULL만", "size": 18}], "note": "왼쪽을 다 돌았는데 기록 13은 한 번도 짝이 되지 않았어요. **FULL JOIN만** 이 행을 왼쪽 칸을 NULL로 채워 남겨요. RIGHT JOIN도 남기고요."}, {"title": "정리", "add": [{"id": "v13", "type": "box", "x": 380, "y": 170, "w": 236, "h": 34, "label": "13 · 문서 9 · MOBILE", "size": 18}, {"id": "c0", "type": "text", "x": 470, "y": 280, "label": "INNER 3행", "size": 22}, {"id": "c1", "type": "text", "x": 470, "y": 326, "label": "LEFT 4행", "size": 22}, {"id": "c2", "type": "text", "x": 470, "y": 372, "label": "FULL 5행", "size": 22}], "note": "짝 있는 쌍만 남기면 INNER **3행**, 짝 없는 왼쪽 행까지 남기면 LEFT **4행**, 양쪽 모두 남기면 FULL **5행**이에요."}]}
```
:::

빨간 테두리는 지금 꺼낸 행, 파란 선은 찾은 짝이에요. 아래 결과 칸의 파란 줄은 짝 있는 쌍이고, 노란 줄은 짝이 없어 빈칸을 NULL로 채운 행이에요. 줄 옆 글씨는 그 줄이 어느 JOIN에 남는지 알려 줘요.

같은 표로 sqlite3에서 세 JOIN을 돌린 실제 결과예요.

```sql
SELECT A.ARTICLE_ID, A.CATEGORY, V.LOG_ID FROM A JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID;
SELECT A.ARTICLE_ID, A.CATEGORY, V.LOG_ID FROM A LEFT JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID;
SELECT A.ARTICLE_ID, A.CATEGORY, V.LOG_ID FROM A FULL JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID;
```

실행 결과 (`sqlite3 -nullvalue NULL`)

```text
ARTICLE_ID  CATEGORY  LOG_ID
----------  --------  ------
1           account   10
1           account   11
2           billing   12
ARTICLE_ID  CATEGORY  LOG_ID
----------  --------  ------
1           account   10
1           account   11
2           billing   12
3           notice    NULL
ARTICLE_ID  CATEGORY  LOG_ID
----------  --------  ------
1           account   10
1           account   11
2           billing   12
3           notice    NULL
NULL        NULL      13
```

## 왜 이렇게 돼요?

1. JOIN 결과의 한 행은 "왼쪽 행 하나와 오른쪽 행 하나의 쌍"이에요.
2. 그래서 짝이 둘이면 쌍도 둘이에요. 1 대 N이면 1쪽이 N번 복제되고, 그 뒤 문서별로 묶은 `COUNT(*)`는 문서 수가 아니라 N쪽 행의 개수가 돼요.
3. 짝이 없으면 쌍을 만들 수 없어요. 그래서 외부 조인은 빈 쪽을 NULL로 채운 가짜 짝을 만들어요. 이 NULL은 "짝이 없었어요"라는 표시예요.
4. 그래서 "없는 것 찾기"는 `LEFT JOIN … WHERE V.LOG_ID IS NULL`이에요. 짝이 없던 왼쪽 행만 오른쪽 키 칸이 NULL이니까요.

::: why
JOIN은 "쌍"을 만드는 연산이에요. 짝이 여럿이면 줄이 늘고, 짝이 없으면 NULL로 빈자리를 채울지 말지만 남아요.
:::

## 이럴 땐 조심해요

**LEFT JOIN 뒤에 WHERE로 오른쪽 표를 거르면 INNER JOIN이 돼요.** 문서별 모바일 열람 수를 0까지 보고 싶은데 조건을 WHERE에 두면, 짝 없는 행의 `V.DEVICE` 칸이 NULL이라 비교가 '모름'이 되고 행이 사라져요. 오른쪽 표의 조건은 `ON`에 둬요.

```sql
SELECT A.ARTICLE_ID, COUNT(V.LOG_ID) AS MOBILE          -- 조건을 WHERE에
FROM A LEFT JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID
WHERE V.DEVICE = 'MOBILE'
GROUP BY A.ARTICLE_ID;
SELECT A.ARTICLE_ID, COUNT(V.LOG_ID) AS MOBILE          -- 조건을 ON에
FROM A LEFT JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID AND V.DEVICE = 'MOBILE'
GROUP BY A.ARTICLE_ID;
```

실행 결과

```text
ARTICLE_ID  MOBILE
----------  ------
1           1
ARTICLE_ID  MOBILE
----------  ------
1           1
2           0
3           0
```

**1 대 N 표 두 개를 한꺼번에 붙이면 개수가 곱해져요(팬아웃).** 문서 1에 기록 2건과 댓글 2건(표 `C`)이 있을 때 셋을 한 번에 붙이면 2 × 2 = 4행이 돼요.

```sql
CREATE TABLE C (COMMENT_ID INTEGER PRIMARY KEY, ARTICLE_ID INTEGER);
INSERT INTO C VALUES (100, 1), (101, 1);
SELECT A.ARTICLE_ID,
       COUNT(V.LOG_ID)              AS LOGS_WRONG,
       COUNT(C.COMMENT_ID)          AS COMMENTS_WRONG,
       COUNT(DISTINCT V.LOG_ID)     AS LOGS,
       COUNT(DISTINCT C.COMMENT_ID) AS COMMENTS
FROM A
LEFT JOIN V ON V.ARTICLE_ID = A.ARTICLE_ID
LEFT JOIN C ON C.ARTICLE_ID = A.ARTICLE_ID
GROUP BY A.ARTICLE_ID;
```

실행 결과

```text
ARTICLE_ID  LOGS_WRONG  COMMENTS_WRONG  LOGS  COMMENTS
----------  ----------  --------------  ----  --------
1           4           4               2     2
2           1           0               1     0
3           0           0               0     0
```

`COUNT(DISTINCT …)`로는 고칠 수 있지만 `SUM`은 이렇게 고칠 수 없어요. 같은 금액이 두 번 더해지니까요. 안전한 방법은 각 표를 먼저 문서별로 집계한 뒤 붙이는 거예요.

**자기 자신과 붙일 때(셀프 조인)도 짝 없는 행을 조심해요.** 직원 표에서 "내 상사의 이름"을 찾으려면 직원 역할 `E`의 `MANAGER_ID` 값을 상사 역할 `M`의 `ID` 값과 맞춰요.

```sql
CREATE TABLE EMP (ID INTEGER PRIMARY KEY, NAME TEXT, MANAGER_ID INTEGER);
INSERT INTO EMP VALUES (1, 'Kim', NULL), (2, 'Lee', 1), (3, 'Park', 1), (4, 'Choi', 2);
SELECT E.NAME AS EMPLOYEE, M.NAME AS MANAGER
FROM EMP E LEFT JOIN EMP M ON E.MANAGER_ID = M.ID
ORDER BY E.ID;
```

실행 결과

```text
EMPLOYEE  MANAGER
--------  -------
Kim       NULL
Lee       Kim
Park      Kim
Choi      Lee
```

Kim은 상사가 없어서, LEFT JOIN이 아니면 결과에서 사라져요.

**데이터베이스마다 지원이 달라요.** MySQL 8.4의 JOIN 문법에는 FULL OUTER JOIN이 없어서 LEFT와 RIGHT 결과를 위아래로 합치는 UNION으로 흉내 내요. SQLite는 3.39.0부터 RIGHT JOIN과 FULL JOIN을 지원해요. PostgreSQL은 모두 지원해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**JOIN: 짝을 옆에 붙여요**

짝마다 한 줄을 만들어요. 짝이 둘이면 줄도 둘이에요. 오른쪽 표의 값(기기, 체류 시간)이 필요할 때 써요.
:::
::: col
**EXISTS: 짝이 있는지만 물어요**

짝이 몇 개든 왼쪽 행은 한 번만 나와요. "열람이 한 번이라도 있는 문서"처럼 있고 없음만 궁금할 때 써요.
:::
::::

엑셀의 VLOOKUP으로 기록마다 분류를 찾아 붙이는 것도 비슷한 일이에요. 다른 점은 VLOOKUP은 칸 하나에 값 하나만 가져와서 짝이 여럿이어도 줄이 늘지 않고, 짝을 못 찾으면 `#N/A` 오류를 보여 줘요. JOIN은 짝마다 줄을 만들고, 짝이 없을 때 행을 버릴지(INNER) NULL로 남길지(OUTER)를 골라요.

::: fold
**JavaScript를 안다면**

LEFT JOIN을 직접 짜면 이래요. 오른쪽 표를 키별로 묶은 `Map`을 먼저 만드는 건 해시 조인과 같은 생각이에요. 짝이 없으면 `[null]`을 넣어 한 줄을 남겨요.

```javascript
const articles = [{ id: 1, category: "account" }, { id: 2, category: "billing" }, { id: 3, category: "notice" }];
const logs = [{ logId: 10, articleId: 1 }, { logId: 11, articleId: 1 }, { logId: 12, articleId: 2 }, { logId: 13, articleId: 9 }];

const byArticle = Map.groupBy(logs, r => r.articleId);
const leftJoin = articles.flatMap(a =>
  (byArticle.get(a.id) ?? [null])
    .map(r => [a.id, a.category, r?.logId ?? null]));
console.log(leftJoin);
```

실행 결과

```text
[
  [ 1, 'account', 10 ],
  [ 1, 'account', 11 ],
  [ 2, 'billing', 12 ],
  [ 3, 'notice', null ]
]
```

SQL에서는 이중 반복, 해시 조인, 병합 조인 중 무엇을 쓸지 데이터베이스가 골라요. 무엇을 골랐는지는 실행 계획에서 볼 수 있어요.
:::

## 스스로 확인해 봐요

::: check
INNER JOIN 결과에서 문서 1이 두 번 나온 이유와, 그 뒤 문서별 `COUNT(*)`가 무엇을 세게 되는지 내 말로 말해 보세요.

문서 1에 기록이 두 개라서 쌍이 두 개 생겼어요. 그래서 문서별로 묶은 `COUNT(*)`는 문서 수가 아니라 그 문서의 열람 기록 수가 돼요.
:::

::: check
"열람 기록이 한 번도 없는 문서"를 찾는 질의를 안 보고 써 보세요. 그림의 어느 줄이 답이 될까요?

`SELECT A.ARTICLE_ID FROM A LEFT JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID WHERE V.LOG_ID IS NULL;` 그림의 노란 줄 "3 · notice · NULL"이 답이에요.
:::

::: check
LEFT JOIN에서 오른쪽 표 조건을 WHERE에 쓰면 왜 INNER JOIN처럼 될까요?

짝 없는 행은 오른쪽 칸이 NULL이에요. 그 칸과의 비교는 '모름'이 되고, WHERE는 참인 행만 남기니까 외부 조인이 살려 둔 행이 다시 사라져요.
:::
