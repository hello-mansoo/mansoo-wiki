---
{
  "title": "OAuth 2.0과 OpenID Connect",
  "titleEn": "OAuth 2.0 and OpenID Connect",
  "summary": "비밀번호 대신 범위가 정해진 토큰을 앱에 빌려주는 OAuth와, 그 위에 '누구인지'를 얹은 OIDC예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["oauth","oidc","pkce","security","auth"],
  "links": [
    {"to":"cs/http","kind":"builds_on","reason":"OAuth 인가 코드 흐름은 HTTP 302 리다이렉트로 브라우저를 앱과 로그인 서버 사이에 오가게 하고 토큰은 HTTP POST로 받아요. HTTP 요청과 응답의 모양을 알면 OAuth의 단계마다 무엇이 오가는지 읽혀요."},
    {"to":"cs/authn-authz","kind":"builds_on","reason":"인증은 '누구인지', 인가는 '무엇을 해도 되는지'를 정해요. OAuth는 인가를 남에게 맡기는 틀이고 OpenID Connect가 그 위에 인증을 얹었다는 구분이 바로 이 차이에서 나와요."},
    {"to":"cs/access-refresh-token","kind":"builds_on","reason":"OAuth 흐름이 끝나면 앱 손에 액세스 토큰과 리프레시 토큰이 남아요. 두 토큰의 수명과 쓰임을 알면 OAuth가 왜 1회용 코드를 한 번 더 토큰으로 바꾸는지 보여요."},
    {"to":"cs/jwt","kind":"builds_on","reason":"OpenID Connect의 ID 토큰은 JWT 형식이에요. JWT의 헤더·내용·서명 구조를 알면 앱이 ID 토큰의 iss·aud·exp 값을 어떻게 믿고 확인하는지 이해돼요."},
    {"to":"cs/web-attacks-xss-csrf","kind":"related","reason":"OAuth의 state 값은 남이 만든 요청을 내 브라우저가 보내게 하는 CSRF 공격을 돌아오는 주소에서 막는 장치예요. CSRF가 무엇인지 알면 OAuth에 state 값과 PKCE가 왜 붙는지 보여요."},
    {"to":"cs/login-flow","kind":"then","reason":"OpenID Connect로 받은 ID 토큰을 앱 자신의 세션이나 토큰으로 바꿔 로그인 상태를 이어 가는 것이 실제 로그인 구현이에요. 이어서 보면 '구글로 로그인' 버튼 뒤의 전체 흐름이 완성돼요."}
  ],
  "sources": [
    {"title":"RFC 6749 The OAuth 2.0 Authorization Framework — §1 Introduction, §1.1 Roles, §1.4 Access Token, §2.1 Client Types, §3.3 Access Token Scope, §4.1 Authorization Code Grant, §4.2 Implicit Grant, §10.12 Cross-Site Request Forgery","url":"https://www.rfc-editor.org/rfc/rfc6749","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 6750 The OAuth 2.0 Authorization Framework: Bearer Token Usage — §1.2 Terminology, §2.1 Authorization Request Header Field","url":"https://www.rfc-editor.org/rfc/rfc6750","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7636 Proof Key for Code Exchange by OAuth Public Clients (PKCE) — §1, §4, Appendix B","url":"https://www.rfc-editor.org/rfc/rfc7636","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9700 Best Current Practice for OAuth 2.0 Security — §2.1, §2.1.1, §2.1.2, §2.3, §2.4, §4.5, §4.7","url":"https://www.rfc-editor.org/rfc/rfc9700","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"OpenID Connect Core 1.0 incorporating errata set 2 — §1, §2 ID Token, §3.1 Authorization Code Flow, §3.1.3.7 ID Token Validation, §5.4 Scope Values, §5.7 Claim Stability","url":"https://openid.net/specs/openid-connect-core-1_0.html","publisher":"OpenID Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"urllib.parse, hashlib, base64 — Python documentation","url":"https://docs.python.org/3/library/urllib.parse.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

사진 인쇄 앱이 내 구글 포토의 사진을 가져와 인쇄해 주겠대요. 그러려면 앱에 구글 비밀번호를 알려 줘야 할까요?

비밀번호를 그냥 알려 주면 문제가 줄줄이 생겨요. OAuth 규격(RFC 6749 §1)이 꼽는 것들이에요.

- 앱이 내 비밀번호를 저장해 둬야 해요. 앱이 털리면 비밀번호도 같이 털려요.
- 앱은 사진만 필요한데, 비밀번호로는 메일, 결제, 계정 삭제까지 다 할 수 있어요.
- 이 앱 하나만 끊고 싶어도 비밀번호를 바꿔야 해서, 다른 앱도 모두 끊겨요.

OAuth 2.0은 이걸 **비밀번호 대신, 범위와 기한이 정해진 열쇠를 따로 만들어 주는 방법**으로 풀어요. 그런데 이 열쇠는 "사진을 읽어도 된다"는 허락일 뿐, "이 사람이 누구다"는 말해 주지 않아요. "구글로 로그인" 버튼에 필요한 그 정보를 얹은 것이 OpenID Connect예요.

## 이름부터 알고 가요

- **OAuth 2.0(오어스, RFC 6749)**: 내 자원에 대한 접근 권한을 다른 앱에 맡기는(위임하는) 틀이에요. 영어로 delegated authorization이라고 해요. 로그인 규격이 아니에요.
- **네 역할(roles)**: OAuth는 등장인물을 넷으로 나눠요(§1.1).
  - **자원 소유자(resource owner)**: 권한을 줄 수 있는 쪽. 사람이면 바로 **나**예요.
  - **클라이언트(client)**: 내 허락을 받아 내 대신 요청하는 **앱**이에요.
  - **인가 서버(authorization server)**: 나를 확인하고 허락을 받은 뒤 앱에 토큰을 주는 서버. 예: **구글 로그인 서버**.
  - **자원 서버(resource server)**: 사진 같은 보호된 자원을 가진 서버. 예: **구글 API**.
- **액세스 토큰(access token)**: 정해진 범위와 기간의 접근 권한을 나타내는 문자열이에요(§1.4).
- **범위(scope)와 동의(consent)**: 범위는 앱이 원하는 권한을 공백으로 구분해 적은 목록이에요(§3.3). 동의는 내가 그 범위를 보고 허락하는 일이에요.
- **인가 코드(authorization code)**: 액세스 토큰으로 바꿀 수 있는 짧게 사는 1회용 교환권이에요. 규격은 수명을 최대 10분으로 권해요(§4.1.2).
- **돌아올 주소(redirect_uri)**: 인가 서버가 일을 마치고 브라우저를 돌려보낼 앱의 주소예요.
- **state 값**: 앱이 만든 맞히기 어려운 값이에요. 갈 때 붙여 보내면 돌아올 때 그대로 돌아와서, 앱이 "내가 시작한 요청"인지 확인해요.
- **PKCE(Proof Key for Code Exchange, 픽시, RFC 7636)**: 앱이 비밀 값(**code_verifier**, 줄여서 verifier)을 만들고, 그 해시(**code_challenge**)만 먼저 보내 두는 장치예요. 코드를 토큰으로 바꿀 때 원래 값을 내밀어야 해요.
- **OpenID Connect(OIDC)**: OAuth 2.0 위에 얹은 신원 층(identity layer)이에요. 앱이 "누가 로그인했는지"를 확인할 수 있게 해요.
- **ID 토큰(ID token)**: 로그인한 사용자에 대해 인가 서버가 써 준 JWT예요. JWT는 서명할 수 있는 JSON 문서 형식이에요.

비유하면 OAuth는 **발레 키(valet key)**예요. 주차 직원에게 집 열쇠까지 달린 열쇠 꾸러미(비밀번호)를 통째로 주는 대신, 시동만 걸리고 트렁크는 안 열리는 키(액세스 토큰)를 주는 거죠. 다만 OAuth에서는 내가 키를 직접 깎지 않아요. 열쇠 가게 같은 인가 서버가 내 허락을 받고 만들어서 앱에 건네요.

## 처음엔 이렇게 생겼어요

사진 인쇄 앱이 내 사진을 읽으려는 장면이에요. 구글을 예로 들었지만, 아래 주소와 값은 모두 `example.com` 주소로 지어낸 예시예요.

| 누가 | 처음에 가진 것 |
|---|---|
| 나 (자원 소유자) | 구글 비밀번호(나만 알아요), 브라우저 |
| 앱 (클라이언트) | 앱 이름 `photo-print-app`, 미리 등록한 돌아올 주소 `https://app.example.com/callback` |
| 구글 로그인 서버 (인가 서버) | 내 계정, 등록된 앱 목록 |
| 구글 API (자원 서버) | 내 사진, 토큰을 확인하는 방법 |

앱이 원하는 범위는 `openid photos.read` 두 개예요. 그중 `photos.read` 값은 지어낸 "사진 읽기" 범위이고, `openid` 값은 OpenID Connect를 쓰겠다는 표시예요(OIDC §3.1.2.1). 앱은 시작하기 전에 state 값과 verifier 값을 하나씩 만들어 내 브라우저 세션에 적어 둬요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **앱은 비밀번호를 받지 않아요. 브라우저를 로그인 서버에 보냈다가 1회용 코드를 들고 오게 하고, 그 코드를 뒤에서 직접 토큰으로 바꿔요.** 이게 인가 코드 흐름(Authorization Code Flow, RFC 6749 §4.1)이에요.

::: sketch
```json
{"caption": "OAuth 인가 코드 흐름 + PKCE + OpenID Connect: 비밀번호는 로그인 서버만 보고, 앱은 코드를 토큰으로 바꿔요", "kind": "frames", "width": 800, "height": 660, "frames": [{"title": "처음", "add": [{"id": "h0", "type": "box", "x": 5, "y": 18, "w": 180, "h": 46, "label": "나", "size": 19, "fill": "solid"}, {"id": "u0", "type": "text", "x": 45, "y": 86, "label": "자원 소유자", "tone": "mute", "size": 18}, {"id": "h1", "type": "box", "x": 210, "y": 18, "w": 180, "h": 46, "label": "앱", "size": 19, "fill": "solid"}, {"id": "u1", "type": "text", "x": 255, "y": 86, "label": "클라이언트", "tone": "mute", "size": 18}, {"id": "h2", "type": "box", "x": 415, "y": 18, "w": 180, "h": 46, "label": "구글 로그인 서버", "size": 19, "fill": "solid"}, {"id": "u2", "type": "text", "x": 464, "y": 86, "label": "인가 서버", "tone": "mute", "size": 18}, {"id": "h3", "type": "box", "x": 615, "y": 18, "w": 180, "h": 46, "label": "구글 API", "size": 19, "fill": "solid"}, {"id": "u3", "type": "text", "x": 664, "y": 86, "label": "자원 서버", "tone": "mute", "size": 18}, {"id": "sep", "type": "line", "x": 20, "y": 488, "x2": 780, "y2": 488, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 520, "label": "앱이 적어 둔 것: state = af0ifjsldkj · verifier (비밀)", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "앱 손에 든 것: 없음", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "로그인 서버가 적어 둔 것: 없음", "size": 18}, {"id": "s3", "type": "text", "x": 40, "y": 628, "label": "내 비밀번호를 본 곳: 아직 없음", "size": 18}], "note": "사진 인쇄 앱이 내 사진을 읽고 싶어요. 앱은 비밀번호를 묻지 않고, 먼저 맞히기 어려운 값 두 개를 만들어 적어 둬요. 돌아올 때 확인할 ==state 값==과, 마지막에 내밀 ==verifier 값==이에요.", "guess": {"ask": "앱이 맨 먼저 나를 어디로 보낼까요?", "choices": ["구글 로그인 서버", "구글 API", "앱의 비밀번호 칸"], "answer": ["구글 로그인 서버"]}}, {"title": "① 로그인 서버로", "add": [{"id": "m0", "type": "arrow", "x": 294, "y": 140, "x2": 101, "y2": 140, "label": "302: 로그인 서버로 가세요", "size": 18, "tone": "red"}], "note": "앱이 브라우저에게 **302 리다이렉트**로 답해요. \"로그인 서버로 가세요\"라는 뜻이에요. 가야 할 주소에는 앱 이름(client_id), 돌아올 주소(redirect_uri), 원하는 범위(scope), state 값, challenge 값이 붙어 있어요."}, {"title": "② 인가 요청", "add": [{"id": "m0", "type": "arrow", "x": 294, "y": 140, "x2": 101, "y2": 140, "label": "302: 로그인 서버로 가세요", "size": 18}, {"id": "m1", "type": "arrow", "x": 101, "y": 180, "x2": 499, "y2": 180, "label": "GET /authorize ?client_id·scope·state·challenge", "size": 18, "tone": "red"}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "로그인 서버가 적어 둔 것: challenge = E9Mel…", "tone": "red", "size": 18}], "note": "브라우저가 그 주소로 로그인 서버에 가요. 로그인 서버는 challenge 값(**E9Mel…**)을 적어 둬요. verifier 값의 SHA-256 해시라서, 이것만 봐서는 verifier 값을 알 수 없어요.", "guess": {"ask": "비밀번호는 누구에게 입력할까요?", "choices": ["앱", "구글 로그인 서버", "구글 API"], "answer": ["구글 로그인 서버"]}}, {"title": "③ 로그인과 동의", "add": [{"id": "m1", "type": "arrow", "x": 101, "y": 180, "x2": 499, "y2": 180, "label": "GET /authorize ?client_id·scope·state·challenge", "size": 18}, {"id": "m2", "type": "arrow", "x": 101, "y": 220, "x2": 499, "y2": 220, "label": "비밀번호 입력 + '허락' 누름", "size": 18, "tone": "red"}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "로그인 서버가 적어 둔 것: challenge = E9Mel…", "size": 18}, {"id": "s3", "type": "text", "x": 40, "y": 628, "label": "내 비밀번호를 본 곳: 구글 로그인 서버뿐", "tone": "red", "size": 18}], "note": "로그인 화면은 ==구글의 화면==이에요. 나는 비밀번호를 구글에게만 입력하고, \"사진 인쇄 앱이 사진 보기(읽기만)를 원해요\"라는 동의 화면에서 **허락**을 눌러요.", "guess": {"ask": "로그인 서버가 나를 돌려보낼 때 주소에 무엇을 붙일까요?", "choices": ["액세스 토큰", "1회용 코드", "내 비밀번호"], "answer": ["1회용 코드"]}}, {"title": "④ 코드 들고 돌아옴", "add": [{"id": "m2", "type": "arrow", "x": 101, "y": 220, "x2": 499, "y2": 220, "label": "비밀번호 입력 + '허락' 누름", "size": 18}, {"id": "m3", "type": "arrow", "x": 499, "y": 260, "x2": 101, "y2": 260, "label": "302 → /callback?code=c1&state=af0ifjsldkj", "size": 18, "tone": "red"}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "로그인 서버가 적어 둔 것: 코드 c1 ↔ challenge E9Mel…", "tone": "red", "size": 18}, {"id": "s3", "type": "text", "x": 40, "y": 628, "label": "내 비밀번호를 본 곳: 구글 로그인 서버뿐", "size": 18}], "note": "로그인 서버가 나를 앱의 돌아올 주소로 다시 보내요. 주소에는 짧게 사는 1회용 **코드(c1)**와, 앱이 처음 보낸 state 값이 그대로 붙어 있어요. 토큰은 아직 주소에 실리지 않아요."}, {"title": "⑤ 앱에 도착", "add": [{"id": "m3", "type": "arrow", "x": 499, "y": 260, "x2": 101, "y2": 260, "label": "302 → /callback?code=c1&state=af0ifjsldkj", "size": 18}, {"id": "m4", "type": "arrow", "x": 101, "y": 300, "x2": 294, "y2": 300, "label": "GET /callback?code=c1&state=…", "size": 18, "tone": "red"}, {"id": "s0", "type": "text", "x": 40, "y": 520, "label": "앱이 적어 둔 것: state = af0ifjsldkj · verifier (비밀)", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "앱 손에 든 것: 코드 c1 (혼자서는 못 써요)", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "로그인 서버가 적어 둔 것: 코드 c1 ↔ challenge E9Mel…", "size": 18}], "note": "브라우저가 앱의 /callback 주소를 열어요. 앱은 먼저 **state 값이 적어 둔 값과 같은지** 봐요. 같아야 \"내가 시작한 로그인\"이에요. 이제 앱 손에 코드가 있어요.", "guess": {"ask": "코드를 토큰으로 바꿀 때 앱이 함께 내미는 비밀은?", "choices": ["state 값", "verifier 값", "내 비밀번호"], "answer": ["verifier 값"]}}, {"title": "⑥ 코드 → 토큰 교환", "add": [{"id": "m4", "type": "arrow", "x": 101, "y": 300, "x2": 294, "y2": 300, "label": "GET /callback?code=c1&state=…", "size": 18}, {"id": "m5", "type": "arrow", "x": 306, "y": 340, "x2": 499, "y2": 340, "label": "POST /token  code=c1 + verifier", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "앱 손에 든 것: 코드 c1 (혼자서는 못 써요)", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "로그인 서버가 적어 둔 것: 코드 c1 사용 끝(지움)", "tone": "red", "size": 18}], "note": "앱이 브라우저를 거치지 않고 로그인 서버의 토큰 엔드포인트에 직접 요청해요. 코드와 함께 **verifier 값**을 내밀어요. 서버는 verifier 값을 해시해서 적어 둔 challenge 값과 같은지 보고, 쓴 코드는 지워요."}, {"title": "⑦ 토큰 받음", "add": [{"id": "m5", "type": "arrow", "x": 306, "y": 340, "x2": 499, "y2": 340, "label": "POST /token  code=c1 + verifier", "size": 18}, {"id": "m6", "type": "arrow", "x": 499, "y": 380, "x2": 306, "y2": 380, "label": "액세스 토큰 + ID 토큰", "size": 18, "tone": "red"}, {"id": "s0", "type": "text", "x": 40, "y": 520, "label": "앱이 적어 둔 것: state = af0ifjsldkj · verifier (비밀)", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "앱 손에 든 것: 액세스 토큰(사진 읽기) + ID 토큰(누구인지)", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "로그인 서버가 적어 둔 것: 코드 c1 사용 끝(지움)", "size": 18}], "note": "로그인 서버가 **액세스 토큰**을 줘요. scope 목록에 openid 값이 있었으니 **ID 토큰**도 함께 와요. 액세스 토큰은 \"사진 읽기 허락\", ID 토큰은 \"이 사람이 누구인지\"를 말해요.", "guess": {"ask": "사진을 받으러 갈 때 무엇을 보여 줄까요?", "choices": ["ID 토큰", "액세스 토큰"], "answer": ["액세스 토큰"]}}, {"title": "⑧ API 호출", "add": [{"id": "m6", "type": "arrow", "x": 499, "y": 380, "x2": 306, "y2": 380, "label": "액세스 토큰 + ID 토큰", "size": 18}, {"id": "m7", "type": "arrow", "x": 306, "y": 420, "x2": 699, "y2": 420, "label": "GET /photos  Authorization: Bearer 액세스 토큰", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "앱 손에 든 것: 액세스 토큰(사진 읽기) + ID 토큰(누구인지)", "size": 18}], "note": "앱이 구글 API에 사진을 달라고 하면서 액세스 토큰을 **Authorization: Bearer** 헤더에 실어요. API는 토큰이 살아 있는지, 범위가 사진 읽기인지 확인해요."}, {"title": "⑨ 사진 도착", "add": [{"id": "m7", "type": "arrow", "x": 306, "y": 420, "x2": 699, "y2": 420, "label": "GET /photos  Authorization: Bearer 액세스 토큰", "size": 18}, {"id": "m8", "type": "arrow", "x": 699, "y": 460, "x2": 306, "y2": 460, "label": "200 사진 목록 (읽기만)", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "앱 손에 든 것: 사진 목록", "tone": "red", "size": 18}, {"id": "s3", "type": "text", "x": 40, "y": 628, "label": "내 비밀번호를 본 곳: 구글 로그인 서버뿐", "tone": "blue", "size": 18}], "note": "사진 목록이 와요. 끝까지 ==비밀번호는 구글 로그인 서버만== 봤고, 앱이 받은 건 사진 읽기만 되는 토큰이에요. 이 허락은 나중에 이 앱만 골라 거둘 수 있어요."}]}
```
:::

위 네 상자가 네 역할이고, 그 아래 작은 글씨가 공식 이름이에요. 화살표 하나가 메시지 하나이고, 아래로 갈수록 나중이에요. 빨간 화살표가 지금 오가는 메시지예요. 선 아래 네 줄은 지금 누가 무엇을 들고 있는지 보여 줘요.

①~②에서 앱이 만드는 주소를 Python으로 만들어 볼게요. `urlencode` 함수는 사전(dict)을 `이름=값&이름=값` 모양으로 바꾸고, 주소에 못 쓰는 글자는 `%3A` 같은 코드로 바꿔요. verifier 값은 RFC 7636 부록 B의 예시를 그대로 썼어요.

```python
import base64, hashlib
from urllib.parse import urlencode

# 고정된 예시 값이에요. 실제로는 로그인마다 secrets 모듈로 새로 만들어요.
verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"   # RFC 7636 부록 B의 예시
state = "af0ifjsldkj"

digest = hashlib.sha256(verifier.encode("ascii")).digest()               # SHA-256 해시 32바이트
challenge = base64.urlsafe_b64encode(digest).rstrip(b"=").decode("ascii")  # 주소에 넣을 글자로

params = {
    "response_type": "code",
    "client_id": "photo-print-app",
    "redirect_uri": "https://app.example.com/callback",
    "scope": "openid photos.read",
    "state": state,
    "code_challenge": challenge,
    "code_challenge_method": "S256",
}
url = "https://login.example.com/authorize?" + urlencode(params)
print(url.replace("&", "\n  &"))
print("verifier 길이:", len(verifier), "· challenge 길이:", len(challenge))
```

실행 결과

```text
https://login.example.com/authorize?response_type=code
  &client_id=photo-print-app
  &redirect_uri=https%3A%2F%2Fapp.example.com%2Fcallback
  &scope=openid+photos.read
  &state=af0ifjsldkj
  &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
  &code_challenge_method=S256
verifier 길이: 43 · challenge 길이: 43
```

challenge 값(`E9Mel…-cM`)이 RFC 7636 부록 B에 적힌 값과 글자 하나까지 같아요. 이렇게 만드는 방식을 S256 방식이라고 해요. verifier 값을 SHA-256으로 해시하고, 주소에 넣을 수 있는 base64url 글자로 바꾼 뒤 끝의 `=` 문자를 떼요. verifier 값은 43~128자여야 해요(RFC 7636 §4.1). 32바이트 해시를 base64url 글자로 바꾸면 43자라서 challenge 값도 43자예요. scope 값의 공백은 주소에서 `+` 문자로 바뀌었어요.

이번엔 ④~⑥에서 로그인 서버와 앱이 하는 확인을 흉내 내 볼게요. 정상 흐름 하나와, 막혀야 하는 세 경우예요.

```python
import base64, hashlib

def s256(verifier):
    digest = hashlib.sha256(verifier.encode("ascii")).digest()
    return base64.urlsafe_b64encode(digest).rstrip(b"=").decode("ascii")

APP, CALLBACK = "photo-print-app", "https://app.example.com/callback"

# ── 인가 서버(로그인 서버) ──
codes = {}   # 코드 → 그 코드를 줄 때 함께 적어 둔 것

def authorize(user, challenge, n):
    code = f"code-{n}"                    # 실제로는 맞힐 수 없는 무작위 값, 수명은 몇 분
    codes[code] = {"user": user, "client_id": APP, "redirect_uri": CALLBACK, "challenge": challenge}
    return code

def token_endpoint(code, client_id, redirect_uri, verifier):
    saved = codes.pop(code, None)         # 꺼내면서 지워요: 코드는 한 번만 써요
    if saved is None:
        return "invalid_grant: 없거나 이미 쓴 코드"
    if (client_id, redirect_uri) != (saved["client_id"], saved["redirect_uri"]):
        return "invalid_grant: 다른 앱이나 다른 주소"
    if s256(verifier) != saved["challenge"]:
        return "invalid_grant: verifier가 안 맞아요"
    return f"access_token 발급 ({saved['user']}의 사진 읽기)"

# ── 앱(클라이언트): 로그인을 시작할 때 내 브라우저 세션에 적어 둔 값 ──
session = {"state": "af0ifjsldkj", "verifier": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"}

def callback(state, code):                # 로그인 서버가 나를 돌려보낸 주소
    if state != session["state"]:
        return "거절: state가 달라요 (내가 시작한 로그인이 아니에요)"
    return token_endpoint(code, APP, CALLBACK, session["verifier"])

code1 = authorize("나", s256(session["verifier"]), 1)
print("1) 정상 흐름     →", callback("af0ifjsldkj", code1))
print("2) 같은 코드 또  →", callback("af0ifjsldkj", code1))
evil = authorize("공격자", s256("attacker-verifier-0000000000000000000000000"), 2)
print("3) 남이 준 주소  →", callback("evil-state", evil))
code3 = authorize("나", s256(session["verifier"]), 3)
print("4) 훔친 코드     →", token_endpoint(code3, APP, CALLBACK, "attacker-guess-00000000000000000000000000"))
```

실행 결과

```text
1) 정상 흐름     → access_token 발급 (나의 사진 읽기)
2) 같은 코드 또  → invalid_grant: 없거나 이미 쓴 코드
3) 남이 준 주소  → 거절: state가 달라요 (내가 시작한 로그인이 아니에요)
4) 훔친 코드     → invalid_grant: verifier가 안 맞아요
```

2)는 코드를 한 번만 쓰게 하는 규칙(RFC 6749 §4.1.2)이에요. 3)은 공격자가 자기 코드를 붙인 돌아올 주소를 내 브라우저가 열게 한 경우인데, 공격자는 내 state 값을 모르니 막혀요. 4)는 코드를 중간에 훔친 사람이 직접 토큰을 받으려는 경우인데, verifier 값이 없어서 막혀요. `invalid_grant` 오류는 규격이 정한 이름이에요(RFC 7636 §4.6).

