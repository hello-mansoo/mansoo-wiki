---
{
  "title": "Tool calling (function calling)",
  "summary": "The model only writes a request to call a tool; the app checks it and runs it."
}
---
## Why bother?

"How warm is Seoul right now?" How does a model answer that?

A model only knows the text it saw during training. It doesn't know today's temperature. And it can't connect to a weather server either: all it does is continue text.

Tool calling sets up an agreement between the two. The app sends a definition, "here is a function you can use", and the model writes **a request in a fixed shape**: "call that function with this input". The app runs the function as requested and returns the result; the model reads it and finishes the answer. Anthropic's docs call this a contract between your application and the model, and say: "The model never runs anything on its own."

The same docs give a telltale sign: if you are writing a regex to pull a decision out of the model's free text, that decision should have been a tool call.

## Names first

- **Tool calling, function calling**: two names for the same thing. Anthropic writes "tool use (also called function calling)"; OpenAI's guide is titled Function calling.
- **Tool definition**: the description of a function that the app sends to the model. It has a name, a description and the shape of its input (`input_schema` at Anthropic, `parameters` at OpenAI).
- **JSON Schema**: a standard vocabulary for saying what shape JSON data must have. This page uses five words from it: the kind of value (`type`), the list of fields in an object (`properties`), the fields that must be present (`required`), a list of allowed values (`enum`), and whether fields outside the list are allowed (`additionalProperties`).
- **Tool-use request**: the request the model writes. A `tool_use` block at Anthropic, a `function_call` item at OpenAI.
- **Tool result**: the outcome the app sends back. A `tool_result` block at Anthropic, a `function_call_output` item at OpenAI.
- **Call id**: a number that pairs each request with its result. Anthropic copies the request's `id` into the result's `tool_use_id`; OpenAI puts the same `call_id` on both.

As an everyday picture, think of **an order slip in a restaurant**. The menu (the tool definition) lists each dish, a description and the options you can pick. The customer (the model) can't walk into the kitchen; they only fill in an order slip (the tool-use request). The waiter (the app) checks that the slip matches the menu, passes it to the kitchen (the function), and brings the food (the tool result) back. Order something that isn't on the menu and the waiter says, "we don't have that".

## Where we start

The app has one weather function, and its tool definition looks like this. The shape follows the `get_weather` example in Anthropic's docs.

```json
{
  "name": "get_weather",
  "description": "Returns the current temperature in a city. Takes an English city name like 'Seoul'. Gives no forecasts.",
  "input_schema": {
    "type": "object",
    "properties": {
      "city": {"type": "string", "description": "City name, e.g. Seoul"},
      "unit": {"type": "string", "enum": ["celsius", "fahrenheit"]}
    },
    "required": ["city"],
    "additionalProperties": false
  }
}
```

How to read it: the input is an object; the city name (`city`) is a string and must be there. The unit (`unit`) may be left out, but if it's given it must be `celsius` or `fahrenheit`. No other fields are accepted. In JSON Schema, fields are not required by default and extra fields are allowed by default, which is why `required` and `additionalProperties: false` are spelled out.

The temperatures the function knows are made-up example values: Seoul 3°C, Busan 9°C. The user's first message is "How warm is Seoul right now?".

## Step by step

Five steps. **① The app sends the tool definition and the messages. ② The model replies with a tool-use request. ③ The app checks the input against the schema. ④ If it passes, the app runs the function and returns the result with the same id. ⑤ The model reads the result and answers in text.**

