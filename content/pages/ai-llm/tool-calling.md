---
{
  "title": "도구 호출",
  "titleEn": "Tool Calling (Function Calling)",
  "summary": "모델은 도구를 부르는 요청서만 쓰고, 실행과 검사는 앱이 해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["tool-use","json-schema","llm","api"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-22",
  "links": [
    {"to":"ai-llm/next-token-prediction","kind":"builds_on","reason":"도구 호출 요청도 모델이 다음 토큰을 이어 써서 만든 JSON 글이에요. 그래서 스키마를 어길 수 있고, 앱이 받은 입력을 검사해야 해요."},
    {"to":"ai-llm/ai-agent","kind":"related","reason":"도구 호출 한 번을 여러 번 되풀이하면서 다음에 부를 도구를 모델이 고르게 하면 AI 에이전트의 루프가 돼요."},
    {"to":"ai-llm/mcp","kind":"then","reason":"도구 호출에서는 앱마다 도구 정의를 직접 써 넣어요. MCP는 도구 목록과 호출을 표준 프로토콜로 묶어서, 한 번 만든 도구 서버를 여러 앱이 같이 쓰게 해요."},
    {"to":"python/type-hints","kind":"related","reason":"도구 호출의 JSON 스키마가 입력 타입을 적듯 파이썬 타입 힌트도 인자 타입을 적어요. 둘 다 적어 두기만 해서는 실행 중 검사가 일어나지 않으니, 검사 코드를 따로 둬야 해요."},
    {"to":"cs/idempotency-webhook","kind":"related","reason":"오류를 돌려받은 모델은 같은 도구 호출을 다시 보낼 수 있어요. 결제처럼 부작용이 있는 도구는 멱등 키로 두 번 실행을 막아야 해요."}
  ],
  "sources": [
    {"title":"Tool use with Claude — overview (client vs server tools, the get_weather round trip)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"How tool use works — Claude API docs (the tool-use contract, the agentic loop)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"Define tools — Claude API docs (name, description, input_schema, best practices, tool_choice)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"Handle tool calls — Claude API docs (tool_use, tool_result, is_error, ordering rules)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"Parallel tool use — Claude API docs (disable_parallel_tool_use, one user message for all results)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"Function calling — OpenAI API docs (function tools, function_call, function_call_output, strict mode, parallel_tool_calls)","url":"https://developers.openai.com/api/docs/guides/function-calling","publisher":"OpenAI","kind":"official","accessed":"2026-12-22"},
    {"title":"Understanding JSON Schema — object (properties, required, additionalProperties)","url":"https://json-schema.org/understanding-json-schema/reference/object","publisher":"JSON Schema","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"서울 지금 몇 도야?" 모델은 이 질문에 어떻게 답할까요?

모델은 학습할 때 본 글만 알아요. 지금 기온은 모르죠. 그렇다고 모델이 날씨 서버에 접속할 수도 없어요. 모델이 하는 일은 글을 이어 쓰는 것뿐이니까요.

도구 호출은 이 둘 사이에 약속을 만들어요. 앱이 "이런 함수가 있어"라고 정의를 보내면, 모델은 "그 함수를 이 입력으로 불러 줘"라는 **정해진 모양의 요청서**를 써요. 앱이 그 요청서대로 함수를 실행하고 결과를 돌려주면, 모델이 결과를 읽고 답을 마무리해요. Anthropic 문서는 이걸 앱과 모델 사이의 계약이라고 부르며 "모델은 혼자서는 아무것도 실행하지 않는다"고 적어요.

같은 문서는 이런 신호도 알려 줘요. 모델이 쓴 자유로운 글에서 정규식으로 결정을 뽑아내고 있다면, 그 결정은 처음부터 도구 호출이어야 했다는 뜻이에요.

## 이름부터 알고 가요

- **도구 호출(tool calling), 함수 호출(function calling)**: 같은 것을 부르는 두 이름이에요. Anthropic은 tool use라고 쓰고 "function calling이라고도 한다"고 밝혀요. OpenAI 문서 제목은 Function calling이에요.
- **도구 정의(tool definition)**: 앱이 모델에 보내는 함수 소개서예요. 이름(name), 설명(description), 입력 모양(Anthropic은 `input_schema`, OpenAI는 `parameters`)으로 이뤄져요.
- **JSON 스키마(JSON Schema)**: JSON 데이터가 어떤 모양이어야 하는지 적는 표준 어휘예요. 이 문서에서는 다섯 낱말만 써요. 값의 종류(`type`), 객체 안의 칸 목록(`properties`), 꼭 있어야 하는 칸(`required`), 고를 수 있는 값 목록(`enum`), 목록에 없는 칸을 허용할지(`additionalProperties`)예요.
- **도구 사용 요청**: 모델이 쓰는 요청서예요. Anthropic에서는 `tool_use` 블록, OpenAI에서는 `function_call` 항목이에요.
- **도구 결과**: 앱이 돌려주는 실행 결과예요. Anthropic에서는 `tool_result` 블록, OpenAI에서는 `function_call_output` 항목이에요.
- **호출 ID**: 요청과 결과의 짝을 맞추는 번호예요. Anthropic은 요청의 번호(`id`)를 결과의 `tool_use_id` 칸에 옮겨 적고, OpenAI는 같은 `call_id` 값을 양쪽에 적어요.

비유하면 **식당 주문서**예요. 메뉴판(도구 정의)에는 메뉴 이름, 설명, 고를 수 있는 옵션이 적혀 있어요. 손님(모델)은 주방에 못 들어가고 주문서(도구 사용 요청)만 써요. 직원(앱)이 주문서가 메뉴판과 맞는지 확인하고 주방(함수)에 넘긴 뒤, 음식(도구 결과)을 손님에게 가져다줘요. 메뉴판에 없는 요리를 적으면 직원이 "그건 없어요"라고 돌려보내죠.

## 처음엔 이렇게 생겼어요

앱에는 날씨 함수 하나가 있고, 그 함수의 도구 정의를 이렇게 적었어요. 모양은 Anthropic 문서의 `get_weather` 예를 따랐어요.

```json
{
  "name": "get_weather",
  "description": "도시의 지금 기온을 알려 줘요. 도시 이름은 '서울'처럼 한국어로 받아요. 예보는 주지 않아요.",
  "input_schema": {
    "type": "object",
    "properties": {
      "city": {"type": "string", "description": "도시 이름, 예: 서울"},
      "unit": {"type": "string", "enum": ["celsius", "fahrenheit"]}
    },
    "required": ["city"],
    "additionalProperties": false
  }
}
```

읽는 법은 이래요. 입력은 객체(object)이고, 도시 이름(`city`)은 문자열이며 꼭 있어야 해요. 단위(`unit`)는 없어도 되지만, 쓴다면 `celsius`나 `fahrenheit` 중 하나여야 해요. 그 밖의 칸은 받지 않아요. JSON 스키마에서 칸은 원래 필수가 아니고, 목록에 없는 칸도 원래는 허용돼요. 그래서 필수 목록(`required`)과 `additionalProperties: false` 설정을 따로 적었어요.

함수가 아는 기온은 예시로 정한 값이에요. 서울 3°C, 부산 9°C예요. 사용자의 첫 메시지는 "서울 지금 몇 도야?"예요.

## 한 칸씩 따라가 봐요

규칙은 다섯 단계예요. **① 앱이 도구 정의와 메시지를 보내요. ② 모델이 도구 사용 요청으로 답해요. ③ 앱이 입력을 스키마로 검사해요. ④ 통과하면 함수를 실행해 같은 ID를 붙인 결과를 돌려줘요. ⑤ 모델이 결과를 읽고 글로 답해요.**

::: sketch
```json
{"caption": "도구 호출 한 바퀴: 정의 → 요청(tool_use) → 검사 → 실행 → 결과(tool_result) → 답, 그리고 오류 결과", "kind": "frames", "width": 780, "height": 600, "frames": [{"title": "처음", "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "앱 (내 코드)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "모델"}, {"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ 스키마 검사", "size": 20}, {"id": "fn", "type": "box", "x": 274, "y": 490, "w": 230, "h": 56, "label": "④ 함수 실행", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "처음: 앱에 도구 정의 하나", "tone": "red", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "앱이 들고 있는 도구 정의", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "name: get_weather", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "description: 도시의 지금 기온을 알려 줘요 …", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "input_schema:", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "   city: string (필수)", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "   unit: celsius | fahrenheit (선택)", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "   다른 칸: 받지 않아요 (additionalProperties: false)", "size": 19}], "note": "앱에는 도구 정의가 하나 있어요. 이름 `get_weather`, 설명, 입력 스키마예요. 모델이 받는 건 ==이 소개서뿐==이고 함수 코드는 가지 않아요.", "guess": {"ask": "모델이 get_weather 함수를 직접 실행할까요?", "choices": ["네, 직접 실행해요", "아니요, 요청서만 써요"], "answer": ["아니요, 요청서만 써요"]}}, {"title": "① 정의+메시지", "remove": ["l5"], "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "앱 (내 코드)"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "모델", "tone": "red", "fill": "hachure"}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "① 앱이 정의와 질문을 보내요", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "red", "label": "보내기", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318, "tone": "red"}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "① 앱 → 모델: 도구 정의와 메시지", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"tools\": [ get_weather 정의 ],", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "\"messages\": [", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"role\": \"user\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"content\": \"서울 지금 몇 도야?\"}", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "]", "size": 19}], "note": "앱이 도구 정의와 사용자 메시지(\"서울 지금 몇 도야?\")를 함께 보내요."}, {"title": "② tool_use", "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "앱 (내 코드)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "모델"}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "② 모델은 요청서만 써요", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "gray", "label": "보내기", "size": 18}, {"id": "a2", "type": "arrow", "x": 556, "y": 98, "x2": 224, "y2": 98, "tone": "red", "label": "답", "size": 18}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "② 모델 → 앱: 도구 사용 요청", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"stop_reason\": \"tool_use\",", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "\"content\": [", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"type\": \"tool_use\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"id\": \"toolu_01\",", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "    \"name\": \"get_weather\",", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "    \"input\": {\"city\": \"서울\"}}", "tone": "red", "size": 19}, {"id": "l6", "type": "text", "x": 52, "y": 408, "label": "]", "size": 19}], "note": "모델은 `stop_reason: \"tool_use\"` 표시와 `tool_use` 블록으로 답해요. ==요청서일 뿐==이에요. 이름 `get_weather`, 입력 **{\"city\": \"서울\"}**, 짝을 맞출 번호 `toolu_01` 세 가지가 들어 있어요.", "guess": {"ask": "이 요청을 받은 앱이 먼저 할 일은?", "choices": ["바로 실행", "입력 검사", "모델에 되묻기"], "answer": ["입력 검사"]}}, {"title": "③ 검사", "remove": ["l5", "l6"], "add": [{"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ 스키마 검사", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "③ 앱이 입력을 검사해요", "tone": "red", "size": 18}, {"id": "a2", "type": "arrow", "x": 556, "y": 98, "x2": 224, "y2": 98, "tone": "gray", "label": "답", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "③ 앱이 입력을 스키마로 검사해요", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "input = {\"city\": \"서울\"}", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "필수 칸(city) 있어요 ✓", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "city: string 맞아요 ✓", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "모르는 칸 없어요 ✓", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "→ 통과", "tone": "blue", "size": 19}], "note": "앱이 입력을 스키마와 대조해요. 필수 칸이 있고, 타입이 맞고, 모르는 칸이 없으니 ==통과==예요."}, {"title": "④ 실행", "remove": ["l2", "l3", "l4"], "add": [{"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ 스키마 검사", "tone": "blue", "size": 20}, {"id": "fn", "type": "box", "x": 274, "y": 490, "w": 230, "h": 56, "label": "④ 함수 실행", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "④ 앱이 함수를 실행해요", "tone": "red", "size": 18}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "④ 앱이 함수를 실행해요", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "get_weather(city=\"서울\")", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "→ \"서울 3°C\"", "tone": "red", "size": 19}], "note": "통과했으니 앱이 진짜 함수를 실행해요. 결과는 **서울 3°C**예요.", "guess": {"ask": "결과를 돌려줄 때 무엇으로 짝을 맞출까요?", "choices": ["도구 이름", "tool_use_id", "보낸 시각"], "answer": ["tool_use_id"]}}, {"title": "④ tool_result", "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "앱 (내 코드)"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "모델", "tone": "red", "fill": "hachure"}, {"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ 스키마 검사", "tone": "gray", "size": 20}, {"id": "fn", "type": "box", "x": 274, "y": 490, "w": 230, "h": 56, "label": "④ 함수 실행", "tone": "gray", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "④ 결과를 같은 ID로 돌려줘요", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "red", "label": "보내기", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318, "tone": "red"}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "④ 앱 → 모델: 결과를 돌려줘요", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"role\": \"user\",", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "\"content\": [", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"type\": \"tool_result\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"tool_use_id\": \"toolu_01\",", "tone": "red", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "    \"content\": \"서울 3°C\"}", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "]", "size": 19}], "note": "앱이 user 메시지 안의 `tool_result` 블록으로 결과를 돌려줘요. `tool_use_id` 칸에 ==요청의 번호(toolu_01)==를 그대로 적어요."}, {"title": "⑤ 답", "remove": ["l5"], "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "앱 (내 코드)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "모델"}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "⑤ 모델이 글로 답해요 → 끝", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "gray", "label": "보내기", "size": 18}, {"id": "a2", "type": "arrow", "x": 556, "y": 98, "x2": 224, "y2": 98, "tone": "red", "label": "답", "size": 18}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "⑤ 모델 → 앱: 글로 답해요", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"stop_reason\": \"end_turn\",", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"type\": \"text\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"text\": \"서울은 지금 3°C예요.\"}   ← 예시 문장", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "]", "size": 19}], "note": "모델이 결과를 읽고 글로 답해요. `stop_reason` 값이 `\"end_turn\"` 표시라서 이 바퀴는 끝나요. 문장은 예시예요.", "guess": {"ask": "입력이 {unit: kelvin}뿐이면 앱은?", "choices": ["그대로 실행해요", "오류로 돌려줘요"], "answer": ["오류로 돌려줘요"]}}, {"title": "잘못된 요청", "add": [{"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ 스키마 검사", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "다른 요청: 입력이 스키마와 달라요", "tone": "red", "size": 18}, {"id": "a2", "type": "arrow", "x": 556, "y": 98, "x2": 224, "y2": 98, "tone": "gray", "label": "답", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "다른 요청: 모델이 이렇게 보냈다면", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "{\"type\": \"tool_use\",", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": " \"id\": \"toolu_04\",", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": " \"name\": \"get_weather\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": " \"input\": {\"unit\": \"kelvin\"}}", "tone": "red", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "✗ 빠진 필수 칸: city", "tone": "red", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "✗ 허용 값이 아니에요: unit → celsius, fahrenheit", "tone": "red", "size": 19}], "note": "다른 날, 모델이 입력 **{\"unit\": \"kelvin\"}**만 보냈어요. 검사에서 두 가지가 걸려요. 함수는 ==실행하지 않아요==."}, {"title": "오류 결과", "add": [{"id": "app", "type": "box", "x": 24, "y": 50, "w": 200, "h": 60, "label": "앱 (내 코드)"}, {"id": "model", "type": "box", "x": 556, "y": 50, "w": 200, "h": 60, "label": "모델", "tone": "red", "fill": "hachure"}, {"id": "chk", "type": "box", "x": 24, "y": 490, "w": 230, "h": 56, "label": "③ 스키마 검사", "tone": "gray", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 24, "label": "오류도 tool_result로 돌려줘요", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 224, "y": 70, "x2": 556, "y2": 70, "tone": "red", "label": "보내기", "size": 18}, {"id": "card", "type": "box", "x": 24, "y": 136, "w": 732, "h": 318, "tone": "red"}, {"id": "head", "type": "text", "x": 44, "y": 164, "label": "앱 → 모델: 오류 결과", "tone": "red", "size": 19}, {"id": "l0", "type": "text", "x": 52, "y": 204, "label": "\"role\": \"user\",", "size": 19}, {"id": "l1", "type": "text", "x": 52, "y": 238, "label": "\"content\": [", "size": 19}, {"id": "l2", "type": "text", "x": 52, "y": 272, "label": "   {\"type\": \"tool_result\",", "size": 19}, {"id": "l3", "type": "text", "x": 52, "y": 306, "label": "    \"tool_use_id\": \"toolu_04\",", "size": 19}, {"id": "l4", "type": "text", "x": 52, "y": 340, "label": "    \"content\": \"빠진 필수 칸: city; …\",", "size": 19}, {"id": "l5", "type": "text", "x": 52, "y": 374, "label": "    \"is_error\": true}", "tone": "red", "size": 19}, {"id": "l6", "type": "text", "x": 52, "y": 408, "label": "]", "size": 19}], "note": "앱은 오류도 결과 블록(`tool_result`)으로 돌려줘요. 오류 표시(`is_error: true`)와 무엇이 틀렸는지를 적으면, 모델이 빠진 값을 채워 다시 부를 수 있어요."}]}
```
:::

가운데 카드가 앱과 모델 사이를 오가는 메시지예요. 빨간 것이 지금 움직인 쪽이에요. 메시지 모양은 Anthropic 문서의 필드를 그대로 썼어요. ID(`toolu_01`, `toolu_04`)는 이 예에서 붙인 값이고, 모델의 마지막 문장은 예시예요. 진짜 모델은 자기 말로 써요.

## 왜 이렇게 돼요?

1. 모델은 글만 만들 수 있어요. 그래서 실행은 못 하고 요청서만 쓸 수 있어요. 실행 권한은 앱에 남아요.
2. 요청서가 자유로운 문장이면 앱이 해석하다 틀리기 쉬워요. 그래서 이름과 JSON 입력이라는 정해진 모양을 쓰고, 입력 모양은 JSON 스키마로 미리 약속해요.
3. 모델은 도구를 고를 때 이름, 설명, 스키마만 봐요. 함수 코드는 모델에 가지 않아요. 그래서 Anthropic 문서는 자세한 설명이 도구 성능에 "단연 가장 중요한 요소"라며 도구마다 적어도 3~4문장을 권해요. 무엇을 하는지, 언제 쓰고 언제 쓰지 말지, 인자가 무슨 뜻인지, 무엇을 돌려주지 않는지까지요.
4. 한 응답에 요청이 여러 개 올 수 있어요. 결과의 순서는 앱이 정하니, ID로 짝을 맞춰야 섞이지 않아요.
5. 모델의 요청서도 결국 확률로 이어 쓴 글이에요. 그래서 스키마를 어길 수 있고, 앱이 받은 입력을 검사해요.

::: why
"실행은 앱이, 선택은 모델이" 하도록 일을 나눴기 때문에, 둘 사이에는 정해진 모양의 메시지(정의 → 요청 → 결과)와 그 짝을 맞추는 ID가 필요해요.
:::

## 이럴 땐 조심해요

**스키마를 어긴 요청.** 필수 칸이 빠지거나, 타입이 다르거나, 허용 목록 밖의 값이 오거나, 모르는 칸이 붙을 수 있어요. Anthropic 문서는 사용자가 위치를 말하지 않았는데도 모델이 값을 추측해 채울 수 있다고 알려 줘요. 앱은 검사해서 문제를 오류 결과로 돌려줘요. 아래 코드는 JSON 스키마의 일부만 흉내 낸 작은 검사기예요. 실제 서비스라면 JSON 스키마 검사 라이브러리를 써요.

```python
import json

