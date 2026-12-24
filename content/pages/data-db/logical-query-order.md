---
{
  "title": "논리적 실행 순서",
  "titleEn": "Logical Query Processing Order",
  "summary": "SQL은 쓴 순서가 아니라 FROM부터 ORDER BY까지 정해진 순서로 표를 바꿔 가요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sql","select","query-order"],
  "links": [
    {"to":"data-db/relational-model","kind":"builds_on","reason":"절마다 표를 받아 표를 내는 관계 연산이라서, 앞 절이 낸 표가 곧 다음 절의 입력이 돼요."},
    {"to":"data-db/where-vs-having","kind":"then","reason":"WHERE는 묶기 전의 행을, HAVING은 묶은 뒤의 그룹을 걸러요. 둘의 차이는 이 순서에서 GROUP BY 앞이냐 뒤냐로 정해져요."},
    {"to":"data-db/window-functions","kind":"then","reason":"윈도 함수는 HAVING 뒤 SELECT 단계에서 계산돼요. 그래서 그 결과로 거르려면 질의를 한 겹 감싸야 해요."},
    {"to":"data-db/explain","kind":"contrasts","reason":"논리 순서는 결과의 뜻을 정하고, 실행 계획은 같은 결과를 내는 실제 방법이에요. 결과가 같으면 옵티마이저가 순서를 바꿔요."},
    {"to":"javascript/array-methods","kind":"related","reason":"flatMap → filter → groupBy → filter → map → sort로 잇는 배열 사슬이 SQL 절의 처리 순서와 한 줄씩 맞아요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — SELECT, Description (processing steps) and SELECT List","url":"https://www.postgresql.org/docs/current/sql-select.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-22"},
    {"title":"PostgreSQL Documentation — 7.5 Sorting Rows (ORDER BY)","url":"https://www.postgresql.org/docs/current/queries-order.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-22"},
    {"title":"PostgreSQL Documentation — 7.2.5 Window Function Processing","url":"https://www.postgresql.org/docs/current/queries-table-expressions.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Problems with Column Aliases","url":"https://dev.mysql.com/doc/refman/8.4/en/problems-with-alias.html","publisher":"Oracle","kind":"official","accessed":"2026-12-22"},
    {"title":"SQLite — SELECT","url":"https://www.sqlite.org/lang_select.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

`SELECT STAY_SECONDS AS SEC … WHERE SEC >= 90`처럼 쓰면 PostgreSQL은 그런 열(`sec`)이 없다고 오류를 내요. 바로 앞에서 이름을 붙였는데 왜 없다고 할까요? 비슷한 수수께끼가 더 있어요.

- 개수 조건(`COUNT(*) >= 2`)은 왜 `WHERE`에 못 쓰고 `HAVING`에 써야 할까요?
- 순위를 매기는 윈도 함수의 결과로는 왜 바로 거를 수 없을까요?

데이터베이스는 쓴 순서가 아니라 **정해진 처리 순서**대로 일해요. 이 순서 하나만 알면 세 질문이 모두 "그 단계에선 아직 그 값이 없어요"로 풀려요. 긴 질의도 절 하나씩 중간 결과를 확인하며 쌓을 수 있고요.

## 이름부터 알고 가요

- **질의(Query)**: 데이터베이스에 보내는 질문 한 문장이에요.
- **절(Clause)**: `SELECT`, `FROM`, `WHERE`처럼 질의를 이루는 한 토막이에요.
- **논리적 처리 순서(Logical Query Processing Order)**: "결과는 이 순서로 처리한 것과 같아야 해요"라고 정해 둔 순서예요. 각 절은 앞 절이 만든 **중간 결과(Intermediate Result)**, 곧 임시 표를 받아 새 표를 내요.
- **실행 계획(Query Plan)**: 데이터베이스가 실제로 일하는 방법이에요. 결과만 같다면 실행 방법을 고르는 부분인 **옵티마이저(Optimizer)**가 순서를 바꾸거나 인덱스를 써요.
- **별칭(Alias)**: `COUNT(*) AS VIEWS`처럼 `AS` 뒤에 붙인 이름이에요.
- **집계 함수(Aggregate Function)**: 여러 행을 값 하나로 접는 함수예요. `COUNT`(개수), `SUM`(합), `AVG`(평균)가 있어요.

공장의 조립 라인을 떠올려 보세요. 작업대마다 앞 작업대가 넘겨준 것만 받아 자기 일 하나를 하고 다음으로 넘기죠. SQL의 순서는 이래요(PostgreSQL `SELECT` 문서의 처리 단계를 줄였어요).

1. `FROM`·`JOIN`: 표를 가져오고 서로 붙여요.
2. `WHERE`: 행을 하나씩 걸러요.
3. `GROUP BY`: 행을 묶어 그룹을 만들어요.
4. `HAVING`: 그룹을 걸러요.
5. `SELECT`: 보여 줄 값을 계산해요. 별칭과 윈도 함수 값이 여기서 생겨요.
6. `DISTINCT`: 똑같은 줄은 하나만 남겨요.
7. `ORDER BY`: 줄을 세워요.
8. `LIMIT`: 앞에서부터 잘라요.

## 처음엔 이렇게 생겼어요

도움말 문서 표 `ARTICLES`와 열람 기록 표 `VIEW_LOGS`예요. 문서 5는 열람 기록이 하나도 없어요.

| ARTICLE_ID | CATEGORY |
|---|---|
| 1 | account |
| 2 | account |
| 3 | billing |
| 4 | notice |
| 5 | notice |

| LOG_ID | ARTICLE_ID | DEVICE_TYPE | STAY_SECONDS |
|---|---|---|---|
| 1 | 1 | MOBILE | 90 |
| 2 | 1 | PC | 30 |
| 3 | 2 | MOBILE | 70 |
| 4 | 3 | PC | 20 |
| 5 | 3 | MOBILE | 100 |
| 6 | 3 | PC | 50 |
| 7 | 2 | PC | 60 |
| 8 | 1 | MOBILE | 60 |
| 9 | 4 | PC | 60 |

알고 싶은 건 이거예요. "30초 이상 머문 열람만 골라 분류별로 열람 수와 모바일 열람 수를 세고, 2건 이상인 분류만 열람 수가 많은 순으로 보여 줘요."

```sql
SELECT A.CATEGORY, COUNT(*) AS VIEWS,
       SUM(CASE WHEN V.DEVICE_TYPE = 'MOBILE' THEN 1 ELSE 0 END) AS MOBILE
FROM ARTICLES A
JOIN VIEW_LOGS V ON A.ARTICLE_ID = V.ARTICLE_ID
WHERE V.STAY_SECONDS >= 30
GROUP BY A.CATEGORY
HAVING COUNT(*) >= 2
ORDER BY VIEWS DESC, A.CATEGORY;
```

맨 위에 `SELECT`를 썼지만, 일은 `FROM`부터 시작해요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **각 절은 앞 절이 넘겨준 표만 받아서, 자기 일 하나만 하고 다음 절에 넘겨요.**

::: sketch
```json
{"caption": "한 질의가 FROM에서 ORDER BY까지 지나며 행이 줄고 묶이는 모습", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "FROM · JOIN", "add": [{"id": "st0", "type": "box", "x": 16, "y": 20, "w": 128, "h": 40, "label": "FROM · JOIN", "size": 18}, {"id": "st1", "type": "box", "x": 16, "y": 74, "w": 128, "h": 40, "label": "WHERE", "size": 18}, {"id": "st2", "type": "box", "x": 16, "y": 128, "w": 128, "h": 40, "label": "GROUP BY", "size": 18}, {"id": "st3", "type": "box", "x": 16, "y": 182, "w": 128, "h": 40, "label": "HAVING", "size": 18}, {"id": "st4", "type": "box", "x": 16, "y": 236, "w": 128, "h": 40, "label": "SELECT", "size": 18}, {"id": "st5", "type": "box", "x": 16, "y": 290, "w": 128, "h": 40, "label": "ORDER BY", "size": 18}, {"id": "cur", "type": "box", "x": 11, "y": 15, "w": 138, "h": 50, "tone": "red"}, {"id": "r1", "type": "box", "x": 168, "y": 20, "w": 300, "h": 30, "label": "#1  account  MOBILE  90초", "size": 18}, {"id": "r2", "type": "box", "x": 168, "y": 56, "w": 300, "h": 30, "label": "#2  account  PC  30초", "size": 18}, {"id": "r3", "type": "box", "x": 168, "y": 92, "w": 300, "h": 30, "label": "#3  account  MOBILE  70초", "size": 18}, {"id": "r4", "type": "box", "x": 168, "y": 128, "w": 300, "h": 30, "label": "#4  billing  PC  20초", "size": 18}, {"id": "r5", "type": "box", "x": 168, "y": 164, "w": 300, "h": 30, "label": "#5  billing  MOBILE  100초", "size": 18}, {"id": "r6", "type": "box", "x": 168, "y": 200, "w": 300, "h": 30, "label": "#6  billing  PC  50초", "size": 18}, {"id": "r7", "type": "box", "x": 168, "y": 236, "w": 300, "h": 30, "label": "#7  account  PC  60초", "size": 18}, {"id": "r8", "type": "box", "x": 168, "y": 272, "w": 300, "h": 30, "label": "#8  account  MOBILE  60초", "size": 18}, {"id": "r9", "type": "box", "x": 168, "y": 308, "w": 300, "h": 30, "label": "#9  notice  PC  60초", "size": 18}, {"id": "al", "type": "text", "x": 16, "y": 378, "label": "별칭 VIEWS: 아직 없어요", "tone": "gray", "size": 18}], "note": "기록마다 문서 번호가 같은 문서를 찾아 분류를 옆에 붙였어요. 기록이 9개라 **9행**이에요. 기록이 없는 문서 5(notice)은 짝이 없어서 빠졌어요.", "guess": {"ask": "STAY ≥ 30초에서 빠지는 행은?", "choices": ["#2 (30초)", "#4 (20초)", "둘 다", "없음"], "answer": ["#4 (20초)"]}}, {"title": "WHERE", "add": [{"id": "cur", "type": "box", "x": 11, "y": 69, "w": 138, "h": 50, "tone": "red"}, {"id": "r4", "type": "box", "x": 168, "y": 128, "w": 300, "h": 30, "label": "#4  billing  PC  20초", "tone": "gray", "size": 18}, {"id": "x", "type": "text", "x": 488, "y": 143, "label": "20 < 30 ✕", "tone": "red", "size": 18}], "note": "행을 **하나씩** 따져요. 20초인 #4만 거짓이라 빠지고 **8행**이 남아요. 30초인 #2는 조건이 '30 이상'이라 남아요. 아직 그룹이 없으니 COUNT(*)는 여기서 못 써요.", "guess": {"ask": "묶으면 그룹은 몇 개일까요?", "choices": ["2개", "3개", "8개"], "answer": ["3개"]}}, {"title": "GROUP BY", "remove": ["r4", "x"], "add": [{"id": "cur", "type": "box", "x": 11, "y": 123, "w": 138, "h": 50, "tone": "red"}, {"id": "gaccount", "type": "box", "x": 162, "y": 16, "w": 312, "h": 182, "tone": "blue"}, {"id": "r7", "type": "box", "x": 168, "y": 128, "w": 300, "h": 30, "label": "#7  account  PC  60초", "size": 18}, {"id": "r8", "type": "box", "x": 168, "y": 164, "w": 300, "h": 30, "label": "#8  account  MOBILE  60초", "size": 18}, {"id": "naccount", "type": "text", "x": 488, "y": 35, "label": "5행", "tone": "blue", "size": 18}, {"id": "gbilling", "type": "box", "x": 162, "y": 210, "w": 312, "h": 74, "tone": "blue"}, {"id": "r5", "type": "box", "x": 168, "y": 214, "w": 300, "h": 30, "label": "#5  billing  MOBILE  100초", "size": 18}, {"id": "r6", "type": "box", "x": 168, "y": 250, "w": 300, "h": 30, "label": "#6  billing  PC  50초", "size": 18}, {"id": "nbilling", "type": "text", "x": 488, "y": 229, "label": "2행", "tone": "blue", "size": 18}, {"id": "gnotice", "type": "box", "x": 162, "y": 296, "w": 312, "h": 38, "tone": "blue"}, {"id": "r9", "type": "box", "x": 168, "y": 300, "w": 300, "h": 30, "label": "#9  notice  PC  60초", "size": 18}, {"id": "nnotice", "type": "text", "x": 488, "y": 315, "label": "1행", "tone": "blue", "size": 18}], "note": "같은 분류끼리 한 묶음이 됐어요. 이제 한 줄은 행 하나가 아니라 **그룹 하나**예요. account 5행, billing 2행, notice 1행이에요.", "guess": {"ask": "COUNT(*) ≥ 2에서 빠지는 그룹은?", "choices": ["account", "billing", "notice", "없음"], "answer": ["notice"]}}, {"title": "HAVING", "add": [{"id": "cur", "type": "box", "x": 11, "y": 177, "w": 138, "h": 50, "tone": "red"}, {"id": "gnotice", "type": "box", "x": 162, "y": 296, "w": 312, "h": 38, "tone": "gray"}, {"id": "r9", "type": "box", "x": 168, "y": 300, "w": 300, "h": 30, "label": "#9  notice  PC  60초", "tone": "gray", "size": 18}, {"id": "nnotice", "type": "text", "x": 488, "y": 315, "label": "1 < 2 ✕", "tone": "red", "size": 18}], "note": "이번엔 **그룹**을 하나씩 따져요. notice는 1행뿐이라 COUNT(*) ≥ 2가 거짓이에요. 그룹이 생긴 뒤라서 집계 조건을 쓸 수 있어요.", "guess": {"ask": "account의 MOBILE 값은?", "choices": ["1", "2", "3", "5"], "answer": ["3"]}}, {"title": "SELECT", "remove": ["gaccount", "naccount", "r1", "r2", "r3", "r7", "r8", "gbilling", "nbilling", "r5", "r6", "gnotice", "nnotice", "r9"], "add": [{"id": "cur", "type": "box", "x": 11, "y": 231, "w": 138, "h": 50, "tone": "red"}, {"id": "oaccount", "type": "box", "x": 168, "y": 20, "w": 300, "h": 40, "label": "account · VIEWS 5 · MOBILE 3", "tone": "blue", "size": 19}, {"id": "obilling", "type": "box", "x": 168, "y": 214, "w": 300, "h": 40, "label": "billing · VIEWS 2 · MOBILE 1", "tone": "blue", "size": 19}, {"id": "al", "type": "text", "x": 16, "y": 378, "label": "별칭 VIEWS: 여기서 생겨요", "tone": "blue", "size": 18}], "note": "그룹마다 보여 줄 값을 계산해요. 별칭 VIEWS와 MOBILE은 **이때 처음 생겨요**. account의 모바일은 #1, #3, #8이라 3이에요.", "guess": {"ask": "ORDER BY VIEWS처럼 별칭을 써도 될까요?", "choices": ["돼요", "안 돼요"], "answer": ["돼요"]}}, {"title": "ORDER BY", "add": [{"id": "cur", "type": "box", "x": 11, "y": 285, "w": 138, "h": 50, "tone": "red"}, {"id": "oaccount", "type": "box", "x": 168, "y": 20, "w": 300, "h": 40, "label": "account · VIEWS 5 · MOBILE 3", "tone": "blue", "size": 19}, {"id": "k0", "type": "text", "x": 488, "y": 40, "label": "1등", "tone": "blue", "size": 20}, {"id": "obilling", "type": "box", "x": 168, "y": 72, "w": 300, "h": 40, "label": "billing · VIEWS 2 · MOBILE 1", "tone": "blue", "size": 19}, {"id": "k1", "type": "text", "x": 488, "y": 92, "label": "2등", "tone": "blue", "size": 20}, {"id": "al", "type": "text", "x": 16, "y": 378, "label": "별칭 VIEWS: 이미 있어요", "tone": "blue", "size": 18}], "note": "VIEWS가 큰 순서로 줄을 세워요. 결과는 **2행**이에요. 별칭이 앞 단계에서 이미 생겨서 ORDER BY VIEWS가 돼요. 줄 순서를 약속하는 건 이 단계뿐이에요."}]}
```
:::

왼쪽 칸은 처리 순서이고 빨간 테두리가 지금 일하는 절이에요. 회색 줄은 걸러져 빠지는 행, 파란 테두리는 그룹이에요. 맨 아래 줄은 별칭 `VIEWS`가 그 단계에 있는지 알려 줘요.

그림의 마지막 상태는 위 질의를 sqlite3로 돌린 결과와 같아요.

실행 결과 (sqlite3)

```text
CATEGORY  VIEWS  MOBILE
--------  -----  ------
account   5      3
billing   2      1
```

## 왜 이렇게 돼요?

1. 각 절은 **앞 절이 낸 표만** 봐요. 뒤에서 생길 값은 아직 볼 수 없어요.
2. 별칭은 5단계 `SELECT`에서 생겨요. 그래서 2단계 `WHERE`와 4단계 `HAVING`에는 아직 없고, 7단계 `ORDER BY`에는 있어요.
3. 집계는 그룹이 있어야 계산돼요. 그룹은 3단계에서 생기니까 집계 조건은 `WHERE`가 아니라 `HAVING`에 써요.
4. 윈도 함수도 `SELECT` 단계에서 계산돼요(PostgreSQL 문서 7.2.5). 그래서 순위로 거르려면 질의를 한 겹 감싸 바깥 `WHERE`에서 걸러요.
5. `WHERE`가 `GROUP BY`보다 앞이라서, 행 조건은 `WHERE`에 둘수록 묶을 행이 줄어 일이 적어요.

::: why
"그 절이 일할 때 그 값이 이미 있나요?" 이 질문 하나로 절마다 쓸 수 있는 것과 없는 것이 정해져요.
:::

## 이럴 땐 조심해요

**별칭을 어디까지 받아 주는지는 데이터베이스마다 달라요.** PostgreSQL 문서는 출력 열의 이름을 "`ORDER BY`와 `GROUP BY`에서는 쓸 수 있지만 `WHERE`와 `HAVING`에서는 쓸 수 없고, 거기서는 식을 다시 적어야 한다"고 적어요. `GROUP BY`는 순서상 앞인데도 받아 주는 예외예요. `ORDER BY`에서는 별칭이 혼자 있어야 하고 `VIEWS + 0` 같은 식 안에서는 안 돼요(문서 7.5).

| 별칭을 쓰는 곳 | MySQL 8.4 | PostgreSQL 17 | SQLite 3.51 |
|---|---|---|---|
| WHERE | 안 돼요(문서) | 안 돼요 | **돼요**(SQLite 확장) |
| GROUP BY | 돼요(문서) | 돼요 | 돼요 |
| HAVING | 돼요(문서) | **안 돼요** | 돼요 |
| ORDER BY | 돼요(문서) | 별칭 **혼자일 때만** 돼요 | 돼요 |

PostgreSQL 17과 SQLite 3.51은 직접 돌려 봤고, MySQL은 공식 문서로 확인했어요. 아래는 PostgreSQL 17에서 실제로 난 오류예요.

```sql
SELECT LOG_ID, STAY_SECONDS AS SEC FROM VIEW_LOGS WHERE SEC >= 90;
SELECT A.CATEGORY AS CAT, COUNT(*) AS VIEWS
FROM ARTICLES A JOIN VIEW_LOGS V ON A.ARTICLE_ID = V.ARTICLE_ID
GROUP BY A.CATEGORY HAVING VIEWS >= 2;
```

실행 결과 (PostgreSQL 17)

```text
ERROR:  column "sec" does not exist
LINE 1: ... LOG_ID, STAY_SECONDS AS SEC FROM VIEW_LOGS WHERE SEC >= 90;
                                                             ^
ERROR:  column "views" does not exist
LINE 3: GROUP BY A.CATEGORY HAVING VIEWS >= 2;
                                   ^
```

같은 두 문장을 sqlite3에 넣으면 첫 문장은 1번, 5번 행을, 둘째 문장은 account와 billing을 돌려줘요. 연습장(SQLite)에서 되던 질의가 실제 서버에서 깨질 수 있다는 뜻이에요. 어디서나 통하게 쓰려면 `HAVING COUNT(*) >= 2`처럼 식을 다시 적어요.

- **이름이 겹치면 해석이 갈려요.** 별칭이 원래 표의 열 이름과 같으면 PostgreSQL의 `GROUP BY`는 표의 열로, `ORDER BY`는 별칭으로 읽어요(문서). 별칭은 원래 열과 다른 이름으로 지으면 안전해요.
- **논리 순서는 실제 순서가 아니에요.** 옵티마이저는 `WHERE` 조건을 `JOIN` 전에 먼저 적용하거나 인덱스로 바로 찾기도 해요. 보장되는 건 결과가 위 순서로 처리한 것과 같다는 것뿐이에요.
- **`ORDER BY`가 없으면 순서도 없어요.** 위 결과에서 account가 먼저 나온 것도 `ORDER BY` 덕분이에요. 그래서 `ORDER BY` 없이 `LIMIT`을 쓰면 어느 줄이 잘릴지 보장되지 않아요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**쓴 순서**

```sql
SELECT … FROM … WHERE …
GROUP BY … HAVING …
ORDER BY … LIMIT …
```
:::
::: col
**처리 순서**

```text
FROM → WHERE → GROUP BY → HAVING
→ SELECT → DISTINCT → ORDER BY → LIMIT
```
:::
::::

엑셀로 같은 일을 한다면 이렇게 하겠죠. 두 시트를 VLOOKUP으로 붙이고(`FROM`·`JOIN`), 필터로 30초 미만을 숨기고(`WHERE`), 피벗 테이블로 분류별로 세고(`GROUP BY`, `SELECT`), 피벗 결과에 값 필터를 걸고(`HAVING`), 정렬해요(`ORDER BY`). 손으로 해도 이 순서가 자연스러워요. 다른 점은 SQL은 이 순서를 문장 하나 안에서 지켜 주고, 실제로는 더 빠른 길을 골라도 된다는 거예요.

::: fold
**JavaScript를 안다면**

배열 메서드 사슬로 쓰면 절과 메서드가 한 줄씩 맞아요. JavaScript는 쓴 순서대로 실행되니까, SQL의 처리 순서를 그대로 받아 적은 셈이에요. `Object.groupBy`는 Node 21부터 있어요.

```javascript
const articles = [[1, "account"], [2, "account"], [3, "billing"], [4, "notice"], [5, "notice"]]
  .map(([id, category]) => ({ id, category }));
const logs = [[1, 1, "MOBILE", 90], [2, 1, "PC", 30], [3, 2, "MOBILE", 70], [4, 3, "PC", 20], [5, 3, "MOBILE", 100],
  [6, 3, "PC", 50], [7, 2, "PC", 60], [8, 1, "MOBILE", 60], [9, 4, "PC", 60]]
  .map(([id, articleId, device, stay]) => ({ id, articleId, device, stay }));

const joined = logs.flatMap(v => articles
  .filter(a => a.id === v.articleId)
  .map(a => ({ ...v, category: a.category })));                            // FROM · JOIN
const filtered = joined.filter(r => r.stay >= 30);                          // WHERE
const groups = Object.groupBy(filtered, r => r.category);                   // GROUP BY
const kept = Object.entries(groups).filter(([, rows]) => rows.length >= 2); // HAVING
const selected = kept.map(([category, rows]) => ({                          // SELECT
  category,
  views: rows.length,
  mobile: rows.filter(r => r.device === "MOBILE").length,
}));
selected.sort((a, b) => b.views - a.views || a.category.localeCompare(b.category)); // ORDER BY
console.log(selected);
```

실행 결과

```text
[
  { category: 'account', views: 5, mobile: 3 },
  { category: 'billing', views: 2, mobile: 1 }
]
```
:::

## 스스로 확인해 봐요

::: check
안 보고 여덟 절을 처리 순서대로 적고, 별칭이 생기는 단계에 표시해 보세요.

`FROM`·`JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT`(별칭과 윈도 함수가 여기서 생겨요) → `DISTINCT` → `ORDER BY` → `LIMIT`.
:::

::: check
`WHERE` 조건을 70초 이상(`STAY_SECONDS >= 70`)으로 바꾸면 `WHERE` 뒤에 몇 행이 남고, 최종 결과는 어떻게 될까요? 그림을 보며 직접 따라가 보세요.

70초 이상은 1번(90), 3번(70), 5번(100)의 3행이에요. account는 2행(1, 3), billing은 1행(5)이라 `HAVING`에서 account만 남아요. 결과는 account, VIEWS 2, MOBILE 2 한 줄이에요.
:::

::: check
"모바일 비율이 가장 높은 분류 하나만" 보고 싶어요. 비율 계산과 1등 자르기는 각각 어느 단계에서 일어날까요? 내 말로 설명해 보세요.

비율은 그룹이 생긴 뒤 `SELECT` 단계에서 계산해요. 그다음 `ORDER BY` 비율 `DESC`로 줄을 세우고, 맨 마지막 `LIMIT 1`로 잘라요.
:::