## 왜 이렇게 돼요?

1. **비밀번호는 로그인 서버에만 가요.** 앱은 비밀번호 대신 따로 만든 토큰을 받아요. 그래서 앱이 털려도 비밀번호는 안전하고, 권한은 허락한 범위만큼이고, 이 앱 하나만 골라 끊을 수 있어요(RFC 6749 §1).
2. **주소로는 코드만, 토큰은 뒤에서 받아요.** 브라우저 주소는 방문 기록이나 같은 기기의 다른 앱에 드러나기 쉬워요. 그래서 주소에는 짧게 사는 1회용 코드만 싣고, 토큰은 앱이 토큰 엔드포인트에 직접 요청해서 받아요. 이러면 토큰이 브라우저에 드러나지 않고, 서버는 그때 앱도 확인할 수 있어요(OIDC §3.1).
3. **돌아오는 주소는 누구나 열게 만들 수 있어요.** 그래서 state 값이 필요해요. 공격자가 자기 코드를 붙인 주소를 내 브라우저가 열게 하면, 앱이 공격자 계정의 토큰을 내 것으로 알고 쓸 수 있어요. 규격의 예로는 내 은행 정보가 공격자 쪽에 저장돼요(RFC 6749 §10.12). 내 세션에 묶인 state 값이 맞는지 보면 남이 만든 주소를 가려낼 수 있어요.
4. **코드는 새어 나갈 수 있어요.** 그래서 PKCE가 필요해요. 휴대폰에서는 나쁜 앱이 같은 돌아올 주소를 등록해 코드를 가로챈 일이 실제로 있었어요(RFC 7636 §1). 처음에 verifier 값의 해시만 걸어 두고 마지막에 원래 값을 내밀게 하면, 해시에서 원래 값을 거꾸로 구할 수 없으니 코드만 가진 사람은 토큰을 못 받아요.
5. **허락과 신원은 달라요.** 그래서 OIDC가 필요해요. 액세스 토큰은 "사진을 읽어도 된다"는 뜻이고, 자원 서버가 보고 판단해요. ID 토큰은 "누가, 어느 앱에게, 언제까지 유효하게 로그인했다"를 적은 문서이고, 앱이 직접 읽어요.

