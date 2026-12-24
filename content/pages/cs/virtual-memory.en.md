---
{
  "title": "Virtual memory and paging",
  "summary": "Each process gets its own address space, mapped page by page onto real memory locations."
}
---
## Why bother?

What happens if two programs both say "write a value at address 1000"? They'd overwrite the same cell in real memory and break each other. And a program bigger than the real memory (RAM) couldn't be loaded at all.

Virtual memory gives each process **its own address space**, and the operating system and hardware translate those addresses into real locations. Processes are isolated from each other, and parts not in use right now can be parked on disk.

## Names first

- **Virtual address**: the address a program sees. A **physical address** is a real location in RAM.
- **Page and frame**: the virtual address space and physical memory cut into pieces of the same size. A piece on the virtual side is a page; a piece on the physical side is a frame.
- **Page table**: a table saying "virtual page so-and-so → frame so-and-so". Each process has its own.
- **Virtual page number (VPN) and offset**: the quotient and remainder of a virtual address divided by the page size. The quotient says which page; the remainder is the position inside it.
- **Memory management unit (MMU)**: the hardware in the CPU that does the translation. Recent translations are kept in a small cache called the **TLB (translation lookaside buffer)**.
- **Page fault**: an access to a page that has no frame in the table. The operating system fetches the page from disk.
- **Replacement policy**: the rule for which page to evict when every frame is full. **FIFO** (first in, first out) and **LRU** (least recently used) are the classic ones.

Think of **apartment numbers and real locations**. A letter only says "Apt 301"; the building office's ledger (the page table) tells you which building and floor that is. It can never be confused with Apt 301 in another building.

## Step by step

Pages are 4 KiB (4,096 bytes). The page table has three rows: page 0 is in frame 5, page 1 is in frame 2, and page 2 is still on disk. Frame 7 is the one free frame. The rule: **look up the quotient in the table; frame number × 4,096 + offset is the physical address. If it's not in the table, the operating system loads the page and tries again.**

