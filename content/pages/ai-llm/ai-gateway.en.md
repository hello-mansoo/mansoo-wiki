---
{
  "title": "AI and MCP Gateways: Operating Policies",
  "summary": "One door in front of every model and tool call: it checks who is calling, sends the request to an allowed place, counts the tokens, and writes a redacted log."
}
---
## Why bother?

Imagine ten teams in one company, each with a model provider's API key pasted into their code, and employees each installing whatever MCP servers they like. What happens?

- Keys spread across code, laptops and chat messages. If one leaks, nobody can tell who used how much.
- Each team's spending shows up only when the monthly bill arrives.
- When one provider goes down, every app that called only that provider goes down with it.
- Nobody has a record of who put a customer's phone number into a prompt.
- MCP servers the company doesn't know about can reach company data and employees' access.

The fix is a surprisingly old idea: **put one door that every request must pass through.** At that door you check who is calling, send requests only to allowed places, count usage, and keep a log. It is exactly the "one door" from the page on how enterprises build an agent per employee.

## Names first

- **API gateway**: a central entry point between clients and many services. Microsoft's Azure Architecture Center describes it as acting like a reverse proxy that routes requests to the right service and takes on shared jobs such as authentication, TLS termination and rate limiting.
- **Reverse proxy**: a relay server that stands in front of servers, receives requests on their behalf and passes them on.
- **AI gateway**: one endpoint in front of several model providers, also called an LLM gateway. It keeps the provider keys on the server side, chooses where to send each request, counts each team's usage and keeps a log.
- **MCP gateway**: one door where approved MCP servers are registered, users are authenticated, each person's allowed tools are decided and filtered, and every tool call is logged.
- **Token**: careful, this page uses it in two senses. One is the chunk of text a language model counts, which is also the unit of cost (an LLM token). The other is a pass saying "this caller may use this server" (an access token).
- **Rate limit, quota, budget**: a cap on requests or tokens per unit of time, a cap over a whole period, and a cap set in money.
- **Fallback**: when the first destination fails, send the request to the next one you set up.
- **Personally Identifiable Information (PII) and redaction**: information that can identify a person, like an email address or a phone number, replaced by placeholders such as `[email]` and `[phone]`.
- **Guardrail**: a rule that inspects the text going in and out and blocks harmful content or injection attempts.

The everyday picture is **a company's switchboard**. Every outside call goes through the operator. The operator checks who is calling, connects only to allowed numbers, keeps a tab of call time per department, and keeps a call log. Only the switchboard knows the other companies' direct numbers (the keys). And if one line is dead, the operator connects you through another number at the same company.

## Where we start

A made-up company has set up one AI gateway. Apps hold only a **team key**, never a provider key.

| Team key | Team | Model aliases allowed | Daily budget |
|---|---|---|---|
| `key-sales` | sales | `small`, `large` | 1,000 tokens |
| `key-intern` | intern | `small` | 300 tokens |

- The alias `small` goes to provider alpha, or to beta if alpha is down. `large` goes to alpha only.
- The real keys for alpha and beta are only in the gateway's vault. Every key in this example is fake.
- The log hides email addresses and phone numbers.
- At the start, alpha and beta are both up, and both teams have used 0 tokens.

Six requests arrive in turn. Just before the fourth, alpha goes down.

## Step by step

Here is the rule. **For each request, ask in order ① who is it (team key) ② is the model allowed ③ is there budget left ④ which provider gets it (the first one that is up, in the set order), and stop at the first "no". Whatever the result, write one log line, with personal data hidden.**

