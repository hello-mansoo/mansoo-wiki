---
{
  "title": "AI·MCP 게이트웨이와 운영 정책",
  "titleEn": "AI and MCP Gateways: Operating Policies",
  "summary": "모델과 도구로 가는 모든 요청을 한 문에서 확인하고, 세고, 가려 적는 방법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["gateway","llm","mcp","security","governance"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-22",
  "links": [
    {"to":"ai-llm/mcp-auth-security","kind":"builds_on","reason":"MCP 서버의 인증과 토큰 규칙을 알아야, MCP 게이트웨이가 왜 토큰을 그대로 넘기지 않고 사람별 도구 권한을 따로 매기는지 이해돼요."},
    {"to":"cs/http","kind":"builds_on","reason":"AI 게이트웨이는 HTTP 요청을 받아 상태 코드로 답하는 중계 서버라서, 401·403·429·503 같은 HTTP 상태 코드가 곧 게이트웨이의 판단 결과예요."},
    {"to":"cs/authn-authz","kind":"builds_on","reason":"게이트웨이의 첫 질문 '누구예요?'는 인증이고 '이 모델을 써도 돼요?'는 인가라서, 401과 403이 갈리는 이유가 인증·인가의 구분과 같아요."},
    {"to":"ai-llm/mcp","kind":"builds_on","reason":"MCP가 에이전트와 도구 서버를 잇는 규격이라서, MCP 게이트웨이는 그 연결 사이에 서서 등록된 서버만 열고 호출마다 기록해요."},
    {"to":"ai-llm/enterprise-agents","kind":"applies","reason":"기업이 직원마다 에이전트를 줄 때 모든 요청이 지나는 한 문이 바로 AI·MCP 게이트웨이라서, 팀별 한도와 기록 정책이 1인 1에이전트의 비용과 사고 대응을 떠받쳐요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"CDN이 원 서버 앞에서 같은 응답을 캐시해 주듯, AI 게이트웨이도 모델 회사 앞에서 같거나 비슷한 질문의 답을 캐시해 비용과 지연을 줄여요."}
  ],
  "sources": [
    {"title":"API gateways — Azure Architecture Center (updated 2026-01-24)","url":"https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Cloudflare AI Gateway — overview","url":"https://developers.cloudflare.com/ai-gateway/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-22"},
    {"title":"Cloudflare AI Gateway — features","url":"https://developers.cloudflare.com/ai-gateway/features/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-22"},
    {"title":"Kong AI Gateway","url":"https://developer.konghq.com/ai-gateway/","publisher":"Kong","kind":"official","accessed":"2026-12-22"},
    {"title":"LiteLLM AI Gateway (proxy server)","url":"https://docs.litellm.ai/docs/simple_proxy","publisher":"LiteLLM","kind":"official","accessed":"2026-12-22"},
    {"title":"Agent Router (formerly Envoy AI Gateway)","url":"https://theagentrouter.ai/","publisher":"Agentic AI Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"AI gateway capabilities in Azure API Management (updated 2026-06-25)","url":"https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Amazon Bedrock AgentCore Gateway","url":"https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"What is Amazon Bedrock AgentCore? (Policy, Registry)","url":"https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"Docker MCP Gateway","url":"https://docs.docker.com/ai/mcp-gateway/","publisher":"Docker","kind":"official","accessed":"2026-12-22"},
    {"title":"Google Cloud Next 2026 wrap-up (2026-04-25): Agent Identity, Agent Gateway, Agent Registry","url":"https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up","publisher":"Google Cloud","kind":"official","accessed":"2026-12-22"},
    {"title":"Agent Platform overview (Agent Gateway, Agent Identity)","url":"https://docs.cloud.google.com/agent-builder/overview","publisher":"Google Cloud","kind":"official","accessed":"2026-12-22"},
    {"title":"Model Context Protocol specification 2026-07-28 — Authorization (Token Handling)","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"Model Context Protocol specification 2026-07-28 — Security Best Practices (Token Passthrough, Local MCP Server Compromise)","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP Top 10 for LLM Applications 2025","url":"https://genai.owasp.org/llm-top-10/","publisher":"OWASP Gen AI Security Project","kind":"official","accessed":"2026-12-22"},
    {"title":"LLM06:2025 Excessive Agency","url":"https://genai.owasp.org/llmrisk/llm062025-excessive-agency/","publisher":"OWASP Gen AI Security Project","kind":"official","accessed":"2026-12-22"},
    {"title":"Microsoft Agent 365 overview","url":"https://learn.microsoft.com/en-us/microsoft-agent-365/overview","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

회사 안 열 개 팀이 저마다 모델 회사의 API 키를 코드에 넣어 쓰고, 직원들은 각자 마음에 드는 MCP 서버를 깔아 쓴다고 해 볼게요. 무슨 일이 생길까요?

- 키가 코드, 노트북, 메신저 곳곳에 퍼져요. 하나만 새도 누가 얼마나 썼는지 알 수 없어요.
- 팀마다 얼마 썼는지는 월말 청구서가 와야 알아요.
- 모델 회사 하나가 멈추면, 그 회사만 부르던 앱이 다 같이 멈춰요.
- 누가 고객 전화번호를 프롬프트에 넣었는지 아무 기록이 없어요.
- 회사가 모르는 MCP 서버가 사내 데이터와 직원 권한에 닿아요.

해결책은 의외로 오래된 생각이에요. **모든 요청이 반드시 지나는 문을 하나 두는 거죠.** 그 문에서 누구인지 확인하고, 허용된 곳으로만 보내고, 양을 세고, 기록을 남겨요. 기업의 1인 1에이전트 페이지에서 "모든 요청이 한 문을 지난다"고 했던 바로 그 문이에요.

## 이름부터 알고 가요

- **API 게이트웨이(API gateway)**: 클라이언트와 여러 서비스 사이에 선 중앙 진입점이에요. Microsoft의 Azure 아키텍처 센터는 이걸 리버스 프록시처럼 요청을 알맞은 서비스로 보내고, 인증, TLS 종료, 속도 제한 같은 공통 일을 대신 맡는 것으로 설명해요.
- **리버스 프록시(reverse proxy)**: 서버들 앞에 서서 요청을 대신 받아 뒤로 넘겨주는 중계 서버예요.
- **AI 게이트웨이(AI gateway)**: 여러 모델 회사 앞에 선 엔드포인트 하나예요. LLM 게이트웨이라고도 불러요. 모델 회사 키를 서버 쪽에만 두고, 보낼 곳을 고르고, 팀별 한도를 세고, 기록을 남겨요.
- **MCP 게이트웨이(MCP gateway)**: 승인된 MCP 서버를 한곳에 등록하고, 사용자를 인증하고, 사람마다 쓸 수 있는 도구를 정해 걸러 보여 주고, 도구 호출을 모두 기록하는 문이에요.
- **토큰(token)**: 이 페이지에는 뜻이 둘이라 조심해요. 하나는 언어 모델이 글을 자르는 조각이자 비용 단위(LLM 토큰)이고, 다른 하나는 "이 사람이 이 서버를 써도 된다"는 출입증(액세스 토큰, access token)이에요.
- **속도 제한(rate limit)·할당량(quota)·예산(budget)**: 시간당 요청이나 토큰 수의 상한, 기간 전체의 상한, 돈으로 정한 상한이에요.
- **폴백(fallback)**: 첫 번째 보낼 곳이 실패하면 정해 둔 다음 곳으로 보내는 일이에요.
- **개인 식별 정보(Personally Identifiable Information, PII)와 가리기(redaction)**: 메일 주소, 전화번호처럼 사람을 알아볼 수 있는 정보를 `[메일]`, `[전화]` 같은 자리 표시로 바꾸는 일이에요.
- **가드레일(guardrail)**: 오가는 글을 검사해 해로운 내용이나 주입 시도를 막는 규칙이에요.

비유하면 **회사 대표 전화 교환대**예요. 밖으로 거는 전화는 모두 교환원을 거쳐요. 교환원은 누가 거는지 확인하고, 허용된 곳에만 이어 주고, 부서별로 통화 시간을 달아 두고, 통화 기록을 남겨요. 상대 회사의 직통 번호(키)는 교환대만 알고 있죠. 한쪽 회선이 끊기면 같은 회사의 다른 번호로 이어 주는 것까지 교환원 몫이에요.

## 처음엔 이렇게 생겼어요

가상의 회사가 AI 게이트웨이 하나를 세웠어요. 앱은 모델 회사 키 대신 **팀 키**만 가지고 있어요.

| 팀 키 | 팀 | 쓸 수 있는 모델 별명 | 하루 한도 |
|---|---|---|---|
| `key-sales` | 영업 | `small`, `large` | 1,000 토큰 |
| `key-intern` | 인턴 | `small` | 300 토큰 |

- 작은 모델 별명(`small`)으로 온 요청은 모델 회사 alpha로 보내고, alpha가 멈춰 있으면 beta로 보내요. 큰 모델 별명(`large`)은 alpha로만 보내요.
- alpha와 beta의 진짜 키는 게이트웨이 금고에만 있어요. 이 예의 키는 모두 가짜예요.
- 기록에는 메일 주소와 전화번호를 가려서 적어요.
- 처음에는 alpha와 beta가 모두 켜져 있고, 두 팀 모두 0 토큰을 썼어요.

여기에 요청 여섯 개가 차례로 들어와요. 네 번째 요청 직전에 alpha가 멈춰요.

## 한 칸씩 따라가 봐요

규칙은 이래요. **요청마다 ① 누구인지(팀 키) ② 허용된 모델인지 ③ 한도가 남았는지 ④ 어느 모델 회사로 보낼지(켜진 곳을 정해 둔 순서대로)를 차례로 따지고, 처음 나온 "아니요"에서 멈춰요. 기록은 결과와 상관없이 한 줄 남기되, 개인 정보는 가려요.**

::: sketch
```json
{"caption": "AI 게이트웨이가 요청 여섯 개를 ① 누구 ② 모델 ③ 한도 ④ 보낼 곳 순서로 따지고, 기록은 가려서 남겨요", "kind": "frames", "width": 900, "height": 600, "frames": [{"title": "처음", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "영업 팀 앱", "size": 19}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "mute"}, {"id": "app_key-intern", "type": "box", "x": 20, "y": 112, "w": 170, "h": 56, "label": "인턴 팀 앱", "size": 19}, {"id": "ar_key-intern", "type": "arrow", "x": 190, "y": 140, "x2": 230, "y2": 140, "tone": "mute"}, {"id": "app_key-guest", "type": "box", "x": 20, "y": 184, "w": 170, "h": 56, "label": "키 없는 앱", "size": 19}, {"id": "ar_key-guest", "type": "arrow", "x": 190, "y": 212, "x2": 230, "y2": 212, "tone": "mute"}, {"id": "gw", "type": "box", "x": 230, "y": 24, "w": 400, "h": 248}, {"id": "gwt", "type": "text", "x": 246, "y": 52, "label": "게이트웨이 (교환대)", "size": 20}, {"id": "vault", "type": "text", "x": 246, "y": 250, "label": "금고: alpha·beta 진짜 키 (앱은 몰라요)", "size": 18, "tone": "mute"}, {"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · 켜짐", "size": 19}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "mute"}, {"id": "pv_beta", "type": "box", "x": 680, "y": 160, "w": 200, "h": 64, "label": "beta · 켜짐", "size": 19}, {"id": "ag_beta", "type": "arrow", "x": 630, "y": 192, "x2": 680, "y2": 192, "tone": "mute"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① 누구?", "size": 19}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② 모델 허용?", "size": 19}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ 한도?", "size": 19}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ 보낼 곳?", "size": 19}, {"id": "q4", "type": "text", "x": 246, "y": 212, "label": "⑤ 기록 → 메일·전화 가림", "size": 19, "tone": "mute"}, {"id": "mh", "type": "text", "x": 660, "y": 300, "label": "쓴 토큰 / 한도", "size": 18, "tone": "mute"}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "영업 0/1000", "size": 19}, {"id": "m_key-intern", "type": "text", "x": 660, "y": 360, "label": "인턴 0/300", "size": 19}, {"id": "lh", "type": "text", "x": 30, "y": 392, "label": "기록 (아직 없음)", "size": 18, "tone": "mute"}], "note": "앱은 **팀 키**만 들고 있고, 모델 회사 alpha·beta의 진짜 키는 게이트웨이 금고에만 있어요. 영업 팀은 하루 1,000 토큰, 인턴 팀은 300 토큰까지 써요. 지금은 둘 다 0이에요.", "guess": {"ask": "영업 팀이 small로 400토큰을 보내면?", "choices": ["200, alpha로", "200, beta로", "429"], "answer": ["200, alpha로"]}}, {"title": "영업 · small", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "영업 팀 앱", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "red"}, {"id": "gw", "type": "box", "x": 230, "y": 24, "w": 400, "h": 248, "tone": "red"}, {"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · 켜짐", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "blue"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① 누구? → 영업 팀", "size": 19, "tone": "blue"}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② 모델 허용? small → 예", "size": 19, "tone": "blue"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ 한도? 0+400≤1000 → 예", "size": 19, "tone": "blue"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ 보낼 곳? alpha 켜짐 → alpha", "size": 19, "tone": "blue"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "영업 → small · 400 토큰", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "프롬프트: “고객 A 계약 요약”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "영업 400/1000", "size": 19, "tone": "red"}, {"id": "lh", "type": "text", "x": 30, "y": 392, "label": "기록 (가려서 남겨요)", "size": 18, "tone": "mute"}, {"id": "log0", "type": "text", "x": 30, "y": 422, "label": "200 영업 small: 보낸 곳 alpha | 고객 A 계약 요약", "size": 18, "tone": "red"}], "note": "영업 팀이 작은 모델(`small`)로 400 토큰을 보내요. 영업 팀 키가 맞고, 이 모델은 허용돼 있고, 합(0+400)이 한도(1000)를 넘지 않아요. 첫 순서인 모델 회사(**alpha**)가 켜져 있어서 그리로 보내요. 성공했으니 쓴 토큰이 400이 돼요.", "guess": {"ask": "인턴 팀이 large를 부르면?", "choices": ["200", "403", "429"], "answer": ["403"]}}, {"title": "인턴 · large", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "영업 팀 앱", "size": 19}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "mute"}, {"id": "app_key-intern", "type": "box", "x": 20, "y": 112, "w": 170, "h": 56, "label": "인턴 팀 앱", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ar_key-intern", "type": "arrow", "x": 190, "y": 140, "x2": 230, "y2": 140, "tone": "red"}, {"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · 켜짐", "size": 19}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "mute"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① 누구? → 인턴 팀", "size": 19, "tone": "blue"}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② 모델 허용? large → 아니요, 403", "size": 19, "tone": "red"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ 거기까지 안 가요", "size": 19, "tone": "mute"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ 거기까지 안 가요", "size": 19, "tone": "mute"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "인턴 → large · 100 토큰", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "프롬프트: “보고서 다듬기”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "영업 400/1000", "size": 19}, {"id": "log0", "type": "text", "x": 30, "y": 422, "label": "200 영업 small: 보낸 곳 alpha | 고객 A 계약 요약", "size": 18}, {"id": "log1", "type": "text", "x": 30, "y": 450, "label": "403 인턴 large: 허용 안 된 모델 large | 보고서 다듬기", "size": 18, "tone": "red"}], "note": "인턴 팀이 큰 모델(`large`)을 불러요. 인턴 팀 키는 맞지만 이 모델은 ==인턴 팀 허용 목록에 없어요==. ②에서 멈춰 **403**이에요. 모델 회사로 가지 않았으니 돈도 안 들고, 쓴 토큰도 그대로예요.", "guess": {"ask": "메일 주소가 든 요청은 기록에 어떻게 남을까요?", "choices": ["원문 그대로", "가려서", "안 남아요"], "answer": ["가려서"]}}, {"title": "개인 정보가 든 요청", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "영업 팀 앱", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "red"}, {"id": "app_key-intern", "type": "box", "x": 20, "y": 112, "w": 170, "h": 56, "label": "인턴 팀 앱", "size": 19}, {"id": "ar_key-intern", "type": "arrow", "x": 190, "y": 140, "x2": 230, "y2": 140, "tone": "mute"}, {"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · 켜짐", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "blue"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① 누구? → 영업 팀", "size": 19, "tone": "blue"}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② 모델 허용? small → 예", "size": 19, "tone": "blue"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ 한도? 400+300≤1000 → 예", "size": 19, "tone": "blue"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ 보낼 곳? alpha 켜짐 → alpha", "size": 19, "tone": "blue"}, {"id": "q4", "type": "text", "x": 246, "y": 212, "label": "⑤ 기록 → 메일·전화 가림", "size": 19, "tone": "red"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "영업 → small · 300 토큰", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "프롬프트: “minji@example.com, 010-1234-5678로 회신”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "영업 700/1000", "size": 19, "tone": "red"}, {"id": "log1", "type": "text", "x": 30, "y": 450, "label": "403 인턴 large: 허용 안 된 모델 large | 보고서 다듬기", "size": 18}, {"id": "log2", "type": "text", "x": 30, "y": 478, "label": "200 영업 small: 보낸 곳 alpha | [메일], [전화]로 회신", "size": 18, "tone": "red"}], "note": "영업 팀 요청에 메일 주소와 전화번호가 들어 있어요. 통과해서 모델 회사(**alpha**)로 가고, 쓴 토큰은 700이 돼요. 기록에는 ==[메일], [전화]로 가린 글==만 남아요. 이 예는 기록만 가리고, 모델 회사에는 원문이 가요.", "guess": {"ask": "alpha가 멈춘 뒤 영업 팀의 small 요청은?", "choices": ["503", "beta로 200", "alpha로 200"], "answer": ["beta로 200"]}}, {"title": "alpha 멈춤 → beta", "add": [{"id": "pv_alpha", "type": "box", "x": 680, "y": 50, "w": 200, "h": 64, "label": "alpha · 멈춤", "size": 19, "tone": "mute"}, {"id": "ag_alpha", "type": "arrow", "x": 630, "y": 82, "x2": 680, "y2": 82, "tone": "mute"}, {"id": "pv_beta", "type": "box", "x": 680, "y": 160, "w": 200, "h": 64, "label": "beta · 켜짐", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "ag_beta", "type": "arrow", "x": 630, "y": 192, "x2": 680, "y2": 192, "tone": "blue"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ 한도? 700+200≤1000 → 예", "size": 19, "tone": "blue"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ 보낼 곳? alpha 멈춤 → beta", "size": 19, "tone": "blue"}, {"id": "q4", "type": "text", "x": 246, "y": 212, "label": "⑤ 기록 → 메일·전화 가림", "size": 19, "tone": "mute"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "영업 → small · 200 토큰", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "프롬프트: “회의록 정리”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "영업 900/1000", "size": 19, "tone": "red"}, {"id": "log2", "type": "text", "x": 30, "y": 478, "label": "200 영업 small: 보낸 곳 alpha | [메일], [전화]로 회신", "size": 18}, {"id": "log3", "type": "text", "x": 30, "y": 506, "label": "200 영업 small: 보낸 곳 beta | 회의록 정리", "size": 18, "tone": "red"}], "note": "alpha가 멈췄어요. 영업 팀이 다시 작은 모델(`small`)을 불러요. ①~③은 통과하고, ④에서 alpha가 멈춘 걸 보고 정해 둔 다음 순서인 모델 회사(**beta**)로 보내요. 앱 코드는 하나도 안 바뀌었어요. 쓴 토큰은 900이에요.", "guess": {"ask": "영업 팀이 small로 200토큰을 또 보내면?", "choices": ["200", "429", "503"], "answer": ["429"]}}, {"title": "한도 초과", "add": [{"id": "pv_beta", "type": "box", "x": 680, "y": 160, "w": 200, "h": 64, "label": "beta · 켜짐", "size": 19}, {"id": "ag_beta", "type": "arrow", "x": 630, "y": 192, "x2": 680, "y2": 192, "tone": "mute"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ 한도? 900+200>1000 → 429", "size": 19, "tone": "red"}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ 거기까지 안 가요", "size": 19, "tone": "mute"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "프롬프트: “분기 전망”", "size": 18}, {"id": "m_key-sales", "type": "text", "x": 660, "y": 330, "label": "영업 900/1000", "size": 19}, {"id": "log3", "type": "text", "x": 30, "y": 506, "label": "200 영업 small: 보낸 곳 beta | 회의록 정리", "size": 18}, {"id": "log4", "type": "text", "x": 30, "y": 534, "label": "429 영업 small: 한도 초과 900+200>1000 | 분기 전망", "size": 18, "tone": "red"}], "note": "영업 팀이 작은 모델(`small`)로 200 토큰을 또 보내요. 합(900+200=1100)이 한도(1000)를 넘어요. ③에서 멈춰 **429**예요. 모델 회사에 보내기 전에 막아서 돈이 안 나가요.", "guess": {"ask": "팀 키 없이 부르면?", "choices": ["401", "403", "429"], "answer": ["401"]}}, {"title": "키 없는 앱", "add": [{"id": "app_key-sales", "type": "box", "x": 20, "y": 40, "w": 170, "h": 56, "label": "영업 팀 앱", "size": 19}, {"id": "ar_key-sales", "type": "arrow", "x": 190, "y": 68, "x2": 230, "y2": 68, "tone": "mute"}, {"id": "app_key-guest", "type": "box", "x": 20, "y": 184, "w": 170, "h": 56, "label": "키 없는 앱", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "ar_key-guest", "type": "arrow", "x": 190, "y": 212, "x2": 230, "y2": 212, "tone": "red"}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① 누구? 모르는 키 → 401", "size": 19, "tone": "red"}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② 거기까지 안 가요", "size": 19, "tone": "mute"}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ 거기까지 안 가요", "size": 19, "tone": "mute"}, {"id": "card", "type": "box", "x": 20, "y": 290, "w": 610, "h": 44, "label": "키 없음 → small · 10 토큰", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "prompt", "type": "text", "x": 30, "y": 354, "label": "프롬프트: “안녕”", "size": 18}, {"id": "log4", "type": "text", "x": 30, "y": 534, "label": "429 영업 small: 한도 초과 900+200>1000 | 분기 전망", "size": 18}, {"id": "log5", "type": "text", "x": 30, "y": 562, "label": "401 ? small: 누구인지 몰라요 | 안녕", "size": 18, "tone": "red"}], "note": "팀 키가 없는 앱이 불러요. ①에서 누구인지 모르니 **401**이에요. 나머지 질문은 따지지도 않아요. 그래도 기록에는 한 줄 남아요."}, {"title": "정리", "remove": ["card", "prompt"], "add": [{"id": "app_key-guest", "type": "box", "x": 20, "y": 184, "w": 170, "h": 56, "label": "키 없는 앱", "size": 19}, {"id": "ar_key-guest", "type": "arrow", "x": 190, "y": 212, "x2": 230, "y2": 212, "tone": "mute"}, {"id": "gw", "type": "box", "x": 230, "y": 24, "w": 400, "h": 248}, {"id": "q0", "type": "text", "x": 246, "y": 84, "label": "① 누구?", "size": 19}, {"id": "q1", "type": "text", "x": 246, "y": 116, "label": "② 모델 허용?", "size": 19}, {"id": "q2", "type": "text", "x": 246, "y": 148, "label": "③ 한도?", "size": 19}, {"id": "q3", "type": "text", "x": 246, "y": 180, "label": "④ 보낼 곳?", "size": 19}, {"id": "sum0", "type": "text", "x": 30, "y": 304, "label": "막힌 곳: ① 401 · ② 403 · ③ 429", "size": 20, "tone": "blue"}, {"id": "sum1", "type": "text", "x": 30, "y": 338, "label": "alpha가 멈춰도 small은 beta로 200", "size": 20, "tone": "blue"}, {"id": "log5", "type": "text", "x": 30, "y": 562, "label": "401 ? small: 누구인지 몰라요 | 안녕", "size": 18}], "note": "요청 여섯 개가 기록 여섯 줄이 됐어요. 200이 셋, 막힌 것이 셋(403, 429, 401)이에요. 영업 팀은 900/1000, 인턴 팀은 0/300을 썼어요. 실패한 요청은 ==한도에서 빼지 않았어요==."}]}
```
:::

빨간 상자는 지금 일하는 곳, 파란 글씨는 통과, 빨간 글씨는 막힌 곳이에요. 오른쪽 아래 숫자는 팀별로 쓴 토큰과 한도예요. 아래 기록 줄은 밑의 코드가 실제로 찍은 줄과 같아요.

## 왜 이렇게 돼요?

1. **공통 일은 한곳에서 해요.** 인증, 속도 제한, 기록을 서비스마다 따로 만들면 하나쯤은 꼭 빠져요. Azure 아키텍처 센터는 이렇게 공통 일을 게이트웨이로 옮기는 방식을 게이트웨이 오프로딩(gateway offloading)이라고 불러요.
2. **진짜 키는 게이트웨이만 가져요.** 앱이 가진 건 팀 키뿐이라, 팀 키가 새면 그 키만 끊으면 돼요. Cloudflare는 모델 회사 키를 암호화해 보관하는 BYOK(Bring Your Own Keys) 기능을, Azure API Management는 관리 ID(managed identity)로 키 없이 인증하는 방법을 문서에 적어요.
3. **한도는 토큰으로 세요.** 비용은 요청 수가 아니라 토큰 수에 따라 늘어요. Azure API Management의 `llm-token-limit` 정책은 분당 토큰이나 기간별 토큰 할당량을 소비자마다 걸고, LiteLLM은 가상 키마다 모델, 예산, 속도 제한을 둬요.
4. **값싼 질문부터, 실패는 돈을 안 받아요.** 누구인지 모르면 나머지를 따질 수 없어요. 막힐 요청을 모델 회사에 보내면 돈만 나가요. 그래서 ①→④ 순서로 묻고, 성공한 요청만 한도에서 빼요.
5. **별명 뒤에 여러 곳을 둬요.** 앱은 별명(`small`)만 알고, 게이트웨이가 그 뒤의 순서를 알아요. 그래서 alpha가 멈춰도 앱 코드는 그대로예요. Cloudflare는 모델 별명과 폴백을, Azure API Management는 부하 분산과 회로 차단기(circuit breaker)를 설명해요.
6. **기록은 남기되 가려서 남겨요.** 프롬프트를 통째로 저장하면 기록 저장소가 회사에서 가장 민감한 데이터 창고가 돼요. 이 예는 기록만 가리고 모델 회사에는 원문을 보내요. Kong의 AI Sanitizer처럼 모델 회사에 닿기 전에 PII를 가리는 제품도 있어요.

::: why
게이트웨이의 힘은 "빠짐없이"에서 나와요. 모든 요청이 지나가니까 키, 한도, 폴백, 기록 규칙을 한 번만 적어도 모두에게 적용돼요. 거꾸로 이 문을 우회하는 길이 하나라도 있으면 그 규칙들은 그 길에서 모두 사라져요.
:::

## MCP 게이트웨이와 운영 정책

모델 호출은 "말"이지만 도구 호출은 "행동"이에요. 메일을 보내고, 파일을 고치고, 결제를 해요. 그래서 MCP 게이트웨이는 AI 게이트웨이가 하는 일에 몇 가지를 더 얹어요.

- **등록된 서버만 열어요.** Docker MCP Gateway는 MCP 서버를 제한된 권한의 격리된 컨테이너에서 돌리고, 프로필로 어떤 서버를 쓸 수 있을지 정해요. AgentCore Registry와 Google의 Agent Registry도 승인된 도구 목록을 한곳에 둬요.
- **사람마다 도구 목록을 걸러요.** Agent Router(옛 Envoy AI Gateway)는 여러 MCP 서버의 도구를 하나의 목록으로 모으고, 요청한 사람에 따라 걸러 보여 준다고 설명해요.
- **출입증을 그대로 넘기지 않아요.** MCP 규격(2026-07-28판)은 MCP 서버가 액세스 토큰이 자기 앞으로 발급됐는지(audience) 확인하고, 그 밖의 토큰은 받지도 넘기지도 말라고 정해요. 그래서 게이트웨이는 뒤쪽 시스템용 자격 증명을 따로 넣어요. AgentCore Gateway는 이를 도구별 자격 증명 주입이라고 불러요.
- **호출마다 기록하고, 정책으로 막아요.** Docker MCP Gateway는 호출 기록·추적 기능을, AgentCore Policy는 도구 호출을 실행 전에 가로채 규칙으로 판정하는 기능을 문서에 적어요.

게이트웨이를 세우면 정책을 정해야 해요. 아래 표의 항목 이름은 여러 제품 문서에 공통으로 나오는 것을 모은 거고, 예시 값은 이 페이지가 지어낸 거예요.

| 정책 | 정할 것 | 예시 |
|---|---|---|
| 접근 | 누가 어떤 모델과 도구를 쓰나 | 인턴은 작은 모델(`small`)과 읽기 도구만 |
| 데이터 등급 | 등급별로 보낼 수 있는 모델 회사와 지역 | 고객 개인 정보는 계약된 회사로만 |
| 보관 | 프롬프트·응답 기록을 얼마나, 누가 보나 | 가린 기록 30일, 보안팀만 열람 |
| 예산 | 팀·사람·작업 한 번의 상한과 알림 | 팀 한도의 80%에서 알림 |
| 사고 대응 | 키 끊기, 에이전트 차단, 기록 보존 순서 | 새는 팀 키는 즉시 폐기 후 재발급 |
| 버전 고정 | 모델 버전, 프롬프트, 도구 설명을 고정 | 바꿀 땐 평가를 다시 돌린 뒤 |
| 변경 승인 | 새 모델·MCP 서버를 들이는 절차 | 검토 뒤 등록부에 올려야 열림 |

Microsoft Agent 365 문서도 에이전트를 게시하기 전에 검토·승인하고, 위험해 보이는 에이전트는 바로 막을 수 있다고 적어요. 정책은 표로 끝나는 게 아니라 게이트웨이 설정으로 들어가야 실제로 지켜져요.

## 이럴 땐 조심해요

- **문 하나가 멈추면 전부 멈춰요.** 게이트웨이는 단일 장애 지점(single point of failure)이 되기 쉽고, 요청마다 거쳐 가는 단계가 하나 늘어 지연도 붙어요. 여러 대, 여러 지역에 두고 게이트웨이 자체도 감시해요.
- **기록 자체가 민감한 창고가 돼요.** 프롬프트와 응답을 남기는 기능은 여러 제품에 있어요. 가리기, 보관 기간, 열람 권한을 정하지 않으면 OWASP가 꼽은 민감 정보 노출(Sensitive Information Disclosure) 위험을 게이트웨이가 오히려 키울 수 있어요.
- **토큰을 그대로 넘기기(token passthrough).** 받은 출입증을 뒤쪽 API에 그대로 건네면, MCP 규격이 말하듯 뒤쪽의 보안 통제를 건너뛰고 기록에도 엉뚱한 이름이 남아요. 규격은 이걸 명시적으로 금지해요.
- **게이트웨이만 믿기.** 가드레일은 글을 보고 판단해서 놓칠 수 있어요. 도구 서버도 스스로 권한을 확인해야 해요. MCP 규격도 "토큰에 적힌 권한(scope)만 보고 서버 쪽 권한 확인을 안 하는 것"을 흔한 실수로 꼽아요.
- **에이전트 루프의 비용 폭주.** 에이전트는 한 작업에서 모델을 수십 번 부를 수 있어요. 팀 하루 한도만 있으면 루프 하나가 팀 전체의 하루를 먹어요. OWASP의 무제한 소비(Unbounded Consumption) 위험이에요. 작업 한 번의 상한도 따로 둬요.
- **그림자 MCP 서버(shadow MCP server).** 직원이 자기 컴퓨터에 아무 MCP 서버나 깔면 게이트웨이를 우회해요. MCP 규격은 로컬 MCP 서버가 뚫리면 클라이언트와 같은 권한으로 아무 명령이나 실행될 수 있다고 경고해요. 등록부와 기기 관리로 막아요.
- **캐시가 남의 답을 줄 수 있어요.** 비슷한 질문에 저장된 답을 돌려주는 의미 캐시(semantic cache)는 팀이나 권한이 다른 사람의 답을 섞지 않게 나눠 써야 해요. 이건 제 판단이에요.

위 그림의 판단을 코드로 옮겨 볼게요. 표준 라이브러리만 쓰고, 네트워크에 나가지 않아요.

```python
import re

# 게이트웨이만 아는 것: 모델 회사 키(가짜), 모델 별명 → 보낼 곳 순서, 팀별 규칙
PROVIDER_KEYS = {"alpha": "sk-fake-alpha-0001", "beta": "sk-fake-beta-0002"}
UP = {"alpha": True, "beta": True}
ROUTES = {"small": ["alpha", "beta"], "large": ["alpha"]}
TEAMS = {"key-sales": {"team": "영업", "models": {"small", "large"}, "budget": 1000, "used": 0},
         "key-intern": {"team": "인턴", "models": {"small"}, "budget": 300, "used": 0}}

EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[A-Za-z.]+")
PHONE = re.compile(r"(?<!\d)\d{2,3}-\d{3,4}-\d{4}(?!\d)")

def redact(text):
    return PHONE.sub("[전화]", EMAIL.sub("[메일]", text))

def gateway(key, model, tokens):
    t = TEAMS.get(key)
    if t is None:
        return 401, "누구인지 몰라요"
    if model not in t["models"]:
        return 403, f"허용 안 된 모델 {model}"
    if t["used"] + tokens > t["budget"]:
        return 429, f"한도 초과 {t['used']}+{tokens}>{t['budget']}"
    for name in ROUTES[model]:
        if UP[name]:
            secret = PROVIDER_KEYS[name]   # 앱은 이 키를 몰라요
            t["used"] += tokens            # 성공한 요청만 한도에서 빼요
            return 200, f"보낸 곳 {name}"
    return 503, "보낼 곳이 모두 멈춤"

def call(key, model, prompt, tokens):
    code, why = gateway(key, model, tokens)
    team = TEAMS[key]["team"] if key in TEAMS else "?"
    print(f"{code} {team} {model}: {why} | {redact(prompt)}")

call("key-sales", "small", "고객 A 계약 요약", 400)
call("key-intern", "large", "보고서 다듬기", 100)
call("key-sales", "small", "minji@example.com, 010-1234-5678로 회신", 300)
UP["alpha"] = False                      # 알파 회사가 멈췄어요
call("key-sales", "small", "회의록 정리", 200)
call("key-sales", "small", "분기 전망", 200)
call("key-guest", "small", "안녕", 10)
print({t["team"]: f"{t['used']}/{t['budget']}" for t in TEAMS.values()})
```

실행 결과

```text
200 영업 small: 보낸 곳 alpha | 고객 A 계약 요약
403 인턴 large: 허용 안 된 모델 large | 보고서 다듬기
200 영업 small: 보낸 곳 alpha | [메일], [전화]로 회신
200 영업 small: 보낸 곳 beta | 회의록 정리
429 영업 small: 한도 초과 900+200>1000 | 분기 전망
401 ? small: 누구인지 몰라요 | 안녕
{'영업': '900/1000', '인턴': '0/300'}
```

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**API 게이트웨이**

일반 웹 API 앞에 서요. 요청 수로 세고, 인증·경로·속도 제한이 중심이에요.
:::
::: col
**AI·MCP 게이트웨이**

모델 회사와 도구 서버 앞에 서요. 토큰과 돈으로 세고, 모델 허용 목록, 폴백, 프롬프트 검사, 도구별 권한이 더해져요. Azure API Management 문서도 AI 게이트웨이가 기존 API 게이트웨이를 넓힌 것이지 별도 제품이 아니라고 적어요.
:::
::::

문서로 확인한 제품들이에요(2026-12-22 기준, 문서에 적힌 기능 중 일부만).

| 이름 | 무엇 앞에 | 문서에 적힌 기능 |
|---|---|---|
| Cloudflare AI Gateway | 모델 | 캐싱, 지출·모델 접근 정책, 속도 제한, 모델 별명과 폴백, 가드레일, 데이터 유출 방지(DLP), 인증, BYOK, 기록 |
| Kong AI Gateway | 모델·도구 | 비용 기준 한도, 금지 주제 차단(AI Prompt Guard), 의미 캐시, 모델 회사 전에 PII 가리기(AI Sanitizer), API를 MCP 도구로, OAuth2로 도구 호출 범위 제한 |
| LiteLLM AI Gateway | 모델·도구 | 직접 운영, 100개 넘는 모델 회사를 엔드포인트 하나로, 가상 키마다 모델·예산·속도 제한, 요청별 비용 기록, 폴백·재시도, PII 가리기, MCP 도구 |
| Agent Router (옛 Envoy AI Gateway) | 모델·도구 | OpenAI 호환 API 하나, 키는 라우터에만, 팀·앱·모델별 토큰 한도, 폴백, 요청자별로 거른 MCP 도구 목록 |
| Azure API Management AI 게이트웨이 | 모델·도구 | `llm-token-limit`, 의미 캐시, 부하 분산·회로 차단기, 콘텐츠 안전 검사, 관리 ID 인증, 프롬프트·응답 기록, REST API를 MCP 서버로 |
| Amazon Bedrock AgentCore Gateway | 도구 중심 | API·Lambda를 MCP 도구로, 들어오는 인증과 나가는 인증, 도구별 자격 증명 주입, 의미 기반 도구 찾기, 모델 회사 라우팅 |
| Docker MCP Gateway | 도구 | 오픈 소스, MCP 서버를 격리 컨테이너에서 실행, 자격 증명 주입, 호출 기록·추적, 프로필 |
| Google Agent Gateway | 에이전트·도구 | 에이전트의 모든 도구 호출을 다스리는 중앙 정책 집행 지점, 인증 관리 |

전화 교환대 비유와 견주면, 교환대는 "누구에게 거나"만 보지만 AI 게이트웨이는 "무슨 말을 하나"(프롬프트)까지 봐요. 그래서 더 많이 막을 수 있는 대신, 더 민감한 것을 쥐게 돼요.

## 스스로 확인해 봐요

::: check
인턴 팀이 큰 모델(`large`)로 400 토큰을 보내면 무슨 코드가 나올까요? 그리고 ② 모델 검사와 ③ 한도 검사의 순서를 바꾸면 어떻게 달라질까요? 먼저 맞혀 보고 코드를 고쳐 확인해요.

지금 순서에서는 403이에요. 모델에서 먼저 막혀요. 순서를 바꾸면 0+400이 300을 넘어서 429가 나와요. 같은 요청이 다른 이유로 막혀서, 기록만 보는 사람은 "한도만 늘리면 되겠네"라고 잘못 읽을 수 있어요.
:::

::: check
alpha와 beta가 모두 멈춘 상태에서 영업 팀이 작은 모델(`small`)을 부르면 무슨 코드가 나오고, 영업 팀이 쓴 토큰은 늘어날까요? 내 말로 설명해 보세요.

503 "보낼 곳이 모두 멈춤"이 나와요. 한도는 성공한 요청에서만 빼서, 쓴 토큰은 그대로예요.
:::

::: check
안 보고 다시 만들어 보기: 게이트웨이가 묻는 네 질문과, 각 질문에서 "아니요"일 때의 HTTP 상태 코드를 적어 보세요.

① 누구예요? → 401, ② 허용된 모델이에요? → 403, ③ 한도가 남았어요? → 429, ④ 켜진 모델 회사가 있어요? → 503이에요. 모두 통과하면 200이고, 어느 경우든 기록은 가려서 한 줄 남겨요.
:::