::: sketch
```json
{"caption": "Turning virtual addresses 4200 and 8300 into physical ones: in the table, or a page fault", "kind": "frames", "width": 800, "height": 446, "frames": [{"title": "start", "add": [{"id": "tabT", "type": "text", "x": 24, "y": 174, "label": "page table", "tone": "mute", "size": 19}, {"id": "pmT", "type": "text", "x": 560, "y": 26, "label": "physical memory", "tone": "mute", "size": 19}, {"id": "row0", "type": "box", "x": 24, "y": 196, "w": 270, "h": 42, "label": "page 0 → frame 5", "size": 20}, {"id": "row1", "type": "box", "x": 24, "y": 248, "w": 270, "h": 42, "label": "page 1 → frame 2", "size": 20}, {"id": "row2", "type": "box", "x": 24, "y": 300, "w": 270, "h": 42, "label": "page 2 → none", "size": 20}, {"id": "pf0", "type": "box", "x": 560, "y": 50, "w": 210, "h": 34, "label": "frame 0: other data", "tone": "gray", "size": 18}, {"id": "pf1", "type": "box", "x": 560, "y": 91, "w": 210, "h": 34, "label": "frame 1: other data", "tone": "gray", "size": 18}, {"id": "pf2", "type": "box", "x": 560, "y": 132, "w": 210, "h": 34, "label": "frame 2: page 1", "size": 18}, {"id": "pf3", "type": "box", "x": 560, "y": 173, "w": 210, "h": 34, "label": "frame 3: other data", "tone": "gray", "size": 18}, {"id": "pf4", "type": "box", "x": 560, "y": 214, "w": 210, "h": 34, "label": "frame 4: other data", "tone": "gray", "size": 18}, {"id": "pf5", "type": "box", "x": 560, "y": 255, "w": 210, "h": 34, "label": "frame 5: page 0", "size": 18}, {"id": "pf6", "type": "box", "x": 560, "y": 296, "w": 210, "h": 34, "label": "frame 6: other data", "tone": "gray", "size": 18}, {"id": "pf7", "type": "box", "x": 560, "y": 337, "w": 210, "h": 34, "label": "frame 7: free", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "disk", "type": "box", "x": 24, "y": 356, "w": 270, "h": 46, "label": "disk: page 2", "tone": "gray", "size": 20}], "note": "Pages are 4,096 bytes. The table says page 0 is in frame 5 and page 1 is in frame 2. Page 2 is still **on disk**, and frame 7 is free.", "guess": {"ask": "Which page is virtual address 4200 in?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "split 4200", "add": [{"id": "va", "type": "text", "x": 24, "y": 34, "label": "virtual address 4200", "tone": "red", "size": 22}, {"id": "vpn", "type": "box", "x": 24, "y": 62, "w": 196, "h": 44, "label": "page number 1", "tone": "red", "size": 20}, {"id": "off", "type": "box", "x": 232, "y": 62, "w": 160, "h": 44, "label": "offset 104", "tone": "red", "size": 20}, {"id": "split", "type": "text", "x": 24, "y": 128, "label": "4200 = 1 × 4096 + 104", "tone": "mute", "size": 18}], "note": "The program wants to read virtual address **4200**. Divided by 4,096 that's quotient **1**, remainder **104**. The quotient says which page; the remainder is the position inside that page."}, {"title": "look it up", "add": [{"id": "row1", "type": "box", "x": 24, "y": 248, "w": 270, "h": 42, "label": "page 1 → frame 2", "tone": "blue", "size": 20}, {"id": "va", "type": "text", "x": 24, "y": 34, "label": "virtual address 4200", "size": 22}, {"id": "vpn", "type": "box", "x": 24, "y": 62, "w": 196, "h": 44, "label": "page number 1", "size": 20}, {"id": "off", "type": "box", "x": 232, "y": 62, "w": 160, "h": 44, "label": "offset 104", "size": 20}, {"id": "map", "type": "arrow", "x": 300, "y": 269, "x2": 552, "y2": 149, "tone": "blue"}], "note": "Find page 1's row in the page table. It says **frame 2**.", "guess": {"ask": "What is the physical address?", "choices": ["4200", "8296", "20584"], "answer": ["8296"]}}, {"title": "physical address", "add": [{"id": "pf2", "type": "box", "x": 560, "y": 132, "w": 210, "h": 34, "label": "frame 2: page 1", "tone": "blue", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 422, "label": "physical = 2 × 4096 + 104 = 8296", "tone": "blue", "size": 22}], "note": "Multiply the frame number by the page size and add the offset: 2 × 4096 + 104 = ==**8296**==. That's the real place in RAM."}, {"title": "split 8300", "remove": ["map", "res"], "add": [{"id": "row1", "type": "box", "x": 24, "y": 248, "w": 270, "h": 42, "label": "page 1 → frame 2", "size": 20}, {"id": "pf2", "type": "box", "x": 560, "y": 132, "w": 210, "h": 34, "label": "frame 2: page 1", "size": 18}, {"id": "va", "type": "text", "x": 24, "y": 34, "label": "virtual address 8300", "tone": "red", "size": 22}, {"id": "vpn", "type": "box", "x": 24, "y": 62, "w": 196, "h": 44, "label": "page number 2", "tone": "red", "size": 20}, {"id": "off", "type": "box", "x": 232, "y": 62, "w": 160, "h": 44, "label": "offset 108", "tone": "red", "size": 20}, {"id": "split", "type": "text", "x": 24, "y": 128, "label": "8300 = 2 × 4096 + 108", "tone": "mute", "size": 18}], "note": "Now virtual address **8300**. Divided up, that's page **2**, offset **108**.", "guess": {"ask": "Look up page 2 in the table. What's there?", "choices": ["frame 7", "nothing"], "answer": ["nothing"]}}, {"title": "not in the table", "add": [{"id": "row2", "type": "box", "x": 24, "y": 300, "w": 270, "h": 42, "label": "page 2 → none", "tone": "red", "size": 20}, {"id": "va", "type": "text", "x": 24, "y": 34, "label": "virtual address 8300", "size": 22}, {"id": "vpn", "type": "box", "x": 24, "y": 62, "w": 196, "h": 44, "label": "page number 2", "size": 20}, {"id": "off", "type": "box", "x": 232, "y": 62, "w": 160, "h": 44, "label": "offset 108", "size": 20}, {"id": "fault", "type": "text", "x": 310, "y": 321, "label": "page fault!", "tone": "red", "size": 22}], "note": "Looking up page 2, there's **no frame**. The page isn't in memory, so it's ==a page fault==. The CPU stops and hands over to the operating system."}, {"title": "load from disk", "remove": ["fault"], "add": [{"id": "row2", "type": "box", "x": 24, "y": 300, "w": 270, "h": 42, "label": "page 2 → frame 7", "tone": "red", "size": 20}, {"id": "pf7", "type": "box", "x": 560, "y": 337, "w": 210, "h": 34, "label": "frame 7: page 2", "tone": "red", "size": 18}, {"id": "disk", "type": "box", "x": 24, "y": 356, "w": 270, "h": 46, "label": "disk", "tone": "red", "size": 20}, {"id": "load", "type": "arrow", "x": 300, "y": 379, "x2": 552, "y2": 354, "tone": "red"}], "note": "The operating system reads page 2 from disk into the free **frame 7** and writes 'page 2 → frame 7' in the table.", "guess": {"ask": "What is the physical address now?", "choices": ["8300", "28780", "12396"], "answer": ["28780"]}}, {"title": "try again", "remove": ["load"], "add": [{"id": "row2", "type": "box", "x": 24, "y": 300, "w": 270, "h": 42, "label": "page 2 → frame 7", "tone": "blue", "size": 20}, {"id": "pf7", "type": "box", "x": 560, "y": 337, "w": 210, "h": 34, "label": "frame 7: page 2", "tone": "blue", "size": 18}, {"id": "disk", "type": "box", "x": 24, "y": 356, "w": 270, "h": 46, "label": "disk", "tone": "gray", "size": 20}, {"id": "map", "type": "arrow", "x": 300, "y": 321, "x2": 552, "y2": 354, "tone": "blue"}, {"id": "res", "type": "text", "x": 24, "y": 422, "label": "physical = 7 × 4096 + 108 = 28780", "tone": "blue", "size": 22}], "note": "The same instruction runs again. This time the table has it: 7 × 4096 + 108 = ==**28780**==. The program was only delayed; it never even knows there was a fault."}]}
```
:::