::: sketch
```json
{"caption": "An AI gateway checks six requests: ① who ② model ③ budget ④ where to send, and logs each one redacted", "kind": "frames", "width": 900, "height": 600, "frames": [{"title": "start", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "Sales app", "size": 19}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "mute"}, {"id": "app_key-intern", "type": "box", "x": 20, "y": 112, "w": 170, "h": 56, "label": "Intern app", "size": 19}, {"id": "ar_key-intern", "type": "arrow", "x": 190, "y": 140, "x2": 230, "y2": 140, "tone": "mute"}, {"id": "app_key-guest", "type": "box", "x": 20, "y": 184, "w": 170, "h": 56, "label": "App with no key", "size": 19}, {"id": "ar_key-guest", "type": "arrow", "x": 190, "y": 212, "x2": 230, "y2": 212, "tone": "mute"}, {"id": "gw", "type": "box", "x": 230, "y": 24, "w": 400, "h": 248}, {"id": "gwt", "type": "text", "x": 246, "y": 52, "label": "Gateway (switchboard)", "size": 20}, {"id": "vault", "type": "text", "x": 246, "y": 250, "label": "real alpha, beta keys: vault only", "size": 18, "tone": "mute"}, {"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · up", "size": 19}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "mute"}, {"id": "pv_beta", "type": "box", "x": 680, "y": 160, "w": 200, "h": 64, "label": "beta · up", "size": 19}, {"id": "ag_beta", "type": "arrow", "x": 630, "y": 192, "x2": 680, "y2": 192, "tone": "mute"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① who?", "size": 19}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② model allowed?", "size": 19}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ budget?", "size": 19}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ send to?", "size": 19}, {"id": "q4", "type": "text", "x": 246, "y": 212, "label": "⑤ log → hide email, phone", "size": 19, "tone": "mute"}, {"id": "mh", "type": "text", "x": 660, "y": 300, "label": "tokens used / budget", "size": 18, "tone": "mute"}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "sales 0/1000", "size": 19}, {"id": "m_key-intern", "type": "text", "x": 660, "y": 360, "label": "intern 0/300", "size": 19}, {"id": "lh", "type": "text", "x": 30, "y": 392, "label": "log (empty so far)", "size": 18, "tone": "mute"}], "note": "Apps hold only a **team key**; the real keys for providers alpha and beta sit in the gateway's vault. Sales may use 1,000 tokens a day, interns 300. Both are at 0.", "guess": {"ask": "Sales sends small with 400 tokens. Then?", "choices": ["200 via alpha", "200 via beta", "429"], "answer": ["200 via alpha"]}}, {"title": "sales · small", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "Sales app", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "red"}, {"id": "gw", "type": "box", "x": 230, "y": 24, "w": 400, "h": 248, "tone": "red"}, {"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · up", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "blue"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① who? → sales team", "size": 19, "tone": "blue"}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② model allowed? small → yes", "size": 19, "tone": "blue"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ budget? 0+400≤1000 → yes", "size": 19, "tone": "blue"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ send to? alpha up → alpha", "size": 19, "tone": "blue"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "sales → small · 400 tokens", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "prompt: “summarize contract A”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "sales 400/1000", "size": 19, "tone": "red"}, {"id": "lh", "type": "text", "x": 30, "y": 392, "label": "log (redacted)", "size": 18, "tone": "mute"}, {"id": "log0", "type": "text", "x": 30, "y": 422, "label": "200 sales small: to alpha | summarize contract A", "size": 18, "tone": "red"}], "note": "Sales sends `small` with 400 tokens. It's the sales key, `small` is allowed, and 0+400 doesn't pass 1000. **alpha**, first in line for `small`, is up, so it goes there. It succeeded, so tokens used become 400.", "guess": {"ask": "The intern team calls large. Then?", "choices": ["200", "403", "429"], "answer": ["403"]}}, {"title": "intern · large", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "Sales app", "size": 19}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "mute"}, {"id": "app_key-intern", "type": "box", "x": 20, "y": 112, "w": 170, "h": 56, "label": "Intern app", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ar_key-intern", "type": "arrow", "x": 190, "y": 140, "x2": 230, "y2": 140, "tone": "red"}, {"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · up", "size": 19}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "mute"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① who? → intern team", "size": 19, "tone": "blue"}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② model allowed? large → no, 403", "size": 19, "tone": "red"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ not reached", "size": 19, "tone": "mute"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ not reached", "size": 19, "tone": "mute"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "intern → large · 100 tokens", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "prompt: “polish report”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "sales 400/1000", "size": 19}, {"id": "log0", "type": "text", "x": 30, "y": 422, "label": "200 sales small: to alpha | summarize contract A", "size": 18}, {"id": "log1", "type": "text", "x": 30, "y": 450, "label": "403 intern large: large not allowed | polish report", "size": 18, "tone": "red"}], "note": "The intern team calls `large`. The key is fine, but `large` is ==not on their allow-list==. It stops at ②: **403**. Nothing went to a provider, so it costs nothing and tokens used stay the same.", "guess": {"ask": "How is a request with an email address logged?", "choices": ["word for word", "redacted", "not at all"], "answer": ["redacted"]}}, {"title": "a request with personal data", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "Sales app", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "red"}, {"id": "app_key-intern", "type": "box", "x": 20, "y": 112, "w": 170, "h": 56, "label": "Intern app", "size": 19}, {"id": "ar_key-intern", "type": "arrow", "x": 190, "y": 140, "x2": 230, "y2": 140, "tone": "mute"}, {"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · up", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "blue"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① who? → sales team", "size": 19, "tone": "blue"}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② model allowed? small → yes", "size": 19, "tone": "blue"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ budget? 400+300≤1000 → yes", "size": 19, "tone": "blue"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ send to? alpha up → alpha", "size": 19, "tone": "blue"}, {"id": "q4", "type": "text", "x": 246, "y": 212, "label": "⑤ log → hide email, phone", "size": 19, "tone": "red"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "sales → small · 300 tokens", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "prompt: “reply to minji@example.com, 010-1234-5678”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "sales 700/1000", "size": 19, "tone": "red"}, {"id": "log1", "type": "text", "x": 30, "y": 450, "label": "403 intern large: large not allowed | polish report", "size": 18}, {"id": "log2", "type": "text", "x": 30, "y": 478, "label": "200 sales small: to alpha | reply to [email], [phone]", "size": 18, "tone": "red"}], "note": "This sales request contains an email address and a phone number. It passes and goes to **alpha**; tokens used become 700. The log keeps only ==text with [email] and [phone] in their place==. In this example only the log is redacted; the provider gets the original.", "guess": {"ask": "alpha is down. Sales calls small. Then?", "choices": ["503", "200 via beta", "200 via alpha"], "answer": ["200 via beta"]}}, {"title": "alpha down → beta", "add": [{"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · down", "size": 19, "tone": "mute"}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "mute"}, {"id": "pv_beta", "type": "box", "x": 680, "y": 160, "w": 200, "h": 64, "label": "beta · up", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "ag_beta", "type": "arrow", "x": 630, "y": 192, "x2": 680, "y2": 192, "tone": "blue"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ budget? 700+200≤1000 → yes", "size": 19, "tone": "blue"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ send to? alpha down → beta", "size": 19, "tone": "blue"}, {"id": "q4", "type": "text", "x": 246, "y": 212, "label": "⑤ log → hide email, phone", "size": 19, "tone": "mute"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "sales → small · 200 tokens", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "prompt: “tidy notes”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "sales 900/1000", "size": 19, "tone": "red"}, {"id": "log2", "type": "text", "x": 30, "y": 478, "label": "200 sales small: to alpha | reply to [email], [phone]", "size": 18}, {"id": "log3", "type": "text", "x": 30, "y": 506, "label": "200 sales small: to beta | tidy notes", "size": 18, "tone": "red"}], "note": "alpha has gone down. Sales calls `small` again. ①–③ pass; at ④ the gateway sees alpha is down and sends it to the next in line, **beta**. The app's code didn't change at all. Tokens used: 900.", "guess": {"ask": "Sales sends small with 200 more tokens. Then?", "choices": ["200", "429", "503"], "answer": ["429"]}}, {"title": "over budget", "add": [{"id": "pv_beta", "type": "box", "x": 680, "y": 160, "w": 200, "h": 64, "label": "beta · up", "size": 19}, {"id": "ag_beta", "type": "arrow", "x": 630, "y": 192, "x2": 680, "y2": 192, "tone": "mute"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ budget? 900+200>1000 → 429", "size": 19, "tone": "red"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ not reached", "size": 19, "tone": "mute"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "prompt: “Q3 outlook”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "sales 900/1000", "size": 19}, {"id": "log3", "type": "text", "x": 30, "y": 506, "label": "200 sales small: to beta | tidy notes", "size": 18}, {"id": "log4", "type": "text", "x": 30, "y": 534, "label": "429 sales small: over budget 900+200>1000 | Q3 outlook", "size": 18, "tone": "red"}], "note": "Sales sends `small` with 200 tokens again. 900+200=1100, which passes the budget of 1000. It stops at ③: **429**. It's stopped before reaching a provider, so no money is spent.", "guess": {"ask": "Someone calls with no team key. Then?", "choices": ["401", "403", "429"], "answer": ["401"]}}, {"title": "app with no key", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "Sales app", "size": 19}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "mute"}, {"id": "app_key-guest", "type": "box", "x": 20, "y": 184, "w": 170, "h": 56, "label": "App with no key", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ar_key-guest", "type": "arrow", "x": 190, "y": 212, "x2": 230, "y2": 212, "tone": "red"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① who? unknown key → 401", "size": 19, "tone": "red"}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② not reached", "size": 19, "tone": "mute"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ not reached", "size": 19, "tone": "mute"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "no key → small · 10 tokens", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "prompt: “hello”", "size": 18}, {"id": "log4", "type": "text", "x": 30, "y": 534, "label": "429 sales small: over budget 900+200>1000 | Q3 outlook", "size": 18}, {"id": "log5", "type": "text", "x": 30, "y": 562, "label": "401 ? small: unknown caller | hello", "size": 18, "tone": "red"}], "note": "An app with no team key calls. At ① nobody knows who this is: **401**. The other questions aren't even asked. It still gets a log line."}, {"title": "summary", "remove": ["card", "prompt"], "add": [{"id": "app_key-guest", "type": "box", "x": 20, "y": 184, "w": 170, "h": 56, "label": "App with no key", "size": 19}, {"id": "ar_key-guest", "type": "arrow", "x": 190, "y": 212, "x2": 230, "y2": 212, "tone": "mute"}, {"id": "gw", "type": "box", "x": 230, "y": 24, "w": 400, "h": 248}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① who?", "size": 19}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② model allowed?", "size": 19}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ budget?", "size": 19}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ send to?", "size": 19}, {"id": "sum0", "type": "text", "x": 30, "y": 304, "label": "stopped at: ① 401 · ② 403 · ③ 429", "size": 20, "tone": "blue"}, {"id": "sum1", "type": "text", "x": 30, "y": 338, "label": "alpha down, yet small still got 200 via beta", "size": 20, "tone": "blue"}, {"id": "log5", "type": "text", "x": 30, "y": 562, "label": "401 ? small: unknown caller | hello", "size": 18}], "note": "Six requests became six log lines: three 200s and three stopped (403, 429, 401). Sales used 900/1000, interns 0/300. Failed requests were ==not charged to the budget==."}]}
```
:::

