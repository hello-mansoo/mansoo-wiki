---
{
  "title": "주소창에 URL을 치면 일어나는 일",
  "titleEn": "What happens when you type a URL",
  "summary": "URL 해석 → DNS → TCP → TLS → HTTP → 그리기 순서로, 앞 단계의 결과가 다음 단계를 열어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["network","browser","dns","tls","http"],
  "links": [
    {"to":"cs/dns","kind":"builds_on","reason":"TCP 연결에는 IP 주소가 필요해서, 브라우저는 먼저 호스트 이름을 DNS로 IP 주소로 바꿔요."},
    {"to":"cs/tcp-udp","kind":"builds_on","reason":"얻은 IP의 443번 포트로 3단계 악수를 해서, 1왕복 뒤에 순서가 맞는 바이트 통로를 열어요."},
    {"to":"cs/https-tls","kind":"builds_on","reason":"https 주소라서 TCP 통로 위에서 TLS 악수로 키를 합의하고 인증서 이름을 확인해야 첫 요청을 보낼 수 있어요."},
    {"to":"cs/http","kind":"builds_on","reason":"암호 통로가 열리면 GET 요청 줄과 Host 헤더를 보내고, 상태 코드와 HTML 본문을 받아요."},
    {"to":"javascript/browser-rendering","kind":"then","reason":"HTML을 받은 뒤의 일(DOM·CSSOM → 렌더 트리 → 레이아웃 → 페인트)은 네트워크가 아니라 브라우저의 렌더링 단계에서 일어나요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"DNS 캐시, 연결 재사용, HTTP 캐시는 각각 이 과정의 한 단계를 건너뛰게 해서 왕복 횟수를 줄여요."}
  ],
  "sources": [
    {"title":"Populating the page: how browsers work (Navigation, Response, Parsing, Render)","url":"https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work","publisher":"Mozilla (MDN)","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 1034 Domain Names — Concepts and Facilities, §5.3.3 Algorithm","url":"https://www.rfc-editor.org/rfc/rfc1034","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 9293 Transmission Control Protocol, §3.5 Establishing a Connection","url":"https://www.rfc-editor.org/rfc/rfc9293","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 8446 TLS 1.3, §2 Protocol Overview (Figure 1)","url":"https://www.rfc-editor.org/rfc/rfc8446","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 5246 TLS 1.2, §7.3 Handshake Protocol Overview (Figure 1: full handshake)","url":"https://www.rfc-editor.org/rfc/rfc5246","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9110 HTTP Semantics, §4.2.2 https URI Scheme, §7.2 Host","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 9112 HTTP/1.1, §9.3 Persistence","url":"https://www.rfc-editor.org/rfc/rfc9112","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 9000 QUIC: A UDP-Based Multiplexed and Secure Transport","url":"https://www.rfc-editor.org/rfc/rfc9000","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 5737 IPv4 Address Blocks Reserved for Documentation (192.0.2.0/24)","url":"https://www.rfc-editor.org/rfc/rfc5737","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 2606 Reserved Top Level DNS Names (§2: .invalid)","url":"https://www.rfc-editor.org/rfc/rfc2606","publisher":"IETF","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

주소창에 `https://www.example.com/index.html` 주소를 치고 엔터를 누르면, 화면이 뜨기까지 무슨 일이 일어날까요?

서로 다른 일 여섯 가지가 차례로 일어나요. 이름을 주소로 바꾸고, 연결을 맺고, 암호 키를 맞추고, 요청을 보내고, 받은 글을 읽고, 화면에 그려요. 이 순서를 알면 "사이트를 찾을 수 없음", "연결이 거부됨", "인증서 오류", "404", "흰 화면"이 각각 **어느 단계에서 멈춘 것인지** 바로 짚을 수 있어요. 페이지가 느릴 때 무엇을 줄여야 하는지(왕복 횟수인지, 파일 크기인지)도 보여요.

## 이름부터 알고 가요

- **URL(Uniform Resource Locator)**: 자원이 있는 곳을 적은 주소예요. `스킴://호스트:포트/경로` 모양이에요. 스킴(scheme)이 https인데 포트를 안 적으면 443번이에요(RFC 9110 §4.2.2).
- **IP 주소(IP address)**: 인터넷에서 컴퓨터 한 대를 찾아가는 숫자 주소예요. 192.0.2.10처럼 생겼어요.
- **DNS 조회(DNS resolution)**: 도메인 이름 시스템(Domain Name System)에 물어 호스트 이름을 IP 주소로 바꾸는 일이에요. 대신 물어봐 주는 서버를 **리졸버(resolver)**라고 해요.
- **TCP 3단계 악수(three-way handshake)**: 연결 요청(SYN), 요청 수락과 확인(SYN+ACK), 확인(ACK) 세 메시지로 연결을 맺는 일이에요(RFC 9293 §3.5). TCP는 바이트를 빠짐없이, 순서대로 전해 주는 통로예요.
- **TLS 악수(TLS handshake)**: 전송 계층 보안(Transport Layer Security)을 시작하는 대화예요. 암호 키를 합의하고 서버 인증서를 확인해요(RFC 8446 §2).
- **HTTP 요청과 응답**: "이 경로의 파일을 주세요"(GET)와 "여기 있어요"(200 OK + 본문)를 주고받는 약속이에요.
- **왕복 시간(Round-Trip Time, RTT)**: 메시지가 상대에게 갔다가 답이 돌아오기까지의 시간이에요. 여기서는 시간을 재지 않고 **왕복 횟수**로 세요. 실제 시간은 거리와 회선에 따라 다르니까요.
- **DOM(Document Object Model)**: HTML을 읽어 만든 문서 트리예요. **CSSOM(CSS Object Model)**은 CSS를 읽어 만든 스타일 트리예요.
- **렌더 트리(render tree)·레이아웃(layout)·페인트(paint)**: 보이는 요소만 모은 트리, 요소마다 위치와 크기 계산, 실제 픽셀로 칠하기예요(MDN).

비유하면 **처음 가는 가게에 전화로 주문하기**예요. 전화번호부에서 번호를 찾고(DNS), 전화를 걸어 서로 들리는지 확인하고(TCP), 본인 확인과 둘만 아는 암호를 정하고(TLS), 주문하고(HTTP), 받은 재료로 요리해요(렌더링). 앞 단계가 끝나야 다음 단계를 할 수 있다는 점이 같아요.

## 처음엔 이렇게 생겼어요

브라우저도 운영체제도 이 사이트를 처음 봐요. 캐시는 모두 비어 있고, 서버는 TLS 1.3과 HTTP/1.1을 쓴다고 할게요. IP 주소 192.0.2.10은 문서 예시용으로 따로 떼어 둔 주소예요(RFC 5737).

| 브라우저가 아는 것 | 값 |
|---|---|
| URL | `https://www.example.com/index.html` |
| IP 주소 | 모름 |
| TCP 연결 | 없음 |
| 암호 키 | 없음 |
| 응답 | 없음 |
| 화면 | 빈 화면 |

## 한 칸씩 따라가 봐요

규칙은 하나예요. **다음 단계는 앞 단계가 만든 값이 있어야 시작할 수 있어요.** IP 주소가 있어야 연결하고, 연결이 있어야 키를 맞추고, 키가 있어야 요청해요.

::: sketch
```json
{"caption": "주소창에 https 주소를 친 뒤: DNS → TCP → TLS → HTTP → 같은 연결로 CSS → 그리기", "kind": "frames", "width": 800, "height": 620, "frames": [{"title": "처음", "add": [{"id": "url", "type": "text", "x": 30, "y": 26, "label": "https://www.example.com/index.html", "size": 20}, {"id": "hd", "type": "box", "x": 30, "y": 52, "w": 132, "h": 40, "label": "DNS 리졸버", "size": 19}, {"id": "hb", "type": "box", "x": 226, "y": 52, "w": 140, "h": 40, "label": "브라우저", "size": 19}, {"id": "hs", "type": "box", "x": 566, "y": 52, "w": 140, "h": 40, "label": "웹 서버", "size": 19}, {"id": "ld", "type": "line", "x": 96, "y": 96, "x2": 96, "y2": 520, "tone": "mute"}, {"id": "lb", "type": "line", "x": 296, "y": 96, "x2": 296, "y2": 520, "tone": "mute"}, {"id": "ls", "type": "line", "x": 636, "y": 96, "x2": 636, "y2": 520, "tone": "mute"}, {"id": "s0", "type": "text", "x": 30, "y": 592, "label": "IP: 모름", "tone": "mute", "size": 18}, {"id": "s1", "type": "text", "x": 210, "y": 592, "label": "연결: 없음", "tone": "mute", "size": 18}, {"id": "s2", "type": "text", "x": 400, "y": 592, "label": "키: 없음", "tone": "mute", "size": 18}, {"id": "s3", "type": "text", "x": 580, "y": 592, "label": "화면: 빈 화면", "tone": "mute", "size": 18}], "note": "브라우저가 아는 건 주소 한 줄뿐이에요. IP 주소도, 연결도, 암호 키도 없고 화면은 비어 있어요(맨 아래 줄).", "guess": {"ask": "주소에 포트 번호가 없어요. https면 몇 번 포트일까요?", "choices": ["80", "443", "8080"], "answer": ["443"]}}, {"title": "URL 해석", "add": [{"id": "url", "type": "text", "x": 30, "y": 26, "label": "https · www.example.com · 443 · /index.html", "tone": "red", "size": 20}], "note": "주소를 쪼개요. 포트를 안 적었으니 https의 기본값 **443**번이에요. 아직 네트워크는 전혀 쓰지 않았어요.", "guess": {"ask": "가장 먼저 연락할 상대는 누구일까요?", "choices": ["DNS 리졸버", "웹 서버"], "answer": ["DNS 리졸버"]}}, {"title": "DNS", "add": [{"id": "url", "type": "text", "x": 30, "y": 26, "label": "https · www.example.com · 443 · /index.html", "size": 20}, {"id": "m0", "type": "arrow", "x": 290, "y": 130, "x2": 102, "y2": 144, "label": "www.example.com?", "size": 18, "tone": "red"}, {"id": "m1", "type": "arrow", "x": 102, "y": 169, "x2": 290, "y2": 183, "label": "192.0.2.10", "size": 18, "tone": "red"}, {"id": "pdns", "type": "text", "x": 652, "y": 156, "label": "DNS 조회", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 30, "y": 592, "label": "IP: 192.0.2.10", "tone": "red", "size": 18}], "note": "TCP 연결은 이름이 아니라 IP 주소로 맺어요. 그래서 먼저 DNS 리졸버에게 물어 IP 주소(**192.0.2.10**)를 받아요. 캐시에 있으면 이 왕복이 통째로 빠져요.", "guess": {"ask": "IP 주소를 알았어요. 바로 GET 요청을 보낼 수 있을까요?", "choices": ["네", "아니요, 연결부터"], "answer": ["아니요, 연결부터"]}}, {"title": "TCP", "add": [{"id": "m0", "type": "arrow", "x": 290, "y": 130, "x2": 102, "y2": 144, "label": "www.example.com?", "size": 18}, {"id": "m1", "type": "arrow", "x": 102, "y": 169, "x2": 290, "y2": 183, "label": "192.0.2.10", "size": 18}, {"id": "m2", "type": "arrow", "x": 302, "y": 208, "x2": 630, "y2": 222, "label": "SYN", "size": 18, "tone": "red"}, {"id": "m3", "type": "arrow", "x": 630, "y": 247, "x2": 302, "y2": 261, "label": "SYN+ACK", "size": 18, "tone": "red"}, {"id": "pdns", "type": "text", "x": 652, "y": 156, "label": "DNS 조회", "tone": "mute", "size": 18}, {"id": "ptcp", "type": "text", "x": 652, "y": 234, "label": "TCP 1왕복", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 30, "y": 592, "label": "IP: 192.0.2.10", "tone": "mute", "size": 18}, {"id": "s1", "type": "text", "x": 210, "y": 592, "label": "연결: 열림", "tone": "red", "size": 18}], "note": "그 IP의 443번 포트로 연결 요청(**SYN**)을 보내고 수락 응답(**SYN+ACK**)을 받으면 연결이 열려요. 이걸로 ==1왕복==이에요.", "guess": {"ask": "연결이 열렸어요. https 주소라면 다음에 할 일은?", "choices": ["GET 요청 보내기", "TLS 악수"], "answer": ["TLS 악수"]}}, {"title": "TLS", "add": [{"id": "m2", "type": "arrow", "x": 302, "y": 208, "x2": 630, "y2": 222, "label": "SYN", "size": 18}, {"id": "m3", "type": "arrow", "x": 630, "y": 247, "x2": 302, "y2": 261, "label": "SYN+ACK", "size": 18}, {"id": "m4", "type": "arrow", "x": 302, "y": 286, "x2": 630, "y2": 300, "label": "ACK + ClientHello", "size": 18, "tone": "red"}, {"id": "m5", "type": "arrow", "x": 630, "y": 325, "x2": 302, "y2": 339, "label": "ServerHello · 인증서 · Finished", "size": 18, "tone": "red"}, {"id": "ptcp", "type": "text", "x": 652, "y": 234, "label": "TCP 1왕복", "tone": "mute", "size": 18}, {"id": "ptls", "type": "text", "x": 652, "y": 312, "label": "TLS 1왕복", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 210, "y": 592, "label": "연결: 열림", "tone": "mute", "size": 18}, {"id": "s2", "type": "text", "x": 400, "y": 592, "label": "키: 합의됨", "tone": "red", "size": 18}], "note": "https라서 바로 요청하지 않아요. 마지막 ACK에 인사 메시지(**ClientHello**)를 실어 보내고, 서버의 인증서와 Finished를 받아요. 인증서 이름이 www.example.com과 맞는지도 확인해요. 또 ==1왕복==이에요.", "guess": {"ask": "DNS를 빼면, 첫 요청이 나가기 전까지 왕복은 몇 번이었을까요?", "choices": ["1번", "2번", "3번"], "answer": ["2번"]}}, {"title": "HTTP", "add": [{"id": "m4", "type": "arrow", "x": 302, "y": 286, "x2": 630, "y2": 300, "label": "ACK + ClientHello", "size": 18}, {"id": "m5", "type": "arrow", "x": 630, "y": 325, "x2": 302, "y2": 339, "label": "ServerHello · 인증서 · Finished", "size": 18}, {"id": "m6", "type": "arrow", "x": 302, "y": 364, "x2": 630, "y2": 378, "label": "Finished + GET /index.html", "size": 18, "tone": "red"}, {"id": "m7", "type": "arrow", "x": 630, "y": 403, "x2": 302, "y2": 417, "label": "200 OK + HTML", "size": 18, "tone": "red"}, {"id": "ptls", "type": "text", "x": 652, "y": 312, "label": "TLS 1왕복", "tone": "mute", "size": 18}, {"id": "phttp", "type": "text", "x": 652, "y": 390, "label": "HTTP 1왕복", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 400, "y": 592, "label": "키: 합의됨", "tone": "mute", "size": 18}, {"id": "rd", "type": "text", "x": 30, "y": 552, "label": "받은 것: index.html → 위에서부터 읽기 시작", "size": 19}], "note": "이제야 요청이 나가요. 내 Finished에 요청(**GET /index.html**)을 붙여 보내고 HTML을 받아요. DNS를 빼고 세면 첫 응답까지 **3왕복**이에요.", "guess": {"ask": "HTML 속 /style.css를 받으려면 DNS·TCP·TLS를 다시 할까요?", "choices": ["다시 해요", "열린 연결을 써요"], "answer": ["열린 연결을 써요"]}}, {"title": "CSS (재사용)", "add": [{"id": "m6", "type": "arrow", "x": 302, "y": 364, "x2": 630, "y2": 378, "label": "Finished + GET /index.html", "size": 18}, {"id": "m7", "type": "arrow", "x": 630, "y": 403, "x2": 302, "y2": 417, "label": "200 OK + HTML", "size": 18}, {"id": "m8", "type": "arrow", "x": 302, "y": 442, "x2": 630, "y2": 456, "label": "GET /style.css", "size": 18, "tone": "red"}, {"id": "m9", "type": "arrow", "x": 630, "y": 481, "x2": 302, "y2": 495, "label": "200 OK + CSS", "size": 18, "tone": "red"}, {"id": "phttp", "type": "text", "x": 652, "y": 390, "label": "HTTP 1왕복", "tone": "mute", "size": 18}, {"id": "pcss", "type": "text", "x": 652, "y": 468, "label": "재사용 1왕복", "tone": "red", "size": 18}, {"id": "rd", "type": "text", "x": 30, "y": 552, "label": "읽다가 /style.css 발견 → 열린 연결로 바로 요청", "size": 19}], "note": "HTML을 읽다가 /style.css를 찾았어요. 같은 서버라서 ==열린 연결을 그대로 써요==. DNS·TCP·TLS를 건너뛰고 1왕복이면 끝나요.", "guess": {"ask": "HTML과 CSS가 다 왔어요. 그리기 전에 무엇을 만들까요?", "choices": ["DOM과 CSSOM", "새 TCP 연결"], "answer": ["DOM과 CSSOM"]}}, {"title": "그리기", "add": [{"id": "m8", "type": "arrow", "x": 302, "y": 442, "x2": 630, "y2": 456, "label": "GET /style.css", "size": 18}, {"id": "m9", "type": "arrow", "x": 630, "y": 481, "x2": 302, "y2": 495, "label": "200 OK + CSS", "size": 18}, {"id": "pcss", "type": "text", "x": 652, "y": 468, "label": "재사용 1왕복", "tone": "mute", "size": 18}, {"id": "s3", "type": "text", "x": 580, "y": 592, "label": "화면: 페이지 표시", "tone": "blue", "size": 18}, {"id": "rd", "type": "text", "x": 30, "y": 552, "label": "DOM + CSSOM → 렌더 트리 → 레이아웃 → 페인트", "tone": "red", "size": 20}], "note": "DOM과 CSSOM을 합쳐 렌더 트리를 만들고, 레이아웃으로 위치와 크기를 정하고, 페인트로 픽셀을 칠해요. 이제 **페이지가 보여요**. 연결은 다음 요청을 위해 열어 둬요."}]}
```
:::

세로줄은 세 참여자, 가로 화살표는 메시지예요. 아래로 갈수록 나중이에요. 오른쪽 글씨는 그 단계에 든 왕복 횟수, 맨 아래 줄은 브라우저가 지금 아는 것이에요. 빨간색이 이번 단계에서 생긴 것이에요.

그림에 다 못 적은 것도 있어요.

- **DNS**: 운영체제와 리졸버가 캐시를 먼저 봐요. 없으면 리졸버가 루트 → `com` → `example.com` 순으로 위임을 따라가며 물어요(RFC 1034 §5.3.3). 그래서 DNS의 왕복 수는 캐시 상태에 따라 0번부터 여러 번까지 달라요.
- **TCP의 마지막 확인 메시지(ACK)**는 따로 보내지 않고 첫 데이터(ClientHello)에 실어 보낼 수 있어요. 그래서 TCP는 1왕복이에요.
- **TLS**: 인증서에 적힌 이름이 접속한 호스트 이름과 맞는지, 믿을 만한 기관이 서명했는지 확인해요. TLS 1.3은 악수가 1왕복이라, 브라우저의 Finished 메시지에 첫 요청을 함께 실어 보내요.
- **파싱**: HTML을 다 받기 전부터 위에서부터 읽어요. 미리 읽기 스캐너(preload scanner)가 CSS·스크립트·글꼴 주소를 먼저 찾아 요청해요(MDN).

같은 순서를 내 컴퓨터 안에서 직접 돌려 봤어요. 먼저 연습용 자체 서명 인증서(self-signed certificate)를 만들어요. 인증서에 적는 이름은 내 컴퓨터 자신을 가리키는 `localhost` 이름이에요. 그 인증서로 작은 HTTPS 서버를 띄워요. 그다음 브라우저가 하는 일을 한 단계씩 손으로 해요.

```python
import re, socket, ssl, subprocess, threading
from http.client import HTTPResponse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

# 연습용 인증서: localhost 이름으로 하루짜리 자체 서명 인증서를 만들어요
subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
                "-keyout", "key.pem", "-out", "cert.pem", "-subj", "/CN=localhost",
                "-addext", "subjectAltName=DNS:localhost"], check=True, capture_output=True)

FILES = {"/": ("text/html", b'<html><head><link rel="stylesheet" href="/style.css"></head><body>Hi</body></html>'),
         "/style.css": ("text/css", b"body { color: teal }")}
seen = []                                    # 서버가 받은 요청마다 (상대 IP, 상대 포트)

class Server(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"            # 응답 뒤에도 연결을 열어 둬요
    def do_GET(self):
        seen.append(self.client_address)
        ctype, body = FILES.get(self.path, ("text/plain", b"not found"))
        self.send_response(200 if self.path in FILES else 404)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, *args):
        pass

httpd = ThreadingHTTPServer(("127.0.0.1", 0), Server)
sctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
sctx.load_cert_chain("cert.pem", "key.pem")
httpd.socket = sctx.wrap_socket(httpd.socket, server_side=True)
port = httpd.server_address[1]
threading.Thread(target=httpd.serve_forever, daemon=True).start()

def get(conn, path):
    conn.sendall(f"GET {path} HTTP/1.1\r\nHost: localhost\r\n\r\n".encode())
    res = HTTPResponse(conn)
    res.begin()
    return res.status, res.getheader("Content-Type"), res.read().decode()

host = "localhost"
ip = socket.getaddrinfo(host, port, socket.AF_INET, socket.SOCK_STREAM)[0][4][0]
print("2 DNS   ", host, "→", ip)
raw = socket.create_connection((ip, port))
print("3 TCP    연결됨 →", raw.getpeername()[0])
cctx = ssl.create_default_context(cafile="cert.pem")
conn = cctx.wrap_socket(raw, server_hostname=host)
print("4 TLS   ", conn.version(), "· 인증서 이름 확인 통과")
status, ctype, html = get(conn, "/")
print("5 HTTP   GET / →", status, ctype)
found = re.findall(r'href="([^"]+)"', html)
print("6 파싱   HTML에서 찾은 추가 파일:", found)
for path in found:
    status, ctype, css = get(conn, path)
    print("6 HTTP   GET", path, "→", status, ctype)
print("  서버가 받은 요청", len(seen), "개, 연결", len(set(seen)), "개")
print("  암호 라이브러리:", ssl.OPENSSL_VERSION)
```

실행 결과

```text
2 DNS    localhost → 127.0.0.1
3 TCP    연결됨 → 127.0.0.1
4 TLS    TLSv1.2 · 인증서 이름 확인 통과
5 HTTP   GET / → 200 text/html
6 파싱   HTML에서 찾은 추가 파일: ['/style.css']
6 HTTP   GET /style.css → 200 text/css
  서버가 받은 요청 2 개, 연결 1 개
  암호 라이브러리: LibreSSL 2.8.3
```

줄 앞 숫자는 그림의 단계예요. 몇 가지는 짚고 갈게요.

- **연결 재사용**: 서버는 요청 두 개를 받았지만 연결은 하나였어요. 두 번째 요청은 DNS·TCP·TLS를 건너뛰고 열린 연결로 바로 갔어요.
- **TLS 버전**: 이 맥의 Python 3.9는 오래된 암호 라이브러리(LibreSSL 2.8.3)를 써서 TLS 1.3을 지원하지 않아요(`ssl.HAS_TLSv1_3` 값이 False). 그래서 TLS 1.2로 맺었어요. TLS 1.2의 첫 악수는 2왕복이라 요청 전 왕복이 하나 더 들어요(RFC 5246 §7.3). 순서는 같아요.
- **이름 풀기**: 여기서 `localhost` 이름은 DNS 서버까지 가지 않고 운영체제의 hosts 설정에서 바로 풀렸어요. 정규식으로 링크를 찾은 부분은 진짜 HTML 파서를 흉내만 낸 거예요.

## 왜 이렇게 돼요?

1. **순서는 의존 관계가 정해요.** TCP는 IP 주소가 있어야 하고, TLS는 빠짐없이 순서대로 오는 바이트 통로가 있어야 하고, HTTPS 요청은 합의된 키가 있어야 하고, 그리기는 받은 바이트가 있어야 해요.
2. **악수마다 상대의 답을 기다려요.** 그래서 비용은 회선 속도보다 왕복 횟수와 거리로 정해져요. 처음 방문하면 요청 전에 2왕복(TCP + TLS 1.3), 첫 응답까지 최소 3왕복이고, 여기에 DNS 시간이 더해져요.
3. **그래서 빠르게 하는 방법은 왕복을 없애는 거예요.** DNS 캐시는 DNS 단계를, 연결 재사용(HTTP/1.1의 기본, RFC 9112 §9.3)은 DNS·TCP·TLS 단계를, HTTP 캐시는 요청까지 건너뛰게 해요. TLS 1.3이 1.2보다 빠른 이유도 악수 왕복이 하나 적어서예요.
4. **받는 대로 읽는 이유**: HTML은 앞에서부터 도착해요. 다 받을 때까지 기다리면 CSS와 스크립트를 요청하는 왕복이 그만큼 늦게 시작돼요.

::: why
"요청 한 번 = 왕복 한 번"이 아니에요. 처음 연결하는 호스트마다 DNS + TCP + TLS 왕복이 앞에 붙어요.
:::

## 이럴 땐 조심해요

멈춘 단계를 증상으로 찾는 표예요. 이유는 늘 같아요. **그 단계가 만들어야 할 값이 안 만들어졌어요.**

| 증상 | 멈춘 단계 | 없는 값 |
|---|---|---|
| 사이트를 찾을 수 없음 | DNS | IP 주소 (그런 이름이 없다는 응답) |
| 연결이 거부됨 | TCP | 연결 (그 포트를 듣는 프로그램이 없어 RST) |
| 인증서 오류 | TLS | 서버 확인 (이름이 다르거나 믿을 수 없는 서명) |
| 404, 500 화면 | HTTP | 원하는 자원 (응답 자체는 받음) |
| 흰 화면 | 파싱·그리기 | 화면 (CSS·스크립트를 못 받았거나 스크립트 오류) |

앞 코드에 이어서, 네 가지 실패를 일부러 일으켜 봤어요. 실패하면 오류의 종류 이름만 찍어요.

```python
def stop_at(step):
    try:
        step()
        return "통과"
    except Exception as e:
        return type(e).__name__

spare = socket.socket()
spare.bind(("127.0.0.1", 0))
closed = spare.getsockname()[1]              # 방금 비운 포트: 아무도 듣지 않아요
spare.close()
print("이름이 없는 호스트 →", stop_at(lambda: socket.getaddrinfo("no-such-host.invalid", 443)))
print("아무도 안 듣는 포트 →", stop_at(lambda: socket.create_connection(("127.0.0.1", closed))))
print("인증서 이름이 다름 →", stop_at(lambda: cctx.wrap_socket(socket.create_connection((ip, port)), server_hostname="www.example.com")))
print("없는 경로 요청     →", get(conn, "/nope")[0])
```

실행 결과

```text
이름이 없는 호스트 → gaierror
아무도 안 듣는 포트 → ConnectionRefusedError
인증서 이름이 다름 → SSLCertVerificationError
없는 경로 요청     → 404
```

표의 위 네 줄과 차례로 맞아요. `.invalid` 이름은 절대 존재하지 않도록 예약된 최상위 도메인이라 이름 풀기에서 멈췄어요. 404는 오류처럼 보여도 응답을 받았으니 HTTP 단계까지는 성공한 거예요.

- **다른 호스트**: CSS를 다른 도메인(예: CDN)에서 받으면 그 호스트에 대해 DNS·TCP·TLS를 다시 해요. MDN도 페이지가 참조하는 고유한 호스트 이름마다 DNS 조회가 필요하다고 적어요.
- **HTTP/3**: QUIC은 UDP 위에서 연결 맺기와 TLS 1.3 악수를 함께 해서 TCP와 TLS 단계를 합쳐요(RFC 9000).
- **스킴 없이 입력**: `example.com` 주소만 치면 http로 먼저 시도할지 https로 바로 갈지는 브라우저마다 달라요. http로 갔다가 301 응답으로 https에 옮겨지면 그만큼 왕복이 늘어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**처음 방문**

- DNS 조회가 필요해요
- TCP 1왕복 + TLS 1왕복
- HTML과 CSS를 모두 서버에서 받아요
:::
::: col
**같은 탭에서 곧 다시 요청**

- DNS 캐시에서 바로 찾아요
- 열린 연결 재사용: 악수 0번
- 캐시 헤더가 허락하면 요청도 생략해요
:::
::::

일상에서 비슷한 건 **단골 가게에 다시 전화하기**예요. 번호는 이미 단축 번호에 있고(DNS 캐시), 통화가 안 끊겼다면 다시 걸 필요도 없죠(연결 재사용). 지난번에 받은 메뉴판이 아직 유효하면 다시 달라고 할 필요도 없어요(HTTP 캐시).

::: fold
**JavaScript를 안다면**

JavaScript의 `fetch()` 함수는 이 중 DNS부터 HTTP 응답까지만 해요. 응답을 `Response` 객체로 돌려줄 뿐, 파싱과 그리기는 하지 않아요.

반대로 페이지의 스크립트가 오래 돌면 그리기가 그만큼 늦어져요. 스타일 계산·레이아웃·페인트와 스크립트 실행이 같은 메인 스레드(main thread)를 나눠 쓰기 때문이에요.
:::

## 스스로 확인해 봐요

::: check
처음 방문한 https 사이트에서 첫 HTML 바이트를 받기까지 최소 몇 번 왕복해야 할까요? 단계별로 나눠 보세요(TLS 1.3, DNS 제외).

3왕복이에요. TCP 악수 1, TLS 1.3 악수 1, HTTP 요청·응답 1이에요. 여기에 DNS 조회 시간이 앞에 더해져요.
:::

::: check
"인증서 오류"가 떴다면 DNS와 TCP 단계는 성공했다고 말할 수 있을까요? 왜 그럴까요?

네. 인증서는 TLS 단계에서 서버가 보내는 것이라, 받았다는 건 IP 주소를 얻었고 TCP 연결도 열렸다는 뜻이에요.
:::

::: check
위 실행 결과에서 서버가 요청 2개를 받았는데 연결은 1개였어요. 왜 그런지 설명해 보세요. CSS가 다른 호스트에 있었다면 어떻게 달라질까요?

두 요청이 같은 서버로 가서, 이미 열린 연결(`conn`)을 그대로 썼기 때문이에요. 다른 호스트였다면 그 호스트에 대해 DNS, TCP, TLS를 처음부터 다시 하고, 연결도 하나 더 생겨요.
:::

::: check
안 보고 단계를 순서대로 적고, 단계마다 다음 단계에 넘기는 값을 하나씩 적어 보세요.

URL 해석(호스트·포트) → DNS(IP 주소) → TCP(연결) → TLS(키, 서버 확인) → HTTP(HTML) → 파싱(DOM·CSSOM, 추가 파일) → 그리기(화면)예요.
:::
