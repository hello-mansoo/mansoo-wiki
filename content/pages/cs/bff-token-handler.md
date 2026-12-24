---
{
  "title": "BFF와 토큰 핸들러 패턴",
  "titleEn": "The BFF and Token Handler Pattern",
  "summary": "로그인 서버의 토큰은 우리 서버 금고에 두고, 도구에는 우리 서버에서만 통하는 세션 토큰만 줘요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["oauth","bff","session","token","security"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-22",
  "links": [
    {"to":"cs/oauth-oidc","kind":"builds_on","reason":"인가 코드 흐름에서 PKCE와 state 값이 어떻게 오가는지 알아야, BFF와 토큰 핸들러 패턴이 그 흐름 가운데 코드 교환과 토큰 보관만 서버로 옮긴 것이라는 게 보여요."},
    {"to":"cs/access-refresh-token","kind":"builds_on","reason":"액세스 토큰은 짧게 살고 리프레시 토큰은 오래 산다는 차이를 알면, BFF가 리프레시 토큰은 금고에 잠그고 액세스 토큰은 만료 직전까지만 캐시하는 이유가 보여요."},
    {"to":"cs/cookie-session-storage","kind":"builds_on","reason":"세션 ID는 아무 뜻 없는 번호이고 뜻은 서버의 세션 표에만 있다는 걸 알면, BFF가 도구에게 주는 세션 토큰이 바로 그 세션 ID라는 게 보여요."},
    {"to":"cs/hash-encrypt-encode","kind":"builds_on","reason":"해시는 되돌릴 수 없고 암호화는 키로 되돌릴 수 있어요. 그래서 BFF는 다시 볼 필요 없는 세션 토큰은 해시로, 다시 꺼내 써야 하는 리프레시 토큰은 암호화로 저장해요."},
    {"to":"cs/gateway-proxy-bff-sdk","kind":"related","reason":"API 게이트웨이·리버스 프록시·BFF·SDK 가운데 BFF가 한 프런트엔드만을 위한 서버라는 자리를 먼저 잡으면, 토큰 핸들러 패턴은 그 BFF에 토큰 보관과 교환을 맡긴 것으로 읽혀요."},
    {"to":"cs/token-exchange","kind":"then","reason":"BFF가 금고의 사용자 토큰으로 하위 서비스를 부를 때, 그 토큰을 그대로 넘길지 받을 서비스 전용 토큰으로 바꿀지는 토큰 교환과 대리 호출에서 이어서 봐요."}
  ],
  "sources": [
    {"title":"RFC 10017 OAuth 2.0 for Browser-Based Applications (BCP 212, August 2026; was draft-ietf-oauth-browser-based-apps-27) — §6.1 Backend For Frontend (6.1.1, 6.1.2.2, 6.1.2.3, 6.1.3.2, 6.1.3.3, 6.1.3.6, 6.1.4), §6.2 Token-Mediating Backend","url":"https://www.rfc-editor.org/rfc/rfc10017","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 6749 The OAuth 2.0 Authorization Framework — §1.5 Refresh Token, §2.1 Client Types, §4.1.3 Access Token Request, §10.3 Access Tokens, §10.4 Refresh Tokens","url":"https://www.rfc-editor.org/rfc/rfc6749","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7636 Proof Key for Code Exchange (PKCE) — §1, §4.1, §4.2, §4.6, Appendix B","url":"https://www.rfc-editor.org/rfc/rfc7636","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9700 Best Current Practice for OAuth 2.0 Security — §2.1.1, §2.2.2, §4.14 Refresh Token Protection","url":"https://www.rfc-editor.org/rfc/rfc9700","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7009 OAuth 2.0 Token Revocation — §2.1, §2.2","url":"https://www.rfc-editor.org/rfc/rfc7009","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 8252 OAuth 2.0 for Native Apps — §7.3 Loopback Interface Redirection, §8.3","url":"https://www.rfc-editor.org/rfc/rfc8252","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"OpenID Connect Core 1.0 — §2 ID Token (iss, sub), §5.7 Claim Stability and Uniqueness","url":"https://openid.net/specs/openid-connect-core-1_0.html","publisher":"OpenID Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Session Management Cheat Sheet — Session ID Entropy, Server-Side Session Token Storage, Idle Timeout, Absolute Timeout, Logout, localStorage warning","url":"https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"Refresh access tokens and rotate refresh tokens (rotation for public clients, grace period, reuse)","url":"https://developer.okta.com/docs/guides/refresh-tokens/main/","publisher":"Okta","kind":"official","accessed":"2026-12-22"},
    {"title":"The Token Handler Pattern","url":"https://curity.io/resources/learn/the-token-handler-pattern/","publisher":"Curity","kind":"article","accessed":"2026-12-22"},
    {"title":"hashlib — Secure hashes and message digests; secrets — Generate secure random numbers (Python 3.9)","url":"https://docs.python.org/3.9/library/hashlib.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

우리가 만든 도구가 회사의 주문 서비스를 **미나의 이름으로** 불러야 해요. 도구는 브라우저 앱일 수도, 터미널에서 도는 명령줄 도구일 수도 있어요. 주문 서비스는 Okta 같은 로그인 서버가 내준 액세스 토큰만 받아요. 그럼 그 토큰, 그리고 그보다 훨씬 오래 사는 리프레시 토큰은 누가 들고 있어야 할까요?

도구가 직접 들고 있으면 곤란해져요.

- **브라우저에는 비밀을 숨길 곳이 없어요.** OAuth 규격은 브라우저 앱처럼 자기 자격 증명을 비밀로 지킬 수 없는 앱을 공개 클라이언트로 분류해요. 그런 앱의 자격 증명은 사용자에게 쉽게 드러난다고도 적어 두었어요(RFC 6749 §2.1). OWASP는 토큰을 localStorage에 두지 말라고 해요. 그 페이지의 어떤 스크립트든 읽을 수 있으니까요.
- **명령줄 도구는 토큰을 보통 사용자 컴퓨터의 파일에 적어 둬요.** 같은 컴퓨터의 다른 프로그램, 백업, 실수로 공유한 설정 파일로 새어 나갈 수 있어요.
- **리프레시 토큰은 오래 살고 힘이 세요.** RFC 9700 §4.14.1은 리프레시 토큰이 클라이언트에게 허락된 접근 전체를 나타내서 공격자에게 매력적인 표적이라고 해요.

그래서 생각을 뒤집어요. **로그인 서버가 준 토큰은 전부 우리 서버에 두고, 도구에게는 우리 서버에서만 통하는 세션 토큰 하나만 줘요.** 도구에서 무엇이 새어도 우리 서버를 거쳐야만 쓸 수 있고, 우리 서버는 세션 한 줄을 지워 바로 끊어요.

## 이름부터 알고 가요

- **BFF(Backend for Frontend, 프런트엔드 전용 백엔드)**: 프런트엔드 하나만을 위해 둔 서버예요. RFC 10017(OAuth 2.0 for Browser-Based Applications) §6.1은 BFF가 로그인 서버와 **기밀 클라이언트(confidential client)**로 직접 대화하고, 토큰은 브라우저에 내주지 않으며, 브라우저와는 쿠키 세션으로만 이어진다고 설명해요. 이 문서는 오래 IETF 초안이었다가(마지막 판 -27) 2026년 8월에 RFC로 나왔어요.
- **토큰 핸들러 패턴(Token Handler pattern)**: 보안 회사 Curity가 붙인 이름이에요. Curity는 이걸 BFF를 발전시킨 것이라고 소개하고, OAuth 흐름을 맡아 쿠키를 내주는 OAuth Agent와 API 호출 때 쿠키를 액세스 토큰으로 바꿔 끼우는 OAuth Proxy로 나눠요. 뼈대는 BFF와 같아요. 토큰은 서버 쪽에, 클라이언트에는 세션만이에요.
- **토큰 중계 백엔드(Token-Mediating Backend)**: RFC 10017 §6.2의 다른 방식이에요. 리프레시 토큰은 서버가 갖고 액세스 토큰은 프런트엔드에 내줘요. 액세스 토큰이 브라우저에 드러나니 BFF보다 덜 안전하다고 해요.
- **공개 클라이언트(public client)와 기밀 클라이언트(confidential client)**: 자기 비밀(client secret)을 지킬 수 없는 앱과 지킬 수 있는 앱이에요(RFC 6749 §2.1). 이 페이지의 앱은 비밀 없이 등록된 공개 클라이언트라고 해요.
- **PKCE와 state 값**: 'OAuth 2.0과 OpenID Connect'에서 본 그대로예요. 비밀 값(verifier)의 해시(challenge)를 먼저 걸어 두고, 코드를 토큰으로 바꿀 때 원래 verifier 값을 내밀어요. state 값은 돌아온 응답이 "내가 시작한 로그인"인지 확인하는 값이에요.
- **세션 토큰(session token)**: 우리 서버가 만든 무작위 문자열이에요. 뜻은 우리 서버의 세션 표에만 있어요. 여기서는 세션 ID와 같은 뜻으로 써요.
- **단방향 검증값(one-way verifier)**: 세션 토큰 원문 대신 세션 표에 적는 해시예요. OWASP 세션 관리 가이드의 용어예요.
- **TTL(Time To Live, 캐시 수명)**: 캐시에 넣은 값을 믿는 시간이에요.
- **유휴 만료(idle timeout)와 절대 만료(absolute timeout)**: 요청이 없을 때 세션을 끊는 시간과, 로그인 뒤 무슨 일이 있어도 끊는 시간이에요(OWASP). 요청이 올 때마다 유휴 시계를 다시 맞추는 방식을 흔히 미끄러지는 만료(sliding expiration)라고 불러요.

비유하면 **호텔 프런트**예요. 체크인할 때 여권(로그인 서버의 리프레시 토큰)을 프런트 금고에 맡기면, 프런트는 이 호텔 문만 여는 방 카드(세션 토큰)를 줘요. 카드를 잃어버리면 프런트에서 그 카드만 끊으면 돼요. 여권은 금고 밖으로 나간 적이 없어요. 프런트 장부에는 카드 번호 대신 그 번호를 갈아서 만든 지문(해시)만 적혀 있어서, 장부를 누가 훔쳐 봐도 카드를 새로 찍어 낼 수 없어요.

## 처음엔 이렇게 생겼어요

| 누가 | 처음에 가진 것 |
|---|---|
| 도구(클라이언트) | 우리 서버 주소, 로그인 서버에 등록된 앱 이름 `tool-app`(비밀 없음), 돌아올 주소 `http://127.0.0.1:8765/callback` |
| 우리 서버(BFF) | 빈 세션 표(DB), 빈 액세스 토큰 캐시(메모리), 리프레시 토큰을 잠글 키 |
| 로그인 서버(Okta 같은 IdP) | 미나의 계정(발급자 `https://idp.example.com`, 사용자 번호 `00u1mina`), 액세스 토큰 수명 5분 |
| 하위 서비스(주문 API) | 로그인 서버가 내준, 아직 살아 있는 액세스 토큰만 받아요 |

돌아올 주소가 `127.0.0.1`인 건 명령줄 도구가 자기 컴퓨터에 잠깐 작은 웹 서버를 띄워 코드를 받기 때문이에요(RFC 8252 §7.3). 로그인 서버는 이런 주소에는 어떤 포트든 허용해야 하고(MUST), `localhost`라는 이름보다 숫자 주소를 권해요(§8.3).

우리 서버의 설정은 세션 유휴 만료 30분, 절대 만료 8시간, 캐시 여유 30초예요. 시계는 09:00에서 시작해요.

## 한 칸씩 따라가 봐요

규칙은 이래요. **도구는 브라우저 로그인(PKCE + state)까지만 하고, 받은 코드와 verifier 값을 우리 서버에 넘겨요. 우리 서버가 코드를 토큰으로 바꾸고, 토큰은 금고에 넣고, 도구에게는 세션 토큰만 줘요. 그다음부터 도구는 세션 토큰만 내밀어요.**

::: sketch
```json
{"caption": "BFF·토큰 핸들러: 도구는 로그인만, 코드 교환과 토큰 보관은 우리 서버, 도구 손엔 세션 토큰 하나", "kind": "frames", "width": 920, "height": 510, "frames": [{"title": "처음", "add": [{"id": "a0", "type": "box", "x": 12, "y": 12, "w": 214, "h": 50, "label": "도구", "size": 20}, {"id": "s0", "type": "text", "x": 20, "y": 80, "label": "클라이언트", "tone": "gray", "size": 18}, {"id": "a1", "type": "box", "x": 238, "y": 12, "w": 214, "h": 50, "label": "우리 서버", "size": 20}, {"id": "s1", "type": "text", "x": 246, "y": 80, "label": "BFF · 토큰 금고", "tone": "gray", "size": 18}, {"id": "a2", "type": "box", "x": 464, "y": 12, "w": 214, "h": 50, "label": "로그인 서버", "size": 20}, {"id": "s2", "type": "text", "x": 472, "y": 80, "label": "Okta 같은 IdP", "tone": "gray", "size": 18}, {"id": "a3", "type": "box", "x": 690, "y": 12, "w": 214, "h": 50, "label": "하위 서비스", "size": 20}, {"id": "s3", "type": "text", "x": 698, "y": 80, "label": "주문 API", "tone": "gray", "size": 18}, {"id": "sep", "type": "line", "x": 14, "y": 314, "x2": 906, "y2": 314, "tone": "gray"}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "앱 tool-app은 비밀(client secret)이 없는 공개 클라이언트예요", "size": 19}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "세션 표: 비어 있음", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h20", "type": "box", "x": 464, "y": 326, "w": 214, "h": 36, "label": "계정 00u1mina", "tone": "blue", "fill": "solid", "size": 18}], "note": "도구가 미나의 이름으로 주문 API를 부르고 싶어요. 우리 서버의 세션 표는 비어 있고, 로그인 서버에는 미나의 계정이 있어요. 앱(tool-app)은 ==비밀이 없는 공개 클라이언트==예요.", "guess": {"ask": "도구가 로그인 서버에 먼저 보내는 값은?", "choices": ["verifier", "challenge", "세션 토큰"], "answer": ["challenge"]}}, {"title": "① 로그인 시작", "add": [{"id": "m0a", "type": "arrow", "x": 125, "y": 100, "x2": 565, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 119, "y": 108, "w": 452, "h": 36, "label": "GET /authorize · challenge · state=st-42", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "challenge = SHA-256(verifier) = E9Melhoa2O… · verifier는 도구에", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "verifier (비밀)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h01", "type": "box", "x": 12, "y": 370, "w": 214, "h": 36, "label": "state = st-42", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "challenge E9Mel…", "tone": "red", "fill": "hachure", "size": 18}], "note": "도구가 verifier와 state 값을 만들고, 브라우저를 로그인 서버로 보내요. 로그인 서버에는 verifier의 해시인 **challenge 값**만 가요. verifier 값은 도구 안에 남아요."}, {"title": "② 코드가 돌아와요", "add": [{"id": "m0a", "type": "arrow", "x": 565, "y": 100, "x2": 125, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 94, "y": 108, "w": 503, "h": 36, "label": "302 → 127.0.0.1:8765 · code-1 · state=st-42", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "도구가 state부터 맞춰 봐요: 보낸 st-42 = 돌아온 st-42", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "verifier (비밀)", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h01", "type": "box", "x": 12, "y": 370, "w": 214, "h": 36, "label": "state = st-42 ✓", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h02", "type": "box", "x": 12, "y": 414, "w": 214, "h": 36, "label": "code-1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "code-1 + challenge", "tone": "red", "fill": "hachure", "size": 18}], "note": "미나가 로그인하고 동의하면, 로그인 서버가 도구의 `127.0.0.1` 주소로 **code-1**과 state 값을 돌려보내요. 도구는 ==state 값이 보낸 것과 같은지==부터 봐요.", "guess": {"ask": "도구는 코드를 누구에게 넘길까요?", "choices": ["로그인 서버", "우리 서버"], "answer": ["우리 서버"]}}, {"title": "③ 우리 서버로", "add": [{"id": "m0a", "type": "arrow", "x": 125, "y": 100, "x2": 339, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 61, "y": 108, "w": 342, "h": 36, "label": "POST /login · code-1 + verifier", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "코드를 토큰으로 바꾸는 건 도구가 아니라 우리 서버예요", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "verifier (넘김)", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h01", "type": "box", "x": 12, "y": 370, "w": 214, "h": 36, "label": "state = st-42 ✓", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h02", "type": "box", "x": 12, "y": 414, "w": 214, "h": 36, "label": "code-1 (넘김)", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "code-1 + verifier", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "code-1 + challenge", "tone": "blue", "fill": "solid", "size": 18}], "note": "도구는 코드를 직접 토큰으로 바꾸지 않아요. **code-1과 verifier 값**을 우리 서버의 `/login` 주소로 넘기고, 자기 손에서는 지워요."}, {"title": "④ 코드 교환", "remove": ["h00", "h01", "h02"], "add": [{"id": "m0a", "type": "arrow", "x": 351, "y": 100, "x2": 565, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 225, "y": 108, "w": 466, "h": 36, "label": "POST /token · code-1 + verifier + client_id", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 565, "y": 158, "x2": 351, "y2": 158, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 286, "y": 166, "w": 343, "h": 36, "label": "AT-1 · RT-1 · ID 토큰 (iss, sub)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "로그인 서버 검사: SHA-256(verifier) = challenge ✓ (비밀 대신 PKCE)", "size": 19}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "AT-1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "RT-1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h12", "type": "box", "x": 238, "y": 414, "w": 214, "h": 36, "label": "ID 토큰 00u1mina", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "code-1 다 씀", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h22", "type": "box", "x": 464, "y": 414, "w": 214, "h": 36, "label": "RT-1 살아 있음", "tone": "red", "fill": "hachure", "size": 18}], "note": "우리 서버가 로그인 서버의 토큰 주소에 code-1, verifier, client_id를 보내요. 비밀은 없어요. 로그인 서버는 ==verifier의 해시가 challenge와 같은지== 보고 AT-1, RT-1, ID 토큰을 줘요.", "guess": {"ask": "세션 표에는 세션 토큰을 어떻게 적을까요?", "choices": ["원문 그대로", "SHA-256 해시로"], "answer": ["SHA-256 해시로"]}}, {"title": "⑤ 금고와 세션 토큰", "remove": ["m1a", "m1c", "h22"], "add": [{"id": "m0a", "type": "arrow", "x": 339, "y": 100, "x2": 125, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 64, "y": 108, "w": 336, "h": 36, "label": "세션 토큰 sess-1d7c350f170…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "DB에는 sha256(세션 토큰) = 620cdd818701…와 잠근 RT만", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "세션 sess-1d7c…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "해시 620cdd81…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "잠근 RT 51a66d39", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h12", "type": "box", "x": 238, "y": 414, "w": 214, "h": 36, "label": "AT-1 ~09:04:30", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h13", "type": "box", "x": 238, "y": 458, "w": 214, "h": 36, "label": "sub 00u1mina", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "RT-1 살아 있음", "tone": "blue", "fill": "solid", "size": 18}], "note": "우리 서버가 ID 토큰의 iss와 sub로 미나를 알아보고, RT-1은 **잠가서**, 세션 토큰은 ==해시로만== 세션 표에 적어요. AT-1은 메모리 캐시에 09:04:30까지 둬요. 도구에게는 **세션 토큰 하나**만 돌려줘요."}, {"title": "⑥ 09:01 요청", "add": [{"id": "m0a", "type": "arrow", "x": 125, "y": 100, "x2": 339, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 82, "y": 108, "w": 301, "h": 36, "label": "GET /orders · sess-1d7c…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 351, "y": 158, "x2": 791, "y2": 158, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 460, "y": 166, "w": 223, "h": 36, "label": "Bearer AT-1 → 200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 339, "y": 216, "x2": 125, "y2": 216, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 154, "y": 224, "w": 156, "h": 36, "label": "200 주문 목록", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "sha256(받은 값) = 620cdd818701… → 세션 찾음 → 캐시 AT-1 사용", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "세션 sess-1d7c…", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "해시 620cdd81… ✓", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "잠근 RT 51a66d39", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h13", "type": "box", "x": 238, "y": 458, "w": 214, "h": 36, "label": "sub 00u1mina", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h30", "type": "box", "x": 690, "y": 326, "w": 214, "h": 36, "label": "AT-1 유효 → 200", "tone": "red", "fill": "hachure", "size": 18}], "note": "09:01, 도구가 세션 토큰을 내밀어요. 우리 서버는 그 값을 해시해서 줄을 찾고, 캐시의 **AT-1**로 주문 API를 불러 200 응답을 받아요. 로그인 서버에는 ==묻지 않아요==.", "guess": {"ask": "09:07에 같은 요청을 하면 AT-1은?", "choices": ["그대로 써요", "새로 받아요"], "answer": ["새로 받아요"]}}, {"title": "⑦ 09:07 새로 받기", "add": [{"id": "m1a", "type": "arrow", "x": 351, "y": 158, "x2": 565, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 260, "y": 166, "w": 395, "h": 36, "label": "refresh_token=RT-1 → AT-2 · RT-2", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 351, "y": 216, "x2": 791, "y2": 216, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 460, "y": 224, "w": 223, "h": 36, "label": "Bearer AT-2 → 200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "캐시는 09:04:30까지 → 지남 → 잠근 RT를 풀어 새로 받기 (RT-1은 이제 씀)", "size": 19}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "해시 620cdd81… ✓", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "잠근 RT 51a66d3a", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h12", "type": "box", "x": 238, "y": 414, "w": 214, "h": 36, "label": "AT-2 ~09:11:30", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "RT-1 씀", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h22", "type": "box", "x": 464, "y": 414, "w": 214, "h": 36, "label": "RT-2 살아 있음", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h30", "type": "box", "x": 690, "y": 326, "w": 214, "h": 36, "label": "AT-2 유효 → 200", "tone": "red", "fill": "hachure", "size": 18}], "note": "09:07, 캐시를 믿을 시간(09:04:30)이 지났어요. 우리 서버가 잠근 RT-1을 풀어 로그인 서버에서 **AT-2와 RT-2**를 받아요. RT-1은 이제 '씀'이에요. 도구는 ==아무것도 몰라요==.", "guess": {"ask": "DB 사본의 해시를 세션 토큰처럼 내밀면?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "⑧ DB가 새면", "remove": ["m2a", "m2c"], "add": [{"id": "m0c", "type": "box", "x": 18, "y": 108, "w": 428, "h": 36, "label": "공격자: 620cdd818701…를 세션 토큰처럼", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 339, "y": 158, "x2": 125, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 46, "y": 166, "w": 371, "h": 36, "label": "401 · 해시를 또 해시 → 맞는 줄 없음", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "sha256(620cdd818701…) = 46f9607c0c3a… → 그런 줄 없음", "size": 19}, {"id": "h01", "type": "box", "x": 12, "y": 370, "w": 214, "h": 36, "label": "공격자: DB 사본", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "해시 620cdd81…", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "잠근 RT 51a66d3a", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h12", "type": "box", "x": 238, "y": 414, "w": 214, "h": 36, "label": "AT-2 ~09:11:30", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h22", "type": "box", "x": 464, "y": 414, "w": 214, "h": 36, "label": "RT-2 살아 있음", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h30", "type": "box", "x": 690, "y": 326, "w": 214, "h": 36, "label": "AT-2 유효 → 200", "tone": "gray", "fill": "solid", "size": 18}], "note": "DB 사본을 훔친 공격자가 해시 값을 세션 토큰처럼 내밀어요. 우리 서버는 그 값을 ==한 번 더 해시==해서 찾으니 맞는 줄이 없고 **401**이에요. 잠근 RT도 키가 DB 밖에 있으면 못 풀어요."}, {"title": "⑨ 09:10 로그아웃", "remove": ["h01", "h11", "h12", "h13"], "add": [{"id": "m0c", "type": "box", "x": 78, "y": 108, "w": 309, "h": 36, "label": "POST /logout · sess-1d7c…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 351, "y": 158, "x2": 565, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 348, "y": 166, "w": 221, "h": 36, "label": "revoke RT-2 → 200", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 339, "y": 216, "x2": 125, "y2": 216, "tone": "red"}, {"id": "m2c", "type": "box", "x": 97, "y": 224, "w": 270, "h": 36, "label": "이후 sess-1d7c… → 401", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "세션 줄 삭제 · RT-2 폐기 (RFC 7009) · AT는 처음부터 서버 밖에 없어요", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "sess-1d7c… 무효", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "세션 표: 비어 있음", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h22", "type": "box", "x": 464, "y": 414, "w": 214, "h": 36, "label": "RT-2 폐기", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h30", "type": "box", "x": 690, "y": 326, "w": 214, "h": 36, "label": "AT-2 ~09:12 유효", "tone": "gray", "fill": "solid", "size": 18}], "note": "로그아웃하면 우리 서버가 **세션 줄을 지우고** 로그인 서버에 RT-2 ==폐기==를 요청해요. 같은 세션 토큰은 이제 401이에요. AT-2는 09:12까지 유효하지만, 처음부터 우리 서버 밖으로 나간 적이 없어요."}]}
```
:::

위 네 상자가 등장인물이에요. 화살표 아래 카드가 지금 오가는 메시지이고, 빨간 것이 이번 단계에서 새로 생긴 일이에요. 선 아래 카드들은 각자 지금 손에 든 것이에요. 파란 카드는 살아 있는 것, 회색 카드는 더는 못 쓰는 것이에요.

같은 이야기를 코드로 돌려 볼게요. 로그인 서버와 주문 서비스는 장난감이고, 토큰은 `AT-1` 같은 가짜 이름이에요. 시각은 09:00부터 센 초예요.

```python
import base64, hashlib

def b64url(raw):
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()

def sha256_hex(text):
    return hashlib.sha256(text.encode()).hexdigest()

def hhmm(t):                                         # 09:00부터 센 초 → "09:07"
    return f"{9 + t // 3600:02d}:{t // 60 % 60:02d}"

# ── 장난감 로그인 서버(IdP). 앱(tool-app)은 비밀이 없는 공개 클라이언트예요 ──
class IdP:
    ISS = "https://idp.example.com"

    def __init__(self):
        self.codes, self.rts, self.owner, self.at_exp, self.n = {}, {}, {}, {}, 0

    def authorize(self, sub, challenge, state):     # 로그인과 동의가 끝난 뒤
        self.codes["code-1"] = (sub, challenge)
        return "code-1", state                       # 코드와 state를 돌려보내요

    def _issue(self, sub, now):
        self.n += 1
        at, rt = f"AT-{self.n}", f"RT-{self.n}"
        self.at_exp[at] = now + 300                  # 액세스 토큰 5분
        self.rts[rt], self.owner[rt] = "살아 있음", sub
        return {"access_token": at, "expires_in": 300, "refresh_token": rt,
                "id_token": {"iss": self.ISS, "sub": sub, "aud": "tool-app"}}

    def token(self, code, verifier, now):            # 비밀 대신 PKCE verifier가 열쇠
        sub, saved = self.codes.pop(code, (None, None))
        if sub is None or b64url(hashlib.sha256(verifier.encode()).digest()) != saved:
            return None                              # invalid_grant
        return self._issue(sub, now)

    def refresh(self, rt, now):                      # 교체: 한 번 쓴 리프레시 토큰은 끝
        if self.rts.get(rt) != "살아 있음":
            return None
        self.rts[rt] = "씀"
        return self._issue(self.owner[rt], now)

    def revoke(self, rt):                            # RFC 7009 폐기
        self.rts[rt] = "폐기"

idp = IdP()

def orders_api(at, now):                             # 하위 서비스: 살아 있는 액세스 토큰만 받아요
    return 200 if now < idp.at_exp.get(at, -1) else 401

# ── 우리 서버(BFF) ──
DISK_KEY = b"demo-disk-key"     # 연습용 키. 실제로는 DB와 떨어진 곳(KMS 같은)에 둬요

def _pad(n):                    # 연습용 암호화(XOR). 실제로는 AES-GCM 같은 검증된 인증 암호를 써요
    return b"".join(hashlib.sha256(DISK_KEY + bytes([i])).digest() for i in range(n // 32 + 1))[:n]

def seal(text):
    return bytes(a ^ b for a, b in zip(text.encode(), _pad(len(text)))).hex()

def unseal(hexed):
    raw = bytes.fromhex(hexed)
    return bytes(a ^ b for a, b in zip(raw, _pad(len(raw)))).decode()

sessions = {}    # DB: sha256(세션 토큰) → 사용자, 잠근 리프레시 토큰, 시각
at_cache = {}    # 메모리: sha256(세션 토큰) → (액세스 토큰, 캐시를 믿을 마지막 시각)
IDLE, ABSOLUTE, MARGIN = 1800, 8 * 3600, 30

def login(code, verifier, now):                      # POST /login (도구가 코드와 verifier를 줘요)
    tok = idp.token(code, verifier, now)
    if tok is None:
        return None
    user = (tok["id_token"]["iss"], tok["id_token"]["sub"])           # 이메일이 아니라 iss + sub
    session_token = "sess-" + sha256_hex(f"demo-{now}")[:20]          # 실제로는 secrets.token_urlsafe(32)
    key = sha256_hex(session_token)
    sessions[key] = {"user": user, "rt": seal(tok["refresh_token"]), "start": now, "seen": now}
    at_cache[key] = (tok["access_token"], now + tok["expires_in"] - MARGIN)
    return session_token                                               # 도구가 받는 건 이것 하나

def get_orders(session_token, now):                  # GET /orders
    key = sha256_hex(session_token)                  # 받은 값을 해시해서 찾아요
    s = sessions.get(key)
    if s is None or now - s["seen"] > IDLE or now - s["start"] > ABSOLUTE:
        return "401 (세션 없음)"
    s["seen"] = now                                  # 쓸 때마다 유휴 시계를 다시 맞춰요
    at, until = at_cache.get(key, (None, -1))
    how = "캐시"
    if now >= until:                                 # 캐시를 믿을 시간이 지났으면 새로 받아요
        tok = idp.refresh(unseal(s["rt"]), now)
        s["rt"] = seal(tok["refresh_token"])
        at, how = tok["access_token"], "새로 받음"
        at_cache[key] = (at, now + tok["expires_in"] - MARGIN)
    return f"{orders_api(at, now)} ({at} {how})"

def logout(session_token):                           # POST /logout
    key = sha256_hex(session_token)
    s = sessions.pop(key, None)
    at_cache.pop(key, None)
    if s:
        idp.revoke(unseal(s["rt"]))

# ── 이야기: 도구가 로그인하고, 주문을 두 번 보고, 로그아웃해요 ──
verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"           # RFC 7636 부록 B의 예시
challenge = b64url(hashlib.sha256(verifier.encode()).digest())    # S256
print("1) 도구가 만든 challenge =", challenge)
code, back_state = idp.authorize("00u1mina", challenge, state="st-42")
assert back_state == "st-42"                                       # 도구가 state부터 확인해요
token = login(code, verifier, now=0)
print(f"2) {hhmm(0)} 로그인 → 도구가 받은 것: {token}")
key, row = next(iter(sessions.items()))
print(f"3) DB의 한 줄: {key[:12]}… → sub={row['user'][1]}, rt={row['rt']}")
print(f"4) {hhmm(60)} GET /orders →", get_orders(token, 60))
print(f"5) {hhmm(420)} GET /orders →", get_orders(token, 420))
print("6) DB를 훔친 사람이 해시를 내밀면 →", get_orders(key, 430))
logout(token)
print(f"7) {hhmm(600)} 로그아웃 → 로그인 서버 기록:", idp.rts)
print(f"8) {hhmm(660)} 같은 세션 토큰으로 GET /orders →", get_orders(token, 660))
```

실행 결과

```text
1) 도구가 만든 challenge = E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
2) 09:00 로그인 → 도구가 받은 것: sess-1d7c350f170a9aa03b26
3) DB의 한 줄: 620cdd818701… → sub=00u1mina, rt=51a66d39
4) 09:01 GET /orders → 200 (AT-1 캐시)
5) 09:07 GET /orders → 200 (AT-2 새로 받음)
6) DB를 훔친 사람이 해시를 내밀면 → 401 (세션 없음)
7) 09:10 로그아웃 → 로그인 서버 기록: {'RT-1': '씀', 'RT-2': '폐기'}
8) 09:11 같은 세션 토큰으로 GET /orders → 401 (세션 없음)
```

한 줄씩 읽어 볼게요.

- **1)** challenge 값이 RFC 7636 부록 B에 적힌 값과 같아요. 로그인 서버에는 이 해시만 가요.
- **2)** 도구가 받은 건 `sess-…` 문자열 하나예요. 로그인 서버의 토큰은 하나도 없어요.
- **3)** DB에는 세션 토큰의 SHA-256 해시(`620cdd…`)와 잠근 리프레시 토큰(`51a66d39`)만 있어요. `RT-1` 글자도, `sess-` 글자도 없어요.
- **4)** 09:01에는 캐시의 `AT-1` 토큰을 그대로 써요.
- **5)** 캐시는 09:04:30까지만 믿어요(만료 5분 − 여유 30초). 09:07 요청에서 우리 서버가 리프레시 토큰으로 새 토큰 한 쌍을 받아요. 도구는 아무것도 몰라요.
- **6)** DB를 통째로 훔친 사람이 해시 값을 세션 토큰처럼 내밀어도, 서버는 그 값을 **한 번 더** 해시해서 찾으니 맞는 줄이 없어요.
- **7)~8)** 로그아웃하면 세션 줄을 지우고 리프레시 토큰을 폐기해요(RFC 7009). 같은 세션 토큰은 이제 401이에요.

