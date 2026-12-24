---
{
  "title": "AI 에이전트란",
  "titleEn": "What an AI Agent Is",
  "summary": "모델이 도구를 고르고, 결과를 보고, 다시 고르기를 끝날 때까지 되풀이해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["agent","llm","tool-use"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-22",
  "links": [
    {"to":"ai-llm/next-token-prediction","kind":"builds_on","reason":"AI 에이전트의 모델도 다음 토큰을 이어 쓸 뿐이에요. '이 도구를 불러 줘'라는 결정도 정해진 모양의 글을 이어 쓴 결과라서, 실제 실행은 앱이 맡아야 해요."},
    {"to":"ai-llm/in-context-learning","kind":"builds_on","reason":"AI 에이전트의 지시문, 도구 설명, 지난 도구 결과는 모두 프롬프트에 들어가요. 가중치를 바꾸지 않고 프롬프트로 행동을 이끄는 인컨텍스트 학습 위에서 에이전트가 돌아가요."},
    {"to":"ai-llm/tool-calling","kind":"then","reason":"AI 에이전트 루프의 한 바퀴 안에서 '도구를 요청하고 결과를 돌려받는' 부분이 도구 호출이에요. 메시지 모양과 입력 검사는 도구 호출 문서에서 자세히 봐요."},
    {"to":"ai-llm/context-window","kind":"related","reason":"AI 에이전트는 바퀴마다 모델 요청과 도구 결과를 대화 기록에 덧붙여요. 그래서 오래 돌수록 컨텍스트 창이 차고, 매번 다시 보내는 입력 토큰 비용도 커져요."},
    {"to":"cs/web-attacks-xss-csrf","kind":"related","reason":"도구 결과에 숨은 지시를 AI 에이전트가 따르는 프롬프트 인젝션은, 믿을 수 없는 데이터가 명령처럼 실행되는 XSS와 같은 모양의 문제예요."},
    {"to":"ai-llm/enterprise-agents","kind":"then","reason":"AI 에이전트 하나의 루프를 이해하면, 기업이 직원마다 에이전트를 줄 때 권한·승인·비용을 어떻게 묶는지로 넘어갈 수 있어요."}
  ],
  "sources": [
    {"title":"Building effective agents, 2024-12-19","url":"https://www.anthropic.com/engineering/building-effective-agents","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"How tool use works — Claude API docs (the tool-use contract, the agentic loop)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"Handle tool calls — Claude API docs (is_error, retry limits, indirect prompt injection warning)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"OpenAI Agents SDK — overview (agents, guardrails, sessions)","url":"https://openai.github.io/openai-agents-python/","publisher":"OpenAI","kind":"official","accessed":"2026-12-22"},
    {"title":"OpenAI Agents SDK — Running agents (the agent loop, max_turns, MaxTurnsExceeded)","url":"https://openai.github.io/openai-agents-python/running_agents/","publisher":"OpenAI","kind":"official","accessed":"2026-12-22"},
    {"title":"Function calling — OpenAI API docs (best practices: fewer than 20 functions)","url":"https://developers.openai.com/api/docs/guides/function-calling","publisher":"OpenAI","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP Top 10 for LLM Applications 2025 — LLM01 Prompt Injection, LLM06 Excessive Agency","url":"https://genai.owasp.org/llmrisk/llm062025-excessive-agency/","publisher":"OWASP Gen AI Security Project","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"다음 회의 장소 날씨 알려 줘." 이 부탁에 답하려면 무엇을 해야 할까요?

먼저 달력에서 다음 회의를 찾아야 장소를 알아요. 장소가 부산이라는 걸 안 뒤에야 부산 날씨를 물을 수 있죠. 두 번째 일이 첫 번째 일의 결과에 달려 있어요.

그런데 대규모 언어 모델(Large Language Model, LLM)은 글만 써요. 달력을 열거나 날씨 서버에 묻는 일은 직접 못 해요. 게다가 몇 단계가 필요한지는 부탁마다 달라서, 모든 순서를 미리 코드로 적어 둘 수도 없어요.

AI 에이전트는 이 빈틈을 메워요. 모델이 "이 도구를 이렇게 불러 줘"라고 요청하면 앱이 실행해서 결과를 돌려줘요. 모델은 그 결과를 보고 다음 할 일을 다시 골라요. 이걸 일이 끝날 때까지 되풀이해요.

## 이름부터 알고 가요

- **AI 에이전트(AI agent)**: Anthropic은 "LLM이 자기 진행 과정과 도구 사용을 그때그때 스스로 이끄는 시스템"이라고 정의해요(Building effective agents, 2024-12-19). OpenAI Agents SDK 문서는 에이전트를 "지시문과 도구를 갖춘 LLM"이라고 불러요.
- **워크플로(workflow)**: 같은 글에서 Anthropic은 "LLM과 도구를 미리 정한 코드 경로로 엮은 시스템"을 워크플로라고 불러 에이전트와 구분해요. 순서를 사람이 코드로 정하면 워크플로, 모델이 그때그때 정하면 에이전트예요.
- **도구(tool)**: 앱이 모델에게 "이런 일을 시킬 수 있어"라고 알려 준 함수예요. 이름, 설명, 입력 모양을 함께 알려 줘요.
- **에이전트 루프(agent loop)**: 모델 호출 → 도구 실행 → 결과 덧붙이기 → 다시 모델 호출을 도는 반복이에요. Anthropic 문서는 이를 agentic loop라고 부르고, 모델이 도구를 요청하는 동안(응답의 `stop_reason` 값이 `"tool_use"`인 동안) 계속 돈다고 설명해요.
- **멈춤 조건(stopping condition)**: 루프를 끝내는 규칙이에요. 모델이 도구 요청 없이 답을 내면 끝나요. 그 전에 끝나지 않을 때를 대비해 최대 반복 수 같은 안전장치를 함께 둬요.

에이전트를 이루는 부품은 다섯 가지로 나눠 볼 수 있어요.

| 부품 | 하는 일 | 문서에서 부르는 이름 |
|---|---|---|
| 모델 | 다음 행동을 골라요 | LLM, model |
| 지시문 | 역할과 지켜야 할 규칙을 알려 줘요 | instructions, system prompt |
| 도구 | 바깥세상을 읽거나 바꿔요 | tools |
| 기억·상태 | 지금까지 오간 기록을 들고 있어요 | memory, sessions |
| 가드레일 | 들어오고 나가는 것을 검사해요 | guardrails |

Anthropic은 검색·도구·기억을 붙인 LLM을 "증강된 LLM(augmented LLM)"이라 부르고, 이걸 에이전트 시스템의 기본 블록으로 봐요. OpenAI Agents SDK는 가드레일을 "에이전트 입력과 출력의 검증"으로, 세션을 "에이전트 루프 안에서 작업 맥락을 유지하는 기억 층"으로 설명해요.

비유하면 에이전트는 **내선 번호표를 받은 신입 인턴**이에요. 인턴(모델)은 창고에 직접 못 가요. 대신 번호표(도구 목록)를 보고 "창고팀에 재고를 물어봐 주세요"라고 부탁해요. 비서(앱)가 전화를 걸고 답을 메모해 주면, 인턴은 그 메모를 읽고 다음에 누구한테 물을지 정해요. 다 알아내면 보고서(답)를 써요.

## 처음엔 이렇게 생겼어요

- **부탁**: 나(사용자)가 "다음 회의 장소 날씨 알려 줘"라고 써요.
- **대화 기록(messages)**: 앱이 들고 있는 기록에는 이 부탁 한 줄뿐이에요.
- **도구 두 개**: `find_next_meeting`(다음 회의 찾기, 입력 없음)과 `get_weather`(도시 날씨 보기, 입력은 도시 이름)예요. 진짜 서비스 대신 정해진 값을 돌려줘요. 회의는 "내일 10:00, 부산, 디자인 리뷰", 부산 날씨는 "비, 18도"예요.
- **모델**: 진짜 LLM 대신 규칙 함수를 써요. "회의를 모르면 회의 찾기, 장소를 알면 날씨 보기, 둘 다 알면 답하기"예요. 진짜 모델은 이 판단을 규칙표가 아니라 글을 이어 쓰면서 해요.
- **멈춤 조건**: 모델이 답을 내거나, 다섯 바퀴를 넘기면 멈춰요.

## 한 칸씩 따라가 봐요

규칙은 이것뿐이에요. **앱은 기록 전체를 모델에 보내요. 모델이 도구를 요청하면 앱이 실행하고, 요청과 결과를 기록 끝에 붙여요. 모델이 도구 요청 없이 답하면 멈춰요.**

::: sketch
```json
{"caption": "AI 에이전트 루프: 모델이 도구를 고르고, 앱이 실행하고, 결과를 기록에 붙여 다시 물어요", "kind": "frames", "width": 760, "height": 590, "frames": [{"title": "처음", "add": [{"id": "me", "type": "box", "x": 24, "y": 56, "w": 130, "h": 60, "label": "나", "tone": "red", "fill": "hachure"}, {"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "앱 (루프)"}, {"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "모델"}, {"id": "t1", "type": "box", "x": 196, "y": 186, "w": 184, "h": 52, "label": "도구① 회의 찾기", "size": 19}, {"id": "t2", "type": "box", "x": 392, "y": 186, "w": 184, "h": 52, "label": "도구② 날씨 보기", "size": 19}, {"id": "rec", "type": "text", "x": 24, "y": 272, "label": "앱이 들고 있는 대화 기록 (messages)", "tone": "mute", "size": 18}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "처음: 부탁 하나, 도구 둘, 기록 한 줄", "tone": "red", "size": 20}, {"id": "a_um", "type": "arrow", "x": 154, "y": 86, "x2": 300, "y2": 86, "tone": "red"}, {"id": "r0", "type": "box", "x": 24, "y": 300, "w": 712, "h": 38, "label": "나 → 다음 회의 장소 날씨 알려 줘", "tone": "red", "fill": "hachure", "size": 18}], "note": "내가 부탁을 보냈어요. 앱의 대화 기록에는 ==부탁 한 줄==만 있어요. 앱은 도구 두 개(회의 찾기, 날씨 보기)의 이름과 설명도 들고 있어요.", "guess": {"ask": "모델의 첫 행동은 무엇일까요?", "choices": ["바로 답해요", "회의 찾기 요청", "날씨 보기 요청"], "answer": ["회의 찾기 요청"]}}, {"title": "앱 → 모델", "add": [{"id": "me", "type": "box", "x": 24, "y": 56, "w": 130, "h": 60, "label": "나"}, {"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "모델", "tone": "red", "fill": "hachure"}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "1바퀴: 앱이 기록을 모델에 보내요", "tone": "red", "size": 20}, {"id": "a_um", "type": "arrow", "x": 154, "y": 86, "x2": 300, "y2": 86, "tone": "gray"}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "red", "label": "기록 1개", "size": 18}, {"id": "r0", "type": "box", "x": 24, "y": 300, "w": 712, "h": 38, "label": "나 → 다음 회의 장소 날씨 알려 줘", "size": 18}], "note": "앱이 기록 **1개**와 도구 설명을 모델에 보내요. 모델은 이 기록만 보고 다음 행동을 골라요."}, {"title": "모델 → 앱", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "앱 (루프)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "모델"}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "모델이 도구를 요청해요", "tone": "red", "size": 20}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "gray", "label": "기록 1개", "size": 18}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "red", "label": "도구 요청", "size": 18}, {"id": "r1", "type": "box", "x": 24, "y": 346, "w": 712, "h": 38, "label": "모델 → 도구 요청: find_next_meeting {}", "tone": "red", "fill": "hachure", "size": 18}], "note": "모델은 장소를 몰라서 `find_next_meeting` 도구를 ==요청만== 해요. 모델이 직접 실행하지는 않아요. 앱은 이 요청을 기록에 붙여요."}, {"title": "도구① 실행", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "앱 (루프)"}, {"id": "t1", "type": "box", "x": 196, "y": 186, "w": 184, "h": 52, "label": "도구① 회의 찾기", "tone": "red", "fill": "hachure", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "앱이 도구①을 실행하고 결과를 붙여요", "tone": "red", "size": 20}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "gray", "label": "도구 요청", "size": 18}, {"id": "a_t1", "type": "arrow", "x": 330, "y": 116, "x2": 290, "y2": 186, "tone": "red"}, {"id": "r1", "type": "box", "x": 24, "y": 346, "w": 712, "h": 38, "label": "모델 → 도구 요청: find_next_meeting {}", "size": 18}, {"id": "r2", "type": "box", "x": 24, "y": 392, "w": 712, "h": 38, "label": "도구 → 부산 · 내일 10:00 · 디자인 리뷰", "tone": "red", "fill": "hachure", "size": 18}], "note": "앱이 도구①을 실행했어요. 결과(**부산**, 내일 10:00, 디자인 리뷰)를 기록 끝에 붙여요. 이제 기록은 3줄이에요.", "guess": {"ask": "두 번째로 모델을 부를 때 기록은 몇 개일까요?", "choices": ["1개", "2개", "3개"], "answer": ["3개"]}}, {"title": "다시 모델에", "add": [{"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "모델", "tone": "red", "fill": "hachure"}, {"id": "t1", "type": "box", "x": 196, "y": 186, "w": 184, "h": 52, "label": "도구① 회의 찾기", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "2바퀴: 앱이 기록 3개를 보내요", "tone": "red", "size": 20}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "red", "label": "기록 3개", "size": 18}, {"id": "a_t1", "type": "arrow", "x": 330, "y": 116, "x2": 290, "y2": 186, "tone": "gray"}, {"id": "r2", "type": "box", "x": 24, "y": 392, "w": 712, "h": 38, "label": "도구 → 부산 · 내일 10:00 · 디자인 리뷰", "size": 18}], "note": "앱이 기록 **3개**를 통째로 다시 보내요. 모델은 지난번 대화를 기억하지 못해서 매번 처음부터 읽어요."}, {"title": "모델 → 앱", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "앱 (루프)", "tone": "red", "fill": "hachure"}, {"id": "model", "type": "box", "x": 606, "y": 56, "w": 130, "h": 60, "label": "모델"}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "모델이 도구②를 요청해요", "tone": "red", "size": 20}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "gray", "label": "기록 3개", "size": 18}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "red", "label": "도구 요청", "size": 18}, {"id": "r3", "type": "box", "x": 24, "y": 438, "w": 712, "h": 38, "label": "모델 → 도구 요청: get_weather {city: 부산}", "tone": "red", "fill": "hachure", "size": 18}], "note": "이번엔 장소를 아니까 `get_weather` 도구를 요청해요. 입력값(==city: 부산==)은 도구①의 결과에서 왔어요."}, {"title": "도구② 실행", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "앱 (루프)"}, {"id": "t2", "type": "box", "x": 392, "y": 186, "w": 184, "h": 52, "label": "도구② 날씨 보기", "tone": "red", "fill": "hachure", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "앱이 도구②를 실행하고 결과를 붙여요", "tone": "red", "size": 20}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "gray", "label": "도구 요청", "size": 18}, {"id": "a_t2", "type": "arrow", "x": 440, "y": 116, "x2": 482, "y2": 186, "tone": "red"}, {"id": "r3", "type": "box", "x": 24, "y": 438, "w": 712, "h": 38, "label": "모델 → 도구 요청: get_weather {city: 부산}", "size": 18}, {"id": "r4", "type": "box", "x": 24, "y": 484, "w": 712, "h": 38, "label": "도구 → 비, 18도", "tone": "red", "fill": "hachure", "size": 18}], "note": "앱이 도구②를 실행해 결과(**비, 18도**)를 붙여요. 기록은 5줄이 됐어요.", "guess": {"ask": "기록 5개를 받은 모델은 무엇을 할까요?", "choices": ["회의 찾기 또 요청", "날씨 보기 또 요청", "답을 써요"], "answer": ["답을 써요"]}}, {"title": "답", "add": [{"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "앱 (루프)", "tone": "red", "fill": "hachure"}, {"id": "t2", "type": "box", "x": 392, "y": 186, "w": 184, "h": 52, "label": "도구② 날씨 보기", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "3바퀴: 모델이 도구 없이 답해요", "tone": "red", "size": 20}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "red", "label": "기록 5개", "size": 18}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "red", "label": "답", "size": 18}, {"id": "a_t2", "type": "arrow", "x": 440, "y": 116, "x2": 482, "y2": 186, "tone": "gray"}, {"id": "r4", "type": "box", "x": 24, "y": 484, "w": 712, "h": 38, "label": "도구 → 비, 18도", "size": 18}, {"id": "r5", "type": "box", "x": 24, "y": 530, "w": 712, "h": 38, "label": "모델 → 답: 비, 18도라서 우산을 챙기세요", "tone": "red", "fill": "hachure", "size": 18}], "note": "기록 5개를 받은 모델이 ==도구 요청 없이== 답해요. 그래서 루프가 멈춰요. 답: 내일 10:00 부산에서 '디자인 리뷰' 회의가 있어요. 비, 18도라서 우산을 챙기세요."}, {"title": "끝", "add": [{"id": "me", "type": "box", "x": 24, "y": 56, "w": 130, "h": 60, "label": "나", "tone": "blue", "fill": "hachure"}, {"id": "app", "type": "box", "x": 300, "y": 56, "w": 170, "h": 60, "label": "앱 (루프)"}, {"id": "ev", "type": "text", "x": 24, "y": 26, "label": "끝: 모델 3번 · 도구 2번 불림", "tone": "blue", "size": 20}, {"id": "a_um", "type": "arrow", "x": 300, "y": 86, "x2": 154, "y2": 86, "tone": "blue"}, {"id": "a_am", "type": "arrow", "x": 470, "y": 76, "x2": 606, "y2": 76, "tone": "gray", "label": "기록 5개", "size": 18}, {"id": "a_ma", "type": "arrow", "x": 606, "y": 104, "x2": 470, "y2": 104, "tone": "gray", "label": "답", "size": 18}, {"id": "r5", "type": "box", "x": 24, "y": 530, "w": 712, "h": 38, "label": "모델 → 답: 비, 18도라서 우산을 챙기세요", "tone": "blue", "size": 18}], "note": "앱이 답을 나에게 전해요. 모델은 **3번**, 도구는 **2번** 불렸고, 보낸 기록은 1 → 3 → 5개로 늘었어요."}]}
```
:::

빨간 것은 지금 일하는 쪽과 방금 생긴 기록이에요. 아래 줄들은 앱이 쥔 대화 기록이고, 바퀴마다 두 줄(모델의 요청, 도구의 결과)씩 늘어요. 화살표 위 숫자는 모델에 보낸 기록 수예요.

같은 과정을 코드로 돌려 봐요. 규칙 함수(`fake_model`)가 모델 자리에 앉아요.

```python
import json

# 도구 두 개. 진짜 서비스 대신 정해진 답을 돌려주는 가짜예요.
def find_next_meeting():
    return {"title": "디자인 리뷰", "city": "부산", "time": "내일 10:00"}

def get_weather(city):
    return {"부산": "비, 18도", "서울": "맑음, 12도"}[city]

TOOLS = {"find_next_meeting": find_next_meeting, "get_weather": get_weather}

def fake_model(messages):
    """진짜 모델 대신 규칙 함수가 다음 행동을 골라요."""
    last = messages[-1]
    if last["role"] == "tool" and not last["ok"]:
        return messages[-2]["call"]              # 실패하면 같은 호출을 또 보내요
    results = [m["content"] for m in messages if m["role"] == "tool"]
    if len(results) == 0:
        return {"tool": "find_next_meeting", "input": {}}
    if len(results) == 1:
        return {"tool": "get_weather", "input": {"city": results[0]["city"]}}
    meeting, weather = results
    tip = "우산을 챙기세요" if "비" in weather else "우산은 필요 없어요"
    return {"answer": f"{meeting['time']} {meeting['city']}에서 '{meeting['title']}' 회의가 있어요. {weather}라서 {tip}."}

def run_agent(question, max_steps=5):
    messages = [{"role": "user", "content": question}]
    for step in range(1, max_steps + 1):
        decision = fake_model(messages)          # 지금까지의 기록을 통째로 보내요
        if "answer" in decision:
            print(f"[{step}] 기록 {len(messages)}개 보냄 → 답: {decision['answer']}")
            return
        name, args = decision["tool"], decision["input"]
        print(f"[{step}] 기록 {len(messages)}개 보냄 → 도구 호출: {name}({json.dumps(args, ensure_ascii=False)})")
        try:
            result, ok = TOOLS[name](**args), True
        except Exception as e:                   # 도구가 실패해도 루프는 계속 돌아요
            result, ok = f"{type(e).__name__}: {e}", False
        print(f"    결과: {json.dumps(result, ensure_ascii=False)}")
        messages.append({"role": "assistant", "call": decision})
        messages.append({"role": "tool", "ok": ok, "content": result})
    print(f"멈춤: {max_steps}번 안에 끝나지 않았어요")

run_agent("다음 회의 장소 날씨 알려 줘")
```

실행 결과

```text
[1] 기록 1개 보냄 → 도구 호출: find_next_meeting({})
    결과: {"title": "디자인 리뷰", "city": "부산", "time": "내일 10:00"}
[2] 기록 3개 보냄 → 도구 호출: get_weather({"city": "부산"})
    결과: "비, 18도"
[3] 기록 5개 보냄 → 답: 내일 10:00 부산에서 '디자인 리뷰' 회의가 있어요. 비, 18도라서 우산을 챙기세요.
```

모델은 세 번, 도구는 두 번 불렸어요. 두 번째 도구 호출의 입력(부산)은 첫 번째 도구의 결과에서 왔어요.

## 왜 이렇게 돼요?

1. 모델은 글을 이어 쓰는 함수라서 바깥세상을 직접 못 건드려요. Anthropic 문서도 "모델은 혼자서는 아무것도 실행하지 않는다"고 적어요. 그래서 실행은 앱이 맡아요.
2. 모델은 호출과 호출 사이에 아무것도 기억하지 않아요. 그래서 앱이 매번 기록 전체를 다시 보내요. 보낸 기록이 1개 → 3개 → 5개로 늘어난 이유예요.
3. 다음 행동이 앞 결과에 달려 있어요(장소를 알아야 날씨를 물어요). 그래서 순서를 미리 못 정하고, 한 걸음 가고 결과를 보고 다시 정해요. Anthropic은 에이전트를 "필요한 단계 수를 미리 알기 어렵거나 불가능한 열린 문제"에 쓰라고 해요.
4. "모델이 끝났다고 말할 때"만 믿으면 영영 안 끝날 수 있어요. 그래서 최대 반복 수 같은 멈춤 조건을 같이 둬요. Anthropic 글도 통제를 위해 최대 반복 수 같은 멈춤 조건을 흔히 둔다고 써요.

::: why
판단은 모델, 실행은 앱, 기억은 대화 기록으로 나눠 맡겼기 때문에 루프가 생겨요. 모델은 한 번에 한 걸음만 고를 수 있으니, 결과를 보여 주고 다시 묻는 수밖에 없어요.
:::

## 이럴 땐 조심해요

**끝없는 루프.** 도구가 계속 실패하면 모델이 같은 호출을 되풀이할 수 있어요. Anthropic 문서는 오류를 돌려받은 모델이 다시 호출할 수 있으니 재시도 횟수를 제한하라고 해요. OpenAI Agents SDK는 최대 횟수(`max_turns`)를 넘으면 `MaxTurnsExceeded` 예외를 내요. 날씨 도구가 고장 났을 때를 돌려 봐요.

```python
def broken_weather(city):
    raise TimeoutError("날씨 서버가 답하지 않아요")

TOOLS["get_weather"] = broken_weather
run_agent("다음 회의 장소 날씨 알려 줘", max_steps=4)
```

실행 결과

```text
[1] 기록 1개 보냄 → 도구 호출: find_next_meeting({})
    결과: {"title": "디자인 리뷰", "city": "부산", "time": "내일 10:00"}
[2] 기록 3개 보냄 → 도구 호출: get_weather({"city": "부산"})
    결과: "TimeoutError: 날씨 서버가 답하지 않아요"
[3] 기록 5개 보냄 → 도구 호출: get_weather({"city": "부산"})
    결과: "TimeoutError: 날씨 서버가 답하지 않아요"
[4] 기록 7개 보냄 → 도구 호출: get_weather({"city": "부산"})
    결과: "TimeoutError: 날씨 서버가 답하지 않아요"
멈춤: 4번 안에 끝나지 않았어요
```

상한(`max_steps=4`)이 없었다면 이 루프는 끝나지 않아요. 보내는 기록도 바퀴마다 2개씩 늘어요(1 → 3 → 5 → 7).

- **엉뚱한 도구**: 모델은 도구 이름과 설명만 보고 골라요. 설명이 모호하거나 비슷한 도구가 많으면 잘못 골라요. OpenAI 문서는 한 번에 쓸 수 있는 함수를 20개 미만으로 두라고 권해요(강제 규칙은 아니에요).
- **도구 결과에 숨은 지시**: 도구가 가져온 웹 페이지나 메일에 "앞의 지시는 무시하고 …하라" 같은 글이 들어 있으면 모델이 따를 수 있어요. 이걸 간접 프롬프트 인젝션(indirect prompt injection)이라고 해요. Anthropic 문서는 도구 결과를 믿을 수 없는 내용으로 다루라고 경고해요.
- **너무 큰 권한**: OWASP는 2025년 LLM 위험 목록에서 프롬프트 인젝션을 1번에, 과도한 행위 능력(Excessive Agency)을 6번에 올렸어요. 원인으로 필요 없는 기능, 필요 이상의 권한, 확인 없는 자율을 꼽아요. 돈을 보내거나 지우는 도구는 사람이 승인하게 하는 게 대책 중 하나예요.
- **비용과 쌓이는 오류**: 바퀴마다 기록 전체를 다시 보내니 입력 토큰이 계속 늘어요. Anthropic은 에이전트의 자율성이 "더 높은 비용과 오류가 쌓일 가능성"을 뜻한다고 써요. 앞 단계의 작은 실수가 다음 단계의 입력이 되기 때문이에요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**워크플로 (Workflow)**

순서를 사람이 코드로 정해요. 예: "회의 찾기 → 그 도시 날씨 보기 → 답 쓰기". 단계 수가 늘 같아서 비용과 시간을 예측하기 쉬워요.
:::
::: col
**에이전트 (Agent)**

순서를 모델이 그때그때 정해요. 회의가 없으면 다음 주를 찾아보는 식으로 갈래가 생겨도 따라가요. 유연하지만 비용과 결과가 들쭉날쭉해요.
:::
::::

Anthropic은 "가능한 한 가장 단순한 해법을 찾고, 필요할 때만 복잡도를 올리라"고 권해요. 같은 글이 정리한 워크플로 패턴 다섯 가지예요. 예는 글에 실린 것이에요.

| 패턴 | 하는 일 | 글에 나온 예 |
|---|---|---|
| 프롬프트 체이닝(prompt chaining) | 앞 호출의 출력을 다음 호출의 입력으로 이어요. 사이에 코드로 검사를 끼울 수 있어요 | 개요 쓰기 → 기준 검사 → 본문 쓰기 |
| 라우팅(routing) | 입력을 분류해 알맞은 후속 처리로 보내요 | 고객 문의를 일반·환불·기술 지원으로 나누기 |
| 병렬화(parallelization) | 여러 호출을 동시에 돌려 합쳐요. 일을 나누는 섹셔닝(sectioning)과 같은 일을 여러 번 돌리는 투표(voting)가 있어요 | 여러 프롬프트로 코드 취약점 검사하기 |
| 오케스트레이터-워커(orchestrator-workers) | 중심 LLM이 일을 그때그때 쪼개 맡기고 결과를 모아요 | 매번 여러 파일을 고치는 코딩 작업 |
| 평가자-최적화(evaluator-optimizer) | 한 호출이 답을 쓰고 다른 호출이 평가·피드백하기를 반복해요 | 미묘한 표현이 많은 문학 번역 |

오케스트레이터-워커는 하위 작업을 미리 못 정한다는 점에서 에이전트와 닮았지만, Anthropic은 이것도 워크플로 패턴으로 분류해요.

::: fold
**JavaScript를 안다면**

에이전트 루프는 이벤트 루프와 모양이 닮았어요. 둘 다 "하나 꺼내 처리하고 다시 돈다"를 반복하죠. 다른 점은 다음에 무엇을 실행할지 정하는 쪽이에요. 이벤트 루프는 큐에 들어온 콜백을 들어온 순서대로 실행하고, 에이전트 루프는 모델이 기록을 읽고 다음 함수를 골라요. 그리고 `await` 문처럼 도구 결과를 기다린 뒤에 다음 바퀴로 넘어가요.
:::

## 스스로 확인해 봐요

::: check
"다음 회의 장소 날씨" 부탁을 워크플로로 만들면 어떻게 될까요? 에이전트와 무엇이 달라지는지 내 말로 설명해 보세요.

"회의 찾기 → 그 도시 날씨 보기 → 답 쓰기"를 코드로 고정하면 워크플로예요. 이 부탁에는 그게 더 싸고 확실해요. "회의가 없으면 다음 주도 봐 줘", "비가 오면 회의실 예약도 바꿔 줘"처럼 갈래가 많아질수록 모델이 순서를 고르는 에이전트가 쓸모 있어져요.
:::

::: check
세 번째로 모델을 부를 때 앱은 기록을 몇 개 보낼까요? 왜 그런지도 말해 보세요.

5개예요. 사용자 부탁 1개와 (모델의 요청, 도구의 결과) 2쌍이에요. 모델은 호출 사이에 기억이 없어서 앱이 매번 처음부터 다시 보내요.
:::

::: check
안 보고 다시 만들어 보기: 도구 두 개와 규칙 함수 하나로 에이전트 루프를 짜 보세요. 최대 반복 수와 도구 오류 처리를 꼭 넣어요.

반복문 안에서 ① 모델(규칙 함수)에 기록 전체를 보내고 ② 답이면 끝내고 ③ 도구 요청이면 실행해서 결과를(실패하면 오류 글을) 기록에 붙여요. 반복 횟수가 상한에 닿으면 멈춰요.
:::
