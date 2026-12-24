---
{
  "title": "가상 메모리",
  "titleEn": "Virtual Memory · Paging",
  "summary": "프로세스마다 자기만의 주소 공간을 주고, 페이지 단위로 실제 메모리 위치에 이어 줘요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["os","memory","paging"],
  "links": [
    {"to":"cs/process-thread","kind":"builds_on","reason":"프로세스마다 페이지 테이블이 따로 있어서 같은 가상 주소라도 서로 다른 물리 위치를 가리켜요. 프로세스끼리 메모리가 격리되는 이유가 가상 메모리예요."},
    {"to":"cs/memory-hierarchy","kind":"builds_on","reason":"가상 메모리는 주메모리를 디스크의 캐시처럼 써요. 자주 쓰는 것만 빠른 층에 두는 메모리 계층의 원리가 페이지 단위로 그대로 적용돼요."},
    {"to":"algorithms/queue-deque","kind":"related","reason":"FIFO 페이지 교체는 들어온 순서대로 페이지를 줄 세워 맨 앞을 내보내요. 큐가 먼저 넣은 것을 먼저 꺼내는 규칙 그대로예요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"꽉 찬 저장소에서 무엇을 내보낼지 정하는 LRU 같은 페이지 교체 규칙이 HTTP 캐시와 CDN에서도 같은 모양으로 쓰여요."}
  ],
  "sources": [
    {"title":"Operating Systems: Three Easy Pieces, Ch. 18 Introduction to Paging","url":"https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf","publisher":"Arpaci-Dusseau","kind":"book","accessed":"2026-12-21"},
    {"title":"Operating Systems: Three Easy Pieces, Ch. 22 Swapping: Policies (Belady's Anomaly)","url":"https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf","publisher":"Arpaci-Dusseau","kind":"book","accessed":"2026-12-21"},
    {"title":"Operating Systems: Three Easy Pieces, Ch. 19 Translation Lookaside Buffers","url":"https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf","publisher":"Arpaci-Dusseau","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

프로그램 두 개가 똑같이 "주소 1000번에 값을 쓴다"고 하면 어떻게 될까요? 실제 메모리의 같은 칸을 덮어써서 서로를 망가뜨려요. 또 실제 메모리(RAM)보다 큰 프로그램은 아예 올릴 수 없어요.

가상 메모리(virtual memory)는 프로세스마다 **자기만의 주소 공간**을 주고, 운영체제와 하드웨어가 그 주소를 실제 위치로 바꿔 줘요. 그래서 프로세스끼리 격리되고, 당장 안 쓰는 부분은 디스크에 내려 둘 수 있어요.

## 이름부터 알고 가요

- **가상 주소(virtual address)**: 프로그램이 보는 주소예요. **물리 주소(physical address)**는 RAM의 실제 위치예요.
- **페이지(page)와 프레임(frame)**: 가상 주소 공간과 물리 메모리를 같은 크기로 자른 조각이에요. 가상 쪽 조각이 페이지, 물리 쪽 조각이 프레임이에요.
- **페이지 테이블(page table)**: "가상 페이지 몇 번 → 프레임 몇 번"을 적은 표예요. 프로세스마다 하나씩 있어요.
- **페이지 번호(virtual page number, VPN)와 오프셋(offset)**: 가상 주소를 페이지 크기로 나눈 몫과 나머지예요. 몫은 몇 번째 페이지인지, 나머지는 페이지 안의 위치예요.
- **메모리 관리 장치(Memory Management Unit, MMU)**: 주소 변환을 하는 CPU 안의 하드웨어예요. 최근 변환 결과는 **TLB(Translation Lookaside Buffer)**라는 작은 캐시에 둬요.
- **페이지 부재(page fault)**: 표에 프레임이 없는 페이지에 접근한 사건이에요. 운영체제가 디스크에서 페이지를 가져와요.
- **교체 정책(replacement policy)**: 프레임이 꽉 찼을 때 어떤 페이지를 내보낼지 정하는 규칙이에요. **FIFO**(먼저 들어온 것)와 **LRU**(Least Recently Used, 가장 오래 안 쓴 것)가 대표적이에요.

비유하면 **아파트 호수와 실제 위치**예요. 편지에는 "301호"라고만 쓰고, 관리실 장부(페이지 테이블)가 그 호수가 몇 동 몇 층에 있는지 알려 줘요. 다른 아파트의 301호와 헷갈릴 일이 없죠.

## 한 칸씩 따라가 봐요

페이지 크기는 4 KiB(4,096바이트)예요. 페이지 테이블에는 세 줄이 있어요. 페이지 0은 프레임 5, 페이지 1은 프레임 2에 있고, 페이지 2는 아직 디스크에 있어요. 빈 프레임은 7번 하나예요. 규칙은 이래요. **몫으로 표를 찾고, 프레임 번호 × 4,096 + 오프셋이 물리 주소예요. 표에 없으면 운영체제가 페이지를 올린 뒤 다시 해요.**

::: sketch
```json
{"caption": "가상 주소 4200과 8300을 물리 주소로 바꾸기: 표에 있으면 바로, 없으면 페이지 부재", "kind": "frames", "width": 800, "height": 446, "frames": [{"title": "처음", "add": [{"id": "tabT", "type": "text", "x": 24, "y": 174, "label": "페이지 테이블", "tone": "mute", "size": 19}, {"id": "pmT", "type": "text", "x": 560, "y": 26, "label": "물리 메모리", "tone": "mute", "size": 19}, {"id": "row0", "type": "box", "x": 24, "y": 196, "w": 270, "h": 42, "label": "페이지 0 → 프레임 5", "size": 20}, {"id": "row1", "type": "box", "x": 24, "y": 248, "w": 270, "h": 42, "label": "페이지 1 → 프레임 2", "size": 20}, {"id": "row2", "type": "box", "x": 24, "y": 300, "w": 270, "h": 42, "label": "페이지 2 → 없음", "size": 20}, {"id": "pf0", "type": "box", "x": 560, "y": 50, "w": 210, "h": 34, "label": "프레임 0: 다른 데이터", "tone": "gray", "size": 18}, {"id": "pf1", "type": "box", "x": 560, "y": 91, "w": 210, "h": 34, "label": "프레임 1: 다른 데이터", "tone": "gray", "size": 18}, {"id": "pf2", "type": "box", "x": 560, "y": 132, "w": 210, "h": 34, "label": "프레임 2: 페이지 1", "size": 18}, {"id": "pf3", "type": "box", "x": 560, "y": 173, "w": 210, "h": 34, "label": "프레임 3: 다른 데이터", "tone": "gray", "size": 18}, {"id": "pf4", "type": "box", "x": 560, "y": 214, "w": 210, "h": 34, "label": "프레임 4: 다른 데이터", "tone": "gray", "size": 18}, {"id": "pf5", "type": "box", "x": 560, "y": 255, "w": 210, "h": 34, "label": "프레임 5: 페이지 0", "size": 18}, {"id": "pf6", "type": "box", "x": 560, "y": 296, "w": 210, "h": 34, "label": "프레임 6: 다른 데이터", "tone": "gray", "size": 18}, {"id": "pf7", "type": "box", "x": 560, "y": 337, "w": 210, "h": 34, "label": "프레임 7: 비어 있음", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "disk", "type": "box", "x": 24, "y": 356, "w": 270, "h": 46, "label": "디스크: 페이지 2", "tone": "gray", "size": 20}], "note": "페이지 크기는 4,096바이트예요. 표를 보면 페이지 0은 프레임 5에, 페이지 1은 프레임 2에 있어요. 페이지 2는 아직 **디스크**에 있고, 프레임 7은 비어 있어요.", "guess": {"ask": "가상 주소 4200은 몇 번 페이지에 있을까요?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "4200 나누기", "add": [{"id": "va", "type": "text", "x": 24, "y": 34, "label": "가상 주소 4200", "tone": "red", "size": 22}, {"id": "vpn", "type": "box", "x": 24, "y": 62, "w": 196, "h": 44, "label": "페이지 번호 1", "tone": "red", "size": 20}, {"id": "off", "type": "box", "x": 232, "y": 62, "w": 160, "h": 44, "label": "오프셋 104", "tone": "red", "size": 20}, {"id": "split", "type": "text", "x": 24, "y": 128, "label": "4200 = 1 × 4096 + 104", "tone": "mute", "size": 18}], "note": "프로그램이 가상 주소 **4200**을 읽으려 해요. 4,096으로 나누면 몫 **1**, 나머지 **104**이에요. 몫은 몇 번째 페이지인지, 나머지는 그 페이지 안의 위치예요."}, {"title": "표에서 찾기", "add": [{"id": "row1", "type": "box", "x": 24, "y": 248, "w": 270, "h": 42, "label": "페이지 1 → 프레임 2", "tone": "blue", "size": 20}, {"id": "va", "type": "text", "x": 24, "y": 34, "label": "가상 주소 4200", "size": 22}, {"id": "vpn", "type": "box", "x": 24, "y": 62, "w": 196, "h": 44, "label": "페이지 번호 1", "size": 20}, {"id": "off", "type": "box", "x": 232, "y": 62, "w": 160, "h": 44, "label": "오프셋 104", "size": 20}, {"id": "map", "type": "arrow", "x": 300, "y": 269, "x2": 552, "y2": 149, "tone": "blue"}], "note": "페이지 테이블에서 페이지 1의 줄을 찾아요. **프레임 2**에 있다고 적혀 있어요.", "guess": {"ask": "물리 주소는 얼마일까요?", "choices": ["4200", "8296", "20584"], "answer": ["8296"]}}, {"title": "물리 주소", "add": [{"id": "pf2", "type": "box", "x": 560, "y": 132, "w": 210, "h": 34, "label": "프레임 2: 페이지 1", "tone": "blue", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 422, "label": "물리 주소 = 2 × 4096 + 104 = 8296", "tone": "blue", "size": 22}], "note": "프레임 번호에 페이지 크기를 곱하고 오프셋을 더해요. 2 × 4096 + 104 = ==**8296**==. 이게 RAM의 실제 위치예요."}, {"title": "8300 나누기", "remove": ["map", "res"], "add": [{"id": "row1", "type": "box", "x": 24, "y": 248, "w": 270, "h": 42, "label": "페이지 1 → 프레임 2", "size": 20}, {"id": "pf2", "type": "box", "x": 560, "y": 132, "w": 210, "h": 34, "label": "프레임 2: 페이지 1", "size": 18}, {"id": "va", "type": "text", "x": 24, "y": 34, "label": "가상 주소 8300", "tone": "red", "size": 22}, {"id": "vpn", "type": "box", "x": 24, "y": 62, "w": 196, "h": 44, "label": "페이지 번호 2", "tone": "red", "size": 20}, {"id": "off", "type": "box", "x": 232, "y": 62, "w": 160, "h": 44, "label": "오프셋 108", "tone": "red", "size": 20}, {"id": "split", "type": "text", "x": 24, "y": 128, "label": "8300 = 2 × 4096 + 108", "tone": "mute", "size": 18}], "note": "이번엔 가상 주소 **8300**이에요. 나누면 페이지 **2**, 오프셋 **108**이에요.", "guess": {"ask": "페이지 2를 표에서 찾으면?", "choices": ["프레임 7", "없어요"], "answer": ["없어요"]}}, {"title": "표에 없음", "add": [{"id": "row2", "type": "box", "x": 24, "y": 300, "w": 270, "h": 42, "label": "페이지 2 → 없음", "tone": "red", "size": 20}, {"id": "va", "type": "text", "x": 24, "y": 34, "label": "가상 주소 8300", "size": 22}, {"id": "vpn", "type": "box", "x": 24, "y": 62, "w": 196, "h": 44, "label": "페이지 번호 2", "size": 20}, {"id": "off", "type": "box", "x": 232, "y": 62, "w": 160, "h": 44, "label": "오프셋 108", "size": 20}, {"id": "fault", "type": "text", "x": 310, "y": 321, "label": "페이지 부재!", "tone": "red", "size": 22}], "note": "표에서 페이지 2을 찾았더니 프레임이 **없어요**. 페이지가 메모리에 없으니 ==페이지 부재(page fault)==가 나요. CPU는 멈추고 운영체제에게 넘겨요."}, {"title": "디스크에서 올리기", "remove": ["fault"], "add": [{"id": "row2", "type": "box", "x": 24, "y": 300, "w": 270, "h": 42, "label": "페이지 2 → 프레임 7", "tone": "red", "size": 20}, {"id": "pf7", "type": "box", "x": 560, "y": 337, "w": 210, "h": 34, "label": "프레임 7: 페이지 2", "tone": "red", "size": 18}, {"id": "disk", "type": "box", "x": 24, "y": 356, "w": 270, "h": 46, "label": "디스크", "tone": "red", "size": 20}, {"id": "load", "type": "arrow", "x": 300, "y": 379, "x2": 552, "y2": 354, "tone": "red"}], "note": "운영체제가 디스크에서 페이지 2을 읽어 비어 있던 **프레임 7**에 올리고, 표에 '페이지 2 → 프레임 7'을 적어요.", "guess": {"ask": "다시 계산한 물리 주소는 얼마일까요?", "choices": ["8300", "28780", "12396"], "answer": ["28780"]}}, {"title": "다시 해 보기", "remove": ["load"], "add": [{"id": "row2", "type": "box", "x": 24, "y": 300, "w": 270, "h": 42, "label": "페이지 2 → 프레임 7", "tone": "blue", "size": 20}, {"id": "pf7", "type": "box", "x": 560, "y": 337, "w": 210, "h": 34, "label": "프레임 7: 페이지 2", "tone": "blue", "size": 18}, {"id": "disk", "type": "box", "x": 24, "y": 356, "w": 270, "h": 46, "label": "디스크", "tone": "gray", "size": 20}, {"id": "map", "type": "arrow", "x": 300, "y": 321, "x2": 552, "y2": 354, "tone": "blue"}, {"id": "res", "type": "text", "x": 24, "y": 422, "label": "물리 주소 = 7 × 4096 + 108 = 28780", "tone": "blue", "size": 22}], "note": "아까 그 명령을 다시 실행해요. 이번엔 표에 있으니 7 × 4096 + 108 = ==**28780**==. 프로그램은 잠깐 늦었을 뿐 부재가 있었는지도 몰라요."}]}
```
:::

왼쪽이 페이지 테이블과 디스크, 오른쪽이 물리 메모리의 프레임 8개예요. 파란 화살표는 표가 가리키는 프레임, 빨간 화살표는 디스크에서 페이지를 올리는 길이에요.

주소 변환과 페이지 교체를 코드로 돌려 봐요.

```python
PAGE = 4096                          # 페이지 크기 4 KiB = 2의 12제곱 바이트
page_table = {0: 5, 1: 2, 2: None}   # 가상 페이지 번호 → 물리 프레임 번호 (None = 아직 디스크에)
free_frames = [7]                    # 비어 있는 물리 프레임

def translate(vaddr):
    vpn, offset = divmod(vaddr, PAGE)    # 몫 = 페이지 번호, 나머지 = 페이지 안 위치
    note = ""
    if page_table[vpn] is None:          # 페이지 부재: 운영체제가 디스크에서 올려요
        page_table[vpn] = free_frames.pop()
        note = " (페이지 부재 → 디스크에서 올림)"
    frame = page_table[vpn]
    return f"가상 {vaddr:5d} → 페이지 {vpn}, 오프셋 {offset:3d} → 프레임 {frame} → 물리 {frame * PAGE + offset}{note}"

for v in [100, 4200, 8300, 8400]:
    print(translate(v))

def faults(refs, frames, policy):
    mem, count = [], 0                   # mem 앞쪽 = 다음에 내보낼 페이지
    for p in refs:
        if p in mem:
            if policy == "LRU":          # 방금 썼으니 맨 뒤로 옮겨요
                mem.remove(p); mem.append(p)
            continue
        count += 1
        if len(mem) == frames:
            mem.pop(0)                   # FIFO: 가장 먼저 온 것, LRU: 가장 오래 안 쓴 것
        mem.append(p)
    return count

refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for policy in ["FIFO", "LRU"]:
    print(policy, {n: faults(refs, n, policy) for n in (3, 4)})
```

실행 결과

```text
가상   100 → 페이지 0, 오프셋 100 → 프레임 5 → 물리 20580
가상  4200 → 페이지 1, 오프셋 104 → 프레임 2 → 물리 8296
가상  8300 → 페이지 2, 오프셋 108 → 프레임 7 → 물리 28780 (페이지 부재 → 디스크에서 올림)
가상  8400 → 페이지 2, 오프셋 208 → 프레임 7 → 물리 28880
FIFO {3: 9, 4: 10}
LRU {3: 10, 4: 8}
```

마지막 두 줄은 프레임이 3칸, 4칸일 때 페이지 부재 횟수예요. 3칸일 때 접근마다 메모리가 어떻게 바뀌는지 보면(앞 = 다음에 내보낼 페이지), 두 정책은 적중했을 때만 다르게 움직여요.

| 접근 | FIFO | LRU |
|---|---|---|
| 1, 2, 3, 4, 1, 2, 5 | 모두 부재, `[1, 2, 5]` | 같음 |
| 1 | 적중, `[1, 2, 5]` 그대로 | 적중, **`[2, 5, 1]`** 1을 뒤로 |
| 2 | 적중, `[1, 2, 5]` 그대로 | 적중, **`[5, 1, 2]`** 2를 뒤로 |
| 3 | 부재, 1 내보냄 → `[2, 5, 3]` | 부재, **5 내보냄** → `[1, 2, 3]` |
| 4 | 부재, 2 내보냄 → `[5, 3, 4]` | 부재, 1 내보냄 → `[2, 3, 4]` |
| 5 | **적중** | 부재, 2 내보냄 → `[3, 4, 5]` |

## 왜 이렇게 돼요?

1. 주소를 바이트마다 따로 적으면 표가 메모리만큼 커져요. 페이지 단위로 묶으면 표에는 페이지당 한 줄만 있으면 돼요.
2. 페이지 크기를 2의 거듭제곱으로 정하면 몫과 나머지가 주소의 윗비트와 아랫비트를 자르기만 하면 나와요. 하드웨어가 아주 빨리 할 수 있어요.
3. 표가 프로세스마다 따로라서, 다른 프로세스의 프레임은 내 표에 아예 없어요. 접근할 길 자체가 없으니 격리돼요.
4. 프로그램은 최근에 쓴 페이지를 곧 다시 쓰는 경향(지역성)이 있어서, 최근 것을 남기는 LRU가 보통 잘 맞아요.

## 이럴 땐 조심해요

- **벨레이디의 역설(Belady's anomaly)**: 위 결과에서 FIFO는 프레임을 3칸에서 4칸으로 늘렸는데 부재가 9번에서 10번으로 **늘었어요**. LRU는 4칸의 내용이 언제나 3칸의 내용을 포함하는 성질(스택 성질)이 있어서 이런 일이 없어요(OSTEP 22장).
- **LRU도 늘 이기지는 않아요**: 3칸에서는 LRU가 10번으로 FIFO의 9번보다 나빴어요. 접근 순서에 따라 달라요.
- **스래싱(thrashing)**: 자주 쓰는 페이지 수가 프레임 수보다 많으면 거의 모든 접근이 부재가 돼서 디스크만 오가요.
- **페이지 크기는 시스템마다 달라요**: 예시는 4 KiB였지만, 이 글을 쓴 Apple M1 맥에서 `getconf PAGESIZE` 명령은 16384(16 KiB)를 보여 줬어요.

## 비슷한 것과 견줘 봐요

CPU 캐시가 RAM의 사본을 줄 단위로 들고 있듯, RAM은 디스크의 사본을 페이지 단위로 들고 있는 셈이에요. 캐시 실패가 한 층 아래로 내려가듯, 페이지 부재도 한 층 아래(디스크)로 내려가요. 다만 디스크는 훨씬 느려서 부재 한 번의 값이 훨씬 비싸요.

::: fold
**JavaScript를 안다면**

JavaScript나 Python 프로그램이 보는 메모리 주소도 모두 가상 주소예요. Node 프로세스 두 개를 띄워도 서로의 변수를 건드릴 수 없는 이유가 프로세스마다 다른 페이지 테이블이에요.
:::

## 스스로 확인해 봐요

::: check
가상 주소 4200이 물리 주소 8296이 되는 과정을 말로 설명해 보세요.

4200을 4096으로 나누면 몫 1, 나머지 104예요. 표에서 페이지 1은 프레임 2니까 2 × 4096 + 104 = 8296이에요.
:::

::: check
LRU에서 8번째 접근(페이지 1)이 적중한 뒤 순서를 바꾸는 이유는 무엇일까요?

1을 방금 썼으니 "가장 오래 안 쓴" 후보에서 가장 멀어져야 해요. 그래서 맨 뒤로 옮기고, 맨 앞의 2가 다음 교체 후보가 돼요.
:::

::: check
안 보고 FIFO와 LRU 부재 횟수를 세는 함수를 다시 써 보세요. 두 정책의 코드가 다른 곳은 어디일까요?

적중했을 때 LRU만 그 페이지를 맨 뒤로 옮기는 한 줄뿐이에요. 부재일 때 맨 앞을 내보내는 줄은 같아요.
:::
