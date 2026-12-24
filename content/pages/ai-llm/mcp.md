---
{
  "title": "MCP(Model Context Protocol)",
  "titleEn": "Model Context Protocol (MCP)",
  "summary": "AI 앱과 바깥 도구·데이터를 한 가지 약속으로 잇는 공개 프로토콜이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["mcp","agent","json-rpc","protocol"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-22",
  "links": [
    {"to":"ai-llm/tool-calling","kind":"builds_on","reason":"도구 호출에서는 모델이 도구 이름과 인자만 적고 앱이 실행해요. MCP는 그 실행을 앱 밖의 MCP 서버에 같은 약속으로 맡기는 방법이라, 도구 호출을 먼저 알면 MCP가 무엇을 더하는지 바로 보여요."},
    {"to":"ai-llm/ai-agent","kind":"builds_on","reason":"AI 에이전트는 도구를 골라 쓰며 일을 이어 가요. MCP는 그 에이전트가 쓸 도구를 서버마다 같은 방식으로 찾고(tools/list) 부르게(tools/call) 해 줘요."},
    {"to":"ai-llm/mcp-auth-security","kind":"then","reason":"MCP 서버를 네트워크에 열면 누가 어떤 도구를 불러도 되는지 정해야 해요. MCP 인증·보안 페이지가 OAuth 토큰, 사람 승인, 감사 기록으로 그 문을 지키는 법을 이어서 다뤄요."},
    {"to":"ai-llm/agent-integration-patterns","kind":"contrasts","reason":"MCP는 에이전트를 바깥 시스템에 잇는 여러 방법 중 하나예요. 직접 함수 호출, OpenAPI로 설명한 HTTP API, 에이전트끼리 잇는 A2A와 견줘 보면 MCP가 맞는 자리가 보여요."},
    {"to":"ai-llm/ai-gateway","kind":"then","reason":"MCP 서버가 여러 개로 늘면 회사는 그 앞에 AI·MCP 게이트웨이를 세워 인증, 허용 목록, 기록을 한곳에서 관리해요."},
    {"to":"ai-llm/enterprise-agents","kind":"then","reason":"기업이 직원마다 에이전트를 둘 때 사내 시스템을 MCP 서버로 열어 두면, 모든 에이전트가 같은 도구를 같은 방식으로 찾고 불러요."}
  ],
  "sources": [
    {"title":"Model Context Protocol Specification, version 2026-07-28 (Overview, Key Details, Security and Trust & Safety)","url":"https://modelcontextprotocol.io/specification/2026-07-28","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"MCP Specification 2026-07-28 — Base Protocol (messages, statelessness, _meta)","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"MCP Specification 2026-07-28 — Versioning and Compatibility; server/discover","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"MCP Specification 2026-07-28 — Key Changes (changelog from 2025-11-25)","url":"https://modelcontextprotocol.io/specification/2026-07-28/changelog","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"MCP Specification 2026-07-28 — Tools; Transports (stdio, Streamable HTTP)","url":"https://modelcontextprotocol.io/specification/2026-07-28/server/tools","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"MCP Specification 2025-11-25 — Lifecycle (initialize handshake)","url":"https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"Architecture overview; What is the Model Context Protocol (MCP)?","url":"https://modelcontextprotocol.io/docs/learn/architecture","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"Introducing the Model Context Protocol (2024-11-25)","url":"https://www.anthropic.com/news/model-context-protocol","publisher":"Anthropic","kind":"article","accessed":"2026-12-22"},
    {"title":"MCP joins the Agentic AI Foundation (2025-12-09)","url":"https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/","publisher":"Model Context Protocol Blog","kind":"article","accessed":"2026-12-22"},
    {"title":"JSON-RPC 2.0 Specification","url":"https://www.jsonrpc.org/specification","publisher":"JSON-RPC Working Group","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

AI 비서가 회사 주문 시스템도 보고, 깃허브도 보고, 캘린더도 보게 하려면 연결을 몇 개나 만들어야 할까요?

AI 앱이 3개(채팅 앱, 코드 편집기, 사내 봇), 붙이고 싶은 시스템이 4개(주문 DB, 깃허브, 캘린더, 위키)라고 해 봐요. 앱마다 시스템마다 연결 코드를 따로 짜면 3 × 4 = 12개가 필요해요. 앱이 하나 늘면 4개, 시스템이 하나 늘면 3개가 또 생겨요. 모두가 같은 약속 하나를 따르면 사정이 달라져요. 앱은 그 약속으로 말하는 쪽을 한 번, 시스템은 그 약속으로 답하는 쪽을 한 번만 만들면 되니까 3 + 4 = 7개로 끝나요.

Anthropic은 2024년 11월 25일 이 약속을 공개 표준으로 내놓으면서, 새 데이터 소스마다 따로 구현해야 하는 문제를 풀겠다고 했어요. 그 약속이 이 페이지의 주제예요. 2025년 12월 9일에는 리눅스 재단(Linux Foundation) 아래 새로 생긴 에이전틱 AI 재단(Agentic AI Foundation, AAIF)의 창립 프로젝트가 됐어요. 공식 블로그에 따르면 재단은 중립적인 집 역할만 하고, 기술 방향은 그 전처럼 메인테이너들이 공개 제안 절차(SEP)를 거쳐 정해요.

## 이름부터 알고 가요

- **MCP(Model Context Protocol, 모델 컨텍스트 프로토콜)**: AI 앱을 바깥 시스템(파일, DB, 도구, 업무 흐름)에 잇는 공개 표준 약속이에요.
- **호스트(Host)**: 사람이 쓰는 AI 앱이에요. 채팅 앱이나 코드 편집기처럼요. 서버 여러 개에 연결할 수 있어요.
- **클라이언트(Client)**: 호스트 안에서 서버 하나와의 연결을 맡는 부품이에요. 서버 하나에 클라이언트 하나씩 만들어요.
- **서버(Server)**: 도구와 데이터를 내놓는 프로그램이에요. 내 컴퓨터에서 돌면 로컬 서버, 다른 곳에서 돌면 원격 서버라고 불러요.
- **도구(Tools)**: 모델이 실행을 부탁할 수 있는 함수예요. 예를 들면 주문 조회예요.
- **리소스(Resources)**: 맥락으로 읽어 갈 데이터예요. 파일 내용이나 DB 표 구조 같은 것들이에요.
- **프롬프트(Prompts)**: 사람이 골라 쓰는 대화 틀이에요.
- **추가 정보 요청(Elicitation)**: 서버가 일을 하다가 사용자에게 더 물어볼 게 생기면 클라이언트를 통해 묻는 기능이에요. 2026-07-28 판에서 폐지 예정이 아닌 클라이언트 기능은 이것 하나예요.
- **JSON-RPC 2.0**: 메시지 모양 규칙이에요. "이 이름의 일을 이 인자로 해 주세요(요청)"와 "결과는 이거예요(응답)"를 JSON 글자로 적어요. 답이 필요 없는 한 방향 알림(notification)도 있어요.
- **전송(Transport)**: 메시지를 실어 나르는 길이에요. 표준은 두 가지예요. **stdio** 방식은 호스트가 서버 프로그램을 직접 띄우고 표준 입력·출력으로 한 줄씩 주고받는 방식, **Streamable HTTP**는 메시지 하나를 HTTP POST 하나에 담아 보내는 방식이에요.

공식 문서는 MCP를 "AI 앱을 위한 USB-C 포트"에 빗대요. USB-C 단자 하나로 여러 기기를 꽂듯, MCP 하나로 여러 시스템을 꽂는다는 뜻이에요. 기기마다 다른 충전기를 챙기던 때를 떠올리면 왜 반가운지 알 수 있죠.

## 처음엔 이렇게 생겼어요

작은 예 하나로 따라가요.

| 누가 | 처음에 가진 것 |
|---|---|
| 사용자 | 질문 하나: "주문 A-100 어디쯤이에요?" |
| 호스트 앱 | 안에 모델과 MCP 클라이언트가 있어요. 클라이언트는 서버에 무슨 도구가 있는지 아직 몰라요. |
| MCP 서버 | 도구 `get_order(order_id)` 하나가 있어요. 사용자 컴퓨터에서 stdio로 돌아요. |
| 회사 시스템 | 주문 두 건: A-100은 "배송 중", A-101은 "배송 완료" |

두 쪽이 쓰는 사양 버전은 **2026-07-28** 판이에요. 2026-12-22 기준 공식 사이트가 "현재(current)" 버전이라고 밝힌 판이에요. 버전 이름은 날짜 꼴(YYYY-MM-DD)이고, 하위 호환이 깨지는 변경이 마지막으로 들어간 날을 뜻해요.

## 한 칸씩 따라가 봐요

규칙은 세 줄이에요. **클라이언트가 묻고 서버가 답해요. 요청마다 `_meta` 칸에 버전과 클라이언트 기능을 실어 보내요. 서버는 앞 요청을 기억하지 않아요.**

::: sketch
```json
{"caption": "MCP 한 바퀴: 기능 묻기 → 도구 목록 → 사람 확인 → 도구 호출 → 결과 (사양 2026-07-28)", "kind": "frames", "width": 760, "height": 430, "frames": [{"title": "처음", "add": [{"id": "user", "type": "box", "x": 14, "y": 20, "w": 96, "h": 84, "label": "사용자", "size": 20}, {"id": "host", "type": "box", "x": 124, "y": 20, "w": 270, "h": 84}, {"id": "hostT", "type": "text", "x": 136, "y": 37, "label": "호스트 앱", "size": 18}, {"id": "model", "type": "box", "x": 136, "y": 52, "w": 96, "h": 44, "label": "모델", "size": 19}, {"id": "client", "type": "box", "x": 240, "y": 52, "w": 142, "h": 44, "label": "클라이언트", "size": 19}, {"id": "server", "type": "box", "x": 408, "y": 20, "w": 148, "h": 84, "label": "MCP 서버", "size": 20}, {"id": "sys", "type": "box", "x": 572, "y": 20, "w": 174, "h": 84, "label": "회사 시스템", "size": 20}, {"id": "sU", "type": "text", "x": 14, "y": 128, "label": "질문 1개", "tone": "gray", "size": 18}, {"id": "sH1", "type": "text", "x": 136, "y": 128, "label": "아는 도구: 없음", "tone": "gray", "size": 18}, {"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "모델이 본 것: 없음", "tone": "gray", "size": 18}, {"id": "sS", "type": "text", "x": 408, "y": 128, "label": "기억: 없음", "tone": "gray", "size": 18}, {"id": "sY1", "type": "text", "x": 572, "y": 128, "label": "주문 2건", "tone": "gray", "size": 18}, {"id": "sY2", "type": "text", "x": 572, "y": 154, "label": "A-100 배송 중", "tone": "gray", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "사용자 질문: \"주문 A-100 어디쯤이에요?\"", "size": 19}], "note": "호스트 앱 안에 **모델**과 **클라이언트**가 있어요. MCP 서버는 사용자 컴퓨터에서 stdio로 돌고, 주문은 회사 시스템에 있어요. 클라이언트는 아직 서버에 무슨 도구가 있는지 ==몰라요==.", "guess": {"ask": "클라이언트가 서버의 버전과 기능부터 물어요. 이 요청의 이름은?", "choices": ["server/discover", "initialize", "tools/call"], "answer": ["server/discover"]}}, {"title": "server/discover", "add": [{"id": "sH1", "type": "text", "x": 136, "y": 128, "label": "버전·기능: 앎", "tone": "red", "size": 18}, {"id": "r1a", "type": "arrow", "x": 311, "y": 196, "x2": 482, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 296, "y": 206, "w": 202, "h": 40, "label": "server/discover", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 482, "y": 280, "x2": 311, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 226, "y": 290, "w": 342, "h": 40, "label": "버전 2026-07-28 · tools 있음", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "요청의 _meta: 버전 2026-07-28 · 클라이언트 기능 {}", "size": 19}], "note": "클라이언트가 `server/discover` 요청을 보내요. 요청마다 `_meta` 칸에 버전(**2026-07-28**)과 클라이언트 기능을 실어요. 서버는 지원하는 버전과 '도구가 있어요'라는 기능(capabilities)을 알려 줘요.", "guess": {"ask": "이제 도구 목록을 받으려면 무엇을 보낼까요?", "choices": ["tools/list", "tools/call", "resources/read"], "answer": ["tools/list"]}}, {"title": "tools/list", "add": [{"id": "sH1", "type": "text", "x": 136, "y": 128, "label": "아는 도구: get_order", "tone": "red", "size": 18}, {"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "모델이 본 것: 도구 설명", "tone": "red", "size": 18}, {"id": "r1c", "type": "box", "x": 332, "y": 206, "w": 130, "h": 40, "label": "tools/list", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2c", "type": "box", "x": 276, "y": 290, "w": 240, "h": 40, "label": "get_order(order_id)", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "이름·설명·입력 형식(inputSchema)이 모델에게 가요", "size": 19}], "note": "`tools/list` 요청으로 도구 목록을 받아요. 도구는 **get_order** 하나, 꼭 필요한 인자도 `order_id` 하나예요. 호스트는 이름·설명·입력 형식을 ==모델에게 보여 줘요==.", "guess": {"ask": "사용자가 물으면, 서버에 요청을 실제로 보내는 쪽은?", "choices": ["모델", "클라이언트", "사용자"], "answer": ["클라이언트"]}}, {"title": "모델이 도구를 골라요", "add": [{"id": "sH1", "type": "text", "x": 136, "y": 128, "label": "아는 도구: get_order", "tone": "gray", "size": 18}, {"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "모델이 본 것: + 질문", "tone": "red", "size": 18}, {"id": "r1a", "type": "arrow", "x": 62, "y": 196, "x2": 184, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 16, "y": 206, "w": 242, "h": 40, "label": "A-100 어디쯤이에요?", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 184, "y": 280, "x2": 311, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 78, "y": 290, "w": 339, "h": 40, "label": "get_order {order_id: A-100}", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "모델은 이름과 인자만 적어요. 아직 실행 전이에요", "size": 19}], "note": "사용자가 물어요. 모델은 설명을 읽고 **get_order** 도구에 `order_id: A-100` 값을 넣겠다고 ==적기만 해요==. 서버에 요청을 보내는 건 클라이언트예요."}, {"title": "사람 확인", "add": [{"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "모델이 본 것: + 질문", "tone": "gray", "size": 18}, {"id": "r1a", "type": "arrow", "x": 311, "y": 196, "x2": 62, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 16, "y": 206, "w": 344, "h": 40, "label": "get_order(A-100) 실행할까요?", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 62, "y": 280, "x2": 311, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 153, "y": 290, "w": 67, "h": 40, "label": "허락", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "도구를 부르기 전에 사용자 동의를 받아요", "size": 19}], "note": "보내기 전에 호스트가 사용자에게 \"실행할까요?\"라고 물어요. 사양은 도구를 부르기 전에 사용자의 분명한 동의를 받으라고 해요. 사용자가 **허락**했어요.", "guess": {"ask": "사용자가 허락하면 클라이언트가 서버에 보낼 요청은?", "choices": ["tools/call", "tools/list", "server/discover"], "answer": ["tools/call"]}}, {"title": "tools/call", "add": [{"id": "r1a", "type": "arrow", "x": 311, "y": 196, "x2": 482, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 217, "y": 206, "w": 359, "h": 40, "label": "tools/call · get_order · A-100", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 482, "y": 280, "x2": 659, "y2": 280, "tone": "red"}, {"id": "r2c", "type": "box", "x": 500, "y": 290, "w": 142, "h": 40, "label": "A-100 찾기", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "이 요청에도 _meta가 따라가요 (서버는 기억 안 해요)", "size": 19}], "note": "클라이언트가 `tools/call` 요청을 보내요. 이번 요청에도 `_meta` 칸이 따라가요. 서버는 앞 요청을 ==기억하지 않으니까요==. 서버는 회사 시스템에서 A-100을 찾아요.", "guess": {"ask": "도구가 잘 돌았는지 결과의 어느 칸이 알려 줄까요?", "choices": ["isError", "error", "status"], "answer": ["isError"]}}, {"title": "결과", "add": [{"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "모델이 본 것: + 결과", "tone": "red", "size": 18}, {"id": "r1a", "type": "arrow", "x": 659, "y": 196, "x2": 482, "y2": 196, "tone": "blue"}, {"id": "r1c", "type": "box", "x": 522, "y": 206, "w": 96, "h": 40, "label": "배송 중", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "r2a", "type": "arrow", "x": 482, "y": 280, "x2": 311, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 223, "y": 290, "w": 347, "h": 40, "label": "A-100: 배송 중 · isError false", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "결과는 content 배열 속 글(text)로 와요", "size": 19}], "note": "회사 시스템이 **배송 중**이라고 답하고, 서버는 그걸 `content` 속 글로 담아 돌려줘요. 도구가 잘 돌았으니 `isError` 값은 거짓(**false**)이에요. 결과는 모델의 문맥에 들어가요."}, {"title": "답장", "remove": ["r2a", "r2c"], "add": [{"id": "sH2", "type": "text", "x": 136, "y": 154, "label": "모델이 본 것: + 결과", "tone": "gray", "size": 18}, {"id": "r1a", "type": "arrow", "x": 184, "y": 196, "x2": 62, "y2": 196, "tone": "blue"}, {"id": "r1c", "type": "box", "x": 16, "y": 206, "w": 258, "h": 40, "label": "A-100은 배송 중이에요", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 372, "label": "요청 3개 · 요청마다 _meta · 서버 기억 0", "size": 19}], "note": "모델이 결과를 읽고 사용자에게 답해요. 오간 요청은 3개, 모두 `_meta` 칸을 들고 갔고, 서버의 기억은 처음처럼 ==비어 있어요==."}]}
```
:::

빨간 카드는 지금 가는 요청, 파란 카드는 돌아오는 답이에요. 상자 아래 회색 글씨는 각자 지금 알고 있는 것이고, 빨갛게 바뀐 줄이 이번에 달라진 곳이에요.

실제 메시지는 이렇게 생겼어요. 사양의 `server/discover` 예시를 그대로 옮겼어요.

```json
{"jsonrpc": "2.0", "id": "discover-1", "method": "server/discover",
 "params": {"_meta": {"io.modelcontextprotocol/protocolVersion": "2026-07-28",
                      "io.modelcontextprotocol/clientInfo": {"name": "ExampleClient", "version": "1.0.0"},
                      "io.modelcontextprotocol/clientCapabilities": {}}}}
```

`tools/call` 요청과 응답도 사양 예시 그대로예요. 사양의 도구 페이지는 짧게 보이려고 `_meta` 칸을 뺐다고 적어 두었어요. 실제로는 이 요청에도 위와 같은 `_meta` 칸이 꼭 들어가요.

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

`id` 칸이 요청과 응답을 짝지어요. 응답에는 `result` 칸과 `error` 칸 중 하나만 있어요. 2026-07-28 판부터는 모든 `result` 칸에 `resultType` 칸이 붙어요. 보통은 `"complete"` 값이고, 서버가 사용자에게 더 물어봐야 할 때는 `"input_required"` 값이에요.

예전 판(2025-11-25까지)은 순서가 달랐어요. 연결하자마자 `initialize` 요청 → 응답 → `notifications/initialized` 알림으로 악수부터 하고, 그 연결이 하나의 세션이 됐어요. 2026-07-28 판은 이 악수를 없앴어요. 대신 요청마다 버전과 기능을 들고 오고, 서버는 `server/discover` 요청에 꼭 답할 수 있어야 해요. 클라이언트가 그걸 먼저 부를지는 자유예요.

## 왜 이렇게 돼요?

1. 메시지 모양을 JSON-RPC로 정해 두면, 서버와 클라이언트를 어떤 언어로 짜도 같은 글자를 주고받아요. 그래서 공식 SDK가 TypeScript, Python, Go, Rust 같은 여러 언어로 나와 있어도 서로 통해요.
2. 무엇을 할 줄 아는지 묻는 요청(`server/discover`, `tools/list`)이 약속 안에 있어요. 서버가 도구를 새로 내놓아도 앱을 다시 만들지 않고 목록만 다시 받으면 돼요.
3. 모델은 도구 이름과 인자를 적기만 하고, 실제로 보내는 건 호스트예요. 그래서 호스트가 보내기 전에 사용자에게 "실행할까요?"라고 물을 자리가 생겨요. 사양은 도구를 부르기 전에 사용자의 분명한 동의를 받으라고 해요.
4. 요청 하나가 필요한 정보를 다 들고 오니(무상태, stateless), 서버는 "이 연결에서 아까 무슨 일이 있었지?"를 기억할 필요가 없어요. 같은 요청이면 어느 서버 프로세스가 받아도 같은 답을 낼 수 있어요.
5. 전송을 둘로 나눈 데도 까닭이 있어요. 같은 컴퓨터 안이면 네트워크 없이 표준 입출력이 가장 단순하고, 멀리 있으면 HTTP 덕분에 인증, 방화벽, 프록시 같은 기존 도구를 그대로 쓸 수 있어요.

::: why
"찾기(list)와 부르기(call)를 표준으로 정한다"와 "실행은 호스트가 한다", 이 두 가지가 합쳐져서 N × M개의 연결이 N + M개로 줄고, 사람 확인을 끼워 넣을 자리도 생겨요.
:::

## 이럴 땐 조심해요

- **버전마다 말투가 달라요.** 2025-11-25 이전 서버는 `initialize` 악수를 기다리고, 2026-07-28 서버는 요청마다 `_meta` 칸을 기다려요. 서로 모르면 실패해요. 그래서 사양은 두 시대를 모두 받는 구현(dual-era)과 판별 방법을 따로 정해 두었어요. 연결이 안 되면 버전부터 확인해요.
- **stdio 서버는 표준 출력에 MCP 메시지 말고는 아무것도 쓰면 안 돼요.** 디버깅한다고 `print` 함수로 글을 찍으면 메시지 줄이 깨져요. 로그는 표준 에러(stderr)로 보내요. 메시지 안에 줄바꿈 문자가 그대로 들어가도 안 돼요(문자열 안에서는 `\n` 기호처럼 이스케이프해요).
- **실패에는 두 종류가 있어요.** 없는 도구나 잘못된 요청은 JSON-RPC `error` 칸으로 와요. 도구는 돌았는데 일이 실패하면(없는 주문 번호 등) `result` 안에 `isError: true` 표시로 와요. 사양은 뒤쪽을 모델에게 보여 줘서 스스로 고쳐 다시 시도하게 하라고 해요.
- **도구 설명도 모델이 읽는 글이에요.** 사양은 도구의 동작 설명(annotations)을 믿을 수 있는 서버에서 온 게 아니면 믿지 말라고 해요. 수상한 서버를 붙이면 설명 속 지시가 모델을 흔들 수 있어요. 자세한 건 MCP 인증·보안 페이지에서 다뤄요.
- **원격 서버는 문단속이 필요해요.** Streamable HTTP 서버는 `Origin` 헤더를 검사해야 하고(DNS 리바인딩 공격 방지), 내 컴퓨터에서 띄울 때는 모든 네트워크(0.0.0.0) 말고 127.0.0.1에만 여는 게 좋아요.
- **지금 사양에서 물러나는 기능도 있어요.** 2026-07-28 판은 샘플링(Sampling), 루트(Roots), 로깅(Logging)을 폐지 예정(deprecated)으로 돌렸어요. 폐지 예정 기능은 보통 최소 12개월 남아 있지만, 새로 만드는 구현은 쓰지 말라고 해요.
- **이름이 겹칠 수 있어요.** 도구 이름은 서버 안에서만 유일해요. 두 서버가 모두 `search` 도구를 내놓으면 호스트가 서버 이름을 앞에 붙이는 식으로 구분해야 해요.

장난감 서버로 메시지가 실제로 어떻게 오가는지 볼게요. `server` 함수는 요청 한 줄을 받아 응답 한 줄을 돌려줘요. stdio에서 한 줄에 메시지 하나씩 주고받는 것과 같은 모양이에요.

```python
import json

VERSION = "2026-07-28"
ORDERS = {"A-100": "배송 중", "A-101": "배송 완료"}
TOOL = {"name": "get_order",
        "description": "주문 번호로 배송 상태를 알려줘요",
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
    if asked is None:                       # 요청마다 버전이 있어야 해요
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
        if order_id not in ORDERS:          # 도구는 돌았지만 일이 실패 → isError
            return ok(rid, content=[{"type": "text", "text": "없는 주문이에요: " + order_id}], isError=True)
        text = order_id + ": " + ORDERS[order_id]
        return ok(rid, content=[{"type": "text", "text": text}], isError=False)
    return fail(rid, -32601, "Method not found: " + method)


def server(line):
    """MCP 서버: 요청 한 줄을 읽고 응답 한 줄을 돌려줘요."""
    return json.dumps(answer(json.loads(line)), ensure_ascii=False)


META = {"io.modelcontextprotocol/protocolVersion": VERSION,
        "io.modelcontextprotocol/clientCapabilities": {}}
script = [("server/discover", {"_meta": META}),
          ("tools/list", {"_meta": META}),
          ("tools/call", {"name": "get_order", "arguments": {"order_id": "A-100"}, "_meta": META}),
          ("tools/call", {"name": "get_order", "arguments": {"order_id": "A-999"}, "_meta": META}),
          ("initialize", {"protocolVersion": "2025-11-25", "capabilities": {}})]   # 옛 방식

for rid, (method, params) in enumerate(script, 1):
    line = json.dumps({"jsonrpc": "2.0", "id": rid, "method": method, "params": params}, ensure_ascii=False)
    shown = line.replace(json.dumps(META), '"…"') if rid > 1 else line   # _meta는 매번 같아서 줄여 찍어요
    print("→", shown)
    print("←", server(line))
```

실행 결과

```text
→ {"jsonrpc": "2.0", "id": 1, "method": "server/discover", "params": {"_meta": {"io.modelcontextprotocol/protocolVersion": "2026-07-28", "io.modelcontextprotocol/clientCapabilities": {}}}}
← {"jsonrpc": "2.0", "id": 1, "result": {"resultType": "complete", "supportedVersions": ["2026-07-28"], "capabilities": {"tools": {}}, "ttlMs": 60000, "cacheScope": "public"}}
→ {"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {"_meta": "…"}}
← {"jsonrpc": "2.0", "id": 2, "result": {"resultType": "complete", "tools": [{"name": "get_order", "description": "주문 번호로 배송 상태를 알려줘요", "inputSchema": {"type": "object", "properties": {"order_id": {"type": "string"}}, "required": ["order_id"]}}], "ttlMs": 60000, "cacheScope": "public"}}
→ {"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "get_order", "arguments": {"order_id": "A-100"}, "_meta": "…"}}
← {"jsonrpc": "2.0", "id": 3, "result": {"resultType": "complete", "content": [{"type": "text", "text": "A-100: 배송 중"}], "isError": false}}
→ {"jsonrpc": "2.0", "id": 4, "method": "tools/call", "params": {"name": "get_order", "arguments": {"order_id": "A-999"}, "_meta": "…"}}
← {"jsonrpc": "2.0", "id": 4, "result": {"resultType": "complete", "content": [{"type": "text", "text": "없는 주문이에요: A-999"}], "isError": true}}
→ {"jsonrpc": "2.0", "id": 5, "method": "initialize", "params": {"protocolVersion": "2025-11-25", "capabilities": {}}}
← {"jsonrpc": "2.0", "id": 5, "error": {"code": -32602, "message": "Invalid params: no protocolVersion", "data": {"supported": ["2026-07-28"]}}}
```

마지막 줄을 보세요. 옛 방식 `initialize` 요청에는 `_meta` 칸이 없어서 이 서버는 거절해요. 사양은 이럴 때 서버가 지원하는 버전을 오류에 적어 주라고 해요(SHOULD). 진짜 서버라면 결과의 `_meta` 칸에 서버 이름과 버전도 넣는 게 좋아요. 여기서는 줄을 짧게 하려고 뺐어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**도구 호출(Tool calling)만 쓸 때**

도구 함수가 내 앱 안에 있어요. 모델이 이름과 인자를 적으면 내 코드가 바로 실행해요. 도구 목록과 실행 방식은 앱마다 제각각이라, 같은 도구를 다른 앱에서 쓰려면 다시 붙여야 해요.
:::
::: col
**MCP를 쓸 때**

도구가 앱 밖의 서버에 있어요. 찾기(`tools/list`)와 부르기(`tools/call`)가 표준이라, 서버 하나를 만들면 MCP를 말하는 어느 호스트에서나 쓸 수 있어요. 대신 서버를 띄우고 지키는 일이 늘어요.
:::
::::

사양은 MCP가 **언어 서버 프로토콜(Language Server Protocol, LSP)**에서 영감을 받았다고 밝혀요. 편집기 여러 개와 프로그래밍 언어 여러 개를 일일이 잇던 문제를 LSP가 약속 하나로 풀었듯, MCP는 AI 앱과 바깥 시스템 사이에서 같은 일을 해요.

일반 HTTP API와 견주면, 둘 다 요청을 보내 답을 받는다는 점은 같아요. 다른 점은 MCP가 "무엇을 할 줄 아는지"를 모델이 읽을 설명(이름, 설명, 입력 형식)과 함께 묻고 답하는 절차를 약속 안에 넣었다는 거예요.

::: fold
**JavaScript를 안다면**

Streamable HTTP에서 메시지 하나는 `fetch` 함수로 보내는 POST 하나와 같은 모양이에요. 몸통은 JSON-RPC 객체이고, 버전은 몸통의 `_meta` 칸과 헤더에 똑같이 적어요. 아래는 보내는 모양만 보여 주는 코드라 여기서 실행하지 않아요.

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

헤더의 버전과 몸통의 버전이 다르면 서버는 `400 Bad Request` 응답과 `-32020`(HeaderMismatch) 오류로 거절해야 해요.
:::

## 스스로 확인해 봐요

::: check
AI 앱 5개와 사내 시스템 6개를 잇는다고 해 봐요. 앱마다 시스템마다 따로 연결하면 몇 개, 모두 MCP를 쓰면 몇 개를 만들어야 할까요?

따로 연결하면 5 × 6 = 30개예요. MCP를 쓰면 앱마다 클라이언트 쪽을 한 번(5개), 시스템마다 서버를 한 번(6개) 만들면 되니 5 + 6 = 11개예요.
:::

::: check
모델이 MCP 서버에 직접 `tools/call` 요청을 보낼까요? 내 말로 설명해 보세요.

아니에요. 모델은 어떤 도구를 어떤 인자로 부를지 글로 적기만 해요. 그걸 받아 서버에 요청을 보내는 건 호스트 안의 클라이언트예요. 그래서 호스트가 보내기 전에 사용자 확인을 받을 수 있어요.
:::

::: check
없는 도구 이름으로 부를 때와, 도구는 있는데 없는 주문 번호(A-999)로 부를 때 응답은 어떻게 다를까요?

없는 도구는 요청 자체가 잘못된 거라 JSON-RPC `error`(예: `-32602`, "Unknown tool")로 와요. 없는 주문 번호는 도구가 돌았지만 일이 실패한 거라 `result` 안에 `isError: true` 표시와 이유를 담아 와요. 모델은 뒤쪽을 읽고 번호를 고쳐 다시 시도할 수 있어요.
:::

::: check
안 보고 다시 적어 보기: 2026-07-28 판에서 클라이언트가 처음 보는 서버의 도구를 하나 실행할 때까지 오가는 요청 이름을 순서대로 적고, 요청마다 꼭 들어가는 칸 두 개를 적어 보세요.

`server/discover`(선택) → `tools/list` → `tools/call` 순서예요. 요청마다 `_meta` 안에 `io.modelcontextprotocol/protocolVersion` 칸과 `io.modelcontextprotocol/clientCapabilities` 칸이 꼭 들어가요.
:::