On the left are the page table and the disk; on the right, the eight frames of physical memory. A blue arrow points to the frame the table names; the red arrow is a page being loaded from disk.

Let's run address translation and page replacement in code.

```python
PAGE = 4096                          # page size 4 KiB = 2 to the 12th bytes
page_table = {0: 5, 1: 2, 2: None}   # virtual page number → physical frame number (None = still on disk)
free_frames = [7]                    # physical frames that are free

def translate(vaddr):
    vpn, offset = divmod(vaddr, PAGE)    # quotient = page number, remainder = position in the page
    note = ""
    if page_table[vpn] is None:          # page fault: the OS brings the page up from disk
        page_table[vpn] = free_frames.pop()
        note = " (page fault → loaded from disk)"
    frame = page_table[vpn]
    return f"virtual {vaddr:5d} → page {vpn}, offset {offset:3d} → frame {frame} → physical {frame * PAGE + offset}{note}"

for v in [100, 4200, 8300, 8400]:
    print(translate(v))

def faults(refs, frames, policy):
    mem, count = [], 0                   # front of mem = the next page to evict
    for p in refs:
        if p in mem:
            if policy == "LRU":          # just used, so move it to the back
                mem.remove(p); mem.append(p)
            continue
        count += 1
        if len(mem) == frames:
            mem.pop(0)                   # FIFO: the oldest arrival, LRU: the least recently used
        mem.append(p)
    return count

refs = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for policy in ["FIFO", "LRU"]:
    print(policy, {n: faults(refs, n, policy) for n in (3, 4)})
```

