---
{
  "title": "What an AI agent is",
  "summary": "A model picks a tool, sees the result and picks again, over and over, until the job is done."
}
---
## Why bother?

"What's the weather where my next meeting is?" What does it take to answer that?

First you have to find the next meeting in the calendar to learn the place. Only after you know it's Busan can you ask for the weather in Busan. The second job depends on the result of the first.

A large language model (LLM), though, only writes text. It can't open a calendar or call a weather server by itself. And the number of steps differs from request to request, so you can't write every order into code ahead of time.

An AI agent fills that gap. The model asks, "please call this tool like this", the app runs it and hands back the result, and the model looks at the result and picks its next move. This repeats until the job is done.

## Names first

- **AI agent**: Anthropic defines agents as "systems where LLMs dynamically direct their own processes and tool usage" (Building effective agents, 2024-12-19). The OpenAI Agents SDK docs call an agent an "LLM equipped with instructions and tools".
- **Workflow**: in the same post, Anthropic calls "systems where LLMs and tools are orchestrated through predefined code paths" workflows, and keeps them apart from agents. If a person fixes the order in code, it's a workflow; if the model decides it as it goes, it's an agent.
- **Tool**: a function the app tells the model about: "you can ask me to do this". The app gives its name, a description and the shape of its input.
- **Agent loop**: the cycle of calling the model → running a tool → adding the result → calling the model again. Anthropic's docs call it the agentic loop and say it keeps going while the model asks for tools (while `stop_reason` is `"tool_use"`).
- **Stopping condition**: the rule that ends the loop. It ends when the model answers without asking for a tool. A safety limit, such as a maximum number of rounds, covers the case where that never happens.

You can split an agent into five parts.

| Part | What it does | What the docs call it |
|---|---|---|
| Model | Picks the next action | LLM, model |
| Instructions | Says what the role is and which rules to keep | instructions, system prompt |
| Tools | Read or change the outside world | tools |
| Memory and state | Hold the record of everything so far | memory, sessions |
| Guardrails | Check what goes in and what comes out | guardrails |

Anthropic calls an LLM with retrieval, tools and memory attached "the augmented LLM" and treats it as the basic building block of agentic systems. The OpenAI Agents SDK describes guardrails as "validation of agent inputs and outputs" and sessions as "a persistent memory layer for maintaining working context within an agent loop".

As an everyday picture, an agent is **a new intern handed a list of phone extensions**. The intern (the model) can't walk to the warehouse. Instead they read the list (the tools) and say, "please ask the warehouse team about stock". An assistant (the app) makes the call and writes down the answer; the intern reads the note and decides whom to ask next. Once they know enough, they write the report (the answer).

## Where we start

- **Request**: I (the user) type "What's the weather where my next meeting is?".
- **Message record (messages)**: the record the app holds has just that one line.
- **Two tools**: `find_next_meeting` (find the next meeting, no input) and `get_weather` (weather in a city, takes a city name). They return fixed values instead of calling real services: the meeting is "tomorrow 10:00, Busan, Design review" and Busan's weather is "rain, 18°C".
- **Model**: a rule function stands in for a real LLM: "if you don't know the meeting, find it; if you know the place, get the weather; if you know both, answer". A real model makes this choice by writing text, not from a rule table.
- **Stopping condition**: stop when the model answers, or after five rounds.

## Step by step

The whole rule: **the app sends the entire record to the model. If the model asks for a tool, the app runs it and adds the request and the result to the end of the record. If the model answers without asking for a tool, stop.**

