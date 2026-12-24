---
{
  "title": "로그인은 실제로 어떻게 만들까",
  "titleEn": "How Login Is Really Built",
  "summary": "비밀번호는 솔트+느린 해시로 저장하고, 로그인 뒤엔 세션 쿠키로, 구글 로그인은 코드 교환으로 알아봐요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["security","auth","password","session","oauth"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-12-22",
  "links": [
    {"to":"cs/hash-encrypt-encode","kind":"builds_on","reason":"비밀번호는 되돌릴 수 없는 해시로만 저장해야 해서, 해시·암호화·인코딩의 차이를 알면 로그인 서버가 원문 대신 솔트를 섞은 해시만 적어 두는 이유가 보여요."},
    {"to":"cs/cookie-session-storage","kind":"builds_on","reason":"로그인 뒤의 요청을 알아보는 세션 ID는 쿠키에 실려 다녀요. 쿠키·세션·브라우저 저장소를 먼저 알면 로그인 서버가 HttpOnly·Secure·SameSite 속성을 고르는 이유가 보여요."},
    {"to":"cs/web-attacks-xss-csrf","kind":"builds_on","reason":"브라우저가 쿠키를 자동으로 실어 보내서 로그인 세션은 CSRF의 표적이 돼요. XSS·CSRF와 같은 출처 정책을 알면 SameSite와 CSRF 토큰이 각각 무엇을 막는지 보여요."},
    {"to":"cs/oauth-oidc","kind":"builds_on","reason":"‘구글로 로그인’은 OAuth 2.0 인가 코드 흐름 위에 OpenID Connect의 ID 토큰을 얹은 거예요. OAuth 2.0과 OpenID Connect를 먼저 보면 로그인 흐름에 나오는 각 값과 검증 규칙이 보여요."},
    {"to":"cs/access-refresh-token","kind":"builds_on","reason":"서버 세션 대신 토큰으로 로그인 상태를 들고 다니는 방식도 있어요. 액세스 토큰과 리프레시 토큰을 먼저 보면 로그인 흐름에서 두 방식의 차이와 만료·재발급 규칙이 보여요."},
    {"to":"cs/authn-authz","kind":"related","reason":"로그인은 ‘누구인가’를 확인하는 인증이고, ‘무엇을 해도 되나’는 인가가 따로 정해요. 인증과 인가를 함께 보면 로그인 뒤에 401 응답과 403 응답이 갈리는 지점이 보여요."}
  ],
  "sources": [
    {"title":"OWASP Password Storage Cheat Sheet (Argon2id, scrypt, bcrypt, PBKDF2 parameters; salting; work factors)","url":"https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP Authentication Cheat Sheet (generic error messages, response time, login throttling, account lockout, MFA, password length, secure comparison)","url":"https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP Session Management Cheat Sheet (session ID entropy, cookie attributes, renewal after login, timeouts, logout)","url":"https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP Cross-Site Request Forgery Prevention Cheat Sheet (SameSite, tokens, XSS defeats CSRF defenses)","url":"https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 6749 The OAuth 2.0 Authorization Framework — §4.1 Authorization Code Grant, §10.12 CSRF","url":"https://www.rfc-editor.org/rfc/rfc6749","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7636 Proof Key for Code Exchange by OAuth Public Clients (PKCE) — §4, Appendix B","url":"https://www.rfc-editor.org/rfc/rfc7636","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9700 Best Current Practice for OAuth 2.0 Security (BCP 240)","url":"https://www.rfc-editor.org/rfc/rfc9700","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"OpenID Connect Core 1.0 — §2 ID Token, §3.1.3.7 ID Token Validation, §5.7 Claim Stability and Uniqueness","url":"https://openid.net/specs/openid-connect-core-1_0.html","publisher":"OpenID Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Google Identity: OpenID Connect (server flow) and the discovery document","url":"https://developers.google.com/identity/openid-connect/openid-connect","publisher":"Google","kind":"official","accessed":"2026-12-22"},
    {"title":"Python 3.9 documentation: hashlib.pbkdf2_hmac, secrets, hmac.compare_digest, http.cookies","url":"https://docs.python.org/3.9/library/hashlib.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Node.js crypto documentation: crypto.scryptSync, crypto.timingSafeEqual","url":"https://nodejs.org/api/crypto.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

쇼핑몰에 한 번 로그인하면 다음 페이지에서도 사이트가 나를 알아봐요. 서버는 그걸 어떻게 기억할까요? 그리고 내 비밀번호는 서버 어디에, 어떤 모양으로 적혀 있을까요?

HTTP 요청은 하나하나 따로 처리돼요. 그래서 로그인을 만들려면 세 가지가 필요해요.

1. **비밀번호를 확인하되, 비밀번호 자체는 갖고 있지 않기.** 회원 표는 언젠가 샐 수 있다고 보고 만들어요. 원문이 적혀 있으면 새는 순간 모든 계정이 열리고, 같은 비밀번호를 다른 사이트에 쓴 사람까지 위험해져요.
2. **로그인한 뒤의 요청을 알아보기.** 요청마다 비밀번호를 다시 받을 수는 없으니, 서버가 추측할 수 없는 번호표를 내주고 그걸로 알아봐요.
3. **남이 대신 들어오는 길 막기.** 비밀번호를 수없이 대 보는 공격과, 다른 사이트가 내 쿠키를 몰래 쓰게 만드는 공격을 막아야 해요.

비밀번호를 아예 받지 않는 방법도 있어요. "구글로 로그인"이죠. 이 페이지는 넷 다 실제로 쓰는 방식 그대로, 작은 예시 하나로 따라가요.

## 이름부터 알고 가요

- **인증(Authentication)**: 상대가 누구인지 확인하는 일이에요. 로그인이 바로 인증이에요.
- **비밀번호 해시(password hash)**: 같은 입력엔 늘 같은 값이 나오지만, 그 값에서 입력으로 되돌아갈 수 없는 계산(단방향 함수)의 결과예요. OWASP는 암호화는 키로 되돌릴 수 있어서, 비밀번호에는 해시를 쓰라고 해요.
- **솔트(salt)**: 사람마다 새로 뽑는 무작위 값이에요. 비밀번호에 섞어서 해시해요.
- **느린 해시(slow hash)와 작업 계수(work factor)**: 일부러 오래 걸리게 만든 비밀번호 전용 해시와, "얼마나 느리게"를 정하는 숫자예요. OWASP가 권하는 순서는 Argon2id → scrypt → bcrypt(옛 시스템) → PBKDF2(FIPS-140 인증이 필요한 곳)예요.
- **일정 시간 비교(constant-time comparison)**: 어디서 달라지든 끝까지 다 비교해서, 걸린 시간으로는 아무것도 알 수 없게 하는 비교예요.
- **세션(session)과 세션 ID(session identifier)**: 서버가 적어 두는 "이 번호 = 이 사람" 표와 그 번호예요. 번호 자체에는 아무 뜻이 없어요.
- **쿠키(cookie)**: 서버가 응답 헤더 `Set-Cookie`에 담아 맡기면, 브라우저가 같은 사이트로 요청할 때마다 자동으로 실어 보내는 작은 값이에요. HttpOnly, Secure, SameSite 같은 속성이 어디로 가고 누가 읽을지 정해요.
- **CSRF(Cross-Site Request Forgery, 사이트 간 요청 위조)**: 다른 사이트가 내 브라우저를 시켜, 내 쿠키가 실린 요청을 몰래 보내게 하는 공격이에요.
- **인가 코드(authorization code)**: OAuth 2.0에서 구글 같은 인가 서버가 로그인을 마친 브라우저에게 들려 보내는 짧은 1회용 코드예요. 가게 서버가 이 코드를 토큰으로 바꿔요.
- **PKCE(Proof Key for Code Exchange, "픽시")**: 비밀 값(code_verifier)의 해시(code_challenge)를 먼저 맡겨 두고, 코드를 바꿀 때 원래 값을 보여서 "처음 요청한 쪽이 맞다"를 증명하는 장치예요.
- **OpenID Connect(OIDC)와 ID 토큰(ID token)**: OAuth 2.0 위에 "누가 로그인했나"를 얹은 규격과, 그 사실을 담아 서명한 JWT예요.

세션 ID는 **외투 보관 번호표**와 같아요. 번호표만 내밀면 외투를 돌려받죠. 번호표에는 외투 정보가 없고, 장부는 보관소(서버)에 있어요. 그래서 번호표를 잃어버렸다면 보관소 장부에서 그 번호만 지우면 끝나요.

## 처음엔 이렇게 생겼어요

작은 쇼핑몰 "가게"를 만든다고 해요. 서버에는 표가 두 개 있고, 둘 다 비어 있어요.

| 표 | 칸 | 지금 |
|---|---|---|
| 회원 표 | 이메일 · 솔트 · 해시 | 비어 있음 |
| 세션 표 | 세션 ID → 이메일 | 비어 있음 |

미리 정해 둔 규칙은 이래요.

| 무엇 | 이 예시의 값 | 근거 |
|---|---|---|
| 비밀번호 해시 | PBKDF2-HMAC-SHA256, 60만 번 | OWASP의 PBKDF2 권장값 |
| 솔트 | 사람마다 16바이트 무작위 | 사람마다 달라야 해요 (OWASP) |
| 세션 ID | 32바이트 무작위 → 43글자 | 엔트로피 64비트 이상 (OWASP) |
| 세션 쿠키 | HttpOnly · Secure · SameSite=Lax | OWASP 세션 관리 |

미나(mina@example.com)가 네 단어짜리 비밀번호 "correct horse battery staple" 하나를 정해 가입하려 해요.

OWASP가 첫째로 권하는 Argon2id는 Python 표준 라이브러리에 없어요. 둘째인 scrypt 함수(`hashlib.scrypt`)도 이 맥의 Python 3.9에는 빠져 있어요. OpenSSL 1.1 이상이 필요한데, 이 Python은 오래된 LibreSSL 2.8.3 버전으로 빌드됐거든요. 그래서 이 예시는 표준 라이브러리만으로 되는 PBKDF2를 OWASP 권장 횟수로 써요.

## 한 칸씩 따라가 봐요

규칙은 이래요. **가입 때는 솔트를 새로 뽑아 느린 해시만 적어요. 로그인 때는 같은 솔트로 다시 해시해 비교하고, 맞으면 무작위 세션 ID를 쿠키로 줘요. 그다음부터는 쿠키로 알아봐요.**

::: sketch
```json
{"caption": "비밀번호로 가입·로그인하고 세션 쿠키로 다음 요청을 알아보는 과정", "kind": "frames", "width": 800, "height": 640, "frames": [{"title": "처음", "add": [{"id": "hB", "type": "box", "x": 42, "y": 18, "w": 176, "h": 42, "label": "브라우저 (미나)", "size": 19}, {"id": "hS", "type": "box", "x": 412, "y": 18, "w": 115, "h": 42, "label": "가게 서버", "size": 19}, {"id": "lB", "type": "line", "x": 130, "y": 74, "x2": 130, "y2": 484, "tone": "mute"}, {"id": "lS", "type": "line", "x": 470, "y": 74, "x2": 470, "y2": 484, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 502, "x2": 780, "y2": 502, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 532, "label": "회원 표: 비어 있음", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 566, "label": "세션 표: 비어 있음", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 600, "label": "브라우저 쿠키: 없음", "size": 19}], "note": "미나가 처음 와서 가입하려고 해요. 서버의 회원 표와 세션 표는 비어 있고, 브라우저에는 쿠키가 없어요.", "guess": {"ask": "서버는 비밀번호를 어떤 모양으로 저장할까요?", "choices": ["원문 그대로", "되돌릴 수 있게 암호화", "솔트 + 느린 해시"], "answer": ["솔트 + 느린 해시"]}}, {"title": "가입", "add": [{"id": "m0", "type": "arrow", "x": 136, "y": 112, "x2": 464, "y2": 112, "tone": "red"}, {"id": "t0", "type": "text", "x": 192, "y": 99, "label": "가입: 이메일 + 비밀번호", "tone": "red", "size": 18}, {"id": "t1", "type": "text", "x": 482, "y": 133, "label": "새 솔트 → 60만 번 해시", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 532, "label": "회원 표: mina · 솔트 833482… · 해시 3a9a81…", "tone": "red", "size": 19}], "note": "서버가 미나만의 **솔트**(16바이트 무작위)를 새로 뽑고, 솔트를 섞어 PBKDF2로 ==60만 번== 해시해요. 표에는 솔트와 해시만 적어요. 비밀번호 원문은 어디에도 남지 않아요. (그림의 833482…, 3a9a81…는 고정한 예시 솔트로 실제 계산한 값의 앞부분이에요.)"}, {"title": "로그인 요청", "add": [{"id": "m0", "type": "arrow", "x": 136, "y": 112, "x2": 464, "y2": 112}, {"id": "t0", "type": "text", "x": 192, "y": 99, "label": "가입: 이메일 + 비밀번호", "size": 18}, {"id": "t1", "type": "text", "x": 482, "y": 133, "label": "새 솔트 → 60만 번 해시", "size": 18}, {"id": "m2", "type": "arrow", "x": 136, "y": 172, "x2": 464, "y2": 172, "tone": "red"}, {"id": "t2", "type": "text", "x": 183, "y": 159, "label": "로그인: 이메일 + 비밀번호", "tone": "red", "size": 18}, {"id": "t3", "type": "text", "x": 482, "y": 193, "label": "저장된 솔트로 다시 해시", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 532, "label": "회원 표: mina · 솔트 833482… · 해시 3a9a81…", "size": 19}], "note": "다음 날 미나가 로그인해요. 서버는 **표에 적힌 솔트**를 꺼내 방금 받은 비밀번호를 똑같이 60만 번 해시해요. 해시는 되돌릴 수 없으니, 같은 계산을 다시 해서 결과를 비교하는 수밖에 없어요."}, {"title": "비교 · 세션", "add": [{"id": "m2", "type": "arrow", "x": 136, "y": 172, "x2": 464, "y2": 172}, {"id": "t2", "type": "text", "x": 183, "y": 159, "label": "로그인: 이메일 + 비밀번호", "size": 18}, {"id": "t3", "type": "text", "x": 482, "y": 193, "label": "저장된 솔트로 다시 해시", "size": 18}, {"id": "t4", "type": "text", "x": 482, "y": 223, "label": "두 해시 비교 (일정 시간) ✓", "tone": "red", "size": 18}, {"id": "t5", "type": "text", "x": 482, "y": 253, "label": "세션 ID 새로 뽑기", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 566, "label": "세션 표: tHgur… → mina", "tone": "red", "size": 19}], "note": "두 해시를 **끝까지 다 비교하는 함수**(`hmac.compare_digest`)로 맞춰 봐요. 같으면 추측할 수 없는 **세션 ID**(43글자)를 새로 뽑아 세션 표에 ==ID → mina== 한 줄을 적어요.", "guess": {"ask": "로그인에 성공한 브라우저에게 서버가 돌려주는 건?", "choices": ["비밀번호 해시", "세션 ID 쿠키", "회원 표 전체"], "answer": ["세션 ID 쿠키"]}}, {"title": "쿠키 받기", "add": [{"id": "t4", "type": "text", "x": 482, "y": 223, "label": "두 해시 비교 (일정 시간) ✓", "size": 18}, {"id": "t5", "type": "text", "x": 482, "y": 253, "label": "세션 ID 새로 뽑기", "size": 18}, {"id": "m6", "type": "arrow", "x": 464, "y": 292, "x2": 136, "y2": 292, "tone": "red"}, {"id": "t6", "type": "text", "x": 184, "y": 279, "label": "Set-Cookie: id=tHgur…", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 566, "label": "세션 표: tHgur… → mina", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 600, "label": "브라우저 쿠키: id=tHgur… (HttpOnly · Secure · Lax)", "tone": "red", "size": 19}], "note": "서버가 `Set-Cookie` 헤더로 세션 ID만 보내요. **HttpOnly** 속성은 페이지 스크립트가 못 읽게, **Secure** 속성은 HTTPS로만 가게, **SameSite=Lax** 속성은 다른 사이트에서 보낸 POST에 안 실리게 해요.", "guess": {"ask": "다음 요청 때 브라우저는 비밀번호를 다시 보낼까요?", "choices": ["네, 매번", "쿠키만 보내요"], "answer": ["쿠키만 보내요"]}}, {"title": "다음 요청", "add": [{"id": "m6", "type": "arrow", "x": 464, "y": 292, "x2": 136, "y2": 292}, {"id": "t6", "type": "text", "x": 184, "y": 279, "label": "Set-Cookie: id=tHgur…", "size": 18}, {"id": "m7", "type": "arrow", "x": 136, "y": 322, "x2": 464, "y2": 322, "tone": "red"}, {"id": "t7", "type": "text", "x": 206, "y": 309, "label": "GET /orders + 쿠키", "tone": "red", "size": 18}, {"id": "t8", "type": "text", "x": 482, "y": 343, "label": "세션 표에서 찾기 → mina", "tone": "red", "size": 18}, {"id": "m9", "type": "arrow", "x": 464, "y": 382, "x2": 136, "y2": 382, "tone": "red"}, {"id": "t9", "type": "text", "x": 194, "y": 369, "label": "200 · 미나의 주문 목록", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 600, "label": "브라우저 쿠키: id=tHgur… (HttpOnly · Secure · Lax)", "size": 19}], "note": "다음 요청부터 브라우저는 비밀번호 대신 **쿠키**를 자동으로 실어 보내요. 서버는 세션 표에서 ID를 찾아 ==미나==인 걸 알아요. 외투 보관 번호표를 내밀면 외투를 찾아 주는 것과 같아요."}, {"title": "로그아웃", "add": [{"id": "m7", "type": "arrow", "x": 136, "y": 322, "x2": 464, "y2": 322}, {"id": "t7", "type": "text", "x": 206, "y": 309, "label": "GET /orders + 쿠키", "size": 18}, {"id": "t8", "type": "text", "x": 482, "y": 343, "label": "세션 표에서 찾기 → mina", "size": 18}, {"id": "m9", "type": "arrow", "x": 464, "y": 382, "x2": 136, "y2": 382}, {"id": "t9", "type": "text", "x": 194, "y": 369, "label": "200 · 미나의 주문 목록", "size": 18}, {"id": "m10", "type": "arrow", "x": 136, "y": 412, "x2": 464, "y2": 412, "tone": "red"}, {"id": "t10", "type": "text", "x": 235, "y": 399, "label": "POST /logout", "tone": "red", "size": 18}, {"id": "t11", "type": "text", "x": 482, "y": 433, "label": "세션 표에서 지우기", "tone": "red", "size": 18}, {"id": "m12", "type": "arrow", "x": 464, "y": 472, "x2": 136, "y2": 472, "tone": "red"}, {"id": "t12", "type": "text", "x": 185, "y": 459, "label": "쿠키 지우기 (Max-Age=0)", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 566, "label": "세션 표: 비어 있음", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 600, "label": "브라우저 쿠키: 없음", "tone": "red", "size": 19}], "note": "로그아웃하면 서버가 **세션 표에서 줄을 지워요**. 쿠키만 지우는 게 아니라 서버 쪽 기록을 없애야, 누가 그 ID를 베껴 뒀어도 ==쓸모없어져요==."}]}
```
:::

왼쪽이 미나의 브라우저, 오른쪽이 가게 서버이고, 아래로 갈수록 나중이에요. 빨간 것이 이번 단계에서 생긴 일이에요. 맨 아래 세 줄은 서버의 두 표와 브라우저의 쿠키예요.

같은 과정을 코드로 돌려 봐요. 솔트와 세션 ID는 실행할 때마다 새로 뽑히니까, 값 대신 길이만 찍었어요.

```python
import hashlib, hmac, secrets
from http.cookies import SimpleCookie

ITERATIONS = 600_000                  # OWASP 권장: PBKDF2-HMAC-SHA256 60만 번
DUMMY_SALT = secrets.token_bytes(16)  # 없는 계정에도 똑같이 일을 시키려는 가짜 솔트
users, sessions = {}, {}              # 회원 표, 세션 표 (실제로는 DB)

def slow_hash(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS)

def sign_up(email, password):
    salt = secrets.token_bytes(16)                    # 사람마다 새 솔트
    users[email] = {"salt": salt, "hash": slow_hash(password, salt)}

def log_in(email, password):
    user = users.get(email)
    candidate = slow_hash(password, user["salt"] if user else DUMMY_SALT)
    if user and hmac.compare_digest(candidate, user["hash"]):
        sid = secrets.token_urlsafe(32)               # 256비트 무작위 세션 ID
        sessions[sid] = email
        return sid
    return None                                       # 무엇이 틀렸는지는 말하지 않아요

sign_up("mina@example.com", "correct horse battery staple")
sign_up("joon@example.com", "correct horse battery staple")    # 비밀번호가 같은 두 사람
mina = users["mina@example.com"]
print("미나의 칸:", sorted(mina), "· 솔트", len(mina["salt"]), "바이트 · 해시", len(mina["hash"]), "바이트")
print("두 사람 해시가 같아요?", mina["hash"] == users["joon@example.com"]["hash"])

for email, pw in [("mina@example.com", "correct horse battery staple"),
                  ("mina@example.com", "wrong password"),
                  ("nobody@example.com", "anything")]:
    sid = log_in(email, pw)
    print(f"{email} → " + (f"성공 (세션 ID {len(sid)}글자)" if sid else "실패: 이메일 또는 비밀번호가 틀렸어요"))

sid = next(iter(sessions))
cookie = SimpleCookie()
cookie["id"] = sid
cookie["id"].update({"httponly": True, "secure": True, "samesite": "Lax", "path": "/"})
print(cookie.output().replace(sid, "<세션 ID>"))
print("다음 요청의 쿠키로 찾은 사람:", sessions.get(sid))
del sessions[sid]                                       # 로그아웃: 서버 표에서 지워요
print("로그아웃 뒤 같은 쿠키로 찾은 사람:", sessions.get(sid))
```

실행 결과

```text
미나의 칸: ['hash', 'salt'] · 솔트 16 바이트 · 해시 32 바이트
두 사람 해시가 같아요? False
mina@example.com → 성공 (세션 ID 43글자)
mina@example.com → 실패: 이메일 또는 비밀번호가 틀렸어요
nobody@example.com → 실패: 이메일 또는 비밀번호가 틀렸어요
Set-Cookie: id=<세션 ID>; HttpOnly; Path=/; SameSite=Lax; Secure
다음 요청의 쿠키로 찾은 사람: mina@example.com
로그아웃 뒤 같은 쿠키로 찾은 사람: None
```

- 비밀번호가 같은 미나와 준의 해시가 달라요(`False`). 솔트가 달라서예요.
- 비밀번호가 틀렸을 때와 없는 이메일일 때 같은 문장으로 답해요. 없는 계정에도 가짜 솔트로 해시를 한 번 계산해서, 걸리는 시간도 비슷하게 맞춰요.
- 로그아웃 뒤에는 같은 쿠키를 내밀어도 아무도 안 나와요(`None`). 서버 표에서 지웠으니까요.

이 맥에서 재 보니 해시 한 번에 CPU 시간이 0.3초쯤 걸렸어요. 로그인하는 사람은 거의 못 느끼는 시간이에요.

### 구글로 로그인

"구글로 로그인"을 누르면 가게는 비밀번호를 받지 않아요. 미나는 구글 화면에서 로그인하고, 가게 서버는 구글이 들려 보낸 **코드**를 자기가 직접 구글에 보내 토큰으로 바꿔요. OAuth 2.0 인가 코드 흐름(RFC 6749 §4.1)에 PKCE(RFC 7636)를 더하고, OpenID Connect의 ID 토큰으로 사람을 알아보는 방식이에요. 값 하나하나의 규칙은 [OAuth 2.0과 OpenID Connect](/wiki/cs/oauth-oidc)에서 자세히 다뤄요.

::: sketch
```json
{"caption": "‘구글로 로그인’: 인가 코드 + PKCE로 코드를 받아, 서버가 토큰으로 바꾸고 ID 토큰으로 사람을 알아봐요", "kind": "frames", "width": 800, "height": 680, "frames": [{"title": "처음", "add": [{"id": "hB", "type": "box", "x": 22, "y": 18, "w": 176, "h": 42, "label": "브라우저 (미나)", "size": 19}, {"id": "hS", "type": "box", "x": 312, "y": 18, "w": 115, "h": 42, "label": "가게 서버", "size": 19}, {"id": "hG", "type": "box", "x": 650, "y": 18, "w": 110, "h": 42, "label": "구글", "size": 19}, {"id": "lB", "type": "line", "x": 110, "y": 74, "x2": 110, "y2": 544, "tone": "mute"}, {"id": "lS", "type": "line", "x": 370, "y": 74, "x2": 370, "y2": 544, "tone": "mute"}, {"id": "lG", "type": "line", "x": 705, "y": 74, "x2": 705, "y2": 544, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 562, "x2": 780, "y2": 562, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 592, "label": "가게 서버가 기억: 없음", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "구글이 기억: 없음", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 660, "label": "브라우저: 가게 로그인 전", "size": 19}], "note": "미나가 가게 사이트에서 ‘구글로 로그인’ 버튼을 누르려 해요. 가게는 미나의 구글 비밀번호를 모르고, 앞으로도 알 일이 없어요."}, {"title": "준비", "add": [{"id": "m0", "type": "arrow", "x": 116, "y": 112, "x2": 364, "y2": 112, "tone": "red"}, {"id": "t0", "type": "text", "x": 141, "y": 99, "label": "‘구글로 로그인’ 클릭", "tone": "red", "size": 18}, {"id": "t1", "type": "text", "x": 382, "y": 133, "label": "state · nonce · verifier 뽑기", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 592, "label": "가게 서버가 기억: state=xyz · verifier=dBjft…", "tone": "red", "size": 19}], "note": "가게 서버가 무작위 값 셋을 뽑아 기억해 둬요. **state** 값은 돌아온 요청이 내가 보낸 것인지, **nonce** 값은 ID 토큰이 이번 로그인 것인지 확인해요. **verifier** 값은 PKCE의 비밀이에요. 구글에는 그 해시인 challenge(=E9Mel…)만 보내요.", "guess": {"ask": "미나의 구글 비밀번호는 누가 보게 될까요?", "choices": ["구글만", "가게 서버도", "둘 다 못 봐요"], "answer": ["구글만"]}}, {"title": "구글로 보냄", "add": [{"id": "m0", "type": "arrow", "x": 116, "y": 112, "x2": 364, "y2": 112}, {"id": "t0", "type": "text", "x": 141, "y": 99, "label": "‘구글로 로그인’ 클릭", "size": 18}, {"id": "t1", "type": "text", "x": 382, "y": 133, "label": "state · nonce · verifier 뽑기", "size": 18}, {"id": "m2", "type": "arrow", "x": 364, "y": 172, "x2": 116, "y2": 172, "tone": "red"}, {"id": "t2", "type": "text", "x": 131, "y": 159, "label": "302 → 구글 로그인 주소", "tone": "red", "size": 18}, {"id": "m3", "type": "arrow", "x": 116, "y": 202, "x2": 699, "y2": 202, "tone": "red"}, {"id": "t3", "type": "text", "x": 134, "y": 189, "label": "인가 요청 + challenge", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 592, "label": "가게 서버가 기억: state=xyz · verifier=dBjft…", "size": 19}], "note": "서버가 브라우저를 구글 로그인 주소로 **돌려보내요**(302 리다이렉트). 주소에는 response_type=code, client_id, 돌아올 주소(redirect_uri), scope=openid, state, nonce, ==code_challenge== 값이 붙어요."}, {"title": "구글에서 로그인", "add": [{"id": "m2", "type": "arrow", "x": 364, "y": 172, "x2": 116, "y2": 172}, {"id": "t2", "type": "text", "x": 131, "y": 159, "label": "302 → 구글 로그인 주소", "size": 18}, {"id": "m3", "type": "arrow", "x": 116, "y": 202, "x2": 699, "y2": 202}, {"id": "t3", "type": "text", "x": 134, "y": 189, "label": "인가 요청 + challenge", "size": 18}, {"id": "t4", "type": "text", "x": 506, "y": 223, "label": "미나가 로그인 · 동의", "tone": "red", "size": 18}, {"id": "t5", "type": "text", "x": 445, "y": 253, "label": "코드 발급, challenge 기억", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "구글이 기억: code=SplxlO… ↔ challenge=E9Mel…", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 660, "label": "브라우저: 구글에 로그인함 (구글 쿠키)", "tone": "red", "size": 19}], "note": "미나는 **구글 화면**에서 로그인하고 동의해요. 구글은 짧게 쓰는 **인가 코드**(SplxlO…)를 만들고, 그 코드가 challenge(E9Mel…)와 짝이라고 적어 둬요."}, {"title": "코드 들고 돌아옴", "add": [{"id": "t4", "type": "text", "x": 506, "y": 223, "label": "미나가 로그인 · 동의", "size": 18}, {"id": "t5", "type": "text", "x": 445, "y": 253, "label": "코드 발급, challenge 기억", "size": 18}, {"id": "m6", "type": "arrow", "x": 699, "y": 292, "x2": 116, "y2": 292, "tone": "red"}, {"id": "t6", "type": "text", "x": 419, "y": 279, "label": "302 → 가게 ?code&state", "tone": "red", "size": 18}, {"id": "m7", "type": "arrow", "x": 116, "y": 322, "x2": 364, "y2": 322, "tone": "red"}, {"id": "t7", "type": "text", "x": 135, "y": 309, "label": "GET /callback?code…", "tone": "red", "size": 18}, {"id": "t8", "type": "text", "x": 382, "y": 343, "label": "state가 같은지 확인 ✓", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "구글이 기억: code=SplxlO… ↔ challenge=E9Mel…", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 660, "label": "브라우저: 구글에 로그인함 (구글 쿠키)", "size": 19}], "note": "구글이 브라우저를 가게의 돌아올 주소(redirect_uri)로 보내요. 주소에 ==코드와 state 값==이 붙어 와요. 가게 서버는 state 값이 1단계에서 기억한 값과 같은지부터 봐요.", "guess": {"ask": "길에서 코드만 훔친 사람이 이다음 단계를 할 수 있을까요?", "choices": ["할 수 있어요", "verifier가 없어 못 해요"], "answer": ["verifier가 없어 못 해요"]}}, {"title": "코드 교환", "add": [{"id": "m6", "type": "arrow", "x": 699, "y": 292, "x2": 116, "y2": 292}, {"id": "t6", "type": "text", "x": 419, "y": 279, "label": "302 → 가게 ?code&state", "size": 18}, {"id": "m7", "type": "arrow", "x": 116, "y": 322, "x2": 364, "y2": 322}, {"id": "t7", "type": "text", "x": 135, "y": 309, "label": "GET /callback?code…", "size": 18}, {"id": "t8", "type": "text", "x": 382, "y": 343, "label": "state가 같은지 확인 ✓", "size": 18}, {"id": "m9", "type": "arrow", "x": 376, "y": 382, "x2": 699, "y2": 382, "tone": "red"}, {"id": "t9", "type": "text", "x": 422, "y": 369, "label": "code + verifier + 비밀", "tone": "red", "size": 18}, {"id": "t10", "type": "text", "x": 385, "y": 403, "label": "S256(verifier) = challenge ✓", "tone": "red", "size": 18}, {"id": "m11", "type": "arrow", "x": 699, "y": 442, "x2": 376, "y2": 442, "tone": "red"}, {"id": "t11", "type": "text", "x": 413, "y": 429, "label": "id_token + access_token", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "구글이 기억: code=SplxlO… 사용 끝", "tone": "red", "size": 19}], "note": "가게 서버가 **직접** 구글 토큰 주소에 코드, verifier 값, 클라이언트 비밀을 보내요. 구글은 verifier 값을 해시해 challenge 값과 맞는지 보고, 맞으면 ==ID 토큰==과 액세스 토큰을 줘요. 코드는 이제 다시 못 써요.", "guess": {"ask": "가게가 미나를 알아보는 데 쓸 값은?", "choices": ["이메일", "(iss, sub) 짝", "액세스 토큰"], "answer": ["(iss, sub) 짝"]}}, {"title": "회원 찾기 · 세션", "add": [{"id": "m9", "type": "arrow", "x": 376, "y": 382, "x2": 699, "y2": 382}, {"id": "t9", "type": "text", "x": 422, "y": 369, "label": "code + verifier + 비밀", "size": 18}, {"id": "t10", "type": "text", "x": 385, "y": 403, "label": "S256(verifier) = challenge ✓", "size": 18}, {"id": "m11", "type": "arrow", "x": 699, "y": 442, "x2": 376, "y2": 442}, {"id": "t11", "type": "text", "x": 413, "y": 429, "label": "id_token + access_token", "size": 18}, {"id": "t12", "type": "text", "x": 382, "y": 463, "label": "id_token 확인: iss·aud·exp", "tone": "red", "size": 18}, {"id": "t13", "type": "text", "x": 382, "y": 493, "label": "(iss, sub)로 회원 찾기", "tone": "red", "size": 18}, {"id": "m14", "type": "arrow", "x": 364, "y": 532, "x2": 116, "y2": 532, "tone": "red"}, {"id": "t14", "type": "text", "x": 124, "y": 519, "label": "Set-Cookie: id=tHgur…", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 592, "label": "가게 서버: 미나 로그인 (sub=24400320) · 세션 tHgur…", "tone": "red", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "구글이 기억: code=SplxlO… 사용 끝", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 660, "label": "브라우저: 가게 쿠키 id=tHgur…", "tone": "red", "size": 19}], "note": "서버는 ID 토큰의 발급자(iss), 받는 앱(aud), 만료 시각(exp), nonce 값을 확인하고, **(iss, sub)** 짝으로 회원을 찾아요(예시 sub 값: 24400320). 그다음은 비밀번호 로그인과 같아요. ==가게 자신의 세션 쿠키==를 내줘요."}]}
```
:::

세 기둥은 미나의 브라우저, 가게 서버, 구글이에요. 302 응답은 "이 주소로 가세요"라는 리다이렉트예요. 맨 아래 세 줄은 각자 기억하는 값이에요. 그림의 코드(code)와 state 값은 RFC 6749의 예시 값, verifier 값과 challenge 값은 RFC 7636 부록 B의 예시 값이에요.

PKCE의 계산은 짧아요. verifier 값을 SHA-256으로 해시하고, 그 결과를 base64url 글자로 바꾼 뒤 끝의 `=` 문자를 떼면 challenge 값이 돼요(RFC 7636 §4.2). RFC 예시로 직접 계산하고, 코드만 훔친 사람이 왜 막히는지도 흉내 내 봐요.

```python
import base64, hashlib, hmac, secrets

def s256(verifier):                                  # BASE64URL(SHA256(verifier)), 끝의 = 는 떼요
    digest = hashlib.sha256(verifier.encode("ascii")).digest()
    return base64.urlsafe_b64encode(digest).rstrip(b"=").decode()

verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"    # RFC 7636 부록 B의 예시 값
challenge = s256(verifier)
print("code_challenge:", challenge)
print("RFC 부록 B와 같아요?", challenge == "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM")
print("새로 뽑은 verifier 길이:", len(secrets.token_urlsafe(32)), "글자")

# 구글(인가 서버) 흉내: 코드를 내줄 때 받은 challenge를 기억해 뒀다가, 교환 때 verifier로 맞춰 봐요
issued, used = {"SplxlOBeZQQYbYS6WxSbIA": challenge}, set()

def exchange(code, code_verifier):
    if code in used:
        return "거절: 이미 쓴 코드예요"
    if code not in issued:
        return "거절: 모르는 코드예요"
    if not hmac.compare_digest(s256(code_verifier), issued[code]):
        return "거절: verifier가 안 맞아요"
    used.add(code)
    return "토큰 발급"

print("코드만 훔친 사람 →", exchange("SplxlOBeZQQYbYS6WxSbIA", secrets.token_urlsafe(32)))
print("가게 서버        →", exchange("SplxlOBeZQQYbYS6WxSbIA", verifier))
print("같은 코드 다시   →", exchange("SplxlOBeZQQYbYS6WxSbIA", verifier))
```

실행 결과

```text
code_challenge: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
RFC 부록 B와 같아요? True
새로 뽑은 verifier 길이: 43 글자
코드만 훔친 사람 → 거절: verifier가 안 맞아요
가게 서버        → 토큰 발급
같은 코드 다시   → 거절: 이미 쓴 코드예요
```

RFC 7636이 권하는 대로 32바이트 무작위 값을 base64url 인코딩으로 바꾸면 verifier 값은 43글자가 돼요. 허용 길이(43~128글자) 중 가장 짧은 길이예요.

## 왜 이렇게 돼요?

1. **해시만 적는 이유**: 해시는 되돌릴 수 없으니 표가 새도 비밀번호가 바로 드러나지 않아요. 로그인 때는 같은 계산을 다시 해서 결과만 비교하면 돼요.
2. **솔트를 섞는 이유**: 솔트가 없으면 같은 비밀번호는 같은 해시가 돼요. 그러면 공격자는 흔한 비밀번호의 해시를 한 번만 계산해 두고 모든 사람의 칸에 대 볼 수 있어요. 솔트가 사람마다 다르면 사람마다 따로 계산해야 해요.
3. **느리게 만드는 이유**: 로그인하는 사람은 한 번만 계산하니 0.3초면 괜찮아요. 표를 훔친 공격자는 후보 비밀번호 하나마다 그 0.3초를 내야 해요. SHA-256을 한 번만 쓰면 1밀리초도 안 걸려서 후보를 훨씬 많이 대 볼 수 있어요.
4. **끝까지 비교하는 이유**: 앞에서부터 비교하다 다르면 바로 멈추는 비교는, 얼마나 맞았는지가 걸린 시간에 묻어나요. OWASP는 비밀번호 비교 함수가 일정한 시간에 끝나야 한다고 해요.
5. **세션 ID가 무작위인 이유**: 번호에 뜻(이메일, 순번)이 있으면 남의 번호를 짐작할 수 있어요. 무작위 256비트는 짐작할 수 없고, 서버 표에만 뜻이 있으니 지우면 그 순간 무효가 돼요.
6. **로그인 때 새 세션 ID를 뽑는 이유**: 로그인 전에 쓰던 번호를 그대로 이어 쓰면, 공격자가 미리 심어 둔 번호가 로그인된 번호가 될 수 있어요(세션 고정, session fixation). OWASP는 권한이 바뀔 때마다 세션 ID를 새로 만들라고 해요.
7. **구글 로그인에서 코드를 한 번 더 바꾸는 이유**: 코드는 브라우저 주소에 실려 다녀서 새기 쉬워요. 토큰은 가게 서버가 HTTPS로 구글과 직접 주고받아요. 이때 클라이언트 비밀과 PKCE verifier까지 내밀어야 하니, 길에서 코드만 주운 사람은 토큰을 못 받아요.

::: why
로그인의 모든 규칙은 "서버가 가진 것이 새도, 길에서 무엇을 주워도 그것만으로는 남이 될 수 없게"라는 한 줄에서 나와요. 그래서 비밀번호 대신 느린 해시를, 뜻 있는 번호 대신 무작위 번호를, 코드 대신 코드 + verifier 값을 써요.
:::

## 이럴 땐 조심해요

- **틀린 이유를 말하지 않기**: "이메일이 없어요"와 "비밀번호가 틀렸어요"를 다르게 말하면 가입된 이메일을 알아낼 수 있어요. OWASP의 예시 문장은 "Login failed; Invalid user ID or password"예요. 응답 시간도 비슷하게 맞춰요.
- **대 보기 공격 막기**: 한 계정에 비밀번호를 줄줄이 대 보는 무차별 대입(brute force)과, 다른 사이트에서 샌 이메일·비밀번호 짝을 그대로 대 보는 크리덴셜 스터핑(credential stuffing)이 있어요. 시도 횟수를 제한하고, 일정 횟수를 넘으면 잠시 잠가요(account lockout). OWASP는 몇 번·몇 분인지 정해 주지 않고, 그 셋(잠금 기준 횟수, 세는 기간, 잠금 시간)을 정하라고만 해요. 실패 횟수는 IP가 아니라 계정에 묶고, 남의 계정을 일부러 잠그는 악용도 생각해요. CAPTCHA는 보조 수단이고, 가장 강한 방어는 다중 인증(MFA)이에요.
- **비밀번호 길이**: OWASP 기준으로 다중 인증이 없으면 15자 미만, 있으면 8자 미만은 약해요. 최대 길이는 64자 이상 허용하고, 몰래 잘라내지 말아요. bcrypt는 72바이트까지만 쓰니 주의해요.
- **너무 느린 해시**: 해시 하나에 몇 초씩 걸리게 하면, 로그인 요청만 잔뜩 보내도 서버 CPU가 바닥나요. OWASP는 대체로 1초 안쪽을 권하고, 실제 서버에서 재 보고 정하래요.
- **CSRF와 SameSite**: 브라우저는 쿠키를 자동으로 실어요. 그래서 다른 사이트의 숨은 폼이 가게로 POST를 보내면 미나의 쿠키가 같이 가요. SameSite=Lax 쿠키는 다른 사이트에서 시작된 POST에는 실리지 않아요. 다만 링크를 따라가는 GET 이동에는 실리니, 상태를 바꾸는 일은 GET으로 만들지 말아요. OWASP는 SameSite 속성을 보조 방어로 보고 CSRF 토큰을 따로 두라고 해요. XSS 구멍이 있으면 CSRF 방어가 다 뚫린다는 경고도 있어요. 자세한 건 [XSS·CSRF와 같은 출처 정책](/wiki/cs/web-attacks-xss-csrf)에서 봐요.
- **SameSite=Strict 속성과 구글 로그인**: Strict 쿠키는 다른 사이트에서 넘어오는 이동에도 실리지 않아요(OWASP). 구글에서 가게의 콜백 주소로 돌아오는 요청이 바로 그런 이동이라, 로그인 전 세션을 Strict 쿠키에 두면 콜백에서 state 값을 못 찾아요.
- **구글 로그인의 함정**: 돌아올 주소(redirect_uri)는 등록한 값과 글자 하나까지 같아야 해요(RFC 9700). 코드는 짧게(10분 이하 권장) 한 번만 써요(RFC 6749 §4.1.2). 그리고 사람을 **이메일로 찾으면 안 돼요**. OpenID Connect Core §5.7은 발급자(iss)와 사용자 번호(sub) 짝만 믿을 수 있는 고정 식별자라고 해요. 구글 문서도 이메일이 바뀌어도 sub 값은 그대로라며 그 값을 쓰라고 해요.
- **세션 끝내기**: 로그아웃은 서버 표에서 지워야 끝나요. OWASP는 쓰지 않고 둔 시간(유휴 타임아웃)을 중요한 서비스는 2~5분, 위험이 낮으면 15~30분, 로그인 뒤 전체 시간(절대 타임아웃)은 4~8시간을 예로 들어요. 정답이 아닌 예시예요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**서버 세션 (이 페이지)**

서버가 "세션 ID → 사람" 표를 가져요. 쿠키에는 뜻 없는 번호만 실려요. 표에서 지우면 그 즉시 로그아웃이에요. 대신 요청마다 표를 찾아봐야 해요.
:::
::: col
**토큰 (액세스·리프레시)**

서버가 서명한 토큰을 클라이언트가 들고 다녀요. 서버는 표 없이 서명과 만료만 계산해 확인해요. 대신 만료 전에 무르기가 어려워서, 액세스 토큰은 짧게 주고 리프레시 토큰으로 새로 받아요. [액세스 토큰과 리프레시 토큰](/wiki/cs/access-refresh-token)에서 이어 봐요.
:::
::::

비밀번호 로그인과 구글로 로그인은 **비밀번호를 누가 확인하나**만 달라요. 앞은 가게가, 뒤는 구글이 확인해요. 끝은 같아요. 어느 쪽이든 가게는 마지막에 **자기 세션 쿠키**를 내줘요. 구글의 액세스 토큰은 구글 API를 부를 때 쓰는 열쇠지, 가게 로그인 표가 아니에요.

::: fold
**JavaScript를 안다면**

Node.js에는 OWASP 둘째 권장인 scrypt가 들어 있어요(`crypto.scryptSync`). OWASP 최소값 N = 2^17, r = 8, p = 1이면 한 번에 메모리 128 MiB를 써서, Node의 기본 메모리 상한(32 MiB)을 `maxmem` 옵션으로 올려 줘야 해요. 비교는 `crypto.timingSafeEqual` 함수가 일정 시간에 해요.

```javascript
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// OWASP: scrypt N = 2^17, r = 8, p = 1 (한 번에 메모리 128 MiB)
const options = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };
const slowHash = (password, salt) => scryptSync(password, salt, 32, options);

const salt = randomBytes(16);
const stored = slowHash("correct horse battery staple", salt);
console.log("맞는 비밀번호:", timingSafeEqual(slowHash("correct horse battery staple", salt), stored));
console.log("틀린 비밀번호:", timingSafeEqual(slowHash("wrong password", salt), stored));
```

실행 결과

```text
맞는 비밀번호: true
틀린 비밀번호: false
```
:::

## 스스로 확인해 봐요

::: check
미나와 준이 똑같은 비밀번호를 쓰는데, 회원 표의 해시는 왜 다를까요? 그게 표를 훔친 공격자에게 어떤 일을 더 시키는지 내 말로 설명해 보세요.

솔트가 사람마다 달라서 해시도 달라요. 공격자는 흔한 비밀번호의 해시를 한 번 계산해 모두에게 대 볼 수 없고, 사람마다 그 사람의 솔트로 60만 번짜리 계산을 따로 해야 해요.
:::

::: check
로그아웃할 때 브라우저의 쿠키만 지우고 서버 세션 표는 그대로 두면 무엇이 문제일까요?

누군가 그 세션 ID를 미리 베껴 뒀다면 계속 미나로 행세할 수 있어요. 서버 표에 줄이 남아 있는 한 그 번호는 살아 있어요. OWASP도 로그아웃 때 서버에서 세션을 무효로 하라고 해요.
:::

::: check
안 보고 다시 만들어 보기: "구글로 로그인"에서 가게 서버가 만드는 값 셋(state, nonce, verifier)이 각각 어디로 갔다가 어디서 확인되는지 적어 보세요.

state 값은 구글 주소에 실려 갔다가 콜백 주소로 돌아오고, 가게 서버가 기억한 값과 맞춰 봐요. nonce 값은 구글 주소에 실려 갔다가 ID 토큰 안에 담겨 돌아오고, 가게 서버가 맞춰 봐요. verifier 값은 처음엔 해시(challenge)로만 구글에 가요. 코드 교환 때 원래 값이 가면 구글이 해시를 다시 계산해 맞춰 봐요.
:::

::: check
가게가 구글 사용자를 이메일 주소로 찾으면 왜 위험할까요?

이메일은 바뀔 수 있어서, 같은 사람을 놓치거나 다른 사람으로 착각할 수 있어요. OpenID Connect는 발급자(iss)와 사용자 번호(sub) 짝만 고정 식별자로 믿으라고 해요. 그래서 회원 표에는 (iss, sub) 짝을 적어 두고 그걸로 찾아요.
:::
