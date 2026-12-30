---
{
  "title": "서비스 계정과 자격증명",
  "titleEn": "Service accounts and credentials",
  "summary": "사람이 없는 밤에 프로그램이 자기 이름과 짧게 사는 열쇠로 다른 서비스를 부르는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["service-account","credentials","oauth","workload-identity","security"],
  "asOf": "2026-12-23",
  "reviewAfter": "2027-06-23",
  "links": [
    {"to":"cs/authn-authz","kind":"builds_on","reason":"인증(누구인지)과 인가(무엇을 해도 되는지)를 나눠 볼 줄 알면, 서비스 계정이 프로그램의 '누구'이고 범위가 '무엇'이라는 게 바로 읽혀요."},
    {"to":"cs/oauth-oidc","kind":"builds_on","reason":"OAuth에서 클라이언트가 토큰 엔드포인트에 grant_type 값을 보내 토큰을 받는 모양을 알면, 클라이언트 자격증명 방식은 사용자와 동의 화면이 빠진 가장 짧은 흐름이라는 게 보여요."},
    {"to":"cs/jwt","kind":"builds_on","reason":"서명된 토큰의 sub·aud·exp 칸과 서명 확인을 알면, 받는 API가 짧게 사는 토큰에서 무엇을 어떤 순서로 검사하는지 읽혀요."},
    {"to":"cs/token-exchange","kind":"then","reason":"서비스 계정은 프로그램이 자기 이름으로 부르는 방법이에요. 사용자를 대신해 부를 때는 사용자 토큰을 받는 서비스 전용 토큰으로 바꾸는 토큰 교환으로 이어져요."},
    {"to":"ai-llm/mcp-auth-security","kind":"applies","reason":"원격 MCP 서버는 자기 몫으로 발급된 토큰만 받아요. 그 MCP 서버가 뒤쪽 사내 API를 부를 때 내미는 자기 자격증명이 바로 서비스 계정의 것이에요."},
    {"to":"cs/gateway-proxy-bff-sdk","kind":"related","reason":"게이트웨이와 프록시는 요청의 열쇠를 바꿔 끼우는 자리예요. 거기서 끼우는 열쇠가 서비스 계정의 자격증명이라, 어디에 두고 어떻게 교체할지가 같은 문제가 돼요."}
  ],
  "sources": [
    {"title":"RFC 6749 The OAuth 2.0 Authorization Framework — §1.3.4 Client Credentials, §2.3.1 Client Password, §4.4 Client Credentials Grant, §5.1 Successful Response, §10.1, §10.3","url":"https://www.rfc-editor.org/rfc/rfc6749","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 7519 JSON Web Token (JWT) — §2 NumericDate, §4.1.3 aud, §4.1.4 exp (clock skew leeway)","url":"https://www.rfc-editor.org/rfc/rfc7519","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8705 OAuth 2.0 Mutual-TLS Client Authentication and Certificate-Bound Access Tokens — Abstract, §1.2 Terminology, §3","url":"https://www.rfc-editor.org/rfc/rfc8705","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8693 OAuth 2.0 Token Exchange — Abstract, §2.1","url":"https://www.rfc-editor.org/rfc/rfc8693","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"Service accounts overview","url":"https://docs.cloud.google.com/iam/docs/service-account-overview","publisher":"Google Cloud","kind":"official","accessed":"2026-12-23"},
    {"title":"Best practices for using service accounts securely","url":"https://docs.cloud.google.com/iam/docs/best-practices-service-accounts","publisher":"Google Cloud","kind":"official","accessed":"2026-12-23"},
    {"title":"Best practices for managing service account keys","url":"https://docs.cloud.google.com/iam/docs/best-practices-for-managing-service-account-keys","publisher":"Google Cloud","kind":"official","accessed":"2026-12-23"},
    {"title":"Rotate service account keys","url":"https://docs.cloud.google.com/iam/docs/key-rotation","publisher":"Google Cloud","kind":"official","accessed":"2026-12-23"},
    {"title":"Workload Identity Federation","url":"https://docs.cloud.google.com/iam/docs/workload-identity-federation","publisher":"Google Cloud","kind":"official","accessed":"2026-12-23"},
    {"title":"Security best practices in IAM","url":"https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-23"},
    {"title":"The confused deputy problem (IAM User Guide)","url":"https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-23"},
    {"title":"AWS Secrets Manager — Lambda function rotation strategies (single user, alternating users)","url":"https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotation-strategy.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-23"},
    {"title":"Workload identities — Microsoft Entra Workload ID (updated 2026-12-07)","url":"https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview","publisher":"Microsoft","kind":"official","accessed":"2026-12-23"},
    {"title":"Managed identities for Azure resources (updated 2026-06-15)","url":"https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview","publisher":"Microsoft","kind":"official","accessed":"2026-12-23"},
    {"title":"Workload Identity Federation — Microsoft Entra Workload ID (updated 2026-12-07)","url":"https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation","publisher":"Microsoft","kind":"official","accessed":"2026-12-23"},
    {"title":"Service Accounts (Concepts › Security)","url":"https://kubernetes.io/docs/concepts/security/service-accounts/","publisher":"Kubernetes","kind":"official","accessed":"2026-12-23"},
    {"title":"Managing Service Accounts — Bound service account tokens, Bound service account token volume mechanism","url":"https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/","publisher":"Kubernetes","kind":"official","accessed":"2026-12-23"},
    {"title":"Secrets Management Cheat Sheet — §2.2, §2.3, §2.4, §2.4.1, §2.6, §2.7, §3, §5.1","url":"https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-23"},
    {"title":"OWASP Non-Human Identities Top 10 — 2025","url":"https://owasp.org/www-project-non-human-identities-top-10/2025/top-10-2025/","publisher":"OWASP","kind":"official","accessed":"2026-12-23"},
    {"title":"SPIFFE Concepts","url":"https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/","publisher":"SPIFFE","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Authorization","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"LiteLLM — Virtual Keys","url":"https://docs.litellm.ai/docs/proxy/virtual_keys","publisher":"LiteLLM","kind":"official","accessed":"2026-12-23"},
    {"title":"OpenID Connect Core 1.0 — Abstract","url":"https://openid.net/specs/openid-connect-core-1_0.html","publisher":"OpenID Foundation","kind":"official","accessed":"2026-12-23"},
    {"title":"hmac — Python 3.9 documentation (hmac.new, hmac.compare_digest)","url":"https://docs.python.org/3.9/library/hmac.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-23"}
  ]
}
---
## 왜 필요해요?

새벽 2시, 아무도 로그인하지 않았는데 배치 프로그램이 주문 API를 불러요. 주문 API는 묻죠. "누구세요? 열쇠는요?"

가장 쉬운 답은 사람 계정을 빌리는 거예요. 담당자의 아이디와 비밀번호를 설정 파일에 넣거나, 팀이 다 아는 공용 비밀번호를 쓰는 식이죠. 그러면 세 가지가 깨져요.

- **사람이 떠나면 프로그램도 멈춰요.** 담당자가 퇴사해 계정이 잠기는 날 배치도 같이 서요.
- **권한이 너무 넓어요.** 그 사람이 할 수 있는 일을 프로그램도 전부 할 수 있어요.
- **기록이 흐려져요.** 기록에 담당자 이름만 남아서, 사람이 한 일인지 프로그램이 한 일인지 가릴 수 없어요.

그래서 프로그램에는 프로그램의 이름을 따로 주고, 그 이름을 증명할 열쇠를 쥐여 줘요. 이 문서는 그 열쇠가 프로그램 손에 들어오는 세 가지 길을 견줘요.

## 이름부터 알고 가요

- **서비스 계정(service account)**: 사람이 아니라 프로그램에 주는 계정이에요. Google Cloud 문서는 "애플리케이션이나 컴퓨팅 워크로드가 쓰는 특별한 계정"이라고, Kubernetes 문서는 "사람이 아닌 계정의 한 종류"라고 정의해요.
- **사람이 아닌 신원(non-human identity, machine identity)**: Microsoft 문서는 신원을 사람과 기계로 나누고, 기계 쪽을 다시 기기와 **워크로드 신원(workload identity)**으로 나눠요. 워크로드는 애플리케이션, 서비스, 스크립트, 컨테이너처럼 돌아가는 소프트웨어예요. 같은 문서가 이 용어는 업계에서 일관되게 쓰이지 않는다고 덧붙여요.
- **자격증명(credential)**: "내가 그 계정이 맞다"를 증명하는 것이에요. 비밀번호, API 키, 토큰, 인증서가 여기 들어가요.
- **비밀 저장소(secrets manager, vault)**: 자격증명을 한곳에 모아 두고, 누가 읽어도 되는지 정하고, 읽은 기록을 남기는 보관함이에요.
- **교체(rotation)**: 쓰던 열쇠를 새 열쇠로 바꾸고 옛 열쇠를 못 쓰게 만드는 일이에요(Google Cloud의 정의).
- **클라이언트 자격증명 방식(OAuth 2.0 client credentials grant, RFC 6749 §4.4)**: 프로그램이 자기 아이디와 비밀(`client_id`, `client_secret`)로 토큰 서버에서 액세스 토큰을 받는 방식이에요. 사용자도 동의 화면도 없어요. 비밀을 지킬 수 있는 기밀 클라이언트(confidential client)만 써야 해요(MUST).
- **짧게 사는 토큰(short-lived token)**: 만료 시각이 가까운 토큰이에요. 액세스 토큰과 만료는 [액세스 토큰과 리프레시 토큰](/wiki/cs/access-refresh-token)에서 다뤄요.
- **워크로드 신원 연합(workload identity federation)**: 워크로드가 자기 플랫폼에서 받은 증명을 다른 시스템의 짧은 토큰으로 바꿔 받는 방식이에요.
- **상호 TLS(mutual TLS, mTLS)**: 서버만 인증서를 내는 보통의 TLS에 더해, 클라이언트도 X.509 인증서를 내고 그 개인키를 가졌음을 증명하는 방식이에요(RFC 8705 §1.2).
- **SPIFFE(Secure Production Identity Framework for Everyone)**: 워크로드에 `spiffe://신뢰도메인/워크로드` 꼴의 이름과, 그 이름을 증명하는 문서(SVID)를 주는 공개 표준이에요.

비유하면 **출입증**이에요. 담당자의 사원증을 로봇 청소기에 걸어 주는 대신 청소기 전용 출입증을 만들어 줘요. 갈 층만 열리고, 기록에는 "청소기"라고 남아요.

## 처음엔 이렇게 생겼어요

| 누가 | 처음 상태 |
|---|---|
| 워커 `report-worker` | 매일 밤 주문을 읽어 보고서를 만드는 배치예요. 게이트웨이나 MCP 서버여도 이야기는 같아요 |
| 주문 API `api://orders` | 읽으려면 `orders:read` 범위가 필요해요 |
| 비밀 저장소 | 오래 사는 비밀을 보관해요. 처음엔 연습용 열쇠(`key-v1`) 하나가 있어요 |
| 토큰 서버 | 짧게 사는 액세스 토큰을 써 줘요. OAuth의 인가 서버예요 |
| 플랫폼 | 워커를 실제로 돌리는 곳이에요(클라우드, Kubernetes 등). 지금 어떤 워크로드가 도는지 알아요 |

시계는 01:50에서 시작해요. 토큰 수명 5분, 증명 수명 10분, 겹치는 시간 60분은 모두 이 예시에서 정한 값이에요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **오래 사는 비밀은 되도록 적게, 되도록 좁은 곳에만 두고, API에는 곧 끝나는 것을 내밀어요.** 세 길은 이 규칙을 얼마나 지키는지가 달라요.

::: sketch
```json
{"caption": "고정 열쇠, 비밀로 받은 짧은 토큰, 플랫폼이 보증한 짧은 토큰: 누가 무엇을 들고 있고 새면 언제까지 통할까요", "kind": "frames", "width": 920, "height": 508, "frames": [{"title": "길 ① 고정 열쇠 (01:50)", "add": [{"id": "a0", "type": "box", "x": 12, "y": 12, "w": 168, "h": 50, "label": "플랫폼", "size": 20}, {"id": "s0", "type": "text", "x": 20, "y": 80, "label": "워커를 돌리는 곳", "tone": "gray", "size": 18}, {"id": "a1", "type": "box", "x": 194, "y": 12, "w": 168, "h": 50, "label": "워커", "size": 20}, {"id": "s1", "type": "text", "x": 202, "y": 80, "label": "report-worker", "tone": "gray", "size": 18}, {"id": "a2", "type": "box", "x": 376, "y": 12, "w": 168, "h": 50, "label": "비밀 저장소", "size": 20}, {"id": "s2", "type": "text", "x": 384, "y": 80, "label": "오래 사는 비밀", "tone": "gray", "size": 18}, {"id": "a3", "type": "box", "x": 558, "y": 12, "w": 168, "h": 50, "label": "토큰 서버", "size": 20}, {"id": "s3", "type": "text", "x": 566, "y": 80, "label": "짧은 토큰 발급", "tone": "gray", "size": 18}, {"id": "a4", "type": "box", "x": 740, "y": 12, "w": 168, "h": 50, "label": "주문 API", "size": 20}, {"id": "s4", "type": "text", "x": 748, "y": 80, "label": "api://orders", "tone": "gray", "size": 18}, {"id": "sep", "type": "line", "x": 14, "y": 306, "x2": 906, "y2": 306, "tone": "gray"}, {"id": "m0a", "type": "arrow", "x": 454, "y": 104, "x2": 284, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 322, "y": 112, "w": 93, "h": 36, "label": "key-v1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 150, "x2": 818, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 504, "y": 158, "w": 93, "h": 36, "label": "key-v1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 818, "y": 196, "x2": 284, "y2": 196, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 520, "y": 204, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "주문 API의 명단: key-v1 (기한 없음)", "size": 19}, {"id": "c0", "type": "box", "x": 12, "y": 316, "w": 500, "h": 180}, {"id": "c0h", "type": "text", "x": 28, "y": 340, "label": "지금 누가 무엇을 들고 있나요", "size": 20}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "저장소: key-v1", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "워커: key-v1 (01:50에 읽음)", "size": 19}, {"id": "c0r2", "type": "text", "x": 28, "y": 440, "label": "토큰 서버: (이 길에서는 안 써요)", "tone": "gray", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "주문 API: 명단 key-v1 (기한 없음)", "size": 19}, {"id": "c1", "type": "box", "x": 524, "y": 316, "w": 384, "h": 180}, {"id": "c1h", "type": "text", "x": 540, "y": 340, "label": "이게 새면", "size": 20}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "새는 것: key-v1", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "통하는 곳: 주문 API", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 누가 바꿔 줄 때까지", "tone": "red", "size": 19}], "note": "첫째 길이에요. 워커가 비밀 저장소에서 고정 열쇠(`key-v1`)를 읽어 주문 API에 내밀어요. 명단에 있는 열쇠라 **200** 응답이 와요. 이 열쇠에는 ==끝나는 시각이 없어요==. 누가 베껴 가면 바꿔 줄 때까지 계속 통해요.", "guess": {"ask": "02:00에 열쇠를 바꿔요. 아직 옛 열쇠를 든 워커가 멈추지 않으려면?", "choices": ["옛 열쇠를 바로 끊기", "둘 다 잠시 받아 주기"], "answer": ["둘 다 잠시 받아 주기"]}}, {"title": "길 ① 교체 시작 (02:00)", "remove": ["m2a", "m2c"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 104, "x2": 818, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 465, "y": 112, "w": 172, "h": 36, "label": "key-v1 (02:10)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 150, "x2": 284, "y2": 150, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 520, "y": 158, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "02:00 교체: 명단에 key-v2 추가 · key-v1 끝 03:00", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "저장소는 02:00부터 새 열쇠(key-v2)를 내줘요 · 워커는 30분마다 다시 읽어요", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "저장소: key-v2", "tone": "red", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "주문 API: 명단 key-v1 (03:00까지) · key-v2", "tone": "red", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 03:00까지", "tone": "blue", "size": 19}], "note": "02:00에 **교체**를 시작해요. 주문 API는 새 열쇠(`key-v2`)를 먼저 받아 주기 시작하고, 옛 열쇠(`key-v1`)에는 ==03:00까지==라는 끝을 적어요. 워커는 30분마다 저장소를 다시 읽어서 02:10에는 아직 옛 열쇠를 들고 있어요. 그래도 겹치는 시간 덕분에 **200** 응답이에요.", "guess": {"ask": "03:10에 훔친 열쇠(key-v1)로 주문 API를 부르면?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "길 ① 겹침이 끝난 뒤 (03:10)", "add": [{"id": "m0a", "type": "arrow", "x": 454, "y": 104, "x2": 284, "y2": 104, "tone": "blue"}, {"id": "m0c", "type": "box", "x": 283, "y": 112, "w": 172, "h": 36, "label": "key-v2 (02:30)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 150, "x2": 818, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 465, "y": 158, "w": 172, "h": 36, "label": "key-v2 (03:10)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 818, "y": 196, "x2": 284, "y2": 196, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 520, "y": 204, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "03:00에 옛 열쇠(key-v1)가 명단에서 끝났어요", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "03:10에 훔친 열쇠(key-v1) → 401", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "저장소: key-v2", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "워커: key-v2 (02:30에 읽음)", "tone": "blue", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "주문 API: 명단 key-v2", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "새는 것: key-v2", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 다음 교체가 끝날 때까지", "size": 19}], "note": "워커는 02:30에 저장소를 다시 읽어 새 열쇠(`key-v2`)로 갈아탔어요. 03:00 뒤로 옛 열쇠는 명단에서 끝났고, 훔쳐 간 열쇠는 03:10에 **401** 응답을 받아요. 교체가 ==새어 나간 열쇠의 수명을 끊은== 거예요. 워커는 한 번도 멈추지 않았어요.", "guess": {"ask": "겹치는 시간 없이 02:00에 옛 열쇠를 바로 끊었다면, 02:10의 워커는?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "길 ① 겹침 없이 바꿨다면", "remove": ["m2a", "m2c"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 104, "x2": 818, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 465, "y": 112, "w": 172, "h": 36, "label": "key-v1 (02:10)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 150, "x2": 284, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 520, "y": 158, "w": 61, "h": 36, "label": "401", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "겹치는 시간 0분: 옛 열쇠(key-v1)가 02:00에 바로 끝", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "워커는 02:30에 다시 읽고 나서야 200", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "워커: key-v1 (01:50에 읽음)", "tone": "red", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "주문 API: 명단 key-v2 하나", "tone": "red", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "새는 것: key-v1", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "통하는 곳: 없음", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 02:00에 이미 끝", "size": 19}], "note": "같은 밤을 ==겹치는 시간 0분==으로 다시 돌린 거예요. 02:00에 옛 열쇠를 바로 끊으면, 아직 그 열쇠를 든 워커의 02:10 호출이 **401** 응답으로 실패해요. 워커가 02:30에 저장소를 다시 읽을 때까지 장애예요. 그래서 새 열쇠를 먼저 넣고, 옛 열쇠는 나중에 끊어요.", "guess": {"ask": "길 ②: 워커가 짧은 토큰을 받으려고 토큰 서버에 내미는 것은?", "choices": ["담당자의 비밀번호", "자기 아이디와 비밀"], "answer": ["자기 아이디와 비밀"]}}, {"title": "길 ② 비밀로 토큰 받기 (03:10)", "add": [{"id": "m0a", "type": "arrow", "x": 454, "y": 104, "x2": 284, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 282, "y": 112, "w": 173, "h": 36, "label": "클라이언트 비밀", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 150, "x2": 636, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 206, "y": 158, "w": 508, "h": 36, "label": "client_credentials · 아이디 + 비밀 · orders:read", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 636, "y": 196, "x2": 284, "y2": 196, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 334, "y": 204, "w": 251, "h": 36, "label": "액세스 토큰 (exp 03:15)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "토큰: sub=report-worker · aud=api://orders · scope=orders:read", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "수명 5분: 03:10에 받아 03:15에 끝나요", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "저장소: 클라이언트 비밀", "tone": "red", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "워커: 액세스 토큰 (exp 03:15)", "tone": "red", "size": 19}, {"id": "c0r2", "type": "text", "x": 28, "y": 440, "label": "토큰 서버: 비밀 대조 · 토큰 서명", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "주문 API: 토큰 서명 확인", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "새는 것: 액세스 토큰", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "통하는 곳: 주문 API (읽기만)", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 03:15까지 (5분)", "tone": "blue", "size": 19}], "note": "둘째 길이에요. 저장소에는 열쇠 대신 **클라이언트 비밀**이 있어요. 워커는 이 비밀을 ==토큰 서버에만== 내밀고(`grant_type=client_credentials`), 5분 뒤인 03:15에 끝나는 액세스 토큰을 받아요. 토큰에는 누구인지(`sub`), 어디에 쓸지(`aud`), 무엇을 할지(`scope`)가 적혀 있어요.", "guess": {"ask": "이 토큰으로 03:15에 주문 API를 부르면?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "길 ② 토큰으로 부르기", "remove": ["m2a", "m2c"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 104, "x2": 818, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 442, "y": 112, "w": 219, "h": 36, "label": "Bearer 토큰 (03:12)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 150, "x2": 284, "y2": 150, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 520, "y": 158, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "같은 토큰을 03:15에 → 401 만료", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "결제 API(api://payments) → 401 · 주문 취소(orders:write) → 403", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "저장소: 클라이언트 비밀", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "워커: 액세스 토큰 (exp 03:15)", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "새는 것: 클라이언트 비밀", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "통하는 곳: 토큰 서버 (새 토큰 발급)", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 비밀을 교체할 때까지", "tone": "red", "size": 19}], "note": "03:12에 토큰을 내밀면 **200** 응답이에요. 주문 API는 서명, 만료, 받는 곳, 범위를 차례로 봐요. 같은 토큰이 03:15에는 ==만료로 401==, 결제 API에서는 받는 곳이 달라 401 응답이에요. 토큰이 새도 피해는 5분, 주문 읽기 하나예요. 하지만 저장소의 클라이언트 비밀은 ==여전히 오래 살아요==.", "guess": {"ask": "저장해 둔 비밀이 하나도 없어도 워커가 자기를 증명할 수 있을까요?", "choices": ["없어요", "플랫폼이 보증하면 돼요"], "answer": ["플랫폼이 보증하면 돼요"]}}, {"title": "길 ③ 플랫폼의 증명 (03:20)", "add": [{"id": "m0a", "type": "arrow", "x": 102, "y": 104, "x2": 272, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 16, "y": 112, "w": 478, "h": 36, "label": "증명 · sub=batch/report-worker · exp 03:30", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 150, "x2": 636, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 356, "y": 158, "w": 209, "h": 36, "label": "증명 + orders:read", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 636, "y": 196, "x2": 284, "y2": 196, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 334, "y": 204, "w": 251, "h": 36, "label": "액세스 토큰 (exp 03:25)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "토큰 서버의 믿는 목록: platform의 batch/report-worker", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "증명 수명 10분 · 증명의 aud = token-server", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "저장소: (비어 있어요)", "tone": "red", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "워커: 증명 (exp 03:30)", "tone": "red", "size": 19}, {"id": "c0r2", "type": "text", "x": 28, "y": 440, "label": "토큰 서버: 플랫폼 서명 확인 · 믿는 목록", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "새는 것: 증명", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "통하는 곳: 토큰 서버뿐", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 03:30까지 (10분)", "tone": "blue", "size": 19}], "note": "셋째 길, **워크로드 신원**이에요. 플랫폼은 지금 어떤 워크로드가 도는지 알아서, 워커에게 짧은 **증명**을 써 줘요(10분, 받는 곳은 토큰 서버). 토큰 서버는 플랫폼의 서명과 ==믿기로 한 워크로드인지==를 확인하고 5분짜리 액세스 토큰으로 바꿔 줘요. 저장소에 넣어 둔 비밀은 ==하나도 없어요==.", "guess": {"ask": "같은 플랫폼의 다른 워크로드(batch/other-job)가 자기 증명으로 주문 토큰을 달라면?", "choices": ["받아요", "거절돼요"], "answer": ["거절돼요"]}}, {"title": "길 ③ 증명으로 받은 토큰", "remove": ["m2a", "m2c"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 104, "x2": 818, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 442, "y": 112, "w": 219, "h": 36, "label": "Bearer 토큰 (03:22)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 150, "x2": 284, "y2": 150, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 520, "y": 158, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "다른 워크로드(batch/other-job)의 증명 → 거절 (믿는 목록에 없음)", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "03:30의 낡은 증명 → 거절", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "저장소: (비어 있어요)", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "워커: 증명 (03:30) · 토큰 (03:25)", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "새는 것: 액세스 토큰", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "통하는 곳: 주문 API (읽기만)", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 03:25까지 (5분)", "tone": "blue", "size": 19}], "note": "받은 토큰은 둘째 길의 토큰과 똑같이 생겨서 주문 API는 차이를 몰라요. 다른 워크로드(`batch/other-job`)의 증명은 믿는 목록에 없어 거절되고, 03:30의 낡은 증명도 거절돼요. 이제 훔칠 수 있는 건 ==곧 끝나는 것뿐==이에요."}, {"title": "정리", "remove": ["m0a", "m0c", "m1a", "m1c", "d1", "d2"], "add": [{"id": "sum0", "type": "text", "x": 24, "y": 118, "label": "길 ① 고정 열쇠: 저장 = 열쇠 · 새면 교체가 끝날 때까지", "size": 20}, {"id": "sum1", "type": "text", "x": 24, "y": 158, "label": "길 ② 비밀 → 토큰: 저장 = 비밀 · 새는 토큰은 5분", "size": 20}, {"id": "sum2", "type": "text", "x": 24, "y": 198, "label": "길 ③ 증명 → 토큰: 저장 = 없음 · 증명 10분 · 토큰 5분", "tone": "blue", "size": 20}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "저장소: (비어 있어요)", "tone": "blue", "size": 19}, {"id": "c1h", "type": "text", "x": 540, "y": 340, "label": "셋째 길에서 새면", "size": 20}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "새는 것: 곧 끝나는 것뿐", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "통하는 곳: 정해진 한 곳", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "언제까지: 길어야 10분", "tone": "blue", "size": 19}], "note": "세 길을 나란히 보면, 아래로 갈수록 ==오래 사는 비밀이 줄어요==. 첫째는 열쇠가 API까지 가고, 둘째는 비밀이 토큰 서버까지만 가고, 셋째는 저장한 비밀이 없어요. 대신 셋째 길은 플랫폼과 **믿는 목록**을 지켜야 해요."}]}
```
:::

위 다섯 상자가 등장인물이에요. 화살표 아래 카드가 오가는 것이고, 빨간 것이 이번 단계의 일이에요. 아래 왼쪽 카드는 지금 누가 무엇을 들고 있는지, 오른쪽 카드는 그게 새면 어디서 언제까지 통하는지예요.

| 길 | 저장해 두는 것 | API에 내미는 것 | 새면 |
|---|---|---|---|
| ① 고정 열쇠 + 교체 | 열쇠 | 그 열쇠 | 교체가 끝날 때까지 통해요 |
| ② 비밀로 토큰 받기 | 클라이언트 비밀 | 5분짜리 토큰 | 토큰은 5분, 한 곳, 한 범위예요. 비밀이 새면 교체할 때까지 새 토큰을 받아 가요 |
| ③ 워크로드 신원 | 없음 | 5분짜리 토큰 | 증명도 토큰도 곧 끝나요. 대신 플랫폼과 "누구를 믿을지" 설정을 지켜야 해요 |

셋째 길은 제품마다 이름이 달라요.

- **AWS**: EC2나 Lambda에서 돌면 AWS가 IAM 역할의 임시 자격증명을 그 자원에 전달해 줘서, 오래 사는 자격증명을 나눠 줄 필요가 없어요(IAM 모범 사례).
- **Kubernetes**: 파드(Pod)에 서비스 계정 토큰을 넣어 줘요. 이 토큰은 그 파드에 묶여 있고, 파드가 지워지거나 정해진 수명(기본 1시간)이 지나면 끝나요. kubelet이 만료 전에 새로 받아 줘요.
- **Azure**: 관리 ID(managed identity)를 써요. 문서는 "자격증명을 관리할 필요가 없고, 자격증명에 접근조차 할 수 없다"고 해요.
- **플랫폼 밖으로 나갈 때**: 워크로드 신원 연합을 써요. Google Cloud는 바깥 증명을 받아 짧은 토큰으로 바꿔 주고, 이 과정이 OAuth 2.0 토큰 교환(RFC 8693)을 따른다고 밝혀요. Microsoft는 클라이언트 자격증명 흐름에서, 저장해 둔 인증서로 직접 만든 JWT 대신 바깥 플랫폼이 준 JWT를 내밀게 해요.

첫째 길의 교체를 코드로 돌려 볼게요. 같은 밤을 겹치는 시간 60분과 0분으로 두 번 보내요.

```python
def t(hhmm):                      # "02:10" → 130 (자정부터 몇 분)
    h, m = hhmm.split(":")
    return int(h) * 60 + int(m)

def clock(m):
    return f"{m // 60:02d}:{m % 60:02d}"

def night(overlap):               # overlap = 옛 열쇠와 새 열쇠가 함께 통하는 시간(분)
    store = "key-v1"              # 비밀 저장소가 지금 내주는 열쇠 (연습용 값)
    accepted = {"key-v1": None}   # 주문 API의 명단: 열쇠 → 언제까지 (None = 기한 없음)
    held, read_at = None, None    # 워커가 읽어 둔 열쇠와 읽은 시각
    stolen = "key-v1"             # 누군가 01:50에 베껴 간 열쇠

    def api(key, now):
        if key not in accepted:
            return 401
        until = accepted[key]
        return 200 if until is None or now < until else 401

    for at, event in [("01:50", "call"), ("02:00", "rotate"), ("02:10", "call"),
                      ("02:30", "call"), ("03:10", "call")]:
        now = t(at)
        if event == "rotate":
            accepted["key-v2"] = None             # ① 새 열쇠를 먼저 받아 주고
            accepted[store] = now + overlap       # ② 옛 열쇠에는 끝나는 시각을 적고
            store = "key-v2"                      # ③ 저장소는 새 열쇠를 내줘요
            print(f"  {at} 교체: key-v2 시작 · key-v1 끝 {clock(now + overlap)}")
            continue
        if held is None or now - read_at >= 30:   # 워커는 30분마다 저장소를 다시 읽어요
            held, read_at = store, now
        print(f"  {at} 워커 {held} → {api(held, now)} · 훔친 {stolen} → {api(stolen, now)}")

print("겹치는 시간 60분")
night(60)
print("겹치는 시간 0분")
night(0)
```

실행 결과

```text
겹치는 시간 60분
  01:50 워커 key-v1 → 200 · 훔친 key-v1 → 200
  02:00 교체: key-v2 시작 · key-v1 끝 03:00
  02:10 워커 key-v1 → 200 · 훔친 key-v1 → 200
  02:30 워커 key-v2 → 200 · 훔친 key-v1 → 200
  03:10 워커 key-v2 → 200 · 훔친 key-v1 → 401
겹치는 시간 0분
  01:50 워커 key-v1 → 200 · 훔친 key-v1 → 200
  02:00 교체: key-v2 시작 · key-v1 끝 02:00
  02:10 워커 key-v1 → 401 · 훔친 key-v1 → 401
  02:30 워커 key-v2 → 200 · 훔친 key-v1 → 401
  03:10 워커 key-v2 → 200 · 훔친 key-v1 → 401
```

겹치는 시간이 있으면 워커는 한 번도 실패하지 않고, 훔친 열쇠는 03:00에 끊겨요. 0분이면 훔친 열쇠는 바로 끊기지만 워커도 02:10에 같이 실패해요.

둘째와 셋째 길은 토큰을 써요. 아래 토큰은 서명 키 하나로 만들고 확인하는 연습용이에요. 실제로는 흔히 토큰 서버가 비밀키로 서명하고 받는 쪽은 공개키로 확인해요([JWT](/wiki/cs/jwt)). 진짜 `exp` 값은 1970년 1월 1일부터 센 초인데(RFC 7519 §2), 여기서는 읽기 쉽게 자정부터 센 분으로 적어요.

```python
import base64, hmac, json

def t(hhmm):
    h, m = hhmm.split(":")
    return int(h) * 60 + int(m)

def clock(m):
    return f"{m // 60:02d}:{m % 60:02d}"

def sign(key, claims):                                # 내용 + 서명. 서명 키가 없으면 못 만들어요
    body = base64.urlsafe_b64encode(json.dumps(claims, sort_keys=True).encode()).decode()
    return body + "." + hmac.new(key, body.encode(), "sha256").hexdigest()[:16]

def read(key, token):                                 # 서명이 맞을 때만 내용을 믿어요
    body, _, sig = token.partition(".")
    good = hmac.new(key, body.encode(), "sha256").hexdigest()[:16]
    return json.loads(base64.urlsafe_b64decode(body)) if hmac.compare_digest(sig, good) else None

# 아래 값은 모두 연습용이에요
TOKEN_KEY, PLATFORM_KEY = b"practice-token-key", b"practice-platform-key"
SECRETS = {"report-worker": "practice-client-secret"}             # 토큰 서버가 아는 클라이언트 비밀
POLICY = {"report-worker": ("api://orders", {"orders:read"})}     # 계정 → 받는 곳, 허락된 범위
TRUST = {("platform", "batch/report-worker"): "report-worker"}    # 플랫폼의 누구를 어느 계정으로 믿나
LIFE, PROOF_LIFE = 5, 10                                          # 토큰·증명 수명(분)

def issue(account, scope, now):                       # 토큰 서버가 짧은 액세스 토큰을 써 줘요
    aud, allowed = POLICY[account]
    if scope not in allowed:
        return "거절: 허락되지 않은 범위"
    return sign(TOKEN_KEY, {"sub": account, "aud": aud, "scope": scope, "exp": now + LIFE})

def client_credentials(client_id, secret, scope, now):            # ② 비밀로 나를 증명해요
    if not hmac.compare_digest(SECRETS.get(client_id, ""), secret):
        return "거절: 클라이언트 인증 실패"
    return issue(client_id, scope, now)

def platform_proof(workload, now):                    # ③ 플랫폼이 도는 워크로드에 써 주는 증명
    return sign(PLATFORM_KEY, {"iss": "platform", "sub": workload, "aud": "token-server",
                               "exp": now + PROOF_LIFE})

def exchange(proof, scope, now):                      # 토큰 서버가 증명을 액세스 토큰으로 바꿔 줘요
    c = read(PLATFORM_KEY, proof)
    if c is None or now >= c["exp"] or c["aud"] != "token-server":
        return "거절: 증명이 맞지 않음"
    account = TRUST.get((c["iss"], c["sub"]))
    return issue(account, scope, now) if account else "거절: 믿기로 한 워크로드가 아님"

def api(name, need, token, now):                      # 받는 API: 서명 → 만료 → 받는 곳 → 범위
    c = read(TOKEN_KEY, token)
    if c is None:
        return "401 서명이 안 맞음"
    if now >= c["exp"]:
        return f"401 만료 (exp {clock(c['exp'])})"
    if c["aud"] != name:
        return f"401 받는 곳이 다름 (aud {c['aud']})"
    if need not in c["scope"].split():
        return "403 범위 부족"
    return f"200 (sub {c['sub']})"

def show(token):
    c = read(TOKEN_KEY, token)
    return f"sub={c['sub']} aud={c['aud']} scope={c['scope']} exp={clock(c['exp'])}"

tok = client_credentials("report-worker", "practice-client-secret", "orders:read", t("03:10"))
print("1) 03:10 비밀로 발급:", show(tok))
print("2) 03:12 주문 읽기:", api("api://orders", "orders:read", tok, t("03:12")))
print("3) 03:15 주문 읽기:", api("api://orders", "orders:read", tok, t("03:15")))
print("4) 03:12 결제 API에 같은 토큰:", api("api://payments", "payments:refund", tok, t("03:12")))
print("5) 03:12 주문 취소(orders:write):", api("api://orders", "orders:write", tok, t("03:12")))
proof = platform_proof("batch/report-worker", t("03:20"))
tok2 = exchange(proof, "orders:read", t("03:20"))
print("6) 03:20 증명으로 발급:", show(tok2))
print("7) 03:22 주문 읽기:", api("api://orders", "orders:read", tok2, t("03:22")))
other = platform_proof("batch/other-job", t("03:20"))
print("8) 03:20 다른 워크로드의 증명:", exchange(other, "orders:read", t("03:20")))
print("9) 03:30 낡은 증명:", exchange(proof, "orders:read", t("03:30")))
```

실행 결과

```text
1) 03:10 비밀로 발급: sub=report-worker aud=api://orders scope=orders:read exp=03:15
2) 03:12 주문 읽기: 200 (sub report-worker)
3) 03:15 주문 읽기: 401 만료 (exp 03:15)
4) 03:12 결제 API에 같은 토큰: 401 받는 곳이 다름 (aud api://orders)
5) 03:12 주문 취소(orders:write): 403 범위 부족
6) 03:20 증명으로 발급: sub=report-worker aud=api://orders scope=orders:read exp=03:25
7) 03:22 주문 읽기: 200 (sub report-worker)
8) 03:20 다른 워크로드의 증명: 거절: 믿기로 한 워크로드가 아님
9) 03:30 낡은 증명: 거절: 증명이 맞지 않음
```

3)번은 만료, 4)번은 받는 곳(`aud`), 5)번은 범위(`scope`)에서 막혀요. 토큰 하나가 새도 쓸 수 있는 시간, 장소, 일이 모두 좁아요. 6)번의 토큰은 1)번과 똑같이 생겨서 주문 API는 차이를 몰라요. 달라진 건 워커가 토큰 서버에 내민 것이에요.

