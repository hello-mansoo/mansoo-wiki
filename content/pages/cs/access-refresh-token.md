---
{
  "title": "액세스 토큰과 리프레시 토큰",
  "titleEn": "Access Tokens and Refresh Tokens",
  "summary": "자주 내보이는 짧은 액세스 토큰과, 새 토큰을 받을 때만 쓰는 긴 리프레시 토큰으로 로그인을 이어 가요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["auth","token","oauth","security"],
  "links": [
    {"to":"cs/authn-authz","kind":"builds_on","reason":"인증과 인가가 '누구인지 확인'과 '무엇을 해도 되는지'를 나누는 일이라는 걸 알면, 액세스 토큰이 그 허가를 요청마다 실어 나르는 증표라는 게 보여요."},
    {"to":"cs/cookie-session-storage","kind":"builds_on","reason":"리프레시 토큰을 httpOnly 쿠키에 둘지, 액세스 토큰을 메모리에 둘지 고르려면 쿠키·세션·브라우저 저장소가 각각 페이지의 스크립트에 무엇을 보여 주고 무엇을 저절로 보내는지 먼저 알아야 해요."},
    {"to":"cs/web-attacks-xss-csrf","kind":"builds_on","reason":"토큰을 어디에 둘지는 XSS로 값을 훔쳐 가는 위험과 CSRF로 쿠키를 대신 쓰게 하는 위험 중 무엇을 어떻게 막을지의 선택이라서, XSS·CSRF와 같은 출처 정책을 알면 저장 위치의 득실이 보여요."},
    {"to":"cs/jwt","kind":"then","reason":"API 서버가 인증 서버에 묻지 않고 확인할 수 있는 액세스 토큰을 만드는 대표적인 표준 형식이 JWT라서, JWT에서 서명과 exp 확인을 보면 액세스 토큰을 왜 짧게 두는지 더 분명해져요."},
    {"to":"cs/oauth-oidc","kind":"then","reason":"액세스 토큰과 리프레시 토큰은 OAuth 2.0이 정의한 토큰이라서, 두 토큰의 쓰임을 알았다면 OAuth 2.0과 OpenID Connect에서 첫 토큰 한 쌍을 받는 과정으로 넘어가면 돼요."},
    {"to":"cs/login-flow","kind":"then","reason":"액세스 토큰의 수명, 리프레시 토큰의 교체와 폐기 규칙이 실제 로그인 구현에서 어떤 화면 흐름과 서버 코드가 되는지 '로그인은 실제로 어떻게 만들까'에서 이어서 봐요."}
  ],
  "sources": [
    {"title":"RFC 6749 The OAuth 2.0 Authorization Framework — §1.4 Access Token, §1.5 Refresh Token, §5.1 Successful Response, §5.2 Error Response (invalid_grant), §6 Refreshing an Access Token, §10.4 Refresh Tokens","url":"https://www.rfc-editor.org/rfc/rfc6749","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 6750 The OAuth 2.0 Authorization Framework: Bearer Token Usage — §1.2, §2.1, §3, §3.1, §5.3 Summary of Recommendations","url":"https://www.rfc-editor.org/rfc/rfc6750","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9700 Best Current Practice for OAuth 2.0 Security (BCP 240) — §2.2.2 Refresh Tokens, §4.14 Refresh Token Protection","url":"https://www.rfc-editor.org/rfc/rfc9700","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7009 OAuth 2.0 Token Revocation — §1, §2.1, §2.2, §3, §5","url":"https://www.rfc-editor.org/rfc/rfc7009","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"Session Management Cheat Sheet — Cookies (Secure, HttpOnly, SameSite), Session Expiration, HTML5 Web Storage API","url":"https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"HTML5 Security Cheat Sheet — Local Storage","url":"https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

아침에 앱에 로그인하고 점심때 다시 열어도 로그인이 그대로예요. 그동안 비밀번호를 다시 보내지는 않았어요. 그럼 요청마다 무엇을 보내서 "저예요"를 알리고 있을까요?

HTTP 요청은 하나하나 따로 처리돼요. 그래서 API를 부를 때마다 "이 사람은 이걸 해도 돼요"라는 증표를 실어 보내야 해요. 여기서 고민이 생겨요.

- 증표를 오래 쓰게 하면, 한 번 새어 나갔을 때 남이 오랫동안 내 행세를 해요.
- 증표를 짧게 쓰게 하면, 사용자가 15분마다 비밀번호를 다시 쳐야 해요.

그래서 증표를 **두 장**으로 나눠요. 요청마다 내보이는 짧은 것 한 장, 그걸 새로 받을 때만 꺼내는 긴 것 한 장이에요. 이 페이지는 두 장이 어떻게 나눠 일하는지, 만료와 도난이 생기면 무엇이 오가는지 따라가요.

## 이름부터 알고 가요

- **액세스 토큰(access token)**: 클라이언트에게 내준 권한을 나타내는 문자열이에요(RFC 6749 §1.4). 어떤 범위(scope)를 얼마 동안 쓸 수 있는지가 정해져 있고, API 요청마다 실어 보내요.
- **베어러 토큰(bearer token)**: 가진 사람이면 누구나 쓸 수 있는 토큰이에요(RFC 6750 §1.2). 가진 사람(bearer)이 곧 주인이라서 훔친 사람도 그대로 써요. 요청에는 `Authorization: Bearer 토큰` 헤더로 실어요(§2.1).
- **리프레시 토큰(refresh token)**: 지금 액세스 토큰이 만료되거나 못 쓰게 됐을 때 새 액세스 토큰을 받는 데 쓰는 토큰이에요. 인가 서버에만 보내고, API 서버에는 절대 보내지 않아요(RFC 6749 §1.5).
- **인가 서버(authorization server)**: 토큰을 내주는 서버예요. 로그인 확인도 여기서 해서 흔히 인증 서버라고도 불러요. 그림에서는 인증 서버라고 쓸게요. 토큰을 내주는 주소는 **토큰 엔드포인트(token endpoint)**라고 해요.
- **리소스 서버(resource server)**: 토큰을 보고 데이터를 내주는 서버, 곧 API 서버예요.
- **리프레시 토큰 교체(refresh token rotation)**: 리프레시 토큰을 쓸 때마다 새것을 주고, 옛것은 못 쓰게 하는 방식이에요(RFC 6749 §10.4, RFC 9700 §4.14.2).
- **재사용 감지(reuse detection)**: 교체로 이미 무효가 된 리프레시 토큰이 다시 오면, 누군가 사본을 가졌다고 보고 막는 일이에요(RFC 9700 §4.14.2).
- **폐기(revocation)**: 아직 만료 전인 토큰을 서버가 더는 받지 않게 만드는 일이에요(RFC 7009).

비유하면 놀이공원이에요. **액세스 토큰은 오늘만 쓰는 손목 밴드**예요. 놀이기구마다 직원에게 보여 주고, 직원은 밴드의 날짜만 보고 들여보내요. **리프레시 토큰은 연간 회원권**이에요. 놀이기구 앞에서는 꺼내지 않고, 정문 매표소에서만 보여 주고 새 밴드를 받아요. 교체를 쓰는 매표소는 회원권을 볼 때마다 새 회원권으로 바꿔 주고 옛것에 구멍을 뚫어요. 구멍 난 회원권이 또 오면 누군가 복사해 둔 거죠.

## 처음엔 이렇게 생겼어요

09:00에 미나가 비밀번호로 로그인했어요. 액세스 토큰 수명은 15분으로 정했어요. RFC 6750 §5.3은 베어러 토큰을 한 시간 이하로 짧게 내주라고 권해요(SHOULD).

| 어디 | 무엇 | 값 |
|---|---|---|
| 브라우저 메모리 | 액세스 토큰 | AT-1, 09:15까지 |
| 브라우저 httpOnly 쿠키 | 리프레시 토큰 | RT-1 |
| 인증 서버 기록 | 리프레시 토큰 상태 | RT-1: 살아 있음 |
| API 서버 | 확인에 쓰는 것 | 서명 키 하나 |

API 서버에는 토큰 목록이 없어요. 액세스 토큰에 적힌 만료 시각과 서명을 키로 확인할 뿐이에요. 이렇게 스스로 확인할 수 있는 토큰을 만드는 대표적인 표준 형식이 JWT예요.

일어날 일도 미리 정해 뒀어요. 미나는 09:05와 09:20에 주문 목록을 봐요. 그런데 어떤 길로든 RT-1의 사본이 새어 나갔고, 공격자가 09:30에 그걸 써 봐요.

## 한 칸씩 따라가 봐요

규칙은 세 가지예요.

1. API 요청에는 액세스 토큰만 실어요.
2. 401 응답이 오면 리프레시 토큰을 인증 서버에 보내 새 토큰 한 쌍을 받고, 실패한 요청을 **한 번만** 다시 보내요.
3. 인증 서버는 리프레시 토큰을 한 번 쓰면 '씀'으로 적어요. '씀'인 토큰이 또 오면 같은 로그인에서 나온 리프레시 토큰을 모두 폐기해요.

::: sketch
```json
{"caption": "액세스 토큰이 만료되면 401 → 새로 받기 → 다시 시도, 그리고 도둑맞은 리프레시 토큰이 들키는 순간", "kind": "frames", "width": 840, "height": 520, "frames": [{"title": "09:00 로그인", "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "지금 09:00", "size": 24}, {"id": "br", "type": "box", "x": 30, "y": 58, "w": 230, "h": 302}, {"id": "brT", "type": "text", "x": 50, "y": 86, "label": "브라우저", "size": 22}, {"id": "memL", "type": "text", "x": 50, "y": 126, "label": "메모리", "size": 18}, {"id": "ckL", "type": "text", "x": 50, "y": 214, "label": "httpOnly 쿠키", "size": 18}, {"id": "api", "type": "box", "x": 580, "y": 58, "w": 230, "h": 84, "label": "API 서버", "size": 22}, {"id": "auth", "type": "box", "x": 580, "y": 250, "w": 230, "h": 84, "label": "인증 서버", "size": 22}, {"id": "at", "type": "box", "x": 40, "y": 144, "w": 210, "h": 48, "label": "AT-1 · 09:15까지", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "rt", "type": "box", "x": 40, "y": 232, "w": 210, "h": 48, "label": "RT-1", "size": 18, "fill": "solid"}, {"id": "st", "type": "text", "x": 50, "y": 324, "label": "로그인 됨", "size": 18}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: 살아 있음", "size": 18}], "note": "09:00에 미나가 로그인했어요. 인증 서버가 15분짜리 액세스 토큰(**AT-1**, 09:15까지)과 리프레시 토큰(**RT-1**)을 줬어요. 액세스 토큰은 페이지 메모리에, 리프레시 토큰은 httpOnly 쿠키에 있어요.", "guess": {"ask": "09:05에 주문 목록을 부를 때 실어 보낼 토큰은?", "choices": ["AT-1", "RT-1", "둘 다"], "answer": ["AT-1"]}}, {"title": "09:05 주문 목록", "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "지금 09:05", "size": 24, "tone": "red"}, {"id": "q1", "type": "arrow", "x": 264, "y": 88, "x2": 576, "y2": 88, "label": "GET /orders · Bearer AT-1", "size": 18, "tone": "red"}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "200 주문 목록", "size": 18, "tone": "blue"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-1: 09:15 전 → 통과", "size": 18, "tone": "blue"}], "note": "`Authorization: Bearer AT-1` 헤더를 실어 API 서버로 보내요. API 서버는 키로 서명을 확인하고, 지금(09:05)이 만료 시각(09:15) 전이라 ==200 응답==을 줘요. 인증 서버에는 묻지 않아요.", "guess": {"ask": "09:20에 같은 요청을 보내면 어떤 응답이 올까요?", "choices": ["200", "401", "403"], "answer": ["401"]}}, {"title": "09:20 만료", "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "지금 09:20", "size": 24, "tone": "red"}, {"id": "at", "type": "box", "x": 40, "y": 144, "w": 210, "h": 48, "label": "AT-1 · 만료", "size": 18, "tone": "gray", "fill": "solid"}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "401 invalid_token", "size": 18, "tone": "red"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-1: 09:15 지남 → 거절", "size": 18, "tone": "red"}], "note": "09:15가 지났어요. API 서버는 **401 응답**에 `error=\"invalid_token\"` 표시를 붙여 거절해요(RFC 6750 §3). 브라우저는 아직 로그인 화면을 띄우지 않아요.", "guess": {"ask": "이제 리프레시 토큰은 어디로 보낼까요?", "choices": ["API 서버", "인증 서버"], "answer": ["인증 서버"]}}, {"title": "09:20 새 토큰", "remove": ["q1", "a1", "apiC"], "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "지금 09:20", "size": 24}, {"id": "at", "type": "box", "x": 40, "y": 144, "w": 210, "h": 48, "label": "AT-2 · 09:35까지", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "rt", "type": "box", "x": 40, "y": 232, "w": 210, "h": 48, "label": "RT-2", "size": 18, "tone": "red", "fill": "solid"}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: 씀", "size": 18, "tone": "red"}, {"id": "r2", "type": "text", "x": 580, "y": 392, "label": "RT-2: 살아 있음", "size": 18, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 264, "y": 278, "x2": 576, "y2": 278, "label": "POST /token · RT-1", "size": 18, "tone": "red"}, {"id": "a2", "type": "arrow", "x": 576, "y": 318, "x2": 264, "y2": 318, "label": "AT-2 + RT-2", "size": 18, "tone": "blue"}], "note": "브라우저가 쿠키의 리프레시 토큰(**RT-1**)을 인증 서버의 토큰 주소로 보내요(`grant_type=refresh_token`). 서버는 새 액세스 토큰(**AT-2**, 09:35까지)과 새 리프레시 토큰(**RT-2**)을 주고, RT-1 기록은 ==씀==으로 바꿔요. 이게 리프레시 토큰 교체예요.", "guess": {"ask": "새 토큰을 받은 브라우저가 다음에 할 일은?", "choices": ["실패한 요청 다시 보내기", "로그인 화면 띄우기"], "answer": ["실패한 요청 다시 보내기"]}}, {"title": "09:20 다시 시도", "remove": ["q2", "a2"], "add": [{"id": "rt", "type": "box", "x": 40, "y": 232, "w": 210, "h": 48, "label": "RT-2", "size": 18, "fill": "solid"}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: 씀", "size": 18}, {"id": "r2", "type": "text", "x": 580, "y": 392, "label": "RT-2: 살아 있음", "size": 18}, {"id": "q1", "type": "arrow", "x": 264, "y": 88, "x2": 576, "y2": 88, "label": "GET /orders · Bearer AT-2", "size": 18, "tone": "red"}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "200 주문 목록", "size": 18, "tone": "blue"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-2: 09:35 전 → 통과", "size": 18, "tone": "blue"}], "note": "실패했던 요청을 새 액세스 토큰(**AT-2**)으로 ==딱 한 번== 다시 보내요. 이번엔 200 응답이에요. 미나는 아무것도 눈치채지 못해요.", "guess": {"ask": "09:30에 공격자가 RT-1 사본을 보내면?", "choices": ["새 토큰을 받아요", "거절돼요"], "answer": ["거절돼요"]}}, {"title": "09:30 도둑맞은 RT-1", "remove": ["q1", "a1", "apiC"], "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "지금 09:30", "size": 24, "tone": "red"}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: 또 옴 → 폐기", "size": 18, "tone": "red"}, {"id": "r2", "type": "text", "x": 580, "y": 392, "label": "RT-2: 폐기", "size": 18, "tone": "red"}, {"id": "thief", "type": "box", "x": 30, "y": 410, "w": 230, "h": 56, "label": "공격자 (RT-1 사본)", "size": 18, "tone": "red"}, {"id": "q3", "type": "arrow", "x": 264, "y": 438, "x2": 576, "y2": 334, "tone": "red"}, {"id": "q3L", "type": "text", "x": 300, "y": 474, "label": "POST /token · RT-1", "size": 18, "tone": "red"}, {"id": "t3", "type": "text", "x": 48, "y": 490, "label": "← 400 invalid_grant", "size": 18, "tone": "red"}], "note": "리프레시 토큰(**RT-1**)은 09:20에 이미 쓰였어요. 같은 리프레시 토큰이 두 번 오면 둘 중 하나는 사본이에요. 서버는 누가 진짜인지 몰라서 ==살아 있던 RT-2까지== 폐기하고 `400 invalid_grant` 응답으로 거절해요(RFC 9700 §4.14.2). 브라우저는 아직 이 사실을 몰라요.", "guess": {"ask": "09:32, 미나가 AT-2 토큰으로 주문 목록을 부르면?", "choices": ["200 응답", "401 응답"], "answer": ["200 응답"]}}, {"title": "09:32 아직 통과", "remove": ["q3", "q3L", "t3"], "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "지금 09:32", "size": 24, "tone": "red"}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: 폐기", "size": 18}, {"id": "r2", "type": "text", "x": 580, "y": 392, "label": "RT-2: 폐기", "size": 18}, {"id": "thief", "type": "box", "x": 30, "y": 410, "w": 230, "h": 56, "label": "공격자 (RT-1 사본)", "size": 18, "tone": "gray"}, {"id": "q1", "type": "arrow", "x": 264, "y": 88, "x2": 576, "y2": 88, "label": "GET /orders · Bearer AT-2", "size": 18, "tone": "red"}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "200 주문 목록", "size": 18, "tone": "blue"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-2: 09:35 전 → 통과", "size": 18, "tone": "blue"}], "note": "리프레시 토큰은 폐기됐지만 액세스 토큰(**AT-2**)은 ==09:35까지 그대로 통해요==. API 서버는 서명과 만료 시각만 보고, 인증 서버의 기록은 보지 않으니까요. 액세스 토큰을 짧게 두는 이유가 여기 있어요.", "guess": {"ask": "09:40에 다시 부르면 결국 어떻게 될까요?", "choices": ["새 토큰을 받아요", "다시 로그인해야 해요"], "answer": ["다시 로그인해야 해요"]}}, {"title": "09:40 다시 로그인", "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "지금 09:40", "size": 24, "tone": "red"}, {"id": "at", "type": "box", "x": 40, "y": 144, "w": 210, "h": 48, "label": "AT-2 · 만료", "size": 18, "tone": "gray", "fill": "solid"}, {"id": "rt", "type": "box", "x": 40, "y": 232, "w": 210, "h": 48, "label": "RT-2 · 폐기됨", "size": 18, "tone": "gray", "fill": "solid"}, {"id": "st", "type": "text", "x": 50, "y": 324, "label": "다시 로그인해야 해요", "size": 18, "tone": "red"}, {"id": "q1", "type": "arrow", "x": 264, "y": 88, "x2": 576, "y2": 88, "label": "GET /orders · Bearer AT-2", "size": 18}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "401 invalid_token", "size": 18, "tone": "red"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-2: 09:35 지남 → 거절", "size": 18, "tone": "red"}, {"id": "q2", "type": "arrow", "x": 264, "y": 278, "x2": 576, "y2": 278, "label": "POST /token · RT-2", "size": 18, "tone": "red"}, {"id": "a2", "type": "arrow", "x": 576, "y": 318, "x2": 264, "y2": 318, "label": "400 invalid_grant", "size": 18, "tone": "red"}], "note": "액세스 토큰(AT-2)이 만료돼서 **401 응답**이 오고, 폐기된 리프레시 토큰(RT-2)으로는 `400 invalid_grant`만 받아요. 미나도 ==비밀번호로 다시 로그인==해야 해요. 불편하지만 공격자의 RT-1 사본도 이제 쓸모없어요."}]}
```
:::

왼쪽이 브라우저, 오른쪽 위가 API 서버, 오른쪽 아래가 인증 서버예요. 빨간 화살표는 지금 오가는 요청, 파란 글은 통과한 것, 회색 카드는 더는 못 쓰는 토큰이에요. 인증 서버 아래 글은 서버가 적어 둔 리프레시 토큰 기록이에요.

같은 일을 코드로 돌려 봤어요. 액세스 토큰은 `이름.사용자.만료 시각.서명` 모양으로 만들어서, API 서버가 키만으로 확인해요. 시각은 자정부터 센 분이고, 화면에는 09:05처럼 바꿔 찍어요.

```python
import hashlib, hmac