TOOL = {
    "name": "get_weather",
    "description": "도시의 지금 기온을 알려 줘요. 도시 이름은 '서울'처럼 한국어로 받아요. 예보는 주지 않아요.",
    "input_schema": {
        "type": "object",
        "properties": {
            "city": {"type": "string", "description": "도시 이름, 예: 서울"},
            "unit": {"type": "string", "enum": ["celsius", "fahrenheit"]},
        },
        "required": ["city"],
        "additionalProperties": False,
    },
}

TYPES = {"string": str, "number": (int, float), "object": dict}

def check(schema, data):
    """JSON Schema의 일부(type, required, enum, additionalProperties)만 흉내 낸 검사예요."""
    if not isinstance(data, dict):
        return ["입력이 객체(object)가 아니에요"]
    problems = [f"빠진 필수 칸: {k}" for k in schema["required"] if k not in data]
    for key, value in data.items():
        rule = schema["properties"].get(key)
        if rule is None:
            if schema.get("additionalProperties") is False:
                problems.append(f"모르는 칸: {key}")
        elif not isinstance(value, TYPES[rule["type"]]):
            problems.append(f"타입이 달라요: {key} → {rule['type']}")
        elif "enum" in rule and value not in rule["enum"]:
            problems.append(f"허용 값이 아니에요: {key} → {', '.join(rule['enum'])}")
    return problems

