---
{
  "title": "Putting an MCP server in front of internal systems",
  "summary": "Leave the internal API as it is and stand an MCP server in front of it, with one hand-written handler per tool."
}
---
## Why bother?

To let an AI agent use your company's order system, do you have to rebuild that system from scratch?

No. MCP (Model Context Protocol) is the open standard for connecting AI apps to outside systems. You leave the order system and its API (the set of addresses other programs call) as they are and stand **one MCP-speaking counter in front of them**. But once you start, the questions pile up. Does the counter go inside the system or run on its own? When a request comes in, is it passed along to the back automatically? If the backend changes, does the counter have to change too?

Get these wrong and it shows. A counter that forwards whatever it receives lets the agent reach every address and every field of the internal API. Customers' phone numbers flow to the model, and every renamed backend field breaks the agent.

How the messages travel is covered on the MCP page; tokens and locking the door are on the Building MCP Servers: Auth and Security page. This page looks at what sits between them: **what happens inside the server**.

## Names first

- **Host and client**: the AI app a person uses (the agent app) is the host. The part inside it that handles the connection to one server is the client. This is the side that sends requests.
- **MCP server**: the side that offers tools and answers requests. Whatever wraps the order system is the server. The agent app does not become the server.
- **Upstream API**: the spec's name for the existing API the MCP server calls behind it. This page also calls it the **backend**.
- **Handler**: the function that runs when one tool is called. In the official Python SDK it is an ordinary function marked with `@mcp.tool()`.
- **Tool contract**: this page's name for a tool's name, input shape (`inputSchema`) and result shape taken together. It is not a spec term.
- **Reverse proxy**: a relay server that passes the requests it receives on to a server behind it.
- **Adapter**: a part that turns something that already exists, but has the wrong shape, into the shape the caller expects.
- **Service account**: an account used by a program under its own name, not by a person.
- **InputRequiredResult**: an answer in which the server writes "I need this as well". The client fills it in and sends the same request again. The spec calls this pattern Multi Round-Trip Requests (MRTR).

Think of the MCP server as a **bank counter**. The customer (the agent) can't walk into the vault (the backend). The clerk takes only the listed kinds of business (tools), checks the form, goes to the vault with their own badge, hands over only what is needed, and writes it in the ledger. "Just open the vault for me" is not on the list.

## Where we start

First decide where the counter goes. There are three places.

