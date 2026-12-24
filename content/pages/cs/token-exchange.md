---
{
  "title": "토큰 교환과 대리 호출",
  "titleEn": "Token Exchange and Calling on Someone's Behalf",
  "summary": "사용자 토큰을 그대로 넘기지 않고, 받을 서비스 전용 토큰으로 바꿔서 대신 불러요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["oauth","token-exchange","delegation","security","audit"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-22",
  "links": [
    {"to":"cs/oauth-oidc","kind":"builds_on","reason":"OAuth에서 클라이언트가 토큰 엔드포인트에 grant_type 값을 보내 토큰을 받는 모양을 알면, 토큰 교환은 같은 엔드포인트에 사용자 토큰을 내밀고 다른 서비스용 토큰을 받는 grant_type 하나라는 게 보여요."},
    {"to":"cs/jwt","kind":"builds_on","reason":"JWT의 aud·sub·exp 클레임과 서명 확인을 알면, 하위 서비스가 넘겨받은 사용자 토큰을 aud 값으로 거절하는 이유와 교환한 토큰에 act 클레임이 어떻게 실리는지 읽혀요."},
    {"to":"ai-llm/mcp-auth-security","kind":"related","reason":"MCP 사양이 MCP 서버에 토큰 패스스루를 금지하는 규칙은, 토큰 교환과 대리 호출에서 보는 '받는 쪽(aud) 검사'와 '하위 서비스용 토큰은 따로 받기' 원칙을 MCP 서버에 그대로 적용한 거예요."},
    {"to":"cs/gateway-proxy-bff-sdk","kind":"related","reason":"API 게이트웨이와 리버스 프록시가 요청 앞에서 헤더를 바꿔 끼우는 자리라는 걸 알면, 사용자 토큰을 떼고 서비스 열쇠를 끼우는 대리 호출 프록시가 바로 그 자리에서 돈다는 게 보여요."}
  ],
  "sources": [
    {"title":"RFC 8693 OAuth 2.0 Token Exchange — §1, §1.1 Delegation vs. Impersonation, §2.1 Request, §2.2.1, §2.2.2, §2.3 Example, §3 Token Type Identifiers, §4.1 act, §4.4 may_act, §5 Security Considerations","url":"https://www.rfc-editor.org/rfc/rfc8693","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9700 Best Current Practice for OAuth 2.0 Security — §2.3 Access Token Privilege Restriction, §4.10.2 Audience-Restricted Access Tokens","url":"https://www.rfc-editor.org/rfc/rfc9700","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9068 JSON Web Token (JWT) Profile for OAuth 2.0 Access Tokens — §4 Validating JWT Access Tokens","url":"https://www.rfc-editor.org/rfc/rfc9068","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"MCP Specification 2026-07-28 — Authorization (Token Handling) and Authorization Security Considerations (Access Token Privilege Restriction)","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"MCP Security Best Practices (2026-07-28) — Token Passthrough, Confused Deputy Problem","url":"https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-22"},
    {"title":"Microsoft identity platform and OAuth 2.0 On-Behalf-Of flow (updated 2026-12-05)","url":"https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-on-behalf-of-flow","publisher":"Microsoft","kind":"official","accessed":"2026-12-22"},
    {"title":"Set up OAuth 2.0 On-Behalf-Of Token Exchange","url":"https://developer.okta.com/docs/guides/set-up-token-exchange/main/","publisher":"Okta","kind":"official","accessed":"2026-12-22"},
    {"title":"Norm Hardy, The Confused Deputy (or why capabilities might have been invented), ACM SIGOPS Operating Systems Review 22(4), 1988","url":"https://css.csail.mit.edu/6.566/2011/readings/confused-deputy.html","publisher":"ACM SIGOPS (course reading copy, MIT)","kind":"paper","accessed":"2026-12-22"},
    {"title":"Logging Cheat Sheet — Event attributes, Data to exclude","url":"https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"hmac, json, base64 — Python 3.9 documentation","url":"https://docs.python.org/3.9/library/hmac.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

미나가 우리 서버(assistant)에 "내 주문 보여 줘"라고 했어요. 우리 서버는 주문 서비스에 다시 물어봐야 해요. 손에는 미나가 우리 서버에 쓰라고 준 토큰이 있어요. 이걸 주문 서비스에 그대로 건네면 될까요?

이렇게 한 서비스가 사용자 대신 다른 서비스를 부르는 일은 흔해요. 그때 아래쪽 서비스는 세 가지를 알아야 해요.

1. **누구 권한인가요?** 미나의 권한이에요.
2. **누가 대신 불렀나요?** 우리 서버예요.
3. **나한테 쓰라고 준 토큰인가요?** 이 질문에 "아니요"라면 받으면 안 돼요.

받은 토큰을 그대로 넘기면 셋 다 흐려져요. 주문 서비스가 제대로 확인하면 "나한테 온 토큰이 아니네" 하고 거절해요. 확인을 안 하는 서비스는 받아 주는데, 그게 더 위험해요. 이 페이지는 그대로 넘기기, 서비스 자기 자격 증명 쓰기, 토큰 바꿔 받기, 자격 증명 바꿔 끼우는 프록시를 차례로 견줘요.

## 이름부터 알고 가요

- **대리 호출(calling on someone's behalf)**: A 서비스가 사용자 B를 위해 C 서비스를 부르는 일이에요. RFC 8693 §1.1은 두 가지로 나눠요.
  - **위임(delegation)**: A는 자기 신분을 그대로 가진 채 B의 대리인으로 행동해요. 이때 로그인 서버가 내주는 합성 토큰(composite token)에는 두 쪽 정보가 다 들어가요.
  - **가장(impersonation)**: 정해진 권한 범위 안에서 A가 B와 구별되지 않아요. A가 곧 B예요.
- **받는 쪽(audience, `aud` 클레임)**: 토큰을 누가 쓰라고 만들었는지 적은 칸이에요. RFC 9068 §4는 받는 서버가 `aud` 값에 자기 이름이 없으면 그 토큰을 거절해야 한다(MUST)고 해요.
- **범위(scope)**: 토큰이 허락하는 일의 목록이에요. 예: `orders:read`.
- **토큰 패스스루(token passthrough)**: 받은 토큰이 자기에게 발급됐는지 확인하지 않고 아래쪽 API에 그대로 넘기는 일이에요. MCP 보안 모범 사례 문서가 이렇게 정의하고 금지해요.
- **혼동된 대리인 문제(confused deputy problem)**: 권한을 가진 프로그램이 남의 요청에 속아 자기 권한을 엉뚱하게 쓰는 문제예요. Norm Hardy가 1988년에 컴파일러 예로 이름 붙였어요. 그 컴파일러는 자기 권한으로 청구 파일을 쓸 수 있었는데, 사용자가 출력 파일 이름으로 청구 파일을 주자 그걸 덮어썼어요.
- **토큰 교환(OAuth 2.0 Token Exchange, RFC 8693)**: 가진 토큰을 로그인 서버에 내밀고 다른 토큰을 받는 방법이에요. 받아 주는 쪽을 보안 토큰 서비스(Security Token Service, STS)라고 해요. 요청의 `grant_type` 값은 `urn:ietf:params:oauth:grant-type:token-exchange` 문자열이에요(§2.1). 주요 칸은 아래와 같아요.
  - `subject_token`(꼭): 누구를 대신하는지 나타내는 토큰. 보통 사용자 토큰이에요. `subject_token_type` 값으로 종류도 꼭 밝혀요.
  - `resource`나 `audience`(선택): 새 토큰을 쓸 곳. 앞은 주소(URI)로, 뒤는 논리적 이름으로 적어요.
  - `scope`(선택): 새 토큰에 원하는 범위.
  - `actor_token`(선택): 대신 행동하는 쪽의 토큰.
- **`act` 클레임(actor)**: 위임이 일어났다는 표시예요(§4.1). 예를 들어 `"act": {"sub": "assistant"}` 클레임은 "assistant가 대신 행동했다"는 뜻이에요. 비슷한 `may_act` 클레임은 "이 쪽이 대신 행동해도 된다"는 허락을 적어요(§4.4).
- **OBO(On-Behalf-Of) 흐름**: Microsoft가 부르는 대리 호출 방식이에요. Microsoft 문서는 이걸 OAuth에서 말하는 위임이라고 설명하지만, 요청 모양은 RFC 8693이 아니라 `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer` 요청에 `requested_token_use=on_behalf_of` 칸을 붙인 거예요.
- **감사 기록(audit log)**: 누가, 언제, 무엇을, 누구 대신 했고 결과가 어땠는지 남기는 기록이에요.

비유하면 **위임장**이에요. 사용자 토큰을 그대로 넘기는 건 친구에게 내 신분증을 빌려주는 거예요. 은행 창구는 신분증만 보고 친구를 나로 알아요. 토큰 교환은 공증 사무소(로그인 서버)에서 위임장을 새로 받는 거예요. 위임장에는 "미나가(sub) 이 은행 창구에서만(aud) 잔액 조회만(scope) 오늘 한 시간 동안(exp) 친구에게(act) 맡긴다"가 적혀 있어요.

## 처음엔 이렇게 생겼어요

| 누가 | 처음 상태 |
|---|---|
| 도구(클라이언트) | 미나의 사용자 토큰을 들고 우리 서버를 불러요 |
| 우리 서버(assistant) | 로그인 서버에 등록된 클라이언트 `assistant`, 연습용 비밀 `demo-secret` |
| 로그인 서버(Okta 같은 IdP) | 토큰에 서명해요. 교환 정책은 딱 한 줄이에요: `assistant` → `api://orders`, 범위는 `orders:read` 하나뿐 |
| 주문 서비스 | `aud` 값이 `api://orders`이고 필요한 범위가 있어야 받아요 |
| 결제 서비스 | `aud` 값이 `api://payments`여야 받아요 |
| 보고서 서비스 | 서명과 만료만 보고 `aud` 값은 **안 봐요** (일부러 넣은 나쁜 예) |
| 날씨 회사 API | 우리 사용자를 몰라요. 우리 회사에 준 API 열쇠만 받아요 |

미나의 사용자 토큰 안에는 이런 클레임이 들어 있어요. 지금 시각은 1000이에요.

```json
{"iss": "https://idp.example.com", "sub": "00u1mina", "aud": "api://assistant", "scope": "assistant", "exp": 1300}
```

## 한 칸씩 따라가 봐요

규칙은 이래요. **받은 토큰은 받은 곳에서 끝나요. 아래쪽을 부를 때는 그곳 전용 토큰을 로그인 서버에서 바꿔 받고, 그 토큰에는 누가 누구 대신인지 남겨요.**

::: sketch
```json
{"caption": "그대로 넘긴 사용자 토큰은 aud에서 막히거나 몰래 통하고, 교환한 토큰은 그 서비스 전용에 act가 남아요", "kind": "frames", "width": 920, "height": 516, "frames": [{"title": "처음", "add": [{"id": "a0", "type": "box", "x": 12, "y": 12, "w": 168, "h": 50, "label": "도구", "size": 20}, {"id": "s0", "type": "text", "x": 20, "y": 80, "label": "클라이언트", "tone": "gray", "size": 18}, {"id": "a1", "type": "box", "x": 194, "y": 12, "w": 168, "h": 50, "label": "우리 서버", "size": 20}, {"id": "s1", "type": "text", "x": 202, "y": 80, "label": "assistant", "tone": "gray", "size": 18}, {"id": "a2", "type": "box", "x": 376, "y": 12, "w": 168, "h": 50, "label": "로그인 서버", "size": 20}, {"id": "s2", "type": "text", "x": 384, "y": 80, "label": "Okta 같은 IdP", "tone": "gray", "size": 18}, {"id": "a3", "type": "box", "x": 558, "y": 12, "w": 168, "h": 50, "label": "주문 서비스", "size": 20}, {"id": "s3", "type": "text", "x": 566, "y": 80, "label": "aud 검사", "tone": "gray", "size": 18}, {"id": "a4", "type": "box", "x": 740, "y": 12, "w": 168, "h": 50, "label": "보고서 서비스", "size": 20}, {"id": "s4", "type": "text", "x": 748, "y": 80, "label": "aud 안 봄", "tone": "gray", "size": 18}, {"id": "sep", "type": "line", "x": 14, "y": 280, "x2": 906, "y2": 280, "tone": "gray"}, {"id": "m0a", "type": "arrow", "x": 102, "y": 100, "x2": 272, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 82, "y": 108, "w": 209, "h": 36, "label": "Bearer 사용자 토큰", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "우리 서버 검사: 서명 ✓ · exp 1300 > 지금 1000 ✓ · aud ✓", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "이 토큰을 쓰라고 받은 곳: 우리 서버 (api://assistant)", "size": 19}, {"id": "c0", "type": "box", "x": 12, "y": 292, "w": 440, "h": 212}, {"id": "c0h", "type": "text", "x": 28, "y": 316, "label": "사용자 토큰 (미나 → 우리 서버)", "size": 20}, {"id": "c0r0", "type": "text", "x": 28, "y": 352, "label": "sub = 00u1mina", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 384, "label": "aud = api://assistant", "tone": "blue", "size": 19}, {"id": "c0r2", "type": "text", "x": 28, "y": 416, "label": "scope = assistant", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 448, "label": "exp = 1300", "size": 19}, {"id": "c0r4", "type": "text", "x": 28, "y": 480, "label": "act = (없음)", "size": 19}, {"id": "c1", "type": "box", "x": 468, "y": 292, "w": 440, "h": 212}, {"id": "c1h", "type": "text", "x": 484, "y": 316, "label": "교환한 토큰", "tone": "gray", "size": 20}, {"id": "c1r0", "type": "text", "x": 484, "y": 352, "label": "(아직 없음)", "tone": "gray", "size": 19}], "note": "도구가 미나의 사용자 토큰으로 우리 서버를 불렀어요. 우리 서버는 서명과 만료, 그리고 **aud 값이 자기(api://assistant)인지** 확인해요. 이 토큰은 ==우리 서버 몫==이에요.", "guess": {"ask": "이 토큰을 주문 서비스에 그대로 보내면?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "① 그대로 → 주문", "remove": ["d2"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 636, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 315, "y": 108, "w": 290, "h": 36, "label": "Bearer 사용자 토큰 (그대로)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 636, "y": 158, "x2": 284, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 324, "y": 166, "w": 273, "h": 36, "label": "401 aud=api://assistant", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "주문 서비스: aud = api://assistant ≠ api://orders → 거절", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 384, "label": "aud = api://assistant", "tone": "red", "size": 19}], "note": "우리 서버가 그 토큰을 주문 서비스에 **그대로** 넘겨요. 주문 서비스는 aud 값이 `api://assistant` 값이라서 ==자기 몫이 아니라고== 401로 거절해요.", "guess": {"ask": "aud를 안 보는 보고서 서비스라면?", "choices": ["200", "401"], "answer": ["200"]}}, {"title": "② 그대로 → 보고서", "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 818, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 406, "y": 108, "w": 290, "h": 36, "label": "Bearer 사용자 토큰 (그대로)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 158, "x2": 284, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 466, "y": 166, "w": 170, "h": 36, "label": "200 (잘못 받음)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "보고서 서비스: 서명 ✓ exp ✓ · aud는 안 봐요 → 받아요", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "보고서 기록: sub=00u1mina act=- (대신 부른 흔적 없음)", "size": 19}, {"id": "c0r4", "type": "text", "x": 28, "y": 480, "label": "act = (없음)", "tone": "red", "size": 19}], "note": "aud 값을 안 보는 보고서 서비스는 같은 토큰을 ==받아 줘요==. 기록에는 `sub=00u1mina act=-` 한 줄만 남아요. 우리 서버가 대신 불렀다는 사실도, 범위를 좁힌 흔적도 **없어요**.", "guess": {"ask": "주문 서비스가 받아 줄 토큰은 어떻게 얻을까요?", "choices": ["aud를 고쳐 쓰기", "로그인 서버에서 바꿔 받기"], "answer": ["로그인 서버에서 바꿔 받기"]}}, {"title": "③ 교환 요청", "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 454, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 129, "y": 108, "w": 480, "h": 36, "label": "token-exchange · subject_token=사용자 토큰", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 158, "x2": 454, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 136, "y": 166, "w": 466, "h": 36, "label": "audience=api://orders · scope=orders:read", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "로그인 서버 검사: assistant 인증 ✓ · subject_token 서명·exp·aud ✓", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "정책: assistant → api://orders · 허용 범위 orders:read ✓", "size": 19}, {"id": "c0h", "type": "text", "x": 28, "y": 316, "label": "사용자 토큰 (미나 → 우리 서버)", "tone": "red", "size": 20}, {"id": "c0r1", "type": "text", "x": 28, "y": 384, "label": "aud = api://assistant", "size": 19}, {"id": "c0r4", "type": "text", "x": 28, "y": 480, "label": "act = (없음)", "size": 19}], "note": "이번엔 우리 서버가 로그인 서버에 **토큰 교환**을 요청해요. `subject_token` 칸에 사용자 토큰을 담고, 목적지 `api://orders` 값과 범위 `orders:read` 값을 함께 보내고, 자기 클라이언트 비밀로 인증해요. 로그인 서버는 ==정책 한 줄==을 확인해요.", "guess": {"ask": "새 토큰의 sub는 누구일까요?", "choices": ["00u1mina", "assistant"], "answer": ["00u1mina"]}}, {"title": "④ 새 토큰", "remove": ["m1a", "m1c"], "add": [{"id": "m0a", "type": "arrow", "x": 454, "y": 100, "x2": 284, "y2": 100, "tone": "blue"}, {"id": "m0c", "type": "box", "x": 206, "y": 108, "w": 327, "h": 36, "label": "access_token · Bearer · 60초", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "sub는 그대로 미나 · aud·scope·exp는 새로 · act에 assistant", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "issued_token_type = …:token-type:access_token", "size": 19}, {"id": "c0h", "type": "text", "x": 28, "y": 316, "label": "사용자 토큰 (미나 → 우리 서버)", "size": 20}, {"id": "c1h", "type": "text", "x": 484, "y": 316, "label": "교환한 토큰", "size": 20}, {"id": "c1r0", "type": "text", "x": 484, "y": 352, "label": "sub = 00u1mina", "tone": "red", "size": 19}, {"id": "c1r1", "type": "text", "x": 484, "y": 384, "label": "aud = api://orders", "tone": "red", "size": 19}, {"id": "c1r2", "type": "text", "x": 484, "y": 416, "label": "scope = orders:read", "tone": "red", "size": 19}, {"id": "c1r3", "type": "text", "x": 484, "y": 448, "label": "exp = 1060 (60초)", "tone": "red", "size": 19}, {"id": "c1r4", "type": "text", "x": 484, "y": 480, "label": "act.sub = assistant", "tone": "red", "size": 19}], "note": "로그인 서버가 새 토큰을 줘요. sub 값은 그대로 미나, aud 값은 **api://orders**, 범위는 **orders:read** 하나, 수명은 60초예요. 그리고 ==act 클레임에 assistant==가 적혀요.", "guess": {"ask": "주문 서비스는 새 토큰을 받을까요?", "choices": ["받아요", "거절해요"], "answer": ["받아요"]}}, {"title": "⑤ 새 토큰 → 주문", "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 636, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 356, "y": 108, "w": 209, "h": 36, "label": "Bearer 교환한 토큰", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 636, "y": 158, "x2": 284, "y2": 158, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 430, "y": 166, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "주문 서비스: aud = api://orders ✓ · scope orders:read ✓", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "주문 기록: sub=00u1mina act=assistant", "size": 19}, {"id": "c1r0", "type": "text", "x": 484, "y": 352, "label": "sub = 00u1mina", "size": 19}, {"id": "c1r1", "type": "text", "x": 484, "y": 384, "label": "aud = api://orders", "tone": "blue", "size": 19}, {"id": "c1r2", "type": "text", "x": 484, "y": 416, "label": "scope = orders:read", "tone": "blue", "size": 19}, {"id": "c1r3", "type": "text", "x": 484, "y": 448, "label": "exp = 1060 (60초)", "size": 19}, {"id": "c1r4", "type": "text", "x": 484, "y": 480, "label": "act.sub = assistant", "tone": "blue", "size": 19}], "note": "새 토큰으로 주문 서비스를 불러요. aud와 범위가 맞아서 **200**이에요. 기록에 `sub=00u1mina act=assistant` 줄이 남아 ==누가 누구 대신 불렀는지== 보여요.", "guess": {"ask": "결제 서비스용(payments:refund)으로 바꿔 달라면?", "choices": ["새 토큰", "invalid_target"], "answer": ["invalid_target"]}}, {"title": "⑥ 결제용 교환", "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 454, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 101, "y": 108, "w": 536, "h": 36, "label": "audience=api://payments · scope=payments:refund", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 454, "y": 158, "x2": 284, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 249, "y": 166, "w": 240, "h": 36, "label": "error: invalid_target", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "정책에 (assistant, api://payments) 줄이 없어요 → invalid_target", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "교환한 토큰을 결제 서비스에 내밀어도 401 (aud=api://orders)", "size": 19}, {"id": "c1r1", "type": "text", "x": 484, "y": 384, "label": "aud = api://orders", "size": 19}, {"id": "c1r2", "type": "text", "x": 484, "y": 416, "label": "scope = orders:read", "size": 19}, {"id": "c1r4", "type": "text", "x": 484, "y": 480, "label": "act.sub = assistant", "size": 19}], "note": "결제 서비스용으로 바꿔 달라고 하면, 정책에 그런 줄이 없어서 로그인 서버가 **invalid_target** 오류로 거절해요. 주문용 토큰을 결제 서비스에 내밀어도 ==aud가 달라 401==이에요."}, {"title": "정리", "remove": ["m0a", "m0c", "m1a", "m1c"], "add": [{"id": "d1", "type": "text", "x": 24, "y": 226, "label": "그대로 넘기면: 주문은 거절, 보고서는 잘못 받음 (흔적 없음)", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "바꿔 받으면: 그 서비스 전용 · 좁은 범위 · 60초 · act 기록", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 384, "label": "aud = api://assistant", "tone": "gray", "size": 19}, {"id": "c0r4", "type": "text", "x": 28, "y": 480, "label": "act = (없음)", "tone": "gray", "size": 19}, {"id": "c1r1", "type": "text", "x": 484, "y": 384, "label": "aud = api://orders", "tone": "blue", "size": 19}, {"id": "c1r2", "type": "text", "x": 484, "y": 416, "label": "scope = orders:read", "tone": "blue", "size": 19}, {"id": "c1r4", "type": "text", "x": 484, "y": 480, "label": "act.sub = assistant", "tone": "blue", "size": 19}], "note": "정리해요. 그대로 넘기면 제대로 확인하는 곳은 거절하고, 확인 안 하는 곳은 ==흔적 없이== 받아요. 바꿔 받으면 그 서비스 전용, 좁은 범위, 짧은 수명에 **act 기록**까지 붙어요."}]}
```
:::

위 다섯 상자가 등장인물이에요. 화살표 아래 카드가 오가는 메시지이고, 빨간 것이 이번 단계의 일이에요. 아래 두 카드는 토큰의 속이에요. 왼쪽은 미나가 우리 서버에 준 사용자 토큰, 오른쪽은 교환으로 받은 새 토큰이에요.

같은 이야기를 코드로 돌려 볼게요. 로그인 서버는 연습용 키로 서명하는 장난감이고, 하위 서비스들은 그 키로 서명을 확인해요. 실제 로그인 서버는 비밀키로 서명하고, 받는 쪽은 공개키로 확인해요.

```python
import base64, hashlib, hmac, json

KEY = b"demo-idp-key"      # 연습용. 실제 IdP는 비밀키로 서명하고, 받는 쪽은 공개키로 확인해요
ISS, NOW = "https://idp.example.com", 1000

def sign(claims):                                      # 로그인 서버가 토큰을 만들어요
    body = base64.urlsafe_b64encode(json.dumps(claims, sort_keys=True).encode()).decode()
    return body + "." + hmac.new(KEY, body.encode(), "sha256").hexdigest()[:16]

def read(token):                                       # 서명이 맞을 때만 내용을 믿어요
    body, _, sig = token.partition(".")
    if not hmac.compare_digest(sig, hmac.new(KEY, body.encode(), "sha256").hexdigest()[:16]):
        return None
    return json.loads(base64.urlsafe_b64decode(body))

# 미나가 우리 서버(assistant)에 쓰라고 받은 토큰
user_token = sign({"iss": ISS, "sub": "00u1mina", "aud": "api://assistant",
                   "scope": "assistant", "exp": 1300})

# ── 하위 서비스 세 곳: 두 곳은 aud를 보고, 한 곳은 안 봐요 ──
def service(name, check_aud=True):
    log = []
    def handle(token, need):
        c = read(token)
        if c is None or NOW >= c["exp"]:
            return "401 invalid_token"
        if check_aud and c["aud"] != "api://" + name:
            return f"401 aud={c['aud']} (내 것 아님)"
        if check_aud and need not in c["scope"].split():
            return "403 insufficient_scope"
        log.append(f"sub={c['sub']} act={c.get('act', {}).get('sub', '-')}")
        return "200"
    handle.log = log
    return handle

orders, payments, reports = service("orders"), service("payments"), service("reports", check_aud=False)

# ── 로그인 서버의 토큰 교환(RFC 8693). 누가 어디로 무엇을 받을지는 정책으로 정해요 ──
CLIENTS = {"assistant": "demo-secret"}
POLICY = {("assistant", "api://orders"): {"orders:read"}}

def token_exchange(client_id, secret, subject_token, audience, scope):
    if CLIENTS.get(client_id) != secret:
        return {"error": "invalid_client"}
    c = read(subject_token)
    if c is None or NOW >= c["exp"] or c["aud"] != "api://" + client_id:
        return {"error": "invalid_request"}            # 만료됐거나 나에게 온 토큰이 아니면 못 바꿔요
    allowed = POLICY.get((client_id, audience))
    if allowed is None:
        return {"error": "invalid_target"}
    if not set(scope.split()) <= allowed:
        return {"error": "invalid_scope"}
    new = sign({"iss": ISS, "sub": c["sub"], "aud": audience, "scope": scope,
                "exp": min(c["exp"], NOW + 60), "act": {"sub": client_id}})
    return {"access_token": new, "token_type": "Bearer", "expires_in": 60,
            "issued_token_type": "urn:ietf:params:oauth:token-type:access_token"}

# ── 바깥 회사 API 앞의 프록시: 사용자 토큰을 떼고 우리 열쇠를 끼워요 ──
VENDOR_KEY = "vk_live_9f8e7d6c"                        # 도구도 사용자도 못 보는 열쇠
AUDIT = []

def weather_vendor(headers):                           # 바깥 회사는 자기 열쇠만 알아요
    return "200" if headers.get("X-Api-Key") == VENDOR_KEY else "401"

def proxy(headers, path):
    c = read(headers.get("Authorization", "").removeprefix("Bearer "))
    if c is None or c["aud"] != "api://assistant":
        return "401"
    out = {k: v for k, v in headers.items() if k != "Authorization"}   # 사용자 토큰을 떼고
    out["X-Api-Key"] = VENDOR_KEY                                          # 우리 열쇠를 끼워요
    status = weather_vendor(out)
    AUDIT.append(f"t={NOW} user={c['sub']} via=assistant GET {path} → {status}")
    return status

print("1) 그대로 → 주문:", orders(user_token, "orders:read"))
print("2) 그대로 → 보고서:", reports(user_token, "reports:read"), "· 기록", reports.log)
r = token_exchange("assistant", "demo-secret", user_token, "api://orders", "orders:read")
c = read(r["access_token"])
print(f"3) 교환 → {r['token_type']}, {r['expires_in']}초")
print(f"   새 토큰: sub={c['sub']} aud={c['aud']} scope={c['scope']} exp={c['exp']} act={c['act']}")
print("4) 새 토큰 → 주문:", orders(r["access_token"], "orders:read"), "· 기록", orders.log)
print("5) 새 토큰 → 결제:", payments(r["access_token"], "payments:refund"))
print("6) 결제용 교환 →", token_exchange("assistant", "demo-secret", user_token, "api://payments", "payments:refund"))
other = sign({"iss": ISS, "sub": "00u1mina", "aud": "api://reports", "scope": "reports:read", "exp": 1300})
print("7) 남의 토큰 교환 →", token_exchange("assistant", "demo-secret", other, "api://orders", "orders:read"))
print("8) 프록시 → 날씨:", proxy({"Authorization": "Bearer " + user_token}, "/forecast"))
print("   감사 기록:", AUDIT[0])
print("   기록에 열쇠가 있나요?", VENDOR_KEY in AUDIT[0])
```

실행 결과

```text
1) 그대로 → 주문: 401 aud=api://assistant (내 것 아님)
2) 그대로 → 보고서: 200 · 기록 ['sub=00u1mina act=-']
3) 교환 → Bearer, 60초
   새 토큰: sub=00u1mina aud=api://orders scope=orders:read exp=1060 act={'sub': 'assistant'}
4) 새 토큰 → 주문: 200 · 기록 ['sub=00u1mina act=assistant']
5) 새 토큰 → 결제: 401 aud=api://orders (내 것 아님)
6) 결제용 교환 → {'error': 'invalid_target'}
7) 남의 토큰 교환 → {'error': 'invalid_request'}
8) 프록시 → 날씨: 200
   감사 기록: t=1000 user=00u1mina via=assistant GET /forecast → 200
   기록에 열쇠가 있나요? False