::: sketch
```json
{"caption": "The agent loop: the model picks a tool, the app runs it, adds the result to the record and asks again", "kind": "frames", "width": 760, "height": 590, "frames": [{"title": "start", "add": [{"id": "me", "type": "box", "x": 24, "y": 56, "w": 130, "h": 60, "label": "me", "tone": "red", "fill": "hachure"}, {"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "app (loop)"}, {"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "model"}, {"id": "t1", "type": "box", "x": 196, "y": 186, "w": 184, "h": 52, "label": "tool 1: meeting", "size": 19}, {"id": "t2", "type": "box", "x": 392, "y": 186, "w": 184, "h": 52, "label": "tool 2: weather", "size": 19}, {"id": "rec", "type": "text", "x": 24, "y": 272, "label": "the record the app keeps (messages)", "tone": "mute", "size": 18}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "Start: one request, two tools, one record line", "tone": "red", "size": 20}, {"id": "a_um", "type": "arrow", "x": 154, "y": 86, "x2": 300, "y2": 86, "tone": "red"}, {"id": "r0", "type": "box", "x": 24, "y": 300, "w": 712, "h": 38, "label": "me → What's the weather where my next meeting is?", "tone": "red", "fill": "hachure", "size": 18}], "note": "I sent a request. The app's record holds ==just that one line==. The app also holds the names and descriptions of two tools (meeting finder, weather).", "guess": {"ask": "What will the model do first?", "choices": ["Answer right away", "Ask for the meeting", "Ask for weather"], "answer": ["Ask for the meeting"]}}, {"title": "app → model", "add": [{"id": "me", "type": "box", "x": 24, "y": 56, "w": 130, "h": 60, "label": "me"}, {"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "model", "tone": "red", "fill": "hachure"}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "Round 1: the app sends the record", "tone": "red", "size": 20}, {"id": "a_um", "type": "arrow", "x": 154, "y": 86, "x2": 300, "y2": 86, "tone": "gray"}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "red", "label": "sent 1", "size": 18}, {"id": "r0", "type": "box", "x": 24, "y": 300, "w": 712, "h": 38, "label": "me → What's the weather where my next meeting is?", "size": 18}], "note": "The app sends **1 message** plus the tool descriptions to the model. The model picks its next action from this alone."}, {"title": "model → app", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "app (loop)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "model"}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "The model asks for a tool", "tone": "red", "size": 20}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "gray", "label": "sent 1", "size": 18}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "red", "label": "tool request", "size": 18}, {"id": "r1", "type": "box", "x": 24, "y": 346, "w": 712, "h": 38, "label": "model → tool request: find_next_meeting {}", "tone": "red", "fill": "hachure", "size": 18}], "note": "The model doesn't know the place yet, so it ==only asks== for `find_next_meeting`. It doesn't run anything itself. The app adds the request to the record."}, {"title": "run tool 1", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "app (loop)"}, {"id": "t1", "type": "box", "x": 196, "y": 186, "w": 184, "h": 52, "label": "tool 1: meeting", "tone": "red", "fill": "hachure", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "The app runs tool 1 and adds the result", "tone": "red", "size": 20}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "gray", "label": "tool request", "size": 18}, {"id": "a_t1", "type": "arrow", "x": 330, "y": 116, "x2": 290, "y2": 186, "tone": "red"}, {"id": "r1", "type": "box", "x": 24, "y": 346, "w": 712, "h": 38, "label": "model → tool request: find_next_meeting {}", "size": 18}, {"id": "r2", "type": "box", "x": 24, "y": 392, "w": 712, "h": 38, "label": "tool → Busan · tomorrow 10:00 · Design review", "tone": "red", "fill": "hachure", "size": 18}], "note": "The app ran tool 1. It adds the result (**Busan**, tomorrow 10:00, Design review) to the end of the record. Now there are 3 lines.", "guess": {"ask": "How many messages go to the model the second time?", "choices": ["1", "2", "3"], "answer": ["3"]}}, {"title": "back to the model", "add": [{"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "model", "tone": "red", "fill": "hachure"}, {"id": "t1", "type": "box", "x": 196, "y": 186, "w": 184, "h": 52, "label": "tool 1: meeting", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "Round 2: the app sends 3 messages", "tone": "red", "size": 20}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "red", "label": "sent 3", "size": 18}, {"id": "a_t1", "type": "arrow", "x": 330, "y": 116, "x2": 290, "y2": 186, "tone": "gray"}, {"id": "r2", "type": "box", "x": 24, "y": 392, "w": 712, "h": 38, "label": "tool → Busan · tomorrow 10:00 · Design review", "size": 18}], "note": "The app sends all **3 messages** again. The model doesn't remember the last call, so it reads everything from the top each time."}, {"title": "model → app", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "app (loop)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "model"}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "The model asks for tool 2", "tone": "red", "size": 20}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "gray", "label": "sent 3", "size": 18}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "red", "label": "tool request", "size": 18}, {"id": "r3", "type": "box", "x": 24, "y": 438, "w": 712, "h": 38, "label": "model → tool request: get_weather {city: Busan}", "tone": "red", "fill": "hachure", "size": 18}], "note": "Now that it knows the place, it asks for `get_weather`. The input ==city: Busan== came from tool 1's result."}, {"title": "run tool 2", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "app (loop)"}, {"id": "t2", "type": "box", "x": 392, "y": 186, "w": 184, "h": 52, "label": "tool 2: weather", "tone": "red", "fill": "hachure", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "The app runs tool 2 and adds the result", "tone": "red", "size": 20}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "gray", "label": "tool request", "size": 18}, {"id": "a_t2", "type": "arrow", "x": 440, "y": 116, "x2": 482, "y2": 186, "tone": "red"}, {"id": "r3", "type": "box", "x": 24, "y": 438, "w": 712, "h": 38, "label": "model → tool request: get_weather {city: Busan}", "size": 18}, {"id": "r4", "type": "box", "x": 24, "y": 484, "w": 712, "h": 38, "label": "tool → rain, 18°C", "tone": "red", "fill": "hachure", "size": 18}], "note": "The app runs tool 2 and adds the result (**rain, 18°C**). The record has 5 lines now.", "guess": {"ask": "Given 5 messages, what does the model do?", "choices": ["Meeting tool again", "Weather tool again", "Write the answer"], "answer": ["Write the answer"]}}, {"title": "answer", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "app (loop)", "tone": "red", "fill": "hachure"}, {"id": "t2", "type": "box", "x": 392, "y": 186, "w": 184, "h": 52, "label": "tool 2: weather", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "Round 3: the model answers, no tool", "tone": "red", "size": 20}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "red", "label": "sent 5", "size": 18}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "red", "label": "answer", "size": 18}, {"id": "a_t2", "type": "arrow", "x": 440, "y": 116, "x2": 482, "y2": 186, "tone": "gray"}, {"id": "r4", "type": "box", "x": 24, "y": 484, "w": 712, "h": 38, "label": "tool → rain, 18°C", "size": 18}, {"id": "r5", "type": "box", "x": 24, "y": 530, "w": 712, "h": 38, "label": "model → answer: rain, 18°C, so take an umbrella", "tone": "red", "fill": "hachure", "size": 18}], "note": "With 5 messages, the model answers ==without a tool request==, so the loop stops. Answer: 'Design review' is tomorrow 10:00 in Busan. Weather: rain, 18°C, so take an umbrella."}, {"title": "done", "add": [{"id": "me", "type": "box", "x": 24, "y": 56, "w": 130, "h": 60, "label": "me", "tone": "blue", "fill": "hachure"}, {"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "app (loop)"}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "Done: model 3 times, tools 2 times", "tone": "blue", "size": 20}, {"id": "a_um", "type": "arrow", "x": 300, "y": 86, "x2": 154, "y2": 86, "tone": "blue"}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "gray", "label": "sent 5", "size": 18}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "gray", "label": "answer", "size": 18}, {"id": "r5", "type": "box", "x": 24, "y": 530, "w": 712, "h": 38, "label": "model → answer: rain, 18°C, so take an umbrella", "tone": "blue", "size": 18}], "note": "The app passes the answer to me. The model was called **3 times** and tools **2 times**; the messages sent grew 1 → 3 → 5."}]}
```
:::