::: sketch
```json
{"caption": "One tool call: definition → tool_use → check → run → tool_result → answer, then an error result", "kind": "frames", "width": 780, "height": 600, "frames": [{"title": "start", "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "app (my code)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "model"}, {"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ schema check", "size": 20}, {"id": "fn", "type": "box", "x": 274, "y": 490, "w": 230, "h": 56, "label": "④ run function", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "Start: the app holds one tool definition", "tone": "red", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "The tool definition the app holds", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "name: get_weather", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "description: Returns the current temperature …", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "input_schema:", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "   city: string (required)", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "   unit: celsius | fahrenheit (optional)", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "   other fields: refused (additionalProperties: false)", "size": 19}], "note": "The app holds one tool definition: the name `get_weather`, a description and an input schema. The model gets ==only this description==; the function's code never goes to it.", "guess": {"ask": "Will the model run the get_weather function itself?", "choices": ["Yes, it runs it", "No, it only asks"], "answer": ["No, it only asks"]}}, {"title": "① definition + message", "remove": ["l5"], "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "app (my code)"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "model", "tone": "red", "fill": "hachure"}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "① the app sends the definition and the question", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "red", "label": "send", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318, "tone": "red"}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "① app → model: tool definition and message", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"tools\": [ the get_weather definition ],", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "\"messages\": [", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"role\": \"user\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"content\": \"How warm is Seoul right now?\"}", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "]", "size": 19}], "note": "The app sends the tool definition together with the user's message (\"How warm is Seoul right now?\")."}, {"title": "② tool_use", "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "app (my code)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "model"}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "② the model only writes a request", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "gray", "label": "send", "size": 18}, {"id": "a2", "type": "arrow", "x": 556, "y": 98, "x2": 224, "y2": 98, "tone": "red", "label": "reply", "size": 18}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "② model → app: a tool-use request", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"stop_reason\": \"tool_use\",", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "\"content\": [", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"type\": \"tool_use\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"id\": \"toolu_01\",", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "    \"name\": \"get_weather\",", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "    \"input\": {\"city\": \"Seoul\"}}", "tone": "red", "size": 19}, {"id": "l6", "type": "text", "x": 52, "y": 408, "label": "]", "size": 19}], "note": "The model replies with `stop_reason: \"tool_use\"` and a `tool_use` block. It's ==just a request==: name `get_weather`, input **{\"city\": \"Seoul\"}**, and the id `toolu_01` for matching.", "guess": {"ask": "What should the app do first with this request?", "choices": ["Run it at once", "Check the input", "Ask the model back"], "answer": ["Check the input"]}}, {"title": "③ check", "remove": ["l5", "l6"], "add": [{"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ schema check", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "③ the app checks the input", "tone": "red", "size": 18}, {"id": "a2", "type": "arrow", "x": 556, "y": 98, "x2": 224, "y2": 98, "tone": "gray", "label": "reply", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "③ the app checks the input against the schema", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "input = {\"city\": \"Seoul\"}", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "required field (city) present ✓", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "city: a string ✓", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "no unknown fields ✓", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "→ passes", "tone": "blue", "size": 19}], "note": "The app compares the input with the schema. The required field is there, the type is right and there are no unknown fields, so it ==passes==."}, {"title": "④ run", "remove": ["l2", "l3", "l4"], "add": [{"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ schema check", "tone": "blue", "size": 20}, {"id": "fn", "type": "box", "x": 274, "y": 490, "w": 230, "h": 56, "label": "④ run function", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "④ the app runs the function", "tone": "red", "size": 18}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "④ the app runs the function", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "get_weather(city=\"Seoul\")", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "→ \"Seoul 3°C\"", "tone": "red", "size": 19}], "note": "Since it passed, the app runs the real function. The result is **Seoul 3°C**.", "guess": {"ask": "What pairs the result with its request?", "choices": ["The tool name", "tool_use_id", "The time sent"], "answer": ["tool_use_id"]}}, {"title": "④ tool_result", "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "app (my code)"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "model", "tone": "red", "fill": "hachure"}, {"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ schema check", "tone": "gray", "size": 20}, {"id": "fn", "type": "box", "x": 274, "y": 490, "w": 230, "h": 56, "label": "④ run function", "tone": "gray", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "④ the result goes back with the same id", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "red", "label": "send", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318, "tone": "red"}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "④ app → model: the result goes back", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"role\": \"user\",", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "\"content\": [", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"type\": \"tool_result\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"tool_use_id\": \"toolu_01\",", "tone": "red", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "    \"content\": \"Seoul 3°C\"}", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "]", "size": 19}], "note": "The app sends the result back as a `tool_result` block inside a user message. `tool_use_id` repeats ==the request's id (toolu_01)==."}, {"title": "⑤ answer", "remove": ["l5"], "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "app (my code)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "model"}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "⑤ the model answers in text → done", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "gray", "label": "send", "size": 18}, {"id": "a2", "type": "arrow", "x": 556, "y": 98, "x2": 224, "y2": 98, "tone": "red", "label": "reply", "size": 18}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "⑤ model → app: an answer in text", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"stop_reason\": \"end_turn\",", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"type\": \"text\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"text\": \"It's 3°C in Seoul right now.\"}   ← example", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "]", "size": 19}], "note": "The model reads the result and answers in text. `stop_reason` is `\"end_turn\"`, so this round trip is over. The sentence is an example.", "guess": {"ask": "If the input is only {unit: kelvin}, the app…", "choices": ["Runs it anyway", "Sends an error back"], "answer": ["Sends an error back"]}}, {"title": "a bad request", "add": [{"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ schema check", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "Another request: the input breaks the schema", "tone": "red", "size": 18}, {"id": "a2", "type": "arrow", "x": 556, "y": 98, "x2": 224, "y2": 98, "tone": "gray", "label": "reply", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "Another request: what if the model sent this?", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "{\"type\": \"tool_use\",", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": " \"id\": \"toolu_04\",", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": " \"name\": \"get_weather\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": " \"input\": {\"unit\": \"kelvin\"}}", "tone": "red", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "✗ missing required field: city", "tone": "red", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "✗ value not allowed: unit → celsius, fahrenheit", "tone": "red", "size": 19}], "note": "Another day, the model sent only the input **{\"unit\": \"kelvin\"}**. The check catches two problems, and the function is ==not run==."}, {"title": "error result", "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "app (my code)"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "model", "tone": "red", "fill": "hachure"}, {"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ schema check", "tone": "gray", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "Errors go back as a tool_result too", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "red", "label": "send", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318, "tone": "red"}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "app → model: an error result", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"role\": \"user\",", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "\"content\": [", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"type\": \"tool_result\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"tool_use_id\": \"toolu_04\",", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "    \"content\": \"missing required field: city; …\",", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "    \"is_error\": true}", "tone": "red", "size": 19}, {"id": "l6", "type": "text", "x": 52, "y": 408, "label": "]", "size": 19}], "note": "The app sends errors back as a `tool_result` too. With `is_error: true` and what went wrong, the model can fill in the missing value and call again."}]}
```
:::

The card in the middle is the message travelling between the app and the model; red marks what just moved. The message shapes use the field names from Anthropic's docs. The ids (`toolu_01`, `toolu_04`) are ones given for this example, and the model's last sentence is an example: a real model writes its own words.

## Why it works

1. A model can only produce text. So it can't run anything; it can only write a request. The power to execute stays with the app.
2. If the request were a free sentence, the app could easily misread it. So it uses a fixed shape (a name plus JSON input), and the input's shape is agreed in advance with JSON Schema.
3. When choosing a tool the model sees only its name, description and schema; the function's code never reaches it. That's why Anthropic's docs call detailed descriptions "by far the most important factor in tool performance" and ask for at least 3–4 sentences per tool: what it does, when to use it (and when not), what each parameter means, and what it does not return.
4. One reply can hold several requests, and the app decides the order of the results, so ids are what keep them from getting mixed up.
5. The model's request is still text written token by token from probabilities. It can break the schema, so the app checks the input it receives.

::: why
Because the work is split ("the app executes, the model chooses"), the two need messages in a fixed shape (definition → request → result) and an id that pairs them.
:::

## Where it breaks

**Requests that break the schema.** A required field can be missing, a type can be wrong, a value can fall outside the allowed list, or an unknown field can appear. Anthropic's docs note that a model may guess and fill in a location the user never gave. The app checks and sends problems back as error results. The code below is a small checker that mimics only part of JSON Schema; a real service would use a JSON Schema validation library.

```python
import json