::: why
비밀번호를 앱에서 떼어 내고, 드러나는 길(브라우저 주소)에는 혼자서는 쓸모없는 코드만 흘려보내는 것. OAuth의 단계와 장치는 모두 이 두 가지를 지키려고 있어요.
:::

## 이럴 땐 조심해요

- **임플리시트 흐름(implicit grant)은 이제 쓰지 않아요.** 코드 없이 액세스 토큰을 돌아오는 주소에 바로 실어 보내는 옛 방식이에요(RFC 6749 §4.2). 토큰이 주소에 드러나 새거나 남이 다시 쓸 수 있어서, 보안 권고(RFC 9700 §2.1.2)는 쓰지 말고(SHOULD NOT) 코드 흐름을 쓰라고 해요.
- **비밀번호를 앱에 넘기는 방식도 금지예요.** OAuth 2.0에는 앱이 내 아이디와 비밀번호를 받아 토큰을 얻는 방식(resource owner password credentials grant)도 있었어요. RFC 9700 §2.4는 이걸 쓰면 안 된다(MUST NOT)고 해요.
- **PKCE는 거의 늘 켜요.** 휴대폰 앱이나 브라우저 안 앱처럼 비밀을 지킬 수 없는 공개 클라이언트(public client)는 꼭(MUST), 서버에서 도는 기밀 클라이언트(confidential client)도 권장(RECOMMENDED)이에요. 방식은 `plain` 방식이 아니라 S256 방식을 써요(RFC 9700 §2.1.1).
- **돌아올 주소는 글자 그대로 비교해요.** 로그인 서버는 미리 등록된 주소와 정확히 같은 문자열인지 봐야 해요(RFC 9700 §2.1). 비슷한 주소를 허용하면 코드가 엉뚱한 곳으로 새어요.
- **액세스 토큰은 가진 사람 누구나 써요.** 이런 토큰을 베어러 토큰(bearer token)이라고 해요(RFC 6750 §1.2). 로그나 주소에 남기지 말고, 범위는 꼭 필요한 만큼만 받아요(RFC 9700 §2.3).
- **"액세스 토큰을 받았으니 로그인 성공"은 틀려요.** 액세스 토큰은 앱에게 보통 뜻 없는 문자열이고(RFC 6749 §1.4), OAuth 2.0 자체에는 누가 로그인했는지 알려 주는 표준 방법이 없어요(OIDC §1). 로그인에는 ID 토큰을 쓰고, 아래 네 가지를 확인해요(OIDC §3.1.3.7).

