---
{
  "title": "Model Context Protocol (MCP)",
  "summary": "One open protocol that plugs AI apps into outside tools and data."
}
---
## Why bother?

How many connections do you need before an AI assistant can see your company's order system, GitHub and your calendar?

Say you have 3 AI apps (a chat app, a code editor, an internal bot) and 4 systems to plug in (an order database, GitHub, a calendar, a wiki). Writing a separate connector for every app and every system takes 3 × 4 = 12 of them. One more app adds 4 more; one more system adds 3. If everyone follows one shared agreement, things change. Each app builds the side that speaks the agreement once, each system builds the side that answers once, and you are done with 3 + 4 = 7.

Anthropic released that agreement as an open standard on November 25, 2024, aiming at the problem that every new data source needed its own custom implementation. That agreement is this page's topic. On December 9, 2025 it became a founding project of the Agentic AI Foundation (AAIF), a new fund under the Linux Foundation. According to the official blog, the foundation only provides a neutral home; the maintainers still set the technical direction through the public proposal process (SEPs), as before.

## Names first

- **MCP (Model Context Protocol)**: an open standard agreement for connecting AI apps to outside systems (files, databases, tools, workflows).
- **Host**: the AI app a person uses, like a chat app or a code editor. It can connect to several servers.
- **Client**: the part inside the host that handles the connection to one server. One client per server.
- **Server**: a program that offers tools and data. Running on your own machine makes it a local server; running elsewhere makes it a remote server.
- **Tools**: functions the model can ask to run, for example "look up an order".
- **Resources**: data to read in as context, such as file contents or a database's table layout.
- **Prompts**: conversation templates a person picks from.
- **Elicitation**: when a server needs to ask the user something mid-task, it asks through the client. In the 2026-07-28 revision it is the only client feature that is not deprecated.
- **JSON-RPC 2.0**: the rules for message shape. "Please do the job with this name and these arguments" (a request) and "here is the result" (a response) are written as JSON text. There are also one-way notices that need no answer (notifications).
- **Transport**: the road messages travel on. There are two standard ones. With **stdio**, the host starts the server program itself and they swap one line at a time over standard input and output. With **Streamable HTTP**, each message rides in its own HTTP POST.

The official docs compare MCP to "a USB-C port for AI applications". One USB-C socket takes many devices; one MCP takes many systems. Remember carrying a different charger for every gadget? That is why it is welcome.

## Where we start

We follow one small example.

| Who | What they have at first |
|---|---|
| User | One question: "Where is order A-100?" |
| Host app | A model and an MCP client inside. The client doesn't yet know what tools the server has. |
| MCP server | One tool, `get_order(order_id)`. It runs on the user's machine over stdio. |
| Company system | Two orders: A-100 is "in transit", A-101 is "delivered" |

Both sides use spec version **2026-07-28**. As of 2026-12-22 the official site calls it the "current" version. Version names are dates (YYYY-MM-DD) and mark the last day a backward-incompatible change went in.

## Step by step

Three rules. **The client asks and the server answers. Every request carries the version and the client's capabilities in its `_meta` field. The server does not remember earlier requests.**