## 왜 이렇게 돼요?

1. **밤에는 로그인 화면을 눌러 줄 사람이 없어요.** 그래서 프로그램은 자기 자격증명 자체로 허락을 받아요. RFC 6749 §4.4.1도 클라이언트 인증이 곧 허락이라 따로 인가 요청이 없다고 해요.
2. **수명이 짧을수록 훔친 쪽이 쓸 시간이 짧아요.** Kubernetes 문서는 오래 사는 토큰이 새면 그대로 악용될 수 있어 위험하다고 하고, OWASP 비밀 관리 가이드(Secrets Management Cheat Sheet)는 필요할 때 만들어 쓰는 임시 자격증명이 탈취 피해 범위를 크게 줄인다고 해요.
3. **워크로드마다 계정이 하나면 기록과 권한이 또렷해요.** Google Cloud 문서에 따르면 감사 기록(audit log)에는 서비스 계정 이름만 남고 어느 애플리케이션이 썼는지는 남지 않아요. 여럿이 한 계정을 쓰면 추적이 안 되고, 각자 필요한 권한이 쌓여 계정이 점점 넓어져요.
4. **겹쳐서 바꾸면 멈추지 않아요.** OWASP는 두 자격증명을 함께 받아 주는 서비스라면 새 자격증명을 먼저 넣고, 정해 둔 겹치는 기간에 쓰는 쪽을 옮긴 뒤, 옛것을 폐기하라고 해요. AWS Secrets Manager가 데이터베이스 비밀에 쓰는 사용자 번갈아 쓰기(alternating users) 전략도 교체 중에 비밀을 읽은 애플리케이션이 여전히 유효한 자격증명을 받게 해요.
5. **저장하지 않은 비밀은 샐 수 없어요.** 비밀 저장소에서 읽으려면 워커는 이미 저장소가 알아보는 신원이 있어야 해요. Google Cloud는 서비스 계정 열쇠를 두고, 그런 신원이 이미 있다면 열쇠를 비밀 저장소에 넣지 말고 그 신원으로 바로 인증하라고 해요. 이게 셋째 길이에요.