A red box is where the work is happening now; blue text means passed, red text means stopped. The numbers on the right are each team's tokens used and budget. The log lines at the bottom are exactly the lines the code below prints.

## Why it works

1. **Shared jobs happen in one place.** Build authentication, rate limits and logging separately in every service and one will be missed. The Azure Architecture Center calls moving these shared jobs to the gateway gateway offloading.
2. **Only the gateway holds the real keys.** Apps hold only team keys, so if a team key leaks you cut off just that key. Cloudflare documents a Bring Your Own Keys (BYOK) feature that stores provider keys encrypted, and Azure API Management documents managed identities that authenticate without API keys.
3. **Budgets count tokens.** Cost grows with tokens, not with the number of requests. Azure API Management's `llm-token-limit` policy sets tokens per minute or a token quota per period for each consumer, and LiteLLM gives each virtual key its own models, budget and rate limits.
4. **Cheap questions first, and failures cost nothing.** If you don't know who it is, you can't ask anything else. Sending a request that will be blocked to a provider only spends money. So the questions go ①→④, and only successful requests are charged to the budget.
5. **Several destinations behind one alias.** Apps know only `small`; the gateway knows the order behind it. So when alpha goes down, the app's code stays the same. Cloudflare describes model aliases with fallbacks, and Azure API Management describes load balancing and a circuit breaker.
6. **Keep the log, but redacted.** Store prompts whole and the log becomes the most sensitive data store in the company. This example redacts only the log and sends the original to the provider. Some products, like Kong's AI Sanitizer, redact PII before it reaches the provider.