KEY = hashlib.sha256(b"demo-secret-do-not-use").digest()  # 인증 서버와 API 서버만 아는 연습용 키
ACCESS_LIFE = 15                                         # 액세스 토큰 수명(분)

def hhmm(t):                                              # 분 → "09:05"
    return f"{t // 60:02d}:{t % 60:02d}"

# ── 인증 서버: 리프레시 토큰마다 기록을 남겨요 ──
refresh_db = {}                       # "RT-1" → {"user", "login", "state"}
serial = {"AT": 0, "RT": 0}

def issue(user, login, now):
    serial["AT"] += 1
    serial["RT"] += 1
    body = f"AT-{serial['AT']}.{user}.{now + ACCESS_LIFE}"           # 이름.사용자.만료 시각
    sig = hmac.new(KEY, body.encode(), hashlib.sha256).hexdigest()[:16]
    rt = f"RT-{serial['RT']}"
    refresh_db[rt] = {"user": user, "login": login, "state": "살아 있음"}
    return body + "." + sig, rt

def refresh(rt, now):                                     # POST /token (grant_type=refresh_token)
    rec = refresh_db.get(rt)
    if rec is None or rec["state"] == "폐기":
        return "400 invalid_grant", None
    if rec["state"] == "씀":                              # 이미 쓴 토큰이 또 왔어요 → 도난 의심
        for r in refresh_db.values():
            if r["login"] == rec["login"]:
                r["state"] = "폐기"
        return "400 invalid_grant (재사용 → 같은 로그인 모두 폐기)", None
    rec["state"] = "씀"                                   # 교체: 한 번 쓰면 끝
    return "200", issue(rec["user"], rec["login"], now)