::: why
첫째 길에서 셋째 길로 갈수록 오래 사는 비밀이 줄어요. 첫째는 열쇠가 API까지 가고, 둘째는 비밀이 토큰 서버까지만 가고, 셋째는 저장한 비밀이 없어요. 새는 것이 곧 끝나는 것뿐이면 사고의 크기는 시간으로 묶여요.
:::

## 이럴 땐 조심해요

- **열쇠가 코드, 로그, 이미지에 들어가요.** Google Cloud는 열쇠를 소스 코드 저장소에 올렸다면 파일만 지워서는 부족하고 열쇠 자체를 바로 지우라고 해요. 변경 이력에 남고 이미 누가 봤을 수 있으니까요. OWASP는 평문 비밀을 로그에 남기지 말고, 컨테이너 이미지의 `ENV`·`ARG` 값으로 박지 말라고 해요. 환경 변수는 모든 프로세스가 볼 수 있고 로그나 덤프에 섞일 수 있다는 것도 짚어요.
- **넓은 계정 하나를 모두가 써요.** 권한이 없는 쪽이 권한 많은 쪽을 시켜서 일을 하게 만드는 **혼동된 대리인 문제(confused deputy problem, AWS IAM 문서의 정의)**가 생겨요. [기업의 1인 1에이전트](/wiki/ai-llm/enterprise-agents)에서 본 그 문제예요. OWASP의 사람이 아닌 신원 위험 목록(Non-Human Identities Top 10, 줄여서 NHI Top 10)에서 NHI5(과한 권한)와 NHI9(재사용)가 여기에 해당해요.
- **한 번도 안 바꾼 열쇠.** NHI7(오래 사는 비밀)에 해당해요. Google Cloud는 서비스 계정 열쇠를 적어도 90일마다 교체하라고 권해요.
- **겹침 없는 교체.** 위 실행 결과의 02:10 줄이에요. Google Cloud는 만료되는 열쇠를 교체 수단으로 쓰지 말라고 해요. 제때 못 바꾸면 장애가 나니까요.
- **시계가 어긋나요.** RFC 7519 §4.1.4는 만료 검사에 보통 몇 분을 넘지 않는 작은 여유(leeway)를 둘 수 있다고(MAY) 해요. 수명이 5분인데 서버 시계가 몇 분 틀리면 멀쩡한 토큰이 거절돼요.
- **사람이 서비스 계정을 써요.** OWASP 목록의 NHI10 항목이에요. Google Cloud는 열쇠로 인증하면 누가 그 열쇠를 썼는지 믿을 만하게 알 방법이 없다고 해요.
- **플랫폼 밖으로 나간 열쇠.** Google Cloud 문서의 말처럼 서비스 계정 열쇠는 어느 환경에서든 쓸 수 있어요. 노트북에 복사된 순간 플랫폼의 보호 밖이에요. 주소로 막는 [보안 그룹](/wiki/infra/security-group-ip)은 다른 층의 방어라 함께 써요.

