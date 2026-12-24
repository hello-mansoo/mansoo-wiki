---
{
  "title": "트랜잭션과 ACID",
  "titleEn": "Transaction · ACID (Atomicity, Consistency, Isolation, Durability)",
  "summary": "여러 변경을 '전부 반영 아니면 전부 취소'인 한 단위로 묶고, 그 단위가 지킬 네 가지 약속이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["transaction","acid","database"],
  "links": [
    {"to":"data-db/db-dbms","kind":"builds_on","reason":"DBMS가 동시 접근과 장애 복구를 맡는다고 했죠. 그 약속을 사용자에게 드러내는 단위가 트랜잭션이에요."},
    {"to":"data-db/isolation-levels","kind":"then","reason":"ACID의 I(격리성)는 한 단계가 아니라 여러 격리 수준이 있어요. 수준마다 어떤 이상 현상을 허용하는지가 다음 주제예요."},
    {"to":"data-db/locks-mvcc","kind":"then","reason":"트랜잭션의 원자성과 격리성을 실제로 만드는 장치가 락과 행 버전(MVCC)이에요."},
    {"to":"cs/race-condition-lock","kind":"related","reason":"여러 문장을 한 덩어리로 보이게 하는 트랜잭션은, 여러 줄의 코드를 끼어들기 없이 실행하게 하는 임계 구역과 목적이 같아요."}
  ],
  "sources": [
    {"title":"Principles of Transaction-Oriented Database Recovery (T. Haerder, A. Reuter), ACM Computing Surveys 15(4), 1983","url":"https://doi.org/10.1145/289.291","publisher":"ACM","kind":"paper","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Transactions (tutorial)","url":"https://www.postgresql.org/docs/current/tutorial-transactions.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Write-Ahead Logging (WAL)","url":"https://www.postgresql.org/docs/current/wal-intro.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — Atomic Commit / BEGIN TRANSACTION","url":"https://www.sqlite.org/lang_transaction.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — ON CONFLICT clause (ABORT keeps the transaction active)","url":"https://www.sqlite.org/lang_conflict.html","publisher":"SQLite","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

계좌 A에서 B로 150원을 보낸다고 해 봐요. 문장은 두 개예요. "B에 150 더하기"와 "A에서 150 빼기". 첫 문장만 성공하고 둘째가 실패하면, 돈이 **새로 생겨나요**. 두 문장 사이에 서버가 꺼져도 마찬가지고요.

트랜잭션(Transaction)은 여러 문장을 하나로 묶어요. 끝까지 성공하면 한꺼번에 확정(Commit)하고, 중간에 실패하면 처음 상태로 되돌려요(Rollback). 1983년 Haerder와 Reuter가 이 약속을 ACID라는 네 글자로 정리했어요.

## 이름부터 알고 가요

- **트랜잭션(Transaction)**: BEGIN으로 시작해 COMMIT(확정)이나 ROLLBACK(취소)으로 끝나는 작업 단위예요. BEGIN 없이 보낸 문장은 문장 하나가 곧 트랜잭션이에요(자동 확정, Autocommit).
- **원자성(Atomicity)**: 전부 반영되거나 전부 취소돼요. 반쯤 된 상태는 남지 않아요.
- **일관성(Consistency)**: 트랜잭션 전후로 제약 조건(CHECK, 외래 키 등)이 지켜져요. "총액은 그대로" 같은 업무 규칙은 앱이 트랜잭션을 올바로 짜야 지켜져요.
- **격리성(Isolation)**: 동시에 도는 트랜잭션이 서로의 중간 상태를 보지 않아요. 얼마나 엄격한지는 격리 수준이 정해요.
- **지속성(Durability)**: COMMIT이 끝났다고 답한 변경은 바로 뒤에 전원이 꺼져도 남아요. 변경 내용을 먼저 로그(미리 쓰기 로그, Write-Ahead Log, WAL)에 적어 디스크에 확정한 뒤 성공을 알리기 때문이에요.

장바구니 결제를 떠올려 보세요. 카드 승인, 재고 차감, 주문서 생성 중 하나라도 실패하면 셋 다 없던 일이 돼야 하죠. "전부 아니면 전무"가 원자성이에요.

## 한 칸씩 따라가 봐요

계좌 표에는 잔액이 0 이상이어야 한다는 CHECK 제약이 있어요. 처음엔 A = 100, B = 0이에요. 150을 보내려 하니 둘째 문장(A를 −50으로)은 반드시 실패해요. 같은 일을 트랜잭션 없이, 그리고 트랜잭션으로 해 볼게요. 옆에서는 두 번째 세션 T2가 확정된 값을 읽어요.

::: sketch
```json
{"caption": "송금 두 문장을 트랜잭션 없이, ROLLBACK으로, COMMIT으로 끝냈을 때 T1과 T2가 보는 값", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "처음", "add": [{"id": "h1", "type": "text", "x": 30, "y": 76, "label": "T1 안에서 보는 값", "size": 18}, {"id": "h2", "type": "text", "x": 350, "y": 76, "label": "확정된 값 (T2가 읽음)", "size": 18}, {"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 0", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "확정된 합계 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "자동 확정 모드", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "A → B로 150 보내기", "size": 20}], "note": "A에 100, B에 0이 확정돼 있어요. 합계는 100이에요. 표에는 잔액이 0 이상이어야 한다는 CHECK 제약(`BALANCE >= 0`)이 있어요.", "guess": {"ask": "트랜잭션 없이 B + 150을 보내면, 확정된 B는?", "choices": ["0", "150"], "answer": ["150"]}}, {"title": "B + 150", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 150", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 150", "tone": "red", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "확정된 합계 250", "tone": "red", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "UPDATE … B + 150", "tone": "red", "size": 20}], "note": "트랜잭션이 없으면 문장 하나가 곧 트랜잭션이에요. B + 150이 **그 자리에서 확정**됐어요.", "guess": {"ask": "A − 150은 CHECK에 걸려 실패해요. 그 뒤 확정된 합계는?", "choices": ["100", "250"], "answer": ["250"]}}, {"title": "A − 150 실패", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 150", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 150", "tone": "red", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "확정된 합계 250", "tone": "red", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "UPDATE … A − 150 → 오류", "tone": "red", "size": 20}], "note": "A − 150은 A를 −50으로 만들려다 CHECK에 걸려 **그 문장만** 취소됐어요. 앞의 B + 150은 이미 확정이라, **150원이 생겨났어요**.", "guess": {"ask": "B를 0으로 되돌리고 BEGIN 뒤 B + 150. T2가 읽는 B는?", "choices": ["0", "150"], "answer": ["0"]}}, {"title": "BEGIN · B + 150", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 150", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "tone": "blue", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "확정된 합계 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "BEGIN … 진행 중", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "BEGIN; UPDATE … B + 150", "size": 20}], "note": "B를 0으로 되돌린 뒤 BEGIN 명령으로 묶었어요. T1 안에서는 B가 150인데, **아직 확정 전**이라 T2는 여전히 0을 읽어요(격리성).", "guess": {"ask": "A − 150이 CHECK에 걸리면 T1 안의 B는?", "choices": ["0", "150"], "answer": ["150"]}}, {"title": "A − 150 실패", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 150", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "tone": "blue", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "확정된 합계 100", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "UPDATE … A − 150 → 오류", "tone": "red", "size": 20}], "note": "A − 150이 또 CHECK에 걸렸어요. SQLite는 **그 문장만** 취소하고 트랜잭션은 열어 둬요. 그래서 T1 안의 B는 아직 150이에요.", "guess": {"ask": "이제 ROLLBACK을 보내면 확정된 값은?", "choices": ["A 100, B 0", "A 100, B 150"], "answer": ["A 100, B 0"]}}, {"title": "ROLLBACK", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 0", "tone": "blue", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "확정된 합계 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "ROLLBACK", "tone": "red", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "ROLLBACK", "tone": "red", "size": 20}], "note": "ROLLBACK 명령이 **앞 문장까지 전부** 되돌렸어요. T1 안도 처음 값으로 돌아왔고, 확정된 값은 한 번도 바뀌지 않았어요(원자성)."}, {"title": "BEGIN · 50 보내기", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 50", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 50", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 100", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 0", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "확정된 합계 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "BEGIN … 진행 중", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "BEGIN; B + 50; A − 50", "size": 20}], "note": "이번엔 50만 보내요. 두 문장 다 성공해서 T1 안은 A 50, B 50이에요. 그래도 COMMIT 전이라 T2는 A 100, B 0을 읽어요.", "guess": {"ask": "COMMIT하면 T2가 읽는 값은?", "choices": ["A 100, B 0", "A 50, B 50"], "answer": ["A 50, B 50"]}}, {"title": "COMMIT", "add": [{"id": "t1a", "type": "box", "x": 30, "y": 96, "w": 260, "h": 50, "label": "A = 50", "tone": "blue", "size": 22}, {"id": "t1b", "type": "box", "x": 30, "y": 158, "w": 260, "h": 50, "label": "B = 50", "tone": "blue", "size": 22}, {"id": "ca", "type": "box", "x": 350, "y": 96, "w": 260, "h": 50, "label": "A = 50", "tone": "blue", "size": 22}, {"id": "cb", "type": "box", "x": 350, "y": 158, "w": 260, "h": 50, "label": "B = 50", "tone": "blue", "size": 22}, {"id": "sum", "type": "text", "x": 350, "y": 252, "label": "확정된 합계 100", "size": 20}, {"id": "mode", "type": "box", "x": 30, "y": 230, "w": 260, "h": 44, "label": "COMMIT", "tone": "blue", "size": 20}, {"id": "ev", "type": "text", "x": 20, "y": 32, "label": "COMMIT", "size": 20}], "note": "COMMIT 명령과 함께 두 변경이 **한꺼번에** 확정돼요. T2도 이제 A 50, B 50을 읽고, 합계는 그대로 100이에요."}]}
```
:::

왼쪽은 T1이 자기 트랜잭션 안에서 보는 값, 오른쪽은 확정된 값(곧 T2가 읽는 값)이에요. 노란 빗금은 아직 확정되지 않은 변경이에요.

그림의 값은 아래 코드를 그대로 돌려 얻었어요. 한 파일에 sqlite3 연결 두 개(T1, T2)를 붙였어요.

```python
import os, sqlite3, tempfile

path = os.path.join(tempfile.mkdtemp(), "bank.db")
t1 = sqlite3.connect(path, isolation_level=None)   # BEGIN/COMMIT을 직접 보내는 모드
t2 = sqlite3.connect(path, isolation_level=None)   # 같은 파일에 붙은 두 번째 세션
t1.execute("CREATE TABLE ACCOUNTS (NAME TEXT PRIMARY KEY, BALANCE INTEGER CHECK (BALANCE >= 0))")
t1.execute("INSERT INTO ACCOUNTS VALUES ('A', 100), ('B', 0)")
show = lambda label, c: print(label, dict(c.execute("SELECT NAME, BALANCE FROM ACCOUNTS ORDER BY NAME")))
def send(c, sql):
    try:
        c.execute(sql)
    except sqlite3.IntegrityError as e:
        print("  오류:", e)

# 1) 트랜잭션 없이: 문장마다 바로 확정
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE + 150 WHERE NAME = 'B'")
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE - 150 WHERE NAME = 'A'")
show("자동 확정:", t2)
t1.execute("UPDATE ACCOUNTS SET BALANCE = 0 WHERE NAME = 'B'")      # 되돌려 놓기

# 2) BEGIN으로 묶기
t1.execute("BEGIN")
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE + 150 WHERE NAME = 'B'")
show("T1 안:", t1)
show("T2가 봄:", t2)
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE - 150 WHERE NAME = 'A'")
show("오류 뒤 T1 안:", t1)
t1.execute("ROLLBACK")
show("ROLLBACK 뒤:", t2)

# 3) 50만 보내고 COMMIT
t1.execute("BEGIN")
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE + 50 WHERE NAME = 'B'")
send(t1, "UPDATE ACCOUNTS SET BALANCE = BALANCE - 50 WHERE NAME = 'A'")
show("COMMIT 전 T2:", t2)
t1.execute("COMMIT")
show("COMMIT 뒤 T2:", t2)
```

실행 결과

```text
  오류: CHECK constraint failed: BALANCE >= 0
자동 확정: {'A': 100, 'B': 150}
T1 안: {'A': 100, 'B': 150}
T2가 봄: {'A': 100, 'B': 0}
  오류: CHECK constraint failed: BALANCE >= 0
오류 뒤 T1 안: {'A': 100, 'B': 150}
ROLLBACK 뒤: {'A': 100, 'B': 0}
COMMIT 전 T2: {'A': 100, 'B': 0}
COMMIT 뒤 T2: {'A': 50, 'B': 50}
```

## 왜 이렇게 돼요?

1. 원자성은 "되돌릴 정보"가 있어야 가능해요. DBMS는 바꾸기 전 값(또는 새 버전)을 따로 들고 있다가 ROLLBACK 때 그걸로 돌아가요.
2. 지속성은 "로그를 먼저 쓴다"로 얻어요. 데이터 페이지는 나중에 천천히 써도, 로그만 디스크에 있으면 재시작 때 로그를 다시 적용해 확정된 변경을 되살려요.
3. 그래서 COMMIT은 "로그가 디스크에 닿았다"는 뜻이에요. 그 전에 꺼지면 그 트랜잭션은 없던 일이 돼요.

## 이럴 땐 조심해요

**오류 뒤의 동작이 DB마다 달라요.** 위에서 본 것처럼 SQLite는 CHECK에 걸린 **문장만** 취소하고 트랜잭션은 열어 둬요(SQLite 문서의 ABORT 규칙). 그래서 ROLLBACK을 직접 보냈어요. PostgreSQL은 트랜잭션 안에서 오류가 나면 그 트랜잭션 전체가 실패 상태가 되어, 뒤 문장을 모두 거부하고 COMMIT도 ROLLBACK으로 바꿔요.

```sql
BEGIN;
UPDATE ACCOUNTS SET BALANCE = BALANCE + 150 WHERE NAME = 'B';
UPDATE ACCOUNTS SET BALANCE = BALANCE - 150 WHERE NAME = 'A';
SELECT * FROM ACCOUNTS;
COMMIT;
SELECT * FROM ACCOUNTS ORDER BY NAME;
```

실행 결과 (PostgreSQL 17, 같은 표에서 A 100·B 0으로 시작, psql 명령 응답 포함)

```text
BEGIN
UPDATE 1
ERROR:  new row for relation "accounts" violates check constraint "accounts_balance_check"
DETAIL:  Failing row contains (A, -50).
ERROR:  current transaction is aborted, commands ignored until end of transaction block
ROLLBACK
 name | balance
------+---------
 A    |     100
 B    |       0
(2 rows)
```

COMMIT을 보냈는데 돌아온 응답이 ROLLBACK이에요.

- **CHECK가 막아 주지 않는 규칙**: "보낸 만큼 받는다"는 표 하나의 제약으로 적을 수 없어요. 두 UPDATE를 한 트랜잭션에 넣는 건 앱의 몫이에요.
- **지속성은 설정으로 낮출 수 있어요.** PostgreSQL의 `synchronous_commit = off` 설정처럼 로그 확정을 기다리지 않으면 빨라지는 대신, 꺼지기 직전에 COMMIT한 몇 건을 잃을 수 있어요.
- **긴 트랜잭션**: 열어 둔 채 오래 두면 락이나 옛 행 버전을 계속 붙잡아 다른 작업을 막거나 공간을 키워요. 사용자 입력을 기다리는 동안에는 트랜잭션을 열어 두지 않아요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**트랜잭션 없이**

문장마다 따로 확정돼요. 중간에 실패하면 앞 문장은 이미 반영된 채 남아요. 위 예에서는 합계가 250이 됐어요.
:::
::: col
**트랜잭션으로**

COMMIT 전까지는 다른 세션에 안 보여요. 실패하면 ROLLBACK 한 번으로 앞 문장까지 모두 되돌려서 합계는 100 그대로예요.
:::
::::

::: fold
**JavaScript를 안다면**

객체 두 개를 고치다 중간에 예외가 나면 첫 번째 변경은 그대로 남아요. 되돌리려면 `try/catch` 안에서 직접 원래 값으로 복구해야 하죠. DB 트랜잭션은 그 복구 코드를 DBMS가 대신 들고 있는 셈이에요. `Promise.all`도 하나가 실패하면 실패로 끝나지만, 이미 끝난 다른 작업을 되돌리지는 않아요. 원자성은 "실패를 알림"이 아니라 "실패 전 상태로 되돌림"이에요.
:::

## 스스로 확인해 봐요

::: check
트랜잭션 없이 돌렸을 때 확정된 합계가 250이 된 과정을 문장 단위로 설명해 보세요.

첫 UPDATE가 B를 150으로 바꾸고 그 자리에서 확정됐어요. 둘째 UPDATE는 CHECK에 걸려 실패해서 A는 100 그대로예요. 그래서 100 + 150 = 250이 됐어요.
:::

::: check
COMMIT이 성공했다는 응답을 받은 직후 서버 전원이 꺼졌어요. 변경은 남아 있을까요? 근거는 뭘까요?

남아 있어요. DBMS는 변경 내용을 WAL에 적어 디스크에 확정한 뒤에 성공을 알리니까, 재시작할 때 로그를 다시 적용해 되살려요.
:::

::: check
안 보고 다시 해 보기: 그림의 BEGIN 장면에서 T1과 T2가 보는 B 값을 각각 적고, 왜 다른지 한 줄로 말해 보세요.

T1은 150, T2는 0이에요. T1의 변경은 COMMIT 전이라 다른 세션에는 보이지 않아요(격리성).
:::
