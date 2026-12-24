---
{
  "title": "Ways to Connect Agents Besides MCP",
  "summary": "Function calls, HTTP APIs, A2A, screen control and webhooks: the roads from an agent to the world, compared."
}
---
## Why bother?

To let an agent use your order system, do you have to build an MCP server?

Not necessarily. There are several roads from an agent to the outside world. You can call a function inside your own app, hand over an existing HTTP API along with its description, pass a whole job to another team's agent, or have the model look at a screen and click like a person. Each road differs in **who runs the code, how authentication works, how the agent finds out what it can do, how fast it is, and what can go wrong**.

A wrong pick shows. Clicking through a screen when a perfectly good API exists is slow and breaks easily. Moving a function that only one app uses out into a separate server just adds parts to guard and fix.

## Names first

- **Tool calling (function calling)**: the model emits a block with a tool name and arguments (`tool_use` in the Anthropic API), your app's code runs that function, and the result goes back (`tool_result`). Anthropic's docs call tools that run in your app client tools, and tools that run on Anthropic's side server tools.
- **OpenAPI Specification (OAS)**: a standard document format describing HTTP APIs independently of programming language. It lists addresses, methods, arguments and authentication, and gives each operation a unique name (`operationId`). As of 2026-12-22 the latest edition is 3.2.1 (2026-09-10).
- **GPT Actions**: the feature that let OpenAI's custom GPTs call outside APIs described by an OpenAPI schema. The model used function calling to pick an operation, and authentication was None, API key or OAuth.
- **A2A (Agent2Agent) protocol**: an open protocol for separate agents to find each other and hand over work. An agent publishes its self-introduction, the **Agent Card**, at `/.well-known/agent-card.json`, and work moves in units called **Tasks**. One exchange is a **Message**; an output is an **Artifact**.
- **Computer use and browser automation**: the model looks at screenshots and drives the screen with mouse and keyboard.
- **Webhook**: when something happens, the other service sends an HTTP request to an address you registered earlier. **Workflow tools** such as n8n or Zapier receive webhooks and run a set sequence of steps.
- **SDK integration**: calling a service's own library (SDK), say for payments or messaging, inside your tool function. From the model's side it's just one kind of direct tool calling.

Think of the same "check this order" errand done different ways: ask the colleague next to you (a function), send a memo in the official form (OpenAPI), drop it at a shared service desk (MCP), hand the whole job to someone in another department (A2A), sit down at that department's computer yourself (computer use), or sign up for "tell me when it changes" (a webhook).

## Where we start

- The company system has one core ability: `lookup(order_id)`. Order A-100 is "in transit".
- The user asks the agent: "Where is A-100?"
- We'll connect this single ability to the agent along six roads. What changes from road to road is the **envelope (what is sent)**, **who runs it**, **how it's found**, and **authentication**. What never changes is `lookup` itself.

## Step by step

The rule: **same question, same `lookup`. Swap only the middle box (the way of connecting) and watch what travels.**