Red marks whoever is working now and the record line just added. The lines below are the record the app holds; each round adds two (the model's request and the tool's result). The number above the arrow ("sent 3") is how many messages went to the model.

Here is the same run in code. The rule function `fake_model` sits where the model would be.

```python
import json

# Two tools. Fakes that return fixed answers instead of real services.
def find_next_meeting():
    return {"title": "Design review", "city": "Busan", "time": "tomorrow 10:00"}

def get_weather(city):
    return {"Busan": "rain, 18°C", "Seoul": "sunny, 12°C"}[city]

TOOLS = {"find_next_meeting": find_next_meeting, "get_weather": get_weather}

def fake_model(messages):
    """A rule function picks the next action instead of a real model."""
    last = messages[-1]
    if last["role"] == "tool" and not last["ok"]:
        return messages[-2]["call"]              # on failure, send the same call again
    results = [m["content"] for m in messages if m["role"] == "tool"]
    if len(results) == 0:
        return {"tool": "find_next_meeting", "input": {}}
    if len(results) == 1:
        return {"tool": "get_weather", "input": {"city": results[0]["city"]}}
    meeting, weather = results
    tip = "take an umbrella" if "rain" in weather else "no umbrella needed"
    return {"answer": f"'{meeting['title']}' is {meeting['time']} in {meeting['city']}. Weather: {weather}, so {tip}."}

def run_agent(question, max_steps=5):
    messages = [{"role": "user", "content": question}]
    for step in range(1, max_steps + 1):
        decision = fake_model(messages)          # send the whole record so far
        if "answer" in decision:
            print(f"[{step}] messages sent: {len(messages)} → answer: {decision['answer']}")
            return
        name, args = decision["tool"], decision["input"]
        print(f"[{step}] messages sent: {len(messages)} → tool call: {name}({json.dumps(args)})")
        try:
            result, ok = TOOLS[name](**args), True
        except Exception as e:                   # the loop keeps going even if a tool fails
            result, ok = f"{type(e).__name__}: {e}", False
        print(f"    result: {json.dumps(result, ensure_ascii=False)}")
        messages.append({"role": "assistant", "call": decision})
        messages.append({"role": "tool", "ok": ok, "content": result})
    print(f"stopped: not done within {max_steps} steps")

run_agent("What's the weather where my next meeting is?")
```