```python
ISSUER, CLIENT_ID = "https://login.example.com", "photo-print-app"
NOW = 1_800_000_000                      # 지금 시각(1970년부터 센 초), 예시로 고정

def check_id_token(claims, sent_nonce):
    """서명 확인은 JWT 문서에서 다뤄요. 여기서는 내용(클레임)만 봐요."""
    aud = claims["aud"] if isinstance(claims["aud"], list) else [claims["aud"]]
    if claims["iss"] != ISSUER:
        return "거절: 다른 발급자(iss)"
    if CLIENT_ID not in aud:
        return "거절: 다른 앱에게 준 토큰(aud)"
    if NOW >= claims["exp"]:
        return "거절: 만료됨(exp)"
    if claims.get("nonce") != sent_nonce:
        return "거절: 내가 보낸 nonce가 아님"
    return f"로그인 성공: 사용자 키 = ({claims['iss']}, {claims['sub']})"

good = {"iss": ISSUER, "sub": "24400320", "aud": CLIENT_ID,
        "iat": NOW - 60, "exp": NOW + 540, "nonce": "n-0S6_WzA2Mj"}
print(check_id_token(good, "n-0S6_WzA2Mj"))
print(check_id_token(dict(good, aud="other-app"), "n-0S6_WzA2Mj"))
print(check_id_token(dict(good, exp=NOW - 1), "n-0S6_WzA2Mj"))
print(check_id_token(good, "n-다른값"))
```