::: sketch
```json
{"caption": "Three places for the boundary: inside the system, in front of it, or a function in the app with no MCP", "kind": "frames", "width": 760, "height": 290, "frames": [{"title": "A. inside the system", "add": [{"id": "agent", "type": "box", "x": 14, "y": 40, "w": 200, "h": 160}, {"id": "agentT", "type": "text", "x": 26, "y": 62, "label": "Agent app", "size": 18}, {"id": "inner", "type": "box", "x": 26, "y": 96, "w": 176, "h": 44, "label": "MCP client", "size": 19}, {"id": "sys", "type": "box", "x": 380, "y": 40, "w": 366, "h": 160}, {"id": "sysT", "type": "text", "x": 392, "y": 62, "label": "Order system", "size": 18}, {"id": "sysMcp", "type": "box", "x": 396, "y": 82, "w": 334, "h": 44, "label": "MCP endpoint /mcp", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "sysApi", "type": "box", "x": 396, "y": 140, "w": 334, "h": 44, "label": "API · DB", "size": 19}, {"id": "a1", "type": "arrow", "x": 214, "y": 104, "x2": 396, "y2": 104, "tone": "blue", "label": "MCP"}, {"id": "foot", "type": "text", "x": 24, "y": 246, "label": "MCP server = one route inside the order system", "size": 19}], "note": "(A) Open one more route, an ==MCP endpoint==, inside the order system. The client inside the agent app sends its MCP requests there. The server is the order system itself.", "guess": {"ask": "To leave the order system's code alone, where does the MCP server go?", "choices": ["in front, on its own", "inside the system", "inside the model"], "answer": ["in front, on its own"]}}, {"title": "B. in front of it", "remove": ["sysMcp"], "add": [{"id": "sys", "type": "box", "x": 556, "y": 40, "w": 190, "h": 160}, {"id": "sysT", "type": "text", "x": 568, "y": 62, "label": "Order system", "size": 18}, {"id": "sysApi", "type": "box", "x": 568, "y": 96, "w": 166, "h": 44, "label": "API · DB", "size": 19}, {"id": "mid", "type": "box", "x": 290, "y": 82, "w": 190, "h": 72, "label": "thin MCP server", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a1", "type": "arrow", "x": 214, "y": 118, "x2": 290, "y2": 118, "tone": "blue", "label": "MCP"}, {"id": "a2", "type": "arrow", "x": 480, "y": 118, "x2": 556, "y2": 118, "label": "API"}, {"id": "foot", "type": "text", "x": 24, "y": 246, "label": "the MCP server stands between; the order system is untouched", "size": 19}], "note": "(B) Stand a ==thin MCP server== in front of the order system. It speaks MCP to the agent and the existing API to the order system, which never needs to learn MCP.", "guess": {"ask": "If only one app needs it, where can the function live without MCP?", "choices": ["inside the agent app", "inside the order DB", "the user's browser"], "answer": ["inside the agent app"]}}, {"title": "C. a function in the app", "remove": ["mid", "a1"], "add": [{"id": "inner", "type": "box", "x": 26, "y": 96, "w": 176, "h": 44, "label": "get_order()", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "a2", "type": "arrow", "x": 214, "y": 118, "x2": 556, "y2": 118, "label": "existing API"}, {"id": "foot", "type": "text", "x": 24, "y": 246, "label": "no MCP server here: this is plain tool calling", "size": 19}], "note": "(C) Put the **function** that calls the order API inside the agent app. There is no MCP client and no MCP server. This isn't MCP; it's tool calling."}]}
```
:::

| Place | Fits when | What it costs |
|---|---|---|
| (A) An MCP endpoint (an address that takes requests) inside the existing system | the system's own team will own the tools too, and wants a single deployment | you change the system's code, and every tool change redeploys the system |
| (B) A thin MCP server standing in front | you can't touch the system, another team builds it, or it bundles several systems | one more server to run, one more hop per call, and backend changes to keep up with |
| (C) A function inside the agent app | only that one app needs it | another app has to wire it up again. This is tool calling, not MCP |

(A) is a real option. The official Python SDK docs have a page on adding an MCP server to an existing web app under the `/mcp` path. The "fits when" and "what it costs" columns are my own reasoning, not something the spec lays down.

"Does it run separately?" depends on the transport. With stdio the host launches the server program itself; with Streamable HTTP the server is already running somewhere on the network.

This page takes (B).

| Who | What they hold at the start |
|---|---|
| Host app (client) | User u1's token. It is for this MCP server only, and its scope (what the token allows) is `orders:read`. The call the model picked is `get_order` with `order_id: A-100` |
| MCP server | One tool, `get_order`, and its handler. Its own key, `svc-key-orders` |
| Internal order API | Two orders (A-100 in transit, A-101 delivered). Each has status, phone and items fields, and there is also an export-everything address, `/export` |

Both sides speak spec revision **2026-07-28**. I checked the official site again on 2026-12-23, and it is the current revision.

## Step by step

The rule: **find the registered handler, check the input, check the permission, call the backend with the server's own key, shape and cut the result, write a record, and only then answer.**

