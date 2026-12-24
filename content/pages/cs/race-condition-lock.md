---
{
  "title": "경쟁 상태와 락",
  "titleEn": "Race Condition · Mutex (Lock)",
  "summary": "둘이 같은 값을 동시에 읽고 고치면 한쪽 결과가 사라져요. 락은 한 번에 하나만 들어가게 막아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["concurrency","thread","lock","atomic"],
  "links": [
    {"to":"cs/process-thread","kind":"builds_on","reason":"스레드는 같은 프로세스의 메모리를 함께 써서, 한 변수를 두 스레드가 동시에 고칠 수 있어요. 경쟁 상태는 이 공유에서 시작해요."},
    {"to":"cs/deadlock","kind":"then","reason":"락은 다른 스레드를 기다리게 만들어요. 락이 둘 이상이고 서로 반대 순서로 잡으면, 서로가 놓기를 영원히 기다리는 교착 상태가 생겨요."},
    {"to":"python/gil-concurrency","kind":"contrasts","reason":"GIL은 바이트코드 명령 하나를 원자적으로 만들 뿐, 여러 명령으로 나뉜 counter += 1을 한 덩어리로 만들어 주지 않아요. 데이터를 지키는 락은 따로 필요해요."},
    {"to":"data-db/locks-mvcc","kind":"related","reason":"DB에서도 두 트랜잭션이 같은 행을 읽고 고쳐 쓰면 한쪽 갱신이 사라져요. DB는 행 잠금이나 MVCC로 같은 문제를 막아요."},
    {"to":"javascript/event-loop","kind":"contrasts","reason":"JavaScript 콜백은 끝날 때까지 다른 코드가 끼어들지 않아서 count++ 자체는 안전해요. 하지만 읽기와 쓰기 사이에 await가 있으면 그 틈에 다른 작업이 실행돼 같은 경쟁이 생겨요."}
  ],
  "sources": [
    {"title":"Operating Systems: Three Easy Pieces, Ch. 26 Concurrency and Threads, Ch. 28 Locks","url":"https://pages.cs.wisc.edu/~remzi/OSTEP/","publisher":"Arpaci-Dusseau","kind":"book","accessed":"2026-12-21"},
    {"title":"threading — Lock Objects","url":"https://docs.python.org/3/library/threading.html#lock-objects","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Python Library and Extension FAQ — What kinds of global value mutation are thread-safe?","url":"https://docs.python.org/3/faq/library.html#what-kinds-of-global-value-mutation-are-thread-safe","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Atomics — JavaScript","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

공연 좌석이 딱 1석 남았는데 두 사람이 같은 순간에 예매 버튼을 누르면 어떻게 될까요? 두 요청이 모두 "남은 좌석 1"을 읽고, 둘 다 성공할 수 있어요. 조회수 카운터를 두 곳에서 1씩 올렸는데 2가 아니라 1이 되기도 해요.

둘 다 원인이 같아요. **같은 값을 읽고, 고치고, 다시 쓰는 일**이 겹쳐서 한쪽의 결과가 사라진 거예요. 이런 버그는 실행 순서가 딱 맞아떨어질 때만 나타나요. 그래서 테스트에서는 멀쩡하다가 실제 서비스에서 가끔 터지죠. 락은 이 겹침을 막아서 **누가 먼저 실행되든 결과가 같게** 만들어요.

## 이름부터 알고 가요

- **스레드(thread)**: 한 프로그램 안에서 따로 도는 실행 흐름이에요. 같은 프로그램의 스레드들은 메모리를 함께 써요.
- **공유 자원(shared resource)**: 여러 스레드가 함께 읽고 쓰는 값이에요. 여기서는 전역 변수(`counter`)가 공유 자원이에요.
- **읽기-수정-쓰기(read-modify-write)**: 값을 읽고, 계산하고, 다시 쓰는 세 동작이에요. `counter += 1` 한 줄도 안에서는 이 세 동작으로 나뉘어요.
- **인터리빙(interleaving)**: 두 스레드의 동작이 번갈아 섞여 실행되는 순서예요. 언제 스레드를 바꿀지는 운영체제가 정해서, 실행할 때마다 달라질 수 있어요.
- **경쟁 상태(race condition)**: 결과가 인터리빙에 따라, 곧 누가 먼저 실행되느냐에 따라 달라지는 상태예요.
- **갱신 손실(lost update)**: 한 스레드가 쓴 값을 다른 스레드가 모르고 덮어써서 사라지는 일이에요.
- **임계 구역(critical section)**: 공유 자원을 읽고 쓰는 코드 구간이에요. 한 번에 한 스레드만 들어가야 해요.
- **원자적(atomic)**: 다른 스레드가 보기에 중간 상태 없이 한 번에 일어나는 동작이에요.
- **락(lock), 뮤텍스(mutex, mutual exclusion)**: 상호 배제, 곧 임계 구역에 한 스레드만 들어가게 하는 장치예요. 잡기(acquire)에 성공한 스레드만 들어가고, 다른 스레드는 놓기(release)될 때까지 기다려요.

비유하면 **열쇠가 하나뿐인 화장실**이에요. 열쇠를 가진 사람만 들어가고, 다른 사람은 문 앞에서 기다려요. 열쇠를 들고 나와 돌려놓아야 다음 사람이 들어가죠.

## 처음엔 이렇게 생겼어요

공유 메모리에 값(`counter = 0`)이 있어요. 스레드 A와 B가 각각 counter를 1 올리려고 해요. 스레드마다 읽은 값을 자기만의 변수(v)에 잠깐 들고 있어요. 실제 CPU에서는 레지스터(register)라는 작은 저장 칸이 그 역할을 해요.

| counter (공유) | 락 | A의 v | B의 v |
|---|---|---|---|
| 0 | 비어 있음 | – | – |

두 스레드가 1씩 올리니 끝나면 2가 되어야 해요. 정말 그럴까요?

## 한 칸씩 따라가 봐요

규칙은 두 가지예요.

1. **운영체제는 어느 동작과 동작 사이에서든 스레드를 바꿀 수 있어요.** 읽기와 쓰기 사이도 예외가 아니에요.
2. **락이 있으면, 락을 쥔 스레드가 놓기 전까지 같은 락을 잡으려는 다른 스레드는 멈춰서 기다려요.**

먼저 락이 없을 때예요.

::: sketch
```json
{"caption": "락 없이 두 스레드가 counter를 1씩 올릴 때: A가 올린 1이 사라져요", "kind": "frames", "width": 760, "height": 382, "frames": [{"title": "처음", "add": [{"id": "hA", "type": "text", "x": 24, "y": 36, "label": "스레드 A", "tone": "mute", "size": 18}, {"id": "hC", "type": "text", "x": 318, "y": 36, "label": "counter (공유)", "tone": "mute", "size": 18}, {"id": "hB", "type": "text", "x": 530, "y": 36, "label": "스레드 B", "tone": "mute", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 85, "label": "처음", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 318, "y": 64, "w": 104, "h": 42, "label": "0", "size": 20}], "note": "공유 값 counter는 0이에요. 스레드 A와 B가 각각 1씩 올리려고 해요. 각자 읽은 값을 자기만의 변수 **v**에 잠깐 들고 있다가, v + 1을 써요."}, {"title": "A 읽음", "add": [{"id": "r0", "type": "box", "x": 24, "y": 120, "w": 256, "h": 42, "label": "읽음 → v = 0", "tone": "red", "size": 19}, {"id": "c1", "type": "box", "x": 318, "y": 120, "w": 104, "h": 42, "label": "0", "size": 20}, {"id": "a0", "type": "arrow", "x": 314, "y": 141, "x2": 284, "y2": 141, "tone": "red"}], "note": "A가 counter를 읽어 **v = 0** 상태로 들고 있어요. 그런데 A가 쓰기 전에 운영체제가 B로 차례를 넘겼어요.", "guess": {"ask": "A가 쓰기 전에 B가 counter를 읽으면 B의 v는?", "choices": ["0", "1"], "answer": ["0"]}}, {"title": "B 읽음", "add": [{"id": "r0", "type": "box", "x": 24, "y": 120, "w": 256, "h": 42, "label": "읽음 → v = 0", "size": 19}, {"id": "a0", "type": "arrow", "x": 314, "y": 141, "x2": 284, "y2": 141}, {"id": "r1", "type": "box", "x": 460, "y": 176, "w": 276, "h": 42, "label": "읽음 → v = 0", "tone": "red", "size": 19}, {"id": "c2", "type": "box", "x": 318, "y": 176, "w": 104, "h": 42, "label": "0", "size": 20}, {"id": "a1", "type": "arrow", "x": 426, "y": 197, "x2": 456, "y2": 197, "tone": "red"}], "note": "A가 아직 쓰지 않았으니 B도 같은 값(**0**)을 읽어요. 이제 두 스레드가 똑같이 0을 들고 있어요.", "guess": {"ask": "A가 v + 1을 쓰면 counter는?", "choices": ["1", "2"], "answer": ["1"]}}, {"title": "A 씀", "add": [{"id": "r1", "type": "box", "x": 460, "y": 176, "w": 276, "h": 42, "label": "읽음 → v = 0", "size": 19}, {"id": "a1", "type": "arrow", "x": 426, "y": 197, "x2": 456, "y2": 197}, {"id": "r2", "type": "box", "x": 24, "y": 232, "w": 256, "h": 42, "label": "씀: v + 1 = 1", "tone": "red", "size": 19}, {"id": "c3", "type": "box", "x": 318, "y": 232, "w": 104, "h": 42, "label": "1", "tone": "red", "size": 20}, {"id": "a2", "type": "arrow", "x": 284, "y": 253, "x2": 314, "y2": 253, "tone": "red"}], "note": "A가 0 + 1, 곧 값(**1**)을 써요. counter가 1이 됐어요. B는 이 사실을 몰라요.", "guess": {"ask": "이제 B가 자기 v + 1을 써요. counter는?", "choices": ["1", "2"], "answer": ["1"]}}, {"title": "B 씀", "add": [{"id": "r2", "type": "box", "x": 24, "y": 232, "w": 256, "h": 42, "label": "씀: v + 1 = 1", "size": 19}, {"id": "c3", "type": "box", "x": 318, "y": 232, "w": 104, "h": 42, "label": "1", "size": 20}, {"id": "a2", "type": "arrow", "x": 284, "y": 253, "x2": 314, "y2": 253}, {"id": "r3", "type": "box", "x": 460, "y": 288, "w": 276, "h": 42, "label": "씀: v + 1 = 1", "tone": "red", "size": 19}, {"id": "c4", "type": "box", "x": 318, "y": 288, "w": 104, "h": 42, "label": "1", "tone": "red", "size": 20}, {"id": "a3", "type": "arrow", "x": 456, "y": 309, "x2": 426, "y2": 309, "tone": "red"}, {"id": "verdict", "type": "text", "x": 24, "y": 354, "label": "기대 2, 실제 1: A가 올린 1이 사라졌어요 (갱신 손실)", "tone": "red", "size": 20}], "note": "B도 자기가 들고 있던 0에 1을 더한 값(**1**)을 써요. A가 쓴 1을 덮어썼어요. 두 번 올렸는데 결과는 1, ==A의 +1이 사라졌어요==."}]}
```
:::

아래로 내려갈수록 나중에 일어난 일이에요. 가운데 칸은 그 일이 끝난 뒤의 counter이고, 화살표는 값이 흘러간 방향이에요. counter에서 스레드로 가면 읽기, 스레드에서 counter로 가면 쓰기예요. 빨간색이 방금 일어난 일이에요.

이번엔 같은 일을 락으로 감쌌을 때예요.

::: sketch
```json
{"caption": "같은 일을 락으로 감쌌을 때: B는 A가 락을 놓을 때까지 기다려요", "kind": "frames", "width": 760, "height": 502, "frames": [{"title": "처음", "add": [{"id": "hA", "type": "text", "x": 24, "y": 100, "label": "스레드 A", "tone": "mute", "size": 18}, {"id": "hC", "type": "text", "x": 318, "y": 100, "label": "counter (공유)", "tone": "mute", "size": 18}, {"id": "hB", "type": "text", "x": 530, "y": 100, "label": "스레드 B", "tone": "mute", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 149, "label": "처음", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 318, "y": 128, "w": 104, "h": 42, "label": "0", "size": 20}, {"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "락: 비어 있어요", "size": 19}], "note": "이번엔 읽기부터 쓰기까지를 **락** 하나로 감싸요. 락은 한 번에 한 스레드만 잡을 수 있어요. 지금은 아무도 안 잡았어요."}, {"title": "A 잡고 읽음", "add": [{"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "락: A가 잡고 있어요", "tone": "blue", "size": 19}, {"id": "r0", "type": "box", "x": 24, "y": 184, "w": 256, "h": 42, "label": "락 잡고 읽음 → v = 0", "tone": "red", "size": 19}, {"id": "c1", "type": "box", "x": 318, "y": 184, "w": 104, "h": 42, "label": "0", "size": 20}, {"id": "a0", "type": "arrow", "x": 314, "y": 205, "x2": 284, "y2": 205, "tone": "red"}], "note": "A가 락을 잡고 counter를 읽어 **v = 0** 상태로 들고 있어요. 락은 이제 A의 것이에요.", "guess": {"ask": "B가 지금 락을 잡으려 하면?", "choices": ["바로 잡아요", "기다려요"], "answer": ["기다려요"]}}, {"title": "B 기다림", "add": [{"id": "r0", "type": "box", "x": 24, "y": 184, "w": 256, "h": 42, "label": "락 잡고 읽음 → v = 0", "size": 19}, {"id": "a0", "type": "arrow", "x": 314, "y": 205, "x2": 284, "y2": 205}, {"id": "r1", "type": "box", "x": 460, "y": 240, "w": 276, "h": 42, "label": "락 잡기 → 기다림", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "c2", "type": "box", "x": 318, "y": 240, "w": 104, "h": 42, "label": "0", "size": 20}], "note": "B도 락을 잡으려 하지만 A가 쥐고 있어요. 그래서 B는 ==읽지도 못하고 기다려요==. 여기서 앞 그림과 갈라져요."}, {"title": "A 씀·놓음", "add": [{"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "락: 비어 있어요", "size": 19}, {"id": "r2", "type": "box", "x": 24, "y": 296, "w": 256, "h": 42, "label": "씀 1, 락 놓음", "tone": "red", "size": 19}, {"id": "c3", "type": "box", "x": 318, "y": 296, "w": 104, "h": 42, "label": "1", "tone": "red", "size": 20}, {"id": "a2", "type": "arrow", "x": 284, "y": 317, "x2": 314, "y2": 317, "tone": "red"}], "note": "A가 값(**1**)을 쓰고 락을 놓아요. 기다리던 B가 이제 락을 잡을 수 있어요.", "guess": {"ask": "B가 락을 잡고 counter를 읽으면 v는?", "choices": ["0", "1"], "answer": ["1"]}}, {"title": "B 잡고 읽음", "add": [{"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "락: B가 잡고 있어요", "tone": "blue", "size": 19}, {"id": "r1", "type": "box", "x": 460, "y": 240, "w": 276, "h": 42, "label": "락 잡기 → 기다림", "size": 19}, {"id": "r2", "type": "box", "x": 24, "y": 296, "w": 256, "h": 42, "label": "씀 1, 락 놓음", "size": 19}, {"id": "c3", "type": "box", "x": 318, "y": 296, "w": 104, "h": 42, "label": "1", "size": 20}, {"id": "a2", "type": "arrow", "x": 284, "y": 317, "x2": 314, "y2": 317}, {"id": "r3", "type": "box", "x": 460, "y": 352, "w": 276, "h": 42, "label": "락 잡고 읽음 → v = 1", "tone": "red", "size": 19}, {"id": "c4", "type": "box", "x": 318, "y": 352, "w": 104, "h": 42, "label": "1", "size": 20}, {"id": "a3", "type": "arrow", "x": 426, "y": 373, "x2": 456, "y2": 373, "tone": "red"}], "note": "B가 락을 잡고 읽으니 A가 쓴 값(**1**)이 보여요. A의 쓰기가 끝난 뒤에야 B가 들어왔기 때문이에요.", "guess": {"ask": "B가 v + 1을 쓰면 최종 counter는?", "choices": ["1", "2"], "answer": ["2"]}}, {"title": "B 씀·놓음", "add": [{"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "락: 비어 있어요", "size": 19}, {"id": "r3", "type": "box", "x": 460, "y": 352, "w": 276, "h": 42, "label": "락 잡고 읽음 → v = 1", "size": 19}, {"id": "a3", "type": "arrow", "x": 426, "y": 373, "x2": 456, "y2": 373}, {"id": "r4", "type": "box", "x": 460, "y": 408, "w": 276, "h": 42, "label": "씀 2, 락 놓음", "tone": "red", "size": 19}, {"id": "c5", "type": "box", "x": 318, "y": 408, "w": 104, "h": 42, "label": "2", "tone": "red", "size": 20}, {"id": "a4", "type": "arrow", "x": 456, "y": 429, "x2": 426, "y2": 429, "tone": "red"}, {"id": "verdict", "type": "text", "x": 24, "y": 474, "label": "기대 2, 실제 2: 읽기~쓰기가 한 덩어리가 됐어요", "tone": "blue", "size": 20}], "note": "B가 1 + 1, 곧 값(**2**)을 쓰고 락을 놓아요. 기대한 대로 2예요. 락 덕분에 두 스레드의 읽기~쓰기가 섞이지 않았어요."}]}
```
:::

맨 위 상자는 지금 락을 누가 쥐고 있는지예요. 노란 칸은 락을 기다리는 중인 스레드예요.

두 그림을 진짜 스레드로 돌려 봤어요. 운이 나쁜 순서를 일부러 만들려고 B를 0.05초 늦게 출발시키고, 읽기와 쓰기 사이에 0.1초를 쉬게 했어요(`time.sleep` 함수). 쉬는 동안 운영체제는 다른 스레드를 실행해요.

```python
import threading, time

counter = 0
log = []
lock = threading.Lock()

def work(name, wait_first, use_lock):
    global counter
    time.sleep(wait_first)                # B는 0.05초 늦게 출발해요
    if use_lock and not lock.acquire(blocking=False):
        log.append(f"{name} 기다림")      # 락이 잠겨 있으면 기록하고
        lock.acquire()                    # 풀릴 때까지 멈춰 기다려요
    v = counter                           # 읽기
    log.append(f"{name} 읽음 {v}")
    time.sleep(0.1)                       # 읽기와 쓰기 사이의 틈을 일부러 넓혀요
    counter = v + 1                       # 고쳐서 쓰기
    log.append(f"{name} 씀 {v + 1}")
    if use_lock:
        lock.release()

for use_lock in (False, True):
    counter = 0
    log.clear()
    a = threading.Thread(target=work, args=("A", 0, use_lock))
    b = threading.Thread(target=work, args=("B", 0.05, use_lock))
    a.start(); b.start(); a.join(); b.join()
    print("락 있음" if use_lock else "락 없음", "| 최종", counter, "|", " → ".join(log))
```

실행 결과

```text
락 없음 | 최종 1 | A 읽음 0 → B 읽음 0 → A 씀 1 → B 씀 1
락 있음 | 최종 2 | A 읽음 0 → B 기다림 → A 씀 1 → B 읽음 1 → B 씀 2
```

두 그림과 사건 순서가 똑같아요. 위 그림들도 이 코드를 실제로 돌려서 나온 기록으로 그렸어요. 보통 코드에서는 락을 `with lock:` 한 줄로 잡고 놓아요. 여기서는 기다리는 순간을 기록하려고 `acquire` 메서드를 직접 불렀어요.

## 왜 이렇게 돼요?

1. `counter += 1` 한 줄도 기계 입장에서는 읽기, 더하기, 쓰기라는 여러 동작이에요.
2. 운영체제는 어느 동작 사이에서든 스레드를 바꿀 수 있어요. 그래서 두 스레드의 읽기가 둘 다 쓰기보다 먼저 오는 순서가 가능해요.
3. 그 순서에서는 두 번째 쓰기가 첫 번째 쓰기를 모르고 덮어써요.
4. 락은 "읽기부터 쓰기까지 사이에, 같은 락을 쓰는 다른 스레드는 들어올 수 없다"를 보장해요. 그러면 가능한 순서가 "A 전체 → B 전체"와 "B 전체 → A 전체" 둘뿐이고, 둘 다 결과가 2예요.

::: why
락이 막는 건 "동시에 실행"이 아니라 "임계 구역끼리 섞이는 것"이에요. 그래서 같은 값을 만지는 모든 코드가 **같은 락**을 잡아야 해요. 한 곳이라도 락 없이 쓰면 거기서 다시 섞여요.
:::

## 이럴 땐 조심해요

두 스레드가 각각 100만 번씩 1을 올려 봤어요. 한쪽은 락 없이, 한쪽은 매번 락을 잡고요.

```python
import dis, sys, threading

counter = 0
lock = threading.Lock()
N = 1_000_000

def plain():
    global counter
    for _ in range(N):
        counter += 1

def locked():
    global counter
    for _ in range(N):
        with lock:
            counter += 1

def inc():
    global counter
    counter += 1

print("Python", sys.version.split()[0])
print([i.opname for i in dis.get_instructions(inc)][:4])
for f in (plain, locked):
    counter = 0
    ts = [threading.Thread(target=f) for _ in range(2)]
    for t in ts: t.start()
    for t in ts: t.join()
    print(f"{f.__name__}: 기대 {2 * N:,} / 다 셌나요? {counter == 2 * N}")
```

실행 결과

```text
Python 3.9.6
['LOAD_GLOBAL', 'LOAD_CONST', 'INPLACE_ADD', 'STORE_GLOBAL']
plain: 기대 2,000,000 / 다 셌나요? False
locked: 기대 2,000,000 / 다 셌나요? True
```

락 없는 쪽은 한 번 돌렸을 때 1,258,257이었어요. 74만 번 넘게 사라진 거예요. 몇 개가 사라지는지는 실행할 때마다 달라요.

- **전역 인터프리터 락(Global Interpreter Lock, GIL)이 있어도 안전하지 않아요.** CPython(가장 널리 쓰는 Python 구현)에는 한 번에 한 스레드만 Python 코드를 실행하게 하는 GIL이 있어요. 하지만 GIL은 바이트코드 명령 하나를 원자적으로 만들 뿐이에요. 위 출력처럼 `counter += 1` 문장은 읽기(LOAD_GLOBAL), 더하기(INPLACE_ADD), 쓰기(STORE_GLOBAL) 명령으로 나뉘고, 그 사이에서 스레드가 바뀌어요. Python FAQ도 `i = i+1` 문장을 원자적이지 않은 예로 들어요.
- **버전에 기대지 마세요.** 같은 코드를 이 맥의 Python 3.12.0으로 네 번 돌렸을 때는 손실이 없었어요. 인터프리터가 스레드를 바꾸는 지점이 달라졌기 때문으로 보여요. 하지만 문서가 보장하는 동작은 아니고, GIL 없는 빌드(3.13부터 선택 사항)에서는 더더욱 기댈 수 없어요. 공유 값은 늘 락으로 지켜요.
- **락은 공짜가 아니에요.** 잡고 놓는 데 비용이 들고, 임계 구역이 길면 다른 스레드가 오래 기다려서 여럿이 함께 도는 이점이 사라져요. 임계 구역은 짧게 둬요.
- **놓지 않은 락**: 예외 때문에 `release` 호출을 건너뛰면 다른 스레드가 영원히 기다려요. `with lock:` 문이나 `try`/`finally` 문으로 반드시 놓아요.
- **락이 둘 이상이면** 잡는 순서가 엇갈릴 때 서로를 영원히 기다리는 교착 상태(deadlock)가 생겨요.
- **재현이 어려워요.** `print` 호출 하나만 넣어도 타이밍이 바뀌어 버그가 숨기도 해요. 그래서 "돌려 보니 괜찮다"는 증거가 못 돼요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**락 (lock)**

여러 줄을 한 덩어리로 묶어요. 읽기, 계산, 쓰기가 몇 줄이든, 같은 락을 잡은 스레드끼리는 섞이지 않아요. 대신 기다리는 시간이 생겨요.
:::
::: col
**원자적 연산 (atomic operation)**

CPU가 읽기·더하기·쓰기를 명령 하나로 해 줘요. 기다리는 줄이 없어서 빠르지만, 값 하나를 한 번에 바꾸는 일에만 써요. 여러 값을 함께 맞춰야 하면 락이 필요해요.
:::
::::

데이터베이스에서도 같은 일이 생겨요. 두 트랜잭션이 같은 행을 읽고 고쳐 쓰면 한쪽 갱신이 사라져요. 데이터베이스는 행 잠금(row lock)이나 다중 버전 동시성 제어(Multi-Version Concurrency Control, MVCC)로 막아요.

::: fold
**JavaScript를 안다면**

JavaScript의 보통 코드는 스레드 하나에서 돌아요. 콜백 하나가 끝날 때까지 다른 코드가 끼어들지 않아서 `count++` 한 줄은 안전해요. 하지만 읽기와 쓰기 사이에 `await` 키워드가 있으면, 그 틈에 다른 비동기 작업이 실행돼요.

```js
let count = 0;
const later = () => new Promise((ok) => setTimeout(ok, 1));
async function inc() {
  const v = count;          // 읽기
  await later();            // 여기서 다른 작업이 끼어들 수 있어요
  count = v + 1;            // 쓰기
}
await Promise.all([inc(), inc()]);
console.log("await 사이 경쟁:", count, "(기대 2)");
```

실행 결과

```text
await 사이 경쟁: 1 (기대 2)
```

진짜로 메모리를 함께 쓰려면 워커(Worker)에 `SharedArrayBuffer` 메모리를 넘겨야 해요. 그때는 Python의 락 대신 `Atomics` 객체의 연산(`Atomics.add` 같은 것)으로 읽기·더하기·쓰기를 한 번에 해요.
:::

## 스스로 확인해 봐요

::: check
락이 없을 때 최종값이 1이 되는 순서를 A·B의 읽기·쓰기 네 동작으로 적어 보세요. 2가 되는 순서도 하나 적어 보세요.

1이 되는 순서: A 읽음 0 → B 읽음 0 → A 씀 1 → B 씀 1. 2가 되는 순서: A 읽음 0 → A 씀 1 → B 읽음 1 → B 씀 2. 두 읽기가 모두 쓰기보다 앞서면 손실이 생겨요.
:::

::: check
스레드 A만 락을 잡고 B는 락 없이 `counter += 1` 문장을 실행하면 안전할까요?

아니요. 락은 같은 락을 잡으려는 스레드만 막아요. B는 A가 락을 들고 있는 동안에도 그냥 들어와 읽고 쓰니까 똑같이 섞여요.
:::

::: check
CPython에는 GIL이 있는데 왜 3.9에서 `counter += 1` 결과가 사라졌을까요? 내 말로 설명해 보세요.

GIL은 바이트코드 명령 하나 단위로만 원자성을 줘요. `counter += 1` 문장은 읽기·더하기·쓰기 명령으로 나뉘고, 명령 사이에서 다른 스레드로 바뀔 수 있어요.
:::

::: check
안 보고 락을 쓰는 카운터 코드를 다시 써 보세요. 락은 어디서 잡고 어디서 놓나요?

`with lock:` 블록 안에 `counter += 1` 한 줄만 넣어요. 읽기 직전에 잡고 쓰기 직후에 놓아서, 임계 구역을 가장 짧게 둬요.
:::