실행 결과

```text
로그인 성공: 사용자 키 = (https://login.example.com, 24400320)
거절: 다른 앱에게 준 토큰(aud)
거절: 만료됨(exp)
거절: 내가 보낸 nonce가 아님
```

ID 토큰 안의 값을 클레임(claim)이라고 해요. **iss** 칸은 발급자, **sub** 칸은 그 발급자 안에서 사용자를 가리키는 번호, **aud** 칸은 이 토큰을 받을 앱(client_id), **exp** 칸은 만료 시각, **nonce** 칸은 앱이 요청 때 보낸 1회용 값이에요(OIDC §2).

- 사용자는 이메일이 아니라 **iss 값과 sub 값을 묶어서** 구별해요. 규격은 이 둘만 바뀌지 않는 식별자로 믿을 수 있다고 해요(OIDC §5.7).
- 서명 확인은 경우에 따라 달라요. 코드 흐름에서 토큰 엔드포인트로부터 TLS로 직접 받은 ID 토큰은 TLS 서버 확인으로 서명 확인을 대신해도 돼요. 다른 길로 받은 ID 토큰은 서명을 꼭 확인해야 해요(OIDC §3.1.3.7).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**OAuth 2.0 (인가)**

- 묻는 것: 이 앱이 **무엇을 해도 되나**
- 결과물: 액세스 토큰
- 읽는 쪽: 자원 서버(구글 API)
- 앱에게는 보통 뜻 없는 문자열이에요
:::
::: col
**OpenID Connect (인증)**