::: why
A gateway's power comes from "no exceptions". Because every request passes it, writing the key, budget, fallback and log rules once applies them to everyone. Turn it around: if even one path bypasses the door, all of those rules vanish on that path.
:::

## MCP gateways and operating policies

A model call is "talk", but a tool call is "action": it sends mail, edits files, makes payments. So an MCP gateway adds a few things on top of what an AI gateway does.

- **Open only registered servers.** Docker MCP Gateway runs MCP servers in isolated containers with restricted privileges and uses profiles to decide which servers are available. AgentCore Registry and Google's Agent Registry also keep approved tools in one catalog.
- **Filter the tool list per person.** Agent Router (formerly Envoy AI Gateway) describes a single tool catalog gathered from many MCP servers, filtered by who is asking.
- **Don't pass the pass along.** The MCP specification (2026-07-28 version) says an MCP server must check that an access token was issued for it (its audience) and must not accept or pass on any other token. So the gateway adds a separate credential for the system behind it. AgentCore Gateway calls this per-tool credential injection.
- **Log every call and block by policy.** Docker MCP Gateway documents built-in logging and call tracing, and AgentCore Policy documents intercepting each tool call before it runs and judging it against rules.

Once there is a gateway, there are policies to decide. The policy names in this table are ones that show up across several product docs; the example values are made up for this page.

