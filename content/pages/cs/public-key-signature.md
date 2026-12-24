---
{
  "title": "공개키 암호와 전자서명",
  "titleEn": "Public-Key Cryptography and Digital Signatures",
  "summary": "공개키로 잠근 건 비밀키로만 열려요. 서명은 비밀키로 찍고 누구나 공개키로 확인해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["security","crypto","rsa","signature","hmac"],
  "links": [
    {"to":"cs/hash-encrypt-encode","kind":"builds_on","reason":"전자서명은 메시지를 해시로 줄인 값에 찍고, HMAC은 해시에 비밀 열쇠를 섞은 값이에요. 해시와 암호화의 차이를 먼저 알면 공개키 서명이 무엇을 지키고 무엇을 안 지키는지 읽혀요."},
    {"to":"cs/jwt","kind":"then","reason":"JWT 토큰 끝에는 HMAC 값이나 전자서명이 붙어요. 공개키 서명과 HMAC의 차이를 알면 JWT를 누가 만들 수 있고 누가 검사할 수 있는지가 보여요."},
    {"to":"cs/https-tls","kind":"then","reason":"TLS 인증서는 '이 도메인의 공개키'에 인증 기관이 전자서명한 문서예요. 공개키와 서명 검증을 알고 나면 HTTPS가 서버를 어떻게 확인하는지 따라갈 수 있어요."},
    {"to":"algorithms/hash-collision-birthday","kind":"related","reason":"전자서명은 메시지 대신 해시에 찍어서, 해시가 같은 다른 메시지를 찾으면 같은 서명이 통과해요. 생일 문제가 서명용 해시의 출력이 왜 길어야 하는지 알려 줘요."},
    {"to":"python/arbitrary-precision-int","kind":"related","reason":"RSA는 수백 자리 정수의 거듭제곱과 나머지를 계산해요. 파이썬 정수는 자리 수 제한 없이 자라서 pow 함수 하나로 장난감 RSA도 큰 수의 RSA 계산도 그대로 할 수 있어요."}
  ],
  "sources": [
    {"title":"RFC 8017 PKCS #1: RSA Cryptography Specifications Version 2.2 — §3.1–3.2 keys, §5.1–5.2 primitives, §6 schemes, §7.1, §8 signature schemes","url":"https://www.rfc-editor.org/rfc/rfc8017","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"FIPS 186-5 Digital Signature Standard (DSS) — Abstract, Explanation, §3 General Discussion, §3.2, §3.3, §5.1–5.2, Appendix A.1.1","url":"https://csrc.nist.gov/pubs/fips/186-5/final","publisher":"NIST","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 2104 HMAC: Keyed-Hashing for Message Authentication — §1, §2, §3","url":"https://www.rfc-editor.org/rfc/rfc2104","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 5280 Internet X.509 Public Key Infrastructure Certificate and CRL Profile — §3.1, §4.1.1.3","url":"https://www.rfc-editor.org/rfc/rfc5280","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"hmac — Keyed-Hashing for Message Authentication, Python documentation (compare_digest)","url":"https://docs.python.org/3/library/hmac.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Built-in Functions — pow(base, exp, mod), Python documentation","url":"https://docs.python.org/3/library/functions.html#pow","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

처음 접속한 쇼핑몰 서버와 카드 번호를 비밀로 주고받으려면 어떻게 해야 할까요? 그리고 "1만 원 보내 주세요"라는 메시지가 정말 내 친구가 보낸 것인지는 어떻게 알까요?

가장 단순한 방법은 **같은 열쇠 하나로 잠그고 여는** 암호예요. 그런데 이 방법은 둘이 열쇠를 미리 나눠 가져야 해요. 그 열쇠를 보낼 안전한 길이 있다면 애초에 암호가 필요 없겠죠? 사람이 많아지면 더 힘들어요. 짝마다 다른 열쇠를 쓰면 10명은 45개, 1,000명은 499,500개가 필요해요(n명이면 n × (n − 1) ÷ 2개).

공개키 암호는 사람마다 **열쇠 한 쌍**만 있으면 돼요. 1,000명이면 1,000쌍이에요. 같은 한 쌍으로 "누가 보냈는지"를 증명하는 **전자서명**도 만들 수 있어요. 다음에 볼 JWT 토큰과 HTTPS 인증서가 이 위에 서 있어요.

## 이름부터 알고 가요

- **대칭키 암호(symmetric-key cryptography)**: 잠그는 열쇠와 여는 열쇠가 같은 암호예요.
- **공개키 암호(public-key cryptography)**: 서로 다른 열쇠 두 개를 한 쌍(key pair)으로 쓰는 암호예요. 비대칭 암호(asymmetric cryptography)라고도 해요.
- **공개키(public key)와 비밀키(private key)**: 한 쌍의 두 열쇠예요. 공개키는 누구에게 보여 줘도 되고, 비밀키는 주인만 가져요. 개인키라고도 불러요. FIPS 186-5는 "공개키는 누구나 알아도 되지만 비밀키는 반드시 비밀로 지켜야 한다"고 적어요.
- **암호화(encryption)와 복호화(decryption)**: 공개키로 잠그고(암호화), 짝이 되는 비밀키로 열어요(복호화).
- **전자서명(digital signature)**: 비밀키로 만들고 공개키로 확인하는 값이에요. FIPS 186-5는 전자서명이 "데이터의 무단 변경을 잡아내고 서명한 사람의 신원을 확인하는 데 쓰인다"고 해요. 확인하는 일을 **검증(verification)**이라고 해요.
- **메시지 다이제스트(message digest)**: 해시 함수로 메시지를 고정된 길이로 줄인 값이에요. FIPS 186-5 §3.2는 RSA 서명을 만들기 전에 먼저 이 다이제스트를 만든다고 해요.
- **HMAC(Hash-based Message Authentication Code)**: 두 사람이 나눠 가진 비밀 열쇠와 해시 함수로 만드는 검사값이에요(RFC 2104).
- **인증서(certificate)**: "이 공개키의 주인은 누구"라고 적은 문서에, 이미 믿는 기관이 서명한 거예요. RFC 5280 §3.1은 인증서가 공개키와 그 주인을 묶고, 믿을 수 있는 인증 기관(Certificate Authority, CA)이 서명해서 그 묶음을 보증한다고 해요.

계산에 쓰는 말도 셋 있어요.

- **거듭제곱**: 같은 수를 여러 번 곱하는 거예요. 9³은 9 × 9 × 9 = 729예요.
- **나머지 연산(modulo, mod)**: 나눈 뒤 남는 수만 보는 거예요. 729를 55로 나누면 55 × 13 = 715이고 14가 남아서, "729 mod 55 = 14"라고 써요.
- **최소공배수(least common multiple, LCM)**: 두 수의 공배수 가운데 가장 작은 수예요. 4와 10의 최소공배수는 20이에요.

비유하면 공개키는 **열린 자물쇠**예요. 나는 열린 자물쇠를 잔뜩 만들어 누구에게나 나눠 줘요. 누구든 상자에 물건을 넣고 자물쇠를 철컥 채울 수 있지만, 여는 열쇠(비밀키)는 나만 가졌어요. 전자서명은 **밀랍 도장**이에요. 내 도장은 나만 찍을 수 있고, 찍힌 모양은 누구나 도장 견본(공개키)과 맞춰 볼 수 있어요. 비유가 어긋나는 곳도 있어요. 진짜 밀랍 도장은 늘 같은 모양이지만, 전자서명은 **메시지 내용에 따라 값이 달라져요**. 그래서 서명을 떼어 다른 메시지에 붙일 수 없어요.

## 처음엔 이렇게 생겼어요

공개키 방식 가운데 RSA(RFC 8017, PKCS #1)를 아주 작은 수로 만들어 볼게요. **이건 원리를 보려는 장난감이에요.** 실제로는 절대 이렇게 쓰지 않아요.

| 값 | 어떻게 만드나 | 누가 알아요? |
|---|---|---|
| 소수 p = 5, q = 11 | 아무 소수 두 개 | 나만 |
| 모듈러스 n = 55 | 5 × 11 | 모두 (공개키) |
| λ(n) = 20 | 4(= p − 1)와 10(= q − 1)의 최소공배수 | 나만 |
| 공개 지수 e = 3 | 20과 공약수가 1뿐인 수 | 모두 (공개키) |
| 비밀 지수 d = 7 | 3 × 7 = 21을 20으로 나눈 나머지가 1 | 나만 (비밀키) |

이 조건은 RFC 8017 §3.1–3.2에 있어요. 공개 지수는 3 이상 n − 1 이하이고 λ(n)과 공약수가 1뿐이어야 하고, 비밀 지수는 "e × d를 λ(n)으로 나눈 나머지가 1"이어야 해요. λ(n)은 람다라고 읽어요.

할 일은 두 가지예요.

1. 친구가 숫자 하나(**9**)를 나에게 비밀로 보내요.
2. 내가 메시지 하나(`send 10000`, 1만 원 보내기)에 서명해서 보내요.

실제 표준은 훨씬 커요. FIPS 186-5 §5.1은 서명용 RSA 모듈러스(n)의 길이를 **2048비트 이상**으로 정하고, 부록 A.1.1은 공개 지수를 2¹⁶보다 크고 2²⁵⁶보다 작은 홀수로 정해요. 2048비트 수는 십진수로 617자리예요.

## 한 칸씩 따라가 봐요

규칙은 네 줄이에요. RFC 8017 §5.1–5.2의 기본 연산과 같아요.

- 잠그기: 메시지 수를 공개 지수(3)만큼 거듭제곱하고 55로 나눈 나머지를 보내요.
- 열기: 받은 수를 비밀 지수(7)만큼 거듭제곱하고 55로 나눈 나머지를 봐요.
- 서명: 메시지의 해시를 비밀 지수(7)만큼 거듭제곱하고 55로 나눈 나머지가 서명이에요.
- 확인: 서명을 공개 지수(3)만큼 거듭제곱하고 55로 나눈 나머지가 메시지의 해시와 같으면 통과예요.

::: sketch
```json
{"caption": "장난감 RSA(n = 55): 공개키로 잠그고 비밀키로 열기, 비밀키로 서명하고 누구나 공개키로 확인하기", "kind": "frames", "width": 960, "height": 470, "frames": [{"title": "열쇠 한 쌍 만들기", "add": [{"id": "me", "type": "text", "x": 24, "y": 44, "label": "나", "size": 26}, {"id": "you", "type": "text", "x": 640, "y": 44, "label": "친구 · 누구나", "size": 24}, {"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "비밀키 d = 7", "size": 20}, {"id": "pubB", "type": "box", "x": 700, "y": 96, "w": 120, "h": 70, "label": "55, 3", "tone": "blue", "fill": "solid", "size": 22}, {"id": "pubL", "type": "line", "x": 722, "y": 96, "x2": 722, "y2": 62, "tone": "blue"}, {"id": "pubT", "type": "line", "x": 722, "y": 62, "x2": 798, "y2": 62, "tone": "blue"}, {"id": "pubR", "type": "line", "x": 798, "y": 62, "x2": 798, "y2": 78, "tone": "blue"}, {"id": "pubLabel", "type": "text", "x": 640, "y": 204, "label": "공개키 n = 55, e = 3", "tone": "blue", "size": 20}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "p = 5, q = 11 (비밀) → n = 5 × 11 = 55", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "λ = 4와 10의 최소공배수 = 20", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "e = 3, d = 7 → 3 × 7 = 21 = 20 + 1", "tone": "red", "size": 22}], "note": "아주 작은 소수 두 개(5와 11)로 열쇠 한 쌍을 만들어요. 곱한 수 55와 지수 3은 **공개키**, 지수 7은 **비밀키**예요. 3 × 7 = 21이 20으로 나눈 나머지가 ==1==이 되게 고른 거예요. 열린 자물쇠(공개키)는 누구에게나 나눠 줘요.", "guess": {"ask": "친구가 9를 공개키로 잠그면? (9³을 55로 나눈 나머지)", "choices": ["9", "14", "27"], "answer": ["14"]}}, {"title": "공개키로 잠그기", "add": [{"id": "midB", "type": "box", "x": 420, "y": 100, "w": 120, "h": 70, "label": "14", "tone": "red", "fill": "solid", "size": 22}, {"id": "midL", "type": "line", "x": 442, "y": 100, "x2": 442, "y2": 66, "tone": "red"}, {"id": "midT", "type": "line", "x": 442, "y": 66, "x2": 518, "y2": 66, "tone": "red"}, {"id": "midR", "type": "line", "x": 518, "y": 66, "x2": 518, "y2": 100, "tone": "red"}, {"id": "arr", "type": "arrow", "x": 690, "y": 140, "x2": 556, "y2": 140, "tone": "red"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "9³ = 9 × 9 × 9 = 729", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "729 = 55 × 13 + 14 → 나머지 14", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "밖에서 보이는 건 14뿐이에요", "tone": "red", "size": 22}], "note": "친구가 숫자 9를 공개키로 잠가요. 9를 세제곱하면 729, 이걸 55로 나눈 나머지는 ==14==예요. 자물쇠를 철컥 닫은 셈이에요. 공개키를 가진 사람은 누구나 잠글 수 있지만, 14를 보고 9를 되돌리는 건 공개키로는 안 돼요.", "guess": {"ask": "14를 비밀키로 열면? (14⁷을 55로 나눈 나머지)", "choices": ["9", "14", "55"], "answer": ["9"]}}, {"title": "비밀키로 열기", "add": [{"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20, "tone": "red"}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118, "tone": "red"}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136, "tone": "red"}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136, "tone": "red"}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "비밀키 d = 7", "tone": "red", "size": 20}, {"id": "pubB", "type": "box", "x": 700, "y": 96, "w": 120, "h": 70, "label": "55, 3", "size": 22}, {"id": "pubL", "type": "line", "x": 722, "y": 96, "x2": 722, "y2": 62}, {"id": "pubT", "type": "line", "x": 722, "y": 62, "x2": 798, "y2": 62}, {"id": "pubR", "type": "line", "x": 798, "y": 62, "x2": 798, "y2": 78}, {"id": "pubLabel", "type": "text", "x": 640, "y": 204, "label": "공개키 n = 55, e = 3", "size": 20}, {"id": "midB", "type": "box", "x": 420, "y": 100, "w": 120, "h": 70, "label": "9", "tone": "blue", "fill": "solid", "size": 22}, {"id": "midL", "type": "line", "x": 442, "y": 100, "x2": 442, "y2": 66, "tone": "blue"}, {"id": "midT", "type": "line", "x": 442, "y": 66, "x2": 518, "y2": 66, "tone": "blue"}, {"id": "midR", "type": "line", "x": 518, "y": 66, "x2": 518, "y2": 82, "tone": "blue"}, {"id": "arr", "type": "arrow", "x": 410, "y": 140, "x2": 230, "y2": 140, "tone": "blue"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "14⁷ = 105,413,504", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "105,413,504 = 55 × 1,916,609 + 9 → 9", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "비밀키 7가 있어야 9이 나와요", "tone": "blue", "size": 22}], "note": "나는 비밀키로 열어요. 14를 일곱제곱한 수를 55로 나눈 나머지가 ==9==예요. 처음 숫자가 돌아왔어요. 이 일곱(비밀키)을 아는 사람은 나뿐이에요."}, {"title": "메시지를 해시로", "remove": ["midB", "midL", "midT", "midR", "arr"], "add": [{"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "비밀키 d = 7", "size": 20}, {"id": "msg", "type": "box", "x": 340, "y": 92, "w": 220, "h": 60, "label": "send 10000", "tone": "red", "size": 22}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "메시지 \"send 10000\"", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "SHA-256 = 81ff1afa4fded04c…", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "이 수를 55로 나눈 나머지 = 24 (장난감 해시)", "tone": "red", "size": 22}], "note": "이번엔 방향을 바꿔 **서명**해요. 먼저 메시지(`send 10000`)를 SHA-256 해시로 줄이고, 장난감이라 55보다 작게 나머지(==24==)만 남겨요. 실제 서명도 메시지 대신 해시에 서명해요.", "guess": {"ask": "해시 24에 비밀키로 서명하면? (24⁷을 55로 나눈 나머지)", "choices": ["7", "24", "29"], "answer": ["29"]}}, {"title": "비밀키로 서명", "add": [{"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20, "tone": "red"}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118, "tone": "red"}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136, "tone": "red"}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136, "tone": "red"}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "비밀키 d = 7", "tone": "red", "size": 20}, {"id": "msg", "type": "box", "x": 340, "y": 92, "w": 220, "h": 60, "label": "send 10000", "size": 22}, {"id": "seal", "type": "circle", "x": 450, "y": 206, "r": 34, "label": "29", "tone": "red", "fill": "solid"}, {"id": "arr", "type": "arrow", "x": 206, "y": 132, "x2": 410, "y2": 196, "tone": "red"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "24⁷ = 4,586,471,424", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "4,586,471,424 = 55 × 83,390,389 + 29 → 서명 29", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "메시지와 서명(29)을 함께 보내요", "tone": "red", "size": 22}], "note": "해시 24를 **비밀키(7)**로 일곱제곱하고 55로 나눈 나머지가 ==29==예요. 이게 서명, 곧 밀랍 도장이에요. 비밀키가 없으면 이 도장을 만들 수 없어요.", "guess": {"ask": "공개키로 확인하면? (29³을 55로 나눈 나머지)", "choices": ["3", "24", "29"], "answer": ["24"]}}, {"title": "공개키로 확인", "add": [{"id": "kBow", "type": "circle", "x": 62, "y": 118, "r": 20}, {"id": "kShaft", "type": "line", "x": 82, "y": 118, "x2": 196, "y2": 118}, {"id": "kT1", "type": "line", "x": 166, "y": 118, "x2": 166, "y2": 136}, {"id": "kT2", "type": "line", "x": 186, "y": 118, "x2": 186, "y2": 136}, {"id": "privLabel", "type": "text", "x": 24, "y": 176, "label": "비밀키 d = 7", "size": 20}, {"id": "pubB", "type": "box", "x": 700, "y": 96, "w": 120, "h": 70, "label": "55, 3", "tone": "blue", "fill": "solid", "size": 22}, {"id": "pubL", "type": "line", "x": 722, "y": 96, "x2": 722, "y2": 62, "tone": "blue"}, {"id": "pubT", "type": "line", "x": 722, "y": 62, "x2": 798, "y2": 62, "tone": "blue"}, {"id": "pubR", "type": "line", "x": 798, "y": 62, "x2": 798, "y2": 78, "tone": "blue"}, {"id": "pubLabel", "type": "text", "x": 640, "y": 204, "label": "공개키 n = 55, e = 3", "tone": "blue", "size": 20}, {"id": "seal", "type": "circle", "x": 450, "y": 206, "r": 34, "label": "29", "tone": "blue", "fill": "solid"}, {"id": "arr", "type": "arrow", "x": 696, "y": 156, "x2": 490, "y2": 202, "tone": "blue"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "29³ = 24,389 = 55 × 443 + 24 → 24", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "받은 메시지의 해시도 24", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "24 = 24 → 통과 ✓", "tone": "blue", "size": 22}], "note": "받은 사람은 누구든 **공개키(3)**로 확인해요. 29를 세제곱해 55로 나눈 나머지가 24이고, 받은 메시지를 직접 해시한 값도 24예요. 둘이 ==같으니== 통과예요.", "guess": {"ask": "누가 10000을 90000으로 바꾸면 확인은?", "choices": ["통과", "실패"], "answer": ["실패"]}}, {"title": "내용 바꿔치기", "remove": ["arr"], "add": [{"id": "pubB", "type": "box", "x": 700, "y": 96, "w": 120, "h": 70, "label": "55, 3", "size": 22}, {"id": "pubL", "type": "line", "x": 722, "y": 96, "x2": 722, "y2": 62}, {"id": "pubT", "type": "line", "x": 722, "y": 62, "x2": 798, "y2": 62}, {"id": "pubR", "type": "line", "x": 798, "y": 62, "x2": 798, "y2": 78}, {"id": "pubLabel", "type": "text", "x": 640, "y": 204, "label": "공개키 n = 55, e = 3", "size": 20}, {"id": "msg", "type": "box", "x": 340, "y": 92, "w": 220, "h": 60, "label": "send 90000", "tone": "red", "size": 22}, {"id": "seal", "type": "circle", "x": 450, "y": 206, "r": 34, "label": "29", "tone": "gray", "fill": "solid"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "\"send 90000\"의 해시 = 39", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "29³을 55로 나눈 나머지 = 24 (도장은 그대로)", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "39 ≠ 24 → 실패 ✗", "tone": "red", "size": 22}], "note": "누가 중간에 메시지를 바꿔 금액이 9만 원이 됐어요(`send 90000`). 이 메시지를 해시하면 **39** 값이 나와요. 그런데 도장(29)을 공개키로 풀면 여전히 24가 나와요. 39와 24가 달라서 ==실패==예요. 39에 맞는 도장을 새로 만들려면 비밀키가 필요해요."}, {"title": "서명이 알려 주는 것", "add": [{"id": "msg", "type": "box", "x": 340, "y": 92, "w": 220, "h": 60, "label": "send 10000", "size": 22}, {"id": "seal", "type": "circle", "x": 450, "y": 206, "r": 34, "label": "29", "tone": "red", "fill": "solid"}, {"id": "c0", "type": "text", "x": 24, "y": 300, "label": "✓ 내용이 안 바뀌었어요 (무결성)", "tone": "blue", "size": 22}, {"id": "c1", "type": "text", "x": 24, "y": 344, "label": "✓ 비밀키 주인이 찍었어요 (누가)", "tone": "blue", "size": 22}, {"id": "c2", "type": "text", "x": 24, "y": 388, "label": "✗ 내용을 숨기지는 않아요 (누구나 읽어요)", "tone": "red", "size": 22}], "note": "정리해요. 서명이 통과하면 ==내용이 그대로==이고 ==비밀키 주인이 찍었다==는 걸 알 수 있어요. 하지만 메시지(`send 10000`)는 처음부터 누구나 읽을 수 있었어요. 서명은 내용을 **숨기지 않아요**."}]}
```
:::

왼쪽은 비밀키를 가진 나, 오른쪽은 공개키를 가진 친구와 누구나예요. 빨간 줄은 방금 한 계산, 파란 줄은 확인해서 맞은 결과예요. 장면 (d)부터는 서명이라서 열쇠를 쓰는 쪽이 바뀌어요.

같은 계산을 파이썬으로 해 볼게요. `pow(밑, 지수, 나머지)` 함수는 거듭제곱의 나머지를 빠르게 구하고, 지수에 −1을 주면 "곱해서 나머지 1이 되는 수"를 찾아 줘요(파이썬 3.8부터).

```python
import hashlib
from math import gcd

# 장난감 RSA예요. 실제로는 절대 이렇게 쓰지 않아요.
p, q = 5, 11                                   # 비밀 소수 두 개
n = p * q                                      # 55: 공개
lam = (p - 1) * (q - 1) // gcd(p - 1, q - 1)   # λ(n) = 4와 10의 최소공배수 = 20: 비밀
e = 3                                          # 공개 지수
d = pow(e, -1, lam)                            # e × d를 λ로 나눈 나머지가 1인 수: 비밀
print("public:", (n, e), "private:", d)

c = pow(9, e, n)                               # 공개키로 잠그기
print("lock 9 ->", c, "| open", c, "->", pow(c, d, n))

def toy_hash(text):                            # SHA-256 값을 n으로 나눈 나머지 (장난감 해시)
    return int(hashlib.sha256(text.encode()).hexdigest(), 16) % n

s = pow(toy_hash("send 10000"), d, n)          # 비밀키로 서명
print("hash", toy_hash("send 10000"), "-> signature", s)

for got in ("send 10000", "send 90000"):       # 누구나 공개키로 확인
    print(got, "| hash", toy_hash(got), "| s^e mod n", pow(s, e, n), "| ok", pow(s, e, n) == toy_hash(got))
```

실행 결과

```text
public: (55, 3) private: 7
lock 9 -> 14 | open 14 -> 9
hash 24 -> signature 29
send 10000 | hash 24 | s^e mod n 24 | ok True
send 90000 | hash 39 | s^e mod n 24 | ok False
```

출력의 `s^e mod n` 부분은 "서명을 공개 지수만큼 거듭제곱하고 n으로 나눈 나머지"를 줄여 쓴 이름이에요.

## 왜 이렇게 돼요?

1. 두 지수를 곱하면 3 × 7 = 21 = 20 + 1이에요. 20(λ)의 배수보다 딱 1 커요.
2. λ(n)은 "55와 공약수가 1뿐인 수는 20번 곱하면 55로 나눈 나머지가 1이 된다"는 수예요. 그러니 21번 곱하면 1 × 원래 수, 곧 **원래 수로 돌아와요**. 55의 약수(5, 11)의 배수까지 포함해 0~54 모두 그래요.
3. 잠갔다 여는 건 3제곱한 뒤 다시 7제곱, 곧 21제곱이에요. 서명했다 확인하는 건 7제곱한 뒤 3제곱, 역시 21제곱이에요. 곱하는 순서만 달라서 **둘 다 처음 수로 돌아와요**.
4. 비밀 지수(7)를 구하려면 λ(n), 곧 p와 q를 알아야 해요. 공개키에는 n = 55만 있어요. 그래서 FIPS 186-5 §5.1은 p, q, d를 비밀로 지키라고 해요. RFC 8017은 "n으로 나눈 나머지 세계에서 e제곱근을 구하는 게 사실상 불가능하다"는 가정 위에서 안전성을 설명해요.

```python
n, e, d, lam = 55, 3, 7, 20
print(e * d, (e * d) % lam)                              # 21을 20으로 나누면 나머지 1
print(all(pow(m, lam, n) == 1 for m in range(1, n) if m % 5 and m % 11))  # 5, 11의 배수가 아닌 m
print(all(pow(m, e * d, n) == m for m in range(n)))      # 0~54 모두 제자리로 돌아와요
print(pow(pow(9, e, n), d, n), pow(pow(24, d, n), e, n)) # 잠갔다 열기, 서명했다 확인하기
```

실행 결과

```text
21 1
True
True
9 24
```

::: why
같은 "21제곱하면 제자리" 성질을 두 방향으로 써요. 공개 지수를 먼저 쓰면 아무나 잠그고 주인만 여는 암호화가 되고, 비밀 지수를 먼저 쓰면 주인만 만들고 아무나 확인하는 서명이 돼요.
:::

## 이럴 땐 조심해요

- **장난감 크기는 바로 깨져요**: 55는 2부터 나눠 보면 금방 5 × 11로 쪼개지고, 그러면 비밀 지수 7이 나와요. 엿들은 암호문 14도 0~54를 다 잠가 보면 9라는 게 보여요. 장난감 해시는 값이 55가지뿐이라 `send 10064` 메시지도 해시가 24여서 서명 29가 그대로 통과해요.

```python
import hashlib
from math import gcd

n, e = 55, 3                                    # 공격자는 공개키만 알아요
p = next(k for k in range(2, n) if n % k == 0)  # 55를 나누는 수를 2부터 찾아요
q = n // p
print("factors", p, q, "-> private d", pow(e, -1, (p - 1) * (q - 1) // gcd(p - 1, q - 1)))

c = 14                                          # 엿들은 암호문
print("guess m", [m for m in range(n) if pow(m, e, n) == c])   # 후보를 모두 잠가 보면 보여요

def toy_hash(text):
    return int(hashlib.sha256(text.encode()).hexdigest(), 16) % n

fake = next(f"send {k}" for k in range(10001, 100000) if toy_hash(f"send {k}") == 24)
print("same toy hash", fake, toy_hash(fake))    # 서명 29가 이 메시지에도 통과해요

print("2048-bit n has", len(str(2 ** 2047)), "to", len(str(2 ** 2048 - 1)), "digits")
```

실행 결과

```text
factors 5 11 -> private d 7
guess m [9]
same toy hash send 10064 24
2048-bit n has 617 to 617 digits
```

- **교과서 RSA를 그대로 쓰지 않아요**: 덧붙임 없이 거듭제곱만 하면 같은 메시지는 늘 같은 암호문이 돼서, 위처럼 후보를 잠가 보는 것만으로 내용을 맞힐 수 있어요. RFC 8017 §5는 기본 연산이 "방식(scheme) 없이 혼자서는 안전을 주도록 만든 게 아니다"라고 해요. 실제로는 암호화에 RSAES-OAEP(§7.1), 서명에 해시와 덧붙임을 정한 RSASSA-PSS(§8.1) 같은 방식을 써요.
- **서명은 비밀을 지키지 않아요**: 서명된 메시지(`send 10000`)는 누구나 읽어요. 내용도 숨겨야 하면 암호화를 따로 해요.
- **한 열쇠 쌍은 한 가지 일에만**: RFC 8017 §6은 한 RSA 열쇠 쌍을 한 가지 방식에만 쓰는 게 좋다고 하고, FIPS 186-5 §5.1은 서명용 열쇠 쌍을 다른 목적에 쓰면 안 된다고 해요.
- **그 공개키가 정말 그 사람 것일까요?**: 가짜 공개키를 받으면 가짜 서명도 통과해요. 그래서 인증서로 "이 공개키의 주인은 누구"를 믿을 만한 기관이 보증해요. 인증서는 결국 **이미 믿는 누군가가 서명한 공개키**예요. HTTPS가 이걸 어떻게 쓰는지는 HTTPS와 TLS 페이지에서 이어져요.
- **확인 실패는 이유를 말해 주지 않아요**: FIPS 186-5 §3.3은 검증이 실패하면 데이터가 맞는지 틀린지 결론 낼 수 없고, 그 공개키로는 서명을 확인할 수 없다는 것만 안다고 해요. 메시지가 바뀌었을 수도, 공개키가 틀렸을 수도 있어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**HMAC (같은 비밀 열쇠 하나)**

A와 B가 같은 열쇠를 나눠 가져요. 검사할 수 있는 사람은 열쇠를 가진 A와 B뿐이고, **검사할 수 있는 사람이면 누구나 새 값을 만들 수도** 있어요. 그래서 "A가 보냈다"를 제3자에게 증명하지는 못해요. 빠르고 간단해요.
:::
::: col
**전자서명 (열쇠 한 쌍)**

비밀키는 서명한 사람만 가져요. 공개키만 있으면 **누구나 확인**할 수 있지만, 공개키로는 새 서명을 만들 수 없어요. 그래서 FIPS 186-5는 받은 사람이 서명을 "제3자에게 증거로" 쓸 수 있다고 해요. 이걸 부인 방지(non-repudiation)라고 불러요.
:::
::::

HMAC은 RFC 2104 §2가 정한 대로 열쇠를 섞어 해시를 두 번 해요(안쪽 한 번, 바깥쪽 한 번). 파이썬 `hmac` 모듈로 해 볼게요. 받은 값과 비교할 때는 `==` 연산자 대신 `hmac.compare_digest()` 함수를 써요. 파이썬 문서는 이 함수가 내용에 따라 일찍 끝나지 않게 만들어져 시간 차로 정답을 알아내는 공격(timing attack)을 줄인다고 설명해요.

```python
import hashlib
import hmac

key = b"shared-secret-between-A-and-B"          # A와 B가 둘 다 가진 열쇠
tag = hmac.new(key, b"send 10000", hashlib.sha256).hexdigest()
print(tag[:16], len(tag) * 4, "bits")

def check(message, received_tag):                # B가 하는 검사
    expected = hmac.new(key, message, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, received_tag)

print(check(b"send 10000", tag), check(b"send 90000", tag))
forged = hmac.new(key, b"send 90000", hashlib.sha256).hexdigest()   # 열쇠를 가진 B도 만들 수 있어요
print(check(b"send 90000", forged))
```

실행 결과

```text
a3216b510d7175bf 256 bits
True False
True
```

마지막 줄이 핵심이에요. 열쇠를 가진 B가 만든 `send 90000` 값도 검사를 통과해요. 그러니 이 값만 보고는 A와 B 가운데 누가 만들었는지 가릴 수 없어요.

| | 공개키로 잠그기(암호화) | 비밀키로 서명 | 해시만 붙이기 |
|---|---|---|---|
| 누가 만들어요? | 공개키를 가진 누구나 | 비밀키 주인만 | 누구나 |
| 누가 풀거나 확인해요? | 비밀키 주인만 | 공개키를 가진 누구나 | 누구나 |
| 지켜 주는 것 | 내용을 숨겨요(기밀성) | 안 바뀜 + 누가 | 실수로 깨진 것만 |

해시만 붙이면 공격자가 메시지를 바꾸고 해시도 새로 계산해서 붙이면 그만이에요. 열쇠가 섞여야(HMAC) 또는 비밀키로 찍어야(서명) "누가"가 생겨요.

::: fold
**JavaScript를 안다면**

Node.js의 `crypto` 모듈에도 같은 도구가 있어요. 아래는 RSA 대신 Ed25519라는 서명 방식으로 열쇠 쌍을 만들고 서명과 확인을 해 봐요. 열쇠는 실행할 때마다 새로 만들어져서 서명 값은 매번 달라지니, 길이와 확인 결과만 출력해요. HMAC 값은 파이썬과 같아요.

```javascript
const crypto = require("node:crypto");

const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
const msg = Buffer.from("send 10000");
const sig = crypto.sign(null, msg, privateKey);
console.log(sig.length, crypto.verify(null, msg, publicKey, sig), crypto.verify(null, Buffer.from("send 90000"), publicKey, sig));

const tag = crypto.createHmac("sha256", "shared-secret-between-A-and-B").update("send 10000").digest("hex");
console.log(tag.slice(0, 16));
```

실행 결과

```text
64 true false
a3216b510d7175bf
```
:::

## 스스로 확인해 봐요

::: check
서버와 고객이 같은 HMAC 열쇠를 나눠 가졌어요. 서버가 "이 주문은 고객이 보냈다"를 법원에 증명할 수 있을까요? 내 말로 설명해 보세요.

못 해요. 같은 열쇠를 가진 서버도 그 값을 만들 수 있어서, 값만으로는 고객과 서버 가운데 누가 만들었는지 가릴 수 없어요. 고객만 가진 비밀키로 찍은 전자서명이라면 증명할 수 있어요.
:::

::: check
직접 계산해 보세요. n = 55, 공개 지수 3, 비밀 지수 7일 때 숫자 2를 잠그면 몇일까요? 그걸 다시 열면요?

2³ = 8이고 8은 55보다 작아서 암호문은 8이에요. 8⁷ = 2,097,152이고 55 × 38,130 = 2,097,150이라서 나머지는 2, 처음 수로 돌아와요.
:::

::: check
안 보고 다시 만들어 보기: p = 7, q = 11, 공개 지수 7로 열쇠 쌍을 만들어 보세요. n, λ(n), 비밀 지수는 무엇일까요?

n = 77, λ(n) = 6과 10의 최소공배수 = 30이에요. 7 × 13 = 91 = 3 × 30 + 1이라서 비밀 지수는 13이에요.
:::

::: check
서명이 통과했을 때 알 수 있는 두 가지와, 알 수 없는 한 가지를 말해 보세요.

메시지가 서명 뒤로 바뀌지 않았다는 것(무결성)과, 그 공개키의 짝인 비밀키를 가진 사람이 서명했다는 것을 알아요. 메시지 내용이 비밀로 지켜졌다는 건 알 수 없어요. 서명은 내용을 숨기지 않아요.
:::