- 묻는 것: 지금 **누가** 로그인했나
- 결과물: ID 토큰(JWT)
- 읽는 쪽: 앱(클라이언트)
- iss·sub·aud·exp·nonce 값을 앱이 직접 확인해요
:::
::::

비밀번호를 앱에 주는 방식과 견주면, OAuth는 같은 일을 **더 좁은 권한, 더 짧은 기한, 따로 끊을 수 있는 열쇠**로 해요. 앱 자체 회원가입·로그인과 견주면, OIDC는 "이 사람이 누구인지" 확인하는 일을 구글 같은 발급자에게 맡겨요. 대신 앱은 발급자를 믿어야 하고, 받은 ID 토큰을 위처럼 꼼꼼히 확인해야 해요.

::: fold
**JavaScript를 안다면**

브라우저와 Node에는 같은 일을 하는 도구가 있어요. `URLSearchParams` 객체가 Python의 `urlencode` 함수, `crypto.subtle.digest` 함수가 `hashlib.sha256` 함수 역할이에요. 아래는 Node에서 돌린 코드예요. 브라우저에는 `Buffer` 객체가 없어서 base64url 변환은 `btoa` 함수로 직접 해야 해요.

```javascript
const verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk";
const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
const challenge = Buffer.from(digest).toString("base64url");   // 끝의 '='은 붙지 않아요
const query = new URLSearchParams({ scope: "openid photos.read", state: "af0ifjsldkj", code_challenge: challenge });
console.log(challenge);
console.log(query.toString());
```

