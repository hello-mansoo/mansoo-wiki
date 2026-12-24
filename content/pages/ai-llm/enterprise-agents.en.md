---
{
  "title": "How Enterprises Build an Agent per Employee",
  "summary": "Behind \"an agent for every employee\" sits one shared platform and seven parts every build needs: identity, data connectors, permissions, approval, logs, evaluation and cost limits."
}
---
## Why bother?

"Every employee will get their own AI agent." You hear this in company announcements a lot now. But what does it actually mean to build?

Let's start with what was actually said. Dates are the dates of the announcement or the report.

- **SK Telecom's newsroom (2026-03-30)** described three in-house platforms that let every employee, coders or not, build specialised AI, and called this the "one person, one AI agent" strategy SKT is aiming for.

> "This is the 'one person, one AI agent' that SKT is aiming for." (translated from Korean)

- **Kyunghyang Shinmun (2026-06-16)** reported that SK Group chairman Chey Tae-won proposed "one person, one agent" in his closing remarks at the Icheon Forum on June 13.
- **Money Today (2026-06-16)** reported SK Telecom's "AX Innovation 2.0" like this:

> "AI agents receive an employee number and are assigned an organization, a job and permissions." (translated from Korean)

- **Fortune (2026-07-01)** reported that Cisco would roll out AI agents to all of its roughly 90,000 employees, starting in its new fiscal year at the end of July. Each employee gets a personalized assistant, and the system routes each task to the most efficient model. Cisco's CFO Mark Patterson said the company builds its own AI stacks, and the article reports that much of the infrastructure is on premises.
- **Microsoft (2025-04-23)**, in its 2025 Work Trend Index, predicted that every employee becomes an "agent boss" who builds, delegates to and manages agents, and proposed a new metric: the "human-agent ratio".

Put these side by side and a pattern shows. "One each" does not mean building a separate thing per person. It means **one shared platform, with each employee's own permissions and settings on top**. Without that platform, every team holds its own model-provider keys, nobody knows who read which customer file, and the bill shows up at the end of the month.

## Names first

- **AI agent**: a program that takes a goal, lets a language model pick the next action, and calls tools until the job is done.
- **Agent identity**: a company account for the agent. Its sign-ins are logged, and its permissions can be granted and taken away.
- **Delegated access**: the agent works **on behalf of** an employee, with that employee's access.
- **Autonomous access**: the agent works **under its own name**, with access granted to the agent itself.
- **Connector**: a plug that links the agent to company systems such as mail, document stores, or a Customer Relationship Management (CRM) system. Today these are often built on a shared standard, the Model Context Protocol (MCP).
- **Retrieval-Augmented Generation (RAG)**: finding company documents first and showing them to the model along with the question.
- **Gateway**: the one door every model call and tool call from the agent must pass. Allow-lists, limits and logs are applied there, all at once.
- **Human-in-the-loop approval**: hard-to-undo actions (sending mail, paying, deleting) run only after a person presses "yes".
- **Audit log**: a record of "when, who, on whose behalf, what, and the result".
- **Evaluation**: grading the agent's answers and actions on a fixed set of test cases, rerun whenever the model or settings change.

The everyday picture is **a new hire's first day**. They get a badge (identity), door access for their department (permissions), accounts on company systems (connectors), sign-off for big decisions (approval), and a record of where they went (audit log). SK Telecom giving agents employee numbers turns this analogy into actual policy.

## Where we start

Take a made-up company with two employees.

| Employee | Team | What the employee may already do |
|---|---|---|
| minji | sales | read the CRM (`crm.read`), send mail (`mail.send`) |
| junho | intern | read the internal wiki (`wiki.read`) |

The company's agent platform has three rules.

1. Only three tools are wired into the agent: `crm.read`, `mail.send`, `wiki.read`. Deleting files (`file.delete`) is not wired in.
2. The agent works only by delegation, so it may do only **what the employee's access and the wired-in tools have in common (their intersection, ∩)**.
3. Once `mail.send` goes out it cannot be undone, so the employee must approve it first.

The log is empty. Five requests now arrive, one at a time.

## Step by step

Here is the rule. **A request passes company login → agent → gateway → company tools. The gateway asks, in order, "is this a wired-in tool → may this employee do it → does it need approval", and whatever the answer, it writes one log line.**