### 공식 문서가 권하는 것

1. **오래 사는 열쇠 대신 임시 자격증명**: AWS IAM 모범 사례("워크로드는 IAM 역할의 임시 자격증명을 쓰게 하라"), Google Cloud("서비스 계정 열쇠는 가능하면 피하라").
2. **애플리케이션마다 전용 계정, 기본 계정은 쓰지 않기**: Google Cloud.
3. **일에 필요한 권한만(최소 권한)**: AWS IAM, OWASP 비밀 관리 가이드.
4. **교체는 자동으로, 유출이 의심되면 즉시**: OWASP 비밀 관리 가이드.
5. **비밀은 한곳에 모으고, 누가 어떤 비밀을 요청했는지 기록**: OWASP 비밀 관리 가이드.
6. **안 쓰는 계정과 열쇠는 끄고 지우기**: Google Cloud(지우기 전에 먼저 끄기), AWS IAM, OWASP NHI1(부실한 정리).
7. **받는 쪽은 자기 앞으로 온 토큰인지 검사**: Kubernetes("애플리케이션은 받아 줄 audience를 늘 정하고 확인하라"), RFC 7519 §4.1.3.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**사용자 계정**

사람의 것이에요. 로그인 화면에서 비밀번호나 패스키로 증명하고, 입사와 퇴사에 맞춰 생기고 사라져요. 기록에는 그 사람이 남아요.
:::
::: col
**서비스 계정**

