---
{
  "title": "프로세스와 스레드",
  "titleEn": "Process · Thread",
  "summary": "프로세스는 메모리를 따로 가진 실행 단위, 스레드는 그 메모리를 함께 쓰는 실행 흐름이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["process","thread","os","concurrency"],
  "links": [
    {"to":"cs/race-condition-lock","kind":"then","reason":"스레드는 같은 메모리를 함께 써서, 두 스레드가 같은 값을 동시에 읽고 고치면 한쪽 결과가 사라질 수 있어요. 경쟁 상태는 스레드가 메모리를 공유한 대가예요."},
    {"to":"cs/virtual-memory","kind":"then","reason":"프로세스마다 메모리가 따로인 건 운영체제가 프로세스마다 다른 페이지 테이블을 줘서 같은 주소를 다른 실제 메모리로 바꾸기 때문이에요. 가상 메모리가 그 격리를 만들어요."},
    {"to":"cs/cpu-scheduling","kind":"then","reason":"CPU 코어보다 스레드가 많으면 운영체제가 어느 스레드를 언제 돌릴지 고르고 문맥 교환을 해요. 그 고르는 규칙이 CPU 스케줄링이에요."},
    {"to":"python/gil-concurrency","kind":"then","reason":"CPython은 GIL 때문에 한 프로세스 안에서 한 번에 한 스레드만 바이트코드를 실행해요. 그래서 계산을 나눠 빠르게 하려면 스레드 대신 프로세스를 써요."},
    {"to":"javascript/event-loop","kind":"contrasts","reason":"JavaScript는 메인 스레드 하나가 이벤트 루프로 일을 번갈아 처리해요. 여러 스레드가 메모리를 같이 고치는 대신 차례를 기다리는 방식이라 스레드 모델과 견줘 볼 만해요."}
  ],
  "sources": [
    {"title":"Operating Systems: Three Easy Pieces, Ch. 4 Processes, Ch. 26 Concurrency and Threads","url":"https://pages.cs.wisc.edu/~remzi/OSTEP/","publisher":"Arpaci-Dusseau","kind":"book","accessed":"2026-12-21"},
    {"title":"multiprocessing — Contexts and start methods","url":"https://docs.python.org/3/library/multiprocessing.html#contexts-and-start-methods","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Worker threads — Node.js documentation","url":"https://nodejs.org/api/worker_threads.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

브라우저 탭 하나가 멈춰도 다른 탭은 멀쩡하죠. 그런데 한 프로그램 안에서는 파일을 내려받으면서 화면도 그려요. 두 일은 어떻게 다를까요?

앞의 것은 **서로의 메모리를 건드리지 못하게 떼어 놓는 일**이고, 뒤의 것은 **같은 메모리를 보면서 여러 일을 함께 진행하는 일**이에요. 운영체제는 앞의 단위를 프로세스, 뒤의 단위를 스레드로 나눠서 줘요. 둘을 구분해야 "스레드가 고친 값은 보이는데 자식 프로세스가 고친 값은 왜 안 보일까", "스레드에서는 왜 경쟁 상태가 생길까"를 설명할 수 있어요.

## 이름부터 알고 가요

- **프로그램(program)**: 디스크에 있는 실행 파일이에요. 아직 실행되지 않은 상태예요.
- **프로세스(process)**: 실행 중인 프로그램 하나예요. 자기만의 **주소 공간(address space)**, 곧 코드·전역 변수·힙·스택을 담는 메모리 영역과 열린 파일 같은 자원을 가져요. 운영체제는 프로세스 번호(process ID, PID)로 구분해요.
- **스레드(thread)**: 프로세스 안에서 코드를 따라가는 실행 흐름이에요. 같은 프로세스의 스레드끼리는 코드·전역 변수·힙을 **함께** 쓰고, 자기 스택과 레지스터 값(지금 어디를 실행 중인지 등)만 따로 가져요.
- **문맥 교환(context switch)**: CPU가 실행하던 스레드의 레지스터 값을 저장하고, 다른 스레드의 값을 불러와 이어서 실행하는 일이에요.
- **프로세스 간 통신(Inter-Process Communication, IPC)**: 메모리를 공유하지 않는 프로세스끼리 파이프·큐·소켓 같은 통로로 데이터를 주고받는 방법이에요.
- **spawn과 fork**: Python이 자식 프로세스를 만드는 방식(start method) 두 가지예요. spawn은 새 Python을 띄워 파일을 처음부터 실행하고, fork는 부모 메모리를 그 순간 그대로 복사해요.

비유하면 프로세스는 **집 한 채**, 스레드는 **그 집에 사는 식구**예요. 식구들은 냉장고를 같이 쓰니까 누가 우유를 꺼내면 다른 식구도 바로 알아요. 옆집 냉장고는 들여다볼 수 없고, 뭘 나누려면 직접 들고 가야 하죠.

## 한 칸씩 따라가 봐요

처음엔 프로세스 하나에 전역 리스트(`box`)가 하나 있고, 그 값은 `["처음"]`이에요. 여기에 세 가지 일이 차례로 일어나요. 스레드 하나가 이 리스트에 값을 추가하고, 자식 프로세스 두 개(spawn, fork)가 각자 같은 이름의 리스트에 값을 추가해요. 끝난 뒤 main이 보는 리스트는 어떻게 될까요?

::: sketch
```json
{"caption": "스레드 하나와 자식 프로세스 둘(spawn, fork)이 각자 box 리스트에 값을 하나씩 추가할 때", "kind": "frames", "width": 800, "height": 410, "frames": [{"title": "처음", "add": [{"id": "mainreg", "type": "box", "x": 24, "y": 44, "w": 350, "h": 310}, {"id": "mainT", "type": "text", "x": 40, "y": 68, "label": "main 프로세스", "tone": "mute", "size": 19}, {"id": "memL", "type": "text", "x": 44, "y": 104, "label": "메모리의 box", "tone": "mute", "size": 18}, {"id": "mem", "type": "box", "x": 44, "y": 118, "w": 310, "h": 54, "label": "['처음']", "size": 20}, {"id": "tmain", "type": "circle", "x": 114, "y": 276, "r": 38, "label": "main", "size": 19}], "note": "프로세스 하나(**main**)가 있고, 그 메모리에 리스트 하나(**box**)가 있어요. 지금 실행 흐름은 main 스레드 하나뿐이에요.", "guess": {"ask": "스레드가 box에 값을 추가하면 main이 보는 box는?", "choices": ["바뀌어요", "그대로예요"], "answer": ["바뀌어요"]}}, {"title": "스레드가 추가", "add": [{"id": "mem", "type": "box", "x": 44, "y": 118, "w": 310, "h": 54, "label": "['처음', '스레드']", "tone": "red", "size": 20}, {"id": "tthr", "type": "circle", "x": 274, "y": 276, "r": 38, "label": "스레드", "tone": "red", "size": 18}, {"id": "tw", "type": "arrow", "x": 264, "y": 234, "x2": 234, "y2": 178, "tone": "red"}, {"id": "mr", "type": "arrow", "x": 124, "y": 234, "x2": 154, "y2": 178, "tone": "blue"}, {"id": "sees", "type": "text", "x": 24, "y": 384, "label": "main이 보는 box: ['처음', '스레드']", "tone": "blue", "size": 20}], "note": "main 안에 스레드를 하나 더 만들어 box에 값을 추가해요. 스레드는 main과 ==같은 메모리==를 쓰니까, 스레드가 고친 바로 그 리스트를 main도 봐요.", "guess": {"ask": "spawn 자식의 box는 처음에 무엇일까요?", "choices": ["['처음']", "['처음', '스레드']"], "answer": ["['처음']"]}}, {"title": "spawn 자식 시작", "remove": ["tw", "mr"], "add": [{"id": "mem", "type": "box", "x": 44, "y": 118, "w": 310, "h": 54, "label": "['처음', '스레드']", "size": 20}, {"id": "tthr", "type": "circle", "x": 274, "y": 276, "r": 38, "label": "스레드", "tone": "gray", "size": 18}, {"id": "childreg", "type": "box", "x": 420, "y": 44, "w": 356, "h": 310}, {"id": "childT", "type": "text", "x": 436, "y": 68, "label": "spawn 자식 프로세스", "tone": "mute", "size": 19}, {"id": "cmemL", "type": "text", "x": 440, "y": 104, "label": "자식 메모리의 box", "tone": "mute", "size": 18}, {"id": "cmem", "type": "box", "x": 440, "y": 118, "w": 316, "h": 54, "label": "['처음']", "tone": "red", "size": 20}, {"id": "how", "type": "text", "x": 440, "y": 206, "label": "파일을 처음부터 다시 실행", "tone": "red", "size": 19}, {"id": "sees", "type": "text", "x": 24, "y": 384, "label": "main이 보는 box: ['처음', '스레드']", "size": 20}], "note": "이번엔 spawn 방식으로 자식 프로세스를 만들어요. 새 Python이 파일을 처음부터 다시 실행해서, 자식의 box는 **새로 만든 리스트**예요. 스레드가 넣은 값이 없어요."}, {"title": "spawn 자식이 추가", "remove": ["how"], "add": [{"id": "cmem", "type": "box", "x": 440, "y": 118, "w": 316, "h": 54, "label": "['처음', 'spawn']", "tone": "red", "size": 20}, {"id": "tchild", "type": "circle", "x": 598, "y": 276, "r": 38, "label": "자식", "tone": "red", "size": 19}, {"id": "cw", "type": "arrow", "x": 598, "y": 234, "x2": 598, "y2": 178, "tone": "red"}], "note": "자식이 자기 box에 값을 추가해요. 자식의 메모리는 따로라서 ==main의 box는 그대로==예요.", "guess": {"ask": "fork 자식의 box는 처음에 무엇일까요?", "choices": ["['처음']", "['처음', '스레드']"], "answer": ["['처음', '스레드']"]}}, {"title": "fork 자식 시작", "remove": ["tchild", "cw"], "add": [{"id": "childT", "type": "text", "x": 436, "y": 68, "label": "fork 자식 프로세스", "tone": "mute", "size": 19}, {"id": "cmem", "type": "box", "x": 440, "y": 118, "w": 316, "h": 54, "label": "['처음', '스레드']", "tone": "red", "size": 20}, {"id": "how", "type": "text", "x": 440, "y": 206, "label": "부모 메모리를 그대로 복사", "tone": "red", "size": 19}, {"id": "copy", "type": "arrow", "x": 356, "y": 145, "x2": 438, "y2": 145, "label": "복사", "size": 18, "tone": "red"}], "note": "이번엔 fork 방식이에요. 부모 메모리를 그 순간 그대로 **복사**해서 자식을 만들어요. 그래서 자식의 box에는 스레드가 넣은 값까지 들어 있어요.", "guess": {"ask": "fork 자식이 값을 추가하면 main의 box는?", "choices": ["바뀌어요", "그대로예요"], "answer": ["그대로예요"]}}, {"title": "fork 자식이 추가", "remove": ["how", "copy"], "add": [{"id": "cmem", "type": "box", "x": 440, "y": 118, "w": 316, "h": 54, "label": "['처음', '스레드', 'fork']", "tone": "red", "size": 20}, {"id": "tchild", "type": "circle", "x": 598, "y": 276, "r": 38, "label": "자식", "tone": "red", "size": 19}, {"id": "cw", "type": "arrow", "x": 598, "y": 234, "x2": 598, "y2": 178, "tone": "red"}], "note": "fork 자식이 자기 사본에 값을 추가해요. 사본이라서 ==main의 box는 또 그대로==예요."}, {"title": "정리", "remove": ["childreg", "childT", "cmemL", "cmem", "tchild", "cw"], "add": [{"id": "mem", "type": "box", "x": 44, "y": 118, "w": 310, "h": 54, "label": "['처음', '스레드']", "tone": "blue", "size": 20}, {"id": "sum0", "type": "text", "x": 424, "y": 120, "label": "스레드: 같은 box를 고쳐요 → 보여요", "tone": "blue", "size": 20}, {"id": "sum1", "type": "text", "x": 424, "y": 176, "label": "spawn: 새로 만든 box → 안 보여요", "size": 20}, {"id": "sum2", "type": "text", "x": 424, "y": 232, "label": "fork: 복사한 box → 안 보여요", "size": 20}, {"id": "sees", "type": "text", "x": 24, "y": 384, "label": "main이 보는 box: ['처음', '스레드']", "tone": "blue", "size": 20}], "note": "고친 쪽이 main에게 보이는 건 스레드뿐이에요. 프로세스는 메모리가 따로라서, 값을 돌려받으려면 파이프나 큐 같은 **IPC**로 보내야 해요."}]}
```
:::

왼쪽 큰 상자가 main 프로세스, 오른쪽이 자식 프로세스예요. 빨간색은 방금 바뀐 곳, 맨 아래 줄은 main이 보는 리스트예요. 그림의 리스트는 아래 코드를 실제로 돌려 나온 값이에요.

```python
import os, threading, multiprocessing as mp

box = ["처음"]                       # 전역 리스트 하나

def work(tag, main_pid):
    box.append(tag)                  # 같은 이름의 리스트에 하나 추가해요
    print(f"  {tag}: main과 같은 프로세스? {os.getpid() == main_pid}, box={box}")

if __name__ == "__main__":
    me = os.getpid()
    print(f"main: box={box}")

    t = threading.Thread(target=work, args=("스레드", me))
    t.start(); t.join()
    print(f"스레드가 끝난 뒤 main: box={box}")

    for method in ["spawn", "fork"]:            # 자식 프로세스를 만드는 두 방식
        p = mp.get_context(method).Process(target=work, args=(method, me))
        p.start(); p.join()
        print(f"{method} 자식이 끝난 뒤 main: box={box}")
```

실행 결과

```text
main: box=['처음']
  스레드: main과 같은 프로세스? True, box=['처음', '스레드']
스레드가 끝난 뒤 main: box=['처음', '스레드']
  spawn: main과 같은 프로세스? False, box=['처음', 'spawn']
spawn 자식이 끝난 뒤 main: box=['처음', '스레드']
  fork: main과 같은 프로세스? False, box=['처음', '스레드', 'fork']
fork 자식이 끝난 뒤 main: box=['처음', '스레드']
```

- **스레드**는 main과 같은 리스트를 고쳐서, 끝난 뒤 main에게도 보여요.
- **spawn** 자식은 파일을 처음부터 다시 읽어서 리스트가 `["처음"]`부터 새로 만들어져요. 스레드가 넣은 값이 없어요.
- **fork** 자식은 그 순간의 부모 메모리를 복사해서, 스레드가 넣은 값까지 있는 사본에 추가해요.
- 두 자식 모두 고친 것은 **자기 사본**이라 부모에게 돌아오지 않아요.

## 왜 이렇게 돼요?

1. 프로세스를 떼어 놓는 목적은 보호예요. 한 프로세스가 엉뚱한 주소에 써도 다른 프로세스의 메모리는 망가지지 않아야 해요. 그래서 주소 공간을 따로 줘요.
2. 대신 프로세스끼리 데이터를 나누려면 IPC로 복사해 보내야 하고, 만들고 바꾸는 비용도 커요.
3. 스레드는 같은 주소 공간을 쓰니 만들기 가볍고, 리스트 하나를 넘기는 데 복사가 필요 없어요.
4. 그 대가로 보호가 없어요. 두 스레드가 같은 값을 동시에 고치면 서로의 결과를 덮어쓸 수 있어요(경쟁 상태).

## 이럴 땐 조심해요

- **시작 방식은 운영체제와 버전마다 달라요.** Python 문서에 따르면 macOS는 3.8부터 spawn이 기본이고, Linux 같은 POSIX 시스템은 3.14부터 fork 대신 forkserver가 기본이에요. 같은 코드라도 자식이 보는 처음 값이 달라질 수 있어요.
- **spawn에는 `if __name__ == "__main__":` 보호가 꼭 필요해요.** 자식이 파일을 다시 읽을 때 프로세스를 또 만드는 코드가 실행되지 않게 막아 줘요.
- **스레드가 많다고 빨라지지 않아요.** CPython은 GIL 때문에 한 순간에 한 스레드만 Python 코드를 실행해요. 기다리는 일(네트워크, 파일)에는 스레드가 도움이 되고, 계산을 나누려면 프로세스를 써요.
- **스레드 하나가 프로세스를 죽이면** 같은 프로세스의 다른 스레드도 함께 끝나요. 격리가 필요하면 프로세스로 나눠요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**프로세스 (process)**

메모리가 따로예요. 하나가 죽어도 다른 하나는 살아요. 데이터를 나누려면 IPC로 복사해 보내야 하고, 만드는 비용이 커요.
:::
::: col
**스레드 (thread)**

한 프로세스의 메모리를 함께 써요. 만들기 가볍고 데이터를 바로 나눠 봐요. 대신 같은 값을 동시에 고치면 경쟁 상태가 생겨서 락이 필요해요.
:::
::::

::: fold
**JavaScript를 안다면**

Node.js의 워커(Worker)는 운영체제 입장에서는 같은 프로세스 안의 스레드예요. 하지만 JavaScript 객체는 공유하지 않아요. `postMessage` 메서드가 객체를 복사해서 넘기니까, 메모리 모델은 오히려 프로세스와 비슷해요.

```js
import { Worker } from "node:worker_threads";

const box = { items: ["처음"] };
const w = new Worker(
  `const { parentPort } = require("node:worker_threads");
   parentPort.on("message", (b) => { b.items.push("워커"); parentPort.postMessage(b); });`,
  { eval: true });
w.on("message", (b) => {
  console.log("워커가 돌려준 것:", b.items);
  console.log("main의 box     :", box.items);
  w.terminate();
});
w.postMessage(box);                    // 객체가 복사되어 넘어가요
```

실행 결과

```text
워커가 돌려준 것: [ '처음', '워커' ]
main의 box     : [ '처음' ]
```

진짜로 메모리를 같이 쓰려면 `SharedArrayBuffer` 메모리를 따로 넘겨야 하고, 그때부터 경쟁 상태가 생겨요. 브라우저의 보통 코드는 메인 스레드 하나가 이벤트 루프로 일을 번갈아 처리해요.
:::

## 스스로 확인해 봐요

::: check
스레드가 추가한 값은 main에서 보이는데, 자식 프로세스가 추가한 값은 왜 안 보일까요? 내 말로 설명해 보세요.

스레드는 main과 같은 주소 공간의 같은 리스트를 고쳐요. 자식 프로세스는 자기 주소 공간에 있는 사본(fork)이나 새로 만든 리스트(spawn)를 고치니까, 부모의 리스트는 그대로예요.
:::

::: check
spawn 자식의 리스트에 '스레드'가 없는 이유는 무엇일까요?

spawn은 부모 메모리를 복사하지 않고, 새 Python이 파일을 처음부터 실행해요. 전역 줄(`box = ["처음"]`)이 다시 실행되고, 스레드를 만드는 코드는 `__main__` 보호 안에 있어서 실행되지 않아요.
:::

::: check
CPU를 많이 쓰는 이미지 변환 100개를 Python으로 빨리 처리하려면 스레드와 프로세스 중 무엇을 쓸까요? 웹 페이지 100개를 내려받는 일이라면요?

이미지 변환은 계산이라 GIL을 피해 프로세스를 써요. 다운로드는 대부분 네트워크를 기다리는 시간이라, 기다리는 동안 GIL이 풀리는 스레드로도 충분히 빨라져요.
:::