::: sketch
```json
{"caption": "One lookup(order_id), six roads: function · OpenAPI · MCP · A2A · screen · webhook", "kind": "frames", "width": 760, "height": 410, "frames": [{"title": "start", "add": [{"id": "agent", "type": "box", "x": 14, "y": 20, "w": 150, "h": 76, "label": "Agent app", "size": 19}, {"id": "aq", "type": "text", "x": 14, "y": 116, "label": "asks: where's A-100?", "tone": "gray", "size": 18}, {"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "way of connecting ?", "size": 19}, {"id": "core", "type": "box", "x": 560, "y": 20, "w": 186, "h": 76, "label": "Company system", "size": 19}, {"id": "cf", "type": "text", "x": 560, "y": 116, "label": "lookup(order_id)", "tone": "gray", "size": 18}, {"id": "cs", "type": "text", "x": 560, "y": 140, "label": "A-100 in transit", "tone": "gray", "size": 18}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "same question: \"Where is A-100?\"", "size": 19}], "note": "On the left is the agent app; on the right, the company system's core ability `lookup(order_id)`. A-100 is **in transit**. We'll handle the same question while swapping only the ==way of connecting== in the middle.", "guess": {"ask": "On the simplest road, a function in your app, what does the model emit?", "choices": ["a tool_use block", "an HTTP request", "a screen click"], "answer": ["a tool_use block"]}}, {"title": "function call", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "function in my app", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1a", "type": "arrow", "x": 89, "y": 168, "x2": 364, "y2": 168, "tone": "red"}, {"id": "r1c", "type": "box", "x": 16, "y": 178, "w": 457, "h": 40, "label": "tool_use · get_order {order_id: A-100}", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 364, "y": 248, "x2": 653, "y2": 248, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 344, "y": 258, "w": 329, "h": 40, "label": "lookup('A-100') → in transit", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "runs in: my app's process", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "found by: tool list written in code", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "auth: keys my app holds", "size": 19}], "note": "The shortest road. The model writes **get_order** and its arguments in a `tool_use` block, and ==your app's code== calls `lookup` right there. The tool list and the keys both live inside your app.", "guess": {"ask": "Doing the same over an HTTP API, what's the request line?", "choices": ["GET /orders/A-100", "tools/call", "SendMessage"], "answer": ["GET /orders/A-100"]}}, {"title": "OpenAPI HTTP API", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "OpenAPI HTTP API", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1c", "type": "box", "x": 36, "y": 178, "w": 382, "h": 40, "label": "GET /orders/A-100 · X-API-Key", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "runs in: the API server", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "found by: the OpenAPI document (getOrder)", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "auth: API key or OAuth, per the document", "size": 19}], "note": "The same job over an HTTP API. Code on the agent's side sends **GET /orders/A-100**; the API server checks the key and the format, then calls `lookup`. ==The OpenAPI document== says what can be called.", "guess": {"ask": "With an MCP server, which request goes out?", "choices": ["tools/call", "GET /orders", "SendMessage"], "answer": ["tools/call"]}}, {"title": "MCP", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "MCP server", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1c", "type": "box", "x": 50, "y": 178, "w": 352, "h": 40, "label": "tools/call · get_order · _meta", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "runs in: the MCP server", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "found by: tools/list", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "auth: OAuth 2.1 token when remote", "size": 19}], "note": "With an MCP server. The `tools/call` request goes in a JSON-RPC envelope with `_meta` on every request. The tool list comes from ==tools/list==, and a remote server authenticates with an OAuth 2.1 token.", "guess": {"ask": "Handing it to another team's agent, what do you send?", "choices": ["function name and args", "a message about the job", "mouse coordinates"], "answer": ["a message about the job"]}}, {"title": "A2A", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "orders team agent (A2A)", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1c", "type": "box", "x": 16, "y": 178, "w": 444, "h": 40, "label": "SendMessage · 'tell me A-100's status'", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "runs in: the other agent, by its own plan", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "found by: its Agent Card (agent-card.json)", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "auth: the card's securitySchemes", "size": 19}], "note": "This time the job goes to ==another agent==, not a function. Send the task as text with A2A's `SendMessage`, and the orders team's agent plans on its own and uses `lookup`. You find it through its Agent Card."}, {"title": "computer use", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "admin web screen", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1c", "type": "box", "x": 16, "y": 178, "w": 484, "h": 40, "label": "screenshot → click search → type 'A-100'", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "runs in: a model watching the screen (own VM)", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "found by: looking at the screen", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "auth: a browser already logged in", "size": 19}], "note": "With no API, the ==admin screen== people use is the last road. The model looks at a screenshot, clicks the search box and types A-100. It attaches to anything, but it's the slowest and can be fooled by text on the screen.", "guess": {"ask": "To be told first when an order changes, who calls whom?", "choices": ["company calls my address", "I call the company", "the model calls a screen"], "answer": ["company calls my address"]}}, {"title": "webhook, workflow", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "workflow (webhook)", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1a", "type": "arrow", "x": 364, "y": 168, "x2": 89, "y2": 168, "tone": "red"}, {"id": "r1c", "type": "box", "x": 16, "y": 178, "w": 443, "h": 40, "label": "POST /hooks/order · signature header", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 653, "y": 248, "x2": 364, "y2": 248, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 339, "y": 258, "w": 339, "h": 40, "label": "event: A-100 status changed", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "runs in: the workflow tool (n8n etc.)", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "found by: my address, registered earlier", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "auth: check signature or header token", "size": 19}], "note": "A webhook ==runs the other way==. When an order's status changes, the company system sends a **POST** to the address you registered earlier; the workflow tool receives it, checks the signature and tells the agent."}, {"title": "summary", "remove": ["r1a", "r1c", "r2a", "r2c"], "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "only the envelope differs", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "unchanged: lookup('A-100') → in transit", "tone": "blue", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "changed: envelope · who runs it · finding · auth", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "how to pick: the table further down", "size": 19}], "note": "All six roads end at the same `lookup` and the same answer (**in transit**). What changed is the ==envelope, who runs it, how it's found and how it's authenticated==. Compare those four to pick a road."}]}
```
:::