::: sketch
```json
{"caption": "One employee request goes through company login → agent → gateway → company tools → approval → log", "kind": "frames", "width": 900, "height": 600, "frames": [{"title": "start", "add": [{"id": "staff", "type": "box", "x": 20, "y": 50, "w": 120, "h": 80, "label": "Employee", "size": 20}, {"id": "login", "type": "box", "x": 170, "y": 50, "w": 170, "h": 80, "label": "Company login", "size": 20}, {"id": "agent", "type": "box", "x": 370, "y": 50, "w": 120, "h": 80, "label": "Agent", "size": 20}, {"id": "gw", "type": "box", "x": 520, "y": 50, "w": 150, "h": 80, "label": "Gateway", "size": 20}, {"id": "models", "type": "box", "x": 712, "y": 20, "w": 174, "h": 56, "label": "Model providers", "size": 19}, {"id": "tools", "type": "box", "x": 712, "y": 96, "w": 174, "h": 56, "label": "Company tools", "size": 19}, {"id": "a1", "type": "arrow", "x": 140, "y": 90, "x2": 170, "y2": 90, "tone": "mute"}, {"id": "a2", "type": "arrow", "x": 340, "y": 90, "x2": 370, "y2": 90, "tone": "mute"}, {"id": "a3", "type": "arrow", "x": 490, "y": 90, "x2": 520, "y2": 90, "tone": "mute"}, {"id": "a4", "type": "arrow", "x": 670, "y": 74, "x2": 712, "y2": 48, "tone": "mute"}, {"id": "a5", "type": "arrow", "x": 670, "y": 106, "x2": 712, "y2": 124, "tone": "mute"}, {"id": "pol0", "type": "text", "x": 30, "y": 176, "label": "minji (sales): crm.read · mail.send", "size": 19}, {"id": "pol1", "type": "text", "x": 30, "y": 208, "label": "junho (intern): wiki.read", "size": 19}, {"id": "pol2", "type": "text", "x": 30, "y": 240, "label": "wired-in tools: crm.read · mail.send · wiki.read", "size": 19, "tone": "mute"}, {"id": "pol3", "type": "text", "x": 30, "y": 272, "label": "needs approval: mail.send", "size": 19, "tone": "mute"}, {"id": "lh", "type": "text", "x": 30, "y": 340, "label": "log (empty so far)", "size": 19, "tone": "mute"}], "note": "Two employees: minji (sales) and junho (intern). Only three tools are wired into the agent, and `mail.send` needs approval. The log below is still empty.", "guess": {"ask": "Where does minji's request go first?", "choices": ["the agent", "company login", "company tools"], "answer": ["company login"]}}, {"title": "company login", "remove": ["pol0", "pol1", "pol2", "pol3"], "add": [{"id": "login", "type": "box", "x": 170, "y": 50, "w": 170, "h": 80, "label": "Company login", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "req", "type": "box", "x": 20, "y": 160, "w": 442, "h": 48, "label": "minji: “Summarize customer A's contract”", "size": 18, "tone": "red", "fill": "hachure"}, {"id": "pass", "type": "text", "x": 30, "y": 232, "label": "pass: for minji · only minji's access", "size": 19, "tone": "red"}, {"id": "lh", "type": "text", "x": 30, "y": 300, "label": "log (empty so far)", "size": 19, "tone": "mute"}], "note": "minji says \"Summarize customer A's contract.\" First, **company login** checks who she is and hands out a pass that works ==for minji, with only minji's access==. The agent carries that pass."}, {"title": "ask the model", "add": [{"id": "login", "type": "box", "x": 170, "y": 50, "w": 170, "h": 80, "label": "Company login", "size": 20}, {"id": "agent", "type": "box", "x": 370, "y": 50, "w": 120, "h": 80, "label": "Agent", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "models", "type": "box", "x": 712, "y": 20, "w": 174, "h": 56, "label": "Model providers", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "req", "type": "box", "x": 20, "y": 160, "w": 442, "h": 48, "label": "minji: “Summarize customer A's contract”", "size": 18}, {"id": "pass", "type": "text", "x": 30, "y": 232, "label": "pass: for minji · only minji's access", "size": 19}, {"id": "ck0", "type": "text", "x": 476, "y": 172, "label": "model on the allow-list? yes", "size": 19, "tone": "blue"}, {"id": "ck1", "type": "text", "x": 476, "y": 204, "label": "team budget left? yes", "size": 19, "tone": "blue"}, {"id": "ck2", "type": "text", "x": 476, "y": 236, "label": "model says: call crm.read", "size": 19, "tone": "red"}], "note": "Through the gateway, the agent asks a **model provider** what to do next. The gateway checks the model is allowed and the team has budget left. The model answers \"call crm.read\". The model ==only picks==; whether the call may happen is decided in the next step.", "guess": {"ask": "Whose access does the agent use to read the CRM?", "choices": ["its own", "minji's", "an admin's"], "answer": ["minji's"]}}, {"title": "read the CRM", "add": [{"id": "agent", "type": "box", "x": 370, "y": 50, "w": 120, "h": 80, "label": "Agent", "size": 20}, {"id": "gw", "type": "box", "x": 520, "y": 50, "w": 150, "h": 80, "label": "Gateway", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "models", "type": "box", "x": 712, "y": 20, "w": 174, "h": 56, "label": "Model providers", "size": 19}, {"id": "tools", "type": "box", "x": 712, "y": 96, "w": 174, "h": 56, "label": "Company tools", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ck0", "type": "text", "x": 476, "y": 172, "label": "① wired-in tool? yes", "size": 19, "tone": "blue"}, {"id": "ck1", "type": "text", "x": 476, "y": 204, "label": "② minji allowed? yes", "size": 19, "tone": "blue"}, {"id": "ck2", "type": "text", "x": 476, "y": 236, "label": "③ approval? not needed", "size": 19, "tone": "blue"}, {"id": "lh", "type": "text", "x": 30, "y": 300, "label": "log", "size": 19, "tone": "mute"}, {"id": "log0", "type": "text", "x": 30, "y": 336, "label": "1 for minji · crm.read → done", "size": 19, "tone": "red"}], "note": "The gateway asks three things in turn: is it a wired-in tool, may minji do this, is approval needed. Yes, yes, no. So the **company tools** read the CRM, and the first log line appears.", "guess": {"ask": "Does \"email the summary\" go out right away?", "choices": ["right away", "after minji approves", "blocked"], "answer": ["after minji approves"]}}, {"title": "email: waiting", "add": [{"id": "tools", "type": "box", "x": 712, "y": 96, "w": 174, "h": 56, "label": "Company tools", "size": 19}, {"id": "req", "type": "box", "x": 20, "y": 160, "w": 442, "h": 48, "label": "minji: “Email the summary to the customer”", "size": 18, "tone": "red", "fill": "hachure"}, {"id": "ck2", "type": "text", "x": 476, "y": 236, "label": "③ approval? needed → wait", "size": 19, "tone": "red"}, {"id": "appr", "type": "box", "x": 640, "y": 262, "w": 246, "h": 50, "label": "approve? → minji", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "log0", "type": "text", "x": 30, "y": 336, "label": "1 for minji · crm.read → done", "size": 19}, {"id": "log1", "type": "text", "x": 30, "y": 368, "label": "2 for minji · mail.send → on hold: waiting for approval", "size": 19, "tone": "red"}], "note": "minji says \"Email the summary to the customer.\" ① and ② pass, but `mail.send` is a ==tool that needs approval==. No email goes out yet; an approval request goes to minji. That is logged too."}, {"title": "email: approved", "add": [{"id": "gw", "type": "box", "x": 520, "y": 50, "w": 150, "h": 80, "label": "Gateway", "size": 20}, {"id": "tools", "type": "box", "x": 712, "y": 96, "w": 174, "h": 56, "label": "Company tools", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "req", "type": "box", "x": 20, "y": 160, "w": 442, "h": 48, "label": "minji: “Email the summary to the customer”", "size": 18}, {"id": "ck2", "type": "text", "x": 476, "y": 236, "label": "③ approval? needed → given", "size": 19, "tone": "blue"}, {"id": "appr", "type": "box", "x": 640, "y": 262, "w": 246, "h": 50, "label": "minji approved", "size": 19}, {"id": "log1", "type": "text", "x": 30, "y": 368, "label": "2 for minji · mail.send → on hold: waiting for approval", "size": 19}, {"id": "log2", "type": "text", "x": 30, "y": 400, "label": "3 for minji · mail.send → done", "size": 19, "tone": "red"}], "note": "minji checks the recipient and the text and **approves**. Now all three questions pass and the email goes out. Same tool, two log lines: before and after approval.", "guess": {"ask": "Intern junho asks for customer A's contract. Then?", "choices": ["done", "on hold", "refused"], "answer": ["refused"]}}, {"title": "the intern asks", "remove": ["appr"], "add": [{"id": "gw", "type": "box", "x": 520, "y": 50, "w": 150, "h": 80, "label": "Gateway", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "tools", "type": "box", "x": 712, "y": 96, "w": 174, "h": 56, "label": "Company tools", "size": 19}, {"id": "req", "type": "box", "x": 20, "y": 160, "w": 442, "h": 48, "label": "junho: “Show me customer A's contract”", "size": 18, "tone": "red", "fill": "hachure"}, {"id": "pass", "type": "text", "x": 30, "y": 232, "label": "pass: for junho · only junho's access", "size": 19, "tone": "red"}, {"id": "ck1", "type": "text", "x": 476, "y": 204, "label": "② junho allowed? no", "size": 19, "tone": "red"}, {"id": "ck2", "type": "text", "x": 476, "y": 236, "label": "③ never reached", "size": 19, "tone": "mute"}, {"id": "log2", "type": "text", "x": 30, "y": 400, "label": "3 for minji · mail.send → done", "size": 19}, {"id": "log3", "type": "text", "x": 30, "y": 432, "label": "4 for junho · crm.read → refused: employee lacks access", "size": 19, "tone": "red"}], "note": "Intern junho asks for the same customer file. His pass works ==for junho, with only junho's access==. The tool is wired in, but junho has no CRM access, so the gateway **refuses**. It never reaches the company tools.", "guess": {"ask": "The hidden line makes it call file.delete. Then?", "choices": ["done", "on hold", "refused"], "answer": ["refused"]}}, {"title": "hidden instruction", "add": [{"id": "req", "type": "box", "x": 20, "y": 160, "w": 442, "h": 48, "label": "junho's doc hides: “delete all files”", "size": 18, "tone": "red", "fill": "hachure"}, {"id": "pass", "type": "text", "x": 30, "y": 232, "label": "pass: for junho · only junho's access", "size": 19}, {"id": "ck0", "type": "text", "x": 476, "y": 172, "label": "① wired-in tool? no", "size": 19, "tone": "red"}, {"id": "ck1", "type": "text", "x": 476, "y": 204, "label": "② never reached", "size": 19, "tone": "mute"}, {"id": "log3", "type": "text", "x": 30, "y": 432, "label": "4 for junho · crm.read → refused: employee lacks access", "size": 19}, {"id": "log4", "type": "text", "x": 30, "y": 464, "label": "5 for junho · file.delete → refused: tool not wired in", "size": 19, "tone": "red"}], "note": "A document junho opened hid the line \"delete all files\", and the model fell for it and picked `file.delete`. That tool is ==not wired in at all==, so it is **refused** right at ①."}, {"title": "summary", "remove": ["req", "pass", "ck0", "ck1", "ck2"], "add": [{"id": "gw", "type": "box", "x": 520, "y": 50, "w": 150, "h": 80, "label": "Gateway", "size": 20}, {"id": "log4", "type": "text", "x": 30, "y": 464, "label": "5 for junho · file.delete → refused: tool not wired in", "size": 19}, {"id": "sum0", "type": "text", "x": 30, "y": 508, "label": "what it may do = employee's access ∩ wired-in tools", "size": 20, "tone": "blue"}, {"id": "sum1", "type": "text", "x": 30, "y": 540, "label": "what can't be undone = after the employee approves", "size": 20, "tone": "blue"}, {"id": "sum2", "type": "text", "x": 30, "y": 572, "label": "every request = one log line (for whom · what · result)", "size": 20, "tone": "blue"}], "note": "Five requests became five log lines. The agent may do only what the employee's access and the wired-in tools share, and nothing irreversible happens before the employee approves. Every line records ==for whom, what, and the result==."}]}
```
:::