::: sketch
```json
{"caption": "One MCP round: ask features → tool list → human check → tool call → result (spec 2026-07-28)", "kind": "frames", "width": 760, "height": 430, "frames": [{"title": "start", "add": [{"id": "user", "type": "box", "x": 14, "y": 20, "w": 96, "h": 84, "label": "User", "size": 20}, {"id": "host", "type": "box", "x": 124, "y": 20, "w": 270, "h": 84}, {"id": "hostT", "type": "text", "x": 136, "y": 37, "label": "Host app", "size": 18}, {"id": "model", "type": "box", "x": 136, "y": 52, "w": 96, "h": 44, "label": "Model", "size": 19}, {"id": "client", "type": "box", "x": 240, "y": 52, "w": 142, "h": 44, "label": "Client", "size": 19}, {"id": "server", "type": "box", "x": 408, "y": 20, "w": 148, "h": 84, "label": "MCP server", "size": 20}, {"id": "sys", "type": "box", "x": 572, "y": 20, "w": 174, "h": 84, "label": "Company system", "size": 18}, {"id": "sU", "type": "text", "x": 14, "y": 128, "label": "1 question", "tone": "gray", "size": 18}, {"id": "sH1", "type": "text", "x": 136, "y": 128, "label": "known tools: none", "tone": "gray", "size": 18}, {"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "model saw: nothing", "tone": "gray", "size": 18}, {"id": "sS", "type": "text", "x": 408, "y": 128, "label": "memory: none", "tone": "gray", "size": 18}, {"id": "sY1", "type": "text", "x": 572, "y": 128, "label": "2 orders", "tone": "gray", "size": 18}, {"id": "sY2", "type": "text", "x": 572, "y": 154, "label": "A-100 in transit", "tone": "gray", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "The user asks: \"Where is order A-100?\"", "size": 19}], "note": "Inside the host app sit the **model** and the **client**. The MCP server runs on the user's machine over stdio, and the orders live in the company system. The client ==doesn't know== yet what tools the server has.", "guess": {"ask": "The client first asks for the server's version and features. Which request?", "choices": ["server/discover", "initialize", "tools/call"], "answer": ["server/discover"]}}, {"title": "server/discover", "add": [{"id": "sH1", "type": "text", "x": 136, "y": 128, "label": "version, features: known", "tone": "red", "size": 18}, {"id": "r1a", "type": "arrow", "x": 311, "y": 196, "x2": 482, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 296, "y": 206, "w": 202, "h": 40, "label": "server/discover", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 482, "y": 280, "x2": 311, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 211, "y": 290, "w": 371, "h": 40, "label": "version 2026-07-28 · has tools", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "request _meta: version 2026-07-28 · client features {}", "size": 19}], "note": "The client sends `server/discover`. Every request carries the version (**2026-07-28**) and the client's features in `_meta`. The server replies with the versions it supports and a capability saying 'I have tools'.", "guess": {"ask": "What does it send to get the tool list?", "choices": ["tools/list", "tools/call", "resources/read"], "answer": ["tools/list"]}}, {"title": "tools/list", "add": [{"id": "sH1", "type": "text", "x": 136, "y": 128, "label": "known tools: get_order", "tone": "red", "size": 18}, {"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "model saw: tool list", "tone": "red", "size": 18}, {"id": "r1c", "type": "box", "x": 332, "y": 206, "w": 130, "h": 40, "label": "tools/list", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2c", "type": "box", "x": 276, "y": 290, "w": 240, "h": 40, "label": "get_order(order_id)", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "name, description, inputSchema go to the model", "size": 19}], "note": "`tools/list` brings the tool list: one tool, **get_order**, whose required argument is `order_id`. The host ==shows the model== the name, description and input format.", "guess": {"ask": "When the user asks, who actually sends the request to the server?", "choices": ["model", "client", "user"], "answer": ["client"]}}, {"title": "the model picks", "add": [{"id": "sH1", "type": "text", "x": 136, "y": 128, "label": "known tools: get_order", "tone": "gray", "size": 18}, {"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "model saw: + question", "tone": "red", "size": 18}, {"id": "r1a", "type": "arrow", "x": 62, "y": 196, "x2": 184, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 24, "y": 206, "w": 199, "h": 40, "label": "Where is A-100?", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 184, "y": 280, "x2": 311, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 78, "y": 290, "w": 339, "h": 40, "label": "get_order {order_id: A-100}", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "the model only writes a name and arguments", "size": 19}], "note": "The user asks. The model reads the description and ==only writes down== that it wants **get_order** with `order_id: A-100`. Sending the request is the client's job."}, {"title": "human check", "add": [{"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "model saw: + question", "tone": "gray", "size": 18}, {"id": "r1a", "type": "arrow", "x": 311, "y": 196, "x2": 62, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 50, "y": 206, "w": 273, "h": 40, "label": "Run get_order(A-100)?", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 62, "y": 280, "x2": 311, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 148, "y": 290, "w": 76, "h": 40, "label": "Allow", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "get the user's consent before calling a tool", "size": 19}], "note": "Before sending, the host asks the user \"Run this?\". The spec says to get the user's explicit consent before calling a tool. The user **allows** it.", "guess": {"ask": "Once the user allows it, which request does the client send?", "choices": ["tools/call", "tools/list", "server/discover"], "answer": ["tools/call"]}}, {"title": "tools/call", "add": [{"id": "r1a", "type": "arrow", "x": 311, "y": 196, "x2": 482, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 217, "y": 206, "w": 359, "h": 40, "label": "tools/call · get_order · A-100", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 482, "y": 280, "x2": 659, "y2": 280, "tone": "red"}, {"id": "r2c", "type": "box", "x": 500, "y": 290, "w": 142, "h": 40, "label": "find A-100", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "this request carries _meta too (no memory)", "size": 19}], "note": "The client sends `tools/call`. This request carries `_meta` too, because the server ==keeps no memory== of earlier requests. The server looks up A-100 in the company system.", "guess": {"ask": "Which result field says whether the tool's job failed?", "choices": ["isError", "error", "status"], "answer": ["isError"]}}, {"title": "result", "add": [{"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "model saw: + result", "tone": "red", "size": 18}, {"id": "r1a", "type": "arrow", "x": 659, "y": 196, "x2": 482, "y2": 196, "tone": "blue"}, {"id": "r1c", "type": "box", "x": 506, "y": 206, "w": 130, "h": 40, "label": "in transit", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 482, "y": 280, "x2": 311, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 206, "y": 290, "w": 381, "h": 40, "label": "A-100: in transit · isError false", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "the result comes as text in a content array", "size": 19}], "note": "The company system answers \"**in transit**\"; the server wraps it as text in `content` and returns it. The tool ran fine, so `isError` is **false**. The result goes into the model's context."}, {"title": "answer", "remove": ["r2a", "r2c"], "add": [{"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "model saw: + result", "tone": "gray", "size": 18}, {"id": "r1a", "type": "arrow", "x": 184, "y": 196, "x2": 62, "y2": 196, "tone": "blue"}, {"id": "r1c", "type": "box", "x": 16, "y": 206, "w": 230, "h": 40, "label": "A-100 is in transit", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "3 requests · _meta on each · server memory 0", "size": 19}], "note": "The model reads the result and answers the user. Three requests went out, each with its own `_meta`, and the server's memory is ==as empty as at the start==."}]}
```
:::