The red middle box is this frame's way of connecting, and the red card on top is the envelope sent from the agent's side. The blue card is the same core call every time. The three lines below say who runs it, how it's found and how it's authenticated.

Three of the roads (function, HTTP API, MCP) can be compared directly in code. The envelopes differ, but all of them end up calling the same `lookup`.

```python
import json, re

ORDERS = {"A-100": "in transit"}


def lookup(order_id):
    """The core ability: find an order's status. All three ways end up calling this."""
    return {"order_id": order_id, "status": ORDERS.get(order_id, "none")}


# ① A function inside my app: my code runs the model's tool_use block directly
TOOLS = {"get_order": lookup}
tool_use = {"type": "tool_use", "id": "t1", "name": "get_order", "input": {"order_id": "A-100"}}
one = TOOLS[tool_use["name"]](**tool_use["input"])
print("① function call sent:", tool_use)
print("   got:", one)

# ② HTTP API: check path, arguments and key against an OpenAPI-like description, then call
SPEC = {"/orders/{order_id}": {"get": {"operationId": "getOrder",
        "parameters": [{"name": "order_id", "in": "path", "pattern": r"A-\d{3}"}]}}}


def http_api(request):
    if request["headers"].get("X-API-Key") != "demo-key":
        return {"status": 401}
    for template, ops in SPEC.items():
        m = re.fullmatch(re.sub(r"\{(\w+)\}", r"(?P<\1>[^/]+)", template), request["path"])
        op = ops.get(request["method"].lower()) if m else None
        if op:
            for p in op["parameters"]:
                if not re.fullmatch(p["pattern"], m.group(p["name"])):
                    return {"status": 400, "body": {"error": p["name"] + " has the wrong format"}}
            return {"status": 200, "body": lookup(m.group("order_id"))}
    return {"status": 404}


req = {"method": "GET", "path": "/orders/A-100", "headers": {"X-API-Key": "demo-key"}}
two = http_api(req)
print("② HTTP API sent:", req["method"], req["path"], "+ X-API-Key")
print("   got:", two)
print("   no key:", http_api({**req, "headers": {}}), "/ bad number:", http_api({**req, "path": "/orders/100"}))


# ③ MCP tool: the same job in a JSON-RPC 'tools/call' envelope
def mcp_server(message):
    result = lookup(**message["params"]["arguments"])
    return {"jsonrpc": "2.0", "id": message["id"],
            "result": {"resultType": "complete", "structuredContent": result,
                       "content": [{"type": "text", "text": json.dumps(result, ensure_ascii=False)}]}}


call = {"jsonrpc": "2.0", "id": 7, "method": "tools/call",
        "params": {"name": "get_order", "arguments": {"order_id": "A-100"},
                   "_meta": {"io.modelcontextprotocol/protocolVersion": "2026-07-28",
                             "io.modelcontextprotocol/clientCapabilities": {}}}}
three = mcp_server(call)["result"]["structuredContent"]
print("③ MCP sent:", call["method"], call["params"]["name"], call["params"]["arguments"])
print("   got:", three)
print("All three answers match:", one == two["body"] == three)
```

