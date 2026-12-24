---
{
  "title": "교착 상태",
  "titleEn": "Deadlock",
  "summary": "둘 이상의 실행 흐름이 서로 상대가 쥔 자원을 기다리며 영원히 멈춘 상태예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["os","concurrency","lock"],
  "links": [
    {"to":"cs/race-condition-lock","kind":"builds_on","reason":"경쟁 상태를 막으려고 락을 쓰는데, 락 하나를 쥔 채 다른 락을 기다리는 순간 교착 상태가 생길 수 있어요. 교착은 락을 여러 개 쓰는 데서 시작해요."},
    {"to":"cs/process-thread","kind":"builds_on","reason":"스레드들은 같은 메모리와 락을 함께 써서, 한 스레드가 쥔 락을 다른 스레드가 기다리는 관계가 생겨요. 교착 상태는 그 기다림이 한 바퀴 이어질 때 생겨요."},
    {"to":"algorithms/topological-sort","kind":"related","reason":"누가 누구를 기다리는지 그린 대기 그래프에 원(순환)이 있으면 교착이에요. 위상 정렬이 그래프의 순환을 찾는 방법과 같은 문제예요."},
    {"to":"data-db/locks-mvcc","kind":"applies","reason":"두 트랜잭션이 행을 반대 순서로 잠그면 같은 순환 대기가 생겨요. PostgreSQL은 이 교착을 감지해서 트랜잭션 하나를 취소해요."}
  ],
  "sources": [
    {"title":"Operating Systems: Three Easy Pieces, Ch. 32 Concurrency Bugs (Deadlock Bugs)","url":"https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf","publisher":"Arpaci-Dusseau","kind":"book","accessed":"2026-12-21"},
    {"title":"System Deadlocks (Coffman, Elphick, Shoshani), ACM Computing Surveys 3(2), 1971","kind":"paper","accessed":"2026-12-21"},
    {"title":"threading — Lock.acquire(timeout)","url":"https://docs.python.org/3/library/threading.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Explicit Locking, Deadlocks","url":"https://www.postgresql.org/docs/current/explicit-locking.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

오류 메시지도 없고 CPU도 놀고 있는데, 프로그램이 그냥 멈춰 버렸어요. 무슨 일이 생긴 걸까요?

계좌 이체 함수를 떠올려 봐요. 보내는 계좌와 받는 계좌를 둘 다 잠가야 안전해요. 그런데 스레드 1은 "A → B 이체"라서 A를 먼저 잠그고, 스레드 2는 "B → A 이체"라서 B를 먼저 잠갔어요. 이제 둘은 상대가 쥔 락을 기다리며 **영원히 멈춰요**. 오류도 안 나고 CPU도 안 써서 찾기가 어려워요. 교착이 생기는 조건을 알면 그중 하나를 규칙으로 막아서 아예 안 생기게 만들 수 있어요.

## 이름부터 알고 가요

- **교착 상태(deadlock)**: 실행 흐름들이 서로가 쥔 자원을 기다려서 아무도 나아가지 못하는 상태예요.
- **락(lock, mutex)**: 한 번에 한 스레드만 쥘 수 있는 자원이에요. Python에서는 `threading.Lock` 객체예요.
- **대기 그래프(wait-for graph)**: "T1은 T2가 쥔 것을 기다린다"를 T1 → T2 화살표로 그린 그림이에요. 화살표가 한 바퀴 돌아오면(순환) 교착이에요.
- **코프먼 조건(Coffman conditions)**: 교착이 생기려면 네 가지가 **모두** 성립해야 해요(Coffman 외, 1971).
  1. **상호 배제(mutual exclusion)**: 자원을 한 번에 하나만 쥘 수 있어요.
  2. **점유 대기(hold and wait)**: 이미 쥔 것을 놓지 않고 다른 것을 기다려요.
  3. **비선점(no preemption)**: 남이 쥔 자원을 강제로 빼앗을 수 없어요.
  4. **순환 대기(circular wait)**: 기다림이 한 바퀴 이어져요.

좁은 다리 양쪽에서 차 두 대가 동시에 들어와 가운데서 마주친 모습을 떠올려 보세요. 둘 다 후진하지 않으면(비선점) 서로 비켜 주기만 기다리며 영원히 서 있어요.

## 한 칸씩 따라가 봐요

처음엔 락 A, B가 둘 다 비어 있어요. 스레드 T1은 A → B 순서로, T2는 B → A 순서로 두 락을 잡으려 해요. 그다음엔 둘 다 같은 순서(A → B)로 잡게 바꿔서 다시 봐요.

::: sketch
```json
{"caption": "두 스레드가 락 A·B를 반대 순서로 잡을 때와 같은 순서로 잡을 때: 대기 그래프에 원이 생기나요?", "kind": "frames", "width": 780, "height": 410, "frames": [{"title": "처음 (반대 순서)", "add": [{"id": "mode", "type": "text", "x": 24, "y": 20, "label": "반대 순서", "tone": "blue", "size": 20}, {"id": "legend", "type": "text", "x": 24, "y": 392, "label": "파란 선: 쥐고 있음 · 빨간 화살표: 기다림", "tone": "mute", "size": 18}, {"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "락 A: 비어 있음", "size": 20}, {"id": "LB", "type": "box", "x": 300, "y": 44, "w": 140, "h": 54, "label": "락 B: 비어 있음", "size": 20}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22}, {"id": "PT1", "type": "text", "x": 88, "y": 344, "label": "A → B 순서", "tone": "mute", "size": 18}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22}, {"id": "PT2", "type": "text", "x": 308, "y": 344, "label": "B → A 순서", "tone": "mute", "size": 18}, {"id": "gT", "type": "text", "x": 540, "y": 86, "label": "대기 그래프", "tone": "mute", "size": 19}, {"id": "GT1", "type": "circle", "x": 580, "y": 176, "r": 32, "label": "T1", "size": 19}, {"id": "GT2", "type": "circle", "x": 712, "y": 176, "r": 32, "label": "T2", "size": 19}, {"id": "gS", "type": "text", "x": 540, "y": 262, "label": "원 없음", "tone": "mute", "size": 20}], "note": "락 A와 B가 비어 있어요. T1은 **A → B**, T2는 **B → A** 순서로 두 락을 잡으려 해요. 오른쪽은 누가 누구를 기다리는지 그리는 대기 그래프예요."}, {"title": "T1이 A를 잡음", "add": [{"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "락 A: T1", "size": 20, "tone": "blue"}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22, "tone": "red"}, {"id": "HT1A", "type": "line", "x": 150, "y": 102, "x2": 150, "y2": 238, "tone": "blue"}], "note": "T1이 A를 잡았어요. 상대가 첫 락을 잡을 틈을 주려고 0.2초 쉬어요."}, {"title": "T2가 B를 잡음", "add": [{"id": "LB", "type": "box", "x": 300, "y": 44, "w": 140, "h": 54, "label": "락 B: T2", "size": 20, "tone": "blue"}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "red"}, {"id": "HT2B", "type": "line", "x": 370, "y": 102, "x2": 370, "y2": 238, "tone": "blue"}], "note": "그 사이 T2가 B를 잡았어요. 아직 아무도 기다리지 않아요.", "guess": {"ask": "T1이 이제 B를 달라고 해요. 어떻게 될까요?", "choices": ["바로 잡아요", "기다려요"], "answer": ["기다려요"]}}, {"title": "T1이 B를 기다림", "add": [{"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22, "tone": "red"}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22}, {"id": "WT1B", "type": "arrow", "x": 176, "y": 250, "x2": 346, "y2": 104, "tone": "red"}, {"id": "E12", "type": "arrow", "x": 616, "y": 164, "x2": 676, "y2": 164, "tone": "red"}], "note": "T1이 B를 달라고 하지만 T2가 쥐고 있어요. T1은 **A를 쥔 채** 기다려요. 대기 그래프에 화살표 **T1 → T2**가 생겨요.", "guess": {"ask": "T2가 A를 달라고 하면 대기 그래프에 무엇이 생길까요?", "choices": ["원(순환)", "아무 변화 없음"], "answer": ["원(순환)"]}}, {"title": "T2가 A를 기다림", "add": [{"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "red"}, {"id": "WT2A", "type": "arrow", "x": 344, "y": 250, "x2": 174, "y2": 104, "tone": "red"}, {"id": "E21", "type": "arrow", "x": 676, "y": 188, "x2": 616, "y2": 188, "tone": "red"}, {"id": "gS", "type": "text", "x": 540, "y": 262, "label": "원이 닫혔어요 → 교착", "tone": "red", "size": 20}], "note": "T2도 A를 달라고 하는데 A는 T1이 쥐고 있어요. 화살표 **T2 → T1**이 더해져 ==원이 닫혔어요==. 둘 다 상대가 놓기만 기다리니 영원히 멈춰요."}, {"title": "1초 뒤 둘 다 포기", "remove": ["HT1A", "HT2B", "WT1B", "WT2A", "E12", "E21"], "add": [{"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "락 A: 비어 있음", "size": 20}, {"id": "LB", "type": "box", "x": 300, "y": 44, "w": 140, "h": 54, "label": "락 B: 비어 있음", "size": 20}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22, "tone": "gray"}, {"id": "PT1", "type": "text", "x": 88, "y": 344, "label": "1초 시간 초과 → 포기", "tone": "gray", "size": 18}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "gray"}, {"id": "PT2", "type": "text", "x": 308, "y": 344, "label": "1초 시간 초과 → 포기", "tone": "gray", "size": 18}, {"id": "gS", "type": "text", "x": 540, "y": 262, "label": "원 없음", "tone": "mute", "size": 20}], "note": "코드에서는 1초만 기다리게(`timeout=1`) 해 뒀어요. 둘 다 **시간 초과**로 포기하고 쥔 락을 놓아요. 시간 제한이 '쥔 채 기다리기'를 깨요.", "guess": {"ask": "둘 다 A → B 순서라면, T2는 처음에 어디서 기다릴까요?", "choices": ["A에서", "B에서"], "answer": ["A에서"]}}, {"title": "같은 순서: T2는 A에서 기다림", "add": [{"id": "mode", "type": "text", "x": 24, "y": 20, "label": "같은 순서", "tone": "blue", "size": 20}, {"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "락 A: T1", "size": 20, "tone": "blue"}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22}, {"id": "PT1", "type": "text", "x": 88, "y": 344, "label": "A → B 순서", "tone": "mute", "size": 18}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "red"}, {"id": "PT2", "type": "text", "x": 308, "y": 344, "label": "A → B 순서", "tone": "mute", "size": 18}, {"id": "HT1A", "type": "line", "x": 150, "y": 102, "x2": 150, "y2": 238, "tone": "blue"}, {"id": "WT2A", "type": "arrow", "x": 344, "y": 250, "x2": 174, "y2": 104, "tone": "red"}, {"id": "E21", "type": "arrow", "x": 676, "y": 188, "x2": 616, "y2": 188, "tone": "red"}], "note": "이번엔 둘 다 **A → B** 순서예요. T1이 A를 잡았고, T2는 첫 락 A에서 기다려요. T2는 아무것도 쥐지 않은 채 기다려서 ==화살표가 한쪽으로만== 나요."}, {"title": "T1이 끝내고 놓음", "remove": ["HT1A", "E21"], "add": [{"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "락 A: 비어 있음", "size": 20}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22, "tone": "done"}, {"id": "PT1", "type": "text", "x": 88, "y": 344, "label": "성공", "tone": "blue", "size": 18}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22}], "note": "T1은 B까지 잡아 일을 끝내고 두 락을 놓아요. 기다리던 T2가 이제 A를 잡을 수 있어요.", "guess": {"ask": "T1이 두 락을 놓았어요. T2는 이제 어떻게 될까요?", "choices": ["둘 다 잡고 끝나요", "계속 기다려요"], "answer": ["둘 다 잡고 끝나요"]}}, {"title": "T2도 성공", "remove": ["WT2A"], "add": [{"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "done"}, {"id": "PT2", "type": "text", "x": 308, "y": 344, "label": "성공", "tone": "blue", "size": 18}], "note": "T2도 A, B를 차례로 잡고 끝나요. 같은 순서로만 잡으면 대기 화살표가 늘 '앞 순서 → 뒤 순서' 쪽이라 **원이 생길 수 없어요**."}]}
```
:::

파란 선은 그 락을 쥐고 있다는 뜻이고, 빨간 화살표는 그 락을 기다린다는 뜻이에요. 오른쪽 대기 그래프에 원이 닫히는 순간이 교착이에요. 그림의 사건 순서는 진짜 스레드로 돌려 본 기록이에요.

실제로 돌려 보면 이래요. 영원히 기다리는 대신 1초만 기다리게(`acquire(timeout=1)`) 해서 프로그램이 끝나게 했어요.

```python
import threading, time

locks = {"A": threading.Lock(), "B": threading.Lock()}

def run(order1, order2):
    result = {}
    both_failed = threading.Barrier(2)
    def worker(name, order):
        first, second = order
        with locks[first]:
            time.sleep(0.2)                         # 상대가 첫 락을 잡을 틈을 줘요
            got = locks[second].acquire(timeout=1)  # 두 번째 락은 1초만 기다려요
            if got:
                locks[second].release()
            else:
                both_failed.wait()                  # 출력 고정용: 둘 다 포기한 뒤에 첫 락을 놓아요
            result[name] = f"{first} 쥐고 {second} 요청 → " + ("성공" if got else "1초 시간 초과")
    ts = [threading.Thread(target=worker, args=("T1", order1)),
          threading.Thread(target=worker, args=("T2", order2))]
    for t in ts: t.start()
    for t in ts: t.join()
    for name in sorted(result):
        print(name, result[name])

print("[반대 순서: T1 A→B, T2 B→A]"); run("AB", "BA")
print("[같은 순서: 둘 다 A→B]");       run("AB", "AB")
```

실행 결과

```text
[반대 순서: T1 A→B, T2 B→A]
T1 A 쥐고 B 요청 → 1초 시간 초과
T2 B 쥐고 A 요청 → 1초 시간 초과
[같은 순서: 둘 다 A→B]
T1 A 쥐고 B 요청 → 성공
T2 A 쥐고 B 요청 → 성공
```

## 왜 이렇게 돼요?

1. 네 조건 가운데 하나만 깨도 교착은 생길 수 없어요. 락은 원래 상호 배제니까, 실제로는 나머지 셋 중 하나를 깨요.
2. **잡는 순서 고정**은 순환 대기를 깨요. 모두가 "A 다음 B"만 쓰면 B를 쥔 스레드가 A를 기다릴 일이 없어요. 화살표가 늘 "앞 순서 → 뒤 순서"로만 향하니 한 바퀴 돌아올 수 없어요.
3. **시간 제한(timeout)**은 점유 대기를 깨요. 기다리다 포기하고 쥔 것을 놓으면 상대가 나아가요.
4. **한 번에 모두 잡기**도 점유 대기를 깨요. 다만 필요한 락을 미리 다 알아야 해요.

## 이럴 땐 조심해요

- **라이브락(livelock)**: 시간 제한 뒤 둘이 똑같이 놓고 똑같이 다시 시도하면, 멈추지는 않지만 영원히 실패만 되풀이해요. 다시 시도하기 전에 무작위 시간만큼 쉬게 해요.
- **자기 자신과 교착**: 같은 스레드가 `threading.Lock` 객체를 두 번 잡으면 스스로를 기다려요. 직접 해 보니 두 번째 `acquire(timeout=0.1)` 호출이 False를 돌려줬어요. 같은 스레드의 재진입을 허용하는 `RLock` 객체는 True였어요.
- **순서를 정하기 어려울 때**: 계좌 번호처럼 정렬 기준이 있으면 "번호가 작은 쪽 먼저"로 정해요. 남의 라이브러리 안에서 잡는 락은 순서를 통제하기 어려워요.
- **DB는 감지한 뒤 취소해요**: PostgreSQL은 교착을 감지하면 관련 트랜잭션 하나를 취소하고, 어느 쪽이 취소될지는 예측하지 말라고 문서에 적어 둬요. 그래서 애플리케이션에 재시도 코드가 있어야 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**경쟁 상태 (race condition)**

락이 **없어서** 생겨요. 두 스레드의 읽기·쓰기가 섞여 한쪽 결과가 사라져요. 프로그램은 계속 돌지만 값이 틀려요.
:::
::: col
**교착 상태 (deadlock)**

락이 **여러 개라서** 생겨요. 서로가 쥔 락을 기다리느라 아무도 못 나아가요. 값은 안 틀리지만 프로그램이 멈춰요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript의 메인 스레드는 하나이고 락이 없어서, 위와 같은 락 교착은 보통 코드에서 안 생겨요. 하지만 Node 서버가 DB 트랜잭션 두 개로 행을 반대 순서로 잠그면, 교착은 DB 안에서 똑같이 생겨요.
:::

## 스스로 확인해 봐요

::: check
네 조건 중 "잡는 순서 고정"이 깨는 건 무엇이고, 왜 그것 하나만 깨도 충분할까요?

순환 대기예요. 교착은 네 조건이 모두 있어야 생기니까 하나만 없어도 생길 수 없어요. 순서가 고정되면 기다림 화살표가 한 방향으로만 향해서 원이 닫히지 않아요.
:::

::: check
T1은 A → B → C, T2는 C → A 순서로 잡는다면 교착이 생길 수 있을까요? 대기 그래프로 설명해 보세요.

생길 수 있어요. T1이 A를, T2가 C를 쥔 상태에서 T1이 B를 거쳐 C를 기다리고 T2가 A를 기다리면 T1 → T2, T2 → T1 원이 생겨요. T2도 A → C 순서로 바꾸면 사라져요.
:::

::: check
안 보고 "계좌 둘을 잠그는 이체 함수"를 교착 없이 써 보세요. 어떤 규칙으로 순서를 정할까요?

두 계좌 번호를 비교해서 작은 번호의 락을 먼저, 큰 번호의 락을 나중에 잡아요. 이체 방향과 상관없이 모든 스레드가 같은 순서를 쓰게 돼요.
:::