def get_weather(city, unit="celsius"):
    celsius = {"서울": 3, "부산": 9}[city]          # 모르는 도시면 KeyError
    return f"{city} {celsius}°C" if unit == "celsius" else f"{city} {celsius * 9 / 5 + 32:.0f}°F"

def handle(call):
    """tool_use 블록 하나를 받아 tool_result 블록 하나를 만들어요."""
    def result(content, error=False):
        block = {"type": "tool_result", "tool_use_id": call["id"], "content": content}
        if error:
            block["is_error"] = True
        return block
    if call["name"] != TOOL["name"]:
        return result(f"없는 도구: {call['name']}", error=True)
    problems = check(TOOL["input_schema"], call["input"])
    if problems:
        return result("; ".join(problems), error=True)
    try:
        return result(get_weather(**call["input"]))
    except KeyError as e:
        return result(f"날씨 정보가 없는 도시: {e.args[0]}", error=True)

calls = [   # 모델이 보낼 법한 tool_use 블록 여섯 개(직접 만든 예)
    {"type": "tool_use", "id": "toolu_01", "name": "get_weather", "input": {"city": "서울"}},
    {"type": "tool_use", "id": "toolu_02", "name": "get_weather", "input": {"city": "부산", "unit": "fahrenheit"}},
    {"type": "tool_use", "id": "toolu_03", "name": "get_weather", "input": {"city": 3, "color": "red"}},
    {"type": "tool_use", "id": "toolu_04", "name": "get_weather", "input": {"unit": "kelvin"}},
    {"type": "tool_use", "id": "toolu_05", "name": "get_weather", "input": {"city": "제주"}},
    {"type": "tool_use", "id": "toolu_06", "name": "get_wether", "input": {"city": "서울"}},
]
for call in calls:
    print(json.dumps(handle(call), ensure_ascii=False))