::: sketch
```json
{"caption": "One tools/call through the handler: input → permission → backend with own key → cut → audit → answer", "kind": "frames", "width": 760, "height": 470, "frames": [{"title": "start", "add": [{"id": "host", "type": "box", "x": 14, "y": 20, "w": 190, "h": 84, "label": "Host app", "size": 20}, {"id": "server", "type": "box", "x": 222, "y": 20, "w": 316, "h": 84}, {"id": "serverT", "type": "text", "x": 234, "y": 37, "label": "MCP server", "size": 18}, {"id": "handler", "type": "box", "x": 234, "y": 52, "w": 292, "h": 44, "label": "handler get_order", "size": 19}, {"id": "back", "type": "box", "x": 556, "y": 20, "w": 190, "h": 84, "label": "Order API", "size": 20}, {"id": "hH1", "type": "text", "x": 14, "y": 128, "label": "u1's token", "tone": "gray", "size": 18}, {"id": "hH2", "type": "text", "x": 14, "y": 154, "label": "orders:read", "tone": "gray", "size": 18}, {"id": "hS1", "type": "text", "x": 222, "y": 128, "label": "own key: svc-key-orders", "tone": "gray", "size": 18}, {"id": "hS2", "type": "text", "x": 222, "y": 154, "label": "tool list: get_order", "tone": "gray", "size": 18}, {"id": "hB1", "type": "text", "x": 556, "y": 128, "label": "2 orders", "tone": "gray", "size": 18}, {"id": "hB2", "type": "text", "x": 556, "y": 154, "label": "3 fields · /export", "tone": "gray", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "the model's pick: get_order · order_id = A-100", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: not started", "tone": "gray", "size": 18}, {"id": "audit", "type": "text", "x": 24, "y": 436, "label": "audit log: empty", "tone": "gray", "size": 18}], "note": "The client inside the host app is the side that sends requests; the thin server in front of the order API is the **MCP server**. The server holds ==its own key==. Assume the caller's (u1) token was already checked at the door.", "guess": {"ask": "When tools/call arrives, what does the server look for first?", "choices": ["the registered handler", "the same backend path", "the model"], "answer": ["the registered handler"]}}, {"title": "request arrives", "add": [{"id": "r1a", "type": "arrow", "x": 109, "y": 196, "x2": 380, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 65, "y": 206, "w": 359, "h": 40, "label": "tools/call · get_order · A-100", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "a name not on the list ends here: -32602 Unknown tool", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: handler found", "tone": "red", "size": 18}], "note": "A `tools/call` request arrives. The server does not forward it. It looks up the ==handler== registered under the name (**get_order**). A name that isn't on the list ends here with error `-32602`.", "guess": {"ask": "The handler is found. What gets checked first?", "choices": ["the input's shape", "the backend's reply", "the audit log"], "answer": ["the input's shape"]}}, {"title": "① input check", "remove": ["r1a"], "add": [{"id": "r1c", "type": "box", "x": 216, "y": 206, "w": 327, "h": 40, "label": "① A-100 ↔ ^A-[0-9]{3}$ ✓", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "if it fails: no backend call, an isError result instead", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: ① input ✓", "tone": "red", "size": 18}], "note": "① Check the input against `inputSchema`. The value (**A-100**) matches `^A-[0-9]{3}$`, so it passes. If it didn't, the server would skip the backend and answer with an `isError: true` result."}, {"title": "② permission check", "add": [{"id": "r1c", "type": "box", "x": 195, "y": 206, "w": 370, "h": 40, "label": "② orders:read ∈ u1's scopes ✓", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "without the scope: 403 insufficient_scope", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: ① input ✓ ② scope ✓", "tone": "red", "size": 18}], "note": "② Check that the caller may call this tool. `get_order` needs the **orders:read** scope, and u1's token has it.", "guess": {"ask": "Which credential does the server present to the backend?", "choices": ["the server's own key", "u1's token", "none"], "answer": ["the server's own key"]}}, {"title": "③ backend call", "add": [{"id": "r1a", "type": "arrow", "x": 380, "y": 196, "x2": 651, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 266, "y": 206, "w": 478, "h": 40, "label": "GET /orders/A-100 · key svc-key-orders", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "u1's token is not forwarded (no passthrough)", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: ① input ✓ ② scope ✓ ③ calling backend", "tone": "red", "size": 18}], "note": "③ Only now does the server call the backend. What it sends is ==the server's own key== (`svc-key-orders`). The token it got from u1 is not forwarded."}, {"title": "backend answers", "add": [{"id": "r2a", "type": "arrow", "x": 651, "y": 280, "x2": 380, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 373, "y": 290, "w": 285, "h": 40, "label": "status · phone · 5 items", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "the backend returns every field it has, phone included", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: ① input ✓ ② scope ✓ ③ backend ✓", "tone": "red", "size": 18}], "note": "The backend returns every field of order A-100: `status`, `phone` and 5 `items`. Handing all of that to the model would be a mistake.", "guess": {"ask": "Which field is left out of the result for the model?", "choices": ["phone", "status", "nothing is left out"], "answer": ["phone"]}}, {"title": "④ shape and cut", "remove": ["r1a", "r2a", "r2c"], "add": [{"id": "r1c", "type": "box", "x": 220, "y": 206, "w": 319, "h": 40, "label": "④ drop phone · 5 items → 3", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "the phone number never reaches the model", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: ① input ✓ ② scope ✓ ③ backend ✓ ④ cut ✓", "tone": "red", "size": 18}], "note": "④ The handler shapes the result. It **drops** the phone field and keeps ==the first 3== of the 5 items, as one line of text for the model to read."}, {"title": "⑤ audit record", "add": [{"id": "r1c", "type": "box", "x": 228, "y": 206, "w": 303, "h": 40, "label": "⑤ one line in the audit log", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "failed calls are logged too (bad input, 403, crash)", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: ① input ✓ ② scope ✓ ③ backend ✓ ④ cut ✓ ⑤ audit ✓", "tone": "red", "size": 18}, {"id": "audit", "type": "text", "x": 24, "y": 436, "label": "audit log: u1 | get_order A-100 | ok", "tone": "red", "size": 18}], "note": "⑤ Before answering, it writes one line to the ==audit log==: who (u1), what (get_order A-100) and how it went (ok).", "guess": {"ask": "What is isError on a result that went well?", "choices": ["false", "true", "the field is absent"], "answer": ["false"]}}, {"title": "answer", "add": [{"id": "r1a", "type": "arrow", "x": 380, "y": 196, "x2": 109, "y2": 196, "tone": "blue"}, {"id": "r1c", "type": "box", "x": 16, "y": 206, "w": 596, "h": 40, "label": "A-100: in transit · 3 of 5 items: pen, notebook, ruler", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "isError false · the backend saw only svc-key-orders", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "handler: ① input ✓ ② scope ✓ ③ backend ✓ ④ cut ✓ ⑤ audit ✓", "tone": "gray", "size": 18}, {"id": "audit", "type": "text", "x": 24, "y": 436, "label": "audit log: u1 | get_order A-100 | ok", "tone": "gray", "size": 18}], "note": "The result goes back to the host. `isError` is **false**. The only key the backend saw is the server's, and all the model will see is one shaped line."}]}
```
:::