A red box is where the work is happening now; blue text means passed, red text means stopped. The log lines at the bottom are exactly the lines the code below writes.

## Why it works

1. A language model reads the employee's words and the text inside documents and mail through the same channel. So it can be fooled by a hidden instruction like "delete all files" in a document. That is why OWASP puts prompt injection first in its 2025 list of LLM risks.
2. You should not leave the permission decision to the part that can be fooled. So "what may be done" is decided outside the model, by code in the gateway and the tools.
3. With delegation, the agent can never do more than the employee can. Microsoft's Entra Agent ID documentation describes delegated access as acting on behalf of users "using access rights given to the user", with the user choosing which rights to delegate.
4. Mistakes can still happen inside those rights. So actions that can't be undone get one more check by a person. Among its mitigations for Excessive Agency, OWASP recommends requiring a human to approve high-impact actions.
5. Only if every request passes one door can allow-lists, limits and logs be applied without gaps. With several doors, one always gets missed.
6. Only with a log can you answer "who did what, on whose behalf" after an incident. The Entra Agent ID documentation also states that all agent authentication and activity is logged.

::: why
Narrow what the agent may do to "employee's access ∩ wired-in tools", have a person check anything irreversible, and send everything through one door that logs it. Drop any one of the three and, after an incident, all you can say is "the agent did it on its own".
:::

