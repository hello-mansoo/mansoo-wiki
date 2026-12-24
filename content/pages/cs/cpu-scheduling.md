---
{
  "title": "CPU 스케줄링",
  "titleEn": "CPU Scheduling (FCFS · SJF · Round Robin)",
  "summary": "실행을 기다리는 작업 가운데 다음에 CPU를 줄 작업과 줄 시간을 정하는 규칙이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["os","scheduling","queue"],
  "links": [
    {"to":"cs/process-thread","kind":"builds_on","reason":"CPU 스케줄러가 고르는 대상이 준비 상태의 프로세스와 스레드예요. 바꿀 때마다 그 실행 상태를 저장하고 불러오는 문맥 교환이 일어나요."},
    {"to":"algorithms/queue-deque","kind":"builds_on","reason":"라운드 로빈은 준비 큐 앞에서 꺼내 정해진 시간만 돌리고 다시 뒤에 넣어요. 큐가 먼저 선 것을 먼저 내보내는 규칙 그대로예요."},
    {"to":"algorithms/heap","kind":"related","reason":"SJF는 남은 시간이 가장 짧은 작업을 매번 골라야 해서, 최솟값을 빨리 꺼내는 힙(우선순위 큐)으로 준비 큐를 만들어요."},
    {"to":"javascript/event-loop","kind":"contrasts","reason":"이벤트 루프는 태스크를 하나씩 끝까지 돌리는 비선점 FCFS예요. 그래서 긴 태스크 하나가 뒤의 클릭 처리를 모두 기다리게 만드는 모습을 CPU 스케줄링의 호위 효과로 설명할 수 있어요."},
    {"to":"python/gil-concurrency","kind":"related","reason":"GIL은 한 번에 한 스레드만 Python 코드를 돌리게 하고, 정해진 간격마다 다른 스레드에 넘겨요. 라운드 로빈의 타임 슬라이스와 같은 생각이에요."}
  ],
  "sources": [
    {"title":"Operating Systems: Three Easy Pieces, Ch. 7 CPU Scheduling","url":"https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf","publisher":"Arpaci-Dusseau","kind":"book","accessed":"2026-12-21"},
    {"title":"Operating Systems: Three Easy Pieces, Ch. 8 Multi-level Feedback","url":"https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf","publisher":"Arpaci-Dusseau","kind":"book","accessed":"2026-12-21"},
    {"title":"sys.getswitchinterval — Python documentation","url":"https://docs.python.org/3/library/sys.html#sys.getswitchinterval","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

CPU 코어 하나는 한 순간에 작업 하나만 실행해요. 그런데 브라우저, 음악, 컴파일러가 모두 동시에 돌고 싶어 해요. 누구에게 먼저, 얼마 동안 CPU를 줘야 할까요?

이걸 정하지 않으면 긴 작업 하나가 나머지를 모두 기다리게 하거나, 키보드를 눌러도 한참 뒤에야 반응해요. CPU 스케줄링(CPU scheduling)은 **기다리는 줄에서 다음 작업을 고르는 규칙**이고, 규칙에 따라 평균 대기 시간과 반응 속도가 크게 달라져요.

## 이름부터 알고 가요

- **준비 큐(ready queue)**: CPU만 받으면 바로 실행할 수 있는 작업들의 줄이에요.
- **문맥 교환(context switch)**: 실행 중인 작업의 레지스터 값 등을 저장하고 다른 작업의 것을 불러오는 일이에요. 공짜가 아니에요.
- **선점(preemption)**: 작업이 끝나기 전에 운영체제가 CPU를 빼앗는 거예요. 빼앗지 않으면 비선점(non-preemptive)이에요.
- **선착순(First-Come First-Served, FCFS)**: 먼저 온 순서대로 끝까지 실행해요. OSTEP은 FIFO라고 불러요.
- **짧은 작업 먼저(Shortest Job First, SJF)**: 실행 시간이 짧은 작업부터 끝까지 실행해요.
- **라운드 로빈(Round Robin, RR)**: 정해진 **타임 슬라이스(time slice, quantum)**만큼만 돌리고 줄 맨 뒤로 보내요.
- **대기 시간(waiting time)**: 준비 큐에서 기다린 시간의 합이에요. **응답 시간(response time)**은 도착부터 처음 CPU를 받기까지의 시간이에요.

마트 계산대를 떠올려 보세요. 카트 가득 실은 손님 뒤에 우유 하나 든 손님이 줄을 서면 한참 기다리죠. 짧은 손님을 먼저 보내면(SJF) 모두의 평균 대기가 줄고, 한 번에 물건 두 개씩만 찍고 줄 뒤로 보내면(RR) 모두가 금방 한 번씩은 계산대에 닿아요.

## 한 칸씩 따라가 봐요

시각 0에 작업 세 개가 A, B, C 순서로 도착해요. 필요한 CPU 시간은 A 5, B 2, C 1이에요. RR의 타임 슬라이스는 2예요. 규칙은 이래요. **줄 맨 앞을 꺼내 최대 2만큼 돌리고, 남았으면 줄 맨 뒤에 세워요.**

::: sketch
```json
{"caption": "라운드 로빈(타임 슬라이스 2)으로 A 5, B 2, C 1을 돌리고, 마지막에 FCFS·SJF와 견주기", "kind": "frames", "width": 780, "height": 446, "frames": [{"title": "처음", "add": [{"id": "rowrr", "type": "text", "x": 24, "y": 244, "label": "RR(2)", "tone": "mute", "size": 20}, {"id": "tick0", "type": "text", "x": 125, "y": 418, "label": "0", "tone": "mute", "size": 18}, {"id": "tick1", "type": "text", "x": 185, "y": 418, "label": "1", "tone": "mute", "size": 18}, {"id": "tick2", "type": "text", "x": 245, "y": 418, "label": "2", "tone": "mute", "size": 18}, {"id": "tick3", "type": "text", "x": 305, "y": 418, "label": "3", "tone": "mute", "size": 18}, {"id": "tick4", "type": "text", "x": 365, "y": 418, "label": "4", "tone": "mute", "size": 18}, {"id": "tick5", "type": "text", "x": 425, "y": 418, "label": "5", "tone": "mute", "size": 18}, {"id": "tick6", "type": "text", "x": 485, "y": 418, "label": "6", "tone": "mute", "size": 18}, {"id": "tick7", "type": "text", "x": 545, "y": 418, "label": "7", "tone": "mute", "size": 18}, {"id": "tick8", "type": "text", "x": 605, "y": 418, "label": "8", "tone": "mute", "size": 18}, {"id": "time", "type": "text", "x": 24, "y": 24, "label": "시각 0", "size": 22}, {"id": "ql", "type": "text", "x": 24, "y": 80, "label": "준비 큐", "tone": "mute", "size": 20}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "A · 남은 5", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q1", "type": "box", "x": 266, "y": 58, "w": 104, "h": 44, "label": "B · 남은 2", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q2", "type": "box", "x": 380, "y": 58, "w": 104, "h": 44, "label": "C · 남은 1", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cl", "type": "text", "x": 24, "y": 150, "label": "CPU", "tone": "mute", "size": 20}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "아직 시작 전", "tone": "gray", "size": 20}], "note": "시각 0에 A, B, C가 차례로 도착했어요. 필요한 CPU 시간은 A **5**, B **2**, C **1**이에요. 규칙: 줄 맨 앞을 꺼내 최대 **2**만큼 돌리고, 남았으면 줄 맨 뒤에 세워요.", "guess": {"ask": "A가 2만큼 돈 뒤, A는 어디로 갈까요?", "choices": ["줄 맨 뒤", "줄 맨 앞", "끝나요"], "answer": ["줄 맨 뒤"]}}, {"title": "A가 2만큼", "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "시각 0 → 2", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "B · 남은 2", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q1", "type": "box", "x": 266, "y": 58, "w": 104, "h": 44, "label": "C · 남은 1", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q2", "type": "box", "x": 380, "y": 58, "w": 104, "h": 44, "label": "A · 남은 3", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "A 실행 (2만큼)", "tone": "red", "size": 20}, {"id": "rr0", "type": "box", "x": 130, "y": 222, "w": 120, "h": 44, "label": "A", "tone": "red", "size": 22}], "note": "A를 꺼내 2만큼 돌려요. A는 3이 남아서 ==줄 맨 뒤로== 가요. 이제 줄은 B, C, A예요.", "guess": {"ask": "다음에 CPU를 받는 작업은?", "choices": ["A", "B", "C"], "answer": ["B"]}}, {"title": "B가 2만큼, 끝", "remove": ["q2"], "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "시각 2 → 4", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "C · 남은 1", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q1", "type": "box", "x": 266, "y": 58, "w": 104, "h": 44, "label": "A · 남은 3", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "B 실행 (2만큼)", "tone": "red", "size": 20}, {"id": "dl", "type": "text", "x": 460, "y": 122, "label": "끝난 작업", "tone": "mute", "size": 18}, {"id": "dB", "type": "text", "x": 460, "y": 150, "label": "B: 시각 4에 끝, 대기 2", "tone": "red", "size": 19}, {"id": "rr0", "type": "box", "x": 130, "y": 222, "w": 120, "h": 44, "label": "A", "size": 22}, {"id": "rr1", "type": "box", "x": 250, "y": 222, "w": 120, "h": 44, "label": "B", "tone": "red", "size": 22}], "note": "B를 꺼내요. B는 딱 2가 필요해서 이번 차례에 **끝나요**. 시각 4에 끝났고, 앞에서 2만큼 기다렸어요."}, {"title": "C가 1만큼, 끝", "remove": ["q1"], "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "시각 4 → 5", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "A · 남은 3", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "C 실행 (1만큼)", "tone": "red", "size": 20}, {"id": "dB", "type": "text", "x": 460, "y": 150, "label": "B: 시각 4에 끝, 대기 2", "size": 19}, {"id": "dC", "type": "text", "x": 460, "y": 178, "label": "C: 시각 5에 끝, 대기 4", "tone": "red", "size": 19}, {"id": "rr1", "type": "box", "x": 250, "y": 222, "w": 120, "h": 44, "label": "B", "size": 22}, {"id": "rr2", "type": "box", "x": 370, "y": 222, "w": 60, "h": 44, "label": "C", "tone": "red", "size": 22}], "note": "C는 1만 필요해서 1만큼 돌고 끝나요. 슬라이스를 다 안 써도 끝나면 바로 다음으로 넘어가요. C는 **4**만큼 기다렸어요.", "guess": {"ask": "A만 남았어요. A는 CPU를 몇 번 더 받을까요?", "choices": ["1번", "2번", "3번"], "answer": ["2번"]}}, {"title": "A가 2만큼", "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "시각 5 → 7", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "A · 남은 1", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "A 실행 (2만큼)", "tone": "red", "size": 20}, {"id": "dC", "type": "text", "x": 460, "y": 178, "label": "C: 시각 5에 끝, 대기 4", "size": 19}, {"id": "rr2", "type": "box", "x": 370, "y": 222, "w": 60, "h": 44, "label": "C", "size": 22}, {"id": "rr3", "type": "box", "x": 430, "y": 222, "w": 120, "h": 44, "label": "A", "tone": "red", "size": 22}], "note": "줄에 A만 남았어요. A를 2만큼 돌리니 1이 남아요. 다른 작업이 없으니 A가 다시 줄 맨 앞이에요."}, {"title": "A가 1만큼, 끝", "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "시각 7 → 8", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "비어 있음", "tone": "gray", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "A 실행 (1만큼)", "tone": "red", "size": 20}, {"id": "dA", "type": "text", "x": 460, "y": 206, "label": "A: 시각 8에 끝, 대기 3", "tone": "red", "size": 19}, {"id": "rr3", "type": "box", "x": 430, "y": 222, "w": 120, "h": 44, "label": "A", "size": 22}, {"id": "rr4", "type": "box", "x": 550, "y": 222, "w": 60, "h": 44, "label": "A", "tone": "red", "size": 22}, {"id": "avgrr", "type": "text", "x": 626, "y": 244, "label": "평균 대기 3.0", "tone": "blue", "size": 20}], "note": "A가 마지막 1을 돌고 시각 **8**에 끝나요. 대기는 A 3, B 2, C 4로 평균 ==3.0==이에요.", "guess": {"ask": "평균 대기 시간이 가장 짧은 규칙은?", "choices": ["FCFS", "SJF", "RR(2)"], "answer": ["SJF"]}}, {"title": "세 규칙 견주기", "remove": ["ql", "q0", "cl", "cpu", "dl", "dB", "dC", "dA"], "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "시각 0 → 8", "size": 22}, {"id": "rr4", "type": "box", "x": 550, "y": 222, "w": 60, "h": 44, "label": "A", "size": 22}, {"id": "fcfs0", "type": "box", "x": 130, "y": 282, "w": 300, "h": 44, "label": "A", "size": 22}, {"id": "fcfs1", "type": "box", "x": 430, "y": 282, "w": 120, "h": 44, "label": "B", "size": 22}, {"id": "fcfs2", "type": "box", "x": 550, "y": 282, "w": 60, "h": 44, "label": "C", "size": 22}, {"id": "sjf0", "type": "box", "x": 130, "y": 342, "w": 60, "h": 44, "label": "C", "size": 22}, {"id": "sjf1", "type": "box", "x": 190, "y": 342, "w": 120, "h": 44, "label": "B", "size": 22}, {"id": "sjf2", "type": "box", "x": 310, "y": 342, "w": 300, "h": 44, "label": "A", "size": 22}, {"id": "avgrr", "type": "text", "x": 626, "y": 244, "label": "평균 대기 3.0", "size": 20}, {"id": "rowfcfs", "type": "text", "x": 24, "y": 304, "label": "FCFS", "tone": "mute", "size": 20}, {"id": "avgfcfs", "type": "text", "x": 626, "y": 304, "label": "평균 대기 4.0", "tone": "red", "size": 20}, {"id": "rowsjf", "type": "text", "x": 24, "y": 364, "label": "SJF", "tone": "mute", "size": 20}, {"id": "avgsjf", "type": "text", "x": 626, "y": 364, "label": "평균 대기 1.33", "tone": "blue", "size": 20}], "note": "같은 세 작업을 FCFS와 SJF로 돌려 견줘요. 짧은 것부터 한 SJF가 평균 대기 **1.33**으로 가장 짧고, 긴 A가 맨 앞에 선 FCFS가 **4.0**으로 가장 길어요. RR은 그 사이지만 모두가 일찍 한 번씩 CPU를 받아요."}]}
```
:::

노란 칸이 준비 큐, 빨간색이 지금 CPU를 쓰는 작업이에요. 아래 막대는 시간 칸마다 누가 CPU를 썼는지 적은 실행 기록이에요. 마지막 그림에서 같은 세 작업을 FCFS와 SJF로 돌린 기록과 견줘요.

세 규칙을 코드로 돌려 봐요. 실행 기록의 글자 하나가 시간 한 칸이에요.

```python
from collections import deque

jobs = {"A": 5, "B": 2, "C": 1}            # 작업 이름: 필요한 CPU 시간(모두 시각 0에 도착)

def run_in_order(order):                    # FCFS·SJF: 고른 순서대로 끝까지 실행
    return "".join(name * jobs[name] for name in order)

def round_robin(q):                         # RR: 최대 q만큼 돌리고 줄 맨 뒤로
    ready, left, timeline = deque(jobs), dict(jobs), ""
    while ready:
        name = ready.popleft()
        run = min(q, left[name])
        timeline += name * run
        left[name] -= run
        if left[name]:
            ready.append(name)
    return timeline

def report(title, timeline):
    done = {n: timeline.rindex(n) + 1 for n in jobs}      # 끝난 시각
    first = {n: timeline.index(n) for n in jobs}          # 처음 CPU를 받은 시각
    wait = {n: done[n] - jobs[n] for n in jobs}           # 기다린 시간 = 끝난 시각 - 실행 시간
    avg = lambda d: round(sum(d.values()) / len(d), 2)
    print(f"{title:5} {timeline}  대기 {wait} 평균 {avg(wait)}  첫 응답 평균 {avg(first)}")

report("FCFS", run_in_order(["A", "B", "C"]))
report("SJF", run_in_order(sorted(jobs, key=jobs.get)))
report("RR2", round_robin(2))
```

실행 결과

```text
FCFS  AAAAABBC  대기 {'A': 0, 'B': 5, 'C': 7} 평균 4.0  첫 응답 평균 4.0
SJF   CBBAAAAA  대기 {'A': 3, 'B': 1, 'C': 0} 평균 1.33  첫 응답 평균 1.33
RR2   AABBCAAA  대기 {'A': 3, 'B': 2, 'C': 4} 평균 3.0  첫 응답 평균 2.0
```

## 왜 이렇게 돼요?

1. 작업 하나가 실행되는 동안 **줄에 남은 모든 작업**이 함께 기다려요.
2. 그래서 짧은 작업을 앞에 두면 "기다리는 작업 수 × 기다리는 시간"의 합이 줄어요. 모두 함께 도착하면 SJF가 평균 대기 시간을 가장 작게 만들어요(OSTEP 7.4절).
3. FCFS에서 긴 A가 맨 앞에 서면 짧은 B, C가 A 뒤에 줄줄이 묶여요. OSTEP은 이걸 **호위 효과(convoy effect)**라고 불러요.
4. RR은 평균 대기가 SJF보다 길지만, 모두가 곧 한 번씩 CPU를 받아서 **응답 시간**이 짧아요. 사람이 직접 쓰는 대화형 프로그램에는 이게 중요해요.

## 이럴 땐 조심해요

- **실행 시간을 미리 몰라요**: SJF는 작업 길이를 알아야 하지만 운영체제는 보통 몰라요. 그래서 실제 운영체제는 과거 행동으로 짐작하는 다단계 피드백 큐(Multi-Level Feedback Queue, MLFQ, OSTEP 8장) 같은 규칙을 써요.
- **기아(starvation)**: 짧은 작업이 계속 들어오면 SJF에서 긴 작업은 영원히 차례가 안 올 수 있어요.
- **늦게 온 짧은 작업**: 비선점 SJF는 A가 이미 돌고 있으면 뒤늦게 온 짧은 작업도 기다리게 해요. 남은 시간이 가장 짧은 작업으로 바로 바꾸는 선점형은 STCF(Shortest Time-to-Completion First)라고 해요.
- **타임 슬라이스 크기**: 너무 작으면 문맥 교환 비용이 실제 일보다 커지고, 너무 크면 FCFS와 같아져요.

## 비슷한 것과 견줘 봐요

Python 스레드는 GIL을 정해진 간격마다 다른 스레드에 넘겨요. 이 맥의 `sys.getswitchinterval()` 기본값은 0.005초였어요. 라운드 로빈의 타임 슬라이스와 같은 생각이에요.

::: fold
**JavaScript를 안다면**

JavaScript의 이벤트 루프는 태스크를 하나씩 **끝까지** 돌리는 비선점 방식이에요. 긴 반복문 하나가 돌면 클릭 처리가 그 뒤에 줄줄이 묶이는 게 FCFS의 호위 효과와 같은 모양이에요.
:::

## 스스로 확인해 봐요

::: check
FCFS에서 C의 대기 시간이 7인 이유를 말로 설명해 보세요.

C는 줄 맨 뒤라서 A의 5와 B의 2가 모두 끝나기를 기다려요. 5 + 2 = 7이에요.
:::

::: check
RR에서 타임 슬라이스를 5로 키우면 실행 기록은 어떻게 될까요?

A가 한 번에 5를 다 써서 실행 기록이 `AAAAABBC` 모양이 돼요. 모든 작업이 슬라이스 안에 끝나니까 FCFS와 같아져요.
:::

::: check
안 보고 `round_robin` 함수를 다시 써 보세요. 줄 뒤에 다시 세우는 조건은 무엇일까요?

이번 실행 뒤에도 남은 시간이 0보다 클 때만 다시 세워요. 끝난 작업까지 다시 세우면 0만큼 도는 차례가 끝없이 돌아서, 줄이 비지 않고 반복이 끝나지 않아요.
:::
