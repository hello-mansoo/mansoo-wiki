---
{
  "title": "관계형 모델",
  "titleEn": "Relational Model",
  "summary": "데이터를 행과 열의 표로 두고, 표를 받아 표를 내는 연산으로만 물어봐요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["relational","sql","set"],
  "links": [
    {"to":"data-db/db-dbms","kind":"builds_on","reason":"관계형 모델은 DBMS가 데이터를 어떤 모양으로 저장하고 어떤 연산을 받을지 정한 약속이에요. DBMS가 무엇을 맡는지 먼저 보면 왜 이런 약속이 필요한지 보여요."},
    {"to":"data-db/keys","kind":"then","reason":"관계는 같은 행을 두 번 갖지 않는 집합이라서 행 하나를 가리킬 키가 필요하고, 표끼리도 기본 키와 외래 키로 이어져요."},
    {"to":"data-db/logical-query-order","kind":"then","reason":"SQL 한 문장은 선택·투영·조인 같은 관계 연산을 정해진 순서로 이은 거예요. 연산을 알면 논리적 실행 순서가 왜 그 모양인지 보여요."},
    {"to":"data-db/set-operations","kind":"then","reason":"관계가 행의 집합이라서 합집합·교집합·차집합 같은 집합 연산을 표에 그대로 쓸 수 있어요."},
    {"to":"javascript/array-methods","kind":"related","reason":"JavaScript 배열의 filter는 행을 거르는 선택, map은 열을 고르는 투영과 같은 일을 해요. 둘 다 원본을 바꾸지 않고 새 묶음을 돌려줘요."}
  ],
  "sources": [
    {"title":"A Relational Model of Data for Large Shared Data Banks (E. F. Codd), Communications of the ACM 13(6), 1970","url":"https://doi.org/10.1145/362384.362685","publisher":"ACM","kind":"paper","accessed":"2026-12-21"},
    {"title":"Database System Concepts, 7th ed., Ch. 2 Introduction to the Relational Model","publisher":"McGraw-Hill (Silberschatz, Korth, Sudarshan)","kind":"book","accessed":"2026-12-21"},
    {"title":"SQLite — SELECT","url":"https://www.sqlite.org/lang_select.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

저장 방식이 바뀔 때마다 프로그램을 다시 짜야 한다면 어떨까요? 1960년대 데이터 시스템이 그랬어요. 프로그램이 "이 레코드의 다음 포인터를 따라가라"처럼 저장 구조를 직접 알아야 했거든요.

1970년 에드거 코드(E. F. Codd)는 사용자가 **기계 안에서 데이터가 어떻게 놓였는지 몰라도 되게** 하자고 제안했어요. 데이터는 표로만 보이고, 질문은 "어떤 표에서 어떤 조건의 행을" 같은 연산으로만 하자는 거예요. 이게 관계형 모델(Relational Model)이고, SQL은 이 모델 위에 만든 언어예요.

## 이름부터 알고 가요

- **관계(Relation)**: 같은 모양의 행들을 모은 집합이에요. SQL에서는 테이블(Table)이라고 해요.
- **튜플(Tuple)**: 관계의 원소 하나, 곧 SQL의 행(Row)이에요.
- **속성(Attribute)**: 이름이 붙은 칸, 곧 SQL의 열(Column)이에요.
- **도메인(Domain)**: 한 속성이 가질 수 있는 값의 범위예요. 정수, 날짜 같은 거죠.
- **관계 대수(Relational Algebra)**: 관계를 받아 관계를 내는 연산들이에요. 교과서에서는 그리스 문자로 적어요.
  - **선택(Selection)**: 조건에 맞는 행만 남겨요. 기호는 시그마(σ), SQL에서는 `WHERE`예요.
  - **투영(Projection)**: 원하는 열만 남겨요. 기호는 파이(π), SQL에서는 `SELECT 열 목록`이에요.
  - **조인(Join)**: 두 관계에서 조건이 맞는 행끼리 붙여요. 기호는 나비넥타이 모양(⋈), SQL에서는 `JOIN`이에요.
- **닫힘(Closure)**: 연산 결과가 다시 관계라서, 그 결과에 또 연산을 걸 수 있다는 성질이에요.

선택은 가로 줄을 오려 내는 가위, 투영은 세로 줄을 오려 내는 가위라고 생각하면 쉬워요. 오려 낸 조각도 여전히 표라서 또 오릴 수 있고요.

## 한 칸씩 따라가 봐요

문서 표 `ARTICLES` 하나에서 시작해요. 행 5개, 열 3개예요.

| ARTICLE_ID | CATEGORY | WRITER_NAME |
|---|---|---|
| 1 | account | Aira |
| 2 | account | Dexa |
| 3 | billing | Jun |
| 4 | notice | Mina |
| 5 | notice | Dexa |

이 표에 질의 네 개를 차례로 걸어요. 연산은 원래 표를 바꾸지 않고 **새 표**를 내요.

::: sketch
```json
{"caption": "선택은 가로로, 투영은 세로로 자르고, 결과는 늘 다시 표예요", "kind": "frames", "width": 640, "height": 340, "frames": [{"title": "처음", "add": [{"id": "h0", "type": "box", "x": 20, "y": 18, "w": 126, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h1", "type": "box", "x": 160, "y": 18, "w": 156, "h": 34, "label": "CATEGORY", "tone": "mute", "size": 18}, {"id": "h2", "type": "box", "x": 330, "y": 18, "w": 156, "h": 34, "label": "WRITER_NAME", "tone": "mute", "size": 18}, {"id": "c1_0", "type": "box", "x": 20, "y": 62, "w": 126, "h": 38, "label": "1", "size": 20}, {"id": "c1_1", "type": "box", "x": 160, "y": 62, "w": 156, "h": 38, "label": "account", "size": 20}, {"id": "c1_2", "type": "box", "x": 330, "y": 62, "w": 156, "h": 38, "label": "Aira", "size": 20}, {"id": "c2_0", "type": "box", "x": 20, "y": 108, "w": 126, "h": 38, "label": "2", "size": 20}, {"id": "c2_1", "type": "box", "x": 160, "y": 108, "w": 156, "h": 38, "label": "account", "size": 20}, {"id": "c2_2", "type": "box", "x": 330, "y": 108, "w": 156, "h": 38, "label": "Dexa", "size": 20}, {"id": "c3_0", "type": "box", "x": 20, "y": 154, "w": 126, "h": 38, "label": "3", "size": 20}, {"id": "c3_1", "type": "box", "x": 160, "y": 154, "w": 156, "h": 38, "label": "billing", "size": 20}, {"id": "c3_2", "type": "box", "x": 330, "y": 154, "w": 156, "h": 38, "label": "Jun", "size": 20}, {"id": "c4_0", "type": "box", "x": 20, "y": 200, "w": 126, "h": 38, "label": "4", "size": 20}, {"id": "c4_1", "type": "box", "x": 160, "y": 200, "w": 156, "h": 38, "label": "notice", "size": 20}, {"id": "c4_2", "type": "box", "x": 330, "y": 200, "w": 156, "h": 38, "label": "Mina", "size": 20}, {"id": "c5_0", "type": "box", "x": 20, "y": 246, "w": 126, "h": 38, "label": "5", "size": 20}, {"id": "c5_1", "type": "box", "x": 160, "y": 246, "w": 156, "h": 38, "label": "notice", "size": 20}, {"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "size": 20}], "note": "행 5개, 열 3개인 표예요. 이 표 자체는 끝까지 바뀌지 않아요. 연산마다 새 표가 나와요.", "guess": {"ask": "선택 CATEGORY = 'notice' 뒤에 남는 행은?", "choices": ["1행", "2행", "3행", "5행"], "answer": ["2행"]}}, {"title": "선택", "add": [{"id": "c1_0", "type": "box", "x": 20, "y": 62, "w": 126, "h": 38, "label": "1", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_1", "type": "box", "x": 160, "y": 62, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_2", "type": "box", "x": 330, "y": 62, "w": 156, "h": 38, "label": "Aira", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_0", "type": "box", "x": 20, "y": 108, "w": 126, "h": 38, "label": "2", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_1", "type": "box", "x": 160, "y": 108, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_2", "type": "box", "x": 330, "y": 108, "w": 156, "h": 38, "label": "Dexa", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_0", "type": "box", "x": 20, "y": 154, "w": 126, "h": 38, "label": "3", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_1", "type": "box", "x": 160, "y": 154, "w": 156, "h": 38, "label": "billing", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_2", "type": "box", "x": 330, "y": 154, "w": 156, "h": 38, "label": "Jun", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_0", "type": "box", "x": 20, "y": 200, "w": 126, "h": 38, "label": "4", "tone": "blue", "size": 20}, {"id": "c4_1", "type": "box", "x": 160, "y": 200, "w": 156, "h": 38, "label": "notice", "tone": "blue", "size": 20}, {"id": "c4_2", "type": "box", "x": 330, "y": 200, "w": 156, "h": 38, "label": "Mina", "tone": "blue", "size": 20}, {"id": "c5_0", "type": "box", "x": 20, "y": 246, "w": 126, "h": 38, "label": "5", "tone": "blue", "size": 20}, {"id": "c5_1", "type": "box", "x": 160, "y": 246, "w": 156, "h": 38, "label": "notice", "tone": "blue", "size": 20}, {"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "tone": "blue", "size": 20}], "note": "선택은 **가로로** 잘라요. 조건이 참인 2행만 남고, 열 3개는 그대로예요. SQL의 WHERE예요.", "guess": {"ask": "원래 표를 WRITER_NAME으로 투영하면 몇 행?", "choices": ["2행", "4행", "5행"], "answer": ["5행"]}}, {"title": "투영", "add": [{"id": "c1_0", "type": "box", "x": 20, "y": 62, "w": 126, "h": 38, "label": "1", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_1", "type": "box", "x": 160, "y": 62, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_2", "type": "box", "x": 330, "y": 62, "w": 156, "h": 38, "label": "Aira", "tone": "blue", "size": 20}, {"id": "c2_0", "type": "box", "x": 20, "y": 108, "w": 126, "h": 38, "label": "2", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_1", "type": "box", "x": 160, "y": 108, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_2", "type": "box", "x": 330, "y": 108, "w": 156, "h": 38, "label": "Dexa", "tone": "blue", "size": 20}, {"id": "c3_0", "type": "box", "x": 20, "y": 154, "w": 126, "h": 38, "label": "3", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_1", "type": "box", "x": 160, "y": 154, "w": 156, "h": 38, "label": "billing", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_2", "type": "box", "x": 330, "y": 154, "w": 156, "h": 38, "label": "Jun", "tone": "blue", "size": 20}, {"id": "c4_0", "type": "box", "x": 20, "y": 200, "w": 126, "h": 38, "label": "4", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_1", "type": "box", "x": 160, "y": 200, "w": 156, "h": 38, "label": "notice", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_2", "type": "box", "x": 330, "y": 200, "w": 156, "h": 38, "label": "Mina", "tone": "blue", "size": 20}, {"id": "c5_0", "type": "box", "x": 20, "y": 246, "w": 126, "h": 38, "label": "5", "tone": "done", "fill": "solid", "size": 20}, {"id": "c5_1", "type": "box", "x": 160, "y": 246, "w": 156, "h": 38, "label": "notice", "tone": "done", "fill": "solid", "size": 20}, {"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "tone": "blue", "size": 20}], "note": "투영은 **세로로** 잘라요. 원래 표에서 WRITER_NAME 열만 남기니 행은 5개 그대로예요. Dexa가 두 번 나와요.", "guess": {"ask": "DISTINCT를 붙이면 몇 행?", "choices": ["3행", "4행", "5행"], "answer": ["4행"]}}, {"title": "DISTINCT", "add": [{"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "tone": "done", "fill": "solid", "size": 20}, {"id": "dup", "type": "text", "x": 504, "y": 265, "label": "중복 ✕", "tone": "red", "size": 18}], "note": "같은 값은 하나만 남겨요. 두 번째 Dexa가 빠져서 **4행**이에요. SQL 표는 원래 중복을 허용해서, 집합처럼 쓰려면 DISTINCT가 필요해요.", "guess": {"ask": "선택 결과(notice 2행)를 다시 WRITER_NAME으로 투영하면?", "choices": ["Mina, Dexa", "Aira, Dexa", "오류"], "answer": ["Mina, Dexa"]}}, {"title": "닫힘", "remove": ["dup"], "add": [{"id": "c1_0", "type": "box", "x": 20, "y": 62, "w": 126, "h": 38, "label": "1", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_1", "type": "box", "x": 160, "y": 62, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_2", "type": "box", "x": 330, "y": 62, "w": 156, "h": 38, "label": "Aira", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_0", "type": "box", "x": 20, "y": 108, "w": 126, "h": 38, "label": "2", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_1", "type": "box", "x": 160, "y": 108, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_2", "type": "box", "x": 330, "y": 108, "w": 156, "h": 38, "label": "Dexa", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_0", "type": "box", "x": 20, "y": 154, "w": 126, "h": 38, "label": "3", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_1", "type": "box", "x": 160, "y": 154, "w": 156, "h": 38, "label": "billing", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_2", "type": "box", "x": 330, "y": 154, "w": 156, "h": 38, "label": "Jun", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_0", "type": "box", "x": 20, "y": 200, "w": 126, "h": 38, "label": "4", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_1", "type": "box", "x": 160, "y": 200, "w": 156, "h": 38, "label": "notice", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_2", "type": "box", "x": 330, "y": 200, "w": 156, "h": 38, "label": "Mina", "tone": "blue", "size": 20}, {"id": "c5_0", "type": "box", "x": 20, "y": 246, "w": 126, "h": 38, "label": "5", "tone": "done", "fill": "solid", "size": 20}, {"id": "c5_1", "type": "box", "x": 160, "y": 246, "w": 156, "h": 38, "label": "notice", "tone": "done", "fill": "solid", "size": 20}, {"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "tone": "blue", "size": 20}, {"id": "res", "type": "text", "x": 20, "y": 314, "label": "결과: Mina, Dexa", "tone": "blue", "size": 20}], "note": "선택이 낸 결과도 표라서 그 위에 투영을 또 걸 수 있어요. 남는 값은 **Mina, Dexa**예요. 서브쿼리가 되는 이유가 이 닫힘 성질이에요."}]}
```
:::

옅게 칠한 칸은 연산이 버린 칸, 파란 테두리는 연산이 남긴 칸이에요. 원래 표는 한 번도 바뀌지 않아요.

```sql
SELECT * FROM ARTICLES WHERE CATEGORY = 'notice';      -- 선택: 행 거르기
SELECT WRITER_NAME FROM ARTICLES;                       -- 투영: 열 고르기
SELECT DISTINCT WRITER_NAME FROM ARTICLES;              -- 중복 제거
SELECT WRITER_NAME FROM (SELECT * FROM ARTICLES WHERE CATEGORY = 'notice');  -- 결과도 표라서 또 연산
```

실행 결과 (sqlite3)

```text
ARTICLE_ID  CATEGORY  WRITER_NAME
----------  --------  -----------
4           notice    Mina
5           notice    Dexa
WRITER_NAME
-----------
Aira
Dexa
Jun
Mina
Dexa
WRITER_NAME
-----------
Aira
Dexa
Jun
Mina
WRITER_NAME
-----------
Mina
Dexa
```

## 왜 이렇게 돼요?

1. 연산의 입력과 출력이 모두 표예요. 그래서 작은 연산을 레고처럼 쌓아 긴 질의를 만들 수 있어요.
2. 질의는 "무엇을"만 말하고 "어떻게"는 말하지 않아요.
3. 그래서 DBMS는 같은 뜻의 더 빠른 순서(먼저 거르고 나중에 붙이기 등)로 바꿔 실행할 수 있어요. Codd의 논문이 말한 데이터 독립성(Data Independence)이 실제로 주는 효과예요.

## 이럴 땐 조심해요

- **SQL 표는 집합이 아니라 중복을 허용하는 묶음(Multiset, bag)이에요.** 둘째 질의처럼 투영만 하면 같은 값이 여러 번 남아요. 집합처럼 쓰려면 `DISTINCT`를 붙이거나 기본 키를 둬요.
- **행에는 순서가 없어요.** 위 결과가 번호 순으로 나온 건 sqlite3가 저장 순서대로 읽었기 때문이에요. 같은 `DISTINCT` 질의를 PostgreSQL 17에서 돌리니 Dexa, Jun, Aira, Mina 순서로 나왔어요. 순서가 필요하면 `ORDER BY`를 써요.
- **NULL**은 순수 관계형 모델에 없던 것을 SQL이 더한 거예요. 그래서 참·거짓 말고 "모름"이 끼어들어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**선택(WHERE)**

가로로 잘라요. 행 수가 줄고 열은 그대로예요.
:::
::: col
**투영(SELECT 열 목록)**

세로로 잘라요. 열 수가 줄고 행 수는 그대로예요. 중복은 `DISTINCT`가 없애요.
:::
::::

::: fold
**JavaScript를 안다면**

`filter`가 선택, `map`이 투영, `Set`이 중복 제거예요. 다른 점은 실행 방법이에요. JavaScript는 쓴 순서대로 배열을 돌지만, SQL은 DBMS가 인덱스를 쓰거나 순서를 바꿔 실행할 수 있어요.

```javascript
const articles = [[1, "account", "Aira"], [2, "account", "Dexa"], [3, "billing", "Jun"], [4, "notice", "Mina"], [5, "notice", "Dexa"]]
  .map(([id, category, writer]) => ({ id, category, writer }));
const notice = articles.filter(a => a.category === "notice").map(a => a.writer);   // 선택 → 투영
const unique = [...new Set(articles.map(a => a.writer))];                          // 투영 → 중복 제거
console.log(notice, unique);
```

실행 결과

```text
[ 'Mina', 'Dexa' ] [ 'Aira', 'Dexa', 'Jun', 'Mina' ]
```
:::

## 스스로 확인해 봐요

::: check
투영만 했는데 행 수가 줄지 않은 이유는 무엇일까요? 줄이려면 무엇을 붙여야 할까요?

SQL 표는 중복을 허용하는 묶음이라서 열을 골라도 행 수는 그대로예요. 같은 값을 하나로 줄이려면 `DISTINCT`를 붙여요.
:::

::: check
"결과가 다시 표다"라는 성질이 없다면 어떤 SQL 문법이 불가능해질까요?

`FROM (SELECT …)` 같은 서브쿼리, `WITH`로 이름 붙인 중간 결과, 집합 연산처럼 결과를 다시 입력으로 쓰는 문법이 모두 불가능해져요.
:::

::: check
안 보고 다시 해 보기: `CATEGORY = 'account'`로 선택한 뒤 `WRITER_NAME`으로 투영하면 무엇이 남을까요?

1번, 2번 행이 남고, 투영하면 Aira, Dexa 두 값이에요. 이번에는 겹치는 이름이 없어서 `DISTINCT`를 붙여도 같아요.
:::