실행 결과

```text
E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
scope=openid+photos.read&state=af0ifjsldkj&code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
```
:::

## 스스로 확인해 봐요

::: check
그림의 ①~⑨ 가운데 앱이 내 비밀번호를 본 단계가 있나요? 액세스 토큰은 누구에게 보여 주나요?

없어요. 비밀번호는 ③에서 구글 로그인 서버에만 입력해요. 액세스 토큰은 ⑧에서 자원 서버(구글 API)에 `Authorization: Bearer` 헤더로 보여 줘요.
:::

::: check
공격자가 ④의 주소에서 코드를 훔쳤어요. 왜 그 코드를 토큰으로 바꾸지 못할까요? 내 말로 설명해 보세요.

로그인 서버는 ②에서 받은 challenge 값을 코드와 묶어 적어 뒀어요. 토큰으로 바꾸려면 그 challenge 값을 만든 원래 verifier 값을 내밀어야 하는데, verifier 값은 앱만 갖고 있고 주소로 오간 적이 없어요. 해시에서 원래 값을 거꾸로 구할 수도 없어서 막혀요.
:::

::: check
"구글 API에서 사용자 정보를 읽을 수 있는 액세스 토큰을 받았으니 그 사람으로 로그인시키면 된다"는 생각은 어디가 위험할까요?