TOOL = {
    "name": "get_weather",
    "description": "Returns the current temperature in a city. Takes an English city name like 'Seoul'. Gives no forecasts.",
    "input_schema": {
        "type": "object",
        "properties": {
            "city": {"type": "string", "description": "City name, e.g. Seoul"},
            "unit": {"type": "string", "enum": ["celsius", "fahrenheit"]},
        },
        "required": ["city"],
        "additionalProperties": False,
    },
}

TYPES = {"string": str, "number": (int, float), "object": dict}

def check(schema, data):
    """Mimics a small part of JSON Schema: type, required, enum, additionalProperties."""
    if not isinstance(data, dict):
        return ["input is not an object"]
    problems = [f"missing required field: {k}" for k in schema["required"] if k not in data]
    for key, value in data.items():
        rule = schema["properties"].get(key)
        if rule is None:
            if schema.get("additionalProperties") is False:
                problems.append(f"unknown field: {key}")
        elif not isinstance(value, TYPES[rule["type"]]):
            problems.append(f"wrong type: {key} → {rule['type']}")
        elif "enum" in rule and value not in rule["enum"]:
            problems.append(f"value not allowed: {key} → {', '.join(rule['enum'])}")
    return problems

def get_weather(city, unit="celsius"):
    celsius = {"Seoul": 3, "Busan": 9}[city]        # KeyError for an unknown city
    return f"{city} {celsius}°C" if unit == "celsius" else f"{city} {celsius * 9 / 5 + 32:.0f}°F"

