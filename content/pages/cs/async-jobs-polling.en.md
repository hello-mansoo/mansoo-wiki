---
{
  "title": "Background Jobs and Progress Polling",
  "summary": "For slow work, hand back a job number first, let a worker do the work behind the scenes, and ask about progress."
}
---
## Why bother?

Running 300 tests takes 10 minutes. Should the person who pressed the button stare at "just a moment…" for 10 minutes while the connection stays open?

That rarely works. Servers in the middle cut quiet connections. NGINX, for example, closes the connection by default if nothing arrives from the server behind it for 60 seconds while it's reading the response (`proxy_read_timeout`). Clients have their own timeouts, and people close tabs. Send the request again after a cut and the 10-minute job might start twice.

So the work is split in two. **Accept right away and hand back a job number. Do the work somewhere else, and let the client use that number to ask about progress.** This page walks through that flow, and also what you must never put into a job.

## Names first

- **Synchronous processing**: finishing the work inside the connection the request came in on, then answering.
- **Asynchronous job (background job)**: only accepting the request now, and doing the work later somewhere else.
- **Task queue**: a mechanism that hands work out to threads or machines. Per the Celery docs, the unit of work that goes into the queue is called a task, and dedicated worker processes keep watching the queue for new work.
- **Broker**: a server that holds messages between senders and workers and delivers them. RabbitMQ and Redis are the usual ones. To start a task, the client adds a message to the queue, and the broker delivers that message to a worker.
- **Worker**: a process that takes tasks off the queue and actually runs them.
- **Result backend**: where a task's state and result are written down. If you want to track state or need the return value, it has to be stored somewhere so you can read it later.
- **Job ID**: the name tag every job gets. You quote it when you ask about progress.
- **202 Accepted**: the HTTP status code that means "accepted for processing, but not finished" (RFC 9110 §15.3.3). The spec calls this response intentionally "noncommittal" and says its purpose is to let a server accept work without the client's connection having to stay open until the work is done. The response body ought to describe the current status and point to (or embed) a status monitor.
- **Polling and the status endpoint**: polling is the client asking "done yet?" at intervals; the status endpoint is the address that answers.
- **The `Location` and `Retry-After` headers**: RFC 9110 gives the first a meaning in 201 and 3xx responses, and the second in 503 and 3xx responses. Putting the status address and the seconds to wait before the next poll into a 202 response is a convention recommended in places such as the Azure pattern guide.
- **Webhooks and SSE (Server-Sent Events)**: ways for the server to tell you first, instead of you asking. A webhook sends a request to the other side's address when the work is done; SSE keeps streaming one-way updates from the server to the browser.

Well-known tools are Celery and RQ (Redis Queue) for Python, and BullMQ for Node.js. All three have the same shape: put a job into a broker (often Redis) and let a worker take it out and run it.

Picture **a dry cleaner**. You drop off your clothes, get a numbered ticket (the job ID) and leave right away. Your basket goes into a row on the shelf (the broker), and staff in the back room (workers) take baskets one by one and wash them. The ledger at the counter (the job record) says "washing" or "ironing" next to each number. You can call and ask "is it done?" (polling), or get a text when it's ready (a webhook). But if you leave your house key in a pocket, the key goes up on the shelf with the basket. That last sentence is this page's security point.

## Where we start

There's a test service. When the client (a test tool) sends `POST /runs` on behalf of user **mina**, the service runs three tests.

| What | Starting value |
|---|---|
| The line in the broker | empty |
| Job records | none |
| Worker | idle |
| Vault (credential store) | mina's token `tok-mina-123` (a fake value) |
| Work to do | tests t1, t2, t3; t2 is set to hit a temporary error once |
| Client | asks about progress every second, as the `Retry-After` header says |

Instead of real threads, we imitate time: every second the worker takes one step and the client asks once. So the result is the same every run.

## Step by step

The rules:

1. The API server creates a job record, puts a message in line and answers 202 **right away**. The message carries only the job ID and the user's name.
2. When its hands are empty, the worker takes the message at the front of the line, and **only then** fetches the credential from the vault.
3. The worker does one test per second. On a temporary error it puts the same message back in line; when it takes the job again, it skips tests already done.