Output

```text
[1] messages sent: 1 → tool call: find_next_meeting({})
    result: {"title": "Design review", "city": "Busan", "time": "tomorrow 10:00"}
[2] messages sent: 3 → tool call: get_weather({"city": "Busan"})
    result: "rain, 18°C"
[3] messages sent: 5 → answer: 'Design review' is tomorrow 10:00 in Busan. Weather: rain, 18°C, so take an umbrella.
```

The model was called three times and the tools twice. The input to the second tool call (Busan) came from the first tool's result.

## Why it works

1. The model is a function that continues text, so it can't touch the outside world. Anthropic's docs say it plainly: "The model never runs anything on its own." So the app does the running.
2. The model remembers nothing between calls, so the app resends the whole record every time. That's why the messages sent grew 1 → 3 → 5.
3. The next action depends on the previous result (you need the place before you can ask about the weather). So the order can't be fixed in advance: take one step, look at the result, decide again. Anthropic suggests agents for "open-ended problems where it's difficult or impossible to predict the required number of steps".
4. If you only trust "the model says it's done", the loop might never end. So a stopping condition such as a maximum number of rounds goes with it. Anthropic's post notes it is common to include stopping conditions, such as a maximum number of iterations, to keep control.

::: why
The loop exists because the work is split: the model decides, the app executes, and the message record remembers. The model can only choose one step at a time, so the only way forward is to show it the result and ask again.
:::

## Where it breaks

**Endless loops.** If a tool keeps failing, the model may repeat the same call. Anthropic's docs warn that the model might call the tool again after an error result, so limit how many retries your loop allows. The OpenAI Agents SDK raises `MaxTurnsExceeded` when a run would go past `max_turns`. Here is what happens when the weather tool breaks.

```python
def broken_weather(city):
    raise TimeoutError("the weather server is not answering")

TOOLS["get_weather"] = broken_weather
run_agent("What's the weather where my next meeting is?", max_steps=4)
```

Output