## 왜 이렇게 돼요?

1. **토큰이 도구에 없으면, 도구에서 훔칠 토큰도 없어요.** RFC 10017 §6.1이 BFF의 장점으로 꼽는 바로 그 점이에요. 토큰은 BFF에만 있어서 브라우저에서 뽑아낼 토큰이 없어요.
2. **세션 토큰은 우리 서버에서만 뜻이 있어요.** 새어 나가도 우리 서버를 거쳐야 쓸 수 있고, 우리 서버는 세션 한 줄을 지워 바로 끊어요. 로그인 서버의 액세스 토큰이었다면 하위 서비스가 만료까지 받아 줬을 거예요.
3. **해시만 적어도 찾을 수 있어요.** 들어온 값을 같은 방법으로 해시해서 표를 찾으면 되니까요. 거꾸로 해시에서 원문은 못 구해요. 그래서 DB 사본만으로는 쓸 수 있는 세션 토큰이 나오지 않아요. OWASP는 저장소가 읽기 전용으로 새는 경우를 걱정한다면 원문 대신 단방향 검증값을 저장하라고 해요.
4. **세션 토큰에는 빠른 해시면 충분해요.** 비밀번호는 사람이 고른 짧은 값이라 느린 해시가 필요하지만, 세션 토큰은 처음부터 긴 무작위 값이라 하나씩 대 보는 공격이 통하지 않아요. OWASP도 이런 무작위 값에는 빠른 해시로 충분하다고 해요.
5. **리프레시 토큰은 해시가 아니라 암호화해요.** 우리 서버가 나중에 원문을 꺼내 로그인 서버에 보내야 하니까요. RFC 6749 §10.4는 리프레시 토큰을 오가는 길에서도, 저장할 때도 비밀로 지키라고 해요(MUST).
6. **액세스 토큰은 만료 직전까지만 캐시해요.** 요청마다 새로 받으면 로그인 서버에 부담이 가고, 만료를 넘겨 캐시하면 하위 서비스가 401 응답을 줘요. 여유 30초는 시계 차이와 이동 중인 요청 몫이에요.
7. **비밀 없는 앱에는 PKCE가 마지막 자물쇠예요.** 비밀이 없으면 코드를 가진 누구나 토큰 엔드포인트에 갈 수 있어요. verifier 값을 모르면 바꿀 수 없게 하는 게 PKCE이고, RFC 9700 §2.1.1은 공개 클라이언트에 PKCE를 꼭(MUST) 쓰라고 해요.
8. **사용자는 `iss` 값과 `sub` 값으로 알아봐요.** OpenID Connect Core §5.7은 이 둘을 묶은 것만이 보장된 고유 식별자이고, 이메일 같은 값은 고유 식별자로 쓰면 안 된다(MUST NOT)고 해요. 이메일은 바뀌기도 하니까요.