::: sketch
```json
{"caption": "Accept with 202, poll each second while a worker steps through the job; a token argument stays in the broker", "kind": "frames", "width": 900, "height": 510, "frames": [{"title": "start", "add": [{"id": "client", "type": "box", "x": 20, "y": 30, "w": 180, "h": 56, "label": "client", "size": 19}, {"id": "api", "type": "box", "x": 340, "y": 30, "w": 200, "h": 56, "label": "API server", "size": 19}, {"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "worker: idle", "size": 19}, {"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "vault: mina's token", "size": 19}, {"id": "record", "type": "box", "x": 330, "y": 100, "w": 264, "h": 190}, {"id": "rec_t", "type": "text", "x": 344, "y": 124, "label": "job record", "size": 19}, {"id": "log_t", "type": "text", "x": 20, "y": 116, "label": "answers the client got", "size": 18}, {"id": "q_t", "type": "text", "x": 20, "y": 336, "label": "the line in the broker (queue)", "size": 18}, {"id": "queue", "type": "box", "x": 20, "y": 352, "w": 860, "h": 56}, {"id": "rec0", "type": "text", "x": 344, "y": 164, "label": "(none yet)", "size": 18}, {"id": "q0", "type": "text", "x": 34, "y": 380, "label": "(empty)", "size": 18}], "note": "The client wants to hand over 3 tests (t1, t2, t3) on mina's behalf. The line is empty, the worker is idle, and mina's token lives ==only in the vault==.", "guess": {"ask": "When does the API server answer?", "choices": ["after all tests run", "at once, a job ID only"], "answer": ["at once, a job ID only"]}}, {"title": "t=0 accepted", "add": [{"id": "api", "type": "box", "x": 340, "y": 30, "w": 200, "h": 56, "label": "API server", "size": 19, "tone": "red"}, {"id": "call", "type": "arrow", "x": 200, "y": 58, "x2": 340, "y2": 58, "label": "POST /runs", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 state: queued", "size": 18, "tone": "red"}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "progress: 0/3", "size": 18, "tone": "red"}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "done: none", "size": 18, "tone": "red"}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "tries: 0", "size": 18, "tone": "red"}, {"id": "p0", "type": "text", "x": 20, "y": 146, "label": "t=0 → 202 /runs/job-1", "size": 18, "tone": "red"}, {"id": "q0", "type": "box", "x": 32, "y": 360, "w": 412, "h": 40, "label": "{\"job\": \"job-1\", \"user\": \"mina\"}", "size": 18, "tone": "red", "fill": "hachure"}], "note": "The API server creates a job record (**job-1**, queued), puts the message `{\"job\": \"job-1\", \"user\": \"mina\"}` in line and answers ==right away== with **202**. The Location header is where to poll; Retry-After says 1 second. The message carries the user's name, not a token.", "guess": {"ask": "Polling one second later, what status code comes back?", "choices": ["200", "202", "404"], "answer": ["200"]}}, {"title": "t=1 taken", "add": [{"id": "api", "type": "box", "x": 340, "y": 30, "w": 200, "h": 56, "label": "API server", "size": 19}, {"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "worker: holds job-1", "size": 19, "tone": "red"}, {"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "vault: mina's token", "size": 19, "tone": "red"}, {"id": "call", "type": "arrow", "x": 200, "y": 58, "x2": 340, "y2": 58, "label": "GET poll", "size": 18, "tone": "red"}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "try 1 starts", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 state: started", "size": 18, "tone": "red"}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "progress: 0/3", "size": 18}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "done: none", "size": 18}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "tries: 1", "size": 18, "tone": "red"}, {"id": "p0", "type": "text", "x": 20, "y": 146, "label": "t=0 → 202 /runs/job-1", "size": 18}, {"id": "p1", "type": "text", "x": 20, "y": 172, "label": "t=1 → 200 started 0/3", "size": 18, "tone": "red"}, {"id": "q0", "type": "text", "x": 34, "y": 380, "label": "(empty)", "size": 18}], "note": "The worker takes the message from the line (**try 1**). It fetches the token ==from the vault now==. The client polls and gets **200** with `started 0/3`. The work isn't done, but the poll itself succeeded, so it's 200."}, {"title": "t=2 t1", "add": [{"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "vault: mina's token", "size": 19}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "t1 passed", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 state: started", "size": 18}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "progress: 1/3", "size": 18, "tone": "red"}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "done: t1", "size": 18, "tone": "red"}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "tries: 1", "size": 18}, {"id": "p1", "type": "text", "x": 20, "y": 172, "label": "t=1 → 200 started 0/3", "size": 18}, {"id": "p2", "type": "text", "x": 20, "y": 198, "label": "t=2 → 200 started 1/3", "size": 18, "tone": "red"}], "note": "The worker finished t1. Progress is now **1/3**."}, {"title": "t=3 temporary error", "add": [{"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "worker: idle", "size": 19, "tone": "red"}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "t2 error, back in line", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 state: retry", "size": 18, "tone": "red"}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "progress: 1/3", "size": 18}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "done: t1", "size": 18}, {"id": "p2", "type": "text", "x": 20, "y": 198, "label": "t=2 → 200 started 1/3", "size": 18}, {"id": "p3", "type": "text", "x": 20, "y": 224, "label": "t=3 → 200 retry 1/3", "size": 18, "tone": "red"}, {"id": "q0", "type": "box", "x": 32, "y": 360, "w": 412, "h": 40, "label": "{\"job\": \"job-1\", \"user\": \"mina\"}", "size": 18, "tone": "red", "fill": "hachure"}], "note": "t2 hit a temporary error. The worker puts ==the same message== back in line under the same job ID and empties its hands. The state is **retry**.", "guess": {"ask": "Will the worker run t1 again when it retakes the job?", "choices": ["runs it again", "skips it"], "answer": ["skips it"]}}, {"title": "t=4 taken again", "add": [{"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "worker: holds job-1", "size": 19, "tone": "red"}, {"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "vault: mina's token", "size": 19, "tone": "red"}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "try 2 starts, skips t1", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 state: started", "size": 18, "tone": "red"}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "tries: 2", "size": 18, "tone": "red"}, {"id": "p3", "type": "text", "x": 20, "y": 224, "label": "t=3 → 200 retry 1/3", "size": 18}, {"id": "p4", "type": "text", "x": 20, "y": 250, "label": "t=4 → 200 started 1/3", "size": 18, "tone": "red"}, {"id": "q0", "type": "text", "x": 34, "y": 380, "label": "(empty)", "size": 18}], "note": "The worker takes the same message again (**try 2**). The job record says t1 is done, so it ==skips it==. It fetches the token from the vault again too."}, {"title": "t=5 t2", "add": [{"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "vault: mina's token", "size": 19}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "t2 passed", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 state: started", "size": 18}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "progress: 2/3", "size": 18, "tone": "red"}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "done: t1·t2", "size": 18, "tone": "red"}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "tries: 2", "size": 18}, {"id": "p4", "type": "text", "x": 20, "y": 250, "label": "t=4 → 200 started 1/3", "size": 18}, {"id": "p5", "type": "text", "x": 20, "y": 276, "label": "t=5 → 200 started 2/3", "size": 18, "tone": "red"}], "note": "t2 passed. Progress is **2/3**."}, {"title": "t=6 done", "add": [{"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "worker: idle", "size": 19, "tone": "red"}, {"id": "call", "type": "arrow", "x": 200, "y": 58, "x2": 340, "y2": 58, "label": "GET poll", "size": 18, "tone": "blue"}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "t3 passed", "size": 18, "tone": "blue"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 state: success", "size": 18, "tone": "blue"}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "progress: 3/3", "size": 18, "tone": "blue"}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "done: t1·t2·t3", "size": 18, "tone": "blue"}, {"id": "p5", "type": "text", "x": 20, "y": 276, "label": "t=5 → 200 started 2/3", "size": 18}, {"id": "p6", "type": "text", "x": 20, "y": 302, "label": "t=6 → 200 success 3/3", "size": 18, "tone": "blue"}], "note": "t3 passed too, so the state is ==success 3/3==. The client sees it's done and stops polling. There were 2 tries, yet each test ran once.", "guess": {"ask": "A token is a job argument, masked only in logs. The message in the broker?", "choices": ["masked too", "still has it"], "answer": ["still has it"]}}, {"title": "what not to do", "remove": ["call", "did"], "add": [{"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "worker: idle", "size": 19}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 state: success", "size": 18}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "progress: 3/3", "size": 18}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "done: t1·t2·t3", "size": 18}, {"id": "p6", "type": "text", "x": 20, "y": 302, "label": "t=6 → 200 success 3/3", "size": 18}, {"id": "q0", "type": "box", "x": 32, "y": 360, "w": 712, "h": 40, "label": "{\"job\": \"job-2\", \"user\": \"mina\", \"token\": \"tok-mina-123\"}", "size": 18, "tone": "red", "fill": "hachure"}, {"id": "s_log", "type": "text", "x": 20, "y": 448, "label": "masked log: {\"job\": \"job-2\", \"user\": \"mina\", \"token\": \"***\"}", "size": 18}, {"id": "s_q", "type": "text", "x": 20, "y": 480, "label": "the message in the broker still has the token", "size": 18, "tone": "red"}], "note": "Now the mistake on purpose. Put the token in the arguments and it's stored in the broker with the message. The log masks it as `***`, but ==the message in the broker still has the token==. The Celery docs warn that anyone who can read task messages from the broker can still reach sensitive information."}]}
```
:::

The top row is the client, the API server and the worker. The text on the left is what the client got back, the middle box is the job record, and the band at the bottom is the line in the broker. Red marks what changed in this step.

Here's the same thing in code.

```python
import json
from collections import deque