## What this assumes

::: assume
- **An announcement is not a rollout.** The quotes above are plans and directions. The Cisco article did not give the cost, and in what I could find (as of 2026-12-22) no one has published how many employees actually use their agent each day.
- **"One each" may be more message than count.** It can be a signal to "go try AI" and a training goal. Also, some products, such as Microsoft Agent 365, are licensed per user, so the slogan matches the seller's unit too. That last point is my reading.
- **Official docs describe features, not results.** The product notes below repeat only what each company's documentation says.
:::

What does real data say? Kyunghyang Shinmun (2026-06-16) cited an IBM survey of technology executives: 77% said AI adoption is moving faster than their company's governance can keep up, and humans had to correct unexpected agent behavior 54 times per company on average last year. I could not check the original survey. If those numbers hold, the platform for managing agents is lagging behind the handing-out of agents.

There is another explanation too. Some "agents" may be existing company chatbots or search tools with a new name. To tell them apart, ask three things: does it call tools and act, with whose access, and is it logged?

## Where it breaks

- **Running everyone through one broad service account.** If the agent works with a single admin account, it reads sales files even when the intern asks. A less-privileged person ends up steering a more-privileged agent; security people call this the confused deputy problem.
- **Hidden instructions in documents.** The more tools you wire in, the more damage a fooled agent can do. Wire in only what is needed. This is least privilege.
- **Passing tokens straight through.** Don't hand an employee's pass (token) unchanged to another system. The MCP specification says an MCP server must not accept or pass on tokens that were not issued for it. The AI and MCP gateway page goes into this.
- **Agents with no owner.** When the employee who built an agent leaves, the agent stays. Microsoft Agent 365's documentation has a feature just for finding agents that lost their owner and assigning a new one. SK Telecom's plan to manage agents "from joining to leaving" targets the same problem.
- **Loops and cost.** An agent that keeps calling the same tool keeps adding token costs. OWASP files this under Unbounded Consumption. Put a cap on each task, each employee and each team.
- **Names change fast.** As of 2026-12-22, Google calls the next form of Vertex AI the Gemini Enterprise Agent Platform (April 2026), and OpenAI announced that Agent Builder is no longer offered from 2026-11-30. Remembering the "parts" below lasts longer than remembering product names.

