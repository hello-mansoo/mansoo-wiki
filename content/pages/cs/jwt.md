---
{
  "title": "JWT",
  "titleEn": "JSON Web Token (JWT)",
  "summary": "점으로 나눈 세 조각(헤더.내용.서명)에 누가 무엇을 보증했는지 담은, 서명은 됐지만 누구나 읽는 문자열이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["jwt","token","hmac","auth","security"],
  "links": [
    {"to":"cs/hash-encrypt-encode","kind":"builds_on","reason":"JWT의 세 조각은 Base64url 인코딩이라 누구나 풀어 읽고, 위조를 막는 건 HMAC 서명이라서, 해시·암호화·인코딩의 차이를 알면 JWT에 무엇을 넣어도 되는지 판단할 수 있어요."},
    {"to":"cs/public-key-signature","kind":"builds_on","reason":"RS256·ES256으로 서명한 JWT는 발급 서버가 비밀키로 서명하고 받는 쪽은 공개키로만 확인하는데, 이 짝이 어떻게 동작하는지는 공개키 암호와 전자서명에서 자세히 봐요."},
    {"to":"cs/authn-authz","kind":"builds_on","reason":"JWT는 인증 결과(누구인지)와 인가에 쓸 정보(무엇을 해도 되는지)를 클레임으로 실어 나르는 그릇이라서, 인증과 인가의 차이를 알면 sub나 role 같은 클레임이 각각 어디에 쓰이는지 보여요."},
    {"to":"cs/access-refresh-token","kind":"related","reason":"액세스 토큰을 JWT로 만들면 API 서버가 인증 서버에 묻지 않고 확인하는 대신 만료 전에는 못 무르기 때문에, 액세스 토큰을 짧게 두고 리프레시 토큰으로 갈아 끼우는 설계가 나와요."},
    {"to":"cs/oauth-oidc","kind":"then","reason":"OpenID Connect의 ID 토큰은 JWT로 표현하고 JWS로 서명해야 해서, JWT의 서명과 iss·aud·exp 확인을 익히면 OpenID Connect에서 로그인 결과를 검증하는 과정이 바로 읽혀요."},
    {"to":"cs/login-flow","kind":"then","reason":"JWT를 만들고 검증하는 법을 알았다면, '로그인은 실제로 어떻게 만들까'에서 그 토큰을 언제 발급하고 어디에 두고 어떻게 끝내는지 전체 흐름으로 이어서 봐요."}
  ],
  "sources": [
    {"title":"RFC 7519 JSON Web Token (JWT) — §1, §2 NumericDate, §3, §4.1.1–4.1.7 Registered Claim Names, §5.1 typ, §6 Unsecured JWTs, §7.2 Validating a JWT, §11, §12","url":"https://www.rfc-editor.org/rfc/rfc7519","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7515 JSON Web Signature (JWS) — §2 JWS Signing Input and Base64url Encoding, §3.1 Compact Serialization, §4.1.1 alg, §5.2 Validation, §10.7, Appendix A.1 HMAC SHA-256 example","url":"https://www.rfc-editor.org/rfc/rfc7515","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7518 JSON Web Algorithms (JWA) — §3.1 alg values, §3.2 HMAC with SHA-2, §3.3 RS256, §3.4 ES256, §3.6 none","url":"https://www.rfc-editor.org/rfc/rfc7518","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7517 JSON Web Key (JWK) — §4.5 kid, §5 JWK Set","url":"https://www.rfc-editor.org/rfc/rfc7517","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 8725 JSON Web Token Best Current Practices (BCP 225) — §2.1, §3.1, §3.2, §3.5, §3.9","url":"https://www.rfc-editor.org/rfc/rfc8725","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"JSON Web Token Cheat Sheet — Unsecured JWTs, Signed JWTs are not confidential, JWT denylist, MAC secret","url":"https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

API 서버가 요청을 받을 때마다 "이 토큰 주인이 누구더라?" 하고 데이터베이스에 물어봐야 할까요? 서버가 열 대이고 서비스가 다섯 개라면요?

토큰이 아무 뜻 없는 무작위 문자열이면, 받는 쪽은 매번 그 문자열을 발급한 곳에 물어봐야 해요. JWT는 거꾸로 해요. **누가, 누구에 대해, 언제까지라는 내용을 토큰 안에 적고, 그 내용에 서명을 붙여요.** 키를 가진 서버라면 누구에게도 묻지 않고 혼자서 "위조가 아니고, 아직 유효하고, 나한테 온 것"인지 확인할 수 있어요.

대신 대가가 두 가지 있어요. 내용은 **누구나 읽을 수 있고**, 한 번 내준 토큰은 **만료 전에 무르기 어려워요**. 이 페이지는 JWT를 손으로 만들고, 받는 쪽이 하나씩 확인하는 과정을 따라가요.

## 이름부터 알고 가요

- **JWT(JSON Web Token)**: 클레임을 작게 나타내는 형식이에요(RFC 7519 §1). 영어 단어 jot처럼 읽으라고 RFC가 권해요.
- **클레임(claim)**: 이름과 값 한 쌍으로 된 주장이에요. 예를 들어 클레임 `"sub": "mina"`의 뜻은 "이 토큰은 mina에 관한 것"이에요.
- **JWS(JSON Web Signature)**: 서명된 JWT의 실제 모양이에요(RFC 7515). 간결한 직렬화(Compact Serialization)로 쓰면 `헤더.내용.서명` 세 조각을 점으로 이어요(§3.1).
- **헤더(header)**: 어떤 방식으로 서명했는지 적는 조각이에요. `alg` 칸에는 서명 알고리즘을, `typ` 칸에는 종류를 적어요. 종류 값으로는 `JWT` 문자열을 권해요(RFC 7519 §5.1).
- **내용(payload)**: 클레임을 모은 JSON이에요.
- **Base64url**: 바이트를 A–Z, a–z, 0–9, `-`, `_` 64글자로 바꾸고 끝의 `=` 채움을 빼는 인코딩이에요(RFC 7515 §2). 키가 없어서 누구나 되돌려요.
- **HMAC과 HS256**: HMAC은 비밀 키와 해시로 만든 태그예요. HS256 방식은 SHA-256 해시를 쓰는 HMAC이고, 키는 256비트 이상이어야 해요(RFC 7518 §3.2).
- **NumericDate**: 1970-01-01T00:00:00Z(UTC)부터 센 초예요(RFC 7519 §2). 시각 클레임은 모두 이 숫자로 적어요.

RFC 7519 §4.1에 이름이 정해진 클레임(registered claims)은 일곱 개예요. 모두 선택(OPTIONAL)이고, 무엇을 꼭 요구할지는 받는 쪽이 정해요.

| 클레임 | 풀어 쓴 이름 | 뜻 |
|---|---|---|
| `iss` | issuer, 발급자 | 누가 만들었나 (§4.1.1) |
| `sub` | subject, 주체 | 누구에 관한 토큰인가 (§4.1.2) |
| `aud` | audience, 받을 쪽 | 누가 받으라고 만들었나. 받는 쪽이 여기서 자기를 못 찾으면 거절해야 해요(MUST) (§4.1.3) |
| `exp` | expiration time, 만료 시각 | 이 시각부터는 받으면 안 돼요(MUST NOT) (§4.1.4) |
| `nbf` | not before, 시작 시각 | 이 시각 전에는 받으면 안 돼요 (§4.1.5) |
| `iat` | issued at, 발급 시각 | 언제 만들었나, 토큰의 나이 (§4.1.6) |
| `jti` | JWT ID | 토큰마다 다른 번호, 같은 토큰의 재사용(replay)을 막는 데 써요 (§4.1.7) |

비유하면 JWT는 **투명한 비닐 봉투에 든 쪽지**예요. 쪽지 끝에는 선생님만 아는 비밀 규칙으로 쪽지 글자 전체에서 뽑은 확인 번호가 적혀 있어요. 누구나 쪽지를 읽을 수 있지만, 한 글자라도 고치면 확인 번호가 안 맞아요. 규칙을 모르는 사람은 맞는 번호를 새로 만들 수도 없고요.

## 처음엔 이렇게 생겼어요

인증 서버가 mina에게 주문 API(`orders-api`)용 토큰을 만들어 줘요. 재료는 세 가지예요.

- 헤더: `{"alg": "HS256", "typ": "JWT"}`
- 내용: 발급자 `https://id.demo`, 주체 `mina`, 받을 쪽 `orders-api`, 역할 `user`, 발급 시각 1767225600(2026-01-01 00:00:00 UTC), 만료 시각 1767226500(15분 뒤, 00:15:00 UTC), 토큰 번호 `t-0001`
- 키: 인증 서버와 주문 API만 아는 32바이트(256비트) 키예요. 연습용이라 정해진 문장에서 만들었지만, 진짜 키는 무작위로 만들어요.

만드는 규칙은 이래요(RFC 7515 §2, §3.1).

1. 헤더와 내용을 JSON으로 적고 각각 Base64url로 바꿔요. 이게 ① 조각과 ② 조각이에요.
2. `①.②` 문자열 전체가 서명 입력(JWS Signing Input)이에요.
3. 서명 입력에 키로 HMAC-SHA256을 계산하면 32바이트가 나와요. 이걸 Base64url로 바꾼 게 ③ 조각이에요.
4. 세 조각을 점으로 이은 `①.②.③` 문자열이 토큰이에요.

```python
import base64, hashlib, hmac, json

KEY = hashlib.sha256(b"demo-secret-do-not-use").digest()   # 32바이트 연습용 키(진짜 키는 무작위로 만들어요)

def b64url(data):                       # 바이트 → URL에 안전한 글자, 끝의 = 는 빼요
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")

def b64url_decode(text):                # 빠진 = 를 채워서 되돌려요
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))

def part(obj):                          # dict → JSON(빈칸 없이) → base64url
    return b64url(json.dumps(obj, separators=(",", ":")).encode())

def sign(header, payload):
    h, p = part(header), part(payload)
    tag = hmac.new(KEY, f"{h}.{p}".encode("ascii"), hashlib.sha256).digest()   # 서명 입력 = ①.②
    return f"{h}.{p}.{b64url(tag)}"

header = {"alg": "HS256", "typ": "JWT"}
payload = {"iss": "https://id.demo", "sub": "mina", "aud": "orders-api", "role": "user",
           "iat": 1767225600, "exp": 1767226500, "jti": "t-0001"}   # 2026-01-01 00:00 UTC 발급, 15분 뒤 만료
token = sign(header, payload)
for name, piece in zip(["① 헤더", "② 내용", "③ 서명"], token.split(".")):
    print(name, piece)
print("길이", len(token), "글자, 점", token.count("."), "개")
```

실행 결과

```text
① 헤더 eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
② 내용 eyJpc3MiOiJodHRwczovL2lkLmRlbW8iLCJzdWIiOiJtaW5hIiwiYXVkIjoib3JkZXJzLWFwaSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjY1MDAsImp0aSI6InQtMDAwMSJ9
③ 서명 hm3rYhKJY91cX1pZgSlJzwkEe2D3f5r-Xc_f2imcJPo
길이 241 글자, 점 2 개
```

내 함수가 표준과 같게 계산하는지 RFC 7515 부록 A.1의 예제로 맞춰 봐요. 이어서 실행하는 코드예요.

```python
# RFC 7515 부록 A.1의 예제: 헤더와 내용 안에 줄바꿈(\r\n)과 빈칸까지 그대로 들어 있어요
rfc_key = b64url_decode("AyM1SysPpbyDfgZld3umj1qzKObwVMkoqQ-EstJQLr_T-1qS0gZH75aKtMN3Yj0iPS4hcgUuTwjAzZr1Z9CAow")
rfc_h = b64url(b'{"typ":"JWT",\r\n "alg":"HS256"}')
rfc_p = b64url(b'{"iss":"joe",\r\n "exp":1300819380,\r\n "http://example.com/is_root":true}')
rfc_sig = b64url(hmac.new(rfc_key, f"{rfc_h}.{rfc_p}".encode("ascii"), hashlib.sha256).digest())
print(rfc_h)
print(rfc_sig, rfc_sig == "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk")
```

실행 결과

```text
eyJ0eXAiOiJKV1QiLA0KICJhbGciOiJIUzI1NiJ9
dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk True
```

RFC에 적힌 서명(`dBjftJeZ…`)과 한 글자도 다르지 않아요. 헤더 안의 줄바꿈과 빈칸까지 그대로 서명 입력에 들어간다는 것도 보여요.

## 한 칸씩 따라가 봐요

이제 주문 API가 이 토큰을 받았어요. 지금은 00:05 UTC(1767225900)예요. 받는 쪽은 RFC 7519 §7.2의 순서대로, 모양을 확인하고 서명을 확인한 뒤에야 내용을 믿어요.

::: sketch
```json
{"caption": "주문 API가 HS256 JWT를 받아 자르고, 풀고, 서명을 다시 계산해 비교한 뒤 클레임을 확인하는 과정", "kind": "frames", "width": 860, "height": 440, "frames": [{"title": "받은 토큰", "add": [{"id": "tok", "type": "text", "x": 30, "y": 30, "label": "Bearer eyJhbGciOiJIUzI1NiIsIn….eyJpc3MiOiJodH….hm3rYhKJY9…", "size": 18, "tone": "red"}, {"id": "div", "type": "line", "x": 30, "y": 140, "x2": 830, "y2": 140, "tone": "gray"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "길이 241글자, 점(.) 2개", "size": 20}, {"id": "klist", "type": "text", "x": 556, "y": 176, "label": "검사표", "size": 22}, {"id": "k0", "type": "text", "x": 556, "y": 212, "label": "· 점 2개, 조각 3개", "size": 20, "tone": "gray"}, {"id": "k1", "type": "text", "x": 556, "y": 248, "label": "· alg HS256: 허용 목록", "size": 20, "tone": "gray"}, {"id": "k2", "type": "text", "x": 556, "y": 284, "label": "· 서명 다시 계산 = ③", "size": 20, "tone": "gray"}, {"id": "k3", "type": "text", "x": 556, "y": 320, "label": "· exp 00:15 > 지금 00:05", "size": 20, "tone": "gray"}, {"id": "k4", "type": "text", "x": 556, "y": 356, "label": "· aud = orders-api", "size": 20, "tone": "gray"}], "note": "주문 API에 `Authorization: Bearer` 뒤로 이 문자열이 왔어요. 길이는 241글자이고 ==점(.)이 두 개== 보여요. 아직은 아무것도 믿지 않아요.", "guess": {"ask": "점에서 자르면 조각은 몇 개일까요?", "choices": ["2개", "3개", "4개"], "answer": ["3개"]}}, {"title": "점에서 자르기", "remove": ["w0"], "add": [{"id": "tok", "type": "text", "x": 30, "y": 30, "label": "Bearer eyJhbGciOiJIUzI1NiIsIn….eyJpc3MiOiJodH….hm3rYhKJY9…", "size": 18}, {"id": "p0", "type": "box", "x": 30, "y": 62, "w": 262, "h": 48, "label": "① 헤더 eyJhbGciOiJ…", "size": 18, "tone": "red"}, {"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② 내용 eyJpc3MiOiJ…", "size": 18, "tone": "red"}, {"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ 서명 hm3rYhKJY91…", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 556, "y": 212, "label": "O 점 2개, 조각 3개", "size": 20, "tone": "blue"}], "note": "점에서 자르면 ① 헤더, ② 내용, ③ 서명 세 조각이에요. 조각이 3개가 아니면 여기서 바로 거절해요.", "guess": {"ask": "① 헤더를 읽으려면 키가 필요할까요?", "choices": ["필요해요", "필요 없어요"], "answer": ["필요 없어요"]}}, {"title": "헤더 풀기", "add": [{"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② 내용 eyJpc3MiOiJ…", "size": 18}, {"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ 서명 hm3rYhKJY91…", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "① base64url 풀기 (키 없이)", "size": 20}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "{\"alg\":\"HS256\",\"typ\":\"JWT\"}", "size": 20, "tone": "red"}, {"id": "k1", "type": "text", "x": 556, "y": 248, "label": "O alg HS256: 허용 목록", "size": 20, "tone": "blue"}], "note": "① 조각은 Base64url로 바꾼 JSON일 뿐이라 ==키 없이== 풀려요. `alg` 칸에는 **HS256** 값이 적혀 있어요. 받는 쪽은 이 값을 따르지 않고, 미리 정한 허용 목록(HS256 하나)에 있는지만 봐요."}, {"title": "내용 풀기", "add": [{"id": "p0", "type": "box", "x": 30, "y": 62, "w": 262, "h": 48, "label": "① 헤더 eyJhbGciOiJ…", "size": 18}, {"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② 내용 eyJpc3MiOiJ…", "size": 18, "tone": "red"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "iss: \"https://id.demo\"", "size": 20, "tone": "red"}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "sub: \"mina\"", "size": 20, "tone": "red"}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "aud: \"orders-api\"", "size": 20, "tone": "red"}, {"id": "w3", "type": "text", "x": 30, "y": 284, "label": "role: \"user\"", "size": 20, "tone": "red"}, {"id": "w4", "type": "text", "x": 30, "y": 320, "label": "iat: 1767225600 (00:00 UTC)", "size": 20, "tone": "red"}, {"id": "w5", "type": "text", "x": 30, "y": 356, "label": "exp: 1767226500 (00:15 UTC)", "size": 20, "tone": "red"}, {"id": "w6", "type": "text", "x": 30, "y": 392, "label": "jti: \"t-0001\"", "size": 20, "tone": "red"}], "note": "② 조각도 키 없이 풀려서 클레임 일곱 개가 다 보여요. ==누구나 읽을 수 있어요==. 하지만 아직 이 내용을 믿으면 안 돼요. 서명을 확인하기 전이니까요.", "guess": {"ask": "서명을 확인하려면 무엇의 HMAC을 다시 계산할까요?", "choices": ["①.② 전체", "② 만", "③"], "answer": ["①.② 전체"]}}, {"title": "서명 다시 계산", "remove": ["w4", "w5", "w6"], "add": [{"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② 내용 eyJpc3MiOiJ…", "size": 18}, {"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ 서명 hm3rYhKJY91…", "size": 18, "tone": "red"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "HMAC-SHA256(키, \"①.②\")", "size": 20}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "= hm3rYhKJY91cX1pZgSlJzwkEe2…", "size": 20, "tone": "blue"}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "③ hm3rYhKJY91cX1pZgSlJzwkEe2…", "size": 20}, {"id": "w3", "type": "text", "x": 30, "y": 284, "label": "두 값이 같아요", "size": 20, "tone": "blue"}, {"id": "k2", "type": "text", "x": 556, "y": 284, "label": "O 서명 다시 계산 = ③", "size": 20, "tone": "blue"}], "note": "`①.②` 문자열 전체에 키로 HMAC-SHA256을 계산하고 Base64url로 바꿔요. 받은 ③ 조각과 ==한 글자도 다르지 않아요==. 키를 가진 쪽이 만들었고, 그 뒤로 바뀌지 않았다는 뜻이에요.", "guess": {"ask": "서명이 맞으면 바로 받아도 될까요?", "choices": ["네", "아니요, 시각과 받을 쪽도"], "answer": ["아니요, 시각과 받을 쪽도"]}}, {"title": "클레임 확인", "add": [{"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ 서명 hm3rYhKJY91…", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "지금 1767225900 (00:05 UTC)", "size": 20}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "exp 1767226500보다 앞 → 통과", "size": 20, "tone": "blue"}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "aud에 orders-api 있음 → 통과", "size": 20, "tone": "blue"}, {"id": "w3", "type": "text", "x": 30, "y": 320, "label": "받아요: sub=mina, role=user", "size": 22, "tone": "blue"}, {"id": "k3", "type": "text", "x": 556, "y": 320, "label": "O exp 00:15 > 지금 00:05", "size": 20, "tone": "blue"}, {"id": "k4", "type": "text", "x": 556, "y": 356, "label": "O aud = orders-api", "size": 20, "tone": "blue"}], "note": "서명이 맞아도 끝이 아니에요. 지금(00:05)이 만료 시각(00:15) 전이고, `aud`에 내 이름(orders-api)이 있어서 ==받아요==. RFC 7519는 둘 중 하나라도 어긋나면 받으면 안 된다고 해요.", "guess": {"ask": "누가 ② 조각의 role 값을 admin으로 바꿔 보내면?", "choices": ["통과해요", "서명에서 걸려요"], "answer": ["서명에서 걸려요"]}}, {"title": "내용을 고치면", "add": [{"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② 고친 곳 …iOiJhZG1pb…", "size": 18, "tone": "red"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "HMAC-SHA256(키, \"①.②′\")", "size": 20}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "= L2nUda04vzDzGBqkwqogZOjom3…", "size": 20, "tone": "red"}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "③ hm3rYhKJY91cX1pZgSlJzwkEe2…", "size": 20}, {"id": "w3", "type": "text", "x": 30, "y": 284, "label": "달라요 → 401 거절", "size": 20, "tone": "red"}, {"id": "k2", "type": "text", "x": 556, "y": 284, "label": "X 서명이 달라요", "size": 20, "tone": "red"}, {"id": "k3", "type": "text", "x": 556, "y": 320, "label": "· exp 00:15 > 지금 00:05", "size": 20, "tone": "gray"}, {"id": "k4", "type": "text", "x": 556, "y": 356, "label": "· aud = orders-api", "size": 20, "tone": "gray"}], "note": "누가 ② 조각에서 role 값을 **admin** 문자열로 바꿨어요. 다시 계산한 값이 ③ 조각과 ==완전히 달라요==. 공격자는 키가 없어서 맞는 ③ 조각을 못 만들어요. 만료 검사까지 가지도 않고 거절해요.", "guess": {"ask": "헤더를 alg: none으로 바꾸고 ③ 조각을 비우면?", "choices": ["통과해요", "거절돼요"], "answer": ["거절돼요"]}}, {"title": "alg: none", "add": [{"id": "p0", "type": "box", "x": 30, "y": 62, "w": 262, "h": 48, "label": "① eyJhbGciOiJub25lIi…", "size": 18, "tone": "red"}, {"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② 고친 곳 …iOiJhZG1pb…", "size": 18}, {"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ (비어 있음)", "size": 18, "tone": "red"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "{\"alg\":\"none\",\"typ\":\"JWT\"}", "size": 20, "tone": "red"}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "허용 목록 {HS256}에 없어요", "size": 20}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "→ 서명 계산 전에 거절", "size": 20, "tone": "red"}, {"id": "w3", "type": "text", "x": 30, "y": 320, "label": "alg를 믿는 검증기라면 role = admin", "size": 20}, {"id": "k1", "type": "text", "x": 556, "y": 248, "label": "X alg none: 허용 안 함", "size": 20, "tone": "red"}, {"id": "k2", "type": "text", "x": 556, "y": 284, "label": "· 서명 다시 계산 = ③", "size": 20, "tone": "gray"}], "note": "이번엔 헤더를 `alg: none` 값으로 바꾸고 ③ 조각을 비웠어요. 허용 목록에 없으니 ==계산하기도 전에== 거절해요. 토큰이 말하는 alg를 믿는 검증기라면 서명 확인을 건너뛰어 admin 토큰을 통과시켜요(RFC 8725 §2.1)."}]}
```
:::

위쪽 세 칸이 점에서 잘라 낸 조각, 왼쪽 아래가 지금 하는 계산, 오른쪽 아래가 검사표예요. 빨간색은 지금 보는 곳, 파란색은 통과, 회색은 아직 안 본 칸이에요. 마지막 두 장은 누가 토큰을 고쳤을 때예요.

## 왜 이렇게 돼요?

1. 서명 입력은 `①.②` 전체예요. 헤더나 내용이 한 글자만 바뀌어도 HMAC 결과가 완전히 달라져서 ③ 조각과 안 맞아요.
2. HMAC은 키가 있어야 계산돼요. 그래서 키가 없는 사람은 고친 내용에 맞는 ③ 조각을 새로 만들 수 없어요.
3. ① 조각과 ② 조각은 Base64url 인코딩일 뿐이에요. 키 없이 누구나 읽으니, 서명이 지켜 주는 건 **바뀌지 않았음과 누가 만들었는지**이지 비밀이 아니에요. OWASP JWT 가이드도 서명된 JWT는 기밀이 아니라고 해요.
4. 확인에 필요한 건 키와 지금 시각뿐이에요. 그래서 받는 서버가 여럿이어도 각자 확인할 수 있어요. 대신 서버가 아무것도 기억하지 않으니, 이미 내준 토큰을 만료 전에 무를 방법도 저절로 생기지 않아요.
5. 헤더의 `alg` 칸은 공격자도 고칠 수 있어요. 그래서 받는 쪽은 토큰이 말하는 알고리즘을 따르지 않고, 자기가 미리 정한 허용 목록으로만 판단해요(RFC 7515 §5.2, RFC 8725 §3.1).

::: why
"서명 입력에 헤더와 내용이 모두 들어간다"와 "키 없이는 HMAC을 못 만든다", 이 두 가지가 합쳐져서 내용을 바꾼 토큰은 반드시 들켜요. 읽는 건 막지 않아요.
:::

## 이럴 땐 조심해요

받는 쪽 코드를 쓰고, 일부러 망가뜨린 토큰들을 넣어 봐요. 앞의 두 코드에 이어서 실행해요.

```python
ALLOWED = {"HS256"}                     # 서버가 미리 정한 허용 목록. 토큰의 alg를 따르지 않아요

def verify(token, now, audience):
    pieces = token.split(".")
    if len(pieces) != 3:
        raise ValueError("조각이 3개가 아니에요")
    h, p, s = pieces
    alg = json.loads(b64url_decode(h)).get("alg")
    if alg not in ALLOWED:
        raise ValueError(f"허용하지 않는 alg: {alg}")
    expected = hmac.new(KEY, f"{h}.{p}".encode("ascii"), hashlib.sha256).digest()
    if not hmac.compare_digest(expected, b64url_decode(s)):   # 걸린 시간으로 힌트를 주지 않는 비교
        raise ValueError("서명이 달라요")
    claims = json.loads(b64url_decode(p))
    if now >= claims["exp"]:
        raise ValueError("만료됐어요")
    if claims.get("aud") != audience:
        raise ValueError(f"받는 쪽이 달라요: {claims.get('aud')}")
    return claims

def attempt(label, tok, now=1767225900, audience="orders-api"):   # 기본 '지금' = 발급 5분 뒤
    try:
        c = verify(tok, now, audience)
        print(f"{label}: 통과 → sub={c['sub']}, role={c['role']}")
    except ValueError as e:
        print(f"{label}: 거절 → {e}")

h, p, s = token.split(".")
print("키 없이 읽은 내용:", json.loads(b64url_decode(p)))
forged = dict(payload, role="admin")
attempt("1) 받은 그대로", token)
attempt("2) role만 admin으로", f"{h}.{part(forged)}.{s}")
unsigned = f"{part({'alg': 'none', 'typ': 'JWT'})}.{part(forged)}."   # 서명 칸이 비었어요
attempt("3) alg none + admin", unsigned)
attempt("4) 20분 뒤", token, now=1767225900 + 20 * 60)
attempt("5) 결제 서버가 받음", token, audience="billing-api")

def naive(tok):                         # 나쁜 예: 토큰이 말하는 alg를 그대로 믿어요
    h, p, s = tok.split(".")
    if json.loads(b64url_decode(h))["alg"] == "none":
        return json.loads(b64url_decode(p))        # 서명 확인을 건너뛰어요
    raise ValueError("(생략)")

print("나쁜 검증기에 3)을 넣으면 role =", naive(unsigned)["role"])
```

실행 결과

```text
키 없이 읽은 내용: {'iss': 'https://id.demo', 'sub': 'mina', 'aud': 'orders-api', 'role': 'user', 'iat': 1767225600, 'exp': 1767226500, 'jti': 't-0001'}
1) 받은 그대로: 통과 → sub=mina, role=user
2) role만 admin으로: 거절 → 서명이 달라요
3) alg none + admin: 거절 → 허용하지 않는 alg: none
4) 20분 뒤: 거절 → 만료됐어요
5) 결제 서버가 받음: 거절 → 받는 쪽이 달라요: orders-api
나쁜 검증기에 3)을 넣으면 role = admin
```

여기서 보이는 함정을 하나씩 정리해요.

- **`alg: none`**: 서명이 없는 토큰(Unsecured JWS)이에요. RFC 7518 §3.6은 이런 토큰을 기본으로 받으면 안 된다고 해요(MUST NOT). 3번처럼 토큰이 말하는 `alg` 값을 믿는 검증기는 내용을 마음대로 고친 토큰을 통과시켜요.
- **알고리즘을 토큰에서 고르기**: RFC 8725 §2.1은 헤더의 알고리즘 값을 RS256에서 HS256 쪽으로 바꿔치기하면, 일부 라이브러리가 RSA 공개키를 HMAC 비밀 키로 써 버린 사례를 들어요. 공개키는 누구나 가지니 누구나 토큰을 만들 수 있게 되죠. 허용할 알고리즘을 미리 정하고, 키 하나에는 알고리즘 하나만 써요(§3.1).
- **`exp` 칸과 `aud` 칸 안 보기**: 서명이 맞아도 4번(만료)과 5번(다른 서비스용)은 거절해야 해요. 같은 발급자가 여러 서비스에 토큰을 준다면 `aud` 클레임이 있어야 해요(RFC 8725 §3.9). 서버끼리 시계가 조금 다를 수 있어서 몇 분 이내의 여유(leeway)는 둬도 돼요(RFC 7519 §4.1.4).
- **내용에 비밀 넣기**: 맨 위 줄처럼 키 없이 다 읽혀요. 비밀번호, 개인 정보, 내부 사정은 넣지 마요. 내용을 숨겨야 한다면 암호화한 JWT(JWE)를 써요(RFC 7519 §12).
- **만료 전에 무르기**: 서명과 시각만 보는 서버는 "이 토큰은 취소됐어요"를 몰라요. 무르려면 `jti` 값으로 거부 목록(denylist)을 두는 식의 상태가 필요하고, 그러면 완전히 상태 없는 방식은 아니게 돼요(OWASP JWT 가이드). 그래서 수명을 짧게 두고 리프레시 토큰과 함께 써요.
- **약한 키**: HS256 키는 256비트 이상이어야 하고(RFC 7518 §3.2), 사람이 외우는 비밀번호를 그대로 키로 쓰면 안 돼요(RFC 8725 §3.5).
- **비교도 조심해요**: 서명 비교는 일정한 시간에 끝나는 방식으로 해요(RFC 7518 §3.2). 위 코드는 `hmac.compare_digest` 함수를 썼어요. 그냥 `==` 연산자로 비교하면 걸린 시간으로 몇 글자까지 맞았는지 힌트를 줄 수 있어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**HS256 (HMAC, 비밀 키 하나)**

만드는 쪽과 확인하는 쪽이 같은 비밀 키를 나눠 가져요. 구성이 간단해요. 대신 확인할 수 있는 서버는 토큰을 만들 수도 있어서, 키를 아는 곳이 늘수록 위험도 늘어요.
:::
::: col
**RS256 · ES256 (공개키 서명)**

발급 서버만 비밀키로 서명하고, 받는 쪽은 공개키로 확인만 해요. 확인하는 서버가 많아도 토큰을 만들 수 있는 곳은 하나예요.
:::
::::

RS256 방식은 SHA-256 해시를 쓰는 RSASSA-PKCS1-v1_5 서명이고 키는 2048비트 이상이어야 해요(RFC 7518 §3.3). ES256 방식은 P-256 곡선의 ECDSA에 SHA-256 해시를 써요(§3.4). 발급 서버는 공개키들을 JWK Set이라는 JSON으로 공개하는데, `keys` 배열에 키를 하나씩 담아요(RFC 7517 §5). 흔히 JWKS라고 불러요. 토큰 헤더의 `kid` 칸은 그중 어느 키로 확인할지 알려 주는 키 번호예요. 키를 바꾸는 동안 옛 키와 새 키가 함께 있을 때 쓰여요(RFC 7517 §4.5). 서명과 확인이 어떻게 짝을 이루는지는 '공개키 암호와 전자서명' 페이지에서 봐요.

세션 ID와도 견줘 볼게요. 세션 ID는 아무 뜻 없는 무작위 문자열이라, 서버가 표에서 찾아봐야 누구인지 알아요. 표에서 지우면 바로 끝나요. JWT는 내용을 들고 다녀서 표가 필요 없지만, 그만큼 무르기 어려워요. 이 차이 때문에 액세스 토큰과 리프레시 토큰을 나눠 써요.

::: fold
**JavaScript를 안다면**

Node의 `Buffer` 객체는 base64url을 바로 지원해요. 같은 재료로 만들면 Python과 똑같은 ③ 조각이 나와요. `JSON.stringify` 함수가 빈칸 없이, 넣은 순서대로 적어서 Python의 `separators=(",", ":")` 설정과 같은 바이트가 되기 때문이에요.

```javascript
import { createHash, createHmac } from "node:crypto";

const key = createHash("sha256").update("demo-secret-do-not-use").digest();
const part = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");   // = 없이 나와요
const h = part({ alg: "HS256", typ: "JWT" });
const p = part({ iss: "https://id.demo", sub: "mina", aud: "orders-api", role: "user",
                 iat: 1767225600, exp: 1767226500, jti: "t-0001" });
const s = createHmac("sha256", key).update(`${h}.${p}`).digest("base64url");
console.log(s);                                                     // Python의 ③과 같아요
console.log(Buffer.from(p, "base64url").toString());                // 키 없이 읽혀요
```

실행 결과

```text
hm3rYhKJY91cX1pZgSlJzwkEe2D3f5r-Xc_f2imcJPo
{"iss":"https://id.demo","sub":"mina","aud":"orders-api","role":"user","iat":1767225600,"exp":1767226500,"jti":"t-0001"}
```

브라우저에서 받은 JWT의 내용도 이렇게 키 없이 읽혀요. 그래서 화면 표시용으로 읽는 건 괜찮지만, 권한 판단은 반드시 서명을 확인하는 서버에서 해요.
:::

## 스스로 확인해 봐요

::: check
② 조각은 키 없이 누구나 읽어요. 그럼 서명은 무엇을 지켜 줄까요? 내 말로 설명해 보세요.

내용이 바뀌지 않았다는 것과, 키를 가진 쪽이 만들었다는 것을 지켜 줘요. 읽히지 않게 숨겨 주지는 않아요. 숨기려면 암호화(JWE)가 필요해요.
:::

::: check
누가 만료를 늦추려고 ② 조각의 `exp` 값만 1시간 뒤로 고쳐 보내면, 위 `verify` 함수는 어떤 이유로 거절할까요?

"서명이 달라요"로 거절해요. ② 조각이 바뀌면 `①.②` 문자열의 HMAC이 완전히 달라지는데, 공격자는 키가 없어서 그에 맞는 ③ 조각을 못 만들어요. 만료 검사까지 가지도 않아요.
:::

::: check
RS256 토큰을 쓰는 서비스에서, 공격자가 헤더의 alg 값을 HS256 쪽으로 바꾸고 공개키를 비밀 키 삼아 HMAC 서명을 붙여 보내요. 어떤 검증기에서 이 토큰이 통할까요?

토큰이 말하는 `alg` 값을 보고 계산 방식을 고르면서, 같은 키 바이트(공개키)를 HMAC 키로 넘기는 검증기에서 통해요(RFC 8725 §2.1). 허용 알고리즘을 RS256 하나로 정해 두면 막혀요.
:::

::: check
안 보고 다시 만들어 보기: 표준 라이브러리만으로 `sign` 함수와 `verify` 함수를 다시 써 보세요. `verify` 함수는 어떤 순서로 확인해야 할까요?

점으로 잘라 조각이 3개인지 → 헤더의 `alg` 값이 허용 목록에 있는지 → `①.②` 문자열의 HMAC을 다시 계산해 ③ 조각과 일정 시간 비교 → 그다음에야 내용을 믿고 `exp`(필요하면 `nbf`), `aud`, `iss` 클레임을 확인해요.
:::