def handle(call):
    """Takes one tool_use block and builds one tool_result block."""
    def result(content, error=False):
        block = {"type": "tool_result", "tool_use_id": call["id"], "content": content}
        if error:
            block["is_error"] = True
        return block
    if call["name"] != TOOL["name"]:
        return result(f"no such tool: {call['name']}", error=True)
    problems = check(TOOL["input_schema"], call["input"])
    if problems:
        return result("; ".join(problems), error=True)
    try:
        return result(get_weather(**call["input"]))
    except KeyError as e:
        return result(f"no weather data for city: {e.args[0]}", error=True)

calls = [   # six tool_use blocks a model might send (made up for this demo)
    {"type": "tool_use", "id": "toolu_01", "name": "get_weather", "input": {"city": "Seoul"}},
    {"type": "tool_use", "id": "toolu_02", "name": "get_weather", "input": {"city": "Busan", "unit": "fahrenheit"}},
    {"type": "tool_use", "id": "toolu_03", "name": "get_weather", "input": {"city": 3, "color": "red"}},
    {"type": "tool_use", "id": "toolu_04", "name": "get_weather", "input": {"unit": "kelvin"}},
    {"type": "tool_use", "id": "toolu_05", "name": "get_weather", "input": {"city": "Jeju"}},
    {"type": "tool_use", "id": "toolu_06", "name": "get_wether", "input": {"city": "Seoul"}},
]
for call in calls:
    print(json.dumps(handle(call), ensure_ascii=False))
```

Output

```text
{"type": "tool_result", "tool_use_id": "toolu_01", "content": "Seoul 3°C"}
{"type": "tool_result", "tool_use_id": "toolu_02", "content": "Busan 48°F"}
{"type": "tool_result", "tool_use_id": "toolu_03", "content": "wrong type: city → string; unknown field: color", "is_error": true}
{"type": "tool_result", "tool_use_id": "toolu_04", "content": "missing required field: city; value not allowed: unit → celsius, fahrenheit", "is_error": true}
{"type": "tool_result", "tool_use_id": "toolu_05", "content": "no weather data for city: Jeju", "is_error": true}
{"type": "tool_result", "tool_use_id": "toolu_06", "content": "no such tool: get_wether", "is_error": true}
```

Busan's 9°C becomes 9 × 9 ÷ 5 + 32 = 48.2, shown as 48°F. Notice also that every one of the six requests got exactly one result back: Anthropic's docs say to send a `tool_result` for each `tool_use` block, even if the tool failed.

- **Error text should say what to do next**: on failure, send `is_error: true` with what went wrong. Anthropic's docs suggest an instructive message such as "Rate limit exceeded. Retry after 60 seconds." instead of a bare "failed". The model can then fill in the missing value and call again; the same docs say to limit how many retries your loop allows.
- **Strict mode**: you can also ask the model side to follow the schema. Anthropic says adding `strict: true` to a tool definition makes Claude's tool calls follow your schema. OpenAI's strict mode requires `additionalProperties: false` on every object and every field in `properties` listed in `required`. Keep the app's own check anyway: some rules (like "unknown city") can't be written in the schema.
- **Where results go**: in the Anthropic API, `tool_result` blocks must come in the user message right after the matching `tool_use`, and inside that message they must come before any text. In the docs' example, putting text before a result caused a 400 error.
- **Parallel tool use**: one reply can contain several `tool_use` blocks. The app may run them in any order, and sends all the results back in **one user message**. To turn this off, Anthropic uses `disable_parallel_tool_use: true` inside `tool_choice`; OpenAI uses `parallel_tool_calls: false`.
- **Tools with side effects**: a model that got an error may send the same call again. For tools that send money or delete things, it's safer to make a repeated request count only once (idempotency) or to require a person's approval.
- **Tool results are untrusted text**: a tool that fetches web pages or email can bring back hidden instructions meant to steer the model. Anthropic's docs say to keep such content inside `tool_result` blocks rather than in the system prompt.

## Compared with

The two companies' APIs do the same job under different names. The table lists only fields shown in each company's docs: Anthropic's Messages API and OpenAI's Responses API.

| What | Anthropic | OpenAI |
|---|---|---|
| Tool definition | `name`, `description`, `input_schema` | `type: "function"`, `name`, `description`, `parameters`, `strict` |
| The model's request | a `tool_use` block in `content`: `id`, `name`, `input`; `stop_reason` is `"tool_use"` | a `function_call` item in the output: `id`, `call_id`, `name`, `arguments` |
| Shape of the input | `input` is a JSON object | `arguments` is a **string** holding JSON |
| Sending the result back | a `tool_result` block in a user message: `tool_use_id`, `content`, optional `is_error` | a `function_call_output` item added to the input: `call_id`, `output` |
| Pairing | `id` ↔ `tool_use_id` | `call_id` ↔ `call_id` |
| Turning off parallel calls | `disable_parallel_tool_use: true` inside `tool_choice` | `parallel_tool_calls: false` |
| Forcing calls | `tool_choice`: `auto`, `any`, `tool`, `none` | `tool_choice`: auto, required, a forced function, allowed tools |

Anthropic's docs explain that the Claude API has no separate `tool` or `function` role: tool requests and results are blocks inside the user and assistant messages. OpenAI adds the result as a separate item (`function_call_output`).

The most visible difference is the input. OpenAI's `arguments` is **text** containing JSON, so it has to be parsed first, and the text can be broken. Keep the `handle` function above and swap in only the OpenAI shape.

```python
items = [   # the shape of an OpenAI Responses API function_call item (made up for this demo)
    {"type": "function_call", "id": "fc_01", "call_id": "call_01", "name": "get_weather",
     "arguments": "{\"city\": \"Busan\"}"},
    {"type": "function_call", "id": "fc_02", "call_id": "call_02", "name": "get_weather",
     "arguments": "{\"city\": \"Busan\""},         # text missing its closing brace
]