::: why
로그인 서버의 토큰은 "어디서든 통하는 열쇠"이고, 세션 토큰은 "우리 서버 문에서만 통하는 열쇠"예요. 어디서든 통하는 열쇠를 가장 지키기 쉬운 한곳(우리 서버)에 모으고, 밖에 나가는 건 언제든 끊을 수 있는 열쇠만 남기는 게 이 패턴의 전부예요.
:::

## 이럴 땐 조심해요

- **우리 서버가 토큰 금고가 돼요.** 모든 사용자의 리프레시 토큰이 한곳에 모여요. 여기가 뚫리면 피해가 커요.
  - 리프레시 토큰은 AES-GCM 같은 검증된 인증 암호로 잠그고, 키는 DB와 떨어진 곳에 둬요. 예시의 연습용 잠금은 늘 같은 값을 섞어서 RT-1과 RT-2가 거의 같게 잠겨요(`51a66d39`, `51a66d3a`). 실제 인증 암호는 매번 새 nonce를 써서 그렇지 않아요.
  - 세션 저장소에 접근할 수 있는 사람과 프로그램을 줄이고, 백업과 복제본도 암호화해요(OWASP).
  - 토큰은 로그에 남기지 않아요.
- **해시가 막지 못하는 것도 있어요.** OWASP는 해시 저장이 세션 기록과 백업이 새는 경우만 막고, 도둑맞은 세션 토큰, 고쳐 쓴 세션 기록, 앱 자체가 뚫린 경우는 못 막는다고 해요. 원문을 해시 옆에 같이 저장하면 아무 소용이 없어요.
- **OWASP의 다른 방법도 있어요.** 세션 토큰을 "찾는 번호 + 비밀 부분"으로 나눠, 번호로 줄을 찾고 비밀 부분의 SHA-256 해시를 일정 시간 비교로 맞춰요. 비밀 부분은 128비트 이상(되도록 160비트 이상)이에요.
- **세션 수명을 정해야 해요.** OWASP는 유휴 만료로 위험한 서비스는 2~5분, 위험이 낮으면 15~30분, 절대 만료로 4~8시간을 예로 들어요. 만료 검사는 서버에서 해야 해요. RFC 10017 §6.1.2.2는 BFF 세션 수명을 리프레시 토큰의 최대 수명에 맞추고, 리프레시 토큰이 무효가 된 걸 알게 되면 세션도 무효로 하라고 해요.
- **리프레시 토큰 교체와 동시 요청이 부딪혀요.** Okta 문서에 따르면 SPA 앱은 리프레시 토큰 교체가 기본이에요. 이전 토큰은 유예 시간(기본 30초, 0~60초) 동안만 더 통해요. 이미 쓴 토큰이 다시 오면 Okta는 가장 최근에 내준 리프레시 토큰과, 사용자가 로그인한 뒤 내준 액세스 토큰을 바로 무효로 해요. 그래서 한 세션의 새로 받기는 하나로 묶어야 해요.
- **로그아웃은 두 군데서 해요.** 세션 줄을 지우고, 로그인 서버에 리프레시 토큰 폐기를 요청해요(RFC 7009). 하위 서비스가 스스로 확인하는 액세스 토큰이라면 이미 내준 것은 만료까지 통할 수 있어요.
- **세션 토큰도 가진 사람이면 누구나 써요.** 새면 공격자가 우리 서버를 통해 미나처럼 행동해요. 대신 우리 서버가 여는 기능까지만이고, 한 줄 지우면 끝나요. RFC 10017도 페이지 안의 악성 스크립트가 BFF로 요청을 보내는 위험은 브라우저 앱에 늘 남는다고 해요.
- **브라우저와 쿠키를 쓴다면** RFC 10017 §6.1.3이 정한 것을 지켜요. `Secure` 속성과 `HttpOnly` 속성은 꼭(MUST), `SameSite=Strict` 속성과 `__Host-Http-` 이름 접두사는 권장(SHOULD)이에요. CSRF 방어는 꼭 해야 해요(MUST).
- **BFF가 아무 데나 대신 불러 주면 안 돼요.** BFF가 요청을 하위 서비스로 넘기는 프록시라면, 넘기기 전에 목적지가 허용된 곳인지 확인해야 해요(RFC 10017 §6.1.3.6).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**토큰을 도구에 두기**