| Policy | What to decide | Example |
|---|---|---|
| Access | Who may use which models and tools | Interns get `small` and read-only tools |
| Data classification | Which providers and regions each data class may go to | Customer personal data only to contracted providers |
| Retention | How long prompt and response logs are kept, and who may read them | Redacted logs for 30 days, security team only |
| Budgets | Caps per team, per person and per task, plus alerts | Alert at 80% of a team's budget |
| Incident response | The order for cutting keys, blocking agents and preserving logs | Revoke a leaked team key at once, then reissue |
| Versioning and pinning | Pin model versions, prompts and tool descriptions | Change only after rerunning evaluations |
| Change approval | How a new model or MCP server gets in | Opens only after review and registration |

The Microsoft Agent 365 docs likewise describe reviewing and approving agents before publishing them, and blocking a risky-looking agent right away. A policy only holds once it is in the gateway's configuration, not just in a table.

## Where it breaks

- **One door down means everything down.** A gateway easily becomes a single point of failure, and every request gains one more hop, which adds latency. Run several instances, in several regions, and monitor the gateway itself.
- **The log itself becomes a sensitive store.** Many products can log prompts and responses. Without redaction, retention limits and read permissions, the gateway can actually amplify the Sensitive Information Disclosure risk OWASP lists.
- **Token passthrough.** Hand a received pass straight to the API behind you and, as the MCP specification explains, you skip that API's security controls and the logs show the wrong identity. The specification explicitly forbids it.
- **Trusting the gateway alone.** Guardrails judge text and can miss things. Tool servers must still check permissions themselves. The MCP specification lists "treating claimed scopes in a token as sufficient without server-side authorization logic" as a common mistake.
- **Cost blow-ups from agent loops.** An agent can call a model dozens of times in one task. With only a daily team budget, one loop can eat the whole team's day. This is OWASP's Unbounded Consumption risk. Put a separate cap on each task.
- **Shadow MCP servers.** An employee who installs any MCP server on their own computer bypasses the gateway. The MCP specification warns that a compromised local MCP server can run any command with the client's privileges. Use a registry and device management to stop it.
- **A cache can hand out someone else's answer.** A semantic cache, which returns stored answers to similar questions, must be partitioned so answers don't cross teams or permission levels. This one is my own judgment.

Here are the picture's decisions as code. It uses only the standard library and never touches the network.

```python
import re

# Only the gateway knows these: provider keys (fake), model alias → providers in order, team rules
PROVIDER_KEYS = {"alpha": "sk-fake-alpha-0001", "beta": "sk-fake-beta-0002"}
UP = {"alpha": True, "beta": True}
ROUTES = {"small": ["alpha", "beta"], "large": ["alpha"]}
TEAMS = {"key-sales": {"team": "sales", "models": {"small", "large"}, "budget": 1000, "used": 0},
         "key-intern": {"team": "intern", "models": {"small"}, "budget": 300, "used": 0}}

EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[A-Za-z.]+")
PHONE = re.compile(r"(?<!\d)\d{2,3}-\d{3,4}-\d{4}(?!\d)")

def redact(text):
    return PHONE.sub("[phone]", EMAIL.sub("[email]", text))

def gateway(key, model, tokens):
    t = TEAMS.get(key)
    if t is None:
        return 401, "unknown caller"
    if model not in t["models"]:
        return 403, f"{model} not allowed"
    if t["used"] + tokens > t["budget"]:
        return 429, f"over budget {t['used']}+{tokens}>{t['budget']}"
    for name in ROUTES[model]:
        if UP[name]:
            secret = PROVIDER_KEYS[name]   # the app never sees this key
            t["used"] += tokens            # only successful calls count
            return 200, f"to {name}"
    return 503, "every provider is down"

def call(key, model, prompt, tokens):
    code, why = gateway(key, model, tokens)
    team = TEAMS[key]["team"] if key in TEAMS else "?"
    print(f"{code} {team} {model}: {why} | {redact(prompt)}")

call("key-sales", "small", "summarize contract A", 400)
call("key-intern", "large", "polish report", 100)
call("key-sales", "small", "reply to minji@example.com, 010-1234-5678", 300)
UP["alpha"] = False                      # provider alpha goes down
call("key-sales", "small", "tidy notes", 200)
call("key-sales", "small", "Q3 outlook", 200)
call("key-guest", "small", "hello", 10)
print({t["team"]: f"{t['used']}/{t['budget']}" for t in TEAMS.values()})
```