```

실행 결과

```text
{"type": "tool_result", "tool_use_id": "toolu_01", "content": "서울 3°C"}
{"type": "tool_result", "tool_use_id": "toolu_02", "content": "부산 48°F"}
{"type": "tool_result", "tool_use_id": "toolu_03", "content": "타입이 달라요: city → string; 모르는 칸: color", "is_error": true}
{"type": "tool_result", "tool_use_id": "toolu_04", "content": "빠진 필수 칸: city; 허용 값이 아니에요: unit → celsius, fahrenheit", "is_error": true}
{"type": "tool_result", "tool_use_id": "toolu_05", "content": "날씨 정보가 없는 도시: 제주", "is_error": true}
{"type": "tool_result", "tool_use_id": "toolu_06", "content": "없는 도구: get_wether", "is_error": true}
```

부산 9°C는 9 × 9 ÷ 5 + 32 = 48.2라서 48°F가 됐어요. 여섯 요청 모두 결과가 하나씩 돌아갔다는 점도 봐 두세요. Anthropic 문서는 실패한 호출에도 결과 블록(`tool_result`)을 꼭 돌려주라고 해요.

- **오류 글은 다음 행동을 알려 주게**: 실패하면 오류 표시(`is_error: true`)와 함께 무엇이 틀렸는지 적어요. Anthropic 문서는 그냥 "failed" 대신 "Rate limit exceeded. Retry after 60 seconds."처럼 고칠 방법이 담긴 글을 권해요. 모델은 이걸 읽고 빠진 값을 채워 다시 부를 수 있어요. 대신 루프에서 재시도 횟수를 제한하라고 해요.
- **엄격 모드(strict)**: 검사를 모델 쪽에서 미리 걸 수도 있어요. Anthropic은 도구 정의에 `strict: true` 설정을 붙이면 호출이 스키마를 따르게 한다고 해요. OpenAI의 strict 모드는 모든 객체에 `additionalProperties: false` 설정을, 칸 목록(`properties`)의 모든 칸을 필수 목록(`required`)에 넣기를 요구해요. 그래도 앱의 검사를 빼지는 마세요. 스키마로 못 거르는 규칙(모르는 도시 같은)이 남으니까요.
- **결과를 놓는 자리**: Anthropic API에서 결과 블록(`tool_result`)은 해당 요청 블록(`tool_use`) 바로 다음 user 메시지에 와야 하고, 그 메시지 안에서도 글보다 앞에 와야 해요. 문서 예에서는 결과 앞에 글을 두자 400 오류가 났어요.
- **병렬 호출(parallel tool use)**: 한 응답에 `tool_use` 블록이 여러 개 올 수 있어요. 실행 순서는 앱이 정해도 되고, 결과는 모두 **한 user 메시지**에 담아 돌려줘요. 끄려면 Anthropic은 `tool_choice` 안에 `disable_parallel_tool_use: true` 설정을, OpenAI는 `parallel_tool_calls: false` 설정을 써요.
- **부작용 있는 도구**: 오류를 받은 모델이 같은 호출을 다시 보낼 수 있어요. 송금·삭제 같은 도구는 같은 요청이 두 번 실행돼도 한 번만 반영되게(멱등성) 만들거나 사람의 승인을 거치게 하는 게 안전해요.
- **도구 결과는 믿을 수 없는 글**: 웹 페이지나 메일을 가져오는 도구의 결과에는 모델을 조종하려는 지시가 숨어 있을 수 있어요. Anthropic 문서는 이런 내용을 시스템 프롬프트가 아니라 `tool_result` 안에 두라고 해요.

## 비슷한 것과 견줘 봐요

두 회사의 API는 같은 일을 다른 이름으로 해요. 아래 표에는 각 문서에 나온 필드만 적었어요. Anthropic은 Messages API, OpenAI는 Responses API 기준이에요.

| 무엇 | Anthropic | OpenAI |
|---|---|---|
| 도구 정의 | `name`, `description`, `input_schema` | `type: "function"`, `name`, `description`, `parameters`, `strict` |
| 모델의 요청 | `content` 안의 `tool_use` 블록: `id`, `name`, `input`. `stop_reason` 값은 `"tool_use"` | 출력의 `function_call` 항목: `id`, `call_id`, `name`, `arguments` |
| 입력의 모양 | `input` 값은 JSON 객체 | `arguments` 값은 JSON을 담은 **문자열** |
| 결과 돌려주기 | user 메시지 안의 `tool_result` 블록: `tool_use_id`, `content`, 선택 `is_error` | 입력에 덧붙이는 `function_call_output` 항목: `call_id`, `output` |
| 짝 맞추기 | `id` ↔ `tool_use_id` | `call_id` ↔ `call_id` |
| 병렬 끄기 | `tool_choice` 안의 `disable_parallel_tool_use: true` | `parallel_tool_calls: false` |
| 호출 강제 | `tool_choice`: `auto`, `any`, `tool`, `none` | `tool_choice`: auto, required, 특정 함수 강제, 허용 도구 지정 |

Anthropic 문서는 Claude API가 `tool`, `function` 같은 별도 역할(role)을 두지 않고, 도구 요청과 결과를 user·assistant 메시지 안의 블록으로 넣는다고 설명해요. OpenAI는 결과를 따로 된 항목(`function_call_output`)으로 덧붙여요.

가장 눈에 띄는 차이는 입력이에요. OpenAI의 `arguments` 값은 JSON이 든 **글**이라서 먼저 풀어야 하고, 글이 깨져 있을 수도 있어요. 위의 `handle` 함수를 그대로 쓰면서 OpenAI 모양만 바꿔 끼워 봐요.

```python
items = [   # OpenAI Responses API의 function_call 항목 모양(직접 만든 예)
    {"type": "function_call", "id": "fc_01", "call_id": "call_01", "name": "get_weather",
     "arguments": "{\"city\": \"부산\"}"},
    {"type": "function_call", "id": "fc_02", "call_id": "call_02", "name": "get_weather",
     "arguments": "{\"city\": \"부산\""},          # 닫는 괄호가 빠진 글
]