워크로드의 것이에요. 열쇠, 비밀, 플랫폼의 증명으로 증명하고, 워크로드의 배포와 폐기에 맞춰 생기고 사라져요. 기록에는 그 워크로드가 남아요.
:::
::::

구간마다 쓰는 인증이 달라요. "관행"이라고 적은 줄은 표준이 정한 게 아니라 흔히 그렇게 한다는 뜻이에요.

| 구간 | 인증 | 근거 |
|---|---|---|
| 사람 → 사내 앱 | OIDC 로그인. [OAuth 2.0과 OpenID Connect](/wiki/cs/oauth-oidc) | 관행. OIDC는 OAuth 2.0 위의 신원 층이에요 |
| 서비스 → 모델 게이트웨이 | 게이트웨이가 발급한 키 | 관행. 예: LiteLLM의 가상 키는 키마다 쓸 모델을 제한하고 쓴 금액을 따로 세요 |
| 서비스 → 사내 서비스 | 클라이언트 자격증명으로 받은 토큰, 또는 워크로드 신원 | RFC 6749 §4.4, 각 플랫폼 문서 |
| MCP 클라이언트 → 원격 MCP 서버 | OAuth 2.1 액세스 토큰. [MCP 인증·보안](/wiki/ai-llm/mcp-auth-security) | MCP 사양(2026-07-28). 이 인가(authorization) 절차는 선택(OPTIONAL)이고 HTTP 전송에 써요. 표준 입출력(stdio) 서버는 환경에서 자격증명을 받아요 |
| 사용자 신원을 아래로 싣기 | 토큰 교환. [토큰 교환과 대리 호출](/wiki/cs/token-exchange) | RFC 8693 |