broker = deque()                    # the line in the broker: messages are stored as JSON text
jobs = {}                           # job records: job ID → state and progress
VAULT = {"mina": "tok-mina-123"}    # the credential vault (a fake token)
TESTS = ["t1", "t2", "t3"]
FLAKY = {"t2"}                      # t2 hits a temporary error the first time
hand = {"job": None, "msg": None}   # the job the worker is holding

def post_runs(user):                # API server: accepts and answers right away
    job_id = f"job-{len(jobs) + 1}"
    jobs[job_id] = {"state": "queued", "done": [], "tries": 0}
    broker.append(json.dumps({"job": job_id, "user": user}))   # the user's name, not a token
    return 202, {"Location": f"/runs/{job_id}", "Retry-After": "1"}

def get_run(job_id):                # the progress endpoint
    job = jobs.get(job_id)
    if job is None:
        return 404, "no such job"
    return 200, f"{job['state']} {len(job['done'])}/{len(TESTS)}"

def worker_step():                  # the worker does one step
    if hand["job"] is None:         # hands empty: take one message from the line
        if not broker:
            return "idle"
        hand["msg"] = broker.popleft()
        msg = json.loads(hand["msg"])
        job = jobs[msg["job"]]
        job["state"], job["tries"] = "started", job["tries"] + 1
        hand["job"], hand["token"] = msg["job"], VAULT[msg["user"]]   # fetch the token now
        skip = f", skips {'·'.join(job['done'])}" if job["done"] else ""
        return f"takes {msg['job']} (try {job['tries']}){skip}, token from the vault"
    job = jobs[hand["job"]]
    test = next(t for t in TESTS if t not in job["done"])      # only tests not done yet
    if test in FLAKY:
        FLAKY.discard(test)
        job["state"] = "retry"
        broker.append(hand["msg"])                  # same message, same job ID, back in line
        hand["job"] = None
        return f"{test} temporary error → back in line"
    job["done"].append(test)
    if len(job["done"]) == len(TESTS):
        job["state"], hand["job"] = "success", None
    return f"{test} passed"

