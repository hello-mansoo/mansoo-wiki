---
{
  "title": "해시·암호화·인코딩",
  "titleEn": "Hash · Encryption · Encoding",
  "summary": "형식만 바꾸는 인코딩, 되돌릴 수 없는 요약인 해시, 키가 있어야 여는 암호화예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["security","hash","crypto","base64"],
  "links": [
    {"to":"cs/binary-twos-complement","kind":"builds_on","reason":"Base64 인코딩은 바이트를 비트로 펼친 뒤 6비트씩 다시 끊어 글자로 바꿔요. 그래서 바이트 하나가 8비트라는 2진 표현을 먼저 알면 쉬워요."},
    {"to":"algorithms/hash-table","kind":"contrasts","reason":"해시 테이블의 해시는 칸을 고르게 나누려고 빠르기만 하면 되지만, 보안용 해시는 원문을 거꾸로 찾거나 충돌을 만들기 어려워야 해요. 이름은 같아도 바라는 성질이 달라요."},
    {"to":"algorithms/hash-collision-birthday","kind":"related","reason":"출력 길이가 정해진 해시는 언젠가 충돌해요. 생일 문제가 그 충돌이 얼마나 빨리 나오는지를 해시의 출력 비트 수로 알려 줘요."},
    {"to":"cs/authn-authz","kind":"then","reason":"로그인에서는 비밀번호를 솔트 넣은 느린 해시로 저장하고, 토큰 위조는 HMAC 서명으로 막아요. 해시·HMAC·인코딩이 인증에 그대로 쓰여요."},
    {"to":"cs/https-tls","kind":"then","reason":"TLS는 주고받는 데이터를 대칭키로 암호화하고 인증 태그로 변조를 잡아요. AES-GCM 암호화가 바로 그 모양이에요."}
  ],
  "sources": [
    {"title":"RFC 4648 The Base16, Base32, and Base64 Data Encodings, §4 Base 64 Encoding","url":"https://www.rfc-editor.org/rfc/rfc4648","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 2104 HMAC: Keyed-Hashing for Message Authentication","url":"https://www.rfc-editor.org/rfc/rfc2104","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 5116 An Interface and Algorithms for Authenticated Encryption, §2.1","url":"https://www.rfc-editor.org/rfc/rfc5116","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"OWASP Password Storage Cheat Sheet","url":"https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-21"},
    {"title":"Cryptographic Services (hashlib, hmac, secrets) — Python documentation","url":"https://docs.python.org/3/library/crypto.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Crypto — Node.js documentation","url":"https://nodejs.org/api/crypto.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

비밀번호를 Base64로 바꿔 저장하면 안전할까요? 이 질문에 "아니요"라고 바로 답하려면 세 도구를 구분해야 해요.

"글자만 통하는 길로 보낼 수 있나?", "내용이 바뀌지 않았나, 비밀번호가 맞나?", "키 가진 사람만 읽게 할 수 있나?"는 각각 **인코딩, 해시, 암호화**의 일이에요. 섞으면 사고가 나요. 비밀번호를 Base64로 "숨겨" 저장하면 누구나 되돌리고, 로그인 토큰의 가운데 부분이 암호화돼 있다고 믿으면 거기에 비밀을 넣게 돼요.

## 이름부터 알고 가요

- **인코딩(encoding)**: 같은 정보를 다른 형식으로 바꾸기예요. 키가 없고 누구나 되돌려요. **Base64** 인코딩은 바이트를 글자 64종(A–Z, a–z, 0–9, +, /)으로 나타내요(RFC 4648 §4).
- **해시 함수(cryptographic hash function)**: 어떤 길이의 입력이든 정해진 길이의 값(다이제스트, digest)으로 요약해요. 되돌릴 수 없고, 입력이 조금만 달라도 값이 완전히 달라져요. **SHA-256** 해시는 언제나 32바이트를 내요.
- **HMAC(Hash-based Message Authentication Code)**: 비밀 키와 해시로 만든 태그예요. 키를 가진 쪽만 맞는 태그를 만들 수 있어요(RFC 2104).
- **암호화(encryption)와 복호화(decryption)**: 키로 내용을 잠그고, 키로 다시 여는 일이에요. 양쪽이 같은 키를 쓰면 **대칭키 암호(symmetric-key cipher)**이고, AES가 대표예요. **AES-GCM** 방식은 변조까지 잡아 주는 인증 암호(Authenticated Encryption with Associated Data, AEAD)예요.
- **논스(nonce)**: 잠글 때마다 새로 쓰는 값이에요. 초기화 값(IV)이라고도 불러요.
- **솔트(salt)**: 비밀번호마다 덧붙이는 무작위 값이에요. 같은 비밀번호라도 저장된 해시가 달라져요.

비유하면 인코딩은 **같은 말을 다른 글자로 옮겨 적기**(점자처럼), 해시는 **지문 찍기**(지문으로 사람을 확인하지만 지문에서 사람을 만들 수는 없어요), 암호화는 **자물쇠 상자**(열쇠가 있어야 열려요)예요.

## 한 칸씩 따라가 봐요

같은 글 `hi!`(3바이트)를 세 도구에 차례로 넣어 볼게요. 그림의 숫자는 스크립트로 계산했어요. 암호화 칸의 키는 그림용 예시 값(0부터 31까지의 바이트)이라 비밀이 아니에요.

::: sketch
```json
{"caption":"같은 글 hi!를 인코딩(Base64) · 해시(SHA-256) · 암호화(AES-256-GCM)에 넣으면","kind":"frames","width":860,"height":510,"frames":[{"title":"처음","add":[{"id":"in","type":"text","x":20,"y":28,"label":"입력: hi! → 바이트 68 69 21","tone":"red","size":20},{"id":"lane0","type":"box","x":20,"y":60,"w":220,"h":76,"label":"Base64 인코딩","size":19,"tone":"gray"},{"id":"lane1","type":"box","x":20,"y":186,"w":220,"h":76,"label":"SHA-256 해시","size":19,"tone":"gray"},{"id":"lane2","type":"box","x":20,"y":312,"w":220,"h":76,"label":"AES-GCM 암호화","size":19,"tone":"gray"}],"note":"입력은 `hi!` 세 글자예요. 바이트로는 68 69 21이고, 바이트 하나가 8비트라서 모두 **24비트**예요. 이 같은 입력을 세 도구에 차례로 넣어 볼게요.","guess":{"ask":"Base64는 24비트를 몇 비트씩 끊을까요?","choices":["4비트","6비트","8비트"],"answer":["6비트"]}},{"title":"6비트씩 끊기","add":[{"id":"in","type":"text","x":20,"y":28,"label":"입력: hi! → 바이트 68 69 21","size":20},{"id":"lane0","type":"box","x":20,"y":60,"w":220,"h":76,"label":"Base64 인코딩","size":19,"tone":"blue","fill":"hachure"},{"id":"r0","type":"text","x":256,"y":68,"label":"비트 01101000 01101001 00100001","tone":"red","size":19},{"id":"r1","type":"text","x":256,"y":100,"label":"6비트씩 011010 000110 100100 100001 → 26 6 36 33","tone":"red","size":19}],"note":"Base64는 24비트를 ==6비트씩== 네 조각으로 끊어요. 6비트는 0~63 사이 값이라, 네 조각의 값(**26, 6, 36, 33**)이 나와요."},{"title":"Base64 글자","add":[{"id":"r0","type":"text","x":256,"y":68,"label":"비트 01101000 01101001 00100001","size":19},{"id":"r1","type":"text","x":256,"y":100,"label":"6비트씩 011010 000110 100100 100001 → 26 6 36 33","size":19},{"id":"r2","type":"text","x":256,"y":132,"label":"글자 aGkh · 되돌리기 aGkh → hi! (키 없이)","tone":"red","size":19}],"note":"값마다 글자표(A~Z, a~z, 0~9, +, /)에서 글자를 찾으면 결과(**aGkh**)가 나와요. 키가 없으니 누구나 이 글자를 원래 글(hi!)로 되돌려요. ==숨기는 게 아니에요==.","guess":{"ask":"SHA-256 결과는 몇 바이트일까요?","choices":["3바이트","32바이트","입력마다 달라요"],"answer":["32바이트"]}},{"title":"해시","add":[{"id":"lane0","type":"box","x":20,"y":60,"w":220,"h":76,"label":"Base64 인코딩","size":19},{"id":"lane1","type":"box","x":20,"y":186,"w":220,"h":76,"label":"SHA-256 해시","size":19,"tone":"blue","fill":"hachure"},{"id":"r2","type":"text","x":256,"y":132,"label":"글자 aGkh · 되돌리기 aGkh → hi! (키 없이)","size":19},{"id":"r3","type":"text","x":256,"y":194,"label":"hi! → c0ddd62c7717180e… (32바이트)","tone":"red","size":19}],"note":"SHA-256은 입력이 몇 글자든 **32바이트**(256비트)로 요약해요. 그림에는 앞 8바이트만 16진수로 적었어요.","guess":{"ask":"hi!를 hi?로 한 글자 바꾸면 해시는?","choices":["거의 같아요","완전히 달라져요"],"answer":["완전히 달라져요"]}},{"title":"한 글자 바꾸기","add":[{"id":"r3","type":"text","x":256,"y":194,"label":"hi! → c0ddd62c7717180e… (32바이트)","size":19},{"id":"r4","type":"text","x":256,"y":226,"label":"hi? → 5351e1e71cbf014b… (32바이트)","tone":"red","size":19},{"id":"r5","type":"text","x":256,"y":258,"label":"256비트 중 134비트가 달라요 · 되돌리기: 불가능","tone":"red","size":19}],"note":"마지막 글자만 바꾼 글(`hi?`)의 해시는 완전히 달라요. 256비트 중 **134비트**가 달라요. 해시에서 원문을 되돌리는 방법은 없어요."},{"title":"암호화","add":[{"id":"lane1","type":"box","x":20,"y":186,"w":220,"h":76,"label":"SHA-256 해시","size":19},{"id":"lane2","type":"box","x":20,"y":312,"w":220,"h":76,"label":"AES-GCM 암호화","size":19,"tone":"blue","fill":"hachure"},{"id":"r4","type":"text","x":256,"y":226,"label":"hi? → 5351e1e71cbf014b… (32바이트)","size":19},{"id":"r5","type":"text","x":256,"y":258,"label":"256비트 중 134비트가 달라요 · 되돌리기: 불가능","size":19},{"id":"r6","type":"text","x":256,"y":320,"label":"키 00 01 02 … 1f (그림용 예시, 비밀 아님)","tone":"red","size":19},{"id":"r7","type":"text","x":256,"y":352,"label":"논스 …01 → 암호문 7d bf 9e, 태그 916f90ea…","tone":"red","size":19}],"note":"암호화는 **키**와 **논스**로 잠가요. 암호문은 원문과 같은 3바이트이고, 변조를 잡는 **태그 16바이트**가 붙어요. 그림엔 태그 앞 4바이트만 적었어요.","guess":{"ask":"같은 글을 새 논스로 다시 잠그면?","choices":["같은 암호문","다른 암호문"],"answer":["다른 암호문"]}},{"title":"논스 바꾸기","add":[{"id":"r6","type":"text","x":256,"y":320,"label":"키 00 01 02 … 1f (그림용 예시, 비밀 아님)","size":19},{"id":"r7","type":"text","x":256,"y":352,"label":"논스 …01 → 암호문 7d bf 9e, 태그 916f90ea…","size":19},{"id":"r8","type":"text","x":256,"y":384,"label":"논스 …02 → 암호문 a1 18 0f, 태그 783c3212…","tone":"red","size":19}],"note":"같은 키, 같은 글이라도 ==논스를 바꾸면== 암호문과 태그가 완전히 달라져요. 그래서 같은 키로 논스를 다시 쓰면 안 돼요.","guess":{"ask":"틀린 키로 열면 어떻게 될까요?","choices":["엉뚱한 글자가 나와요","오류가 나요"],"answer":["오류가 나요"]}},{"title":"열기","add":[{"id":"r8","type":"text","x":256,"y":384,"label":"논스 …02 → 암호문 a1 18 0f, 태그 783c3212…","size":19},{"id":"r9","type":"text","x":256,"y":416,"label":"열기: 맞는 키 → hi! · 틀린 키 → 오류","tone":"red","size":19}],"note":"맞는 키로 열면 원래 글(hi!)이 나와요. 틀린 키로 열면 엉뚱한 글자 대신 **오류**가 나요. 태그가 맞지 않아서, 바뀐 걸 알아채는 거예요."},{"title":"정리","add":[{"id":"lane2","type":"box","x":20,"y":312,"w":220,"h":76,"label":"AES-GCM 암호화","size":19},{"id":"r9","type":"text","x":256,"y":416,"label":"열기: 맞는 키 → hi! · 틀린 키 → 오류","size":19},{"id":"sum","type":"text","x":20,"y":470,"label":"되돌리기: 인코딩은 누구나 · 해시는 아무도 · 암호화는 키 가진 사람만","tone":"blue","size":20}],"note":"세 도구의 차이는 **누가 되돌릴 수 있느냐**예요. 인코딩은 누구나, 해시는 아무도, 암호화는 키를 가진 사람만 되돌려요."}]}
```
:::

위 칸부터 인코딩, 해시, 암호화예요. 파란 칠은 지금 보는 도구, 빨간 글씨는 방금 생긴 값이에요.

같은 일을 Python으로 해 봤어요. Python 표준 라이브러리에는 AES 같은 암호화가 없어서, 인코딩과 해시, HMAC, 비밀번호 해시만 보여요.

```python
import base64, hashlib, hmac

msg = "hi!".encode()                                     # 글자 → 바이트 68 69 21
enc = base64.b64encode(msg)
print("인코딩", enc, "→ 되돌리기", base64.b64decode(enc))   # 키 없이 누구나 되돌려요

for m in [b"hi!", b"hi?"]:                               # 한 글자만 달라도 완전히 다른 값
    d = hashlib.sha256(m).digest()
    print("해시  ", m, d.hex()[:16], "…", len(d), "바이트")

key = b"demo-key-not-a-secret"                           # 예시 키예요. 진짜 키는 무작위로 만들어요
tag = hmac.new(key, b"amount=1000", hashlib.sha256).hexdigest()
other = hmac.new(key, b"amount=9000", hashlib.sha256).hexdigest()
print("HMAC  ", tag[:16], "… 내용을 바꿔도 같은 태그?", hmac.compare_digest(tag, other))

for salt in [b"salt-A", b"salt-B"]:                     # 실제 솔트는 os.urandom(16)처럼 무작위로
    h = hashlib.pbkdf2_hmac("sha256", b"1234", salt, 600_000)
    print("비밀번호 1234 +", salt, h.hex()[:16], "…")
```

실행 결과

```text
인코딩 b'aGkh' → 되돌리기 b'hi!'
해시   b'hi!' c0ddd62c7717180e … 32 바이트
해시   b'hi?' 5351e1e71cbf014b … 32 바이트
HMAC   5ae6b7d50ee5d982 … 내용을 바꿔도 같은 태그? False
비밀번호 1234 + b'salt-A' b5864978d9cec145 …
비밀번호 1234 + b'salt-B' 44b16a68dfd8f1c2 …
```

## 왜 이렇게 돼요?

1. **인코딩은 전달이 목적이에요.** 이메일, URL, JSON처럼 글자만 통하는 길에 바이트를 실으려고 안전한 글자 64종만 써요. 6비트는 64가지 값이라 글자 하나에 딱 맞아요.
2. **해시는 비교가 목적이에요.** 원문을 몰라도 "같은 입력이면 같은 값"만으로 변조와 비밀번호를 확인해요. 되돌릴 수 없으니 저장값이 새어도 원문이 바로 드러나지 않아요.
3. **그냥 해시는 누구나 계산해요.** 내용과 해시를 함께 바꾸면 위조가 돼요. HMAC는 키를 섞어서, 키 없는 쪽은 맞는 태그를 못 만들게 해요.
4. **솔트와 느린 해시**: 솔트가 없으면 같은 비밀번호는 같은 해시라서 미리 만든 표로 한 번에 찾혀요. OWASP는 SHA-256 같은 빠른 해시가 공격자에게 추측을 빨리 허용해서 비밀번호 저장에 맞지 않다고 해요. 대신 Argon2id, scrypt, bcrypt, PBKDF2(60만 회 이상)를 권해요.

## 이럴 땐 조심해요

- **논스 재사용 금지**: 인증 암호는 같은 키로 논스를 다시 쓰지 않는 것이 전제예요(RFC 5116 §2.1, "MUST be distinct"). 그림에서 같은 글이 논스마다 다른 암호문이 된 이유가 이거예요.
- **Python의 `hash()` 함수는 보안용이 아니에요**: 문자열 해시값이 실행할 때마다 바뀌어요. 해시 테이블용이에요.
- **Base64는 숨기지 않아요**: 로그인 토큰(JWT)의 가운데 부분도 Base64url이라 누구나 읽어요.
- **비교는 상수 시간으로**: `==` 비교는 틀린 곳에서 일찍 멈춰서 시간 차이가 생길 수 있어요. 그래서 `hmac.compare_digest` 함수를 써요.

::: fold
**JavaScript를 안다면**

Node.js의 `crypto` 모듈에는 AES가 있어요. 키와 논스가 매번 무작위라 성질만 출력했어요. 브라우저의 `btoa()` 함수는 글자 하나를 1바이트로 보기 때문에, 한글은 먼저 UTF-8 바이트로 바꿔야 해요.

```js
const crypto = require("node:crypto");

function encrypt(key, text) {
  const iv = crypto.randomBytes(12);                     // 매번 새로 뽑는 값(nonce)
  const c = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ct = Buffer.concat([c.update(text, "utf8"), c.final()]);
  return { iv, ct, tag: c.getAuthTag() };
}
function decrypt(key, { iv, ct, tag }) {
  const d = crypto.createDecipheriv("aes-256-gcm", key, iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(ct), d.final()]).toString("utf8");
}

const key = crypto.randomBytes(32);                      // 256비트 비밀 키
const box1 = encrypt(key, "hi!"), box2 = encrypt(key, "hi!");
console.log("암호문", box1.ct.length, "바이트 · 태그", box1.tag.length, "바이트");
console.log("같은 글을 두 번 잠그면 같은 암호문?", box1.ct.equals(box2.ct));
console.log("맞는 키로 열기:", decrypt(key, box1));
try {
  decrypt(crypto.randomBytes(32), box1);
} catch (e) {
  console.log("틀린 키로 열기:", e.message);
}
console.log("btoa('hi!') =", btoa("hi!"));
try {
  btoa("한");
} catch (e) {
  console.log("btoa('한') →", e.name);
}
```

실행 결과

```text
암호문 3 바이트 · 태그 16 바이트
같은 글을 두 번 잠그면 같은 암호문? false
맞는 키로 열기: hi!
틀린 키로 열기: Unsupported state or unable to authenticate data
btoa('hi!') = aGkh
btoa('한') → InvalidCharacterError
```
:::

## 스스로 확인해 봐요

::: check
`hi!` 글자의 Base64 결과가 왜 정확히 네 글자일까요?

3바이트는 24비트예요. 6비트씩 끊으면 네 조각이고, 조각 하나가 글자 하나예요.
:::

::: check
SHA-256만 붙여 보낸 메시지는 왜 위조를 막지 못하고, HMAC는 왜 막을까요?

공격자가 내용을 바꾼 뒤 SHA-256을 새로 계산해 붙이면 그만이에요. HMAC는 비밀 키가 있어야 계산되니까, 키 없는 공격자는 맞는 태그를 만들 수 없어요.
:::

::: check
안 보고 "비밀번호 저장과 확인" 순서를 말해 보세요.

가입 때 무작위 솔트를 만들고, 솔트와 비밀번호로 느린 해시를 계산해 둘 다 저장해요. 로그인 때는 저장된 솔트로 같은 계산을 해서 저장값과 상수 시간으로 비교해요.
:::
