---
{
  "title": "락과 MVCC",
  "titleEn": "Locking · MVCC (Multi-Version Concurrency Control)",
  "summary": "쓰기끼리는 락으로 줄 세우고, 읽기는 행의 옛 버전을 보게 해서 쓰기를 기다리지 않게 해요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["lock","mvcc","concurrency","deadlock"],
  "links": [
    {"to":"data-db/isolation-levels","kind":"builds_on","reason":"격리 수준이 약속한 '어느 시점을 보는가'와 '부딪히면 기다리는가'를 실제로 만드는 장치가 MVCC의 행 버전과 행 락이에요."},
    {"to":"data-db/transactions-acid","kind":"builds_on","reason":"트랜잭션의 ROLLBACK이 가능한 건 바꾸기 전 버전이 남아 있어서고, MVCC는 그 옛 버전을 읽기에도 써요."},
    {"to":"cs/race-condition-lock","kind":"builds_on","reason":"공유 자원을 한 번에 한 쓰기만 고치게 하는 락의 원리는 스레드의 뮤텍스와 같고, 데이터베이스는 그 락을 행 단위로 걸어요."},
    {"to":"cs/deadlock","kind":"related","reason":"두 트랜잭션이 서로 상대가 쥔 행을 기다리는 순환 대기는 운영체제 교착 상태의 조건 그대로이고, 데이터베이스는 감지한 뒤 한쪽을 취소해 끊어요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — 13.1 Introduction (MVCC)","url":"https://www.postgresql.org/docs/current/mvcc-intro.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — 5.6 System Columns (xmin, xmax, ctid)","url":"https://www.postgresql.org/docs/current/ddl-system-columns.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-22"},
    {"title":"PostgreSQL Documentation — pageinspect","url":"https://www.postgresql.org/docs/current/pageinspect.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-22"},
    {"title":"PostgreSQL Documentation — Explicit Locking (Deadlocks)","url":"https://www.postgresql.org/docs/current/explicit-locking.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Routine Vacuuming","url":"https://www.postgresql.org/docs/current/routine-vacuuming.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — InnoDB Multi-Versioning","url":"https://dev.mysql.com/doc/refman/8.4/en/innodb-multi-versioning.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

두 트랜잭션이 같은 행을 동시에 고치면 한쪽 변경이 사라져요. 그래서 쓰기는 줄을 세워야 해요(락). 그런데 읽기까지 쓰기가 끝나길 기다리게 하면, 긴 쓰기 하나 때문에 화면 조회가 전부 멈춰요.

다중 버전 동시성 제어(Multi-Version Concurrency Control, MVCC)는 행을 고칠 때 **새 버전을 만들고 옛 버전을 잠시 남겨 둬요**. 읽는 쪽은 자기 시점에 맞는 버전을 보면 되죠. PostgreSQL 문서의 표현대로 "읽기는 쓰기를 막지 않고, 쓰기는 읽기를 막지 않는다"가 목표예요.

## 이름부터 알고 가요

- **락(Lock)**: 다른 트랜잭션이 같은 대상에 하려는 일을 기다리게 하는 표시예요. **공유 락(Shared Lock)**은 여럿이 함께 쥘 수 있고, **배타 락(Exclusive Lock)**은 하나만 쥐어요.
- **행 락(Row Lock)**: 행 하나에 거는 락이에요. UPDATE, DELETE, `SELECT … FOR UPDATE` 문이 걸고, 트랜잭션이 끝날 때 풀려요.
- **교착 상태(Deadlock)**: 두 트랜잭션이 서로 상대가 쥔 락을 기다려서 둘 다 영원히 못 나아가는 상태예요.
- **행 버전(Row Version, Tuple)**: 같은 행의 시점별 모습이에요. PostgreSQL은 버전마다 숨은 열을 둬요. 만든 트랜잭션 번호(`xmin`), 지운(바꾼) 트랜잭션 번호(`xmax`, 없으면 0), 위치(`ctid`, 페이지와 칸 번호)예요.
- **VACUUM / 퍼지(Purge)**: 더는 아무도 볼 일이 없는 옛 버전을 치우는 작업이에요. PostgreSQL은 VACUUM, MySQL InnoDB는 퍼지라고 불러요.

위키 문서의 편집 기록을 떠올려 보세요. 누가 고치는 동안에도 다른 사람은 지난 판을 읽을 수 있죠. 다만 같은 문서를 두 사람이 동시에 고치면 한 명은 기다려야 해요.

## 한 칸씩 따라가 봐요

PostgreSQL 17에 표 하나(`acc`, 열은 name과 balance)를 만들고 A = 100 한 행을 넣었어요. 세션 셋(setup, T1, T2)을 띄워 Python 스크립트로 명령을 번갈아 보냈어요. setup은 `pageinspect` 확장의 `heap_page_items` 함수로 0번 페이지에 실제로 저장된 칸들을 들여다봐요.

**사건 1 · UPDATE는 새 버전을 만들어요.**

::: sketch
```json
{"caption": "UPDATE가 새 행 버전을 만들고, 읽는 쪽은 xmin·xmax로 볼 버전을 고르고, VACUUM이 옛 버전을 치우는 모습(PostgreSQL 17)", "kind": "frames", "width": 680, "height": 320, "frames": [{"title": "처음", "add": [{"id": "page", "type": "box", "x": 16, "y": 36, "w": 470, "h": 196, "tone": "gray"}, {"id": "pt", "type": "text", "x": 18, "y": 20, "label": "0번 페이지 (표 acc)", "size": 18}, {"id": "hlp", "type": "text", "x": 34, "y": 64, "label": "칸", "tone": "mute", "size": 18}, {"id": "hval", "type": "text", "x": 112, "y": 64, "label": "값", "tone": "mute", "size": 18}, {"id": "hxmin", "type": "text", "x": 240, "y": 64, "label": "xmin", "tone": "mute", "size": 18}, {"id": "hxmax", "type": "text", "x": 358, "y": 64, "label": "xmax", "tone": "mute", "size": 18}, {"id": "t1", "type": "box", "x": 510, "y": 60, "w": 150, "h": 46, "label": "T1", "size": 20}, {"id": "t2", "type": "box", "x": 510, "y": 170, "w": 150, "h": 46, "label": "T2", "size": 20}, {"id": "lp1", "type": "box", "x": 30, "y": 84, "w": 70, "h": 46, "label": "1", "size": 20}, {"id": "val1", "type": "box", "x": 108, "y": 84, "w": 120, "h": 46, "label": "A = 100", "size": 20}, {"id": "xmin1", "type": "box", "x": 236, "y": 84, "w": 110, "h": 46, "label": "907", "size": 20}, {"id": "xmax1", "type": "box", "x": 354, "y": 84, "w": 110, "h": 46, "label": "0", "size": 20}], "note": "행 하나가 칸 1에 있어요. xmin은 이 버전을 **만든** 트랜잭션 번호(907), xmax는 이 버전을 **지운(바꾼)** 트랜잭션 번호예요. 0은 아직 없다는 뜻이에요.", "guess": {"ask": "T1이 A를 50으로 UPDATE하면 칸 1은?", "choices": ["50으로 덮여요", "그대로, 칸 2가 생겨요"], "answer": ["그대로, 칸 2가 생겨요"]}}, {"title": "T1 UPDATE", "add": [{"id": "lp1", "type": "box", "x": 30, "y": 84, "w": 70, "h": 46, "label": "1", "size": 20}, {"id": "val1", "type": "box", "x": 108, "y": 84, "w": 120, "h": 46, "label": "A = 100", "size": 20}, {"id": "xmin1", "type": "box", "x": 236, "y": 84, "w": 110, "h": 46, "label": "907", "size": 20}, {"id": "xmax1", "type": "box", "x": 354, "y": 84, "w": 110, "h": 46, "label": "908", "tone": "red", "size": 20}, {"id": "lp2", "type": "box", "x": 30, "y": 146, "w": 70, "h": 46, "label": "2", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "val2", "type": "box", "x": 108, "y": 146, "w": 120, "h": 46, "label": "A = 50", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "xmin2", "type": "box", "x": 236, "y": 146, "w": 110, "h": 46, "label": "908", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "xmax2", "type": "box", "x": 354, "y": 146, "w": 110, "h": 46, "label": "0", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "t1", "type": "box", "x": 510, "y": 60, "w": 150, "h": 46, "label": "T1 (908)", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "t1s", "type": "text", "x": 510, "y": 128, "label": "확정 전", "tone": "mute", "size": 18}], "note": "T1(번호 908)의 UPDATE는 칸 1을 덮어쓰지 않아요. **새 버전을 칸 2에 쓰고**, 칸 1의 xmax 칸에 자기 번호(908)를 적어요. 아직 COMMIT 전이에요.", "guess": {"ask": "지금 T2가 A를 읽으면?", "choices": ["100", "50"], "answer": ["100"]}}, {"title": "T2 읽기", "add": [{"id": "t2", "type": "box", "x": 510, "y": 170, "w": 150, "h": 46, "label": "T2", "tone": "blue", "size": 20}, {"id": "rd", "type": "arrow", "x": 508, "y": 186, "x2": 468, "y2": 107, "tone": "blue"}, {"id": "t2s", "type": "text", "x": 510, "y": 238, "label": "읽음: 100", "tone": "blue", "size": 20}], "note": "T2는 기다리지 않고 **칸 1의 값(100)**을 읽었어요. 칸 1을 지운 트랜잭션(908)이 아직 확정 전이라 칸 1이 여전히 살아 있어요. 칸 2는 만든 트랜잭션이 확정 전이라 안 보여요.", "guess": {"ask": "T1이 COMMIT한 뒤 T2가 다시 읽으면?", "choices": ["100", "50"], "answer": ["50"]}}, {"title": "COMMIT", "add": [{"id": "lp1", "type": "box", "x": 30, "y": 84, "w": 70, "h": 46, "label": "1", "tone": "gray", "size": 20}, {"id": "val1", "type": "box", "x": 108, "y": 84, "w": 120, "h": 46, "label": "A = 100", "tone": "gray", "size": 20}, {"id": "xmin1", "type": "box", "x": 236, "y": 84, "w": 110, "h": 46, "label": "907", "tone": "gray", "size": 20}, {"id": "xmax1", "type": "box", "x": 354, "y": 84, "w": 110, "h": 46, "label": "908", "tone": "gray", "size": 20}, {"id": "lp2", "type": "box", "x": 30, "y": 146, "w": 70, "h": 46, "label": "2", "tone": "blue", "size": 20}, {"id": "val2", "type": "box", "x": 108, "y": 146, "w": 120, "h": 46, "label": "A = 50", "tone": "blue", "size": 20}, {"id": "xmin2", "type": "box", "x": 236, "y": 146, "w": 110, "h": 46, "label": "908", "tone": "blue", "size": 20}, {"id": "xmax2", "type": "box", "x": 354, "y": 146, "w": 110, "h": 46, "label": "0", "tone": "blue", "size": 20}, {"id": "t1", "type": "box", "x": 510, "y": 60, "w": 150, "h": 46, "label": "T1 (908)", "tone": "blue", "size": 20}, {"id": "t1s", "type": "text", "x": 510, "y": 128, "label": "확정", "tone": "blue", "size": 18}, {"id": "rd", "type": "arrow", "x": 508, "y": 186, "x2": 468, "y2": 169, "tone": "blue"}, {"id": "t2s", "type": "text", "x": 510, "y": 238, "label": "읽음: 50", "tone": "blue", "size": 20}], "note": "T1이 COMMIT했어요. 이제 새로 읽는 쪽에는 **칸 2의 값(50)**이 보이고, 칸 1은 아무도 새로 볼 일 없는 옛 버전이 돼요.", "guess": {"ask": "VACUUM은 무엇을 치울까요?", "choices": ["칸 1", "칸 2"], "answer": ["칸 1"]}}, {"title": "VACUUM", "remove": ["rd", "t2s", "t1s"], "add": [{"id": "val1", "type": "box", "x": 108, "y": 84, "w": 120, "h": 46, "label": "(비었음)", "tone": "gray", "size": 20}, {"id": "xmin1", "type": "box", "x": 236, "y": 84, "w": 110, "h": 46, "tone": "gray", "size": 20}, {"id": "xmax1", "type": "box", "x": 354, "y": 84, "w": 110, "h": 46, "tone": "gray", "size": 20}, {"id": "t1", "type": "box", "x": 510, "y": 60, "w": 150, "h": 46, "label": "T1", "size": 20}, {"id": "t2", "type": "box", "x": 510, "y": 170, "w": 150, "h": 46, "label": "T2", "size": 20}, {"id": "vac", "type": "text", "x": 18, "y": 270, "label": "VACUUM acc;", "tone": "red", "size": 20}], "note": "VACUUM이 칸 1의 내용을 치웠어요. pageinspect로 보면 칸 1의 xmin과 xmax가 비어 있어요. 칸 2만 살아 있는 버전으로 남아요."}]}
```
:::

빨강은 방금 바뀐 칸, 노란 빗금은 아직 확정 전인 버전, 파랑은 T2가 읽은 버전이에요. 그림의 숫자는 아래 응답에서 그대로 가져왔어요(열은 세로줄(`|`)로 나눠 찍었어요).

실행 결과 (PostgreSQL 17)

```text
setup> SELECT lp, t_xmin, t_xmax, t_ctid FROM heap_page_items(get_raw_page('acc', 0));
      1 | 907 | 0 | (0,1)
T1> BEGIN;
      BEGIN
T1> UPDATE acc SET balance = 50 WHERE name = 'A';
      UPDATE 1
setup> SELECT lp, t_xmin, t_xmax, t_ctid FROM heap_page_items(get_raw_page('acc', 0));
      1 | 907 | 908 | (0,2)
      2 | 908 | 0 | (0,2)
T2> SELECT ctid, xmin, xmax, balance FROM acc WHERE name = 'A';
      (0,1) | 907 | 908 | 100
T1> COMMIT;
      COMMIT
T2> SELECT ctid, xmin, xmax, balance FROM acc WHERE name = 'A';
      (0,2) | 908 | 0 | 50
setup> VACUUM acc;
      VACUUM
setup> SELECT lp, t_xmin, t_xmax, t_ctid FROM heap_page_items(get_raw_page('acc', 0));
      1 |  |  |
      2 | 908 | 0 | (0,2)
```

T2가 읽은 행의 xmax 값이 0이 아닌데도 보였어요. PostgreSQL 문서도 "지운 트랜잭션이 아직 확정되지 않았다"는 뜻일 수 있다고 적어요.

**사건 2 · 쓰기끼리는 기다려요.** A = 100에서 다시 시작했어요.

실행 결과 (PostgreSQL 17)

```text
T1> BEGIN;
      BEGIN
T1> UPDATE acc SET balance = 50 WHERE name = 'A';
      UPDATE 1
T2> SELECT balance FROM acc WHERE name = 'A';
      100
T2> UPDATE acc SET balance = 70 WHERE name = 'A';
      …(기다리는 중)
T1> ROLLBACK;
      ROLLBACK
      T2 이어서: UPDATE 1
setup> SELECT balance FROM acc WHERE name = 'A';
      70
```

T2의 SELECT는 기다리지 않고 옛 버전(100)을 봤어요. 하지만 T2의 UPDATE는 T1이 쥔 행 락 때문에 **기다렸고**, T1이 취소하자 풀려서 70을 썼어요.

**사건 3 · 교착 상태.** A = 100, B = 100에서, T1은 A → B 순서로, T2는 B → A 순서로 고쳤어요.

실행 결과 (PostgreSQL 17)

```text
T1> BEGIN;
      BEGIN
T2> BEGIN;
      BEGIN
T1> UPDATE acc SET balance = balance - 10 WHERE name = 'A';
      UPDATE 1
T2> UPDATE acc SET balance = balance - 10 WHERE name = 'B';
      UPDATE 1
T1> UPDATE acc SET balance = balance + 10 WHERE name = 'B';
      …(기다리는 중)
T2> UPDATE acc SET balance = balance + 10 WHERE name = 'A';
      ERROR:  deadlock detected
      DETAIL:  Process 719 waits for ShareLock on transaction 921; blocked by process 710.
      Process 710 waits for ShareLock on transaction 922; blocked by process 719.
      HINT:  See server log for query details.
      CONTEXT:  while updating tuple (0,1) in relation "acc"
      T1 이어서: UPDATE 1
T1> COMMIT;
      COMMIT
T2> COMMIT;
      ROLLBACK
setup> SELECT name, balance FROM acc ORDER BY name;
      A | 90
      B | 110
```

PostgreSQL이 순환 대기를 감지해 T2를 취소했고, T1은 이어서 끝났어요. T2의 COMMIT은 ROLLBACK으로 바뀌었어요. 문서는 어느 쪽이 취소될지 예측하기 어려우니 기대지 말라고 적어요.

## 왜 이렇게 돼요?

1. 읽기가 옛 버전을 볼 수 있으면, 쓰기가 끝나길 기다릴 이유가 없어요. 그래서 조회가 많은 서비스에서 처리량이 높아져요.
2. 쓰기끼리는 버전만으로 해결이 안 돼요. 둘 다 같은 옛 값 위에서 새 버전을 만들면 하나가 사라지니까, 같은 행의 쓰기는 락으로 순서를 정해요.
3. 교착 상태는 "락을 쥔 채 다른 락을 기다림"과 "순환"이 함께 있을 때 생겨요. 모든 트랜잭션이 **같은 순서**(예: 이름순)로 행을 잠그면 순환이 생기지 않아요.

## 이럴 땐 조심해요

- **옛 버전은 공간을 써요.** 오래 열린 트랜잭션이 있으면 그 시점 이후의 옛 버전을 치울 수 없어 표가 부풀어요. MySQL 문서도 읽기만 하는 트랜잭션까지 주기적으로 커밋하라고 권해요.
- **저장 방식이 달라요.** PostgreSQL은 새 버전을 표 안의 다른 칸에 써요(위 칸 1 → 칸 2). InnoDB는 행을 제자리에서 고치고, 옛 모습을 되살릴 정보를 언두 로그(Undo Log)에 남겨요(MySQL 문서).
- **`SELECT … FOR UPDATE` 문**은 읽기인데도 행 락을 걸어요. "읽은 값으로 곧 고칠 거예요"라고 미리 알리는 거라, 다른 쓰기는 기다려요.
- **표 전체 락**: PostgreSQL의 `ALTER TABLE` 문은 대부분 표 전체에 가장 강한 락을 걸어 읽기까지 막아요. 운영 중 스키마 변경이 조심스러운 이유예요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**락만 쓰는 방식**

읽기도 공유 락을 걸어요. 쓰는 동안에는 읽기가 기다려요. 단순하지만 조회가 많으면 줄이 길어져요.
:::
::: col
**MVCC**

읽기는 자기 시점의 버전을 봐서 기다리지 않아요. 쓰기끼리만 락으로 줄을 서요. 대신 옛 버전을 치우는 일(VACUUM)이 따라와요.
:::
::::

::: fold
**JavaScript를 안다면**

불변 갱신(`state = { ...state, balance: 50 }`)은 옛 객체를 고치지 않고 새 객체를 만들어요. 옛 객체를 들고 있던 코드는 계속 옛 값을 보죠. MVCC의 행 버전과 같은 생각이에요. 아무도 참조하지 않는 옛 객체를 가비지 컬렉터가 치우듯, 아무도 볼 일 없는 옛 버전을 VACUUM이 치워요. 다른 점은, 데이터베이스는 "누가 아직 볼 수 있나"를 참조가 아니라 트랜잭션 시점으로 판단한다는 거예요.
:::

## 스스로 확인해 봐요

::: check
사건 2에서 T2의 SELECT는 기다리지 않았는데 UPDATE는 기다렸어요. 왜 다를까요?

SELECT는 확정된 옛 버전(100)을 읽으면 되니까 기다릴 필요가 없어요. UPDATE는 같은 행에 새 버전을 만들어야 하는데 T1이 그 행에 락을 쥐고 있어서, T1이 끝날 때까지 기다려요.
:::

::: check
그림에서 T1이 COMMIT 대신 ROLLBACK했다면, T2가 다시 읽는 값은 얼마일까요? xmin과 xmax로 설명해 보세요.

100이에요. 칸 2를 만든 트랜잭션이 취소됐으니 칸 2는 아무에게도 안 보이고, 칸 1의 xmax를 쓴 트랜잭션도 취소됐으니 칸 1이 계속 살아 있어요. PostgreSQL 17에서 해 보니 xmax에 취소된 번호가 남은 채로 칸 1의 100이 보였어요.
:::

::: check
안 보고 고쳐 보기: 사건 3의 교착 상태를 코드 수정으로 없애는 방법을 말해 보세요.

두 트랜잭션이 행을 같은 순서(예: A → B)로 고치게 해요. 그러면 T2는 A에서 기다릴 뿐 B를 먼저 쥐지 않아서 순환이 생기지 않아요.
:::