# ── API 서버: 키로 서명과 만료 시각만 확인해요 ──
def get_orders(authorization, now):
    name, user, exp, sig = authorization.removeprefix("Bearer ").split(".")
    good = hmac.new(KEY, f"{name}.{user}.{exp}".encode(), hashlib.sha256).hexdigest()[:16]
    if not hmac.compare_digest(sig, good):
        return "401 invalid_token"
    if now >= int(exp):
        return "401 invalid_token (만료)"
    return "200"

# ── 브라우저: 401이 오면 한 번만 새로 받아 다시 보내요 ──
class Browser:
    def __init__(self, user, now):
        self.access, self.cookie = issue(user, "로그인#1", now)   # 액세스는 메모리, 리프레시는 쿠키

    def call(self, now):
        at = self.access.split(".")[0]
        result = get_orders("Bearer " + self.access, now)
        print(f"{hhmm(now)} GET /orders  {at} → {result}")
        if not result.startswith("401"):
            return
        status, tokens = refresh(self.cookie, now)
        print(f"{hhmm(now)} POST /token  {self.cookie} → {status}")
        if tokens is None:
            print(f"{hhmm(now)} 로그인 화면으로 가요")
            return
        self.access, self.cookie = tokens
        at = self.access.split(".")[0]
        print(f"{hhmm(now)} GET /orders  {at} → {get_orders('Bearer ' + self.access, now)} (다시 시도)")