```

한 줄씩 읽어 볼게요.

- **1)** 주문 서비스는 `aud` 값을 보고 거절해요. 우리 서버에 온 토큰이지 주문 서비스에 온 토큰이 아니니까요.
- **2)** 보고서 서비스는 받아 줘요. 그런데 기록에는 `act=-` 한 줄만 남아서, 우리 서버가 대신 불렀다는 흔적이 없어요. 겉으론 성공이지만 사고예요.
- **3)** 교환한 토큰은 `aud` 값이 주문 서비스로 바뀌고, 범위는 `orders:read` 하나로 좁아지고, 수명은 60초예요. `sub` 값은 그대로 미나이고, `act` 클레임에 우리 서버가 적혀요.
- **4)** 주문 서비스가 받아요. 기록에 미나와 우리 서버가 둘 다 남아요.
- **5)** 그 새 토큰을 결제 서비스에 내밀면 거절돼요. 한 곳에서 새어도 다른 곳에선 못 써요.
- **6)** 정책에 없는 곳(결제)으로는 바꿔 주지 않아요. RFC 8693 §2.2.2는 이럴 때 `invalid_target` 오류를 쓰라고(SHOULD) 해요.
- **7)** 우리 서버에 온 게 아닌 토큰(보고서용)은 바꿔 주지 않아요. RFC 8693은 맞지 않는 `subject_token` 값에는 `invalid_request` 오류를 쓰라고(MUST) 해요. 이 점검 자체는 이 예시의 정책이고, Microsoft의 OBO 흐름도 넘겨받은 토큰의 `aud` 값이 요청한 앱이어야 한다는 같은 규칙을 둬요.
- **8)** 바깥 회사 API는 우리 사용자를 몰라요. 그래서 프록시가 사용자 토큰을 확인한 뒤 **떼어 내고**, 우리 회사 열쇠를 끼워 보내요. 누가 썼는지는 감사 기록에만 남고, 기록에 열쇠는 없어요(`False`).

## 왜 이렇게 돼요?

1. **`aud` 검사가 경계선이에요.** RFC 9700 §2.3은 액세스 토큰을 특정 자원 서버로 묶으라고(SHOULD) 하고, 자원 서버는 요청마다 그 토큰이 자기 몫인지 확인해서 아니면 거절해야 한다(MUST)고 해요. 이 선이 있어야 한 서비스에서 새어 나간 토큰이 다른 서비스에서 통하지 않아요.
2. **그대로 넘기면 이 선을 스스로 넘는 거예요.** MCP 보안 모범 사례 문서는 패스스루의 위험을 이렇게 꼽아요. 아래쪽의 속도 제한·요청 검사 같은 통제를 우회하게 되고, 기록에 엉뚱한 주체가 남아 추적이 어렵고, 한 서비스를 뚫은 공격자가 그 토큰으로 이어진 다른 서비스까지 들어갈 수 있어요. 아래쪽 API가 토큰을 중간 서버에서 온 것처럼 믿거나 이미 검증된 것으로 착각하는 혼동된 대리인 문제도 생겨요.
3. **교환하면 세 가지를 바꿀 수 있어요.** 받는 쪽(`aud`)을 새 목적지로, 범위를 꼭 필요한 만큼으로, 수명을 짧게요. RFC 8693 §5도 위임된 권한이 남용될 위험을 줄이는 방법으로 `scope` 클레임과 짧은 수명을 들어요.
4. **`act` 클레임이 "누가 누구 대신"을 남겨요.** 주문 서비스는 `sub` 값으로 미나의 권한을, `act` 값으로 대신 부른 서버를 알아요. 여러 번 거친 호출이면 `act` 클레임 안에 이전 `act` 클레임이 겹겹이 들어가요. 접근 결정에는 맨 위 클레임과 지금 행동하는 쪽만 보고, 안쪽의 이전 행동자는 참고용이에요(§4.1).
5. **정책은 로그인 서버 한곳에 있어요.** 누가 어디로 무엇을 바꿔 받을 수 있는지 로그인 서버가 정하니, 하위 서비스는 토큰만 확인하면 돼요. Okta의 OBO 토큰 교환도 API 서비스 유형의 앱이 자기 클라이언트 ID와 비밀로 인증하고 `subject_token`, `audience`, `scope` 값을 보내요. 받은 토큰의 `sub` 값은 원래 사용자이고, `act` 값에 그 앱의 클라이언트 ID가 들어가요.
6. **교환을 요청하는 쪽도 인증해요.** RFC 8693 §2.1은 클라이언트 인증 방식을 로그인 서버가 정하게 하면서, 인증을 빼면 훔친 토큰을 STS를 통해 다른 토큰으로 바꿀 수 있다고 경고해요.

::: why
토큰 하나가 "누구의", "어디서", "무엇을", "언제까지"를 모두 담고 있어요. 그대로 넘기면 "어디서"가 틀린 채로 흘러가고, 교환하면 로그인 서버가 네 칸을 새 목적지에 맞게 다시 써 주고 "누가 대신"까지 덧붙여요.
:::

## 이럴 땐 조심해요

- **"서비스 열쇠 + 사용자 번호" 방식의 함정**: 우리 서버가 자기 자격 증명으로 부르고 사용자 번호는 헤더로 알려 주는 방식이에요. 단순하지만 하위 서비스는 우리 서버가 말하는 사용자를 그냥 믿어야 해요. 우리 서버가 뚫리면 아무 사용자로나 행동할 수 있고, 사용자의 동의나 범위는 하위 서비스에서 확인할 길이 없어요.
- **교환 정책을 넓게 열지 마요.** "assistant는 아무 곳으로나 아무 범위로" 같은 정책이면 교환이 패스스루와 다를 게 없어요. 목적지와 범위를 짝지어 허락해요.
- **새 토큰은 짧게, 새로 받기 없이**: RFC 8693 §2.2.1은 임시 자격 증명끼리 바꿀 때는 보통 리프레시 토큰을 주지 않는다고 해요. Okta 문서도 서비스 앱의 교환에서는 `offline_access`나 OpenID Connect 범위를 요청할 수 없어서 리프레시 토큰과 ID 토큰이 오지 않는다고 해요.
- **대리 사슬이 길어질 수 있어요.** A → B → C로 이어지면 `act` 클레임 안에 `act` 클레임이 쌓여요. Okta 문서는 이 사슬을 행동자 다섯까지로 제한해요.
- **Microsoft OBO를 쓴다면**: 넘겨받은 토큰(`assertion`)의 `aud` 값이 OBO를 요청하는 그 앱이어야 해요. 다른 앱용 토큰은 바꾸지 말고 거절하라고 해요. OBO는 사용자 주체에만 되고, 앱만의 토큰은 클라이언트 자격 증명 흐름을 쓰라고 해요. SPA는 액세스 토큰을 중간의 기밀 클라이언트에 넘겨 그쪽이 OBO를 하라고 해요.
- **중간 서버가 받은 토큰을 클라이언트로 되돌려 주지 마요.** Microsoft 문서는 중간 서버가 받은 액세스 토큰을 원래 받는 곳 말고 다른 데로 보내지 말라고 경고해요.
- **프록시는 목적지를 고정해요.** 요청에 실린 주소로 아무 데나 대신 부르면 프록시 자체가 혼동된 대리인이 돼요. 허용 목록에 있는 곳만 부르고, 바꿔 끼우는 열쇠도 목적지마다 따로 둬요.
- **감사 기록에 무엇을 남길까요?** OWASP 로깅 가이드는 언제, 어디서, 누가, 무엇을 했고 결과가 어땠는지 남기라고 해요. 그리고 액세스 토큰, 비밀번호, 암호화 키 같은 비밀은 빼고, 세션 ID는 필요하면 해시로 바꿔 남기라고 해요. 대리 호출이라면 `sub`(누구 대신), `act`(누가), `aud`(어디로), `scope`, 결과를 남기면 돼요.

## 비슷한 것과 견줘 봐요

| 방법 | 하위 서비스가 받는 것 | 누가 했는지 | 쓸 만한 곳 |
|---|---|---|---|
| 그대로 넘기기 | 우리 서버 몫의 사용자 토큰 | 기록에 사용자만 남아요 | 쓰지 마요. `aud` 검사에 걸리거나, 안 걸리면 더 위험해요 |
| 서비스 열쇠 + 사용자 번호 | 우리 서버의 자격 증명 | 우리 서버가 말하는 대로 | 하위 서비스가 우리 서버를 완전히 믿을 때만 |
| 토큰 교환(RFC 8693, OBO) | 그 서비스 전용·좁은 범위·짧은 토큰 | `sub` 칸과 `act` 칸에 둘 다 | 같은 로그인 서버를 믿는 서비스끼리 |
| 열쇠 바꿔 끼우는 프록시 | 우리 회사 열쇠 | 프록시의 감사 기록에만 | 우리 사용자를 모르는 바깥 회사 API |

:::: compare
::: col
**그대로 넘기기 (패스스루)**

신분증을 빌려주는 것과 같아요. 받는 곳은 우리 서버를 거쳤는지 몰라요. 범위는 처음 토큰만큼 넓고, 기록에는 미나만 남아요. MCP 사양은 MCP 서버에 이걸 금지해요(MUST NOT).
:::
::: col
**바꿔 받기 (토큰 교환)**

위임장을 새로 받는 것과 같아요. 받는 곳 전용이고, 범위는 좁고, 수명은 짧아요. 미나(`sub`)와 우리 서버(`act`)가 함께 적혀 기록으로 따라갈 수 있어요. 대신 로그인 서버에 한 번 더 다녀와야 해요.
:::
::::

::: fold
**JavaScript를 안다면**

프록시에서 사용자 토큰을 떼고 열쇠를 끼우는 일은 객체 구조 분해(destructuring)로 짧게 써요. 떼어 낸 `authorization` 값은 아래로 보내지 않아요.

```javascript
const incoming = { authorization: "Bearer user-token", accept: "application/json" };
const { authorization, ...rest } = incoming;              // 사용자 토큰을 떼고
const outgoing = { ...rest, "x-api-key": "vk_live_9f8e7d6c" };   // 우리 열쇠를 끼워요
console.log(Object.keys(outgoing));
console.log(JSON.stringify(outgoing).includes("user-token"));
```

실행 결과

```text
[ 'accept', 'x-api-key' ]
false
```
:::

## 스스로 확인해 봐요

::: check
보고서 서비스가 사용자 토큰을 받아 준 2)번은 왜 "성공"이 아니라 사고일까요? 내 말로 두 가지 이상 설명해 보세요.

첫째, 보고서 서비스는 `aud` 값을 안 봐서 다른 서비스 몫의 토큰을 받아 줬어요. 그 토큰을 가진 누구든 보고서 서비스에 들어올 수 있어요. 둘째, 기록에 `act=-` 한 줄만 남아서 우리 서버가 대신 불렀다는 사실이 사라졌어요. 셋째, 범위가 받는 곳에 맞춰 좁혀지지 않았어요.
:::

::: check
교환한 토큰의 `sub` 값과 `act.sub` 값은 각각 누구이고, 주문 서비스는 접근을 결정할 때 무엇을 볼까요?

`sub` 값은 미나(`00u1mina`), `act.sub` 값은 우리 서버(`assistant`)예요. 주문 서비스는 맨 위 클레임(`aud`, `scope`, `sub`, `exp`)과 지금 행동하는 쪽(`act`)을 봐요. `act` 안에 더 들어 있는 이전 행동자는 참고용이에요(RFC 8693 §4.1).
:::

::: check
6)번에서 결제 서비스용 교환이 `invalid_target` 오류로 막혔어요. 어디를 바꾸면 허락되고, 그렇게 해도 되는지는 어떻게 판단할까요?

로그인 서버의 교환 정책에 (`assistant`, `api://payments`) 줄과 허락할 범위를 더하면 돼요. 그 전에 우리 서버가 정말 미나 대신 환불을 해야 하는지, 범위는 가장 좁게 줄 수 있는지 따져요. 정책을 넓게 열면 교환이 패스스루와 다를 게 없어져요.
:::

::: check
안 보고 다시 써 보기: 우리 서버가 주문 서비스용 토큰을 받으려고 로그인 서버에 보내는 교환 요청의 칸을 적어 보세요.

`grant_type=urn:ietf:params:oauth:grant-type:token-exchange`, `subject_token`(미나의 사용자 토큰), `subject_token_type=urn:ietf:params:oauth:token-type:access_token`, `audience=api://orders`(또는 `resource`), `scope=orders:read`, 그리고 우리 서버의 클라이언트 인증이에요. 응답에는 `access_token`, `issued_token_type`, `token_type`, 권장되는 `expires_in` 값이 와요.
:::
