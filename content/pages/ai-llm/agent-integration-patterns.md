---
{
  "title": "MCP 말고 에이전트를 잇는 방법",
  "titleEn": "Ways to Connect Agents Besides MCP",
  "summary": "함수 호출, HTTP API, A2A, 화면 조작, 웹훅까지 에이전트를 잇는 길을 견줘요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["agent","integration","a2a","openapi","webhook"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-22",
  "links": [
    {"to":"ai-llm/tool-calling","kind":"builds_on","reason":"어떤 연결 방법이든 시작은 모델이 도구 이름과 인자를 적는 도구 호출이에요. 도구 호출을 알고 나면, 방법마다 그 호출을 누가 어떤 봉투에 담아 어디로 보내는지만 비교하면 돼요."},
    {"to":"ai-llm/mcp","kind":"contrasts","reason":"MCP는 도구를 앱 밖 서버에 두고 찾기와 부르기를 표준으로 정한 방법이에요. 직접 함수 호출, OpenAPI HTTP API, A2A와 나란히 놓으면 MCP가 무엇을 더하고 무엇을 덜어 내는지 보여요."},
    {"to":"cs/http","kind":"related","reason":"OpenAPI로 설명한 API, A2A, MCP의 Streamable HTTP는 모두 HTTP 요청과 응답 위에서 움직여요. 메서드, 상태 코드, 헤더를 알면 세 방식의 차이가 봉투 모양의 차이로 보여요."},
    {"to":"cs/idempotency-webhook","kind":"related","reason":"웹훅은 일이 생기면 상대가 내 주소로 알려 주는 방식이라 같은 알림이 두 번 올 수 있어요. 에이전트를 웹훅이나 워크플로로 이을 때는 멱등성 처리가 꼭 필요해요."},
    {"to":"ai-llm/ai-gateway","kind":"then","reason":"연결 방식이 여러 개 섞이면 인증, 허용 목록, 기록을 방식마다 따로 두기 어려워요. AI·MCP 게이트웨이가 그걸 한곳에서 다루는 법을 이어서 봐요."},
    {"to":"ai-llm/enterprise-agents","kind":"then","reason":"기업이 직원마다 에이전트를 두면 사내 API, MCP 서버, 다른 팀 에이전트처럼 여러 상대를 이어야 할 수 있어요. 연결 방법별로 누가 코드를 돌리고 인증을 어떻게 하는지 견준 결과가 그 설계의 재료가 돼요."}
  ],
  "sources": [
    {"title":"Tool use with Claude — How tool use works (client tools and server tools)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"Computer use tool (security considerations)","url":"https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool","publisher":"Anthropic","kind":"official","accessed":"2026-12-22"},
    {"title":"OpenAPI Specification v3.2.1 (2026-09-10)","url":"https://spec.openapis.org/oas/latest.html","publisher":"OpenAPI Initiative","kind":"official","accessed":"2026-12-22"},
    {"title":"GPT Actions — Introduction; Getting started","url":"https://developers.openai.com/api/docs/actions/introduction","publisher":"OpenAI","kind":"official","accessed":"2026-12-22"},
    {"title":"Custom GPT retirement and migration FAQ","url":"https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq","publisher":"OpenAI","kind":"official","accessed":"2026-12-22"},
    {"title":"Agent2Agent (A2A) Protocol Specification, v1.0.0","url":"https://a2a-protocol.org/latest/specification/","publisher":"A2A Project","kind":"official","accessed":"2026-12-22"},
    {"title":"Announcing the Agent2Agent Protocol (A2A) (2025-04-09)","url":"https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/","publisher":"Google for Developers Blog","kind":"article","accessed":"2026-12-22"},
    {"title":"Google Cloud donates A2A to Linux Foundation (2025-06-23)","url":"https://developers.googleblog.com/en/google-cloud-donates-a2a-to-linux-foundation/","publisher":"Google for Developers Blog","kind":"article","accessed":"2026-12-22"},
    {"title":"A2A joins the Agentic AI Foundation (2026-08-17)","url":"https://aaif.io/blog/a2a-joins-aaif","publisher":"Agentic AI Foundation","kind":"article","accessed":"2026-12-22"},
    {"title":"Webhook node","url":"https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/","publisher":"n8n","kind":"official","accessed":"2026-12-22"},
    {"title":"Model Context Protocol Specification, version 2026-07-28","url":"https://modelcontextprotocol.io/specification/2026-07-28","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

에이전트가 우리 주문 시스템을 쓰게 하려면 꼭 MCP 서버를 만들어야 할까요?

꼭 그렇진 않아요. 에이전트를 바깥 세상에 잇는 길은 여러 갈래예요. 내 앱 안의 함수로 바로 부를 수도 있고, 이미 있는 HTTP API를 설명서와 함께 줄 수도 있고, 다른 팀의 에이전트에게 일을 통째로 맡길 수도 있고, 사람처럼 화면을 보고 클릭하게 할 수도 있어요. 길마다 **누가 코드를 돌리는지, 인증을 어떻게 하는지, 에이전트가 할 수 있는 일을 어떻게 알아내는지, 얼마나 빠른지, 무엇이 위험한지**가 달라요.

잘못 고르면 티가 나요. API가 멀쩡히 있는데 화면 클릭으로 하면 느리고 잘 깨져요. 앱 하나에서만 쓸 함수를 굳이 별도 서버로 빼면 지키고 고칠 부품만 늘어요.

## 이름부터 알고 가요

- **직접 도구 호출(Tool calling, function calling)**: 모델이 도구 이름과 인자를 적은 블록(Anthropic API에서는 `tool_use`)을 내면, 내 앱의 코드가 그 함수를 실행하고 결과(`tool_result`)를 돌려줘요. Anthropic 문서는 이렇게 내 앱에서 도는 도구를 클라이언트 도구, Anthropic 쪽에서 도는 도구를 서버 도구라고 나눠요.
- **OpenAPI 명세(OpenAPI Specification, OAS)**: HTTP API를 프로그래밍 언어와 상관없이 설명하는 표준 문서 형식이에요. 주소, 메서드, 인자, 인증 방식을 적고, 작업마다 고유한 이름(`operationId`)을 붙여요. 2026-12-22 기준 최신판은 3.2.1(2026-09-10)이에요.
- **GPT 액션(GPT Actions)**: OpenAI의 커스텀 GPT가 OpenAPI 스키마로 설명된 외부 API를 부르게 하던 기능이에요. 모델이 함수 호출로 어느 작업을 부를지 고르고, 인증은 없음, API 키, OAuth 중에서 골랐어요.
- **A2A(Agent2Agent) 프로토콜**: 서로 다른 에이전트가 상대를 찾고 일을 맡기는 공개 프로토콜이에요. 에이전트는 자기소개서인 **에이전트 카드(Agent Card)**를 `/.well-known/agent-card.json` 주소에 두고, 일은 **태스크(Task)** 단위로 오가요. 대화 한 번은 **메시지(Message)**, 결과물은 **아티팩트(Artifact)**라고 불러요.
- **컴퓨터 사용(Computer use)·브라우저 자동화**: 모델이 스크린샷을 보고 마우스와 키보드로 화면을 조작하는 방식이에요.
- **웹훅(Webhook)**: 어떤 일이 생기면 상대 서비스가 미리 등록한 내 주소로 HTTP 요청을 보내 알려 주는 방식이에요. n8n이나 Zapier 같은 **워크플로 도구**는 웹훅을 받아 정해 둔 단계를 차례로 돌려요.
- **SDK 연동**: 결제나 메신저처럼 서비스가 직접 주는 라이브러리(SDK)를 내 도구 함수 안에서 부르는 방식이에요. 모델 쪽에서 보면 그냥 직접 도구 호출의 한 갈래예요.

비유하면 같은 "주문 확인" 심부름을 여러 방법으로 시키는 거예요. 옆자리 동료에게 바로 묻기(함수), 정해진 양식으로 공문 보내기(OpenAPI), 공용 접수 창구에 맡기기(MCP), 다른 부서 담당자에게 일을 통째로 넘기기(A2A), 직접 그 부서 컴퓨터 앞에 앉기(컴퓨터 사용), "바뀌면 알려 주세요"라고 알림 신청하기(웹훅)요.

## 처음엔 이렇게 생겼어요

- 회사 시스템에 핵심 능력 하나가 있어요: `lookup(order_id)`. 주문 A-100의 상태는 "배송 중"이에요.
- 사용자가 에이전트에게 물어요: "A-100 어디쯤이에요?"
- 이 능력 하나를 여섯 가지 길로 에이전트에 이어 볼 거예요. 길마다 바뀌는 건 **봉투(무엇을 보내나)**, **실행하는 쪽**, **찾는 법**, **인증**이에요. 끝까지 그대로인 건 `lookup` 자신이에요.

## 한 칸씩 따라가 봐요

규칙: **같은 질문, 같은 `lookup`. 가운데 상자(연결 방식)만 바꿔 가며, 무엇이 오가는지 봐요.**

::: sketch
```json
{"caption": "같은 lookup(order_id)을 여섯 길로: 함수 · OpenAPI · MCP · A2A · 화면 · 웹훅", "kind": "frames", "width": 760, "height": 410, "frames": [{"title": "처음", "add": [{"id": "agent", "type": "box", "x": 14, "y": 20, "w": 150, "h": 76, "label": "에이전트 앱", "size": 20}, {"id": "aq", "type": "text", "x": 14, "y": 116, "label": "질문: A-100 어디쯤?", "tone": "gray", "size": 18}, {"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "연결 방식 ?", "size": 19}, {"id": "core", "type": "box", "x": 560, "y": 20, "w": 186, "h": 76, "label": "회사 시스템", "size": 20}, {"id": "cf", "type": "text", "x": 560, "y": 116, "label": "lookup(order_id)", "tone": "gray", "size": 18}, {"id": "cs", "type": "text", "x": 560, "y": 140, "label": "A-100 배송 중", "tone": "gray", "size": 18}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "같은 질문: \"A-100 어디쯤이에요?\"", "size": 19}], "note": "왼쪽은 에이전트 앱, 오른쪽은 회사 시스템의 핵심 능력인 `lookup(order_id)` 함수예요. A-100은 **배송 중**이에요. 가운데 ==연결 방식==만 바꿔 가며 같은 질문을 처리해 볼게요.", "guess": {"ask": "가장 단순한 길, 내 앱 안 함수로 이으면 모델이 내놓는 것은?", "choices": ["tool_use 블록", "HTTP 요청", "화면 클릭"], "answer": ["tool_use 블록"]}}, {"title": "함수 호출", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "내 앱 안의 함수", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1a", "type": "arrow", "x": 89, "y": 168, "x2": 364, "y2": 168, "tone": "red"}, {"id": "r1c", "type": "box", "x": 16, "y": 178, "w": 457, "h": 40, "label": "tool_use · get_order {order_id: A-100}", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 364, "y": 248, "x2": 653, "y2": 248, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 361, "y": 258, "w": 295, "h": 40, "label": "lookup('A-100') → 배송 중", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "실행: 내 앱 프로세스", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "찾기: 코드에 적어 둔 도구 목록", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "인증: 내 앱이 가진 키", "size": 19}], "note": "가장 짧은 길이에요. 모델이 `tool_use` 블록에 **get_order** 도구 이름과 인자를 적으면, ==내 앱의 코드==가 그 자리에서 `lookup` 함수를 불러요. 도구 목록도 키도 내 앱 안에 있어요.", "guess": {"ask": "같은 일을 HTTP API로 하면 요청 첫 줄은?", "choices": ["GET /orders/A-100", "tools/call", "SendMessage"], "answer": ["GET /orders/A-100"]}}, {"title": "OpenAPI HTTP API", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "OpenAPI HTTP API", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1c", "type": "box", "x": 36, "y": 178, "w": 382, "h": 40, "label": "GET /orders/A-100 · X-API-Key", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "실행: API 서버", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "찾기: OpenAPI 문서 (operationId getOrder)", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "인증: API 키·OAuth (문서에 적힌 대로)", "size": 19}], "note": "같은 일을 HTTP API로 해요. 에이전트 쪽 코드가 **GET /orders/A-100** 요청을 보내고, API 서버가 키와 형식을 검사한 뒤 `lookup` 함수를 불러요. 무엇을 부를 수 있는지는 ==OpenAPI 문서==가 알려 줘요.", "guess": {"ask": "MCP 서버로 하면 어떤 요청을 보낼까요?", "choices": ["tools/call", "GET /orders", "SendMessage"], "answer": ["tools/call"]}}, {"title": "MCP", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "MCP 서버", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1c", "type": "box", "x": 50, "y": 178, "w": 352, "h": 40, "label": "tools/call · get_order · _meta", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "실행: MCP 서버", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "찾기: tools/list", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "인증: 원격이면 OAuth 2.1 토큰", "size": 19}], "note": "MCP 서버로 해요. `tools/call` 요청을 JSON-RPC 봉투에 담고, 요청마다 `_meta` 칸을 붙여요. 도구 목록은 ==tools/list== 요청으로 받고, 원격 서버라면 OAuth 2.1 토큰으로 인증해요.", "guess": {"ask": "다른 팀 에이전트에게 맡기면 보내는 것은?", "choices": ["함수 이름과 인자", "할 일을 적은 메시지", "마우스 좌표"], "answer": ["할 일을 적은 메시지"]}}, {"title": "A2A", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "주문팀 에이전트 (A2A)", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1c", "type": "box", "x": 28, "y": 178, "w": 398, "h": 40, "label": "SendMessage · 'A-100 상태 알려 줘'", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "실행: 주문팀 에이전트가 스스로 계획", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "찾기: 에이전트 카드 (agent-card.json)", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "인증: 카드의 securitySchemes", "size": 19}], "note": "이번엔 함수가 아니라 ==다른 에이전트==에게 일을 맡겨요. A2A의 `SendMessage` 요청으로 할 일을 글로 보내면, 주문팀 에이전트가 스스로 계획을 세워 `lookup` 함수를 써요. 상대는 에이전트 카드로 찾아요."}, {"title": "컴퓨터 사용", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "관리자 웹 화면", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1c", "type": "box", "x": 16, "y": 178, "w": 429, "h": 40, "label": "스크린샷 → 검색창 클릭 → 'A-100' 입력", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "실행: 화면을 보는 모델 (전용 VM)", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "찾기: 화면을 봐야 알아요", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "인증: 이미 로그인된 브라우저", "size": 19}], "note": "API가 없다면 사람이 쓰는 ==관리자 화면==이 마지막 길이에요. 모델이 스크린샷을 보고 검색창을 클릭해 A-100을 입력해요. 어디에나 붙지만 가장 느리고, 화면 속 글에 속을 수 있어요.", "guess": {"ask": "주문이 바뀔 때 먼저 알려 달라면 누가 누구를 부를까요?", "choices": ["회사 쪽이 내 주소를", "내가 회사 쪽을", "모델이 화면을"], "answer": ["회사 쪽이 내 주소를"]}}, {"title": "웹훅·워크플로", "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "워크플로 (웹훅)", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1a", "type": "arrow", "x": 364, "y": 168, "x2": 89, "y2": 168, "tone": "red"}, {"id": "r1c", "type": "box", "x": 50, "y": 178, "w": 352, "h": 40, "label": "POST /hooks/order · 서명 헤더", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 653, "y": 248, "x2": 364, "y2": 248, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 373, "y": 258, "w": 271, "h": 40, "label": "이벤트: A-100 상태 바뀜", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "실행: 워크플로 도구 (n8n 등)", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "찾기: 미리 등록한 내 주소", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "인증: 서명·헤더 토큰 확인", "size": 19}], "note": "웹훅은 ==방향이 거꾸로==예요. 주문 상태가 바뀌면 회사 시스템이 미리 등록한 내 주소로 **POST** 요청을 보내고, 워크플로 도구가 받아서 서명을 확인한 뒤 에이전트에게 알려요."}, {"title": "정리", "remove": ["r1a", "r1c", "r2a", "r2c"], "add": [{"id": "wrap", "type": "box", "x": 186, "y": 20, "w": 356, "h": 76, "label": "봉투만 달라요", "size": 19}, {"id": "f0", "type": "text", "x": 24, "y": 332, "label": "그대로: lookup('A-100') → 배송 중", "tone": "blue", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 358, "label": "바뀜: 봉투 · 실행하는 쪽 · 찾는 법 · 인증", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 384, "label": "고르는 법: 페이지 아래 비교표", "size": 19}], "note": "여섯 길 모두 끝은 같은 `lookup`, 같은 답(**배송 중**)이에요. 바뀐 건 ==봉투, 실행하는 쪽, 찾는 법, 인증==이에요. 어느 길이 맞는지는 이 네 가지를 견줘 골라요."}]}
```
:::

빨간 가운데 상자가 이번 연결 방식이고, 위쪽 빨간 카드는 에이전트 쪽에서 보내는 봉투예요. 파란 카드는 끝까지 같은 핵심 호출이에요. 아래 세 줄은 그 방식에서 누가 실행하고, 어떻게 찾고, 어떻게 인증하는지예요.

세 가지 길(함수, HTTP API, MCP)은 코드로 직접 견줘 볼 수 있어요. 봉투는 다르지만 결국 같은 `lookup` 함수를 불러요.

```python
import json, re

ORDERS = {"A-100": "배송 중"}


def lookup(order_id):
    """핵심 능력: 주문 상태 찾기. 세 방법 모두 결국 이 함수를 불러요."""
    return {"order_id": order_id, "status": ORDERS.get(order_id, "없음")}


# ① 내 앱 안의 함수: 모델이 낸 tool_use 블록을 내 코드가 바로 실행해요
TOOLS = {"get_order": lookup}
tool_use = {"type": "tool_use", "id": "t1", "name": "get_order", "input": {"order_id": "A-100"}}
one = TOOLS[tool_use["name"]](**tool_use["input"])
print("① 함수 호출 보냄:", tool_use)
print("   받음:", one)

# ② HTTP API: OpenAPI 비슷한 설명서대로 경로·인자·키를 검사한 뒤 불러요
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
                    return {"status": 400, "body": {"error": p["name"] + " 형식이 아니에요"}}
            return {"status": 200, "body": lookup(m.group("order_id"))}
    return {"status": 404}


req = {"method": "GET", "path": "/orders/A-100", "headers": {"X-API-Key": "demo-key"}}
two = http_api(req)
print("② HTTP API 보냄:", req["method"], req["path"], "+ X-API-Key")
print("   받음:", two)
print("   키 없이:", http_api({**req, "headers": {}}), "/ 번호 형식이 틀리면:", http_api({**req, "path": "/orders/100"}))


# ③ MCP 도구: 같은 일을 JSON-RPC 'tools/call' 봉투에 담아요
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
print("③ MCP 보냄:", call["method"], call["params"]["name"], call["params"]["arguments"])
print("   받음:", three)
print("세 답이 같아요:", one == two["body"] == three)
```

실행 결과

```text
① 함수 호출 보냄: {'type': 'tool_use', 'id': 't1', 'name': 'get_order', 'input': {'order_id': 'A-100'}}
   받음: {'order_id': 'A-100', 'status': '배송 중'}
② HTTP API 보냄: GET /orders/A-100 + X-API-Key
   받음: {'status': 200, 'body': {'order_id': 'A-100', 'status': '배송 중'}}
   키 없이: {'status': 401} / 번호 형식이 틀리면: {'status': 400, 'body': {'error': 'order_id 형식이 아니에요'}}
③ MCP 보냄: tools/call get_order {'order_id': 'A-100'}
   받음: {'order_id': 'A-100', 'status': '배송 중'}
세 답이 같아요: True
```

답은 셋 다 같아요. 달라진 건 봉투, 그리고 검사가 일어나는 자리예요. 함수 호출은 내 코드 안에서 끝나고, HTTP API는 키와 형식 검사를 API 서버가 하고, MCP는 JSON-RPC 봉투와 `_meta` 칸이 더해져요.

## 왜 이렇게 돼요?

1. 모델이 하는 일은 어느 길이든 같아요. "이 일을 이 인자로 해 주세요"를 구조화된 글로 적는 거예요.
2. 그래서 그 글을 실제 코드까지 실어 나를 수만 있으면 무엇이든 연결 방법이 돼요. 길마다 다른 건 실어 나르는 방식이에요.
3. 실어 나르는 방식이 표준일수록 다시 쓰기 쉬워요. OpenAPI 문서나 MCP 서버는 한 번 만들면 여러 앱이 같이 쓰고, 앱 안 함수는 그 앱에서만 써요.
4. 상대가 똑똑할수록(함수 → API → 에이전트) 맡길 수 있는 일은 커지지만 내가 쥔 통제는 줄어요. A2A로 넘긴 태스크는 상대 에이전트가 스스로 계획을 세워 처리하니까요.
5. 표준 통로가 없으면 사람이 쓰는 화면이 마지막 통로예요. 컴퓨터 사용은 어디에나 붙지만, 화면을 읽고 클릭하는 만큼 느리고 화면 속 글에 속기 쉬워요.

::: why
연결 방법은 "봉투 모양"과 "봉투를 여는 쪽"의 조합이에요. 여는 쪽이 내 코드면 빠르고 통제가 쉽고, 여는 쪽이 다른 에이전트나 화면이면 할 수 있는 일은 넓어지지만 확인할 게 늘어요.
:::

## 이럴 땐 조심해요

- **GPT 액션은 저물었어요.** OpenAI 도움말에 따르면 커스텀 GPT의 표준 종료일은 2026-12-11이었고(계정·워크스페이스마다 다를 수 있어요), 커스텀 액션은 플러그인으로 옮겨지지 않아요. OpenAI 문서는 기존 앱으로 안 되면 MCP 서버에 도구를 정의해 보라고 안내해요. OpenAPI 자체는 여전히 HTTP API 설명 표준이지만, "GPT 액션으로 붙이기"를 새로 고를 이유는 없어요.
- **OpenAPI 도구는 설명이 곧 프롬프트예요.** 모델은 작업 이름과 설명을 읽고 무엇을 부를지 정해요. 작업이 수백 개인 큰 API를 통째로 주면 헷갈려요. 필요한 작업만 고르고, 쓰기 작업은 사람 승인 뒤에만 실행해요.
- **A2A는 함수가 아니라 일을 맡기는 거예요.** 상대 에이전트가 어떻게 처리할지는 그쪽이 정해요. 클라이언트는 에이전트 카드의 `securitySchemes` 항목에서 인증 방식을 알아내고, 자격 증명은 따로(out-of-band) 받아 요청마다 헤더에 실어요. 서버는 모든 요청을 인증해야 하고(MUST), 운영 환경에서는 암호화된 통신(HTTPS)을 써야 해요(MUST). 태스크가 오래 걸리거나 중간에 입력(`INPUT_REQUIRED`)이나 인증(`AUTH_REQUIRED`)을 다시 요구할 수 있다는 것도 계산에 넣어요.
- **컴퓨터 사용은 마지막 수단이에요.** Anthropic 문서는 권한을 줄인 전용 가상 머신이나 컨테이너에서 돌리고, 로그인 정보 같은 민감한 데이터는 주지 말고, 인터넷은 허용한 도메인만 열고, 결제나 약관 동의처럼 결과가 큰 일은 사람이 확인하라고 해요. 웹페이지나 이미지 속 지시가 내 지시를 덮을 수 있다는 경고도 있어요.
- **웹훅은 두 번 올 수 있고, 아무나 보낼 수 있어요.** 같은 알림이 다시 와도 한 번만 처리되게(멱등성) 만들고, 보낸 쪽을 확인해요. n8n의 Webhook 노드도 Basic, Header, JWT 인증 같은 선택지를 둬요.
- **SDK를 직접 부르면 비밀이 내 프로세스에 있어요.** API 키가 에이전트와 같은 곳에 있으니, 모델이 받은 글(프롬프트 인젝션)에 속아 엉뚱한 호출을 하지 않도록 함수 쪽에서 인자를 검사해요.

## 비슷한 것과 견줘 봐요

| 방법 | 누가 코드를 돌리나 | 인증 | 할 일 찾기 | 지연 | 큰 위험 | 잘 맞는 때 |
|---|---|---|---|---|---|---|
| 직접 함수·SDK | 내 앱 프로세스 | 내 앱이 가진 키 | 코드에 적은 도구 목록 | 같은 프로세스라 가장 짧아요 | 키가 에이전트 곁에 있음 | 앱 하나에서만 쓰는 기능 |
| OpenAPI HTTP API | API 서버 | API 키·OAuth 등 문서에 적힌 방식 | OpenAPI 문서 | 네트워크 왕복 | 큰 API를 통째로 노출 | 이미 API와 문서가 있을 때 |
| MCP | MCP 서버 | 원격이면 OAuth 2.1 토큰 | `tools/list` | 네트워크 왕복(로컬은 프로세스 사이) | 도구 설명 중독, 지나친 권한 | 여러 AI 앱이 같은 도구를 쓸 때 |
| A2A | 상대 에이전트 | 에이전트 카드의 `securitySchemes` | 에이전트 카드 | 상대가 생각하는 시간까지 | 통제 밖의 계획 | 다른 팀·회사 에이전트에게 일을 맡길 때 |
| 컴퓨터 사용 | 화면을 보는 모델 + 내 VM | 이미 로그인된 화면 | 화면을 봐야 알아요 | 스크린샷마다 걸려 가장 길어요 | 화면 속 지시, 오클릭 | API가 없는 오래된 시스템 |
| 웹훅·워크플로 | 워크플로 도구 | 서명·헤더 토큰 | 미리 등록한 주소 | 일이 생길 때 바로 | 중복·위조 알림 | "바뀌면 알려 줘"처럼 거꾸로 오는 일 |

지연 칸은 측정값이 아니라 구조에서 나온 대략의 순서예요.

:::: compare
::: col
**MCP: 에이전트 ↔ 도구**

AAIF 블로그는 MCP를 에이전트가 도구, 데이터, 앱, 서비스에 붙는 방식을 표준화한 것으로 설명해요. 상대는 정해진 입력을 받아 정해진 일을 하는 도구예요.
:::
::: col
**A2A: 에이전트 ↔ 에이전트**

같은 블로그는 A2A를 독립된 에이전트들이 서로를 찾는 방식을 표준화하는, 에이전트 사이의 상호 운용 층으로 설명해요. 상대는 자기 도구와 판단을 가진 동료예요. 구글은 2025년 4월 발표 때부터 A2A가 MCP를 보완한다고 소개했어요.
:::
::::

A2A의 내력도 짚어 둘게요. 구글이 2025년 4월에 발표했고, 2025년 6월 리눅스 재단에 기증했어요. 첫 안정판인 1.0은 2026년 3월에 나왔고, 2026년 8월 17일에는 MCP와 같은 에이전틱 AI 재단(AAIF)에 호스팅 프로젝트로 합류한다고 발표됐어요. 사양 1.0은 JSON-RPC, gRPC, HTTP+JSON(REST) 세 가지 연결 방식을 정의하고, 작업 이름은 `SendMessage`, `GetTask` 같은 꼴로 써요.

::: fold
**JavaScript를 안다면**

①은 같은 파일의 함수를 부르는 것, ②는 `fetch("/orders/A-100", { headers: { "X-API-Key": … } })`, ③은 `fetch` 함수의 몸통에 JSON-RPC 객체를 담아 POST하는 것과 같아요. 웹훅은 거꾸로, 내가 Express 같은 서버에 `app.post("/hooks/order", …)` 경로를 열어 두고 상대가 부르기를 기다리는 쪽이에요.
:::

## 스스로 확인해 봐요

::: check
사내 결제 API에 OpenAPI 문서가 이미 있고, 사내 AI 앱 세 개가 같은 결제 조회를 써야 해요. 어느 길이 맞을까요? 앱이 하나뿐이라면요?

앱 세 개가 같이 쓴다면 MCP 서버로 감싸거나 OpenAPI 문서를 도구로 주는 쪽이 다시 쓰기 좋아요. 앱 하나에서만 쓴다면 그 앱 안에서 SDK나 HTTP를 부르는 함수 하나로 충분해요.
:::

::: check
"함수 이름과 인자"가 아니라 "할 일을 적은 메시지"를 보내는 방법은 무엇이고, 그 대가는 뭘까요?

A2A예요. 상대 에이전트가 스스로 계획을 세워 처리하니 큰 일을 맡길 수 있지만, 그 과정은 내 통제 밖이에요. 인증 방식은 상대 에이전트 카드의 `securitySchemes` 항목에서 알아내요.
:::

::: check
주문 시스템에 API가 없고 오래된 관리자 웹 화면만 있어요. 어떤 방법을 쓰고, 무엇을 조심해야 할까요?

컴퓨터 사용(브라우저 자동화)이에요. 전용 가상 머신에서 최소 권한으로 돌리고, 민감한 계정 정보는 주지 말고, 허용한 도메인만 열고, 결과가 큰 클릭은 사람이 확인해요. 화면 속 글이 지시처럼 행동하지 않게 조심해요.
:::

::: check
안 보고 다시 만들어 보기: 위 코드의 `lookup` 함수를 그대로 두고, 웹훅 방식 네 번째 길을 말로 설계해 보세요. 누가 누구를 부르나요?

방향이 거꾸로예요. 주문 상태가 바뀌면 주문 시스템이 미리 등록한 내 주소(예: `POST /hooks/order`)로 알려 줘요. 내 쪽은 보낸 쪽을 확인하고, 같은 알림이 다시 와도 한 번만 처리한 뒤, 필요하면 에이전트를 깨워 사용자에게 알려요.
:::
