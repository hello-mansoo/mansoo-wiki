---
{
  "title": "사내 시스템 앞에 MCP 서버 세우기",
  "titleEn": "Putting an MCP server in front of internal systems",
  "summary": "기존 사내 API는 그대로 두고, 그 앞에 도구마다 처리기를 둔 MCP 서버를 세우는 법이에요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["mcp","agent","adapter","api-design"],
  "asOf": "2026-12-23",
  "reviewAfter": "2027-06-23",
  "links": [
    {"to":"ai-llm/mcp","kind":"builds_on","reason":"MCP 페이지가 찾기(tools/list)와 부르기(tools/call) 메시지가 어떻게 오가는지 보여 줘요. 이 페이지는 그 tools/call 요청을 받은 서버 안에서 처리기가 하는 일을 이어서 봐요."},
    {"to":"ai-llm/mcp-auth-security","kind":"builds_on","reason":"MCP 서버 만들기·인증·보안 페이지가 문 앞의 토큰 검사와 '받은 토큰을 뒤로 넘기면 안 되는 이유'를 다뤄요. 이 페이지의 처리기는 그 검사를 통과한 호출자를 받아 자기 키로 백엔드를 불러요."},
    {"to":"ai-llm/tool-calling","kind":"contrasts","reason":"도구 함수를 에이전트 앱 안에 두면 MCP 서버 없이 도구 호출만으로 끝나요. 같은 주문 조회를 앱 안 함수로 둘지, 밖의 MCP 서버로 뺄지 견줄 때 기준이 돼요."},
    {"to":"cs/adapter-ports","kind":"related","reason":"기존 API 앞에 선 얇은 MCP 서버는 어댑터예요. 모양이 다른 백엔드를 도구 계약에 맞게 감싸서, 백엔드가 바뀌어도 처리기만 고치면 되게 해요."},
    {"to":"cs/service-account","kind":"then","reason":"MCP 서버는 사용자 토큰이 아니라 자기 자격 증명으로 백엔드를 불러요. 그 자격 증명을 서비스 계정으로 만들고 서버에 안전하게 넣어 주는 방법을 서비스 계정과 자격증명 페이지가 다뤄요."},
    {"to":"cs/token-exchange","kind":"then","reason":"백엔드가 '어느 사용자를 위한 호출인지'까지 알아야 하면, 받은 토큰을 넘기지 않고 백엔드 전용 토큰으로 바꿔요. 그 교환 절차를 토큰 교환과 대리 호출 페이지가 보여 줘요."}
  ],
  "sources": [
    {"title":"MCP Specification — Versioning (current protocol version: 2026-07-28)","url":"https://modelcontextprotocol.io/specification/versioning","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Key Changes (handshake removed, server/discover, MRTR, subscriptions/listen, stream re-issue)","url":"https://modelcontextprotocol.io/specification/2026-07-28/changelog","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Message patterns (every interaction begins with the client)","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Multi Round-Trip Requests (InputRequiredResult)","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Subscriptions (subscriptions/listen)","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/subscriptions","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Tools (listing, calling, list changed, error handling, security considerations)","url":"https://modelcontextprotocol.io/specification/2026-07-28/server/tools","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Architecture (host, client, server); Transports overview","url":"https://modelcontextprotocol.io/specification/2026-07-28/architecture","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Elicitation; Deprecated Features (Sampling, Roots)","url":"https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Schema Reference (Tool, ToolAnnotations); Caching (ttlMs)","url":"https://modelcontextprotocol.io/specification/2026-07-28/schema","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Authorization (stdio credentials) and Security Considerations (Access Token Privilege Restriction)","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Security Best Practices (2026-07-28) — Token Passthrough","url":"https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Python SDK — Add to an existing app; Tools; Handling errors","url":"https://py.sdk.modelcontextprotocol.io/run/asgi/","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"Writing effective tools for agents — with agents (2025-09-11)","url":"https://www.anthropic.com/engineering/writing-tools-for-agents","publisher":"Anthropic","kind":"article","accessed":"2026-12-23"}
  ]
}
---
## 왜 필요해요?

사내 주문 시스템을 AI 에이전트가 쓰게 하려면, 그 시스템을 통째로 다시 만들어야 할까요?

아니에요. AI 앱과 바깥 시스템을 잇는 공개 약속이 MCP(Model Context Protocol)예요. 주문 시스템과 그 API(다른 프로그램이 불러 쓰는 주소 모음)는 그대로 두고, **그 앞에 MCP로 말하는 창구 하나**를 세우면 돼요. 그런데 막상 세우려면 질문이 줄줄이 나와요. 창구를 시스템 안에 둘까요, 따로 띄울까요? 요청을 받으면 뒤로 알아서 넘겨 주나요? 백엔드가 바뀌면 창구도 고쳐야 하나요?

대충 넘기면 탈이 나요. 받은 요청을 뒤로 그대로 넘기는 창구는 에이전트를 사내 API의 모든 주소와 모든 칸에 닿게 해요. 고객 전화번호가 모델에게 흘러가고, 백엔드의 칸 이름이 하나 바뀔 때마다 에이전트가 깨져요.

메시지가 오가는 모양은 MCP 페이지가, 토큰과 문단속은 MCP 서버 만들기·인증·보안 페이지가 다뤄요. 이 페이지는 그 사이, **서버 안에서 벌어지는 일**을 봐요.

## 이름부터 알고 가요

- **호스트(Host)와 클라이언트(Client)**: 사람이 쓰는 AI 앱(에이전트 앱)이 호스트예요. 그 안에서 서버 하나와의 연결을 맡는 부품이 클라이언트예요. 요청을 보내는 쪽이에요.
- **MCP 서버(Server)**: 도구를 내놓고 요청에 답하는 쪽이에요. 주문 시스템을 감싸는 쪽이 서버예요. 에이전트 앱이 서버가 되는 게 아니에요.
- **업스트림 API(upstream API)**: MCP 서버가 뒤에서 부르는 기존 API를 사양은 이렇게 불러요. 이 페이지에서는 **백엔드(backend)**라고도 해요.
- **처리기(handler)**: 도구 하나가 불렸을 때 도는 함수예요. 공식 Python SDK에서는 `@mcp.tool()` 표시를 붙인 보통 함수예요.
- **도구 계약**: 도구의 이름, 입력 형식(`inputSchema`), 결과 모양을 묶어 이 페이지에서 부르는 말이에요. 사양 용어는 아니에요.
- **리버스 프록시(reverse proxy)**: 받은 요청을 뒤의 서버로 넘겨주는 중계 서버예요.
- **어댑터(Adapter)**: 이미 있지만 모양이 안 맞는 것을, 부르는 쪽이 기대하는 모양으로 바꿔 주는 부품이에요.
- **서비스 계정(service account)**: 사람이 아니라 프로그램이 자기 이름으로 쓰는 계정이에요.
- **추가 입력 요구 결과(InputRequiredResult)**: 서버가 "이게 더 필요해요"라고 적어 돌려주는 답이에요. 클라이언트가 채워서 같은 요청을 다시 보내요. 사양은 이 방식을 여러 번 오가는 요청(Multi Round-Trip Requests, MRTR)이라고 불러요.

비유하면 MCP 서버는 **은행 창구**예요. 손님(에이전트)은 금고(백엔드)에 직접 못 들어가요. 창구 직원은 정해진 업무(도구)만 받고, 신청서를 확인하고, 자기 출입증으로 금고에 다녀와서, 필요한 것만 건네고, 장부에 적어요. "금고 문 좀 열어 주세요"는 업무 목록에 없죠.

## 처음엔 이렇게 생겼어요

먼저 창구를 어디에 둘지 정해요. 자리는 세 가지예요.

::: sketch
```json
{"caption": "MCP 서버를 둘 자리 세 가지: 시스템 안, 시스템 앞, 그리고 MCP 없이 앱 안의 함수", "kind": "frames", "width": 760, "height": 290, "frames": [{"title": "가. 시스템 안에", "add": [{"id": "agent", "type": "box", "x": 14, "y": 40, "w": 200, "h": 160}, {"id": "agentT", "type": "text", "x": 26, "y": 62, "label": "에이전트 앱", "size": 18}, {"id": "inner", "type": "box", "x": 26, "y": 96, "w": 176, "h": 44, "label": "MCP 클라이언트", "size": 19}, {"id": "sys", "type": "box", "x": 380, "y": 40, "w": 366, "h": 160}, {"id": "sysT", "type": "text", "x": 392, "y": 62, "label": "주문 시스템", "size": 18}, {"id": "sysMcp", "type": "box", "x": 396, "y": 82, "w": 334, "h": 44, "label": "MCP 엔드포인트 /mcp", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "sysApi", "type": "box", "x": 396, "y": 140, "w": 334, "h": 44, "label": "기존 API · DB", "size": 19}, {"id": "a1", "type": "arrow", "x": 214, "y": 104, "x2": 396, "y2": 104, "tone": "blue", "label": "MCP"}, {"id": "foot", "type": "text", "x": 24, "y": 246, "label": "MCP 서버 = 주문 시스템 안의 한 경로", "size": 19}], "note": "(가) 주문 시스템 안에 ==MCP 엔드포인트==를 하나 더 열어요. 에이전트 앱 안의 클라이언트가 그 경로로 MCP 요청을 보내요. 서버는 주문 시스템 자신이에요.", "guess": {"ask": "주문 시스템 코드를 건드리지 않으려면 MCP 서버를 어디에 둘까요?", "choices": ["시스템 앞에 따로", "시스템 안에", "모델 안에"], "answer": ["시스템 앞에 따로"]}}, {"title": "나. 앞에 따로", "remove": ["sysMcp"], "add": [{"id": "sys", "type": "box", "x": 556, "y": 40, "w": 190, "h": 160}, {"id": "sysT", "type": "text", "x": 568, "y": 62, "label": "주문 시스템", "size": 18}, {"id": "sysApi", "type": "box", "x": 568, "y": 96, "w": 166, "h": 44, "label": "기존 API · DB", "size": 19}, {"id": "mid", "type": "box", "x": 290, "y": 82, "w": 190, "h": 72, "label": "MCP 서버 (어댑터)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a1", "type": "arrow", "x": 214, "y": 118, "x2": 290, "y2": 118, "tone": "blue", "label": "MCP"}, {"id": "a2", "type": "arrow", "x": 480, "y": 118, "x2": 556, "y2": 118, "label": "API"}, {"id": "foot", "type": "text", "x": 24, "y": 246, "label": "MCP 서버가 사이에 서요. 주문 시스템은 그대로예요", "size": 19}], "note": "(나) 주문 시스템 앞에 ==얇은 MCP 서버==를 따로 세워요. 에이전트와는 MCP로, 주문 시스템과는 원래 있던 API로 말해요. 주문 시스템은 MCP를 몰라도 돼요.", "guess": {"ask": "앱 하나만 쓴다면, MCP 없이 함수를 어디에 둘 수 있을까요?", "choices": ["에이전트 앱 안", "주문 DB 안", "사용자 브라우저"], "answer": ["에이전트 앱 안"]}}, {"title": "다. 앱 안의 함수", "remove": ["mid", "a1"], "add": [{"id": "inner", "type": "box", "x": 26, "y": 96, "w": 176, "h": 44, "label": "함수 get_order", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "a2", "type": "arrow", "x": 214, "y": 118, "x2": 556, "y2": 118, "label": "기존 API"}, {"id": "foot", "type": "text", "x": 24, "y": 246, "label": "MCP 서버가 없어요. 이건 도구 호출이에요", "size": 19}], "note": "(다) 주문 API를 부르는 **함수**를 에이전트 앱 안에 둬요. MCP 클라이언트도 MCP 서버도 없어요. 이건 MCP가 아니라 도구 호출이에요."}]}
```
:::

| 자리 | 맞는 때 | 치르는 값 |
|---|---|---|
| (가) 기존 시스템 안에 MCP 엔드포인트(요청을 받는 주소) | 그 시스템 팀이 도구도 직접 맡고, 배포를 하나로 두고 싶을 때 | 시스템 코드를 고쳐야 하고, 도구를 바꿀 때마다 시스템을 다시 배포해요 |
| (나) 앞에 따로 선 얇은 MCP 서버 | 시스템을 못 건드리거나, 다른 팀이 만들거나, 여러 시스템을 묶을 때 | 서버가 하나 늘고, 호출이 한 다리 더 건너고, 백엔드 변경을 따라가야 해요 |
| (다) 에이전트 앱 안의 함수 | 그 앱 하나만 쓸 때 | 다른 앱이 쓰려면 다시 붙여야 해요. MCP가 아니라 도구 호출이에요 |

(가)는 실제로 되는 길이에요. 공식 Python SDK 문서는 MCP 서버를 이미 있는 웹 앱의 `/mcp` 경로에 붙이는 법을 따로 설명해요. 표의 "맞는 때"와 "치르는 값"은 사양이 정한 게 아니라 제 판단이에요.

"따로 띄우나요?"의 답은 전송 방식에 달렸어요. stdio 방식이면 호스트가 서버 프로그램을 직접 띄우고, Streamable HTTP 방식이면 서버가 네트워크 어딘가에 따로 떠 있어요.

이 페이지는 (나)로 가요.

| 누가 | 처음에 가진 것 |
|---|---|
| 호스트 앱(클라이언트) | 사용자 u1의 토큰. 이 MCP 서버 전용이고, 스코프(scope, 토큰이 허락하는 일의 범위)는 주문 읽기(`orders:read`)예요. 모델이 고른 호출은 `get_order`, 인자는 `order_id: A-100` |
| MCP 서버 | 도구 `get_order` 하나와 그 처리기. 자기 키 `svc-key-orders` |
| 사내 주문 API | 주문 2건(A-100 배송 중, A-101 배송 완료). 주문마다 상태·전화번호·상품 칸이 있고, 전체 내보내기 주소(`/export`)도 있어요 |

두 쪽은 사양 **2026-07-28** 판으로 말해요. 2026-12-23에 공식 사이트에서 다시 확인한 현재(current) 판이에요.

## 한 칸씩 따라가 봐요

규칙: **등록된 처리기를 찾고, 입력을 검사하고, 권한을 확인하고, 서버 자신의 키로 백엔드를 부르고, 결과를 다듬어 자르고, 기록을 남긴 뒤에 답해요.**

::: sketch
```json
{"caption": "tools/call 하나가 처리기를 지나는 길: 입력 → 권한 → 자기 키로 백엔드 → 자르기 → 감사 → 답", "kind": "frames", "width": 760, "height": 470, "frames": [{"title": "처음", "add": [{"id": "host", "type": "box", "x": 14, "y": 20, "w": 190, "h": 84, "label": "호스트 앱", "size": 20}, {"id": "server", "type": "box", "x": 222, "y": 20, "w": 316, "h": 84}, {"id": "serverT", "type": "text", "x": 234, "y": 37, "label": "MCP 서버", "size": 18}, {"id": "handler", "type": "box", "x": 234, "y": 52, "w": 292, "h": 44, "label": "처리기 get_order", "size": 19}, {"id": "back", "type": "box", "x": 556, "y": 20, "w": 190, "h": 84, "label": "사내 주문 API", "size": 20}, {"id": "hH1", "type": "text", "x": 14, "y": 128, "label": "u1의 토큰", "tone": "gray", "size": 18}, {"id": "hH2", "type": "text", "x": 14, "y": 154, "label": "orders:read", "tone": "gray", "size": 18}, {"id": "hS1", "type": "text", "x": 222, "y": 128, "label": "자기 키: svc-key-orders", "tone": "gray", "size": 18}, {"id": "hS2", "type": "text", "x": 222, "y": 154, "label": "도구 목록: get_order", "tone": "gray", "size": 18}, {"id": "hB1", "type": "text", "x": 556, "y": 128, "label": "주문 2건 · 칸 3개", "tone": "gray", "size": 18}, {"id": "hB2", "type": "text", "x": 556, "y": 154, "label": "주소 /export 있음", "tone": "gray", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "모델이 고른 호출: get_order · order_id = A-100", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: 시작 전", "tone": "gray", "size": 18}, {"id": "audit", "type": "text", "x": 24, "y": 436, "label": "감사 기록: 비어 있음", "tone": "gray", "size": 18}], "note": "호스트 앱 안의 클라이언트가 요청을 보내는 쪽이고, 주문 API 앞에 선 얇은 서버가 **MCP 서버**예요. 서버는 ==자기 키==를 따로 갖고 있어요. 호출자(u1)의 토큰은 문 앞에서 이미 확인했다고 쳐요.", "guess": {"ask": "tools/call 요청이 오면 서버가 가장 먼저 찾는 것은?", "choices": ["등록된 처리기", "백엔드의 같은 주소", "모델"], "answer": ["등록된 처리기"]}}, {"title": "요청 도착", "add": [{"id": "r1a", "type": "arrow", "x": 109, "y": 196, "x2": 380, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 65, "y": 206, "w": 359, "h": 40, "label": "tools/call · get_order · A-100", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "목록에 없는 이름이면 오류 -32602 Unknown tool", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: 처리기 찾음", "tone": "red", "size": 18}], "note": "`tools/call` 요청이 와요. 서버는 요청을 뒤로 넘기지 않아요. 도구 목록에서 이름(**get_order**)에 맞는 ==처리기==를 찾아요. 목록에 없는 이름이면 여기서 `-32602` 오류로 끝나요.", "guess": {"ask": "처리기를 찾았어요. 가장 먼저 검사할 것은?", "choices": ["입력 형식", "백엔드 응답", "감사 기록"], "answer": ["입력 형식"]}}, {"title": "① 입력 검사", "remove": ["r1a"], "add": [{"id": "r1c", "type": "box", "x": 216, "y": 206, "w": 327, "h": 40, "label": "① A-100 ↔ ^A-[0-9]{3}$ ✓", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "틀리면 백엔드에 가지 않고 isError 결과로 답해요", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: ① 입력 ✓", "tone": "red", "size": 18}], "note": "① 입력을 `inputSchema`와 맞춰 봐요. 값(**A-100**)이 `^A-[0-9]{3}$` 꼴이라 통과예요. 틀렸다면 백엔드를 부르지 않고 `isError: true` 결과로 알려요."}, {"title": "② 권한 검사", "add": [{"id": "r1c", "type": "box", "x": 198, "y": 206, "w": 365, "h": 40, "label": "② orders:read ∈ u1의 스코프 ✓", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "스코프가 없으면 답은 403 insufficient_scope", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: ① 입력 ✓ ② 권한 ✓", "tone": "red", "size": 18}], "note": "② 호출자가 이 도구를 불러도 되는지 봐요. `get_order` 도구에는 **orders:read** 스코프가 필요하고, u1의 토큰에 그 스코프가 있어요.", "guess": {"ask": "백엔드를 부를 때 서버가 내는 열쇠는?", "choices": ["서버 자신의 키", "받은 u1의 토큰", "열쇠 없이"], "answer": ["서버 자신의 키"]}}, {"title": "③ 백엔드 호출", "add": [{"id": "r1a", "type": "arrow", "x": 380, "y": 196, "x2": 651, "y2": 196, "tone": "red"}, {"id": "r1c", "type": "box", "x": 281, "y": 206, "w": 463, "h": 40, "label": "GET /orders/A-100 · 키 svc-key-orders", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "받은 u1의 토큰은 넘기지 않아요 (패스스루 금지)", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: ① 입력 ✓ ② 권한 ✓ ③ 백엔드 호출 중", "tone": "red", "size": 18}], "note": "③ 이제야 백엔드를 불러요. 요청에 싣는 건 ==서버 자신의 키==(`svc-key-orders`)예요. u1에게 받은 토큰은 넘기지 않아요."}, {"title": "백엔드의 답", "add": [{"id": "r2a", "type": "arrow", "x": 651, "y": 280, "x2": 380, "y2": 280, "tone": "blue"}, {"id": "r2c", "type": "box", "x": 362, "y": 290, "w": 307, "h": 40, "label": "status · phone · items 5개", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "백엔드는 가진 칸을 다 줘요. 전화번호도 들어 있어요", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: ① 입력 ✓ ② 권한 ✓ ③ 백엔드 ✓", "tone": "red", "size": 18}], "note": "백엔드는 주문 A-100의 칸을 모두 돌려줘요. 상태(`status`), 전화번호(`phone`), 상품 5개(`items`)예요. 이걸 그대로 모델에게 주면 안 되겠죠.", "guess": {"ask": "모델에게 보낼 결과에서 빼는 칸은?", "choices": ["phone", "status", "아무것도 안 빼요"], "answer": ["phone"]}}, {"title": "④ 다듬고 자르기", "remove": ["r1a", "r2a", "r2c"], "add": [{"id": "r1c", "type": "box", "x": 207, "y": 206, "w": 346, "h": 40, "label": "④ phone 빼기 · 상품 5개 → 3개", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "전화번호는 모델에게 가지 않아요", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: ① 입력 ✓ ② 권한 ✓ ③ 백엔드 ✓ ④ 자르기 ✓", "tone": "red", "size": 18}], "note": "④ 처리기가 결과를 다듬어요. 전화번호 칸은 **빼고**, 상품은 5개 중 ==앞 3개==만 남겨요. 모델이 읽을 글 한 줄로 만들어요."}, {"title": "⑤ 감사 기록", "add": [{"id": "r1c", "type": "box", "x": 268, "y": 206, "w": 225, "h": 40, "label": "⑤ 감사 기록에 한 줄", "tone": "red", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "실패한 호출도 똑같이 적어요 (bad input, 403, crash)", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: ① 입력 ✓ ② 권한 ✓ ③ 백엔드 ✓ ④ 자르기 ✓ ⑤ 감사 ✓", "tone": "red", "size": 18}, {"id": "audit", "type": "text", "x": 24, "y": 436, "label": "감사 기록: u1 | get_order A-100 | ok", "tone": "red", "size": 18}], "note": "⑤ 답하기 전에 ==감사 기록==에 한 줄을 남겨요. 누가(u1), 무엇을(get_order A-100), 어떻게 됐는지(ok)예요.", "guess": {"ask": "잘 끝난 결과의 isError 값은?", "choices": ["false", "true", "칸이 없어요"], "answer": ["false"]}}, {"title": "답", "add": [{"id": "r1a", "type": "arrow", "x": 380, "y": 196, "x2": 109, "y2": 196, "tone": "blue"}, {"id": "r1c", "type": "box", "x": 16, "y": 206, "w": 488, "h": 40, "label": "A-100: 배송 중 · 상품 5개 중 3개: 펜, 공책, 자", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "detail", "type": "text", "x": 24, "y": 366, "label": "isError false · 백엔드가 받은 키: svc-key-orders 하나", "size": 19}, {"id": "steps", "type": "text", "x": 24, "y": 404, "label": "처리기 단계: ① 입력 ✓ ② 권한 ✓ ③ 백엔드 ✓ ④ 자르기 ✓ ⑤ 감사 ✓", "tone": "gray", "size": 18}, {"id": "audit", "type": "text", "x": 24, "y": 436, "label": "감사 기록: u1 | get_order A-100 | ok", "tone": "gray", "size": 18}], "note": "결과가 호스트로 돌아가요. `isError` 값은 거짓(**false**)이에요. 백엔드가 본 열쇠는 서버의 키 하나뿐이고, 모델이 볼 건 다듬은 글 한 줄뿐이에요."}]}
```
:::

빨간 카드는 지금 하는 일, 파란 카드는 돌아오는 답이에요. 아래 두 줄은 처리기가 어디까지 왔는지와 감사 기록이에요.

"요청을 보내면 MCP 서버가 알아서 뒤로 넘겨 주나요?"의 답이 이 그림이에요. 알아서 넘어가는 건 없어요. 단계마다 사람이 쓴 코드가 돌아요. 그리고 2026-07-28 판에는 `initialize` 악수가 없어요. 요청마다 버전을 `_meta` 칸에 실어 보내고, 서버는 앞 요청을 기억하지 않아요.

찾기(`tools/list`)와 부르기(`tools/call`) 둘이면 되는 까닭, 이 메시지가 stdio나 HTTP POST에 실려 간다는 건 MCP 페이지에 있어요.

## 왜 이렇게 돼요?

1. 모델이 고를 수 있는 건 목록에 있는 도구 이름과 인자뿐이에요. 목록에 없는 이름이 오면 서버는 `-32602`(Unknown tool) 오류로 답해요. 그래서 백엔드에 `/export` 주소가 있어도, 도구로 만들지 않으면 에이전트는 닿을 수 없어요.
2. 사양은 서버가 모든 도구 입력을 검증하고, 접근을 통제하고, 호출 속도를 제한하고, 출력을 정리해야 한다고(MUST) 해요. 그 일을 할 자리가 처리기예요.
3. 사양은 MCP 서버가 클라이언트에게 받은 토큰을 업스트림 API에 넘기면 안 된다고(MUST NOT) 해요. 업스트림에는 따로 발급받은 별개의 토큰을 써요. 이유는 MCP 서버 만들기·인증·보안 페이지에 있어요.
4. 모델이 한 번에 읽을 수 있는 양은 한정돼 있어요. Anthropic의 도구 작성 글은 양이 많을 수 있는 응답에 쪽 나누기, 필터, 자르기를 알맞은 기본값과 함께 넣으라고 권해요. Claude Code는 도구 응답을 기본 25,000토큰으로 제한한다고 해요.
5. 사양은 모든 상호작용이 클라이언트에서 시작한다고 적어요. 서버가 요청(JSON-RPC 요청)을 먼저 보내면 안 돼요(MUST NOT). 서버는 답하는 쪽이에요.
6. 클라이언트와 모델이 아는 건 `tools/list` 요청으로 받은 이름과 입력 형식뿐이에요. 백엔드가 어떻게 생겼는지는 처리기만 알아요. 그래서 백엔드가 바뀌어도 계약이 그대로면 처리기만 고치면 돼요.

::: why
"도구마다 처리기를 둔다"와 "클라이언트는 계약만 안다", 이 두 가지가 합쳐져서 MCP 서버는 프록시가 아니라 백엔드를 가려 주는 어댑터가 돼요.
:::

그러면 서버는 에이전트에게 먼저 물을 수 없을까요? 먼저는 못 해요. 받은 요청의 **답으로** 물을 수는 있어요.

- **추가 정보 요청(Elicitation)**: 서버가 `tools/call` 요청에 `resultType: "input_required"` 결과로 답하고, 그 안에 사용자에게 물을 것을 적어요. 클라이언트는 사용자에게 묻고, 답을 붙여 같은 요청을 새 번호(`id`)로 다시 보내요. 이렇게 답할 수 있는 요청은 `tools/call`, `resources/read`, `prompts/get` 셋뿐이고, 클라이언트가 지원한다고 밝힌 기능만 요구할 수 있어요.
- **샘플링(Sampling)과 루트(Roots)**: 같은 길로 요구할 수는 있지만 2026-07-28 판에서 폐지 예정이 됐어요. 사양은 새 구현에 쓰지 말라고 해요.
- **알림(notification)**: 요청을 처리하는 동안 그 요청에 딸린 진행 알림을 보낼 수 있어요. 도구 목록이 바뀌었다는 알림(`notifications/tools/list_changed`)은 클라이언트가 `subscriptions/listen` 요청으로 구독했을 때만 보내요. 클라이언트가 청하지 않은 종류는 보내면 안 돼요.

예전 판(2025-11-25까지)에서는 서버가 클라이언트에게 요청을 직접 보냈어요. 2026-07-28 판이 그 방식을 없앴어요.

## 이럴 땐 조심해요

- **API 주소를 도구로 1:1 옮기지 마세요.** Anthropic의 글은 기존 API 엔드포인트를 그대로 감싸기만 한 도구를 흔한 실수로 꼽아요. 예를 들어 `list_users`, `list_events`, `create_event` 도구 셋 대신, 빈 시간을 찾아 일정을 잡는 `schedule_event` 도구 하나를 권해요.
- **설명은 모델이 읽는 글이에요.** 같은 글은 새로 온 팀원에게 설명하듯 쓰라고 해요. 인자 이름도 `user` 대신 `user_id` 식으로 헷갈리지 않게 지어요.
- **읽기와 쓰기를 나눠요.** 도구 주석(annotations)에 읽기 전용(`readOnlyHint`), 파괴적 변경(`destructiveHint`), 되풀이해도 같은 효과(`idempotentHint`) 표시가 있어요. 다만 사양은 이것들이 힌트일 뿐이고, 믿을 수 있는 서버가 준 게 아니면 믿지 말라고 해요. 민감한 작업은 사람에게 확인받고 부르게 해요(SHOULD).
- **쓰기 도구는 두 번 불릴 수 있어요.** 2026-07-28 판의 Streamable HTTP에서는 응답 스트림이 끊기면 하던 요청을 잃고, 클라이언트가 새 요청으로 다시 보내야 해요. 첫 요청이 이미 처리됐다면 취소가 두 번 돌겠죠. 쓰기 도구에 멱등 키(같은 요청의 재시도임을 알려 주는 고유한 값) 인자를 두는 건 사양이 아니라 흔한 설계 관행이에요. 멱등성·재시도·웹훅 페이지가 방법을 다뤄요.
- **실패는 두 길로 알려요.** 없는 도구나 깨진 요청은 JSON-RPC `error` 칸으로 알려요. 도구는 돌았는데 일이 실패하면(없는 주문, 틀린 입력 형식, API 장애) `isError: true` 결과로 알려요. 뒤쪽은 모델이 읽고 고쳐서 다시 시도할 수 있어요.
- **계약을 깨는 변경이 있어요.** 사양의 도구 정의에는 버전 칸이 없어요. 도구 이름을 바꾸거나 없애고, 필수 인자를 더하거나 이름을 바꾸면 그 도구를 쓰던 에이전트의 호출이 실패해요(제 추론이에요). 새 능력은 새 도구로 더해요. 클라이언트는 `tools/list` 응답의 `ttlMs` 시간이 지나 목록을 다시 받거나, 목록 변경 알림을 구독해서 새 도구를 알게 돼요.
- **백엔드 인증은 서버 자신의 몫이에요.** MCP 서버는 서비스 계정 같은 자기 자격 증명으로 백엔드를 불러요. 사양은 "별개의 토큰"이어야 한다는 데까지만 정해요. stdio 서버라면 사양은 자격 증명을 환경에서 받으라고 해요. 백엔드가 "어느 사용자를 위한 호출인지"까지 알아야 하면, 받은 토큰을 넘기는 대신 토큰 교환으로 백엔드 전용 토큰을 받아요. 백엔드가 MCP 서버에서 오는 길만 받게 네트워크를 좁히는 것도 흔한 관행이에요. 서비스 계정과 자격증명, 토큰 교환과 대리 호출 페이지가 이어서 다뤄요.
- **결과에 개인정보가 섞일 수 있어요.** 처리기에서 칸을 빼는 게 첫 방어예요. 글 속에 섞인 개인정보는 개인정보 가리기 페이지의 방법으로 걸러요.

장난감으로 돌려 봐요. 메시지 모양만 흉내 낸 것이고 SDK가 아니에요. 문 앞의 토큰 검사는 통과했다고 치고, 호출자(`caller`)의 이름과 스코프만 받아요.

```python
import json, re

KEY = "svc-key-orders"                    # MCP 서버 자신의 키. 호출자의 토큰이 아니에요
DB = {"A-100": ("배송 중", "010-1234-5678", ["펜", "공책", "자", "풀", "가위"]),
      "A-101": ("배송 완료", "010-9876-5432", ["컵"])}
SEEN, AUDIT = [], []                      # 백엔드가 받은 키 / 감사 기록


def backend_v1(key, path):                # 사내 주문 API (장난감)
    SEEN.append(key)
    if key != KEY:
        return 401, {}
    if path == "/export":                 # 전체 내보내기. 도구로는 열어 두지 않은 길
        return 200, {"orders": sorted(DB)}
    row = DB.get(path.rsplit("/", 1)[1])
    if row is None:
        return 404, {}
    return 200, {"status": row[0], "phone": row[1], "items": row[2]}


def backend_v2(key, path):                # 바뀐 API: status 칸이 state 칸(코드값)으로
    code, rec = backend_v1(key, path)
    if "status" in rec:
        rec["state"] = {"배송 중": "IN_TRANSIT", "배송 완료": "DELIVERED"}[rec.pop("status")]
    return code, rec


class ToolError(Exception):               # 모델이 읽고 고칠 수 있는 실패
    pass


def fetch(order_id):                      # ③ 서버 자신의 키로 백엔드를 불러요
    code, rec = API(KEY, "/orders/" + order_id)
    if code != 200:
        raise ToolError("없는 주문이에요: " + order_id)
    return rec


def shape(order_id, status, items):       # ④ 다듬고 자르기: 전화번호는 빼고 상품은 3개까지
    return f"{order_id}: {status} · 상품 {len(items)}개 중 {len(items[:3])}개: {', '.join(items[:3])}"


def get_order_v1(order_id):               # 처리기: 사람이 쓴 함수예요
    rec = fetch(order_id)
    return shape(order_id, rec["status"], rec["items"])


def get_order_v2(order_id):               # 고친 처리기: 바뀐 칸을 읽어 예전 말로 되돌려요
    rec = fetch(order_id)
    return shape(order_id, {"IN_TRANSIT": "배송 중", "DELIVERED": "배송 완료"}[rec["state"]], rec["items"])


TOOLS = {"get_order": {
    "description": "주문 번호로 배송 상태와 상품 앞 3개를 알려줘요. 읽기만 해요.",
    "inputSchema": {"type": "object", "required": ["order_id"], "additionalProperties": False,
                    "properties": {"order_id": {"type": "string", "pattern": "^A-[0-9]{3}$"}}},
    "scope": "orders:read", "handler": get_order_v1}}


def tools_call(caller, name, args):       # caller: 문 앞 토큰 검사를 통과한 호출자
    def end(outcome, answer):             # ⑤ 감사 기록을 남기고 답해요
        AUDIT.append(" | ".join([caller["sub"], " ".join([name, *map(str, args.values())]), outcome]))
        return answer

    def result(text, is_error):
        return {"resultType": "complete", "content": [{"type": "text", "text": text}], "isError": is_error}

    tool = TOOLS.get(name)
    if tool is None:                      # 등록된 처리기가 없으면 끝. 뒤로 넘기지 않아요
        return end("unknown tool", {"error": {"code": -32602, "message": "Unknown tool: " + name}})
    props = tool["inputSchema"]["properties"]          # ① 입력 검사 (진짜는 JSON Schema 검사기를 써요)
    if set(args) != set(props) or not all(re.fullmatch(props[k]["pattern"], str(v)) for k, v in args.items()):
        return end("bad input", result("order_id는 A-100 같은 꼴이어야 해요", True))
    if tool["scope"] not in caller["scope"].split():   # ② 권한 검사 (HTTP 403으로 나가요)
        return end("403", {"http": 403, "error": "insufficient_scope", "scope": tool["scope"]})
    try:
        return end("ok", result(tool["handler"](**args), False))
    except ToolError as e:
        return end("tool error", result(str(e), True))
    except Exception as e:                # 예상 못 한 실패: 자세한 건 서버 기록에만 남겨요
        return end("crash " + type(e).__name__, result("도구 안에서 오류가 났어요", True))


U1 = {"sub": "u1", "scope": "orders:read"}
call = lambda order_id: tools_call(U1, "get_order", {"order_id": order_id})
text = lambda r: r["content"][0]["text"]


def contract_test():                      # 계약만 봐요. 백엔드가 어떻게 생겼는지는 안 봐요
    r, miss = call("A-100"), call("A-999")
    checks = {"필수 인자": TOOLS["get_order"]["inputSchema"]["required"] == ["order_id"],
              "A-100 결과": text(r) == "A-100: 배송 중 · 상품 5개 중 3개: 펜, 공책, 자" and not r["isError"],
              "없는 주문": text(miss) == "없는 주문이에요: A-999" and miss["isError"]}
    return " ".join(("✓ " if ok else "✗ ") + name for name, ok in checks.items())


API = backend_v1
first = call("A-100")
print("정상 호출 →", json.dumps(first, ensure_ascii=False))
print("백엔드 원본 칸", sorted(API(KEY, "/orders/A-100")[1]), "→ 결과에 전화번호:", "010" in text(first))
print("이상한 입력 →", text(call("A-100; DROP TABLE")))
print("스코프 없음 →", tools_call({"sub": "u2", "scope": ""}, "get_order", {"order_id": "A-100"}))
print("없는 도구 →", tools_call(U1, "export", {})["error"])
print("백엔드가 받은 키:", sorted(set(SEEN)))
print("감사 기록:", AUDIT)
print("v1 백엔드 + v1 처리기:", contract_test())
API = backend_v2
print("v2 백엔드 + v1 처리기:", contract_test(), "/", AUDIT[-2])
TOOLS["get_order"]["handler"] = get_order_v2
print("v2 백엔드 + v2 처리기:", contract_test())
print("도구 출력이 처음과 같아요:", call("A-100") == first)
```

실행 결과

```text
정상 호출 → {"resultType": "complete", "content": [{"type": "text", "text": "A-100: 배송 중 · 상품 5개 중 3개: 펜, 공책, 자"}], "isError": false}
백엔드 원본 칸 ['items', 'phone', 'status'] → 결과에 전화번호: False
이상한 입력 → order_id는 A-100 같은 꼴이어야 해요
스코프 없음 → {'http': 403, 'error': 'insufficient_scope', 'scope': 'orders:read'}
없는 도구 → {'code': -32602, 'message': 'Unknown tool: export'}
백엔드가 받은 키: ['svc-key-orders']
감사 기록: ['u1 | get_order A-100 | ok', 'u1 | get_order A-100; DROP TABLE | bad input', 'u2 | get_order A-100 | 403', 'u1 | export | unknown tool']
v1 백엔드 + v1 처리기: ✓ 필수 인자 ✓ A-100 결과 ✓ 없는 주문
v2 백엔드 + v1 처리기: ✓ 필수 인자 ✗ A-100 결과 ✓ 없는 주문 / u1 | get_order A-100 | crash KeyError
v2 백엔드 + v2 처리기: ✓ 필수 인자 ✓ A-100 결과 ✓ 없는 주문
도구 출력이 처음과 같아요: True
```

읽는 법이에요. 백엔드 원본에는 `phone` 칸이 있지만 도구 결과에는 없어요. `export` 도구는 등록한 적이 없어서, 백엔드에 `/export` 주소가 있어도 닿지 못해요. 백엔드가 받은 키는 서버 자신의 키 하나뿐이에요. 백엔드가 v2로 바뀌자 옛 처리기는 `KeyError` 오류로 넘어지고 계약 테스트가 그걸 잡아요. 처리기만 고치니 도구 출력은 처음과 글자 하나 다르지 않아요. 에이전트 쪽은 아무것도 고치지 않았어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**리버스 프록시**

주소 규칙에 맞는 요청이면 무엇이든 뒤로 넘겨요. 백엔드에 새 주소가 생기면 바로 밖에서 닿아요. 응답도 대개 그대로 돌려줘요. 백엔드의 칸 이름이 바뀌면 부르는 쪽이 고쳐야 해요.
:::
::: col
**MCP 서버(처리기)**

등록된 도구 이름만 받아요. 도구마다 사람이 쓴 처리기가 입력을 검사하고, 자기 키로 백엔드를 부르고, 결과를 골라 담아요. 백엔드의 칸 이름이 바뀌면 처리기만 고쳐요.
:::
::::

(나)의 얇은 MCP 서버는 어댑터 패턴 그대로예요. 부르는 쪽(에이전트)이 기대하는 모양은 도구 계약이고, 모양이 안 맞는 쪽은 기존 API예요. 어댑터 패턴과 포트·어댑터 구조 페이지가 이 구조를 다뤄요.

MCP 서버가 여럿으로 늘면 그 앞에 게이트웨이를 하나 더 세우기도 해요. 게이트웨이는 인증과 기록 같은 공통 일을 맡고, 도구마다 다른 일은 여전히 처리기가 해요. AI·MCP 게이트웨이와 운영 정책 페이지에서 이어져요.

## 스스로 확인해 봐요

::: check
에이전트 앱, 주문 API 앞의 얇은 서버, 주문 API. 이 셋 중 MCP 클라이언트는 어디에 있고 MCP 서버는 어느 것일까요? 도구 함수를 에이전트 앱 안에 두면 무엇이라고 부를까요?

클라이언트는 에이전트 앱(호스트) 안에 있어요. MCP 서버는 주문 API 앞의 얇은 서버예요. 주문 API는 MCP를 모르는 업스트림 API예요. 도구 함수를 앱 안에 두면 MCP가 아니라 도구 호출이에요.
:::

::: check
주문 API가 `status` 칸을 `state` 칸으로 바꿨어요. 에이전트, MCP 서버의 도구 계약, 처리기 중에서 무엇을 고쳐야 할까요? 반대로 도구 이름(`get_order`)을 다른 이름(`lookup_order`)으로 바꾸면 어떻게 될까요?

처리기만 고쳐요. 처리기가 새 칸을 읽어 예전과 같은 결과 글을 만들면 계약이 그대로라 에이전트는 달라진 걸 몰라요. 도구 이름을 바꾸는 건 계약을 깨는 변경이에요. 옛 이름으로 부르던 호출은 Unknown tool 오류를 받아요.
:::

::: check
MCP 서버가 일을 하다가 사용자에게 "정말 취소할까요?"라고 묻고 싶어요. 2026-07-28 판에서 서버는 어떻게 해야 할까요? 내 말로 설명해 보세요.

서버는 요청을 먼저 보낼 수 없어요. 받은 `tools/call` 요청에 `input_required` 결과로 답하면서 물을 것을 담아요. 클라이언트가 사용자에게 묻고, 답을 붙여 같은 요청을 새 번호(`id`)로 다시 보내요. 클라이언트가 추가 정보 요청 기능을 지원한다고 밝혔을 때만 쓸 수 있어요.
:::

::: check
안 보고 다시 적어 보기: `tools/call` 요청 하나가 들어와서 답이 나갈 때까지 처리기 쪽에서 거치는 단계를 순서대로 적어 보세요.

등록된 처리기 찾기 → ① 입력 검사 → ② 권한 검사 → ③ 서버 자신의 키로 백엔드 호출 → ④ 결과 다듬고 자르기 → ⑤ 감사 기록 → 답.
:::