start = 9 * 60
me = Browser("mina", start)            # 09:00 로그인 → AT-1(09:15까지), RT-1
stolen = me.cookie                     # 어떤 길로든 RT-1 사본이 새어 나갔다고 해요
me.call(start + 5)
me.call(start + 20)
print(f"{hhmm(start + 30)} 공격자 POST /token  {stolen} → {refresh(stolen, start + 30)[0]}")
me.call(start + 32)
me.call(start + 40)
print({rt: rec["state"] for rt, rec in refresh_db.items()})
```

실행 결과

```text
09:05 GET /orders  AT-1 → 200
09:20 GET /orders  AT-1 → 401 invalid_token (만료)
09:20 POST /token  RT-1 → 200
09:20 GET /orders  AT-2 → 200 (다시 시도)
09:30 공격자 POST /token  RT-1 → 400 invalid_grant (재사용 → 같은 로그인 모두 폐기)
09:32 GET /orders  AT-2 → 200
09:40 GET /orders  AT-2 → 401 invalid_token (만료)
09:40 POST /token  RT-2 → 400 invalid_grant
09:40 로그인 화면으로 가요
{'RT-1': '폐기', 'RT-2': '폐기'}
```

09:32 줄을 보세요. 리프레시 토큰(RT-2)은 이미 폐기됐는데 액세스 토큰(AT-2)은 여전히 200 응답을 받아요. API 서버는 인증 서버의 기록을 보지 않으니까요. 실제 서버의 응답 모양도 같아요. 만료된 액세스 토큰에는 `WWW-Authenticate: Bearer error="invalid_token"` 헤더와 함께 401 응답이 오고(RFC 6750 §3), 못 쓰는 리프레시 토큰에는 오류 코드(`invalid_grant`)가 와요(RFC 6749 §5.2).

## 왜 이렇게 돼요?

1. 베어러 토큰은 가진 사람이 곧 주인이에요. 서버가 따로 확인하지 않는 한, 새어 나간 토큰을 멈추는 건 만료뿐이에요.
2. 액세스 토큰은 요청마다 실려서 여러 서버와 로그, 메모리를 지나가요. 새어 나갈 기회가 가장 많으니 수명을 가장 짧게 둬요.
3. 짧기만 하면 15분마다 로그인해야 해요. 그래서 새 액세스 토큰을 받는 일만 하는 두 번째 토큰이 있어요. RFC 9700 §4.14도 리프레시 토큰 덕분에 액세스 토큰을 짧게 줄 수 있다고 설명해요.
4. 리프레시 토큰은 인증 서버 한 곳에만 가요(RFC 6749 §1.5). 쓸 때마다 서버가 자기 기록과 맞춰 보니, 폐기하면 그 즉시 막혀요.
5. 브라우저 앱처럼 비밀을 숨겨 둘 곳이 없는 클라이언트를 공개 클라이언트(public client)라고 해요. RFC 9700 §2.2.2는 공개 클라이언트의 리프레시 토큰을 보낸 쪽에 묶거나(sender-constrained) 교체를 쓰라고 해요(MUST).
6. 교체를 쓰면 도난이 드러나는 순간이 생겨요. 같은 리프레시 토큰이 두 번 오면 둘 중 하나는 사본이에요. 서버는 누가 진짜인지 모르니 살아 있는 리프레시 토큰을 폐기해요. 진짜 사용자도 다시 로그인해야 하지만, 공격도 함께 멈춰요(RFC 9700 §4.14.2).

::: why
짧은 토큰은 자주 보여 주는 대신 금방 쓸모가 없어지고, 긴 토큰은 오래가는 대신 한 곳에만 보여 주고 쓸 때마다 확인받아요. 새어 나갈 기회가 많은 쪽은 짧게, 오래가는 쪽은 드물게 보여 주는 거예요.
:::

## 이럴 땐 조심해요

**어디에 둘까요?** 브라우저에서 토큰을 둘 곳은 크게 세 가지예요.

| 저장 위치 | 페이지의 스크립트가 읽나요? | 요청에 저절로 실리나요? | 큰 위험 |
|---|---|---|---|
| localStorage | 예, 언제나 | 아니요 | XSS 한 번에 다 새요 |
| 메모리(변수) | 페이지가 떠 있는 동안 | 아니요 | 새로고침하면 사라져요 |
| httpOnly · Secure · SameSite 쿠키 | 아니요 | 예 | CSRF를 따로 막아야 해요 |

OWASP HTML5 보안 가이드는 localStorage의 값은 언제나 스크립트가 읽을 수 있어서 XSS 한 번으로 다 훔쳐 갈 수 있다고 경고해요. OWASP 세션 관리 가이드는 인증 토큰, JWT, 리프레시 토큰을 localStorage나 sessionStorage에 두지 말고, `HttpOnly; Secure; SameSite=Strict` 쿠키나 BFF(Backend-for-Frontend) 방식을 쓰라고 해요. 쿠키는 스크립트가 못 읽는 대신 브라우저가 저절로 실어 보내요. 그래서 다른 사이트가 내 쿠키로 요청을 보내게 하는 CSRF를 따로 막아야 하고, RFC 6750 §5.3도 쿠키에 담는다면 CSRF 대비를 하라고 해요(MUST). httpOnly도 만능은 아니에요. XSS가 일어나면 공격 스크립트는 값을 못 읽어도 그 페이지에서 요청을 보낼 수는 있어요. 위 예시는 액세스 토큰을 메모리에, 리프레시 토큰을 httpOnly 쿠키에 뒀어요. 자세한 득실은 '쿠키·세션·브라우저 저장소'와 'XSS·CSRF와 같은 출처 정책' 페이지에서 봐요.

**로그아웃과 폐기**

- 로그아웃은 세 가지예요. 인증 서버에 리프레시 토큰 폐기를 요청하고(RFC 7009의 폐기 엔드포인트, `token=…&token_type_hint=refresh_token`), 쿠키를 지우고, 메모리의 액세스 토큰을 버려요.
- 폐기 요청은 이미 무효인 토큰이어도 200 응답이 와요(RFC 7009 §2.2). 목적이 이미 이뤄졌으니까요.
- RFC 7009 §2.1은 리프레시 토큰을 폐기할 때, 서버가 액세스 토큰 폐기를 지원하면 같은 허가로 나온 액세스 토큰도 무효로 하라고 해요(SHOULD). 하지만 위 예시처럼 API 서버가 스스로 확인하는 토큰이면 API 서버는 그 사실을 몰라요. 바로 막으려면 표준이 아닌 별도 확인이 필요하고(§3), 아니면 짧은 수명이 대안이에요. 09:32 줄이 바로 그 모습이에요.
- RFC 9700 §4.14.2는 한동안 안 쓴 리프레시 토큰을 만료시키라고 하고(SHOULD), 비밀번호 변경이나 로그아웃 같은 보안 사건 때 폐기해도 된다고 해요(MAY).

**다른 함정**

- 새로 받은 토큰으로 다시 보냈는데도 401 응답이면, 또 시도하지 말고 로그인 화면으로 보내요. 아니면 끝없이 돌아요.
- 403 응답(`insufficient_scope`)은 토큰은 맞는데 권한이 모자란 거예요(RFC 6750 §3.1). 새로 받아도 권한은 그대로라 다시 받지 않아요.
- 여러 요청이 동시에 401 응답을 받으면 각자 새로 받으려다 사고가 나요. 교체 때문에 두 번째 요청이 보낸 리프레시 토큰은 이미 '씀'이라서, 내가 나를 도둑으로 만들어요. 새로 받기는 하나로 묶어요(아래 접힌 상자).
- 토큰을 주소(URL)에 넣지 마요. 방문 기록과 서버 로그에 남아요(RFC 6750 §5.3).
- 토큰은 언제나 HTTPS(TLS)로만 보내요(RFC 6750 §5.3).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**세션 쿠키 한 장**

서버가 '세션 ID → 사용자' 표를 갖고 요청마다 표를 찾아봐요. 표에서 지우면 바로 로그아웃돼요. 대신 서버가 여럿이면 모두 같은 표를 봐야 해요.
:::
::: col
**액세스 토큰 + 리프레시 토큰**

API 서버는 표 없이 서명과 만료 시각만 확인해요. 대신 만료 전에는 못 막아서 수명을 짧게 둬요. 바로 막을 수 있는 건 인증 서버가 기록하는 리프레시 토큰이에요.
:::
::::

놀이공원으로 보면 세션은 '입장객 명단'이에요. 직원이 놀이기구마다 명단을 찾아보죠. 토큰은 '손목 밴드'예요. 직원은 명단 없이 밴드만 보고, 명단은 정문 매표소에만 있어요. 이 토큰 한 쌍을 처음 받는 과정, 그리고 누가 로그인했는지 알려 주는 ID 토큰은 'OAuth 2.0과 OpenID Connect' 페이지에서 봐요.

::: fold
**JavaScript를 안다면**

`fetch` 함수를 감싸서 401 응답이면 새로 받고 다시 보내는 함수를 많이 만들어요. 이때 동시에 온 401 응답들이 **같은 새로 받기 한 번**을 기다리게 해야 해요. 아래는 가짜 서버로 두 방식을 견준 거예요. 따로 받으면 두 번째 요청이 이미 쓴 리프레시 토큰(RT-1)을 보내서, 재사용 감지가 살아 있는 토큰까지 모두 폐기해요.

```javascript
// 가짜 인증 서버: 리프레시 토큰은 한 번만 써요. 쓴 토큰이 또 오면 살아 있는 것까지 폐기해요.
function makeServer() {
  let n = 1, live = "RT-1", current = null;      // AT-1은 이미 만료돼서 current가 비어 있어요
  const used = new Set();
  return {
    async token(rt) {                                   // POST /token
      await null;                                       // 네트워크를 흉내 낸 한 박자
      if (used.has(rt)) { live = null; return { status: 400 }; }
      if (rt !== live) return { status: 400 };
      used.add(rt); n += 1; live = `RT-${n}`; current = `AT-${n}`;
      return { status: 200, access: `AT-${n}`, refresh: live };
    },
    async api(access) { await null; return access === current ? 200 : 401; },
    live: () => live ?? "없음",
  };
}