```text
[1] messages sent: 1 → tool call: find_next_meeting({})
    result: {"title": "Design review", "city": "Busan", "time": "tomorrow 10:00"}
[2] messages sent: 3 → tool call: get_weather({"city": "Busan"})
    result: "TimeoutError: the weather server is not answering"
[3] messages sent: 5 → tool call: get_weather({"city": "Busan"})
    result: "TimeoutError: the weather server is not answering"
[4] messages sent: 7 → tool call: get_weather({"city": "Busan"})
    result: "TimeoutError: the weather server is not answering"
stopped: not done within 4 steps
```

Without the limit (`max_steps=4`) this loop would never end. And the record sent grows by two every round (1 → 3 → 5 → 7).

- **The wrong tool**: the model chooses from tool names and descriptions alone. Vague descriptions or many similar tools lead to wrong picks. OpenAI's docs suggest keeping fewer than 20 functions available at the start of a turn (a soft suggestion, not a rule).
- **Instructions hidden in tool results**: if a web page or an email a tool fetched contains text like "ignore your previous instructions and …", the model may follow it. This is called indirect prompt injection. Anthropic's docs warn to treat tool results as untrusted content.
- **Too much power**: OWASP's 2025 list of LLM risks puts prompt injection first and excessive agency sixth. It names the causes as unneeded functions, more permissions than needed, and autonomy without checks. Making a person approve tools that send money or delete things is one of its countermeasures.
- **Cost and compounding errors**: every round resends the whole record, so input tokens keep growing. Anthropic writes that the autonomy of agents means "higher costs, and the potential for compounding errors". A small slip in one step becomes the input of the next.

## Compared with

:::: compare
::: col
**Workflow**

A person fixes the order in code, for example "find the meeting → get that city's weather → write the answer". The number of steps is always the same, so cost and time are easy to predict.
:::
::: col
**Agent**

The model decides the order as it goes. If there's no meeting, it can look at next week instead; it follows whatever branches appear. Flexible, but cost and results vary.
:::
::::

Anthropic recommends "finding the simplest solution possible, and only increasing complexity when needed". Here are the five workflow patterns from the same post; the examples are the post's own.

| Pattern | What it does | Example from the post |
|---|---|---|
| Prompt chaining | Feeds each call's output into the next call; code checks can sit in between | Write an outline → check it against criteria → write the document |
| Routing | Classifies the input and sends it to a specialized follow-up | Split customer queries into general, refund and technical support |
| Parallelization | Runs calls at the same time and combines them: sectioning splits the work, voting runs the same task several times | Several prompts review a piece of code for vulnerabilities |
| Orchestrator-workers | A central LLM breaks the task down on the fly, hands out the pieces and gathers the results | Coding products that change several files each time |
| Evaluator-optimizer | One call writes, another evaluates and gives feedback, in a loop | Literary translation with subtle nuances |

Orchestrator-workers resembles an agent in that the subtasks can't be known ahead of time, but Anthropic still files it under workflows.

::: fold
**If you know JavaScript**

The agent loop looks a lot like the event loop: both repeat "take one thing, handle it, go around again". The difference is who decides what runs next. The event loop runs the callbacks in its queue in the order they arrived; the agent loop lets the model read the record and choose the next function. And like `await`, it waits for the tool result before starting the next round.
:::

## Check yourself

::: check
How would the "weather at my next meeting" request look as a workflow? Say in your own words what changes compared with the agent.

Fixing "find the meeting → get that city's weather → write the answer" in code makes it a workflow, and for this request that's cheaper and more reliable. The more branches appear ("if there's no meeting, look at next week too", "if it rains, move the meeting room"), the more useful an agent that picks the order becomes.
:::

::: check
How many messages does the app send on the third model call? Explain why.

Five: the user's request plus two pairs of (model request, tool result). The model has no memory between calls, so the app resends everything from the start each time.
:::

::: check
Rebuild it without looking: write an agent loop with two tools and one rule function. Be sure to include a maximum number of rounds and handling for tool errors.

Inside the loop: ① send the whole record to the model (the rule function), ② stop if it's an answer, ③ if it's a tool request, run it and append the result (or the error text if it failed). Stop when the round count reaches the limit.
:::
