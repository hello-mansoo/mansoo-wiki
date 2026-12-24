---
{
  "title": "Continuous batching (iteration-level scheduling)",
  "summary": "Instead of waiting for a whole batch to finish, remove finished requests and add new ones every time the model runs once."
}
---
## Why bother?

If one request's answer is 3 tokens and the request batched with it needs 300, when should the short one get its answer? And when should a request that arrives in the meantime start?

Decoding a single request leaves the GPU mostly idle, so servers batch many requests together. But LLM requests differ in arrival time, input length and output length. If a batch is **fixed per request**, trouble follows. In the words of the Orca paper's abstract (Yu et al., OSDI 2022), requests that finish early can't return to the client, and newly arrived requests must wait until the current batch is completely done. Kwon et al. (2023), §2.3, adds the computation and memory wasted on padding to make lengths match.

Orca proposed **iteration-level scheduling**: every time the model runs once (one token's worth), the batch is rebuilt. Finished requests leave right away; new requests join right away. This is commonly called **continuous batching**. Orca reports 36.9× higher throughput than NVIDIA FasterTransformer (an inference engine) on GPT-3 175B at the same level of latency (Abstract).

## Names first

- **Iteration**: one forward pass of the model over the whole batch. Each request gets one output token.
- **Static batching**: the batch is fixed once, per request, and doesn't change until every request in it is done.
- **Iteration-level scheduling and continuous batching**: rebuilding the batch every iteration. Two names for the same thing.
- **Selective batching**: an Orca technique. To fit requests of different lengths into one batch, only some operations (e.g. attention) are computed per request, and the rest are batched.
- **First-come-first-serve (FCFS)**: requests that arrive first are served first. This is vLLM's policy (Kwon et al., §4.5).
- **Preemption**: temporarily taking a running request out when memory runs short. vLLM preempts the latest arrival first.

Think of an **elevator**. At every floor, people who've arrived get off and people waiting get on. Static batching is an elevator where everyone rides together, nobody gets off until the passenger for the top floor does, and nobody waiting on the ground floor can get on. Here a "floor" is one iteration.

## Where we start

KV memory is a pool of 6 blocks (4 tokens per block). There are three requests.

| Request | Arrives at iteration | Prompt | Output length |
|---|---|---|---|
| A | 1 | 5 tokens | 3 tokens |
| B | 1 | 3 tokens | 6 tokens |
| C | 2 | 6 tokens | 2 tokens |

The rules each iteration follows (a simplified version of Kwon et al., §4.3 and §4.5):

1. Running requests (decode) come first. Each secures the 1 KV slot it needs this iteration; if blocks run short, the latest arrival is preempted.
2. With the blocks left, waiting requests are prefilled in arrival order. A request gets in only if there are blocks for its whole prompt.
3. Run the model once. Every running request gets 1 output token (a request prefilled this iteration gets its first token).
4. A request that has its full output gets its answer back and returns its blocks.

## Step by step

::: sketch
```json
{"caption": "Continuous batching lets requests join and leave every iteration; static batching waits for the longest one", "kind": "frames", "width": 720, "height": 510, "frames": [{"title": "start", "add": [{"id": "lg", "type": "text", "x": 330, "y": 30, "label": "P prefill · D decode", "size": 18}, {"id": "ptc", "type": "text", "x": 24, "y": 30, "label": "continuous", "size": 21}, {"id": "rhc", "type": "text", "x": 608, "y": 60, "label": "done", "size": 18}, {"id": "chc1", "type": "text", "x": 121, "y": 60, "label": "1", "size": 18}, {"id": "chc2", "type": "text", "x": 183, "y": 60, "label": "2", "size": 18}, {"id": "chc3", "type": "text", "x": 245, "y": 60, "label": "3", "size": 18}, {"id": "chc4", "type": "text", "x": 307, "y": 60, "label": "4", "size": 18}, {"id": "chc5", "type": "text", "x": 369, "y": 60, "label": "5", "size": 18}, {"id": "chc6", "type": "text", "x": 431, "y": 60, "label": "6", "size": 18}, {"id": "chc7", "type": "text", "x": 493, "y": 60, "label": "7", "size": 18}, {"id": "chc8", "type": "text", "x": 555, "y": 60, "label": "8", "size": 18}, {"id": "rlcA", "type": "text", "x": 24, "y": 95, "label": "A", "size": 21}, {"id": "rlcB", "type": "text", "x": 24, "y": 137, "label": "B", "size": 21}, {"id": "rlcC", "type": "text", "x": 24, "y": 179, "label": "C", "size": 21}, {"id": "pts", "type": "text", "x": 24, "y": 266, "label": "static", "size": 21}, {"id": "rhs", "type": "text", "x": 608, "y": 296, "label": "done", "size": 18}, {"id": "chs1", "type": "text", "x": 121, "y": 296, "label": "1", "size": 18}, {"id": "chs2", "type": "text", "x": 183, "y": 296, "label": "2", "size": 18}, {"id": "chs3", "type": "text", "x": 245, "y": 296, "label": "3", "size": 18}, {"id": "chs4", "type": "text", "x": 307, "y": 296, "label": "4", "size": 18}, {"id": "chs5", "type": "text", "x": 369, "y": 296, "label": "5", "size": 18}, {"id": "chs6", "type": "text", "x": 431, "y": 296, "label": "6", "size": 18}, {"id": "chs7", "type": "text", "x": 493, "y": 296, "label": "7", "size": 18}, {"id": "chs8", "type": "text", "x": 555, "y": 296, "label": "8", "size": 18}, {"id": "rlsA", "type": "text", "x": 24, "y": 331, "label": "A", "size": 21}, {"id": "rlsB", "type": "text", "x": 24, "y": 373, "label": "B", "size": 21}, {"id": "rlsC", "type": "text", "x": 24, "y": 415, "label": "C", "size": 21}], "note": "Continuous batching on top, static batching below. A and B arrive at iteration 1, C at iteration 2. KV memory is 6 blocks (4 tokens per block).", "guess": {"ask": "At iteration 1, which requests run together under continuous batching?", "choices": ["only A", "A, B", "A, B, C"], "answer": ["A, B"]}}, {"title": "iteration 1", "add": [{"id": "chc1", "type": "text", "x": 121, "y": 60, "label": "1", "tone": "red", "size": 18}, {"id": "gcA1", "type": "box", "x": 99, "y": 78, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "gcB1", "type": "box", "x": 99, "y": 120, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "chs1", "type": "text", "x": 121, "y": 296, "label": "1", "tone": "red", "size": 18}, {"id": "gsA1", "type": "box", "x": 99, "y": 314, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "gsB1", "type": "box", "x": 99, "y": 356, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "bu", "type": "text", "x": 104, "y": 216, "label": "3/6", "tone": "red", "size": 18}, {"id": "bl", "type": "text", "x": 24, "y": 216, "label": "blocks", "size": 18}], "note": "Both ways **prefill (P)** A and B. Each iteration gives every request one output token. Continuous batching uses 3 blocks (A's 5 tokens → 2, B's 3 tokens → 1).", "guess": {"ask": "C arrives at iteration 2. When does it start under continuous batching?", "choices": ["iteration 2", "iteration 7"], "answer": ["iteration 2"]}}, {"title": "iteration 2", "add": [{"id": "chc1", "type": "text", "x": 121, "y": 60, "label": "1", "size": 18}, {"id": "chc2", "type": "text", "x": 183, "y": 60, "label": "2", "tone": "red", "size": 18}, {"id": "gcA1", "type": "box", "x": 99, "y": 78, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gcA2", "type": "box", "x": 161, "y": 78, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gcB1", "type": "box", "x": 99, "y": 120, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gcB2", "type": "box", "x": 161, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gcC2", "type": "box", "x": 161, "y": 162, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "chs1", "type": "text", "x": 121, "y": 296, "label": "1", "size": 18}, {"id": "chs2", "type": "text", "x": 183, "y": 296, "label": "2", "tone": "red", "size": 18}, {"id": "gsA1", "type": "box", "x": 99, "y": 314, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gsA2", "type": "box", "x": 161, "y": 314, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsB1", "type": "box", "x": 99, "y": 356, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gsB2", "type": "box", "x": 161, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsC2", "type": "box", "x": 161, "y": 398, "w": 56, "h": 34, "label": "wait", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 166, "y": 216, "label": "5/6", "tone": "red", "size": 18}], "note": "C arrives. Continuous batching **prefills C right away** with the blocks left. Static batching makes C ==wait== until the A-and-B batch is entirely done.", "guess": {"ask": "Blocks in use under continuous batching at iteration 3?", "choices": ["5/6", "6/6"], "answer": ["6/6"]}}, {"title": "iteration 3", "add": [{"id": "chc2", "type": "text", "x": 183, "y": 60, "label": "2", "size": 18}, {"id": "chc3", "type": "text", "x": 245, "y": 60, "label": "3", "tone": "red", "size": 18}, {"id": "gcA2", "type": "box", "x": 161, "y": 78, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcA3", "type": "box", "x": 223, "y": 78, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdcA", "type": "text", "x": 614, "y": 95, "label": "3", "tone": "blue", "size": 21}, {"id": "gcB2", "type": "box", "x": 161, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB3", "type": "box", "x": 223, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gcC2", "type": "box", "x": 161, "y": 162, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gcC3", "type": "box", "x": 223, "y": 162, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdcC", "type": "text", "x": 614, "y": 179, "label": "3", "tone": "blue", "size": 21}, {"id": "chs2", "type": "text", "x": 183, "y": 296, "label": "2", "size": 18}, {"id": "chs3", "type": "text", "x": 245, "y": 296, "label": "3", "tone": "red", "size": 18}, {"id": "gsA2", "type": "box", "x": 161, "y": 314, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsA3", "type": "box", "x": 223, "y": 314, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsB2", "type": "box", "x": 161, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsB3", "type": "box", "x": 223, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsC3", "type": "box", "x": 223, "y": 398, "w": 56, "h": 34, "label": "wait", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 228, "y": 216, "label": "6/6", "tone": "red", "size": 18}], "note": "In continuous batching the blocks are full at **6/6** (B took one more block at its 5th token). A and C have all their outputs, so they **get their answers as soon as this iteration ends** and return their blocks.", "guess": {"ask": "Under static batching, when does A get its answer?", "choices": ["iteration 3", "iteration 6"], "answer": ["iteration 6"]}}, {"title": "iteration 4", "add": [{"id": "chc3", "type": "text", "x": 245, "y": 60, "label": "3", "size": 18}, {"id": "chc4", "type": "text", "x": 307, "y": 60, "label": "4", "tone": "red", "size": 18}, {"id": "gcA3", "type": "box", "x": 223, "y": 78, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB3", "type": "box", "x": 223, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB4", "type": "box", "x": 285, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gcC3", "type": "box", "x": 223, "y": 162, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "chs3", "type": "text", "x": 245, "y": 296, "label": "3", "size": 18}, {"id": "chs4", "type": "text", "x": 307, "y": 296, "label": "4", "tone": "red", "size": 18}, {"id": "gsA3", "type": "box", "x": 223, "y": 314, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsA4", "type": "box", "x": 285, "y": 314, "w": 56, "h": 34, "label": "wait", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "gsB3", "type": "box", "x": 223, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsB4", "type": "box", "x": 285, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsC4", "type": "box", "x": 285, "y": 398, "w": 56, "h": 34, "label": "wait", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 290, "y": 216, "label": "2/6", "tone": "red", "size": 18}], "note": "Continuous batching has only B left, and the 4 freed blocks are ready for any new request. In static batching, A is already done but stays tied to the batch, ==waiting==."}, {"title": "iteration 5", "add": [{"id": "chc4", "type": "text", "x": 307, "y": 60, "label": "4", "size": 18}, {"id": "chc5", "type": "text", "x": 369, "y": 60, "label": "5", "tone": "red", "size": 18}, {"id": "gcB4", "type": "box", "x": 285, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB5", "type": "box", "x": 347, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "chs4", "type": "text", "x": 307, "y": 296, "label": "4", "size": 18}, {"id": "chs5", "type": "text", "x": 369, "y": 296, "label": "5", "tone": "red", "size": 18}, {"id": "gsA5", "type": "box", "x": 347, "y": 314, "w": 56, "h": 34, "label": "wait", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "gsB4", "type": "box", "x": 285, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsB5", "type": "box", "x": 347, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsC5", "type": "box", "x": 347, "y": 398, "w": 56, "h": 34, "label": "wait", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 352, "y": 216, "label": "2/6", "tone": "red", "size": 18}], "note": "B keeps decoding. In static batching, A and C are still waiting."}, {"title": "iteration 6", "add": [{"id": "chc5", "type": "text", "x": 369, "y": 60, "label": "5", "size": 18}, {"id": "chc6", "type": "text", "x": 431, "y": 60, "label": "6", "tone": "red", "size": 18}, {"id": "gcB5", "type": "box", "x": 347, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB6", "type": "box", "x": 409, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdcB", "type": "text", "x": 614, "y": 137, "label": "6", "tone": "blue", "size": 21}, {"id": "chs5", "type": "text", "x": 369, "y": 296, "label": "5", "size": 18}, {"id": "chs6", "type": "text", "x": 431, "y": 296, "label": "6", "tone": "red", "size": 18}, {"id": "gsA6", "type": "box", "x": 409, "y": 314, "w": 56, "h": 34, "label": "wait", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "rdsA", "type": "text", "x": 614, "y": 331, "label": "6", "tone": "blue", "size": 21}, {"id": "gsB5", "type": "box", "x": 347, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsB6", "type": "box", "x": 409, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdsB", "type": "text", "x": 614, "y": 373, "label": "6", "tone": "blue", "size": 21}, {"id": "gsC6", "type": "box", "x": 409, "y": 398, "w": 56, "h": 34, "label": "wait", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 414, "y": 216, "label": "2/6", "tone": "red", "size": 18}], "note": "B has all 6 outputs. Continuous batching has finished every request. Static batching's batch only now ends, so **A and B get their answers together**.", "guess": {"ask": "Under static batching, when does C finish?", "choices": ["iteration 7", "iteration 8"], "answer": ["iteration 8"]}}, {"title": "iteration 7", "remove": ["bu", "bl"], "add": [{"id": "chc6", "type": "text", "x": 431, "y": 60, "label": "6", "size": 18}, {"id": "chc7", "type": "text", "x": 493, "y": 60, "label": "7", "tone": "red", "size": 18}, {"id": "gcB6", "type": "box", "x": 409, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "chs6", "type": "text", "x": 431, "y": 296, "label": "6", "size": 18}, {"id": "chs7", "type": "text", "x": 493, "y": 296, "label": "7", "tone": "red", "size": 18}, {"id": "gsB6", "type": "box", "x": 409, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsC7", "type": "box", "x": 471, "y": 398, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}], "note": "With the batch over, static batching finally **prefills** C as a new batch. C arrived at iteration 2 but started at iteration 7."}, {"title": "iteration 8", "add": [{"id": "chc7", "type": "text", "x": 493, "y": 60, "label": "7", "size": 18}, {"id": "chc8", "type": "text", "x": 555, "y": 60, "label": "8", "tone": "red", "size": 18}, {"id": "chs7", "type": "text", "x": 493, "y": 296, "label": "7", "size": 18}, {"id": "chs8", "type": "text", "x": 555, "y": 296, "label": "8", "tone": "red", "size": 18}, {"id": "gsC7", "type": "box", "x": 471, "y": 398, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gsC8", "type": "box", "x": 533, "y": 398, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdsC", "type": "text", "x": 614, "y": 415, "label": "8", "tone": "blue", "size": 21}, {"id": "sum0", "type": "text", "x": 24, "y": 458, "label": "iterations from arrival to answer (continuous vs static)", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 486, "label": "A 3 vs 6 · B 6 vs 6 · C 2 vs 7", "tone": "blue", "size": 19}], "note": "Static batching is done too. Iterations from arrival to answer: A 3 vs 6, B 6 vs 6, C ==2 vs 7==. Only the longest request (B) comes out the same."}]}
```
:::

Across is the iteration number, down is the request. P is prefill, D is decode, and a yellow "wait" cell is time spent waiting, doing nothing. Red is the current iteration; the blue number on the right is the iteration at which the answer came back. The "blocks" line on top is how many KV blocks continuous batching used in that iteration.

Let's run the same rules in code. The last part shrinks the pool to 5 blocks.

```python
import math

B = 4                                                    # block size (4 tokens)
REQS = {"A": (1, 5, 3), "B": (1, 3, 6), "C": (2, 6, 2)}  # name: (arrival iteration, prompt, output length)

def blocks(kv):
    return math.ceil(kv / B)

def simulate(pool):
    waiting, running, made, done, t = list(REQS), {}, {}, {}, 0
    used = lambda: sum(blocks(kv) for kv in running.values())
    while len(done) < len(REQS):
        t += 1
        log = []
        # 1) running requests (decode) first: each uses 1 more KV slot this iteration
        for name in sorted(running, key=lambda n: REQS[n][0]):
            if name not in running:
                continue
            while blocks(running[name] + 1) > blocks(running[name]) and used() + 1 > pool:
                victim = max(running, key=lambda n: (REQS[n][0], n))  # preempt the latest arrival
                del running[victim]
                waiting.insert(0, victim)
                log.append(f"{victim} preempted")
                if victim == name:
                    break
            if name in running:
                running[name] += 1
        # 2) with the blocks left, prefill waiting requests in arrival order; a preempted one recomputes its outputs too
        for name in list(waiting):
            arrive, prompt, _ = REQS[name]
            if arrive > t:
                continue
            need = prompt + made.get(name, 0)
            if used() + blocks(need) > pool:
                break
            waiting.remove(name)
            running[name] = need
            log.append(f"{name} prefill {need} tokens")
        # 3) run the model once: one output token per running request
        for name in running:
            made[name] = made.get(name, 0) + 1
        state = ", ".join(f"{n}(KV {kv}, blocks {blocks(kv)}, out {made[n]})" for n, kv in running.items())
        print(f"iter {t}: {' / '.join(log) or '-'} | {state} | blocks {used()}/{pool}")
        for name in [n for n in running if made[n] == REQS[n][2]]:
            del running[name]
            done[name] = t
    return done

done = simulate(pool=6)
print("finished at iteration:", done, "/ iterations since arrival:", {n: done[n] - REQS[n][0] + 1 for n in sorted(done)})

ab = max(REQS["A"][2], REQS["B"][2])
print("static batching finishes at:", {"A": ab, "B": ab, "C": ab + REQS["C"][2]})

print("--- with 5 blocks ---")
simulate(pool=5)
```

Output

```text
iter 1: A prefill 5 tokens / B prefill 3 tokens | A(KV 5, blocks 2, out 1), B(KV 3, blocks 1, out 1) | blocks 3/6
iter 2: C prefill 6 tokens | A(KV 6, blocks 2, out 2), B(KV 4, blocks 1, out 2), C(KV 6, blocks 2, out 1) | blocks 5/6
iter 3: - | A(KV 7, blocks 2, out 3), B(KV 5, blocks 2, out 3), C(KV 7, blocks 2, out 2) | blocks 6/6
iter 4: - | B(KV 6, blocks 2, out 4) | blocks 2/6
iter 5: - | B(KV 7, blocks 2, out 5) | blocks 2/6
iter 6: - | B(KV 8, blocks 2, out 6) | blocks 2/6
finished at iteration: {'A': 3, 'C': 3, 'B': 6} / iterations since arrival: {'A': 3, 'B': 6, 'C': 2}
static batching finishes at: {'A': 6, 'B': 6, 'C': 8}
--- with 5 blocks ---
iter 1: A prefill 5 tokens / B prefill 3 tokens | A(KV 5, blocks 2, out 1), B(KV 3, blocks 1, out 1) | blocks 3/5
iter 2: C prefill 6 tokens | A(KV 6, blocks 2, out 2), B(KV 4, blocks 1, out 2), C(KV 6, blocks 2, out 1) | blocks 5/5
iter 3: C preempted | A(KV 7, blocks 2, out 3), B(KV 5, blocks 2, out 3) | blocks 4/5
iter 4: C prefill 7 tokens | B(KV 6, blocks 2, out 4), C(KV 7, blocks 2, out 2) | blocks 4/5
iter 5: - | B(KV 7, blocks 2, out 5) | blocks 2/5
iter 6: - | B(KV 8, blocks 2, out 6) | blocks 2/5
```

With 5 blocks, B can't get a new block at iteration 3. So the latest arrival, C, is preempted to free blocks, and at iteration 4 C is prefilled again with 7 tokens: its 6-token prompt plus the 1 output token it had already made. This is the recomputation approach of Kwon et al., §4.5: the generated tokens are appended to the prompt, and one prompt phase rebuilds the keys and values.

## Why it works

1. Output lengths can't be known in advance. Batch per request, and the batch lives as long as its longest request.
2. One iteration is a self-contained job that makes one token per request. So the gap between iterations is a natural boundary where the batch can change.
3. Remove finished requests at each boundary, and they get their answers immediately while new requests take the freed space (memory) immediately. A new request waits for one iteration, not for a whole batch (Kwon et al., §2.3).
4. For this to work, KV memory must also be taken and returned in small units. Kwon et al., §9, says Orca's iteration-level scheduling and PagedAttention complement each other: frequent joining and leaving makes memory management harder, which makes PagedAttention more important.

::: why
"One iteration = one token per request", so the batch can change between any two iterations. Because it can change, finished requests leave at once and new requests join at once.
:::

## Where it breaks

- **When memory runs short**: preemption happens, as in the 5-block example, and the preempted request pays for recomputation and delay. The vLLM docs advise that if preemption is frequent, you keep `gpu_memory_utilization` at its default or raise it, and lower `max_num_seqs` or `max_num_batched_tokens` to put fewer requests in a batch.
- **Prefill holds up decode**: when a long prompt's prefill occupies an iteration for a long time, other requests' next tokens are delayed meanwhile.
- **Batching requests of different lengths**: putting requests of all different lengths in one batch needs something like kernels that work without padding, or Orca's selective batching.
- **Simplifications in the simulation above**: every iteration is assumed to take the same time, and a prefill goes into one iteration whole. The static side ignores memory. Real iteration times depend on the number of tokens in the batch.

**vLLM today (per its docs on 2026-12-21).** In V1, chunked prefill is on by default where possible. The scheduler batches all pending decode requests first, then adds prefills if the `max_num_batched_tokens` budget has room; a prefill that doesn't fit the budget is split into chunks. The default preemption mode is recomputation (RECOMPUTE). Setting names and defaults change from version to version, so check the docs again.

## Compared with

:::: compare
::: col
**Static batching: a batch at a time**

```python
for batch in batches:
    run_until_all_done(batch)   # waits for the longest request
```

Even requests that finish early hand back their results only when the batch ends. New requests wait for the next batch.
:::
::: col
**Continuous batching: every iteration**

```python
while active or queue:
    admit(queue, active)     # join when there's room
    step_all(active)         # everyone gets one token
    retire_finished(active)  # finished ones answer right away
```

Every round (iteration), finished requests leave and new ones join.
:::
::::

It also resembles CPU scheduling in an operating system. The OS slices CPU time into short pieces, hands them around to many processes, and preempts when needed. Continuous batching adds, removes and preempts requests with one GPU iteration as the unit. The difference: a CPU runs one process per slice, while continuous batching runs every running request together in one forward pass per iteration.

::: fold
**If you know JavaScript**

Static batching looks like awaiting `Promise.all` for each batch: nothing moves on until the slowest promise settles. Continuous batching is like the event loop: each turn takes finished work out and lets new work in.

```js
// static batching: the next batch waits for the whole batch
for (const batch of batches) {
  await Promise.all(batch.map(run));
}

// continuous batching: every turn, retire the finished and admit the new
while (active.length || queue.length) {
  admit(queue, active);
  stepAll(active);
  retireFinished(active);
}
```

One difference: the event loop handles jobs one at a time, while continuous batching handles every running request together in one turn.
:::

## Check yourself

::: check
Under static batching, why does A get its answer at iteration 6 instead of 3?

A and B are one batch, and the batch ends only at iteration 6, when the longest request, B (6 output tokens), finishes. A's result is handed back then, together with B's.
:::

::: check
In the 5-block example, why was C preempted instead of B?

vLLM's policy is first-come-first-serve (FCFS): when blocks run out, the latest arrival is preempted first. C arrived at iteration 2, the latest.
:::

::: check
Without looking, redraw iterations 2 and 3 of continuous batching. Why does only B need a new block at iteration 3?

B's KV grows from 4 tokens to 5 and crosses a block boundary (4). A goes 6 → 7 and C goes 6 → 7, both still inside 2 blocks (8 slots).
:::