Red cards are what is happening now; blue cards are answers coming back. The two lines at the bottom show how far the handler has got and the audit log.

This picture is the answer to "if I send a request, does the MCP server pass it to the back by itself?" Nothing is passed along by itself. Code that someone wrote runs at every step. Also, revision 2026-07-28 has no `initialize` handshake. Every request carries its version in `_meta`, and the server remembers nothing of earlier requests.

Why finding (`tools/list`) and calling (`tools/call`) are enough, and how these messages ride on stdio or an HTTP POST, is on the MCP page.

## Why it works

1. All the model can pick is a tool name from the list and its arguments. When a name that isn't on the list arrives, the server answers with error `-32602` (Unknown tool). So even though the backend has `/export`, the agent can't reach it unless someone makes a tool for it.
2. The spec says servers MUST validate all tool inputs, implement access controls, rate limit tool invocations and sanitize tool outputs. The handler is where that work happens.
3. The spec says the MCP server MUST NOT pass the token it received from the client through to the upstream API. Upstream it uses a separate token, issued for that purpose. The Building MCP Servers: Auth and Security page explains why.
4. A model can only read so much at once. Anthropic's post on writing tools recommends pagination, filtering and truncation, with sensible defaults, for any response that could be large. It says Claude Code restricts tool responses to 25,000 tokens by default.
5. The spec says every interaction begins with the client. Servers MUST NOT initiate requests (JSON-RPC requests). The server is the side that answers.
6. All the client and the model know is the names and input shapes they got from `tools/list`. Only the handler knows what the backend looks like. So when the backend changes but the contract stays, only the handler needs fixing.

::: why
"One handler per tool" plus "the client knows only the contract": together these make the MCP server an adapter that hides the backend, not a proxy.
:::