## 스스로 확인해 봐요

::: check
세 길 각각에서 비밀 저장소에 남는 것과, API에 내민 것이 새면 언제까지 통하는지 말해 보세요.

첫째 길은 열쇠가 남고, 새면 교체가 끝날 때까지(예시에서는 03:00까지) 통해요. 둘째 길은 클라이언트 비밀이 남고, 새어 나간 토큰은 5분 뒤 끝나요. 셋째 길은 남는 것이 없고, 토큰은 5분, 증명은 10분 뒤 끝나요.
:::

::: check
겹치는 시간 0분에서 02:10의 워커는 왜 401이었을까요? 순서를 어떻게 잡으면 멈추지 않을까요?

워커는 01:50에 읽은 옛 열쇠를 아직 들고 있는데, 주문 API가 02:00에 그 열쇠를 바로 끊었어요. 새 열쇠를 먼저 받아 주고, 쓰는 쪽이 모두 새 열쇠로 옮겨 간 뒤에 옛 열쇠를 끊으면 돼요. 겹치는 시간은 적어도 워커가 다시 읽는 간격(30분)만큼은 돼야 해요.
:::

::: check
03:12에 주문용 토큰을 결제 API에 내밀면 어떻게 되고, 토큰의 어느 칸이 막을까요?

401이에요. 토큰의 `aud` 값이 주문 API(`api://orders`)라서 결제 API는 자기 앞으로 온 토큰이 아니라고 거절해요. 그래서 토큰이 새도 한 곳에서만 통해요.
:::

::: check
배치 다섯 개가 서비스 계정 하나를 같이 쓴다고 해요. 생기는 문제를 내 말로 두 가지 이상 설명해 보세요.

기록에 계정 이름만 남아 어느 배치가 한 일인지 가릴 수 없어요. 다섯 배치의 권한이 한 계정에 쌓여 가장 좁은 배치도 가장 넓은 권한을 갖고요. 하나를 없앨 때 계정을 지워도 되는지 알기 어렵고, 열쇠 하나가 새면 다섯 배치의 권한이 한꺼번에 새요.
:::