도구가 액세스 토큰과 리프레시 토큰을 직접 들고 하위 서비스를 불러요. 서버가 없어서 단순해요. 대신 도구가 털리면 어디서든 통하는 토큰이 통째로 나가고, 리프레시 토큰은 오래 살아요.
:::
::: col
**BFF·토큰 핸들러**

도구는 세션 토큰만 들고, 토큰은 우리 서버 금고에 있어요. 새어 나가도 우리 서버 문에서만 통하고 바로 끊을 수 있어요. 대신 모든 호출이 우리 서버를 거치고, 우리 서버를 금고답게 지켜야 해요.
:::
::::

둘 사이에 토큰 중계 백엔드가 있어요. 리프레시 토큰만 서버에 두고 액세스 토큰은 도구에 줘요. 리프레시 토큰은 안전해지지만 액세스 토큰은 여전히 드러나요(RFC 10017 §6.2).

교과서적인 브라우저 BFF는 로그인 시작(리다이렉트)과 돌아오는 주소까지 BFF가 직접 맡아요(RFC 10017 §6.1.1). 이 페이지처럼 클라이언트가 브라우저 로그인을 하고 코드와 verifier 값만 넘기는 구성도 있어요. 어느 쪽이든 코드 교환, 토큰 보관, 새로 받기는 서버에서 하고 클라이언트는 자기 세션만 들어요.