code, head = post_runs("mina")
print(f"t=0 POST /runs → {code} {head}")
job_id = head["Location"].split("/")[-1]
t = 0
while True:                         # the client waits Retry-After (1) and asks again
    t += 1
    did = worker_step()
    code, body = get_run(job_id)
    print(f"t={t} worker: {did} | poll → {code} {body}")
    if body.startswith(("success", "failure")):
        break
print("poll an unknown ID →", *get_run("job-9"))

# What not to do: a token passed as an argument is stored in the broker with the message
bad = json.dumps({"job": "job-2", "user": "mina", "token": VAULT["mina"]})
broker.append(bad)
print("masked log:", bad.replace(VAULT["mina"], "***"))
print("in the broker:", broker[-1])
```

Output

```text
t=0 POST /runs → 202 {'Location': '/runs/job-1', 'Retry-After': '1'}
t=1 worker: takes job-1 (try 1), token from the vault | poll → 200 started 0/3
t=2 worker: t1 passed | poll → 200 started 1/3
t=3 worker: t2 temporary error → back in line | poll → 200 retry 1/3
t=4 worker: takes job-1 (try 2), skips t1, token from the vault | poll → 200 started 1/3
t=5 worker: t2 passed | poll → 200 started 2/3
t=6 worker: t3 passed | poll → 200 success 3/3
poll an unknown ID → 404 no such job
masked log: {"job": "job-2", "user": "mina", "token": "***"}
in the broker: {"job": "job-2", "user": "mina", "token": "tok-mina-123"}
```

Accepting (t=0) finished before a single test ran. Every poll answers 200 even while the work is unfinished, with the state and progress in the body: the shape the Azure Asynchronous Request-Reply pattern recommends. The worker that retook the job at t=4 skipped t1, so even though the job ran twice, each test ran once. The last two lines show that masking the log leaves the message in the broker untouched.

## Why it works

1. **The longer a connection is held, the likelier it breaks.** Every middle server and client has a timeout, so slow work doesn't belong inside one request.
2. **So accepting and doing are split.** RFC 9110's 202 response exists for exactly this: handing work to another process, such as a batch job run once a day, without holding the connection.
3. **A broker in between lets each side move on its own.** The API server only accepts, so it answers fast, and the number of workers grows or shrinks with the workload. Per the Celery docs, a message isn't removed from the queue until a worker acknowledges it, and if a worker dies the message is redelivered to another worker.
4. **Since it can be redelivered, running twice must be harmless.** The Celery docs say task functions should ideally be idempotent: called several times with the same arguments, they cause no unintended effects. The worker above skipping finished tests is an example.
5. **A message is stored data.** The arguments you pass when you call a task go into the message, are stored in the broker and are delivered to a worker. So don't put secrets in; put only name tags (a user name, a connection number). The worker fetches the real credential from the vault when it starts.
6. **The asking side keeps to the interval.** Polling is simple but wastes trips. So the server states the interval in a `Retry-After` header, and when there's an address to call, it may notify by webhook or SSE instead.

::: why
"Accept now, do later" avoids timeouts, and "sending the same message again is harmless" survives worker failures. The price is that messages are stored, so a message carries a name tag, never a secret.
:::

## Where it breaks

- **Never pass secrets as task arguments.** Pass a user's access token as an argument and it's stored in the broker with the message. Celery lets you change only how arguments look in logs and monitoring (the `argsrepr` and `kwargsrepr` options) and warns: "Sensitive information will still be accessible to anyone able to read your task message from the broker, or otherwise able intercept it." It suggests encrypting the message, or keeping the real value in a secure store and fetching it inside the task. **Masking the log doesn't remove it from the queue.**
- **The broker isn't the only place it's stored.** RQ stores all job information in Redis, and `job.args` gives the arguments back; failed jobs are kept for 1 year by default. In Celery, turning on `result_extended` (off by default) writes the arguments to the result backend too. And every retry puts the same message back in line.
- **A token can expire while it waits.** With a long line, a job may run minutes or hours later. The right credential is the one fetched from the vault when the job runs, not the one captured when it was accepted.
- **Avoid the pickle serializer.** Celery's default serializer has been JSON since 4.0. Its docs say pickle is inherently insecure and should be avoided whenever clients are untrusted.
- **An unknown ID can look "pending".** Celery treats any task ID it doesn't know as PENDING. Mistype the ID and you'd wait forever. Keep your own job records, as the code above does, and you can answer 404.
- **Decide when to acknowledge.** By default Celery acknowledges just before running, so a task already started is not run again if the worker dies mid-way. The `acks_late` option acknowledges afterwards so it can run again, which means the task must be idempotent.
- **Results have a lifetime.** Celery results expire after 1 day by default (`result_expires`), and RQ results are deleted after 500 seconds (`result_ttl`). Poll late and there may be nothing left, so set a retention period and tell clients.
- **The same submission can arrive twice.** If the acceptance response is lost, the client sends again. The Azure pattern suggests recognizing repeats with an `Idempotency-Key` header and returning the existing status address instead of starting a new job.
- **Don't queue before the database write is committed.** As in the Celery docs' example, a worker that starts before the transaction commits looks for a record that doesn't exist yet.
- **Use 303 to send clients to the result.** The Azure pattern notes that a 302 response doesn't guarantee a method change, so a POST could be repeated. For cancelling, it suggests a DELETE request on the status address.

## Compared with

:::: compare
::: col
**Polling**

The client asks the status address at intervals. It works even when the client has no address to be called back on, like a browser behind a firewall. On the other hand, many trips are wasted and the result arrives late.
:::
::: col
**Being told (webhooks, SSE)**

The server speaks first when it's done. It's fast and wastes no trips. On the other hand, a webhook needs a receiving address and signature checks, and SSE needs an open connection.
:::
::::

Each tool names its states a little differently. These are only names that appear in each document's list of states; a dash (—) means the list has no such name.

| Meaning | Celery | RQ | BullMQ | Azure pattern example |
|---|---|---|---|---|
| waiting in line | PENDING | queued | wait | Pending |
| running | STARTED (not reported by default) | started | active | Running |
| done, success | SUCCESS | finished | completed | Succeeded |
| done, failure | FAILURE | failed | failed | Failed |
| cancelled | REVOKED | canceled | — | Canceled |

Celery also has a RETRY state for a task waiting to be retried. In BullMQ, a worker reports progress with `job.updateProgress`, and others receive it as a `progress` event. The tools also compute retry delays for you: BullMQ's exponential backoff waits `2 ^ (attempts - 1) × delay` milliseconds.

Batch jobs that run at fixed times (cron) are worth comparing too. With cron, the clock starts the work; with a task queue, a request does. Neither holds a connection open.

::: fold
**If you know JavaScript**

It shares a name with the event loop's task queue, but it's different. The event loop's queue lives in one process's memory and disappears with the process. A task queue is stored in a broker, and workers in other processes or on other machines take from it. In Node.js, BullMQ does this on top of Redis. On the browser side, polling usually looks like this. The `getRun` function below is a fake whose progress moves one step each time it's called.

```javascript
const answers = ["started 0/3", "started 1/3", "retry 1/3", "started 1/3", "started 2/3", "success 3/3"];
let calls = 0;
const getRun = async () => ({ status: 200, body: answers[Math.min(calls++, answers.length - 1)] });

