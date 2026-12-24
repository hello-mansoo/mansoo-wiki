---
{
  "title": "GIL과 동시성",
  "titleEn": "GIL · threading · multiprocessing · asyncio",
  "summary": "CPython은 한 번에 한 스레드만 Python 코드를 돌려요. 그래서 기다리는 일과 계산하는 일의 해법이 갈려요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["gil","threading","multiprocessing","asyncio"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"cs/process-thread","kind":"builds_on","reason":"스레드는 한 프로세스의 메모리를 같이 쓰고 프로세스는 따로 써요. GIL이 프로세스마다 하나라서, 프로세스와 스레드의 차이를 알면 왜 프로세스를 나눠야 코어를 나눠 쓰는지 보여요."},
    {"to":"cs/race-condition-lock","kind":"related","reason":"GIL이 있어도 count += 1처럼 바이트코드 여러 개로 된 연산은 중간에 스레드가 바뀔 수 있어요. 공유 값을 Lock으로 지키는 방법은 경쟁 상태와 잠금에서 봐요."},
    {"to":"javascript/event-loop","kind":"contrasts","reason":"Python asyncio와 Node의 이벤트 루프는 둘 다 한 스레드에서 기다리는 작업을 번갈아 처리해요. Node는 루프가 늘 돌고 Python은 asyncio.run으로 직접 띄운다는 차이를 비교해 볼 수 있어요."},
    {"to":"python/iterator-generator","kind":"builds_on","reason":"코루틴은 await에서 멈췄다가 이어 가는 함수예요. 제너레이터의 멈춤과 재개를 먼저 알면 asyncio 이벤트 루프가 여러 코루틴을 번갈아 돌리는 방식이 보여요."},
    {"to":"javascript/nodejs-libuv","kind":"related","reason":"Node는 파일과 네트워크 대기를 libuv에 맡기고 JavaScript 스레드는 하나로 둬요. Python 스레드도 I/O를 기다리는 동안 GIL을 놓으니, 두 런타임이 기다림을 겹치는 방법을 나란히 볼 수 있어요."}
  ],
  "sources": [
    {"title":"Glossary — global interpreter lock","url":"https://docs.python.org/3/glossary.html#term-global-interpreter-lock","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"threading — Thread-based parallelism (CPython implementation detail on the GIL)","url":"https://docs.python.org/3/library/threading.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Library and Extension FAQ — What kinds of global value mutation are thread-safe?","url":"https://docs.python.org/3/faq/library.html#what-kinds-of-global-value-mutation-are-thread-safe","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"What's New In Python 3.13 — Free-threaded CPython","url":"https://docs.python.org/3/whatsnew/3.13.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"What's New In Python 3.14 — PEP 779: Free-threaded Python is officially supported","url":"https://docs.python.org/3/whatsnew/3.14.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"asyncio — Asynchronous I/O","url":"https://docs.python.org/3/library/asyncio.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

8코어 맥에서 계산을 스레드 4개로 나눴는데 왜 빨라지지 않을까요? 반대로 웹 요청 4개를 스레드로 보내면 4배 가까이 빨라져요. 이 차이는 CPython의 **GIL** 하나로 설명돼요. 그래서 일이 "기다리는 일"인지 "계산하는 일"인지에 따라 맞는 도구(스레드, 프로세스, asyncio)가 달라요.

## 이름부터 알고 가요

- **CPython**: 가장 널리 쓰는 Python 구현이에요. python.org에서 받는 그 Python이요.
- **프로세스(process)**: 메모리를 따로 가진 실행 단위예요. `multiprocessing` 모듈이나 `ProcessPoolExecutor` 클래스로 만들어요.
- **스레드(thread)**: 한 프로세스 안에서 메모리를 같이 쓰며 따로 실행되는 흐름이에요. `threading` 모듈이나 `ThreadPoolExecutor` 클래스로 만들어요.
- **바이트코드(bytecode)**: Python이 소스 코드를 실행하기 전에 바꿔 두는 작은 명령들이에요.
- **전역 인터프리터 잠금(Global Interpreter Lock, GIL)**: CPython에서 한 번에 한 스레드만 바이트코드를 실행하게 하는 잠금이에요.
- **입출력(Input/Output, I/O)**: 파일, 네트워크처럼 바깥의 응답을 기다리는 일이에요. 공식 용어집에 따르면 I/O를 하는 동안에는 GIL을 늘 내려놔요.
- **전환 간격(switch interval)**: GIL을 쥔 스레드가 내려놓으라는 요청을 받는 주기예요. 기본 0.005초예요.
- **코루틴(coroutine)과 asyncio**: `async def` 문으로 만들고 `await` 지점에서 멈췄다 이어 가는 함수가 코루틴이에요. asyncio의 이벤트 루프(event loop)가 한 스레드에서 여러 코루틴을 번갈아 돌려요.

비유하면 GIL은 회의실에 하나뿐인 마이크예요. 말하려면 마이크를 쥐어야 하고, 자료를 가지러 나갈 때(기다림)는 마이크를 내려놓고 나가요.

## 한 칸씩 따라가 봐요

같은 프로세스 안에 스레드가 셋 있어요. T1과 T2는 계산만 3칸씩 하고, T3는 계산 1칸 뒤 응답을 4칸 기다렸다가 계산 1칸을 더 해요. 1칸은 전환 간격(5ms)이에요. 실제 시간을 잰 게 아니라 규칙만 남긴 모형으로 시간표를 만들었어요.

::: sketch
```json
{"caption": "GIL 하나를 스레드 셋이 번갈아 쥐는 시간표와, 프로세스 셋이 따로 도는 시간표(단순화한 모형)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "처음", "add": [{"id": "axis", "type": "line", "x": 150, "y": 252, "x2": 582, "y2": 252}, {"id": "tick0", "type": "text", "x": 145, "y": 272, "label": "0", "size": 18}, {"id": "tick2", "type": "text", "x": 253, "y": 272, "label": "2", "size": 18}, {"id": "tick4", "type": "text", "x": 361, "y": 272, "label": "4", "size": 18}, {"id": "tick6", "type": "text", "x": 469, "y": 272, "label": "6", "size": 18}, {"id": "tick8", "type": "text", "x": 577, "y": 272, "label": "8", "size": 18}, {"id": "unit", "type": "text", "x": 24, "y": 272, "label": "칸(5ms)", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 44, "size": 22, "label": "한 프로세스: 스레드 셋, GIL 하나"}, {"id": "lnT1", "type": "text", "x": 24, "y": 110, "label": "T1", "size": 20}, {"id": "lwT1", "type": "text", "x": 24, "y": 132, "label": "계산", "size": 18}, {"id": "lnT2", "type": "text", "x": 24, "y": 162, "label": "T2", "size": 20}, {"id": "lwT2", "type": "text", "x": 24, "y": 184, "label": "계산", "size": 18}, {"id": "lnT3", "type": "text", "x": 24, "y": 214, "label": "T3", "size": 20}, {"id": "lwT3", "type": "text", "x": 24, "y": 236, "label": "계산+대기", "size": 18}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL: 아무도 안 쥠", "size": 18}], "note": "스레드 셋이 같은 프로세스에 있어요. T1과 T2는 계산만 3칸씩, T3는 계산 1칸 → 기다림 4칸 → 계산 1칸이 필요해요. 1칸은 전환 간격(**5ms**)이에요.", "guess": {"ask": "0~1칸에서 Python 코드를 동시에 돌리는 스레드는 몇 개일까요?", "choices": ["1개", "3개"], "answer": ["1개"]}}, {"title": "0~1칸", "add": [{"id": "gT10", "type": "box", "x": 152, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL을 쥔 스레드: T1", "size": 18}], "note": "GIL은 하나뿐이라 ==한 번에 한 스레드만== Python 코드를 돌려요. 먼저 줄 선 T1이 GIL을 쥐고 계산해요. 이번 단계에 칠한 칸은 빨간색, 지난 칸은 파란색이에요."}, {"title": "1~2칸", "add": [{"id": "gT10", "type": "box", "x": 152, "y": 100, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT21", "type": "box", "x": 206, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL을 쥔 스레드: T1 T2", "size": 18}], "note": "1칸이 지나면 기다리는 스레드가 있으니 T1이 GIL을 내려놓고 줄 맨 뒤로 가요. 이제 **T2** 차례예요.", "guess": {"ask": "T3가 기다림을 시작하면 GIL은 어떻게 될까요?", "choices": ["T3가 계속 쥐어요", "바로 내려놔요"], "answer": ["바로 내려놔요"]}}, {"title": "2~3칸", "add": [{"id": "gT21", "type": "box", "x": 206, "y": 152, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT32", "type": "box", "x": 260, "y": 204, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL을 쥔 스레드: T1 T2 T3", "size": 18}], "note": "T3가 계산 1칸을 마치고 네트워크 응답을 기다리기 시작해요. 기다리는 동안은 ==GIL을 바로 내려놔요==(노란 칸)."}, {"title": "3~7칸", "add": [{"id": "gT13", "type": "box", "x": 314, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gT15", "type": "box", "x": 422, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gT24", "type": "box", "x": 368, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gT26", "type": "box", "x": 476, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gT32", "type": "box", "x": 260, "y": 204, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT33", "type": "box", "x": 314, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "gT34", "type": "box", "x": 368, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "gT35", "type": "box", "x": 422, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "gT36", "type": "box", "x": 476, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL을 쥔 스레드: T1 T2 T3 T1 T2 T1 T2", "size": 18}], "note": "T3가 GIL 없이 기다리는 동안 T1과 T2가 번갈아 계산을 끝내요. **기다림과 계산이 겹친** 덕분에 시간을 벌었어요.", "guess": {"ask": "기다림이 끝난 T3는 바로 실행될까요?", "choices": ["바로 실행돼요", "GIL을 받아야 해요"], "answer": ["GIL을 받아야 해요"]}}, {"title": "7~8칸", "add": [{"id": "gT13", "type": "box", "x": 314, "y": 100, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT15", "type": "box", "x": 422, "y": 100, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT24", "type": "box", "x": 368, "y": 152, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT26", "type": "box", "x": 476, "y": 152, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT37", "type": "box", "x": 530, "y": 204, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL을 쥔 스레드: T1 T2 T3 T1 T2 T1 T2 T3", "size": 18}, {"id": "end", "type": "text", "x": 24, "y": 360, "label": "스레드 3개 + GIL 하나: 8칸에 끝", "tone": "blue", "size": 20}], "note": "기다림이 끝난 T3도 ==GIL을 다시 받아야== 이어서 실행해요. 모두 끝난 시각은 8칸이에요.", "guess": {"ask": "프로세스 셋(각자 GIL)으로 나누면 몇 칸에 끝날까요?", "choices": ["6칸", "8칸", "12칸"], "answer": ["6칸"]}}, {"title": "프로세스라면", "remove": ["gT10", "gT13", "gT15", "gT21", "gT24", "gT26", "gT32", "gT33", "gT34", "gT35", "gT36", "gT37"], "add": [{"id": "head", "type": "text", "x": 24, "y": 44, "size": 22, "label": "프로세스 셋, GIL 셋"}, {"id": "lnT1", "type": "text", "x": 24, "y": 110, "label": "P1", "size": 20}, {"id": "lnT2", "type": "text", "x": 24, "y": 162, "label": "P2", "size": 20}, {"id": "lnT3", "type": "text", "x": 24, "y": 214, "label": "P3", "size": 20}, {"id": "pT10", "type": "box", "x": 152, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT11", "type": "box", "x": 206, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT12", "type": "box", "x": 260, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT20", "type": "box", "x": 152, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT21", "type": "box", "x": 206, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT22", "type": "box", "x": 260, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT30", "type": "box", "x": 152, "y": 204, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT31", "type": "box", "x": 206, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "pT32", "type": "box", "x": 260, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "pT33", "type": "box", "x": 314, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "pT34", "type": "box", "x": 368, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "pT35", "type": "box", "x": 422, "y": 204, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "프로세스마다 GIL이 따로 있어요", "size": 18}, {"id": "end", "type": "text", "x": 24, "y": 360, "label": "프로세스 3개: 6칸에 끝", "tone": "blue", "size": 20}], "note": "같은 일을 **프로세스** 셋에 나누면 프로세스마다 GIL이 따로 있어요. 코어가 넉넉하면 계산도 동시에 돌아서 ==6칸==에 끝나요."}, {"title": "정리", "remove": ["axis", "tick0", "tick2", "tick4", "tick6", "tick8", "unit", "head", "lnT1", "lwT1", "lnT2", "lwT2", "lnT3", "lwT3", "pT10", "pT11", "pT12", "pT20", "pT21", "pT22", "pT30", "pT31", "pT32", "pT33", "pT34", "pT35", "gil", "end"], "add": [{"id": "h", "type": "text", "x": 24, "y": 40, "label": "모두 끝나는 데 걸린 칸 수", "size": 20}, {"id": "sl0", "type": "text", "x": 24, "y": 90, "label": "한 스레드로 순서대로", "size": 20}, {"id": "sb0", "type": "box", "x": 24, "y": 110, "w": 480, "h": 34, "label": "12칸", "tone": "ink", "fill": "hachure", "size": 20}, {"id": "sl1", "type": "text", "x": 24, "y": 180, "label": "스레드 3개 + GIL", "size": 20}, {"id": "sb1", "type": "box", "x": 24, "y": 200, "w": 320, "h": 34, "label": "8칸", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "sl2", "type": "text", "x": 24, "y": 270, "label": "프로세스 3개", "size": 20}, {"id": "sb2", "type": "box", "x": 24, "y": 290, "w": 240, "h": 34, "label": "6칸", "tone": "red", "fill": "hachure", "size": 20}], "note": "순서대로 하면 12칸, 스레드는 기다림만 겹쳐서 8칸, 프로세스는 계산까지 나눠서 6칸이에요. 계산만 있는 T1+T2는 스레드로 나눠도 6칸 그대로예요."}]}
```
:::

파란 칸은 GIL을 쥐고 계산한 칸, 빨간 칸은 이번 단계에 칠한 칸, 노란 칸은 GIL 없이 기다린 칸이에요.

실제 Python 3.9에서도 확인해 봐요. 걸린 초는 실행마다 달라서 찍지 않고, "2배 넘게 빨라졌나"만 찍어요.

```python
import asyncio, sys, time
from concurrent.futures import ThreadPoolExecutor

def cpu(n):                     # 계산만 하는 일
    s = 0
    for i in range(n):
        s += i
    return s

def io(sec):                    # 기다리기만 하는 일
    time.sleep(sec)
    return sec

def seconds(f):                 # 걸린 시간(초)은 실행마다 달라서 찍지 않아요
    t = time.perf_counter()
    f()
    return time.perf_counter() - t

async def wait_all(k):
    await asyncio.gather(*(asyncio.sleep(0.2) for _ in range(k)))

if __name__ == "__main__":
    N, K = 2_000_000, 4
    print("전환 간격(초):", sys.getswitchinterval())
    one = seconds(lambda: [cpu(N) for _ in range(K)])
    with ThreadPoolExecutor(K) as ex:
        four = seconds(lambda: list(ex.map(cpu, [N] * K)))
    print("계산 4개: 스레드로 2배 넘게 빨라졌나?", four < one / 2)
    one = seconds(lambda: [io(0.2) for _ in range(K)])
    with ThreadPoolExecutor(K) as ex:
        four = seconds(lambda: list(ex.map(io, [0.2] * K)))
    print("기다림 4개: 스레드로 2배 넘게 빨라졌나?", four < one / 2)
    aio = seconds(lambda: asyncio.run(wait_all(K)))
    print("기다림 4개: asyncio로 2배 넘게 빨라졌나?", aio < one / 2)
```

실행 결과

```text
전환 간격(초): 0.005
계산 4개: 스레드로 2배 넘게 빨라졌나? False
기다림 4개: 스레드로 2배 넘게 빨라졌나? True
기다림 4개: asyncio로 2배 넘게 빨라졌나? True
```

세 번 돌려 보니 계산은 스레드로 나눠도 순서대로 할 때의 0.84~1.1배 시간이 걸렸고, 기다림은 약 4분의 1(0.25배)로 줄었어요.

## 왜 이렇게 돼요?

1. CPython 안의 객체(참조 개수, dict 같은 내장 자료형)는 여러 스레드가 동시에 고치면 깨질 수 있어요.
2. 객체마다 잠금을 두는 대신 인터프리터 전체를 잠그면 구현이 단순해져요. 공식 용어집도 GIL이 객체 모델을 동시 접근에서 안전하게 만들어 구현을 단순하게 한다고 설명해요.
3. 대가는 여러 코어로 얻을 병렬성의 대부분이에요. 그래서 공식 문서는 코어를 여럿 쓰려면 `multiprocessing` 모듈이나 `ProcessPoolExecutor` 클래스를, I/O 작업 여럿을 함께 돌리려면 스레드를 권해요.

## 이럴 땐 조심해요

- **GIL은 내 코드를 지켜 주지 않아요.** `count += 1` 한 줄도 바이트코드로는 읽기·더하기·쓰기 여러 단계라서, 그 사이에 스레드가 바뀔 수 있어요. 공식 FAQ도 이런 연산은 원자적이지 않다고 해요. 공유 값은 `threading.Lock` 잠금으로 지켜요.

```python
import dis
dis.dis("count += 1")
```

실행 결과

```text
  1           0 LOAD_NAME                0 (count)
              2 LOAD_CONST               0 (1)
              4 INPLACE_ADD
              6 STORE_NAME               0 (count)
              8 LOAD_CONST               1 (None)
             10 RETURN_VALUE
```

- **프로세스는 비싸요.** 띄우는 시간이 들고, 주고받는 값은 직렬화(pickle)되어 복사돼요. 일이 작으면 오히려 손해예요. macOS와 Windows에서는 `if __name__ == "__main__":` 블록 안에서 만들어야 해요.
- **C로 만든 일부 라이브러리**는 압축이나 해시처럼 무거운 계산을 하는 동안 GIL을 놓아요(공식 용어집).
- **버전이 바뀌고 있어요.** 3.13은 GIL을 끈 실험용 빌드(`python3.13t`)를 내놓았고, 3.14 문서는 이 free-threaded 빌드를 "공식 지원하지만 여전히 선택 사항"이라고 해요. 기본 실행 파일에는 여전히 GIL이 있어요. 이 페이지의 실행은 GIL이 있는 3.9예요.
- **asyncio 안의 긴 계산은 루프 전체를 멈춰요.** 코루틴은 `await` 지점에서만 차례를 넘겨요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**스레드**

GIL을 번갈아 쥐어요. 기다림은 겹치고 계산은 안 겹쳐요. 메모리를 같이 써서 값 주고받기가 쉬워요.
:::
::: col
**프로세스**

프로세스마다 GIL이 따로 있어요. 계산도 코어마다 동시에 돌아요. 띄우는 비용과 값 복사 비용이 있어요.
:::
::: col
**asyncio**

스레드 하나에서 코루틴을 번갈아 돌려요. 기다림이 아주 많을 때 가벼워요. 계산이 길면 모두가 멈춰요.
:::
::::

::: fold
**JavaScript를 안다면**

- Node도 JavaScript 코드를 한 스레드에서 돌리고 기다림을 이벤트 루프로 겹쳐요. asyncio와 같은 모양이에요. `Promise.all` 메서드는 `asyncio.gather` 함수에, JavaScript의 `await` 키워드는 Python의 `await` 키워드에 해당해요.
- 계산이 길면 0초 타이머조차 계산이 끝날 때까지 밀려요. asyncio 안의 긴 계산과 같아요.
- Node는 루프가 늘 돌고 있어서 ESM 최상위에서 바로 `await` 키워드를 써요. Python은 `asyncio.run(main())` 호출로 루프를 직접 띄워요.
- 계산을 코어에 나누려면 Node는 `worker_threads` 모듈을, Python은 프로세스를 써요.
:::

## 스스로 확인해 봐요

::: check
이미지 1,000장을 내려받는 일과 큰 수 1,000개가 소수인지 판정하는 일에 각각 무엇을 쓸까요? 이유도 말해 보세요.

내려받기는 대부분 네트워크를 기다리는 일이라 스레드나 asyncio로 기다림을 겹쳐요. 소수 판정은 계산이라 GIL 때문에 스레드로는 빨라지지 않아요. 프로세스(`ProcessPoolExecutor` 클래스)로 코어를 나눠 써요.
:::

::: check
"GIL이 있으니 스레드 여럿이 같은 변수에 `+= 1` 연산을 해도 안전하다"는 말은 맞을까요?

틀려요. GIL은 바이트코드 한 단계씩을 지킬 뿐이고, `+= 1` 연산은 읽기·더하기·쓰기 여러 단계예요. 그 사이에 스레드가 바뀌면 한쪽의 증가가 사라질 수 있어서 Lock이 필요해요.
:::

::: check
안 보고 다시 해 보기: 위 그림의 규칙만 가지고, T3의 기다림이 4칸이 아니라 1칸이면 스레드 셋이 몇 칸에 끝나는지 종이에 시간표를 그려 보세요.

그래도 8칸이에요. 계산이 모두 3 + 3 + 1 + 1 = 8칸이고 GIL은 하나라서, 기다림이 짧아져도 8칸보다 빨리 끝날 수는 없어요. GIL을 쥐는 순서는 T1, T2, T3, T1, T2, T1, T3, T2예요. 기다림이 끝난 T3는 줄 맨 뒤에 서서 6~7칸에 마지막 계산을 해요.
:::