::: fold
**JavaScript를 안다면**

Node의 `crypto` 모듈로 똑같이 "해시로 찾기"를 해 볼 수 있어요. 해시를 한 번 더 해시한 값으로는 아무것도 찾지 못해요.

```javascript
const { createHash } = require("node:crypto");
const sha256 = (s) => createHash("sha256").update(s).digest("hex");

const sessions = new Map();
const token = "sess-1d7c350f170a9aa03b26";   // 실제로는 randomBytes(32).toString("base64url")
sessions.set(sha256(token), { sub: "00u1mina" });

console.log(sha256(token).slice(0, 12));
console.log(sessions.get(sha256(token)));
console.log(sessions.get(sha256(sha256(token))));
```

실행 결과

```text
620cdd818701
{ sub: '00u1mina' }
undefined
```
:::

## 스스로 확인해 봐요

::: check
세션 표와 백업이 통째로 새어 나갔어요. 공격자가 손에 넣은 것과 넣지 못한 것을 내 말로 나눠 보세요.

손에 넣은 것은 세션 토큰의 해시, 잠근 리프레시 토큰, 사용자 번호(iss와 sub), 시각이에요. 넣지 못한 것은 쓸 수 있는 세션 토큰(해시를 내밀면 한 번 더 해시돼서 안 맞아요)과 리프레시 토큰 원문(잠근 키가 DB 밖에 있다면)이에요. 그래서 키를 DB와 따로 둬요.
:::