Output

```text
200 sales small: to alpha | summarize contract A
403 intern large: large not allowed | polish report
200 sales small: to alpha | reply to [email], [phone]
200 sales small: to beta | tidy notes
429 sales small: over budget 900+200>1000 | Q3 outlook
401 ? small: unknown caller | hello
{'sales': '900/1000', 'intern': '0/300'}
```

## Compared with

:::: compare
::: col
**API gateway**

Stands in front of ordinary web APIs. It counts requests, and centers on authentication, routing and rate limits.
:::
::: col
**AI and MCP gateway**

Stands in front of model providers and tool servers. It counts tokens and money, and adds model allow-lists, fallbacks, prompt inspection and per-tool permissions. The Azure API Management docs also say the AI gateway extends the existing API gateway rather than being a separate product.
:::
::::

Products checked in their documentation (as of 2026-12-22; only some of the documented features).

| Name | In front of | Documented features |
|---|---|---|
| Cloudflare AI Gateway | models | caching, spend and model access policies, rate limiting, model aliases and fallbacks, guardrails, data loss prevention (DLP), authentication, BYOK, logging |
| Kong AI Gateway | models, tools | cost-based limits, blocking disallowed topics (AI Prompt Guard), semantic cache, redacting PII before the provider (AI Sanitizer), APIs as MCP tools, OAuth2-scoped tool calls |
| LiteLLM AI Gateway | models, tools | self-hosted, 100+ providers behind one endpoint, per-virtual-key models, budgets and rate limits, per-request cost records, fallbacks and retries, PII masking, MCP tools |
| Agent Router (formerly Envoy AI Gateway) | models, tools | one OpenAI-compatible API, keys stay in the router, token limits per team, app or model, fallback, MCP tool list filtered per requester |
| Azure API Management AI gateway | models, tools | `llm-token-limit`, semantic caching, load balancing and circuit breaker, content safety checks, managed identity auth, prompt and completion logging, REST APIs as MCP servers |
| Amazon Bedrock AgentCore Gateway | mainly tools | APIs and Lambda as MCP tools, inbound and outbound authentication, per-tool credential injection, semantic tool search, routing across model providers |
| Docker MCP Gateway | tools | open source, MCP servers in isolated containers, credential injection, call logging and tracing, profiles |
| Google Agent Gateway | agents, tools | a central policy enforcement point for all agent tool calls, authentication management |

Compared with the switchboard, an operator sees only "who are you calling", but an AI gateway also sees "what are you saying" (the prompt). It can block more, and in exchange it holds something more sensitive.

## Check yourself

::: check
The intern team sends `large` with 400 tokens. What code comes back? And how does that change if you swap check ② (model) and check ③ (budget)? Guess first, then edit the code and check.

In the current order it's 403: the model check stops it first. Swap them and 0+400 is over 300, so it's 429. The same request is stopped for a different reason, and someone reading only the log might wrongly conclude "just raise the budget".
:::

::: check
With alpha and beta both down, sales calls `small`. What code comes back, and does the sales team's usage go up? Explain it in your own words.

503 "every provider is down". The budget is charged only for successful requests, so usage stays the same.
:::

::: check
Rebuild it without looking: write down the gateway's four questions and the HTTP status code when each answer is "no".

① who are you? → 401, ② is the model allowed? → 403, ③ is there budget left? → 429, ④ is any provider up? → 503. If all pass it's 200, and either way one redacted log line is written.
:::