So can the server never ask the agent anything first? Not first. But it can ask **as its answer** to a request it received.

- **Elicitation**: the server answers a `tools/call` request with a `resultType: "input_required"` result that says what to ask the user. The client asks the user, attaches the answer and sends the same request again under a new `id`. Only three requests can be answered this way (`tools/call`, `resources/read`, `prompts/get`), and the server may only ask for features the client has declared.
- **Sampling and Roots**: they can be requested the same way, but revision 2026-07-28 deprecates both. The spec says new implementations should not adopt them.
- **Notifications**: while handling a request, the server may send progress notifications tied to that request. The notification that the tool list changed (`notifications/tools/list_changed`) goes only to clients that subscribed with a `subscriptions/listen` request. The server must not send notification types the client didn't ask for.

In earlier revisions (up to 2025-11-25) the server sent requests to the client directly. Revision 2026-07-28 removed that.

## Where it breaks

- **Don't mirror API endpoints one-to-one as tools.** Anthropic's post names tools that merely wrap existing API endpoints as a common error. For example, in place of three tools `list_users`, `list_events` and `create_event`, it suggests one `schedule_event` tool that finds availability and schedules the event.
- **The description is text the model reads.** The same post says to write it as you would explain the tool to a new hire. Name arguments unambiguously too: `user_id`, not `user`.
- **Separate reads from writes.** Tool annotations can mark a tool read-only (`readOnlyHint`), destructive (`destructiveHint`) or safe to repeat (`idempotentHint`). But the spec says these are only hints, and not to be trusted unless they come from a trusted server. Have a person confirm sensitive operations before they are called (SHOULD).
- **A write tool can be called twice.** With Streamable HTTP in revision 2026-07-28, a broken response stream loses the request in flight, and the client must send it again as a new request. If the first one had already been processed, the cancellation runs twice. Giving write tools an idempotency key argument (a unique value that marks a retry of the same request) is common design practice, not something the spec requires. The Idempotency, Retries and Webhooks page shows how.
- **Failure is reported in two ways.** An unknown tool or a malformed request comes back in the JSON-RPC `error` field. A tool that ran but failed (no such order, wrongly shaped input, an API outage) comes back as a result with `isError: true`. The model can read the second kind, fix its call and try again.
- **Some changes break the contract.** The spec's tool definition has no version field. Rename or remove a tool, or add or rename a required argument, and calls from agents already using it fail (that is my inference). Add new abilities as new tools. Clients learn about a new tool when the `ttlMs` freshness time on the `tools/list` result runs out and they fetch the list again, or by subscribing to list-changed notifications.
- **Authenticating to the backend is the server's own job.** The MCP server calls the backend with its own credential, such as a service account. The spec only goes as far as saying it must be a separate token. For a stdio server the spec says to take credentials from the environment. If the backend must also know which user the call is for, don't forward the received token: use token exchange to get a token meant for the backend. Narrowing the network so the backend accepts only the path from the MCP server is common practice too. The Service accounts and credentials page and the Token Exchange and Calling on Someone's Behalf page take it from here.
- **Personal data can slip into results.** Dropping fields in the handler is the first defence. For personal data mixed into free text, use the methods on the Masking personal data page.

Let's run a toy. It only mimics the message shapes; it is not an SDK. Assume the token check at the door has passed, so the server receives just the caller's (`caller`) name and scopes.