Red cards are requests on their way; blue cards are answers coming back. The gray text under each box is what that party knows right now, and a line turned red is what just changed.

Real messages look like this. This is the spec's `server/discover` example, copied as is.

```json
{"jsonrpc": "2.0", "id": "discover-1", "method": "server/discover",
 "params": {"_meta": {"io.modelcontextprotocol/protocolVersion": "2026-07-28",
                      "io.modelcontextprotocol/clientInfo": {"name": "ExampleClient", "version": "1.0.0"},
                      "io.modelcontextprotocol/clientCapabilities": {}}}}
```

The `tools/call` request and response are the spec's examples too. The spec's tools page says it leaves out `_meta` to keep them short; in real traffic this request must carry the same `_meta` as above.

```json
{"jsonrpc": "2.0", "id": 2, "method": "tools/call",
 "params": {"name": "get_weather", "arguments": {"location": "New York"}}}
```

```json
{"jsonrpc": "2.0", "id": 2,
 "result": {"resultType": "complete",
            "content": [{"type": "text", "text": "Current weather in New York:\nTemperature: 72°F\nConditions: Partly cloudy"}],
            "isError": false}}
```

The `id` field pairs a response with its request. A response holds either `result` or `error`, never both. From 2026-07-28 every `result` carries a `resultType`: usually `"complete"`, or `"input_required"` when the server needs to ask the user something first.

Older revisions (up to 2025-11-25) went in a different order. Right after connecting, they shook hands: an `initialize` request, its response, then a `notifications/initialized` notice, and that connection became one session. The 2026-07-28 revision removed the handshake. Instead, every request brings its own version and capabilities, and every server must be able to answer a request called `server/discover`. Whether the client calls it first is up to the client.

## Why it works

1. With the message shape fixed by JSON-RPC, servers and clients written in any language exchange the same text. That's why the official SDKs in TypeScript, Python, Go, Rust and other languages all understand each other.
2. Asking "what can you do?" (`server/discover`, `tools/list`) is part of the agreement. When a server adds a tool, the app doesn't need rebuilding; it just fetches the list again.
3. The model only writes down a tool name and arguments; the host is what actually sends the request. That leaves room for the host to ask the user "Run this?" first. The spec says to get the user's explicit consent before invoking any tool.
4. Each request carries everything needed (stateless), so the server never has to remember "what happened earlier on this connection?". The same request gets the same answer, whichever server process receives it.
5. There is a reason for two transports. On one machine, standard input and output with no network is simplest; across a network, HTTP lets you reuse existing tools for authentication, firewalls and proxies.

::: why
"Standard ways to find (list) and to call (call)" plus "the host does the running": together they shrink N × M connections to N + M, and they make room for a human check.
:::

## Where it breaks

