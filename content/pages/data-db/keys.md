---
{
  "title": "기본 키와 외래 키",
  "titleEn": "Primary Key · Foreign Key",
  "summary": "기본 키는 행 하나를 가리키는 이름표, 외래 키는 다른 표의 그 이름표를 가리키는 화살표예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["keys","constraint","integrity"],
  "links": [
    {"to":"data-db/relational-model","kind":"builds_on","reason":"관계형 모델에서 관계는 같은 행을 두 번 갖지 않는 집합이에요. 그 성질을 실제 표에서 지켜 주는 장치가 기본 키예요."},
    {"to":"data-db/joins","kind":"then","reason":"외래 키 값과 기본 키 값이 같은 행끼리 붙이는 게 가장 흔한 JOIN이에요. 키를 알면 JOIN 조건이 저절로 보여요."},
    {"to":"data-db/normalization","kind":"then","reason":"정규화는 표를 나누는 작업이고, 나눈 표를 다시 잇는 끈이 외래 키예요."},
    {"to":"data-db/index-btree","kind":"related","reason":"기본 키와 UNIQUE는 새 행마다 같은 값이 있는지 확인해야 해서, DBMS가 그 열에 B+트리 인덱스를 자동으로 만들어요."},
    {"to":"data-db/null-three-valued-logic","kind":"related","reason":"3값 논리에서 NULL끼리는 같다고 판단되지 않아서, UNIQUE 열에 NULL이 여러 개 들어가는 일이 생겨요."}
  ],
  "sources": [
    {"title":"SQLite Foreign Key Support","url":"https://www.sqlite.org/foreignkeys.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Constraints","url":"https://www.postgresql.org/docs/current/ddl-constraints.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"Database System Concepts, 7th ed., §2.3 Keys","publisher":"McGraw-Hill (Silberschatz, Korth, Sudarshan)","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

열람 기록에 "어느 문서를 봤는지" 적어야 해요. 문서 제목을 그대로 적으면 어떨까요? 제목이 바뀔 때 기록 수천 줄을 고쳐야 하고, 제목이 같은 문서가 둘이면 구분도 안 돼요.

그래서 문서마다 **절대 겹치지 않는 번호**를 붙이고, 기록에는 그 번호만 적어요. 그런데 기록에 없는 번호(지워진 문서)가 적히면 그 기록은 주인을 잃어요. 키(Key)는 "행을 하나로 가리키기"와 "가리키는 대상이 실제로 있기"를 DBMS가 지켜 주게 하는 규칙이에요.

## 이름부터 알고 가요

- **후보 키(Candidate Key)**: 값만으로 행 하나를 정확히 가리킬 수 있는 가장 작은 열 묶음이에요.
- **기본 키(Primary Key, PK)**: 후보 키 중 대표로 고른 하나예요. 값이 겹치면 안 되고 NULL(값 없음)이어도 안 돼요.
- **복합 키(Composite Key)**: 열 두 개 이상을 묶은 키예요. (학생 번호, 과목 번호) 같은 거죠.
- **대리 키(Surrogate Key)**: 뜻 없이 붙인 일련번호예요. 이메일처럼 원래 뜻이 있는 값으로 만든 키는 **자연 키(Natural Key)**라고 해요.
- **외래 키(Foreign Key, FK)**: 다른 표의 기본 키(또는 UNIQUE 열)를 가리키는 열이에요.
- **참조 무결성(Referential Integrity)**: 외래 키 값은 NULL이거나, 가리키는 표에 실제로 있는 값이어야 한다는 규칙이에요.

도서관을 떠올려 보세요. 책마다 겹치지 않는 청구기호가 기본 키고, 대출 기록에 적힌 청구기호가 외래 키예요. 서가에 없는 청구기호로 빌려 간 기록이 있다면 뭔가 잘못된 거죠.

## 한 칸씩 따라가 봐요

문서 표 `ARTICLES`의 `ARTICLE_ID`가 기본 키, 기록 표 `VIEW_LOGS`의 `ARTICLE_ID`가 외래 키예요. 처음엔 문서 1번 하나만 있어요. SQLite는 외래 키 검사가 **기본으로 꺼져 있어서**, 켜기 전과 뒤를 비교할 수 있어요.

::: sketch
```json
{"caption": "외래 키 검사를 켜기 전과 뒤: 무엇이 들어가고 무엇이 거부되는지", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "처음", "add": [{"id": "sw", "type": "text", "x": 20, "y": 26, "label": "외래 키 검사: 꺼짐", "tone": "gray", "size": 20}, {"id": "ha", "type": "text", "x": 20, "y": 62, "label": "ARTICLES · 기본 키", "tone": "mute", "size": 18}, {"id": "hl", "type": "text", "x": 380, "y": 62, "label": "VIEW_LOGS · 외래 키", "tone": "mute", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 86, "w": 210, "h": 44, "label": "1 · account", "size": 20}], "note": "문서 1번 하나만 있고 기록은 아직 없어요. SQLite는 외래 키 검사가 **기본으로 꺼져** 있어요.", "guess": {"ask": "검사가 꺼진 채로 없는 문서 9를 가리키는 기록을 넣으면?", "choices": ["들어가요", "거부돼요"], "answer": ["들어가요"]}}, {"title": "기록 10", "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "INSERT INTO VIEW_LOGS VALUES (10, 1)", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "들어갔어요", "tone": "blue", "size": 18}, {"id": "l10", "type": "box", "x": 380, "y": 86, "w": 240, "h": 44, "label": "10 → 문서 1", "tone": "blue", "size": 20}, {"id": "p10", "type": "arrow", "x": 374, "y": 108, "x2": 236, "y2": 108, "tone": "blue"}], "note": "기록 10은 있는 문서 1을 가리켜요. 참조 무결성이 지켜져서 그냥 들어가요."}, {"title": "기록 11", "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "INSERT INTO VIEW_LOGS VALUES (11, 9)", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "들어갔어요", "tone": "blue", "size": 18}, {"id": "l10", "type": "box", "x": 380, "y": 86, "w": 240, "h": 44, "label": "10 → 문서 1", "size": 20}, {"id": "ghost", "type": "box", "x": 20, "y": 206, "w": 210, "h": 44, "label": "9 · (없음)", "tone": "red", "size": 20}, {"id": "l11", "type": "box", "x": 380, "y": 146, "w": 240, "h": 44, "label": "11 → 문서 9", "tone": "red", "size": 20}, {"id": "p11", "type": "arrow", "x": 374, "y": 168, "x2": 236, "y2": 228, "tone": "red"}], "note": "문서 9는 없는데도 기록 11이 **들어갔어요**. 검사가 꺼져 있었거든요. 주인 없는 **고아 행(orphan row)**이 생겼어요.", "guess": {"ask": "검사를 켠 뒤 기록 11은?", "choices": ["지워져요", "그대로 남아요"], "answer": ["그대로 남아요"]}}, {"title": "검사 켜기", "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "PRAGMA foreign_keys = ON", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "실행됐어요", "tone": "blue", "size": 18}, {"id": "sw", "type": "text", "x": 20, "y": 26, "label": "외래 키 검사: 켜짐", "tone": "blue", "size": 20}], "note": "검사를 켰어요. 하지만 이미 들어간 기록 11은 **그대로** 남아요. 검사는 이제부터 들어오는 변경만 막아요.", "guess": {"ask": "이제 기록 (12, 9)를 넣으면?", "choices": ["들어가요", "거부돼요"], "answer": ["거부돼요"]}}, {"title": "기록 12", "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "INSERT INTO VIEW_LOGS VALUES (12, 9)", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "거부: FOREIGN KEY constraint failed", "tone": "red", "size": 18}, {"id": "l12", "type": "box", "x": 380, "y": 206, "w": 240, "h": 44, "label": "12 → 문서 9  ✕", "tone": "red", "size": 20}, {"id": "p12", "type": "arrow", "x": 374, "y": 228, "x2": 236, "y2": 228, "tone": "red"}], "note": "같은 종류의 기록인데 이번엔 **거부**돼요. 없는 문서를 가리키는 값은 들어올 수 없어요.", "guess": {"ask": "문서 (1, 'billing')을 또 넣으면?", "choices": ["덮어써요", "거부돼요", "둘 다 남아요"], "answer": ["거부돼요"]}}, {"title": "같은 기본 키", "remove": ["l12", "p12"], "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "INSERT INTO ARTICLES VALUES (1, 'billing')", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "거부: UNIQUE constraint failed: ARTICLES.ARTICLE_ID", "tone": "red", "size": 18}, {"id": "dup", "type": "box", "x": 20, "y": 146, "w": 210, "h": 44, "label": "1 · billing  ✕", "tone": "red", "size": 20}], "note": "기본 키 1은 이미 있어요. 기본 키는 겹칠 수 없어서 **거부**돼요. 덮어쓰지도 않아요.", "guess": {"ask": "기록 10이 가리키는 문서 1을 지우면?", "choices": ["지워져요", "거부돼요"], "answer": ["거부돼요"]}}, {"title": "문서 지우기", "remove": ["dup"], "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "DELETE FROM ARTICLES WHERE ARTICLE_ID = 1", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "거부: FOREIGN KEY constraint failed", "tone": "red", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 86, "w": 210, "h": 44, "label": "1 · account  ✕", "tone": "red", "size": 20}, {"id": "p10", "type": "arrow", "x": 374, "y": 108, "x2": 236, "y2": 108, "tone": "red"}], "note": "기록 10이 문서 1을 가리키고 있어서 지우기가 **거부**돼요. 지우면 기록 10이 고아가 되니까요. 끝 상태는 문서 1개, 기록 2개예요."}]}
```
:::

왼쪽은 문서 표, 오른쪽은 기록 표예요. 파란 화살표는 제대로 가리키는 외래 키, 빨간색은 거부되거나 주인 없는 것이에요. 맨 아래 줄이 지금 실행한 문장과 그 결과예요.

같은 문장을 sqlite3로 한 번에 돌리면 이래요.

```sql
CREATE TABLE ARTICLES (ARTICLE_ID INTEGER PRIMARY KEY, CATEGORY TEXT);
CREATE TABLE VIEW_LOGS (
  LOG_ID     INTEGER PRIMARY KEY,
  ARTICLE_ID INTEGER REFERENCES ARTICLES(ARTICLE_ID)
);
INSERT INTO ARTICLES VALUES (1, 'account');
INSERT INTO VIEW_LOGS VALUES (10, 1);          -- 1번 문서는 있어요
INSERT INTO VIEW_LOGS VALUES (11, 9);          -- 9번 문서는 없어요
SELECT 'FK 검사 꺼짐' AS STATE, COUNT(*) AS LOGS FROM VIEW_LOGS;
PRAGMA foreign_keys = ON;
INSERT INTO VIEW_LOGS VALUES (12, 9);          -- 이번에는?
INSERT INTO ARTICLES VALUES (1, 'billing');    -- 같은 기본 키
DELETE FROM ARTICLES WHERE ARTICLE_ID = 1;     -- 기록이 가리키는 문서 지우기
SELECT 'FK 검사 켜짐' AS STATE, COUNT(*) AS LOGS FROM VIEW_LOGS;
```

실행 결과 (sqlite3)

```text
STATE         LOGS
------------  ----
FK 검사 꺼짐  2
Runtime error near line 11: FOREIGN KEY constraint failed (19)
Runtime error near line 12: UNIQUE constraint failed: ARTICLES.ARTICLE_ID (19)
Runtime error near line 13: FOREIGN KEY constraint failed (19)
STATE         LOGS
------------  ----
FK 검사 켜짐  2
```

`PRAGMA` 줄만 빼고 PostgreSQL 17에서 돌리면 기록 11부터 거부돼서 첫 개수가 1이었어요. PostgreSQL과 MySQL(InnoDB)은 외래 키를 기본으로 검사해요.

## 왜 이렇게 돼요?

1. 기본 키가 겹치지 않아야 "행 하나를 고친다"가 정확히 한 행을 고쳐요.
2. 외래 키 검사가 없으면 고아 행이 조용히 쌓이고, JOIN에서 짝을 못 찾아 사라지거나 개수가 어긋나요.
3. 그래서 들어오는 순간 막아요. 나중에 찾아서 고치는 것보다 훨씬 싸거든요.

## 이럴 땐 조심해요

- **SQLite는 연결마다** `PRAGMA foreign_keys = ON`을 해야 해요. 공식 문서는 옛 버전과 맞추려고 기본이 꺼져 있다고 설명해요.
- **검사를 켜도 이미 들어간 고아 행은 그대로예요.** 위에서 켠 뒤에도 기록 수가 2인 이유예요.
- **지울 때 어떻게 할지 고를 수 있어요.** 기본은 위처럼 거부예요. `ON DELETE CASCADE`는 문서를 지우면 기록도 같이 지우고, `ON DELETE SET NULL`은 기록의 외래 키를 NULL로 바꿔요.
- **UNIQUE와 NULL**: NULL끼리는 같다고 보지 않아서 UNIQUE 열에 NULL이 여러 개 들어가요.
- **자연 키의 함정**: 이메일처럼 "안 바뀔 것 같은" 값도 바뀌거나 잘못 입력돼요. 그러면 그걸 가리키는 외래 키를 전부 함께 고쳐야 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**기본 키**

내 표 안에서 행 하나를 가리켜요. 겹치거나 NULL이면 거부해요.
:::
::: col
**외래 키**

다른 표의 기본 키를 가리켜요. 없는 값을 가리키면 거부해요(검사가 켜져 있을 때).
:::
::::

::: fold
**JavaScript를 안다면**

`Map`의 키도 겹칠 수 없지만, 같은 키로 `set`하면 앞의 값을 **조용히 덮어써요.** 데이터베이스의 기본 키는 덮어쓰지 않고 오류로 거부해요. 또 객체가 다른 객체를 가리킬 땐 참조를 들고 있어서 대상이 사라질 수 없지만, 외래 키는 값만 들고 있어서 검사가 없으면 대상이 사라질 수 있어요.

```javascript
const articles = new Map([[1, "account"]]);
articles.set(1, "billing");            // 같은 키: 오류 없이 덮어써요
console.log(articles);
```

실행 결과

```text
Map(1) { 1 => 'billing' }
```
:::

## 스스로 확인해 봐요

::: check
외래 키 검사를 켠 뒤에도 기록 표의 행 수가 2로 남은 이유는 무엇일까요?

검사는 켠 뒤에 들어오는 변경만 막아요. 꺼져 있을 때 들어간 기록 11(고아 행)은 그대로 남아요.
:::

::: check
문서를 지울 때 기록도 함께 지워지게 하려면 외래 키를 어떻게 선언할까요? 그 선택의 위험은 무엇일까요?

`REFERENCES ARTICLES(ARTICLE_ID) ON DELETE CASCADE`로 선언해요. 문서 하나를 실수로 지우면 그 문서의 열람 기록 전부가 함께 사라져요.
:::

::: check
안 보고 다시 해 보기: 검사가 켜진 상태에서 기록 (13, 1)을 넣고, 이어서 문서 1을 지우려 하면 각각 어떻게 될까요?

기록 13은 있는 문서 1을 가리켜서 들어가요. 문서 1은 기록 10과 13이 가리키고 있어서 지우기가 거부돼요.
:::