```python
import json, re

KEY = "svc-key-orders"                    # the MCP server's own key, not the caller's token
DB = {"A-100": ("in transit", "555-0100", ["pen", "notebook", "ruler", "glue", "scissors"]),
      "A-101": ("delivered", "555-0101", ["cup"])}
SEEN, AUDIT = [], []                      # keys the backend received / audit log


def backend_v1(key, path):                # the internal order API (a toy)
    SEEN.append(key)
    if key != KEY:
        return 401, {}
    if path == "/export":                 # export everything: a path no tool opens
        return 200, {"orders": sorted(DB)}
    row = DB.get(path.rsplit("/", 1)[1])
    if row is None:
        return 404, {}
    return 200, {"status": row[0], "phone": row[1], "items": row[2]}


def backend_v2(key, path):                # the changed API: field status became state (a code)
    code, rec = backend_v1(key, path)
    if "status" in rec:
        rec["state"] = {"in transit": "IN_TRANSIT", "delivered": "DELIVERED"}[rec.pop("status")]
    return code, rec


class ToolError(Exception):               # a failure the model can read and fix
    pass


def fetch(order_id):                      # ③ call the backend with the server's own key
    code, rec = API(KEY, "/orders/" + order_id)
    if code != 200:
        raise ToolError("No such order: " + order_id)
    return rec


def shape(order_id, status, items):       # ④ shape and cut: drop the phone, keep 3 items at most
    return f"{order_id}: {status} · {len(items[:3])} of {len(items)} items: {', '.join(items[:3])}"


def get_order_v1(order_id):               # the handler: a function a person wrote
    rec = fetch(order_id)
    return shape(order_id, rec["status"], rec["items"])


def get_order_v2(order_id):               # the fixed handler: reads the new field, answers in the old words
    rec = fetch(order_id)
    return shape(order_id, {"IN_TRANSIT": "in transit", "DELIVERED": "delivered"}[rec["state"]], rec["items"])


TOOLS = {"get_order": {
    "description": "Look up shipping status and the first 3 items by order number. Read-only.",
    "inputSchema": {"type": "object", "required": ["order_id"], "additionalProperties": False,
                    "properties": {"order_id": {"type": "string", "pattern": "^A-[0-9]{3}$"}}},
    "scope": "orders:read", "handler": get_order_v1}}


def tools_call(caller, name, args):       # caller: already past the token check at the door
    def end(outcome, answer):             # ⑤ write the audit record, then answer
        AUDIT.append(" | ".join([caller["sub"], " ".join([name, *map(str, args.values())]), outcome]))
        return answer

    def result(text, is_error):
        return {"resultType": "complete", "content": [{"type": "text", "text": text}], "isError": is_error}

    tool = TOOLS.get(name)
    if tool is None:                      # no registered handler: stop here, nothing is forwarded
        return end("unknown tool", {"error": {"code": -32602, "message": "Unknown tool: " + name}})
    props = tool["inputSchema"]["properties"]          # ① input check (a real server uses a JSON Schema validator)
    if set(args) != set(props) or not all(re.fullmatch(props[k]["pattern"], str(v)) for k, v in args.items()):
        return end("bad input", result("order_id must look like A-100", True))
    if tool["scope"] not in caller["scope"].split():   # ② permission check (goes out as HTTP 403)
        return end("403", {"http": 403, "error": "insufficient_scope", "scope": tool["scope"]})
    try:
        return end("ok", result(tool["handler"](**args), False))
    except ToolError as e:
        return end("tool error", result(str(e), True))
    except Exception as e:                # unexpected failure: details stay in the server log
        return end("crash " + type(e).__name__, result("The tool hit an internal error", True))


U1 = {"sub": "u1", "scope": "orders:read"}
call = lambda order_id: tools_call(U1, "get_order", {"order_id": order_id})
text = lambda r: r["content"][0]["text"]


def contract_test():                      # looks at the contract only, never at the backend's shape
    r, miss = call("A-100"), call("A-999")
    checks = {"required args": TOOLS["get_order"]["inputSchema"]["required"] == ["order_id"],
              "A-100 result": text(r) == "A-100: in transit · 3 of 5 items: pen, notebook, ruler" and not r["isError"],
              "missing order": text(miss) == "No such order: A-999" and miss["isError"]}
    return " ".join(("✓ " if ok else "✗ ") + name for name, ok in checks.items())


API = backend_v1
first = call("A-100")
print("normal call →", json.dumps(first, ensure_ascii=False))
print("backend's raw fields", sorted(API(KEY, "/orders/A-100")[1]), "→ phone in the result:", "555" in text(first))
print("odd input →", text(call("A-100; DROP TABLE")))
print("no scope →", tools_call({"sub": "u2", "scope": ""}, "get_order", {"order_id": "A-100"}))
print("unknown tool →", tools_call(U1, "export", {})["error"])
print("keys the backend received:", sorted(set(SEEN)))
print("audit log:", AUDIT)
print("v1 backend + v1 handler:", contract_test())
API = backend_v2
print("v2 backend + v1 handler:", contract_test(), "/", AUDIT[-2])
TOOLS["get_order"]["handler"] = get_order_v2
print("v2 backend + v2 handler:", contract_test())
print("tool output same as at first:", call("A-100") == first)
```

