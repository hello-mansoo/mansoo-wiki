---
{
  "title": "인증과 인가",
  "titleEn": "Authentication · Authorization · Session · Token · OAuth",
  "summary": "누구인지 확인하는 인증과 무엇을 해도 되는지 정하는 인가, 그리고 세션·토큰·OAuth예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["security","auth","jwt","oauth"],
  "links": [
    {"to":"cs/http","kind":"builds_on","reason":"HTTP는 요청마다 따로 처리되는 무상태 약속이라서, 로그인했다는 사실을 쿠키나 Authorization 헤더로 매 요청에 다시 실어 보내야 해요."},
    {"to":"cs/hash-encrypt-encode","kind":"builds_on","reason":"JWT 토큰의 위조 방지는 HMAC 서명이고 가운데 내용은 Base64url 인코딩일 뿐이에요. 두 도구의 차이를 알아야 토큰에 무엇을 넣어도 되는지 판단할 수 있어요."},
    {"to":"cs/https-tls","kind":"builds_on","reason":"세션 ID와 토큰은 가진 사람이 곧 주인인 비밀이라서, 전송 중에 복사되지 않도록 TLS 암호 통로로만 보내야 해요(RFC 6749 §10.3)."},
    {"to":"cs/cache-cdn","kind":"related","reason":"Authorization 헤더가 붙은 요청의 응답은 공유 캐시가 다른 사용자에게 다시 주면 안 된다는 규칙(RFC 9111 §3.5)이 인증과 캐시를 이어 줘요."}
  ],
  "sources": [
    {"title":"RFC 9110 HTTP Semantics, §15.5.2 401 Unauthorized, §15.5.4 403 Forbidden","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 7519 JSON Web Token (JWT), §3, §4.1.4 exp","url":"https://www.rfc-editor.org/rfc/rfc7519","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 7518 JSON Web Algorithms (JWA), §3.2 HMAC with SHA-2 Functions","url":"https://www.rfc-editor.org/rfc/rfc7518","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 6749 The OAuth 2.0 Authorization Framework, §1.1 Roles, §1.3.1 Authorization Code, §10.3 Access Tokens","url":"https://www.rfc-editor.org/rfc/rfc6749","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"OWASP Session Management Cheat Sheet","url":"https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-21"},
    {"title":"OWASP JSON Web Token Cheat Sheet","url":"https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-21"},
    {"title":"OpenID Connect Core 1.0","url":"https://openid.net/specs/openid-connect-core-1_0.html","publisher":"OpenID Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

방금 로그인했는데, 서버는 다음 요청을 보낸 사람이 나라는 걸 어떻게 알까요? 그리고 로그인만 하면 남의 주문도 볼 수 있을까요?

HTTP는 요청마다 따로 처리돼서, 서버는 방금 로그인한 사람을 스스로 기억하지 못해요. 그래서 요청마다 **"나는 누구다"를 증명할 것**을 실어 보내야 하고, 서버는 그 증명을 확인한 뒤 **"그 사람이 이 일을 해도 되는가"**를 따로 판단해야 해요. 두 단계를 섞으면 "로그인만 하면 남의 주문도 보인다" 같은 구멍이 생겨요.

## 이름부터 알고 가요

- **인증(authentication, AuthN)**: 누구인지 확인하기예요. 실패하면 **401 Unauthorized** 코드로 답해요. RFC 9110 §15.5.2는 401을 "유효한 인증 정보가 없어서 요청을 적용하지 않았다"로 정의하고, `WWW-Authenticate` 헤더를 꼭 보내게 해요.
- **인가(authorization, AuthZ)**: 확인된 사람이 이 자원에 이 일을 해도 되는지 정하기예요. 거절할 땐 **403 Forbidden** 코드로 답해요(§15.5.4: 이해했지만 거절, 같은 인증 정보로 자동 재시도하지 말 것).
- **세션(session)**: 서버가 "세션 ID → 사용자" 표를 저장하고, 브라우저는 그 ID를 쿠키로 보내는 방식이에요.
- **토큰(token), JWT(JSON Web Token)**: 사용자 정보(클레임, claim)를 담고 서명한 문자열이에요. 점으로 나뉜 세 부분(헤더.내용.서명)이 각각 Base64url이에요(RFC 7519 §3).
- **OAuth 2.0**: 비밀번호를 넘기지 않고 다른 앱에 내 자원 접근 권한을 맡기는 **인가** 틀이에요(RFC 6749).

비유하면 인증은 **건물 입구에서 신분증 확인**, 인가는 **층마다 있는 출입 권한**이에요. 신분이 확인돼도(401 통과) 권한 없는 층엔 못 들어가요(403).

## 한 칸씩 따라가 봐요

로그인에 성공하면 서버가 토큰 하나를 서명해 줘요. 토큰 내용은 `{"sub": "u1", "role": "user", "exp": 2000}` 모양이에요. sub 칸은 사용자 ID, role 칸은 역할, exp 칸은 만료 시각이에요. 시각은 손으로 확인하기 쉽게 작은 수로 뒀어요. 이 토큰으로 요청 여섯 개를 차례로 보내 볼게요.

::: sketch
```json
{"caption": "로그인 → 토큰 → 요청마다 ① 인증(누구예요?) ② 인가(해도 돼요?) → 200 · 401 · 403", "kind": "frames", "width": 900, "height": 560, "frames": [{"title": "로그인", "add": [{"id": "ar1", "type": "arrow", "x": 234, "y": 85, "x2": 266, "y2": 85, "tone": "mute"}, {"id": "ar2", "type": "arrow", "x": 494, "y": 85, "x2": 526, "y2": 85, "tone": "mute"}, {"id": "ar3", "type": "arrow", "x": 754, "y": 85, "x2": 786, "y2": 85, "tone": "mute"}, {"id": "req", "type": "box", "x": 20, "y": 40, "w": 210, "h": 90, "tone": "mute"}, {"id": "rq1", "type": "text", "x": 63, "y": 70, "label": "POST /login", "size": 20}, {"id": "rq2", "type": "text", "x": 57, "y": 102, "label": "아이디·비밀번호", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "gray"}, {"id": "g0a", "type": "text", "x": 349, "y": 70, "label": "① 인증", "tone": "gray", "size": 20}, {"id": "g0b", "type": "text", "x": 339, "y": 102, "label": "누구예요?", "tone": "gray", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "gray"}, {"id": "g1a", "type": "text", "x": 609, "y": 70, "label": "② 인가", "tone": "gray", "size": 20}, {"id": "g1b", "type": "text", "x": 594, "y": 102, "label": "해도 돼요?", "tone": "gray", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "토큰", "size": 22, "tone": "red"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "토큰 = 헤더 . 내용 . 서명 (서명은 서버 키로만 만들어요)", "tone": "red", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "내용 = {\"sub\": \"u1\", \"role\": \"user\", \"exp\": 2000}", "tone": "red", "size": 19}, {"id": "srv", "type": "text", "x": 30, "y": 232, "label": "서버가 가진 것: 서명 키(서버만 알아요) · 규칙: /admin 주소는 role admin만", "tone": "mute", "size": 18}], "note": "로그인에 성공하면 서버가 **토큰**을 서명해 줘요(비밀번호 확인 과정은 생략했어요). 토큰 가운데 부분은 누구나 읽지만, ==서명은 서버 키로만== 만들 수 있어요.", "guess": {"ask": "토큰 없이 GET /me를 보내면?", "choices": ["200", "401", "403"], "answer": ["401"]}}, {"title": "토큰 없음", "add": [{"id": "rq1", "type": "text", "x": 86, "y": 70, "label": "GET /me", "size": 20}, {"id": "rq2", "type": "text", "x": 84, "y": 102, "label": "토큰 없음", "tone": "red", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "red", "fill": "hachure"}, {"id": "g0a", "type": "text", "x": 349, "y": 70, "label": "① 인증", "tone": "red", "size": 20}, {"id": "g0b", "type": "text", "x": 339, "y": 102, "label": "누구예요?", "tone": "red", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "401", "size": 30, "tone": "red", "fill": "hachure"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① 토큰이 없어요 → 누구인지 몰라요", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② 인가까지 가지도 못해요", "size": 19}, {"id": "lh", "type": "text", "x": 30, "y": 270, "label": "요청 기록", "tone": "mute", "size": 18}, {"id": "log0", "type": "text", "x": 30, "y": 304, "label": "토큰 없음 · GET /me → 401", "tone": "red", "size": 19}], "note": "토큰 없이 /me 주소를 물으면 ① 인증 문에서 바로 막혀요. 누구인지 모르니 결과는 **401** 코드예요. ② 인가는 따져 보지도 않아요.", "guess": {"ask": "user 토큰으로 GET /me는?", "choices": ["200", "401", "403"], "answer": ["200"]}}, {"title": "user · /me", "add": [{"id": "rq2", "type": "text", "x": 77, "y": 102, "label": "토큰: user", "tone": "red", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "g0a", "type": "text", "x": 349, "y": 70, "label": "① 인증", "tone": "blue", "size": 20}, {"id": "g0b", "type": "text", "x": 339, "y": 102, "label": "누구예요?", "tone": "blue", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "g1a", "type": "text", "x": 609, "y": 70, "label": "② 인가", "tone": "blue", "size": 20}, {"id": "g1b", "type": "text", "x": 594, "y": 102, "label": "해도 돼요?", "tone": "blue", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "200", "size": 30, "tone": "blue", "fill": "hachure"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① 서명 OK · 만료 전 (1000 < 2000) → u1, role user", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② /me 주소는 로그인한 누구나 OK", "size": 19}, {"id": "log0", "type": "text", "x": 30, "y": 304, "label": "토큰 없음 · GET /me → 401", "size": 19}, {"id": "log1", "type": "text", "x": 30, "y": 336, "label": "user · GET /me → 200", "tone": "red", "size": 19}], "note": "user 토큰으로 /me 주소를 물어요. 서명이 맞고 만료 전이라 ① 통과, /me 주소는 로그인한 누구나 볼 수 있어서 ② 통과, 결과는 **200** 코드예요.", "guess": {"ask": "같은 user 토큰으로 GET /admin은?", "choices": ["200", "401", "403"], "answer": ["403"]}}, {"title": "user · /admin", "add": [{"id": "rq1", "type": "text", "x": 69, "y": 70, "label": "GET /admin", "size": 20}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "red", "fill": "hachure"}, {"id": "g1a", "type": "text", "x": 609, "y": 70, "label": "② 인가", "tone": "red", "size": 20}, {"id": "g1b", "type": "text", "x": 594, "y": 102, "label": "해도 돼요?", "tone": "red", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "403", "size": 30, "tone": "red", "fill": "hachure"}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② /admin 주소는 role admin만 → 역할 user, 거절", "size": 19}, {"id": "log1", "type": "text", "x": 30, "y": 336, "label": "user · GET /me → 200", "size": 19}, {"id": "log2", "type": "text", "x": 30, "y": 368, "label": "user · GET /admin → 403", "tone": "red", "size": 19}], "note": "같은 토큰으로 /admin 주소를 물어요. ① 인증은 통과해요. 하지만 /admin 주소는 관리자 역할(role admin)만 되는데 이 사람은 일반 사용자(user)라서 ② 인가에서 막혀요. ==누군지 알지만 안 돼요==. 결과는 **403** 코드예요.", "guess": {"ask": "role만 admin으로 고친 토큰으로 /admin은?", "choices": ["200", "401", "403"], "answer": ["401"]}}, {"title": "위조 토큰", "add": [{"id": "rq2", "type": "text", "x": 79, "y": 102, "label": "토큰: 위조", "tone": "red", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "red", "fill": "hachure"}, {"id": "g0a", "type": "text", "x": 349, "y": 70, "label": "① 인증", "tone": "red", "size": 20}, {"id": "g0b", "type": "text", "x": 339, "y": 102, "label": "누구예요?", "tone": "red", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "gray"}, {"id": "g1a", "type": "text", "x": 609, "y": 70, "label": "② 인가", "tone": "gray", "size": 20}, {"id": "g1b", "type": "text", "x": 594, "y": 102, "label": "해도 돼요?", "tone": "gray", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "401", "size": 30, "tone": "red", "fill": "hachure"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① 서명이 바뀐 내용과 안 맞아요 → 위조", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② 인가까지 가지도 못해요", "size": 19}, {"id": "log2", "type": "text", "x": 30, "y": 368, "label": "user · GET /admin → 403", "size": 19}, {"id": "log3", "type": "text", "x": 30, "y": 400, "label": "위조(role만 바꿈) · GET /admin → 401", "tone": "red", "size": 19}], "note": "역할 값만 관리자(admin)로 고친 위조 토큰이에요. 서명은 원래 내용으로 계산된 값이라 바뀐 내용과 맞지 않아요. ① 인증에서 막혀서 **401** 코드예요. 403 코드가 아니에요.", "guess": {"ask": "exp 2000인 토큰을 시각 2500에 쓰면?", "choices": ["200", "401", "403"], "answer": ["401"]}}, {"title": "만료 뒤", "add": [{"id": "rq1", "type": "text", "x": 86, "y": 70, "label": "GET /me", "size": 20}, {"id": "rq2", "type": "text", "x": 77, "y": 102, "label": "토큰: user", "tone": "red", "size": 18}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① 서명은 맞지만 만료 뒤예요 (2500 ≥ 2000)", "size": 19}, {"id": "log3", "type": "text", "x": 30, "y": 400, "label": "위조(role만 바꿈) · GET /admin → 401", "size": 19}, {"id": "log4", "type": "text", "x": 30, "y": 432, "label": "user, 만료 뒤 · GET /me → 401", "tone": "red", "size": 19}], "note": "진짜 user 토큰이지만 지금 시각(2500)이 만료 시각(2000)을 지났어요. 서명이 맞아도 ① 인증에서 막혀서 **401** 코드예요. 다시 로그인하면 돼요."}, {"title": "admin · /admin", "add": [{"id": "rq1", "type": "text", "x": 69, "y": 70, "label": "GET /admin", "size": 20}, {"id": "rq2", "type": "text", "x": 72, "y": 102, "label": "토큰: admin", "tone": "red", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "g0a", "type": "text", "x": 349, "y": 70, "label": "① 인증", "tone": "blue", "size": 20}, {"id": "g0b", "type": "text", "x": 339, "y": 102, "label": "누구예요?", "tone": "blue", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "g1a", "type": "text", "x": 609, "y": 70, "label": "② 인가", "tone": "blue", "size": 20}, {"id": "g1b", "type": "text", "x": 594, "y": 102, "label": "해도 돼요?", "tone": "blue", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "200", "size": 30, "tone": "blue", "fill": "hachure"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① 서명 OK · 만료 전 (1000 < 2000) → a1, role admin", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② /admin 주소는 role admin만 → 역할 admin, 통과", "size": 19}, {"id": "log4", "type": "text", "x": 30, "y": 432, "label": "user, 만료 뒤 · GET /me → 401", "size": 19}, {"id": "log5", "type": "text", "x": 30, "y": 464, "label": "admin · GET /admin → 200", "tone": "red", "size": 19}], "note": "admin 토큰으로 /admin 주소를 물어요. ① 서명 OK, 만료 전 → a1, role admin. ② /admin 규칙도 통과해서 **200** 코드예요."}, {"title": "정리", "remove": ["rq1", "rq2"], "add": [{"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90}, {"id": "g0a", "type": "text", "x": 349, "y": 70, "label": "① 인증", "size": 20}, {"id": "g0b", "type": "text", "x": 339, "y": 102, "label": "누구예요?", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90}, {"id": "g1a", "type": "text", "x": 609, "y": 70, "label": "② 인가", "size": 20}, {"id": "g1b", "type": "text", "x": 594, "y": 102, "label": "해도 돼요?", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "?", "size": 30, "tone": "mute"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "401 = ①에서 막힘: 토큰 없음 · 위조 · 만료", "tone": "blue", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "403 = ②에서 막힘: 누군지 알지만 권한 없음", "tone": "blue", "size": 19}, {"id": "log5", "type": "text", "x": 30, "y": 464, "label": "admin · GET /admin → 200", "size": 19}], "note": "막힌 곳에 따라 코드가 갈려요. ==①에서 막히면 401==(다시 로그인하면 될 수도), ==②에서 막히면 403==(로그인해도 안 돼요)."}]}
```
:::

요청은 왼쪽에서 들어와 ① 인증, ② 인가 문을 차례로 지나요. 빨간 문은 거기서 막혔다는 뜻이고, 아래 표는 지금까지의 요청 기록이에요.

```python
import base64, hashlib, hmac, json

SECRET = b"k" * 32                  # 예시 키예요. HS256 키는 256비트 이상(RFC 7518 §3.2)
b64 = lambda b: base64.urlsafe_b64encode(b).rstrip(b"=").decode()
mac = lambda s: b64(hmac.new(SECRET, s.encode(), hashlib.sha256).digest())

def sign(claims):                   # 로그인에 성공하면 서버가 토큰을 서명해 줘요
    head = b64(json.dumps({"alg": "HS256", "typ": "JWT"}).encode())
    body = b64(json.dumps(claims).encode())
    return f"{head}.{body}.{mac(head + '.' + body)}"

def verify(token, now):             # ① 인증: 서명이 맞고 만료 전인가
    head, body, sig = token.split(".")
    if not hmac.compare_digest(sig, mac(head + "." + body)):
        return None                 # 서명 불일치 = 위조
    claims = json.loads(base64.urlsafe_b64decode(body + "=" * (-len(body) % 4)))
    return claims if now < claims["exp"] else None

def handle(path, token, now=1000):
    claims = verify(token, now) if token else None
    if claims is None:
        return 401                  # 누구인지 확인 못 함
    if path.startswith("/admin") and claims["role"] != "admin":
        return 403                  # ② 인가: 누구인지는 알지만 권한 없음
    return 200

user = sign({"sub": "u1", "role": "user", "exp": 2000})
head, body, sig = user.split(".")
print("가운데 부분:", base64.urlsafe_b64decode(body + "=" * (-len(body) % 4)).decode())
forged = head + "." + b64(b'{"sub": "u1", "role": "admin", "exp": 2000}') + "." + sig
admin = sign({"sub": "a1", "role": "admin", "exp": 2000})
for label, path, tok, now in [("토큰 없음", "/me", None, 1000), ("user", "/me", user, 1000),
                              ("user", "/admin", user, 1000), ("위조(role만 바꿈)", "/admin", forged, 1000),
                              ("user, 만료 뒤", "/me", user, 2500), ("admin", "/admin", admin, 1000)]:
    print(f"{label} · GET {path} → {handle(path, tok, now)}")
```

실행 결과

```text
가운데 부분: {"sub": "u1", "role": "user", "exp": 2000}
토큰 없음 · GET /me → 401
user · GET /me → 200
user · GET /admin → 403
위조(role만 바꿈) · GET /admin → 401
user, 만료 뒤 · GET /me → 401
admin · GET /admin → 200
```

## 왜 이렇게 돼요?

1. 인증과 인가를 나눠야 401과 403이 갈려요. 401은 "다시 로그인하면 될 수도 있어요", 403은 "로그인해도 안 돼요"라서 클라이언트가 다음에 할 일이 달라요.
2. 위조 토큰은 내용만 바꾸고 서명은 못 바꿨어요. 서명은 서버의 키가 있어야 계산되니까 ① 인증에서 걸려 401이에요.
3. 토큰은 서명만 계산하면 돼서 서버가 표를 찾지 않아도 돼요. 대신 서버가 기억하지 않으니, 내준 토큰을 만료 전에 취소하려면 차단 목록을 따로 둬야 해요(OWASP JWT Cheat Sheet).

## 이럴 땐 조심해요

- **JWT 내용은 비밀이 아니에요**: 위 실행처럼 가운데 부분은 누구나 풀어 읽어요. 비밀번호나 개인 정보를 넣지 않아요.
- **토큰이 밝힌 `alg` 값을 믿지 않기**: 토큰이 스스로 밝힌 알고리즘을 그대로 쓰면, 서명 없는 토큰(`none`)을 받아들이는 사고가 나요. 서버가 허용할 알고리즘을 정해 둬요.
- **쿠키 속성**: OWASP는 세션 쿠키에 `HttpOnly`(스크립트가 못 읽게)와 `Secure`(HTTPS로만 전송)를 붙이라고 해요.
- **OAuth는 로그인 규격이 아니에요**: OAuth는 권한을 맡기는 인가 틀이에요. 그 위에 "누구인지"를 얹은 것이 OpenID Connect예요. 흐름은 이래요(RFC 6749 §1.3.1). 앱이 사용자를 인가 서버로 보내고, 사용자가 거기서 로그인해 허락하면, 인가 서버가 짧게 쓰는 코드를 붙여 앱으로 돌려보내요. 앱은 그 코드를 액세스 토큰으로 바꿔 자원 서버에 요청해요. 비밀번호는 앱에 한 번도 안 가요.
- **존재를 숨기려면 404**: 403은 자원이 있다는 사실을 드러내요. RFC 9110 §15.5.4는 존재를 숨기려면 404를 써도 된다고 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**세션**

- 서버가 "세션 ID → 사용자" 표를 저장해요
- 요청에 `Cookie: sid=…` 헤더가 실려요
- 확인: 표에서 찾기
- 강제 로그아웃: 표에서 지우면 끝
:::
::: col
**토큰(JWT)**

- 서버는 서명 키만 가져요
- 요청에 `Authorization: Bearer …` 헤더가 실려요
- 확인: 서명과 만료 시각 계산
- 강제 로그아웃: 만료 전까지 유효, 차단 목록 필요
:::
::::

::: fold
**JavaScript를 안다면**

브라우저에서 `fetch()` 함수로 토큰을 보낼 땐 `headers: { Authorization: "Bearer " + token }` 옵션을 붙여요. `HttpOnly` 쿠키는 `document.cookie` 속성으로 읽을 수 없어서, 페이지에 끼어든 스크립트가 세션 ID를 훔쳐 가지 못해요.
:::

## 스스로 확인해 봐요

::: check
로그인한 일반 사용자가 관리자 페이지를 열면 401과 403 중 무엇이고, 왜 그럴까요?

403이에요. 누구인지는 확인됐고(인증 성공), 그 사람에게 권한이 없는 거예요(인가 실패).
:::

::: check
위조 토큰은 `role` 값만 admin으로 바꿨는데 왜 403이 아니라 401일까요?

서명은 원래 내용으로 계산된 값이라 바뀐 내용과 맞지 않아요. 서명 확인에서 실패하니 누구인지부터 확인이 안 된 거예요.
:::

::: check
안 보고 세션 방식과 토큰 방식에서 "강제 로그아웃"이 어떻게 다른지 설명해 보세요.

세션은 서버 표에서 그 세션 ID를 지우면 다음 요청부터 바로 거부돼요. 토큰은 서버가 기억하지 않아서 만료 시각까지 유효해요. 그래서 차단 목록을 두거나, 만료를 짧게 하고 갱신 토큰을 써요.
:::