Output

```text
① function call sent: {'type': 'tool_use', 'id': 't1', 'name': 'get_order', 'input': {'order_id': 'A-100'}}
   got: {'order_id': 'A-100', 'status': 'in transit'}
② HTTP API sent: GET /orders/A-100 + X-API-Key
   got: {'status': 200, 'body': {'order_id': 'A-100', 'status': 'in transit'}}
   no key: {'status': 401} / bad number: {'status': 400, 'body': {'error': 'order_id has the wrong format'}}
③ MCP sent: tools/call get_order {'order_id': 'A-100'}
   got: {'order_id': 'A-100', 'status': 'in transit'}
All three answers match: True
```

All three answers are the same. What changed is the envelope and where the checks happen. The function call ends inside your code, the HTTP API has its server check the key and the format, and MCP adds a JSON-RPC envelope and `_meta`.

## Why it works

1. Whatever the road, the model does the same thing: it writes "do this job with these arguments" as structured text.
2. So anything that can carry that text to real code is a way of connecting. Roads differ only in how they carry it.
3. The more standard the carrier, the easier it is to reuse. An OpenAPI document or an MCP server, built once, serves many apps; a function inside an app serves only that app.
4. The smarter the other side (function → API → agent), the bigger the job you can hand over, and the less control you keep. A task passed over A2A gets planned and handled by the other agent on its own.
5. When there's no standard channel, the screen people use is the last one left. Computer use attaches to anything, but reading screens and clicking makes it slow and easy to fool with text on the screen.

::: why
A way of connecting is a pairing of "envelope shape" and "who opens the envelope". If your own code opens it, it's fast and easy to control; if another agent or a screen opens it, you can do more, but there's more to check.
:::

## Where it breaks

- **GPT Actions have faded out.** According to OpenAI's help center, the standard retirement date for custom GPTs was 2026-12-11 (it can differ per account or workspace), and custom actions don't carry over to plugins. OpenAI's docs suggest defining a tool on an MCP server when no existing app does the job. OpenAPI itself is still the standard for describing HTTP APIs, but there's no reason to pick "attach it as a GPT Action" for new work.
- **With OpenAPI tools, the description is the prompt.** The model reads operation names and descriptions to decide what to call. Hand it a huge API with hundreds of operations and it gets confused. Expose only the operations you need, and run write operations only after a person approves.
- **A2A hands over a job, not a function.** How the other agent handles it is up to that agent. The client learns the authentication method from the Agent Card's `securitySchemes`, obtains credentials separately (out of band), and sends them in headers on every request. The server MUST authenticate every request, and production deployments MUST use encrypted communication (HTTPS). Also budget for tasks that run long or come back asking for input (`INPUT_REQUIRED`) or authentication (`AUTH_REQUIRED`) midway.
- **Computer use is the last resort.** Anthropic's docs say to run it in a dedicated virtual machine or container with minimal privileges, keep sensitive data such as login details away from the model, allow internet access only to an allowlist of domains, and have a person confirm consequential actions such as payments or agreeing to terms. They also warn that instructions on web pages or in images can override yours.
- **Webhooks can arrive twice, and anyone can send one.** Make handling idempotent so a repeated notice is processed once, and verify the sender. n8n's Webhook node, too, offers choices such as Basic, Header and JWT authentication.
- **Calling an SDK directly keeps the secret in your process.** The API key sits right next to the agent, so check arguments inside the function so the model can't be talked into a wrong call by text it read (prompt injection).