def handle_openai(item):
    try:
        args = json.loads(item["arguments"])         # arguments는 JSON '글'이라 먼저 풀어요
    except json.JSONDecodeError as e:
        return {"type": "function_call_output", "call_id": item["call_id"], "output": f"JSON 오류: {e.msg}"}
    block = handle({"id": item["call_id"], "name": item["name"], "input": args})
    return {"type": "function_call_output", "call_id": item["call_id"], "output": block["content"]}

for item in items:
    print(json.dumps(handle_openai(item), ensure_ascii=False))
```

실행 결과

```text
{"type": "function_call_output", "call_id": "call_01", "output": "부산 9°C"}
{"type": "function_call_output", "call_id": "call_02", "output": "JSON 오류: Expecting ',' delimiter"}
```

OpenAI 문서는 `output` 값이 보통 문자열이고 형식은 앱이 정한다고 해요. 그래서 오류도 글로 담았어요.

::: fold
**JavaScript를 안다면**

TypeScript의 타입과 JSON 스키마는 둘 다 "이 값은 이런 모양이어야 해"를 적어요. 차이는 검사 시점이에요. TypeScript 타입은 컴파일할 때만 쓰이고 실행 중에는 사라져요. 도구 입력은 모델이 실행 중에 만들어 보내니, 실행 중에 검사하는 JSON 스키마 검사기가 필요해요. `JSON.parse` 함수가 깨진 글에서 `SyntaxError` 예외를 던지듯, 파이썬의 `json.loads` 함수는 `JSONDecodeError` 예외를 던져요.
:::

## 스스로 확인해 봐요

::: check
"모델이 `get_weather` 함수를 실행했다"는 말은 왜 정확하지 않을까요? 오간 메시지를 근거로 내 말로 설명해 보세요.

모델은 `tool_use` 블록(이름 `get_weather`, 입력 `{"city": "서울"}`)이라는 요청서만 썼어요. 함수를 실행한 건 앱이고, 앱이 `tool_result` 블록으로 결과를 돌려줬어요. 모델은 함수 코드를 받은 적도 없어요.
:::

::: check
모델이 입력으로 `{"city": "서울", "unit": "kelvin"}` 값을 보냈어요. 위 검사기는 무엇을 돌려줄까요? 먼저 맞혀 보고 코드로 확인해 보세요.

오류 표시(`is_error: true`)와 함께 "허용 값이 아니에요: unit → celsius, fahrenheit"를 돌려줘요. 도시(`city`)는 통과하고, 단위(`unit`)만 허용 목록 밖이에요.
:::

::: check
안 보고 다시 만들어 보기: "환율을 알려 주는 도구"의 정의를 써 보세요. 이름, 3문장 이상의 설명, 필수 칸 두 개(통화 두 개)와 허용 값 목록이 들어간 스키마를 넣어요.

예를 들어 이름은 `get_fx_rate`, 설명은 "두 통화의 현재 환율을 알려 줘요. 통화는 KRW, USD, JPY 세 개만 받아요. 과거 환율은 주지 않아요."처럼 써요. 스키마는 `base`, `quote` 두 칸을 필수 목록(`required`)에 넣고, 둘 다 허용 값 목록 `enum: ["KRW", "USD", "JPY"]` 설정을 둔 뒤 `additionalProperties: false` 설정으로 막아요.
:::
