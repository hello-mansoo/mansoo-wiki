---
{
  "title": "HTTPS와 TLS",
  "titleEn": "HTTPS · TLS 1.3",
  "summary": "키 합의로 둘만 아는 비밀을 만들고, 인증서로 상대를 확인한 뒤 HTTP를 잠가 보내요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["network","tls","https","security"],
  "links": [
    {"to":"cs/tcp-udp","kind":"builds_on","reason":"TLS는 아래 전송에 '빠짐없이 순서대로 오는 바이트'만 바라서, TCP 연결이 맺어진 뒤 그 위에서 TLS 악수를 시작해요."},
    {"to":"cs/hash-encrypt-encode","kind":"builds_on","reason":"TLS는 본문을 대칭키 암호로 잠그고, 서버 확인은 공개키 서명으로, 위변조 검사는 해시 기반 값으로 해요. 세 도구의 차이를 알면 TLS 악수의 각 메시지가 읽혀요."},
    {"to":"cs/http","kind":"builds_on","reason":"HTTPS는 HTTP 요청·응답 글을 바꾸지 않아요. 같은 HTTP 바이트를 TLS 암호 통로 안에 넣어 보낼 뿐이에요."},
    {"to":"cs/authn-authz","kind":"contrasts","reason":"TLS 인증서는 '이 서버가 그 도메인의 주인인가'를, 로그인 인증은 '이 사용자가 누구인가'를 확인해요. 둘 다 인증이지만 확인하는 대상이 달라요."},
    {"to":"cs/url-to-page","kind":"then","reason":"주소창의 https 주소는 DNS 조회와 TCP 연결 뒤에 TLS 악수를 마쳐야 첫 HTTP 요청을 보낼 수 있어요. 전체 순서 안에서 TLS가 차지하는 자리를 볼 수 있어요."}
  ],
  "sources": [
    {"title":"RFC 8446 The Transport Layer Security (TLS) Protocol Version 1.3 — §1 Introduction, §1.2 Major Differences from TLS 1.2, §2 Protocol Overview (Figure 1), §2.3 0-RTT Data","url":"https://www.rfc-editor.org/rfc/rfc8446","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 7748 Elliptic Curves for Security (X25519)","url":"https://www.rfc-editor.org/rfc/rfc7748","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"Populating the page: how browsers work — TLS negotiation","url":"https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work","publisher":"Mozilla (MDN)","kind":"official","accessed":"2026-12-21"},
    {"title":"ssl — TLS/SSL wrapper for socket objects, Python documentation","url":"https://docs.python.org/3/library/ssl.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Node.js TLS (SSL) documentation","url":"https://nodejs.org/api/tls.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

카페 와이파이에서 은행 사이트에 로그인하면, 같은 와이파이의 누군가가 내 비밀번호를 볼 수 있을까요? 상대가 진짜 은행인지는 어떻게 알까요?

HTTP 메시지는 그냥 글이라 지나가는 길 어디서든 읽고 바꿀 수 있어요. TLS는 RFC 8446 §1이 말하는 세 가지를 줘요. **인증**(서버가 진짜인가), **기밀성**(양 끝만 읽어요), **무결성**(중간에서 바꾸면 들켜요). HTTPS(HTTP Secure)는 HTTP를 이 TLS 통로 안에 넣어 보내는 거예요.

## 이름부터 알고 가요

- **TLS(Transport Layer Security, 전송 계층 보안)**: TCP 연결 위에 암호 통로를 만드는 약속이에요. 지금 버전은 TLS 1.3(RFC 8446)이에요.
- **악수(handshake)**: 데이터를 보내기 전에 키를 맞추고 상대를 확인하는 메시지 교환이에요.
- **대칭키 암호(symmetric encryption)**: 잠그는 키와 여는 키가 같은 암호예요. 빠르지만 키를 둘만 나눠 갖기가 어려워요.
- **키 합의(key agreement)**: 공개값만 주고받고 각자 계산해서 같은 비밀을 얻는 방법이에요. 디피-헬만(Diffie-Hellman) 방식이 대표예요. TLS 1.3에서는 `key_share` 칸이 이 공개값을 날라요.
- **인증서(certificate)**: "이 도메인 이름의 공개키는 이것"이라는 문서에 인증 기관(Certificate Authority, CA)이 서명한 거예요.
- **CertificateVerify**: 서버가 인증서 속 공개키의 짝인 비밀키를 가졌다는 서명이에요.
- **Finished**: 지금까지 오간 악수 메시지 전체의 검사값이에요. 양쪽 키가 같고 악수가 안 바뀌었음을 확인해요.
- **왕복 시간(Round-Trip Time, RTT)**: 메시지가 갔다가 답이 오기까지예요.

비유하면 TLS 악수는 **처음 만난 사람과 둘만의 암호를 정하는 일**이에요. 신분증(인증서)을 보여 주고, 그게 본인 것임을 서명으로 증명하고, 모두가 듣는 자리에서 둘만 아는 암호를 만들어요.

## 한 칸씩 따라가 봐요

TCP 연결은 이미 열려 있고, 아직 공유 비밀도 서버 확인도 없어요. RFC 8446 §2 그림 1의 전체 악수를 간단히 줄여서 따라가요. 키 합의 숫자는 손으로 셀 수 있는 장난감 크기예요.

::: sketch
```json
{"caption": "TLS 1.3 악수(간단히): 키 합의 → 인증서 → 서명 → Finished → 1왕복 뒤 첫 HTTP 요청", "kind": "frames", "width": 800, "height": 600, "frames": [{"title": "처음", "add": [{"id": "hC", "type": "box", "x": 90, "y": 20, "w": 160, "h": 40, "label": "클라이언트", "size": 20}, {"id": "hS", "type": "box", "x": 550, "y": 20, "w": 160, "h": 40, "label": "서버", "size": 20}, {"id": "lC", "type": "line", "x": 170, "y": 104, "x2": 170, "y2": 436, "tone": "mute"}, {"id": "lS", "type": "line", "x": 630, "y": 104, "x2": 630, "y2": 436, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 456, "x2": 780, "y2": 456, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 486, "label": "공유 비밀: 없음", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 524, "label": "서버 확인: 아직", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "보호: 없음 (평문)", "size": 19}], "note": "TCP 연결만 열려 있어요. 둘 다 공개 수 p = 23, g = 5를 알고, 각자 남몰래 비밀 수를 하나씩 골라요. 아직은 무엇을 보내든 **평문**이에요.", "guess": {"ask": "첫 메시지 ClientHello에 무엇을 실어 보낼까요?", "choices": ["공개값 A", "비밀 수 a", "HTTP 요청"], "answer": ["공개값 A"]}}, {"title": "ClientHello", "add": [{"id": "aC", "type": "text", "x": 108, "y": 82, "label": "비밀 수 a = 6", "tone": "mute", "size": 18}, {"id": "aS", "type": "text", "x": 563, "y": 82, "label": "비밀 수 b = 15", "tone": "mute", "size": 18}, {"id": "m0", "type": "arrow", "x": 176, "y": 132, "x2": 624, "y2": 138, "label": "ClientHello + key_share: A = 8", "size": 18, "tone": "red"}], "note": "클라이언트가 인사(**ClientHello**)에 공개값(**A = 5⁶ mod 23 = 8**)을 실어 보내요. 쓸 수 있는 암호 목록도 함께 보내요. 비밀 수 6은 보내지 않아요.", "guess": {"ask": "서버의 답을 받자마자 클라이언트가 계산할 수 있는 건?", "choices": ["공유 비밀", "서버 확인", "아무것도 없음"], "answer": ["공유 비밀"]}}, {"title": "ServerHello", "add": [{"id": "m0", "type": "arrow", "x": 176, "y": 132, "x2": 624, "y2": 138, "label": "ClientHello + key_share: A = 8", "size": 18}, {"id": "m1", "type": "arrow", "x": 624, "y": 172, "x2": 176, "y2": 178, "label": "ServerHello + key_share: B = 19", "size": 18, "tone": "red"}, {"id": "s0", "type": "text", "x": 40, "y": 486, "label": "공유 비밀: 2 (양쪽이 따로 계산, 선으로는 안 감)", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "보호: { } 악수용 키", "tone": "red", "size": 19}], "note": "서버가 답(**ServerHello**)에 공개값(**B = 19**)을 실어 보내요. 클라이언트는 19⁶ mod 23, 서버는 8¹⁵ mod 23을 계산해서 ==둘 다 같은 비밀 2를== 얻어요. 이 비밀로 악수용 키를 만들어요.", "guess": {"ask": "다음에 오는 인증서는 길에서 읽힐까요?", "choices": ["읽혀요", "잠겨 있어요"], "answer": ["잠겨 있어요"]}}, {"title": "인증서", "add": [{"id": "m1", "type": "arrow", "x": 624, "y": 172, "x2": 176, "y2": 178, "label": "ServerHello + key_share: B = 19", "size": 18}, {"id": "m2", "type": "arrow", "x": 624, "y": 212, "x2": 176, "y2": 218, "label": "{EncryptedExtensions}", "size": 18, "tone": "red"}, {"id": "m3", "type": "arrow", "x": 624, "y": 252, "x2": 176, "y2": 258, "label": "{Certificate} 이름 www.example.com", "size": 18, "tone": "red"}, {"id": "s0", "type": "text", "x": 40, "y": 486, "label": "공유 비밀: 2 (양쪽이 따로 계산, 선으로는 안 감)", "tone": "blue", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 524, "label": "서버 확인: 이름·기관 서명 OK, 비밀키 증명 대기", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "보호: { } 악수용 키", "size": 19}], "note": "이제부터는 악수용 키로 잠가서 보내요. 인증서에는 이름(**www.example.com**)과 인증 기관의 서명이 있어요. 클라이언트는 이름이 맞는지, 믿는 기관의 서명인지 확인해요.", "guess": {"ask": "인증서만 받으면 상대가 진짜라고 할 수 있을까요?", "choices": ["네", "아니요"], "answer": ["아니요"]}}, {"title": "CertificateVerify", "add": [{"id": "m2", "type": "arrow", "x": 624, "y": 212, "x2": 176, "y2": 218, "label": "{EncryptedExtensions}", "size": 18}, {"id": "m3", "type": "arrow", "x": 624, "y": 252, "x2": 176, "y2": 258, "label": "{Certificate} 이름 www.example.com", "size": 18}, {"id": "m4", "type": "arrow", "x": 624, "y": 292, "x2": 176, "y2": 298, "label": "{CertificateVerify} 비밀키 서명", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 524, "label": "서버 확인: 끝 (비밀키도 가졌음)", "tone": "red", "size": 19}], "note": "인증서는 공개된 문서라 누구나 베껴 보낼 수 있어요. 그래서 서버가 지금까지의 악수 내용에 **인증서 짝 비밀키로 서명**해요. 이 서명이 맞아야 ==서버 확인이 끝나요==."}, {"title": "서버 Finished", "add": [{"id": "m4", "type": "arrow", "x": 624, "y": 292, "x2": 176, "y2": 298, "label": "{CertificateVerify} 비밀키 서명", "size": 18}, {"id": "m5", "type": "arrow", "x": 624, "y": 332, "x2": 176, "y2": 338, "label": "{Finished}", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 524, "label": "서버 확인: 끝 (비밀키도 가졌음)", "tone": "blue", "size": 19}], "note": "서버의 마무리 메시지(**Finished**)는 오간 악수 메시지 전체의 검사값이에요. 중간에서 한 글자라도 바꿨다면 클라이언트가 계산한 값과 달라서 여기서 끊겨요.", "guess": {"ask": "클라이언트는 언제 첫 요청을 보낼까요?", "choices": ["자기 Finished와 함께", "한 번 더 왕복한 뒤"], "answer": ["자기 Finished와 함께"]}}, {"title": "요청 출발", "add": [{"id": "m5", "type": "arrow", "x": 624, "y": 332, "x2": 176, "y2": 338, "label": "{Finished}", "size": 18}, {"id": "m6", "type": "arrow", "x": 176, "y": 372, "x2": 624, "y2": 378, "label": "{Finished} + [GET /]", "size": 18, "tone": "red"}, {"id": "rtt", "type": "text", "x": 22, "y": 374, "label": "1왕복 뒤", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "보호: [ ] 데이터용 키", "tone": "red", "size": 19}], "note": "클라이언트도 자기 마무리 메시지(**Finished**)를 보내면서, 데이터용 키로 잠근 첫 요청(**GET /**)을 같이 실어요. ClientHello부터 ==1왕복== 만이에요."}, {"title": "응답", "add": [{"id": "m6", "type": "arrow", "x": 176, "y": 372, "x2": 624, "y2": 378, "label": "{Finished} + [GET /]", "size": 18}, {"id": "m7", "type": "arrow", "x": 624, "y": 412, "x2": 176, "y2": 418, "label": "[HTTP/1.1 200 OK …]", "size": 18, "tone": "red"}, {"id": "rtt", "type": "text", "x": 22, "y": 374, "label": "1왕복 뒤", "tone": "mute", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "보호: [ ] 데이터용 키", "tone": "blue", "size": 19}], "note": "서버의 응답도 데이터용 키로 잠겨 와요. 길에서 보이는 건 암호문의 크기와 시간 정도예요. 내용은 **양 끝만** 읽어요."}]}
```
:::

왼쪽이 클라이언트(브라우저), 오른쪽이 서버이고 아래로 갈수록 나중이에요. 중괄호 `{ }` 표시는 악수용 키로, 대괄호 `[ ]` 표시는 데이터용 키로 잠근 메시지예요(RFC 8446 표기). 맨 아래 세 줄은 클라이언트가 지금 가진 것이에요. 상황에 따라서만 오가는 메시지(클라이언트 인증서 요청 등)는 빼고 간단히 그렸어요.

먼저 키 합의를 장난감 숫자로 해 볼게요. `pow(5, 6, 23)` 함수는 5를 여섯 번 곱한 15625를 23으로 나눈 나머지, 곧 8을 구해요. 이 나머지 계산을 mod라고 해요.

```python
p, g = 23, 5          # 모두가 아는 공개 수(장난감 크기)
a, b = 6, 15          # 클라이언트와 서버가 몰래 고른 수, 밖으로 안 나가요
A = pow(g, a, p)      # 클라이언트 공개값 → ClientHello의 key_share
B = pow(g, b, p)      # 서버 공개값 → ServerHello의 key_share
print("선으로 오간 값: A =", A, "· B =", B)
print("클라이언트 계산 B^a mod p =", pow(B, a, p))
print("서버 계산       A^b mod p =", pow(A, b, p))
```

실행 결과

```text
선으로 오간 값: A = 8 · B = 19
클라이언트 계산 B^a mod p = 2
서버 계산       A^b mod p = 2
```

선으로는 8과 19만 지나갔는데 양쪽 모두 2를 얻었어요. 엿듣는 사람은 6이나 15를 알아내야 2를 구해요. 수가 이만큼 작으면 다 해 보면 되지만, 실제로는 X25519 같은 곡선의 32바이트 값(RFC 7748)이라 사실상 불가능해요.

다음은 인증서 확인이에요. 기관 서명 없이 스스로 서명한 연습용 인증서(self-signed certificate)로 세 번 접속해 봤어요.

```python
import socket, ssl, subprocess, threading

# localhost 이름의 하루짜리 자체 서명 인증서
subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
                "-keyout", "key.pem", "-out", "cert.pem", "-subj", "/CN=localhost",
                "-addext", "subjectAltName=DNS:localhost"], check=True, capture_output=True)

sctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
sctx.load_cert_chain("cert.pem", "key.pem")
srv = socket.create_server(("127.0.0.1", 0))

def serve():
    for _ in range(3):
        conn, _ = srv.accept()
        try:
            with sctx.wrap_socket(conn, server_side=True) as s:
                s.sendall(b"hello over TLS")
        except OSError:
            pass                      # 클라이언트가 거절하면 악수가 깨져요

threading.Thread(target=serve, daemon=True).start()

def connect(label, ctx, name):
    try:
        with ctx.wrap_socket(socket.create_connection(srv.getsockname()), server_hostname=name) as s:
            print(label, "→ 성공:", s.version(), "·", s.recv(100).decode())
    except ssl.SSLCertVerificationError as e:
        print(label, "→ 실패:", e.verify_message)

trust = ssl.create_default_context(cafile="cert.pem")
connect("1) 기본 신뢰 목록만", ssl.create_default_context(), "localhost")
connect("2) 이 인증서를 믿기", trust, "localhost")
connect("3) 다른 이름으로 접속", trust, "example.com")
```

실행 결과

```text
1) 기본 신뢰 목록만 → 실패: self signed certificate
2) 이 인증서를 믿기 → 성공: TLSv1.2 · hello over TLS
3) 다른 이름으로 접속 → 실패: Hostname mismatch, certificate is not valid for 'example.com'.
```

1번은 믿는 기관의 서명이 없어서, 3번은 인증서의 이름(localhost)과 접속한 이름이 달라서 거절됐어요. 2번이 TLSv1.2인 건 이 맥의 Python 3.9가 쓰는 오래된 암호 라이브러리(LibreSSL 2.8.3)가 TLS 1.3을 못 해서예요. 인증서의 이름과 서명을 확인하는 일은 1.2에서도 똑같이 해요.

## 왜 이렇게 돼요?

1. **키 합의 + 대칭키**: 공개키 계산은 비싸서 악수 때만 하고, 데이터는 빠른 대칭키로 잠가요.
2. **매번 새 비밀 수**: TLS 1.3은 고정된 RSA·디피-헬만 키 교환을 없앴어요(§1.2). 연결마다 새 비밀 수를 고르니, 나중에 서버의 인증서 비밀키가 새도 예전에 녹화해 둔 대화는 풀리지 않아요. 이걸 전방 비밀성(forward secrecy)이라고 해요.
3. **인증서가 필요한 이유**: 키 합의만으로는 "누구와" 합의했는지 몰라요. 가운데 낀 공격자(중간자, man-in-the-middle)가 양쪽과 따로 합의할 수 있거든요. 서버가 인증서의 비밀키로 악수 내용에 서명해야, 그 합의가 그 도메인과 한 것임이 확인돼요.
4. **Finished**: 악수 메시지가 하나라도 바뀌면 검사값이 달라져 연결이 끊겨요.

## 이럴 땐 조심해요

- **안 숨는 것**: ClientHello는 잠그기 전에 가요. 그래서 그 안의 접속할 서버 이름(Server Name Indication, SNI)과 IP 주소는 길에서 보통 보여요. 숨는 건 경로, 헤더, 본문이에요.
- **HTTPS ≠ 믿을 만한 사이트**: 인증서는 도메인 이름의 주인임만 보여 줘요. 피싱 사이트도 자기 도메인 인증서는 가질 수 있어요.
- **0-RTT 데이터**: 재접속 때 첫 메시지에 데이터를 실을 수 있지만, RFC 8446 §2.3은 연결 사이의 재전송(replay)을 막는 보장이 없다고 경고해요. 주문 같은 요청에는 쓰지 않아요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**HTTP**

- TCP 연결 뒤 바로 요청해요
- 길 위의 누구나 읽고 바꿀 수 있어요
- 상대를 확인하지 않아요
:::
::: col
**HTTPS (TLS 1.3)**

- TCP 연결 뒤 1 RTT 악수를 하고 요청해요
- 양 끝만 읽고, 바꾸면 들켜요
- 인증서로 서버를 확인해요
:::
::::

::: fold
**JavaScript를 안다면**

Node.js의 `tls` 모듈은 TLS 1.3으로 맺어요. `ca`(믿을 인증서)와 `servername`(확인할 이름) 옵션이 위 실험의 1~3번을 가른 두 값이에요.

```js
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import tls from "node:tls";

execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1", "-keyout", "key.pem",
  "-out", "cert.pem", "-subj", "/CN=localhost", "-addext", "subjectAltName=DNS:localhost"], { stdio: "ignore" });
const cert = fs.readFileSync("cert.pem");
const srv = tls.createServer({ key: fs.readFileSync("key.pem"), cert }, (s) => s.end("hello over TLS"));

srv.listen(0, "127.0.0.1", () => {
  const opts = { port: srv.address().port, host: "127.0.0.1", servername: "localhost", ca: cert };
  const s = tls.connect(opts, () => console.log(s.getProtocol(), "·", s.getCipher().name));
  s.on("data", (d) => console.log("받은 글:", d.toString()));
  s.on("end", () => srv.close());
});
```

실행 결과

```text
TLSv1.3 · TLS_AES_256_GCM_SHA384
받은 글: hello over TLS
```
:::

## 스스로 확인해 봐요

::: check
키 합의만 하고 인증서 확인을 빼면 어떤 공격이 가능해질까요?

중간자가 클라이언트와 한 번, 서버와 한 번 따로 키 합의를 해요. 그러면 가운데서 풀어 읽고 다시 잠가 넘길 수 있어요. 클라이언트는 누구와 합의했는지 확인할 방법이 없어요.
:::

::: check
TLS 1.3에서 클라이언트가 첫 HTTP 요청을 보낼 수 있는 건 TCP 연결 뒤 몇 번 왕복한 다음이고, 그 요청은 어떤 메시지와 함께 갈까요?

1 RTT 뒤예요. 서버의 Finished까지 받은 다음, 자기 Finished와 함께 데이터용 키로 잠근 HTTP 요청을 보내요.
:::

::: check
안 보고 장난감 키 합의를 다시 해 보세요. p = 23, g = 5, 클라이언트 a = 3, 서버 b = 4일 때 오가는 값과 공유 비밀은요?

A = 5³ mod 23 = 10, B = 5⁴ mod 23 = 4예요. 클라이언트는 4³ mod 23 = 18, 서버는 10⁴ mod 23 = 18을 얻어요.
:::