Here are the picture's decisions as code.

```python
# What each employee may already do, the tools wired to the agent, and the tools that need approval (all fake)
USERS = {"minji": {"team": "sales", "can": {"crm.read", "mail.send"}},
         "junho": {"team": "intern", "can": {"wiki.read"}}}
AGENT_TOOLS = {"crm.read", "mail.send", "wiki.read"}
NEEDS_APPROVAL = {"mail.send"}
log = []

def run(user, tool, approved_by=None):
    if tool not in AGENT_TOOLS:
        result = "refused: tool not wired in"
    elif tool not in USERS[user]["can"]:
        result = "refused: employee lacks access"
    elif tool in NEEDS_APPROVAL and approved_by != user:
        result = "on hold: waiting for approval"
    else:
        result = "done"
    log.append(f"for {user} · {tool} → {result}")   # one line, whatever happened
    return result

run("minji", "crm.read")
run("minji", "mail.send")
run("minji", "mail.send", approved_by="minji")
run("junho", "crm.read")
run("junho", "file.delete")
for i, line in enumerate(log, 1):
    print(i, line)
```

Output

```text
1 for minji · crm.read → done
2 for minji · mail.send → on hold: waiting for approval
3 for minji · mail.send → done
4 for junho · crm.read → refused: employee lacks access
5 for junho · file.delete → refused: tool not wired in
```