- **Each version speaks differently.** Servers older than 2025-11-25 wait for an `initialize` handshake; 2026-07-28 servers expect `_meta` on every request. If neither knows the other's era, it fails. So the spec defines implementations that accept both eras (dual-era) and how to tell them apart. When a connection fails, check versions first.
- **A stdio server must write nothing to standard output except MCP messages.** A debugging `print` breaks the message lines. Send logs to standard error (stderr). A raw newline inside a message isn't allowed either (inside strings, escape it as `\n`).
- **There are two kinds of failure.** An unknown tool or a malformed request comes back as a JSON-RPC `error`. If the tool ran but the job failed (an order number that doesn't exist, say), it comes back inside `result` with `isError: true`. The spec says to show the second kind to the model so it can fix the call and try again.
- **Tool descriptions are text the model reads, too.** The spec says not to trust a tool's behavior descriptions (annotations) unless they come from a trusted server. Plug in a shady server and instructions hidden in its descriptions can steer the model. The MCP auth and security page covers this.
- **Remote servers need locks.** A Streamable HTTP server must check the `Origin` header (against DNS rebinding attacks), and when you run one on your own machine, listen on 127.0.0.1 only, not on every network (0.0.0.0).
- **Some features are on their way out.** The 2026-07-28 revision marks Sampling, Roots and Logging as deprecated. Deprecated features normally stay for at least 12 months, but new implementations shouldn't use them.
- **Names can clash.** A tool name is unique only within one server. If two servers both offer `search`, the host has to tell them apart, for example by prefixing the server's name.

Let's watch real messages go back and forth with a toy server. The `server` function takes one request line and returns one response line, the same shape as stdio's one message per line.

```python
import json

VERSION = "2026-07-28"
ORDERS = {"A-100": "in transit", "A-101": "delivered"}
TOOL = {"name": "get_order",
        "description": "Tells you the delivery status of an order",
        "inputSchema": {"type": "object",
                        "properties": {"order_id": {"type": "string"}},
                        "required": ["order_id"]}}


def ok(rid, **result):
    return {"jsonrpc": "2.0", "id": rid, "result": {"resultType": "complete", **result}}


def fail(rid, code, message, **data):
    error = {"code": code, "message": message}
    if data:
        error["data"] = data
    return {"jsonrpc": "2.0", "id": rid, "error": error}


def answer(req):
    rid, method, params = req["id"], req["method"], req.get("params", {})
    asked = params.get("_meta", {}).get("io.modelcontextprotocol/protocolVersion")
    if asked is None:                       # every request must carry a version
        return fail(rid, -32602, "Invalid params: no protocolVersion", supported=[VERSION])
    if asked != VERSION:
        return fail(rid, -32022, "Unsupported protocol version", supported=[VERSION], requested=asked)
    if method == "server/discover":
        return ok(rid, supportedVersions=[VERSION], capabilities={"tools": {}},
                  ttlMs=60000, cacheScope="public")
    if method == "tools/list":
        return ok(rid, tools=[TOOL], ttlMs=60000, cacheScope="public")
    if method == "tools/call":
        if params["name"] != "get_order":
            return fail(rid, -32602, "Unknown tool: " + params["name"])
        order_id = params["arguments"]["order_id"]
        if order_id not in ORDERS:          # the tool ran but the job failed → isError
            return ok(rid, content=[{"type": "text", "text": "No such order: " + order_id}], isError=True)
        text = order_id + ": " + ORDERS[order_id]
        return ok(rid, content=[{"type": "text", "text": text}], isError=False)
    return fail(rid, -32601, "Method not found: " + method)


def server(line):
    """MCP server: read one request line, return one response line."""
    return json.dumps(answer(json.loads(line)), ensure_ascii=False)


META = {"io.modelcontextprotocol/protocolVersion": VERSION,
        "io.modelcontextprotocol/clientCapabilities": {}}
script = [("server/discover", {"_meta": META}),
          ("tools/list", {"_meta": META}),
          ("tools/call", {"name": "get_order", "arguments": {"order_id": "A-100"}, "_meta": META}),
          ("tools/call", {"name": "get_order", "arguments": {"order_id": "A-999"}, "_meta": META}),
          ("initialize", {"protocolVersion": "2025-11-25", "capabilities": {}})]   # the old way

for rid, (method, params) in enumerate(script, 1):
    line = json.dumps({"jsonrpc": "2.0", "id": rid, "method": method, "params": params}, ensure_ascii=False)
    shown = line.replace(json.dumps(META), '"…"') if rid > 1 else line   # _meta is the same every time, so print it short
    print("→", shown)
    print("←", server(line))
```

Output

```text
→ {"jsonrpc": "2.0", "id": 1, "method": "server/discover", "params": {"_meta": {"io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {}}}}
← {"jsonrpc": "2.0", "id": 1, "result": {"resultType": "complete", "supportedVersions": ["2026-07-28"], "capabilities": {"tools": {}}, "ttlMs": 60000, "cacheScope": "public"}}
→ {"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {"_meta": "…"}}
← {"jsonrpc": "2.0", "id": 2, "result": {"resultType": "complete", "tools": [{"name": "get_order", "description": "Tells you the delivery status of an order", "inputSchema": {"type": "object", "properties": {"order_id": {"type": "string"}}, "required": ["order_id"]}}], "ttlMs": 60000, "cacheScope": "public"}}
→ {"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "get_order", "arguments": {"order_id": "A-100"}, "_meta": "…"}}
← {"jsonrpc": "2.0", "id": 3, "result": {"resultType": "complete", "content": [{"type": "text", "text": "A-100: in transit"}], "isError": false}}
→ {"jsonrpc": "2.0", "id": 4, "method": "tools/call", "params": {"name": "get_order", "arguments": {"order_id": "A-999"}, "_meta": "…"}}
← {"jsonrpc": "2.0", "id": 4, "result": {"resultType": "complete", "content": [{"type": "text", "text": "No such order: A-999"}], "isError": true}}
→ {"jsonrpc": "2.0", "id": 5, "method": "initialize", "params": {"protocolVersion": "2025-11-25", "capabilities": {}}}
← {"jsonrpc": "2.0", "id": 5, "error": {"code": -32602, "message": "Invalid params: no protocolVersion", "data": {"supported": ["2026-07-28"]}}}
```

Look at the last line. The old-style `initialize` request has no `_meta`, so this server refuses it. The spec says a server should name the versions it supports in such an error. A real server should also put its name and version in each result's `_meta`; we left that out here to keep the lines short.

## Compared with

:::: compare
::: col
**Tool calling on its own**

The tool functions live inside your app. When the model writes a name and arguments, your code runs it right away. The tool list and how tools run differ from app to app, so using the same tool in another app means wiring it up again.
:::
::: col
**With MCP**

The tools live in a server outside the app. Finding (`tools/list`) and calling (`tools/call`) are standard, so a server you build once works in any host that speaks MCP. The price: one more program to run and guard.
:::
::::

The spec says MCP takes inspiration from the **Language Server Protocol (LSP)**. LSP solved wiring every editor to every programming language one by one with a single agreement; MCP does the same between AI apps and outside systems.

Next to a plain HTTP API, both send a request and get an answer. The difference is that MCP builds into the agreement a step for asking "what can you do?", answered with descriptions the model can read (name, description, input format).

::: fold
**If you know JavaScript**

Over Streamable HTTP, one message is shaped like one POST you'd send with `fetch`. The body is the JSON-RPC object, and the version is written both in the body's `_meta` and in a header. The code below only shows the shape of what is sent, so it isn't run here.

```javascript
const body = {
  jsonrpc: "2.0", id: 3, method: "tools/call",
  params: {
    name: "get_order", arguments: { order_id: "A-100" },
    _meta: { "io.modelcontextprotocol/protocolVersion": "2026-07-28",
             "io.modelcontextprotocol/clientCapabilities": {} },
  },
};
await fetch("https://mcp.example.com/mcp", {
  method: "POST",
  headers: { "Content-Type": "application/json",
             "Accept": "application/json, text/event-stream",
             "MCP-Protocol-Version": "2026-07-28",
             "Mcp-Method": "tools/call", "Mcp-Name": "get_order" },
  body: JSON.stringify(body),
});
```

If the header's version and the body's version differ, the server must reject the request with `400 Bad Request` and a `-32020` (HeaderMismatch) error.
:::

## Check yourself

::: check
You want to connect 5 AI apps to 6 internal systems. How many connectors with one per app-and-system pair, and how many if everyone uses MCP?

Pairwise, 5 × 6 = 30. With MCP, each app builds its client side once (5) and each system builds a server once (6), so 5 + 6 = 11.
:::

::: check
Does the model send the `tools/call` request to the MCP server itself? Explain in your own words.

No. The model only writes down which tool to call with which arguments. The client inside the host takes that and sends the request to the server. That's why the host can ask the user before anything is sent.
:::

::: check
How does the response differ when you call a tool name that doesn't exist, versus an existing tool with an order number that doesn't exist (A-999)?

An unknown tool means the request itself is wrong, so it comes back as a JSON-RPC `error` (for example `-32602`, "Unknown tool"). An unknown order number means the tool ran but the job failed, so it comes back inside `result` with `isError: true` and the reason. The model can read that, fix the number and try again.
:::

::: check
Write it down without looking: in the 2026-07-28 revision, list in order the requests a client sends until it runs one tool on a server it has never seen, and name the two fields every request must carry.

`server/discover` (optional) → `tools/list` → `tools/call`. Every request must carry `io.modelcontextprotocol/protocolVersion` and `io.modelcontextprotocol/clientCapabilities` inside `_meta`.
:::