def handle_openai(item):
    try:
        args = json.loads(item["arguments"])         # arguments is JSON *text*: parse it first
    except json.JSONDecodeError as e:
        return {"type": "function_call_output", "call_id": item["call_id"], "output": f"JSON error: {e.msg}"}
    block = handle({"id": item["call_id"], "name": item["name"], "input": args})
    return {"type": "function_call_output", "call_id": item["call_id"], "output": block["content"]}

for item in items:
    print(json.dumps(handle_openai(item), ensure_ascii=False))
```

Output

```text
{"type": "function_call_output", "call_id": "call_01", "output": "Busan 9°C"}
{"type": "function_call_output", "call_id": "call_02", "output": "JSON error: Expecting ',' delimiter"}
```

OpenAI's docs say `output` should typically be a string whose format is up to you, so the error goes back as text too.

::: fold
**If you know JavaScript**

TypeScript types and JSON Schema both say "this value must have this shape". The difference is when the check happens. TypeScript types are used only at compile time and vanish at run time. Tool inputs are produced by the model while the program runs, so you need a JSON Schema validator that checks at run time. And just as `JSON.parse` throws a `SyntaxError` on broken text, Python's `json.loads` raises `JSONDecodeError`.
:::

## Check yourself

::: check
Why is "the model ran `get_weather`" not quite right? Explain in your own words, pointing at the messages that went back and forth.

The model only wrote a request, a `tool_use` block (name `get_weather`, input `{"city": "Seoul"}`). The app ran the function and returned the outcome as a `tool_result` block. The model never even received the function's code.
:::

::: check
The model sends `{"city": "Seoul", "unit": "kelvin"}`. What does the checker above return? Guess first, then check with the code.

A result with `is_error: true` and "value not allowed: unit → celsius, fahrenheit". `city` passes; only `unit` is outside the allowed list.
:::

::: check
Rebuild it without looking: write the definition of a tool that gives exchange rates. Include a name, a description of at least three sentences, and a schema with two required fields (two currencies) and a list of allowed values.

For example, name it `get_fx_rate` with the description "Returns the current exchange rate between two currencies. Accepts only KRW, USD and JPY. Does not return past rates." Put both `base` and `quote` in `required`, give each `enum: ["KRW", "USD", "JPY"]`, and close the object with `additionalProperties: false`.
:::