Output

```text
virtual   100 → page 0, offset 100 → frame 5 → physical 20580
virtual  4200 → page 1, offset 104 → frame 2 → physical 8296
virtual  8300 → page 2, offset 108 → frame 7 → physical 28780 (page fault → loaded from disk)
virtual  8400 → page 2, offset 208 → frame 7 → physical 28880
FIFO {3: 9, 4: 10}
LRU {3: 10, 4: 8}
```

The last two lines are page fault counts with 3 and 4 frames. Following memory through each access with 3 frames (front = the next page to evict), the two policies only act differently on a hit.

| Access | FIFO | LRU |
|---|---|---|
| 1, 2, 3, 4, 1, 2, 5 | all faults, `[1, 2, 5]` | same |
| 1 | hit, `[1, 2, 5]` unchanged | hit, **`[2, 5, 1]`** 1 to the back |
| 2 | hit, `[1, 2, 5]` unchanged | hit, **`[5, 1, 2]`** 2 to the back |
| 3 | fault, evict 1 → `[2, 5, 3]` | fault, **evict 5** → `[1, 2, 3]` |
| 4 | fault, evict 2 → `[5, 3, 4]` | fault, evict 1 → `[2, 3, 4]` |
| 5 | **hit** | fault, evict 2 → `[3, 4, 5]` |

## Why it works

1. Writing down a location for every single byte would make the table as big as memory. Grouping by page means one row per page.
2. With a power-of-two page size, the quotient and remainder are just the high and low bits of the address. Hardware can do that very fast.
3. Each process has its own table, so other processes' frames simply aren't in mine. There's no way to reach them, which is the isolation.
4. Programs tend to reuse pages they used recently (locality), so LRU, which keeps recent pages, usually fits well.

## Where it breaks

- **Belady's anomaly**: above, FIFO went from 3 frames to 4 and its faults **went up** from 9 to 10. LRU can't do that: what 4 frames hold always includes what 3 frames would hold (the stack property) (OSTEP ch. 22).
- **LRU doesn't always win**: with 3 frames, LRU had 10 faults, worse than FIFO's 9. It depends on the access order.
- **Thrashing**: if the pages in active use outnumber the frames, almost every access faults and the machine just shuttles to disk and back.
- **Page size varies by system**: the example used 4 KiB, but on the Apple M1 Mac this page was written on, `getconf PAGESIZE` showed 16384 (16 KiB).

## Compared with

Just as the CPU cache holds copies of RAM a line at a time, RAM holds copies of the disk a page at a time. A cache miss goes one layer down, and so does a page fault (to disk). But the disk is far slower, so one fault costs far more.

::: fold
**If you know JavaScript**

The memory addresses a JavaScript or Python program sees are all virtual addresses too. Two Node processes can't touch each other's variables because each process has its own page table.
:::

## Check yourself

::: check
Explain in words how virtual address 4200 becomes physical address 8296.

4200 divided by 4096 is 1 remainder 104. The table says page 1 is in frame 2, so 2 × 4096 + 104 = 8296.
:::

::: check
Under LRU, why does the order change after the 8th access (page 1) hits?

Page 1 was just used, so it must move as far as possible from "least recently used". It goes to the back, and 2, now at the front, becomes the next to evict.
:::

::: check
Without looking, rewrite the function that counts FIFO and LRU faults. Where does the code for the two policies differ?

Only one line: on a hit, LRU moves the page to the back. The line that evicts the front on a fault is the same.
:::