액세스 토큰은 앱에게 뜻 없는 문자열이라, 그 토큰이 어느 앱을 위해 발급됐는지 앱이 읽어 낼 수 없어요. API는 토큰이 살아 있으면 정보를 돌려줄 뿐이니, 다른 앱에서 받은 토큰을 누가 들고 와도 그 사람으로 로그인될 수 있어요. ID 토큰은 aud 값에 내 client_id 값이 있는지, iss·exp·nonce 값이 맞는지 확인할 수 있어서 로그인에 써요.
:::

::: check
안 보고 다시 그려 보기: 네 역할 상자를 그리고, 앱이 사진을 받을 때까지의 메시지를 순서대로 화살표로 이어 보세요.

① 앱 → 나: 로그인 서버로 가라(302) ② 나 → 로그인 서버: 인가 요청(client_id·scope·state·challenge) ③ 나 → 로그인 서버: 로그인과 동의 ④ 로그인 서버 → 나: 코드와 state 값을 붙여 돌려보냄 ⑤ 나 → 앱: 돌아올 주소 열기(state 확인) ⑥ 앱 → 로그인 서버: 코드 + verifier ⑦ 로그인 서버 → 앱: 액세스 토큰 + ID 토큰 ⑧ 앱 → API: Bearer 토큰 ⑨ API → 앱: 사진.
:::