Output

```text
normal call → {"resultType": "complete", "content": [{"type": "text", "text": "A-100: in transit · 3 of 5 items: pen, notebook, ruler"}], "isError": false}
backend's raw fields ['items', 'phone', 'status'] → phone in the result: False
odd input → order_id must look like A-100
no scope → {'http': 403, 'error': 'insufficient_scope', 'scope': 'orders:read'}
unknown tool → {'code': -32602, 'message': 'Unknown tool: export'}
keys the backend received: ['svc-key-orders']
audit log: ['u1 | get_order A-100 | ok', 'u1 | get_order A-100; DROP TABLE | bad input', 'u2 | get_order A-100 | 403', 'u1 | export | unknown tool']
v1 backend + v1 handler: ✓ required args ✓ A-100 result ✓ missing order
v2 backend + v1 handler: ✓ required args ✗ A-100 result ✓ missing order / u1 | get_order A-100 | crash KeyError
v2 backend + v2 handler: ✓ required args ✓ A-100 result ✓ missing order
tool output same as at first: True
```

How to read it. The backend's raw record has a `phone` field, but the tool result doesn't. No `export` tool was ever registered, so the backend's `/export` address stays out of reach. The only key the backend received is the server's own. When the backend moves to v2, the old handler falls over with a `KeyError` and the contract test catches it. With only the handler fixed, the tool's output is identical to the first run, character for character. Nothing on the agent's side was touched.

## Compared with

:::: compare
::: col
**Reverse proxy**

Forwards any request that matches its routing rules. A new backend address is reachable from outside at once. Responses usually go back unchanged. If a backend field is renamed, the callers have to change.
:::
::: col
**MCP server (handlers)**

Accepts only registered tool names. For each tool, a handler someone wrote checks the input, calls the backend with its own key and picks what goes into the result. If a backend field is renamed, only the handler changes.
:::
::::

The thin MCP server of (B) is the adapter pattern as written. The shape the caller (the agent) expects is the tool contract, and the thing with the wrong shape is the existing API. The Adapter Pattern and Ports and Adapters page covers this structure.

When MCP servers multiply, teams sometimes stand a gateway in front of them as well. The gateway takes the shared work, such as authentication and logging, while the work that differs per tool stays in the handlers. The AI and MCP Gateways: Operating Policies page carries on from there.

## Check yourself

::: check
An agent app, a thin server in front of the order API, and the order API. Where is the MCP client, and which one is the MCP server? What do you call it if the tool function lives inside the agent app?

The client is inside the agent app (the host). The MCP server is the thin server in front of the order API. The order API is an upstream API that knows nothing about MCP. A tool function inside the app is tool calling, not MCP.
:::

::: check
The order API renamed its `status` field to `state`. Which needs fixing: the agent, the MCP server's tool contract, or the handler? And what happens if you rename the tool from `get_order` to `lookup_order`?

Only the handler. If the handler reads the new field and produces the same result text as before, the contract is unchanged and the agent never notices. Renaming the tool breaks the contract. Calls that still use the old name get an Unknown tool error.
:::

::: check
Partway through its work, the MCP server wants to ask the user "Really cancel?" In revision 2026-07-28, how does it do that? Explain it in your own words.

The server can't send a request first. It answers the `tools/call` request it received with an `input_required` result that carries the question. The client asks the user, attaches the answer and sends the same request again under a new `id`. This works only if the client has declared that it supports elicitation.
:::

::: check
Rebuild it without looking: list, in order, the steps on the handler's side from one `tools/call` request arriving to the answer going out.

Find the registered handler → ① input check → ② permission check → ③ backend call with the server's own key → ④ shape and cut the result → ⑤ audit record → answer.
:::