async function pollUntilDone(retryAfterMs) {
  for (let i = 1; ; i++) {
    const { body } = await getRun();
    console.log(`poll ${i}: ${body}`);
    if (body.startsWith("success") || body.startsWith("failure")) return body;
    await new Promise((r) => setTimeout(r, retryAfterMs)); // wait as long as Retry-After says
  }
}

await pollUntilDone(10);
```

Output

```text
poll 1: started 0/3
poll 2: started 1/3
poll 3: retry 1/3
poll 4: started 1/3
poll 5: started 2/3
poll 6: success 3/3
```
:::

## Check yourself

::: check
Why does an API server that receives slow work answer 202 rather than 200? Explain in your own words.

200 means the requested work is done. 202 means "received, still being processed", so the server can answer at once with a job number and a place to check status, without holding the connection. The worker does the work afterwards.
:::

::: check
When creating a job, you passed the user's access token as an argument and masked it as `***` in the logs. What's wrong, and what should you pass instead?

The arguments are stored in the broker with the message, and retries or failed-job retention can keep them even longer. Masking the log leaves the message in the broker untouched. The token may also expire before the job runs. Pass only a name tag such as a user name or connection number, and have the worker fetch the credential from the vault when it starts.
:::

::: check
Rebuild it without looking: a job with two tests (t1, t2) where t1 hits a temporary error once. Follow the rules above one second at a time. How do the job record's state and progress change each second?

t=0 queued 0/2 → t=1 taken, started 0/2 → t=2 t1 temporary error, retry 0/2 (the message goes back in line) → t=3 taken again, started 0/2 → t=4 t1 passes, started 1/2 → t=5 t2 passes, success 2/2.
:::

::: check
With Celery's default settings, a worker loses power in the middle of a task. Will the task run again? What changes with the `acks_late` option, and what must you then take care of?

By default the message is acknowledged just before running, so a task that already started doesn't run again. With `acks_late`, acknowledgment comes after the task finishes, so another worker can run it again. The task must then be idempotent, so that running twice gives the same result.
:::