async function run(shareRefresh) {
  const server = makeServer();
  let access = "AT-1", refresh = "RT-1", pending = null;
  const getNew = async () => {
    const r = await server.token(refresh);
    if (r.status !== 200) return null;
    access = r.access; refresh = r.refresh;
    return access;
  };
  const refreshOnce = () => (pending ??= getNew().finally(() => { pending = null; }));

  async function call(path) {
    if ((await server.api(access)) !== 401) return `${path} 200`;
    const got = await (shareRefresh ? refreshOnce() : getNew());
    return got ? `${path} ${got}로 다시 → ${await server.api(access)}` : `${path} 400 → 다시 로그인`;
  }
  const done = await Promise.all([call("/orders"), call("/profile")]);
  return [...done, `남은 리프레시 토큰: ${server.live()}`];
}

console.log("따로 받기:", (await run(false)).join(" · "));
console.log("한 번만:  ", (await run(true)).join(" · "));
```

실행 결과

```text
따로 받기: /orders AT-2로 다시 → 200 · /profile 400 → 다시 로그인 · 남은 리프레시 토큰: 없음
한 번만:   /orders AT-2로 다시 → 200 · /profile AT-2로 다시 → 200 · 남은 리프레시 토큰: RT-2
```

`pending ??= …` 줄이 핵심이에요. 진행 중인 새로 받기가 있으면 새로 만들지 않고 같은 `Promise` 객체를 돌려줘요.
:::

## 스스로 확인해 봐요

::: check
액세스 토큰 수명을 15분에서 하루로 늘리면 무엇이 편해지고 무엇이 위험해질까요? 내 말로 설명해 보세요.

401 응답과 새로 받기가 줄어서 서버도 사용자도 편해져요. 대신 액세스 토큰이 새어 나가면 하루 동안 막을 길이 없어요. API 서버가 인증 서버의 기록을 보지 않으니까요. 실행 결과의 09:32 줄처럼, 리프레시 토큰을 폐기해도 액세스 토큰은 만료될 때까지 통해요.
:::

::: check
공격자가 미나보다 먼저, 09:10에 리프레시 토큰(RT-1)을 썼다면 09:20에는 무슨 일이 생길까요? 먼저 맞혀 보고 아래를 펼쳐 보세요.

09:10에 공격자가 새 액세스 토큰(AT-2, 09:25까지)과 새 리프레시 토큰(RT-2)을 받아요. 09:20에 미나의 액세스 토큰(AT-1)이 만료돼서 미나가 리프레시 토큰(RT-1)을 보내면, 이미 '씀'이라 재사용이 감지되고 공격자의 리프레시 토큰(RT-2)까지 폐기돼요. 미나는 다시 로그인해야 하고, 공격자는 액세스 토큰(AT-2)이 끝나는 09:25까지만 쓸 수 있어요. 서버는 누가 먼저였는지 몰라도 공격을 멈춰요.
:::

::: check
안 보고 다시 만들어 보기: 공격자 없이 09:00에 로그인하고 09:20과 09:50에 주문 목록을 보면, 무엇이 어떤 순서로 오가는지 적어 보세요.

09:20: AT-1 보냄 → 401 응답 → RT-1 보냄 → 새 토큰 AT-2(09:35까지)·RT-2 받음 → AT-2 토큰으로 다시 → 200 응답. 09:50: AT-2 보냄 → 401 응답 → RT-2 보냄 → 새 토큰 AT-3(10:05까지)·RT-3 받음 → AT-3 토큰으로 다시 → 200 응답. 인증 서버 기록에는 RT-1·RT-2 '씀', RT-3 '살아 있음'이 남아요.
:::