## Compared with

There are three broad routes to this platform. The examples list only names and features I checked in each company's official documentation on 2026-12-22.

| Route | What you do | Examples checked in the docs |
|---|---|---|
| ① Buy it | Turn on the assistant and agents built into your work apps, and build more with low-code tools | Microsoft 365 Copilot (the app is now called Microsoft Copilot) and Copilot Studio, with Microsoft Agent 365 for management · Google's Gemini Enterprise app · Salesforce Agentforce · OpenAI Frontier (only a limited set of customers at its 2026-02 launch) |
| ② Build on a cloud agent runtime | The cloud runs execution, memory, identity, tool connections and monitoring; you bring the agent logic | Amazon Bedrock AgentCore · Microsoft Foundry Agent Service · Google Gemini Enterprise Agent Platform |
| ③ Build with an SDK | You write the agent loop in code and choose where it runs and which management parts to use | OpenAI Agents SDK · Claude Agent SDK · LangGraph |

The routes are not either-or. The Microsoft Foundry docs explain how to run code written with LangGraph, the OpenAI Agents SDK or the Claude Agent SDK as a hosted agent, and the AgentCore docs say it works with many open-source frameworks and models. Writing with ③ and running on ② is spelled out in the docs.

:::: compare
::: col
**Buy it (①)**

Quick to start, and it lives inside the mail and document apps people already use. But it connects deeply only within that vendor's products, and licences scale with headcount.
:::
::: col
**Build it (② · ③)**

You can fit it to your own systems and the models you want. Cisco's "pick a model per task" belongs here. But identity, permissions, approval, logging and evaluation are yours to get right.
:::
::::

Whichever route you take, the parts you cannot skip are the same.

| Part | What goes wrong without it | Examples in the docs |
|---|---|---|
| Identity | Nobody knows who did it | Entra Agent ID, AgentCore Identity, Google Agent Identity |
| Company data connections | It answers from generic knowledge | MCP, Copilot Studio connectors, AgentCore Gateway, Foundry toolboxes |
| Permissions that follow the employee | The intern sees sales files | Delegated access (Entra Agent ID), access scoped by user permissions (Microsoft Copilot) |
| Approval for risky actions | Mail or payments go out by mistake | Human-in-the-loop features in the OpenAI Agents SDK and LangGraph |
| Logs and monitoring | Incidents can't be explained | AgentCore Observability, Agent 365's Purview activity records |
| Evaluation | Swapping models quietly makes it worse | AgentCore Evaluations, Copilot Studio evaluations, Frontier's evaluation features |
| Cost limits | One loop eats the monthly budget | Agent 365 spending limits per group and user |

Compared with human employees, identity, permissions, sign-off and records are policies companies already have. What's new is that agents move **much faster and much more** than people, and **can be fooled by text**. So the same policies have to run as code, automatically, on every request.

## Check yourself

::: check
Suppose junho's agent works not by delegation but under its own account, which can read sales files (autonomous access). What changes? Explain it in your own words.

The agent reads customer files that junho himself cannot. That's the confused deputy problem. The log also shows only the agent's name, so who asked for it gets blurry. So work that employees ask for should run by delegation, and autonomous access should be kept narrow, for fixed jobs nobody asks for directly.
:::

::: check
In the code, what happens if junho approves minji's email (`approved_by="junho"`)? Guess first, then check with the code.

"on hold: waiting for approval". The condition `approved_by != user` requires the employee who asked to approve it themselves.
:::

::: check
Rebuild it without looking: write down the order a request passes through, and the three questions the gateway asks in turn.

Employee → company login (who is this, on whose behalf) → agent (asks the model for the next action) → gateway → company tools → log. The three questions: ① is it a wired-in tool ② may this employee do it ③ does it need approval.
:::
