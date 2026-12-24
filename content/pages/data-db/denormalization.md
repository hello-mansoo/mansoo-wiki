---
{
  "title": "비정규화",
  "titleEn": "Denormalization",
  "summary": "읽기를 빠르게 하려고 같은 사실의 복사본이나 미리 계산한 값을 일부러 한 곳 더 둬요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["denormalization","schema","performance"],
  "links": [
    {"to":"data-db/normalization","kind":"builds_on","reason":"무엇이 중복인지는 정규화로 먼저 나눠 봐야 보여요. 비정규화는 그중 어느 중복을 감수할지 고르는 일이에요."},
    {"to":"data-db/transactions-acid","kind":"builds_on","reason":"비정규화한 원본과 복사본은 같은 트랜잭션에서 함께 바꿔야 둘이 어긋난 채로 남지 않아요. 그 '전부 아니면 전무'를 트랜잭션이 보장해요."},
    {"to":"data-db/cache-consistency","kind":"related","reason":"DB 안의 복사본 열과 DB 밖의 캐시는 같은 문제를 겪어요. 원본이 바뀐 뒤 복사본이 늦게 따라오면 낡은 값을 읽게 돼요."},
    {"to":"data-db/oltp-olap","kind":"then","reason":"분석용 데이터 웨어하우스의 스타 스키마는 JOIN을 줄이려고 차원 표를 넓게 펼친 비정규화 설계예요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — Materialized Views","url":"https://www.postgresql.org/docs/current/rules-materializedviews.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"Designing Data-Intensive Applications, Ch. 2–3 (Martin Kleppmann)","url":"https://dataintensive.net/","publisher":"O'Reilly","kind":"book","accessed":"2026-12-21"},
    {"title":"SQLite — CREATE TRIGGER","url":"https://www.sqlite.org/lang_createtrigger.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

문서 목록 화면에 열람 수를 보여 준다고 해 봐요. 화면을 열 때마다 열람 기록 수백만 줄을 문서별로 세야 할까요? 목록이 1초에 수백 번 열리면 같은 계산을 계속 되풀이하게 돼요.

그래서 문서 표에 `VIEW_COUNT` 열을 두고, 기록이 들어올 때 1씩 올려 둬요. 이렇게 **읽기를 위해 일부러 중복을 두는 것**이 비정규화(Denormalization)예요. 대가는 하나예요. 같은 사실이 두 곳에 있으니 둘이 어긋날 수 있어요.

## 이름부터 알고 가요

- **원본(Source of Truth)**: 사실이 처음 기록되는 곳이에요. 여기서는 열람 기록 표 `VIEW_LOGS`예요.
- **파생 값(Derived Value)**: 원본에서 계산해 낼 수 있는 값이에요. 열람 수, 합계, 잔액 같은 거죠.
- **요약 표(Summary Table)**: 파생 값을 미리 모아 둔 표예요. 일별 열람 수 같은 거요.
- **구체화된 뷰(Materialized View)**: 질의 결과를 실제로 저장해 두는 뷰예요. PostgreSQL은 `REFRESH MATERIALIZED VIEW`를 실행할 때만 다시 계산해요.
- **대사(Reconciliation)**: 복사본과 원본에서 다시 계산한 값을 견줘서 어긋남을 찾는 일이에요.

가계부를 떠올려 보세요. 거래 내역이 원본이고, 맨 아래 "잔액" 칸이 복사본이에요. 잔액을 적어 두면 매번 다 더하지 않아도 되지만, 거래 하나를 적고 잔액 고치기를 깜빡하면 틀린 잔액을 보게 되죠.

## 한 칸씩 따라가 봐요

처음엔 문서 1의 기록이 2건, 문서 2의 기록이 1건이에요. 복사본 `VIEW_COUNT`도 2와 1로 맞아요. 여기에 사건 두 개가 들어와요.

::: sketch
```json
{"caption": "복사본 열이 원본과 어긋났다가 대사와 재계산으로 다시 맞는 모습", "kind": "frames", "width": 720, "height": 350, "frames": [{"title": "처음", "add": [{"id": "ta", "type": "text", "x": 20, "y": 22, "label": "ARTICLES · 복사본", "tone": "mute", "size": 18}, {"id": "tl", "type": "text", "x": 462, "y": 22, "label": "VIEW_LOGS · 원본", "tone": "mute", "size": 18}, {"id": "ah0", "type": "box", "x": 20, "y": 46, "w": 130, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "ah1", "type": "box", "x": 156, "y": 46, "w": 138, "h": 34, "label": "VIEW_COUNT", "tone": "mute", "size": 18}, {"id": "lh0", "type": "box", "x": 462, "y": 46, "w": 104, "h": 34, "label": "LOG_ID", "tone": "mute", "size": 18}, {"id": "lh1", "type": "box", "x": 572, "y": 46, "w": 132, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "a1_0", "type": "box", "x": 20, "y": 90, "w": 130, "h": 32, "label": "1", "size": 18}, {"id": "a1_1", "type": "box", "x": 156, "y": 90, "w": 138, "h": 32, "label": "2", "size": 18}, {"id": "a2_0", "type": "box", "x": 20, "y": 130, "w": 130, "h": 32, "label": "2", "size": 18}, {"id": "a2_1", "type": "box", "x": 156, "y": 130, "w": 138, "h": 32, "label": "1", "size": 18}, {"id": "l1_0", "type": "box", "x": 462, "y": 90, "w": 104, "h": 32, "label": "1", "size": 18}, {"id": "l1_1", "type": "box", "x": 572, "y": 90, "w": 132, "h": 32, "label": "1", "size": 18}, {"id": "l2_0", "type": "box", "x": 462, "y": 130, "w": 104, "h": 32, "label": "2", "size": 18}, {"id": "l2_1", "type": "box", "x": 572, "y": 130, "w": 132, "h": 32, "label": "1", "size": 18}, {"id": "l3_0", "type": "box", "x": 462, "y": 170, "w": 104, "h": 32, "label": "3", "size": 18}, {"id": "l3_1", "type": "box", "x": 572, "y": 170, "w": 132, "h": 32, "label": "2", "size": 18}], "note": "문서 1의 기록은 2건, 문서 2는 1건이에요. 복사본 VIEW_COUNT도 2와 1로 원본과 맞아요.", "guess": {"ask": "사건 1 뒤 문서 2의 VIEW_COUNT는?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "사건 1", "add": [{"id": "l4_0", "type": "box", "x": 462, "y": 210, "w": 104, "h": 32, "label": "4", "tone": "blue", "size": 18}, {"id": "l4_1", "type": "box", "x": 572, "y": 210, "w": 132, "h": 32, "label": "2", "tone": "blue", "size": 18}, {"id": "a2_1", "type": "box", "x": 156, "y": 130, "w": 138, "h": 32, "label": "2", "tone": "blue", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 322, "label": "BEGIN · 기록 4 넣기 + 문서 2에 +1 · COMMIT", "tone": "blue", "size": 18}], "note": "기록 4(문서 2)를 넣고 같은 트랜잭션에서 복사본도 +1 했어요. 문서 2는 기록 2건, 복사본 **2**로 맞아요.", "guess": {"ask": "사건 2(기록 5만 넣음) 뒤 문서 1의 VIEW_COUNT는?", "choices": ["2", "3"], "answer": ["2"]}}, {"title": "사건 2", "add": [{"id": "l4_0", "type": "box", "x": 462, "y": 210, "w": 104, "h": 32, "label": "4", "size": 18}, {"id": "l4_1", "type": "box", "x": 572, "y": 210, "w": 132, "h": 32, "label": "2", "size": 18}, {"id": "l5_0", "type": "box", "x": 462, "y": 250, "w": 104, "h": 32, "label": "5", "tone": "red", "size": 18}, {"id": "l5_1", "type": "box", "x": 572, "y": 250, "w": 132, "h": 32, "label": "1", "tone": "red", "size": 18}, {"id": "a2_1", "type": "box", "x": 156, "y": 130, "w": 138, "h": 32, "label": "2", "size": 18}, {"id": "a1_1", "type": "box", "x": 156, "y": 90, "w": 138, "h": 32, "label": "2", "tone": "red", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 322, "label": "기록 5만 넣기 (복사본 갱신 빠짐)", "tone": "red", "size": 18}], "note": "기록 5(문서 1)는 들어갔는데 복사본 갱신이 빠졌어요. 문서 1의 기록은 3건인데 복사본은 **2에 머물러요.** 화면은 틀린 값을 보여요.", "guess": {"ask": "원본에서 다시 세면 문서 1은?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "대사", "add": [{"id": "ah2", "type": "box", "x": 300, "y": 46, "w": 138, "h": 34, "label": "RECOUNTED", "tone": "mute", "size": 18}, {"id": "a1_2", "type": "box", "x": 300, "y": 90, "w": 138, "h": 32, "label": "3", "tone": "red", "size": 18}, {"id": "a2_2", "type": "box", "x": 300, "y": 130, "w": 138, "h": 32, "label": "2", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 322, "label": "대사: 문서 1  2 ≠ 3", "tone": "red", "size": 18}], "note": "원본에서 다시 센 값을 옆에 붙여 견줘요. 문서 1은 복사본 2, 다시 센 값 **3**로 어긋나요. 문서 2는 맞아요.", "guess": {"ask": "복구 뒤 문서 1의 VIEW_COUNT는?", "choices": ["2", "3", "5"], "answer": ["3"]}}, {"title": "복구", "add": [{"id": "l5_0", "type": "box", "x": 462, "y": 250, "w": 104, "h": 32, "label": "5", "size": 18}, {"id": "l5_1", "type": "box", "x": 572, "y": 250, "w": 132, "h": 32, "label": "1", "size": 18}, {"id": "a1_1", "type": "box", "x": 156, "y": 90, "w": 138, "h": 32, "label": "3", "tone": "blue", "size": 18}, {"id": "a1_2", "type": "box", "x": 300, "y": 90, "w": 138, "h": 32, "label": "3", "tone": "blue", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 322, "label": "복구: 원본에서 다시 세어 덮어쓰기", "tone": "blue", "size": 18}], "note": "원본에서 다시 세어 덮어썼어요. 문서 1은 **3**, 문서 2는 2로 다시 맞아요. 원본이 남아 있어서 고칠 수 있었어요."}]}
```
:::

왼쪽은 복사본을 든 문서 표, 오른쪽은 원본인 기록 표예요. 빨간색이 원본과 어긋난 곳, 파란색이 방금 맞게 바뀐 곳이에요.

같은 일을 sqlite3로 돌려 봐요.

```sql
CREATE TABLE ARTICLES  (ARTICLE_ID INTEGER PRIMARY KEY, VIEW_COUNT INTEGER NOT NULL);
CREATE TABLE VIEW_LOGS (LOG_ID INTEGER PRIMARY KEY, ARTICLE_ID INTEGER);
INSERT INTO ARTICLES  VALUES (1, 2), (2, 1);           -- 복사본: 열람 수
INSERT INTO VIEW_LOGS VALUES (1, 1), (2, 1), (3, 2);   -- 원본: 열람 기록

-- 사건 1: 기록과 복사본을 한 트랜잭션으로 함께 바꿔요
BEGIN;
INSERT INTO VIEW_LOGS VALUES (4, 2);
UPDATE ARTICLES SET VIEW_COUNT = VIEW_COUNT + 1 WHERE ARTICLE_ID = 2;
COMMIT;

-- 사건 2: 기록만 들어가고 복사본 갱신이 빠졌어요(배치 적재, 코드 누락 등)
INSERT INTO VIEW_LOGS VALUES (5, 1);

-- 대사: 복사본과 원본에서 다시 센 값을 견줘요
SELECT A.ARTICLE_ID, A.VIEW_COUNT AS STORED, COUNT(V.LOG_ID) AS RECOUNTED
FROM ARTICLES A LEFT JOIN VIEW_LOGS V ON V.ARTICLE_ID = A.ARTICLE_ID
GROUP BY A.ARTICLE_ID
ORDER BY A.ARTICLE_ID;

-- 복구: 원본에서 다시 세어 덮어써요
UPDATE ARTICLES SET VIEW_COUNT =
  (SELECT COUNT(*) FROM VIEW_LOGS V WHERE V.ARTICLE_ID = ARTICLES.ARTICLE_ID);
SELECT * FROM ARTICLES;
```

실행 결과 (sqlite3)

```text
ARTICLE_ID  STORED  RECOUNTED
----------  ------  ---------
1           2       3
2           2       2
ARTICLE_ID  VIEW_COUNT
----------  ----------
1           3
2           2
```

대사 질의가 문서 1의 차이(2와 3)를 찾았고, 복구가 원본에서 다시 세어 덮어썼어요. 원본이 남아 있어서 복구할 수 있었어요.

## 왜 이렇게 돼요?

1. 읽기가 쓰기보다 훨씬 많으면, 쓸 때 한 번 더 일하고 읽을 때 계산을 아끼는 쪽이 전체 일이 적어요.
2. 그런데 복사본을 바꾸는 길이 하나라도 빠지면(사건 2) 어긋남이 생겨요.
3. 그래서 **원본은 지우지 않고**, 복사본은 언제든 원본에서 다시 만들 수 있게 둬요. 복사본을 고치는 방법이 "다시 계산"이어야 안전해요.

## 이럴 땐 조심해요

- **트리거(Trigger)로 갱신을 DB 안에 두면** 앱 코드 누락은 막지만, 쓰기마다 일이 늘어요. 인기 문서 하나의 카운터처럼 한 행에 쓰기가 몰리면 그 행이 병목이 돼요.
- **구체화된 뷰는 새로 고치기 전까지 낡은 값이에요.** PostgreSQL 17에서 문서 1의 기록이 2건일 때 문서별 열람 수 뷰를 만들고 1건을 더 넣었더니 뷰는 2를 보였고, `REFRESH MATERIALIZED VIEW` 뒤에야 3이 됐어요. "얼마나 낡아도 되는가"를 먼저 정해요.
- **원본 없이 복사본만 남기면**(기록은 지우고 합계만 보관) 틀렸을 때 고칠 방법이 없어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**정규화**

사실을 한 곳에만 둬요. 고칠 곳이 하나라 안전하지만, 읽을 때 세거나 JOIN해야 해요.
:::
::: col
**비정규화**

복사본을 한 곳 더 둬요. 읽기가 빠르지만, 어긋남을 찾는 대사와 다시 계산하는 길을 함께 만들어야 해요.
:::
::::

::: fold
**JavaScript를 안다면**

화면 상태에서도 같은 일이 생겨요. 장바구니 총액을 따로 들고 있으면, 상품을 넣을 때 총액 고치기를 빠뜨리는 버그가 생기죠. 그래서 "파생 값은 저장하지 말고 계산하라"는 원칙이 있어요. 비정규화는 그 원칙을 **알면서** 어기는 거예요.

```javascript
const cart = { items: [5000, 3000], total: 8000 };   // total은 items에서 계산할 수 있는 복사본이에요
cart.items.push(2000);                               // total 고치는 걸 잊었어요
console.log(cart.total, cart.items.reduce((a, b) => a + b, 0));
```

실행 결과

```text
8000 10000
```
:::

## 스스로 확인해 봐요

::: check
사건 2 뒤 화면의 열람 수가 틀렸어요. 원본 표가 없었다면 무엇을 할 수 없었을까요?

어긋남을 찾는 대사도, 맞는 값으로 되돌리는 재계산도 할 수 없어요. 견줄 기준과 다시 셀 재료가 모두 원본에 있거든요.
:::

::: check
`VIEW_COUNT` 열을 두기 전에 스스로 물어야 할 질문 두 가지를 말해 보세요.

매번 원본에서 세면 실제로 너무 느린가요? 그리고 복사본이 얼마나 오래 틀려도 괜찮고, 틀렸을 때 어떻게 찾아 다시 계산할 건가요?
:::

::: check
안 보고 다시 해 보기: 사건 2 대신 "기록 5를 넣고 문서 1의 `VIEW_COUNT`를 같은 트랜잭션에서 +1"했다면 대사 결과는 어땠을까요?

문서 1은 복사본 3, 다시 센 값 3으로 맞아요. 문서 2도 2와 2라서 어긋난 곳이 없어요.
:::
