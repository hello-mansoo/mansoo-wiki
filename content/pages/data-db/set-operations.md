---
{
  "title": "집합 연산",
  "titleEn": "UNION · INTERSECT · EXCEPT",
  "summary": "모양이 같은 두 질의 결과를 위아래로 합치거나, 겹치는 행·한쪽에만 있는 행을 골라요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["sql","set","union"],
  "links": [
    {"to":"data-db/relational-model","kind":"builds_on","reason":"관계형 모델에서 표는 행의 집합이라서, 합집합·교집합·차집합 같은 집합 연산을 질의 결과에 그대로 쓸 수 있어요."},
    {"to":"data-db/subquery-exists","kind":"contrasts","reason":"EXCEPT와 NOT EXISTS는 둘 다 '한쪽에만 있는 것'을 찾아요. 집합 연산은 NULL끼리를 같다고 보지만, NOT IN 서브쿼리는 NULL 하나 때문에 0행이 될 수 있어요."},
    {"to":"data-db/joins","kind":"contrasts","reason":"JOIN은 두 결과를 옆으로 붙여 열을 늘리고, UNION 같은 집합 연산은 위아래로 쌓아 행을 늘려요."},
    {"to":"python/builtin-collections","kind":"related","reason":"Python set의 |, &, - 연산이 SQL의 UNION, INTERSECT, EXCEPT와 같은 규칙으로 중복 없는 결과를 내서, 하나를 알면 다른 하나가 쉬워요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — Combining Queries (UNION, INTERSECT, EXCEPT)","url":"https://www.postgresql.org/docs/current/queries-union.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Set Operations with UNION, INTERSECT, and EXCEPT","url":"https://dev.mysql.com/doc/refman/8.4/en/set-operations.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.0 Reference Manual — INTERSECT Clause (added in MySQL 8.0.31)","url":"https://dev.mysql.com/doc/refman/8.0/en/intersect.html","publisher":"Oracle","kind":"official","accessed":"2026-12-22"},
    {"title":"MySQL 8.0 Reference Manual — EXCEPT Clause (added in MySQL 8.0.31)","url":"https://dev.mysql.com/doc/refman/8.0/en/except.html","publisher":"Oracle","kind":"official","accessed":"2026-12-22"},
    {"title":"SQLite — SELECT, Compound Select Statements","url":"https://www.sqlite.org/lang_select.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"모바일로도 보고 PC로도 본 문서는 뭐예요?", "PC로만 본 문서는요?", "올해 표와 작년 표를 한 목록으로 보여 줘요." 이렇게 같은 모양의 결과 둘을 **집합처럼** 다루고 싶을 때가 있어요.

JOIN이나 서브쿼리로도 할 수 있어요. 그런데 집합 연산은 질문을 그대로 옮겨 적은 모양이라 읽기가 훨씬 쉬워요.

## 이름부터 알고 가요

- **UNION(합집합)**: 두 결과를 위아래로 쌓고 **중복 행을 지워요**.
- **UNION ALL**: 쌓기만 하고 중복을 지우지 않아요. 중복 검사가 없어서 더 빨라요.
- **INTERSECT(교집합)**: 양쪽 모두에 있는 행만 남겨요.
- **EXCEPT(차집합)**: 왼쪽에만 있는 행을 남겨요. Oracle은 `MINUS`라고 부르지만 MySQL은 이 이름을 받지 않아요(MySQL 문서).
- **합칠 수 있는 조건(Union Compatible)**: 두 질의의 열 개수가 같고, 같은 위치의 열 타입이 서로 맞아야 해요. 결과의 열 이름은 왼쪽 질의를 따라요.

출석부 두 장을 떠올려 보세요. 두 장을 그냥 겹쳐 묶으면 UNION ALL, 이름이 겹치는 사람을 한 번만 적으면 UNION이에요. 두 장 모두에 있는 사람은 INTERSECT, 첫 장에만 있는 사람은 EXCEPT예요.

## 한 칸씩 따라가 봐요

열람 기록 표(`VIEW_LOGS`)예요. 모바일 열람 4건의 문서 번호는 1, 2, 3, 1이고, PC 열람 5건은 1, 3, 3, 2, 4예요.

```sql
CREATE TABLE VIEW_LOGS (LOG_ID INTEGER PRIMARY KEY, ARTICLE_ID INTEGER, DEVICE_TYPE TEXT, STAY_SECONDS INTEGER);
INSERT INTO VIEW_LOGS VALUES (1,1,'MOBILE',90),(2,1,'PC',30),(3,2,'MOBILE',70),(4,3,'PC',20),(5,3,'MOBILE',100),
  (6,3,'PC',50),(7,2,'PC',60),(8,1,'MOBILE',60),(9,4,'PC',60);
```

같은 두 목록에 네 가지 연산을 차례로 걸어 볼게요.

::: sketch
```json
{"caption": "같은 두 목록에 UNION ALL, UNION, INTERSECT, EXCEPT를 차례로 적용한 모습", "kind": "frames", "width": 680, "height": 390, "frames": [{"title": "처음", "add": [{"id": "hm", "type": "text", "x": 20, "y": 24, "label": "MOBILE", "size": 18}, {"id": "hp", "type": "text", "x": 190, "y": 24, "label": "PC", "size": 18}, {"id": "m1", "type": "box", "x": 20, "y": 46, "w": 150, "h": 30, "label": "문서 1  (#1)", "size": 18}, {"id": "m3", "type": "box", "x": 20, "y": 82, "w": 150, "h": 30, "label": "문서 2  (#3)", "size": 18}, {"id": "m5", "type": "box", "x": 20, "y": 118, "w": 150, "h": 30, "label": "문서 3  (#5)", "size": 18}, {"id": "m8", "type": "box", "x": 20, "y": 154, "w": 150, "h": 30, "label": "문서 1  (#8)", "size": 18}, {"id": "p2", "type": "box", "x": 190, "y": 46, "w": 150, "h": 30, "label": "문서 1  (#2)", "size": 18}, {"id": "p4", "type": "box", "x": 190, "y": 82, "w": 150, "h": 30, "label": "문서 3  (#4)", "size": 18}, {"id": "p6", "type": "box", "x": 190, "y": 118, "w": 150, "h": 30, "label": "문서 3  (#6)", "size": 18}, {"id": "p7", "type": "box", "x": 190, "y": 154, "w": 150, "h": 30, "label": "문서 2  (#7)", "size": 18}, {"id": "p9", "type": "box", "x": 190, "y": 190, "w": 150, "h": 30, "label": "문서 4  (#9)", "size": 18}], "note": "모바일 열람의 문서 번호 4행과 PC 열람의 문서 번호 5행이에요. 같은 문서가 여러 번 나와요.", "guess": {"ask": "UNION ALL 결과는 몇 행일까요?", "choices": ["4", "5", "9"], "answer": ["9"]}}, {"title": "UNION ALL", "add": [{"id": "hr", "type": "text", "x": 400, "y": 24, "label": "UNION ALL", "size": 18}, {"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "문서 1", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "문서 2", "tone": "blue", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "문서 3", "tone": "blue", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "문서 1", "tone": "blue", "size": 18}, {"id": "r4", "type": "box", "x": 400, "y": 190, "w": 240, "h": 30, "label": "문서 1", "tone": "blue", "size": 18}, {"id": "r5", "type": "box", "x": 400, "y": 226, "w": 240, "h": 30, "label": "문서 3", "tone": "blue", "size": 18}, {"id": "r6", "type": "box", "x": 400, "y": 262, "w": 240, "h": 30, "label": "문서 3", "tone": "blue", "size": 18}, {"id": "r7", "type": "box", "x": 400, "y": 298, "w": 240, "h": 30, "label": "문서 2", "tone": "blue", "size": 18}, {"id": "r8", "type": "box", "x": 400, "y": 334, "w": 240, "h": 30, "label": "문서 4", "tone": "blue", "size": 18}], "note": "UNION ALL은 왼쪽 아래에 오른쪽을 **그냥 이어 붙여요**. 4 + 5 = **9행**이에요. 중복 검사가 없어서 빨라요.", "guess": {"ask": "UNION이 지울 중복 행은 몇 개일까요?", "choices": ["3", "4", "5"], "answer": ["5"]}}, {"title": "중복 찾기", "add": [{"id": "hr", "type": "text", "x": 400, "y": 24, "label": "UNION", "size": 18}, {"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "문서 1", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "문서 2", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "문서 3", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "문서 1", "tone": "gray", "size": 18}, {"id": "x3", "type": "text", "x": 650, "y": 169, "label": "✕", "tone": "red", "size": 18}, {"id": "r4", "type": "box", "x": 400, "y": 190, "w": 240, "h": 30, "label": "문서 1", "tone": "gray", "size": 18}, {"id": "x4", "type": "text", "x": 650, "y": 205, "label": "✕", "tone": "red", "size": 18}, {"id": "r5", "type": "box", "x": 400, "y": 226, "w": 240, "h": 30, "label": "문서 3", "tone": "gray", "size": 18}, {"id": "x5", "type": "text", "x": 650, "y": 241, "label": "✕", "tone": "red", "size": 18}, {"id": "r6", "type": "box", "x": 400, "y": 262, "w": 240, "h": 30, "label": "문서 3", "tone": "gray", "size": 18}, {"id": "x6", "type": "text", "x": 650, "y": 277, "label": "✕", "tone": "red", "size": 18}, {"id": "r7", "type": "box", "x": 400, "y": 298, "w": 240, "h": 30, "label": "문서 2", "tone": "gray", "size": 18}, {"id": "x7", "type": "text", "x": 650, "y": 313, "label": "✕", "tone": "red", "size": 18}, {"id": "r8", "type": "box", "x": 400, "y": 334, "w": 240, "h": 30, "label": "문서 4", "size": 18}], "note": "UNION은 쌓은 뒤 **행 전체가 같은 것**을 하나만 남겨요. 앞에서 이미 나온 값 5개에 ✕를 쳤어요.", "guess": {"ask": "✕ 행을 지우면 몇 행이 남을까요?", "choices": ["4", "5", "9"], "answer": ["4"]}}, {"title": "UNION", "remove": ["r4", "r5", "r6", "r7", "r8", "x3", "x4", "x5", "x6", "x7"], "add": [{"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "문서 1", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "문서 2", "tone": "blue", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "문서 3", "tone": "blue", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "문서 4", "tone": "blue", "size": 18}], "note": "남은 건 **4행**(1, 2, 3, 4)이에요. 같은 행을 찾으려고 정렬이나 해시를 쓰는 만큼 UNION ALL보다 일이 많아요.", "guess": {"ask": "양쪽 모두에 있는 문서(INTERSECT)는?", "choices": ["1, 2, 3", "1, 3", "4"], "answer": ["1, 2, 3"]}}, {"title": "INTERSECT", "add": [{"id": "hr", "type": "text", "x": 400, "y": 24, "label": "INTERSECT", "size": 18}, {"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "문서 1 · M 있음 · P 있음", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "문서 2 · M 있음 · P 있음", "tone": "blue", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "문서 3 · M 있음 · P 있음", "tone": "blue", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "문서 4 · M 없음 · P 있음", "tone": "gray", "size": 18}], "note": "INTERSECT는 **양쪽 모두**에 있는 행만 남겨요. 문서 4는 PC에만 있어서 빠지고, 결과는 1, 2, 3이에요.", "guess": {"ask": "PC EXCEPT MOBILE(PC에만 있는 문서)은?", "choices": ["1, 2, 3", "4", "없음"], "answer": ["4"]}}, {"title": "EXCEPT", "add": [{"id": "hr", "type": "text", "x": 400, "y": 24, "label": "PC EXCEPT MOBILE", "size": 18}, {"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "문서 1 · P 있음 · M 있음", "tone": "gray", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "문서 2 · P 있음 · M 있음", "tone": "gray", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "문서 3 · P 있음 · M 있음", "tone": "gray", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "문서 4 · P 있음 · M 없음", "tone": "blue", "size": 18}], "note": "EXCEPT는 **왼쪽에만** 있는 행을 남겨요. PC 문서 1, 2, 3은 모바일에도 있어서 빠지고 **4**만 남아요. 왼쪽과 오른쪽을 바꾸면 결과는 비어요."}]}
```
:::

파랑은 결과에 남는 행, 회색과 ✕ 표시는 빠지는 행이에요. 오른쪽 칸에서 M은 모바일, P는 PC 목록에 그 문서가 있는지를 뜻해요.

실제로 돌린 질의와 결과예요.

```sql
SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'MOBILE'
INTERSECT
SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'PC'
ORDER BY 1;
SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'PC'
EXCEPT
SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'MOBILE';
SELECT COUNT(*) AS UNION_ROWS FROM (
  SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'MOBILE'
  UNION
  SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'PC');
SELECT COUNT(*) AS UNION_ALL_ROWS FROM (
  SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'MOBILE'
  UNION ALL
  SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'PC');
```

실행 결과 (sqlite3, PostgreSQL 17도 같은 값)

```text
ARTICLE_ID
----------
1
2
3
ARTICLE_ID
----------
4
UNION_ROWS
----------
4
UNION_ALL_ROWS
--------------
9
```

## 왜 이렇게 돼요?

1. 집합 연산은 "**행 전체**가 같은가"로 비교해요. 그래서 열 개수와 타입이 맞아야 해요.
2. UNION, INTERSECT, EXCEPT는 같은 행을 찾아야 해서 정렬이나 해시가 필요해요. UNION ALL만 그 일을 건너뛰어요.
3. 행 전체를 비교할 때는 NULL끼리를 **같다**고 봐요. 조건식의 `=` 비교와는 다른 규칙이에요. `SELECT NULL EXCEPT SELECT NULL` 질의가 sqlite3와 PostgreSQL 17 모두 0행이었어요. 그래서 NULL이 섞인 목록의 차집합은 NOT IN 조건보다 EXCEPT가 안전해요.

## 이럴 땐 조심해요

**섞어 쓸 때 묶는 순서가 DB마다 달라요.** PostgreSQL과 MySQL 문서는 INTERSECT가 UNION·EXCEPT보다 먼저 묶인다고 적어요. SQLite 문서는 모두 왼쪽부터 차례로 묶는다고 적어요. 실제로 결과가 갈렸어요.

```sql
SELECT 1 AS X UNION SELECT 2 INTERSECT SELECT 2 ORDER BY 1;
```

실행 결과 (sqlite3, 그다음 PostgreSQL 17)

```text
X
-
2
 x
---
 1
 2
(2 rows)
```

SQLite는 (1 ∪ 2) ∩ 2 = {2}, PostgreSQL은 1 ∪ (2 ∩ 2) = {1, 2}로 계산했어요. 섞어 쓸 때는 괄호로 순서를 적어요.

- **ORDER BY는 맨 끝에 한 번**, 합친 결과 전체에 걸려요. PostgreSQL 문서는 이때 출력 열 이름이나 번호만 쓸 수 있다고 적어요.
- **MySQL 버전**: INTERSECT와 EXCEPT는 MySQL 8.0.31부터 있어요. 그 전에는 JOIN이나 NOT EXISTS 조건으로 흉내 냈어요.
- 중복을 지울 필요가 없으면 UNION ALL을 써요. 그냥 UNION은 중복 제거 비용을 늘 치러요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**SQL**

```sql
SELECT … INTERSECT SELECT …
SELECT … EXCEPT    SELECT …
SELECT … UNION     SELECT …
```
:::
::: col
**Python set**

```python
mobile & pc    # {1, 2, 3}
pc - mobile    # {4}
mobile | pc    # {1, 2, 3, 4}
```
:::
::::

Python `set` 자료형의 `&`, `-`, `|` 연산과 같은 규칙이에요. 다른 점은 SQL에는 중복을 남기는 UNION ALL이 있다는 거예요. 집합이 아니라 목록 두 개를 이어 붙이는 것(`a + b`)에 해당해요.

::: fold
**JavaScript를 안다면**

최신 Node(22 이상)의 `Set` 객체에도 같은 연산 메서드가 있어요. 배열 두 개를 펼쳐 이어 붙이면 UNION ALL처럼 9개가 돼요.

```javascript
const mobile = new Set([1, 2, 3, 1]);
const pc = new Set([1, 3, 3, 2, 4]);
console.log(mobile.intersection(pc), pc.difference(mobile), mobile.union(pc));
console.log([...[1, 2, 3, 1], ...[1, 3, 3, 2, 4]].length);   // UNION ALL처럼 그냥 이어 붙이기
```

실행 결과

```text
Set(3) { 1, 2, 3 } Set(1) { 4 } Set(4) { 1, 2, 3, 4 }
9
```
:::

## 스스로 확인해 봐요

::: check
`MOBILE EXCEPT PC` 질의와 `PC EXCEPT MOBILE` 질의의 결과를 각각 말해 보세요.

모바일 문서 {1, 2, 3}은 모두 PC 문서에도 있어서 앞쪽은 빈 결과, 뒤쪽은 {4}예요.
:::

::: check
UNION 결과가 4행, UNION ALL 결과가 9행인 이유를 내 말로 설명해 보세요.

UNION ALL은 양쪽 4행과 5행을 그대로 쌓아 9행이에요. UNION은 그중 같은 행(1, 2, 3의 반복 5개)을 하나로 줄여 {1, 2, 3, 4}의 4행이 돼요.
:::

::: check
안 보고 다시 그려 보기: 그림을 보지 않고 두 목록(1, 2, 3, 1과 1, 3, 3, 2, 4)에 UNION을 손으로 적용해 보세요. ✕가 몇 개 생기나요?

5개예요. 쌓은 순서대로 보면 네 번째 1, 다섯 번째 1, 여섯·일곱 번째 3, 여덟 번째 2가 앞에서 이미 나온 값이에요.
:::