## Compared with

| Way | Who runs the code | Authentication | Finding what it can do | Latency | Big risk | Good fit |
|---|---|---|---|---|---|---|
| Direct function / SDK | Your app's process | Keys your app holds | Tool list written in code | Shortest: same process | Keys sit beside the agent | A feature only one app uses |
| OpenAPI HTTP API | The API server | API key, OAuth or whatever the document says | The OpenAPI document | One network round trip | Exposing a big API wholesale | An API and its document already exist |
| MCP | The MCP server | OAuth 2.1 token when remote | `tools/list` | Network round trip (between processes when local) | Poisoned tool descriptions, too much power | Many AI apps sharing the same tools |
| A2A | The other agent | The Agent Card's `securitySchemes` | The Agent Card | Includes the other agent's thinking time | Plans outside your control | Handing work to another team's or company's agent |
| Computer use | A model watching the screen + your VM | A screen already logged in | Only by looking at the screen | Longest: a screenshot per step | Instructions on screen, misclicks | Old systems with no API |
| Webhook / workflow | The workflow tool | Signatures, header tokens | An address registered in advance | Right when something happens | Duplicate or forged notices | Things that come the other way, like "tell me when it changes" |

The latency column is a rough order that follows from the structure, not a measurement.

:::: compare
::: col
**MCP: agent ↔ tools**

The AAIF blog describes MCP as standardizing how agents connect to and interact with tools, data sources, applications and services. The other side is a tool that takes set inputs and does a set job.
:::
::: col
**A2A: agent ↔ agent**

The same blog describes A2A as an agent-to-agent interoperability layer that standardizes how independent agents discover one another. The other side is a peer with its own tools and judgment. Google has called A2A a complement to MCP since announcing it in April 2025.
:::
::::

A bit of A2A history. Google announced it in April 2025 and donated it to the Linux Foundation in June 2025. Version 1.0, the first stable specification, shipped in March 2026, and on August 17, 2026 it was announced as joining the Agentic AI Foundation (AAIF), the same home as MCP, as a hosted project. The 1.0 spec defines three bindings (JSON-RPC, gRPC and HTTP+JSON/REST) and names operations like `SendMessage` and `GetTask`.

::: fold
**If you know JavaScript**

① is calling a function in the same file, ② is `fetch("/orders/A-100", { headers: { "X-API-Key": … } })`, and ③ is a POST with a JSON-RPC object in the `fetch` body. A webhook runs the other way: you open a route like `app.post("/hooks/order", …)` on an Express-style server and wait for the other side to call it.
:::

## Check yourself

::: check
Your internal payments API already has an OpenAPI document, and three internal AI apps need the same payment lookup. Which road fits? And if only one app needs it?

With three apps sharing it, wrapping it in an MCP server or giving the OpenAPI document as tools makes reuse easy. If only one app uses it, a single function in that app that calls the SDK or HTTP is enough.
:::

::: check
Which way sends "a message describing the job" instead of "a function name and arguments", and what's the price?

A2A. The other agent plans and handles it on its own, so you can hand over big jobs, but the process is out of your control. You learn how to authenticate from the other agent's Agent Card `securitySchemes`.
:::

::: check
The order system has no API, only an old admin web page. Which way do you use, and what do you watch out for?

Computer use (browser automation). Run it in a dedicated virtual machine with minimal privileges, keep sensitive account details from it, allow only listed domains, and have a person confirm consequential clicks. Watch that text on the screen doesn't act like instructions.
:::

::: check
Rebuild it without looking: keep the code's `lookup` as is and design, in words, a fourth road using a webhook. Who calls whom?

The direction flips. When an order's status changes, the order system notifies an address you registered earlier (say `POST /hooks/order`). Your side verifies the sender, processes a repeated notice only once, and wakes the agent to tell the user if needed.
:::
