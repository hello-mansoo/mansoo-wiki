---
{
  "title": "격리 수준과 이상 현상",
  "titleEn": "Isolation Levels · Read Phenomena (Anomalies)",
  "summary": "동시에 도는 트랜잭션이 서로의 변경을 언제부터 볼지 정한 단계와, 단계마다 생기는 이상 현상이에요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["transaction","isolation","concurrency","postgresql","mysql"],
  "links": [
    {"to":"data-db/transactions-acid","kind":"builds_on","reason":"ACID의 I(격리성)를 얼마나 엄격하게 지킬지 고르는 손잡이가 격리 수준이에요."},
    {"to":"data-db/locks-mvcc","kind":"then","reason":"'시작 시점의 값을 계속 본다'는 행 버전(MVCC) 덕분이고, '앞 트랜잭션이 끝날 때까지 기다린다'는 행 락 때문이에요."},
    {"to":"cs/race-condition-lock","kind":"related","reason":"두 트랜잭션이 같은 값을 읽고 각자 계산해 쓰는 갱신 분실은, 두 스레드가 같은 변수를 읽고 쓰는 경쟁 조건과 같은 모양이에요."},
    {"to":"data-db/db-dbms","kind":"builds_on","reason":"파일 예시에서 본 '읽고-더하고-쓰기' 분실이 DB 안에서도 격리 수준에 따라 다시 생길 수 있어요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — 13.2 Transaction Isolation","url":"https://www.postgresql.org/docs/current/transaction-iso.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Transaction Isolation Levels","url":"https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Consistent Nonlocking Reads","url":"https://dev.mysql.com/doc/refman/8.4/en/innodb-consistent-read.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"A Critique of ANSI SQL Isolation Levels (Berenson et al., SIGMOD 1995)","url":"https://arxiv.org/abs/cs/0701157","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"SQLite — Isolation In SQLite","url":"https://www.sqlite.org/isolation.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

잔액 100원인 계좌에 두 사람이 동시에 10원과 20원을 넣었어요. 잔액은 얼마가 돼야 할까요? 130원이죠. 그런데 아래 실험에서 PostgreSQL은 오류 없이 **120원**을 남겼어요.

트랜잭션을 하나씩 차례로만 돌리면 이런 일은 없어요. 대신 한 명이 쓰는 동안 모두가 기다려야 하죠. 그래서 데이터베이스는 여러 트랜잭션을 **동시에** 돌리고, "남이 확정한 값을 언제부터 보여 줄까"를 정해 둬요. 엄격할수록 이상한 결과는 줄지만 기다리거나 실패해서 다시 하는 일이 늘어요. 그 사이의 단계가 격리 수준이고, 데이터베이스마다 기본값과 동작이 달라요.

## 이름부터 알고 가요

- **트랜잭션(Transaction)**: 한 덩어리로 처리되는 작업 묶음이에요. `BEGIN`으로 시작해 `COMMIT`(확정)이나 `ROLLBACK`(취소) 명령으로 끝나요.
- **격리 수준(Isolation Level)**: SQL 표준의 네 단계예요. 약한 순서로 READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE이에요.
- **스냅샷(Snapshot)**: 어느 시점까지 확정된 데이터의 모습이에요. 스냅샷으로 읽으면 그 뒤의 변경은 안 보여요.
- **더티 리드(Dirty Read)**: 아직 확정 안 된 남의 변경을 읽는 거예요.
- **반복 불가능한 읽기(Non-repeatable Read)**: 한 트랜잭션에서 같은 행을 두 번 읽었는데 값이 다른 거예요. 그사이 남이 확정했기 때문이에요.
- **팬텀 리드(Phantom Read)**: 같은 조건으로 두 번 찾았는데 행 집합이 달라지는 거예요. 그사이 남이 넣거나 지웠기 때문이에요.
- **갱신 분실(Lost Update)**: 둘이 같은 값을 읽고 각자 계산해 쓰면서 한쪽 변경이 사라지는 거예요.
- **쓰기 치우침(Write Skew)**: 둘이 같은 조건을 읽고 **서로 다른 행**을 고쳤는데, 합치면 조건이 깨지는 거예요.
- **직렬화 실패(Serialization Failure)**: 데이터베이스가 "차례로 돌린 것과 같다고 보장할 수 없어요"라며 트랜잭션을 실패시키는 거예요. 오류 종류를 나타내는 표준 코드(SQLSTATE)로는 40001이고, 앱은 처음부터 다시 해야 해요.

READ COMMITTED는 문장마다 생중계 화면을 새로 보는 것, REPEATABLE READ는 트랜잭션을 시작할 때 찍은 사진을 끝까지 보는 것과 비슷해요.

| 수준 (PostgreSQL 문서 표) | 더티 리드 | 반복 불가능 | 팬텀 | 직렬화 이상 |
|---|---|---|---|---|
| READ UNCOMMITTED | 표준은 허용, PG는 없음 | 가능 | 가능 | 가능 |
| READ COMMITTED | 없음 | 가능 | 가능 | 가능 |
| REPEATABLE READ | 없음 | 없음 | 표준은 허용, PG는 없음 | 가능 |
| SERIALIZABLE | 없음 | 없음 | 없음 | 없음 |

기본값은 PostgreSQL이 READ COMMITTED, MySQL의 기본 저장 엔진인 InnoDB가 REPEATABLE READ예요(각 공식 문서).

## 처음엔 이렇게 생겼어요

계좌 표에 A = 100 한 행이 있어요. 두 세션 T1, T2가 동시에 접속해 있어요.

```sql
CREATE TABLE acc (name text PRIMARY KEY, balance int);
INSERT INTO acc VALUES ('A', 100);
```

아래 그림과 기록의 값은 모두 PostgreSQL 17에 명령줄 도구(psql) 두 개를 띄우고, Python 스크립트로 두 세션에 번갈아 명령을 보내 받은 실제 응답이에요.

## 한 칸씩 따라가 봐요

격리 수준이 정하는 건 두 가지예요. **읽을 때 어느 시점까지 확정된 값을 보는지**, 그리고 **같은 행을 고치다 부딪혔을 때 기다렸다가 이어서 하는지, 실패하는지**예요. 먼저 읽기부터 봐요.

::: sketch
```json
{"caption": "T2가 확정한 뒤 T1이 다시 읽으면: READ COMMITTED는 50, REPEATABLE READ는 100", "kind": "frames", "width": 640, "height": 300, "frames": [{"title": "처음", "add": [{"id": "l1", "type": "text", "x": 16, "y": 92, "label": "T1", "size": 22}, {"id": "l2", "type": "text", "x": 16, "y": 196, "label": "T2", "size": 22}, {"id": "g1", "type": "line", "x": 56, "y": 120, "x2": 506, "y2": 120, "tone": "gray"}, {"id": "g2", "type": "line", "x": 56, "y": 224, "x2": 506, "y2": 224, "tone": "gray"}, {"id": "kh", "type": "text", "x": 520, "y": 100, "label": "확정된 값", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 100", "size": 22}, {"id": "t", "type": "text", "x": 60, "y": 278, "label": "시간 →", "tone": "gray", "size": 18}], "note": "계좌 A에 **100**이 확정돼 있어요. T1과 T2 두 세션이 동시에 접속해 있어요.", "guess": {"ask": "T1이 트랜잭션을 시작하고 A를 읽으면?", "choices": ["50", "100"], "answer": ["100"]}}, {"title": "T1 읽기", "add": [{"id": "r1", "type": "box", "x": 60, "y": 70, "w": 104, "h": 44, "label": "읽기 → 100", "tone": "blue", "size": 18}], "note": "T1이 트랜잭션을 시작하고 A를 읽어요. 확정된 값 그대로 **100**이에요."}, {"title": "T2 확정", "add": [{"id": "w2", "type": "box", "x": 172, "y": 174, "w": 104, "h": 44, "label": "50 확정", "tone": "red", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 50", "tone": "red", "size": 22}], "note": "T2가 A를 **50**으로 바꾸고 바로 확정했어요. T1은 아직 트랜잭션 안에 있어요.", "guess": {"ask": "READ COMMITTED인 T1이 다시 읽으면?", "choices": ["100", "50"], "answer": ["50"]}}, {"title": "READ COMMITTED", "add": [{"id": "r2", "type": "box", "x": 284, "y": 70, "w": 104, "h": 44, "label": "다시 → 50", "tone": "red", "size": 18}], "note": "READ COMMITTED는 **문장마다** 그 순간까지 확정된 값을 새로 봐요. 같은 트랜잭션 안인데 100 → **50**으로 바뀌었어요. 이게 반복 불가능한 읽기예요.", "guess": {"ask": "REPEATABLE READ였다면 다시 읽은 값은?", "choices": ["100", "50"], "answer": ["100"]}}, {"title": "REPEATABLE READ", "add": [{"id": "r2", "type": "box", "x": 284, "y": 70, "w": 104, "h": 44, "label": "다시 → 100", "tone": "blue", "size": 18}, {"id": "snap", "type": "line", "x": 112, "y": 126, "x2": 112, "y2": 168, "tone": "blue"}, {"id": "sn", "type": "text", "x": 120, "y": 148, "label": "스냅샷", "tone": "blue", "size": 18}], "note": "REPEATABLE READ는 **첫 읽기 시점의 스냅샷**을 끝까지 봐요. 그래서 다시 읽어도 **100**이에요. T1이 COMMIT한 뒤 새로 읽으면 그제야 50이 보여요."}]}
```
:::

위 칸이 T1, 아래 칸이 T2이고 시간은 왼쪽에서 오른쪽으로 흘러요. 오른쪽 상자가 지금 확정된 값이에요. 다음은 둘이 같은 행을 고치는 경우예요.

::: sketch
```json
{"caption": "둘이 같은 값을 읽고 각자 써요: READ COMMITTED는 120(갱신 분실), REPEATABLE READ는 T2 실패, 한 문장이면 130", "kind": "frames", "width": 640, "height": 300, "frames": [{"title": "둘 다 읽기", "add": [{"id": "l1", "type": "text", "x": 16, "y": 92, "label": "T1", "size": 22}, {"id": "l2", "type": "text", "x": 16, "y": 196, "label": "T2", "size": 22}, {"id": "g1", "type": "line", "x": 56, "y": 120, "x2": 506, "y2": 120, "tone": "gray"}, {"id": "g2", "type": "line", "x": 56, "y": 224, "x2": 506, "y2": 224, "tone": "gray"}, {"id": "kh", "type": "text", "x": 520, "y": 100, "label": "확정된 값", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 100", "size": 22}, {"id": "t", "type": "text", "x": 60, "y": 278, "label": "시간 →", "tone": "gray", "size": 18}, {"id": "r1", "type": "box", "x": 60, "y": 70, "w": 104, "h": 44, "label": "읽기 → 100", "size": 18}, {"id": "r2", "type": "box", "x": 60, "y": 174, "w": 104, "h": 44, "label": "읽기 → 100", "size": 18}, {"id": "x", "type": "text", "x": 520, "y": 200, "label": "기대 130", "tone": "blue", "size": 20}], "note": "T1은 10을, T2는 20을 더하려고 해요. 기대하는 답은 **130**이에요. 둘 다 먼저 A를 읽어 100을 얻었어요.", "guess": {"ask": "T1이 110을 쓴 뒤 T2가 120을 쓰려 하면?", "choices": ["바로 써요", "기다려요", "실패해요"], "answer": ["기다려요"]}}, {"title": "T2 대기", "add": [{"id": "w1", "type": "box", "x": 172, "y": 70, "w": 104, "h": 44, "label": "쓰기 110", "tone": "blue", "size": 18}, {"id": "w2", "type": "box", "x": 284, "y": 174, "w": 104, "h": 44, "label": "120 대기…", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "T1이 읽은 값으로 계산한 **110**을 썼어요. 아직 확정 전이라 확정된 값은 100이에요. T2도 120을 쓰려 하지만 T1이 그 행을 잡고 있어서 **기다려요**.", "guess": {"ask": "T1이 확정하면 READ COMMITTED인 T2는?", "choices": ["120을 써요", "실패해요", "130을 써요"], "answer": ["120을 써요"]}}, {"title": "READ COMMITTED", "add": [{"id": "c1", "type": "box", "x": 396, "y": 70, "w": 104, "h": 44, "label": "COMMIT", "size": 18}, {"id": "w2", "type": "box", "x": 284, "y": 174, "w": 104, "h": 44, "label": "120 씀", "tone": "red", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 120", "tone": "red", "size": 22}], "note": "T1이 확정하자 T2가 풀려 **120을 덮어썼어요**. 최종 값은 **120**, 기대한 130이 아니에요. T1의 +10이 사라졌어요(갱신 분실).", "guess": {"ask": "REPEATABLE READ였다면 T2는?", "choices": ["120을 써요", "실패해요"], "answer": ["실패해요"]}}, {"title": "REPEATABLE READ", "add": [{"id": "w2", "type": "box", "x": 284, "y": 174, "w": 104, "h": 44, "label": "오류: 실패", "tone": "red", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 110", "size": 22}], "note": "같은 순서를 REPEATABLE READ로 돌리면, T2의 스냅샷 뒤에 T1이 같은 행을 바꿨으니 PostgreSQL이 **T2를 실패**시켜요. 값은 110에 머물고, T2는 처음부터 다시 읽고 계산해야 해요.", "guess": {"ask": "계산을 balance + 20처럼 DB에 맡기면 최종 값은?", "choices": ["110", "120", "130"], "answer": ["130"]}}, {"title": "한 문장으로", "remove": ["r1", "r2"], "add": [{"id": "w1", "type": "box", "x": 172, "y": 70, "w": 104, "h": 44, "label": "+10", "size": 18}, {"id": "w2", "type": "box", "x": 284, "y": 174, "w": 104, "h": 44, "label": "+20 → 130", "tone": "blue", "size": 18}, {"id": "k", "type": "box", "x": 520, "y": 118, "w": 106, "h": 56, "label": "A = 130", "tone": "blue", "size": 22}], "note": "READ COMMITTED 그대로 balance = balance + 20처럼 계산을 한 문장에 넣으면, T2는 기다렸다가 **T1이 확정한 110**에 20을 더해요. 최종 값은 **130**이에요."}]}
```
:::

노란 칸은 앞 트랜잭션이 끝나기를 기다리는 중이라는 뜻이에요. 그림 2의 REPEATABLE READ 장면을 실제로 보낸 기록이에요.

실행 결과 (PostgreSQL 17, 두 세션 모두 `BEGIN ISOLATION LEVEL REPEATABLE READ;`로 시작)

```text
T1> SELECT balance FROM acc WHERE name = 'A';
      100
T2> SELECT balance FROM acc WHERE name = 'A';
      100
T1> UPDATE acc SET balance = 110 WHERE name = 'A';
      UPDATE 1
T2> UPDATE acc SET balance = 120 WHERE name = 'A';
      …(기다리는 중)
T1> COMMIT;
      COMMIT
      T2 이어서: ERROR:  could not serialize access due to concurrent update
T2> COMMIT;
      ROLLBACK
setup> SELECT balance FROM acc WHERE name = 'A';
      110
```

같은 순서를 READ COMMITTED로 보내면 `T2 이어서:` 줄이 `UPDATE 1`이 되고 최종 값은 120이었어요.

## 왜 이렇게 돼요?

1. 읽기마다 "어느 시점까지 확정된 값을 볼지"가 수준의 핵심이에요. READ COMMITTED는 **문장마다** 새 시점을, REPEATABLE READ는 **트랜잭션의 첫 읽기 시점** 하나를 봐요(PostgreSQL과 MySQL 문서 모두 같은 설명이에요).
2. 같은 행을 두 트랜잭션이 고치려 하면, 뒤 트랜잭션은 앞 트랜잭션이 끝날 때까지 기다려요(행 락).
3. 기다린 뒤의 선택이 수준마다 달라요. READ COMMITTED는 상대가 확정한 새 행 위에서 계속하고, PostgreSQL의 REPEATABLE READ는 "내 스냅샷과 어긋나요"라며 실패시켜요.
4. 그래서 앱에서 읽고-계산하고-쓰면 READ COMMITTED에서는 갱신을 잃어요. 계산이 `balance = balance + 20`처럼 한 문장 안에 있으면 기다린 뒤 새 값에 식을 다시 적용하니까 잃지 않아요.

::: why
격리 수준은 두 질문으로 요약돼요. "읽을 때 어느 시점을 보나요?"와 "부딪히면 이어서 하나요, 실패하나요?"예요.
:::

## 이럴 땐 조심해요

**쓰기 치우침은 REPEATABLE READ도 못 막아요.** "당직 의사는 최소 한 명"이라는 규칙에서, 두 의사가 동시에 "지금 2명이니 나는 빠져도 돼요"라고 읽고 각자 자기 행만 고쳤어요. 실제 응답을 한 줄씩 줄여 적었어요.

```text
T1, T2> BEGIN ISOLATION LEVEL REPEATABLE READ;
T1> SELECT count(*) FROM doctors WHERE on_call;     → 2 (T2도 2)
T1> UPDATE doctors SET on_call = false WHERE name = 'Kim';
T2> UPDATE doctors SET on_call = false WHERE name = 'Lee';
T1> COMMIT;  T2> COMMIT;                             → 둘 다 COMMIT
setup> SELECT count(*) FROM doctors WHERE on_call;  → 0
```

서로 다른 행을 고쳐서 부딪히지 않았기 때문이에요. 같은 순서를 SERIALIZABLE로 돌리자 T2의 COMMIT이 실패했고 당직은 1명으로 남았어요.

```text
T2> COMMIT;
      ERROR:  could not serialize access due to read/write dependencies among transactions
      DETAIL:  Reason code: Canceled on identification as a pivot, during commit attempt.
      HINT:  The transaction might succeed if retried.
setup> SELECT count(*) FROM doctors WHERE on_call;
      1
```

- **MySQL은 다르게 움직여요.** InnoDB의 기본 REPEATABLE READ에서 일반 SELECT는 스냅샷을 읽지만, MySQL 문서는 UPDATE와 DELETE가 다른 트랜잭션이 막 확정한 행에도 적용될 수 있다고 적어요. 그래서 그림 2의 순서를 MySQL에서 돌리면 오류 없이 덮어쓸 것으로 보여요. 이 환경에는 MySQL이 없어서 직접 확인하지는 못했어요. MySQL은 잠그는 읽기와 UPDATE·DELETE에서 훑은 범위의 빈틈을 잠그는 갭 락(Gap Lock)을 걸어, 그 사이에 남이 행을 넣지 못하게 해요(팬텀 방지).
- **PostgreSQL에는 더티 리드가 없어요.** READ UNCOMMITTED를 요청해도 READ COMMITTED로 동작해요(문서).
- **SQLite**는 쓰기를 한 번에 하나만 허용해 직렬화하고, 미리 쓰기 로그(Write-Ahead Log, WAL) 모드의 읽기는 스냅샷 격리라고 문서에 적혀 있어요.
- **실패는 정상 동작이에요.** REPEATABLE READ나 SERIALIZABLE을 쓴다면 앱에 "40001이면 처음부터 다시" 하는 재시도 코드가 꼭 있어야 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**READ COMMITTED (PostgreSQL 기본값)**

문장마다 최신 확정값을 봐요. 부딪히면 기다렸다가 새 값 위에서 이어서 해요. 실패는 드물지만 갱신 분실은 앱이 막아야 해요(한 문장으로 계산하거나 `SELECT … FOR UPDATE`로 잠가요).
:::
::: col
**REPEATABLE READ (PostgreSQL)**

첫 읽기 시점의 스냅샷을 끝까지 봐요. 내가 읽은 뒤 남이 바꾼 행을 고치려 하면 실패해요. 조용히 틀리는 대신 시끄럽게 실패하니, 재시도 코드가 필요해요.
:::
::::

식당 주문으로 생각해 보세요. 두 직원이 같은 재고 칠판을 보고 각자 "남은 10개에서 하나 뺐으니 9개"라고 고쳐 쓰면, 실제로는 두 개가 나갔는데 칠판은 9개예요. 갱신 분실이에요. 고치는 방법도 같아요. 칠판 앞에 한 명만 서게 하거나(락), "지금 숫자에서 하나 빼기"처럼 한 번에 하거나(한 문장), 고치기 전에 숫자가 그사이 바뀌었으면 처음부터 다시 해요(재시도).

::: fold
**JavaScript를 안다면**

Node는 스레드가 하나여도 `await`에서 다른 요청이 끼어들 수 있어요. 그래서 그림 2와 같은 갱신 분실이 생겨요.

```javascript
let balance = 100;
const save = () => new Promise(resolve => setTimeout(resolve, 10));

async function add(n) {
  const read = balance;     // 읽기
  await save();             // 여기서 다른 요청이 끼어들어요
  balance = read + n;       // 옛 값으로 계산해서 써요
}

await Promise.all([add(10), add(20)]);
console.log(balance);
```

실행 결과

```text
120
```

해법도 같아요. 읽기와 쓰기 사이에 끼어들 틈을 없애거나(한 문장, 락), 끼어들었음을 알아채고 다시 해요(REPEATABLE READ의 실패와 재시도).
:::

## 스스로 확인해 봐요

::: check
그림 1에서 READ COMMITTED의 T1은 50을, REPEATABLE READ의 T1은 100을 봤어요. 그 이유를 "어느 시점의 값을 보나"로 내 말로 설명해 보세요.

READ COMMITTED는 문장마다 그 문장이 시작할 때까지 확정된 값을 봐서, T2가 확정한 50을 봐요. REPEATABLE READ는 트랜잭션의 첫 읽기 시점 스냅샷을 끝까지 봐서 100이에요.
:::

::: check
그림 2의 READ COMMITTED 결과(최종 120)를, 격리 수준은 그대로 두고 130이 되게 고치는 방법 두 가지를 말해 보세요.

계산을 데이터베이스에 맡겨 `SET balance = balance + 10`처럼 쓰거나, 읽을 때 `SELECT … FOR UPDATE`로 행을 잠가 상대가 읽기부터 기다리게 해요. 후자를 PostgreSQL 17에서 돌려 보니 T2의 `FOR UPDATE`가 기다렸다가 110을 읽었고, 최종 값은 130이었어요.
:::

::: check
REPEATABLE READ에서 T2가 받은 오류를 앱은 어떻게 처리해야 할까요? 안 보고 순서대로 적어 보세요.

트랜잭션을 ROLLBACK하고 처음(읽기)부터 다시 실행해요. 다시 읽으면 T1이 확정한 110을 보고 130을 써요.
:::