::: check
09:07 요청에서 도구는 무엇을 보냈고, 우리 서버 뒤에서는 무엇이 오갔나요? 먼저 적어 보고 펼쳐 보세요.

도구는 09:01과 똑같이 세션 토큰만 보냈어요. 우리 서버는 캐시를 믿을 시간(09:04:30)이 지난 걸 보고, 잠근 리프레시 토큰(RT-1)을 풀어 로그인 서버에 보내 AT-2와 RT-2를 받았어요. RT-2는 다시 잠가 세션 줄에 적고, AT-2로 주문 서비스를 불렀어요. 로그인 서버 기록에서 RT-1은 '씀'이 됐어요.
:::

::: check
이 앱은 비밀(client secret) 없이 등록된 공개 클라이언트예요. 누가 돌아오는 주소에서 코드를 가로채면 왜 토큰을 못 받을까요?

로그인 서버는 코드에 challenge 값을 묶어 뒀고, 토큰으로 바꿀 때 그 challenge를 만든 원래 verifier 값을 요구해요. verifier 값은 도구만 알고 주소로 오간 적이 없어요. 비밀이 없는 앱에서는 이게 코드를 지키는 마지막 자물쇠예요(RFC 7636, RFC 9700 §2.1.1).
:::

::: check
안 보고 다시 그려 보기: 네 상자를 그리고, 로그인부터 로그아웃까지 메시지와 각자 손에 든 것을 순서대로 적어 보세요.

도구가 verifier·state를 만들고 challenge를 로그인 서버에 보내요 → 로그인과 동의 → 코드와 state가 도구로 돌아와요(state 확인) → 도구가 코드 + verifier를 우리 서버로 → 우리 서버가 토큰 한 쌍과 ID 토큰을 받아요 → 리프레시 토큰은 잠가서, 세션 토큰은 해시로 DB에, 액세스 토큰은 캐시에 두고 도구에는 세션 토큰만 줘요 → 요청마다 해시로 세션을 찾아 하위 서비스를 불러요 → 캐시가 끝나면 새로 받아요 → 로그아웃 때 세션 줄을 지우고 리프레시 토큰을 폐기해요.
:::
