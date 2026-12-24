---
{
  "title": "HTTP 요청과 상태 코드",
  "titleEn": "HTTP Request · Response · Status Codes",
  "summary": "요청 줄·헤더·본문으로 묻고, 세 자리 상태 코드로 답하는 웹의 약속이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["network","http","status-code","web"],
  "links": [
    {"to":"cs/tcp-udp","kind":"builds_on","reason":"HTTP/1.1 메시지는 TCP가 나르는 경계 없는 바이트 흐름 위의 글이라서, 헤더 끝은 빈 줄로, 본문 끝은 Content-Length 값으로 스스로 알려야 해요."},
    {"to":"cs/https-tls","kind":"then","reason":"HTTP 메시지는 그대로 보내면 중간에서 읽고 바꿀 수 있어요. HTTPS는 같은 HTTP 메시지를 TLS 암호 통로 안에 넣어 보내서 이 문제를 막아요."},
    {"to":"cs/cache-cdn","kind":"then","reason":"HTTP 응답의 Cache-Control 헤더와 304 상태 코드가 캐시에게 '가진 사본을 다시 써도 되는지'를 알려 줘요."},
    {"to":"cs/authn-authz","kind":"then","reason":"HTTP는 요청끼리 기억을 나누지 않아서 로그인 상태를 쿠키나 토큰 헤더로 매번 실어 보내야 하고, 인증 실패는 401, 권한 없음은 403으로 갈려요."},
    {"to":"javascript/callback-promise-async","kind":"related","reason":"fetch()의 Promise는 404나 500 응답에도 이행되고 네트워크가 끊길 때만 거부돼요. 그래서 HTTP 상태 코드는 response.ok 값으로 직접 확인해야 해요."}
  ],
  "sources": [
    {"title":"RFC 9110 HTTP Semantics — §7.2 Host, §9.2.1 Safe Methods, §9.2.2 Idempotent Methods, §15 Status Codes","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 9112 HTTP/1.1 — §2.1 Message Format, §3 Request Line, §3.2 Request Target, §4 Status Line, §9.3 Persistence","url":"https://www.rfc-editor.org/rfc/rfc9112","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"http.server — HTTP servers, Python documentation","url":"https://docs.python.org/3/library/http.server.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Window: fetch() method — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch","publisher":"Mozilla","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

브라우저가 서버에 "이 페이지 주세요"라고 할 때, 실제로는 어떤 글자를 보낼까요? 서버가 "그런 거 없어요"라고 답한 건 또 어떻게 알아챌까요?

TCP는 바이트를 빠짐없이 날라 줄 뿐, 그 바이트가 무슨 뜻인지는 정하지 않아요. 서버마다 말투가 다르면 브라우저는 서버마다 다른 코드를 가져야 하겠죠. HTTP는 **묻는 모양(요청)과 답하는 모양(응답)을 하나로 정한 약속**이에요. 응답 맨 앞의 세 자리 숫자만 봐도 성공인지, 다른 곳으로 가라는 건지, 요청 쪽 잘못인지, 서버 쪽 잘못인지 가릴 수 있어요.

## 이름부터 알고 가요

- **HTTP(Hypertext Transfer Protocol)**: 웹에서 요청과 응답을 주고받는 약속이에요. 여기서는 사람이 읽을 수 있는 글로 오가는 HTTP/1.1 버전을 봐요.
- **요청(request)**: 요청 줄(request line) 하나, 헤더(header) 줄 여러 개, 빈 줄, 그리고 필요하면 본문(body)이에요. 줄 끝은 CR, LF 두 글자예요(RFC 9112 §2.1).
- **요청 줄**: `메서드 대상 버전` 세 칸이에요. 메서드(method)는 하려는 일이에요. GET(가져오기), POST(처리해 달라고 보내기), PUT(통째로 바꿔 넣기), DELETE(지우기) 등이 있어요.
- **헤더**: `이름: 값` 모양의 덧붙임 정보예요. 그중 Host 헤더는 어느 사이트에 묻는지 적어요(RFC 9110 §7.2).
- **응답(response)**: 상태 줄(status line) `버전 코드 이유문구`, 헤더들, 빈 줄, 본문 순서예요(RFC 9112 §4).
- **상태 코드(status code)**: 세 자리 숫자이고, 첫 자리가 종류를 정해요(RFC 9110 §15). 1은 정보, 2는 성공, 3은 다른 곳으로 이동(redirection), 4는 요청 쪽 잘못(client error), 5는 서버 쪽 잘못(server error)이에요.

비유하면 HTTP는 **주문서 양식**이에요. 맨 윗줄에 "무엇을 어디에", 그 아래 칸마다 덧붙일 말, 한 줄 띄우고 본문을 써요. 답장 맨 위에는 결과 도장(200, 404)이 찍혀 와요.

## 한 칸씩 따라가 봐요

내 컴퓨터에 작은 서버를 띄웠어요. `/hello` 주소에는 "안녕"을, `/old` 주소에는 "/hello로 옮겼어요"를, 나머지 주소에는 "없어요"를 답해요. 요청 글자를 손으로 써서 하나씩 보내 볼게요.

::: sketch
```json
{"caption": "HTTP/1.1 요청을 한 줄씩 쓰고 응답을 받기: /hello → 200, /old → 301, /nope → 404", "kind": "frames", "width": 800, "height": 470, "frames": [{"title": "처음", "add": [{"id": "hl", "type": "text", "x": 26, "y": 30, "label": "요청 · 클라이언트가 써요", "size": 19}, {"id": "hr", "type": "text", "x": 416, "y": 30, "label": "응답 · 서버가 써요", "size": 19}, {"id": "pl", "type": "box", "x": 20, "y": 52, "w": 370, "h": 228, "tone": "mute"}, {"id": "pr", "type": "box", "x": 410, "y": 52, "w": 370, "h": 228, "tone": "mute"}, {"id": "eL", "type": "text", "x": 36, "y": 84, "label": "(아직 비어 있어요)", "tone": "mute", "size": 19}, {"id": "eR", "type": "text", "x": 426, "y": 84, "label": "(아직 비어 있어요)", "tone": "mute", "size": 19}, {"id": "c0", "type": "box", "x": 20, "y": 340, "w": 144, "h": 44, "label": "1xx", "size": 20}, {"id": "cl0", "type": "text", "x": 74, "y": 404, "label": "정보", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 174, "y": 340, "w": 144, "h": 44, "label": "2xx", "size": 20}, {"id": "cl1", "type": "text", "x": 228, "y": 404, "label": "성공", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 328, "y": 340, "w": 144, "h": 44, "label": "3xx", "size": 20}, {"id": "cl2", "type": "text", "x": 350, "y": 404, "label": "다른 곳으로", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 482, "y": 340, "w": 144, "h": 44, "label": "4xx", "size": 20}, {"id": "cl3", "type": "text", "x": 499, "y": 404, "label": "요청 쪽 잘못", "tone": "mute", "size": 18}, {"id": "c4", "type": "box", "x": 636, "y": 340, "w": 144, "h": 44, "label": "5xx", "size": 20}, {"id": "cl4", "type": "text", "x": 653, "y": 404, "label": "서버 쪽 잘못", "tone": "mute", "size": 18}], "note": "TCP 연결은 열려 있고 아직 아무것도 안 보냈어요. HTTP/1.1 요청은 **줄 단위 글**이에요. 줄 끝마다 CR, LF 두 글자가 붙어요.", "guess": {"ask": "요청 첫 줄에는 무엇이 들어갈까요?", "choices": ["메서드·대상·버전", "상태 코드", "본문"], "answer": ["메서드·대상·버전"]}}, {"title": "요청 줄", "remove": ["eL"], "add": [{"id": "q0", "type": "text", "x": 36, "y": 84, "label": "GET /hello HTTP/1.1", "tone": "red", "size": 19}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "메서드 GET · 대상 /hello · 버전 HTTP/1.1", "size": 19}], "note": "첫 줄은 **요청 줄**이에요. 하려는 일(GET), 대상(/hello), 버전(HTTP/1.1) 세 칸을 띄어 써요."}, {"title": "헤더 줄", "add": [{"id": "q0", "type": "text", "x": 36, "y": 84, "label": "GET /hello HTTP/1.1", "size": 19}, {"id": "q1", "type": "text", "x": 36, "y": 120, "label": "Host: 127.0.0.1", "tone": "red", "size": 19}, {"id": "q2", "type": "text", "x": 36, "y": 156, "label": "Connection: close", "tone": "red", "size": 19}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "Host = 어느 사이트에 묻나 · Connection: close = 답하고 끊어요", "size": 19}], "note": "그다음은 `이름: 값` 모양의 **헤더** 줄이에요. HTTP/1.1에서 ==Host 헤더는 꼭 써야 해요==. IP 하나에 사이트가 여럿일 수 있거든요.", "guess": {"ask": "헤더가 끝난 걸 서버는 어떻게 알까요?", "choices": ["빈 줄 하나", "연결이 끊겨서", "END라는 글자"], "answer": ["빈 줄 하나"]}}, {"title": "빈 줄 · 보내기", "add": [{"id": "q1", "type": "text", "x": 36, "y": 120, "label": "Host: 127.0.0.1", "size": 19}, {"id": "q2", "type": "text", "x": 36, "y": 156, "label": "Connection: close", "size": 19}, {"id": "q3", "type": "text", "x": 36, "y": 192, "label": "(빈 줄)", "tone": "red", "size": 19}, {"id": "wire", "type": "arrow", "x": 290, "y": 312, "x2": 510, "y2": 312, "label": "요청 보냄 →", "tone": "red", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "GET은 본문이 없어서 빈 줄에서 요청이 끝나요", "size": 19}], "note": "**빈 줄** 하나가 '헤더 끝'이라는 표시예요. GET은 본문이 없으니 여기서 요청이 끝나고, 서버로 넘어가요.", "guess": {"ask": "/hello가 있어요. 상태 코드 첫 자리는?", "choices": ["2", "3", "4"], "answer": ["2"]}}, {"title": "상태 줄", "remove": ["eR"], "add": [{"id": "q3", "type": "text", "x": 36, "y": 192, "label": "(빈 줄)", "tone": "mute", "size": 19}, {"id": "r0", "type": "text", "x": 426, "y": 84, "label": "HTTP/1.1 200 OK", "tone": "red", "size": 19}, {"id": "wire", "type": "arrow", "x": 510, "y": 312, "x2": 290, "y2": 312, "label": "← 응답 옴", "tone": "red", "size": 18}, {"id": "c1", "type": "box", "x": 174, "y": 340, "w": 144, "h": 44, "label": "2xx", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "cl1", "type": "text", "x": 228, "y": 404, "label": "성공", "tone": "blue", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "첫 자리 2 = 성공", "size": 19}], "note": "서버의 첫 줄은 **상태 줄**이에요. 버전, 세 자리 코드, 이유문구 순서예요. 코드 첫 자리(==2==)가 성공을 뜻해요."}, {"title": "헤더 · 본문", "add": [{"id": "r0", "type": "text", "x": 426, "y": 84, "label": "HTTP/1.1 200 OK", "size": 19}, {"id": "r1", "type": "text", "x": 426, "y": 120, "label": "Content-Length: 6", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 426, "y": 156, "label": "(빈 줄)", "tone": "red", "size": 19}, {"id": "r3", "type": "text", "x": 426, "y": 192, "label": "안녕", "tone": "red", "size": 19}, {"id": "wire", "type": "arrow", "x": 510, "y": 312, "x2": 290, "y2": 312, "label": "← 응답 옴", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "본문 6바이트 = '안녕' (UTF-8로 한 글자 3바이트)", "size": 19}], "note": "헤더, 빈 줄, 본문이 이어져요. `Content-Length: 6` 줄이 '본문은 **6바이트**'라고 알려 줘서, 받는 쪽은 딱 그만큼 읽고 끝내요.", "guess": {"ask": "/old는 /hello로 옮겼어요. 첫 자리는?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "/old → 301", "add": [{"id": "q0", "type": "text", "x": 36, "y": 84, "label": "GET /old HTTP/1.1", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 426, "y": 84, "label": "HTTP/1.1 301 Moved Permanently", "tone": "red", "size": 19}, {"id": "r1", "type": "text", "x": 426, "y": 120, "label": "Location: /hello", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 426, "y": 156, "label": "Content-Length: 0", "tone": "red", "size": 19}, {"id": "r3", "type": "text", "x": 426, "y": 192, "label": "(빈 줄)", "tone": "mute", "size": 19}, {"id": "r4", "type": "text", "x": 426, "y": 228, "label": "(본문 없음)", "tone": "red", "size": 19}, {"id": "c1", "type": "box", "x": 174, "y": 340, "w": 144, "h": 44, "label": "2xx", "size": 20}, {"id": "cl1", "type": "text", "x": 228, "y": 404, "label": "성공", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 328, "y": 340, "w": 144, "h": 44, "label": "3xx", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "cl2", "type": "text", "x": 350, "y": 404, "label": "다른 곳으로", "tone": "blue", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "브라우저는 Location 주소(/hello)로 다시 요청해요", "size": 19}], "note": "/old 주소를 물으면 코드(**301**)가 와요. 첫 자리(==3==)는 '다른 곳으로 가세요'예요. 본문 대신 `Location` 헤더에 새 주소가 있어요.", "guess": {"ask": "/nope는 없는 주소예요. 첫 자리는?", "choices": ["3", "4", "5"], "answer": ["4"]}}, {"title": "/nope → 404", "remove": ["r4"], "add": [{"id": "q0", "type": "text", "x": 36, "y": 84, "label": "GET /nope HTTP/1.1", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 426, "y": 84, "label": "HTTP/1.1 404 Not Found", "tone": "red", "size": 19}, {"id": "r1", "type": "text", "x": 426, "y": 120, "label": "Content-Length: 0", "size": 19}, {"id": "r2", "type": "text", "x": 426, "y": 156, "label": "(빈 줄)", "tone": "mute", "size": 19}, {"id": "r3", "type": "text", "x": 426, "y": 192, "label": "(본문 없음)", "tone": "mute", "size": 19}, {"id": "c2", "type": "box", "x": 328, "y": 340, "w": 144, "h": 44, "label": "3xx", "size": 20}, {"id": "cl2", "type": "text", "x": 350, "y": 404, "label": "다른 곳으로", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 482, "y": 340, "w": 144, "h": 44, "label": "4xx", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "cl3", "type": "text", "x": 499, "y": 404, "label": "요청 쪽 잘못", "tone": "blue", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "4는 요청 쪽 문제, 5는 서버가 처리하다 실패한 경우예요", "size": 19}], "note": "없는 주소(/nope)에는 코드(**404**)가 와요. 첫 자리(==4==)는 요청 쪽 잘못이에요. 서버가 고장 나서 못 답했다면 5로 시작했을 거예요."}]}
```
:::

왼쪽은 클라이언트가 쓴 요청, 오른쪽은 서버의 응답이에요. 빨간 줄이 방금 쓴 줄이고, 아래 띠는 상태 코드 첫 자리의 다섯 종류예요. 간단히 하려고 서버가 실제로 붙이는 `Date`, `Server` 헤더는 그림과 출력에서 뺐어요.

같은 일을 코드로 해 봤어요.

```python
import socket, threading
from http.server import BaseHTTPRequestHandler, HTTPServer

# 주소마다 (상태 코드, 덧붙일 헤더, 본문)
ROUTES = {"/hello": (200, {}, "안녕"), "/old": (301, {"Location": "/hello"}, "")}

class Server(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def do_GET(self):
        code, headers, text = ROUTES.get(self.path, (404, {}, ""))
        body = text.encode()                          # UTF-8 바이트로 바꿔요
        self.send_response(code)                      # 상태 줄
        for name, value in headers.items():
            self.send_header(name, value)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()                            # 빈 줄
        self.wfile.write(body)
    def log_message(self, *args):
        pass

srv = HTTPServer(("127.0.0.1", 0), Server)
threading.Thread(target=srv.serve_forever, daemon=True).start()

def ask(path):
    req = f"GET {path} HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n"
    with socket.create_connection(srv.server_address) as s:
        s.sendall(req.encode())
        data = b""
        while True:
            chunk = s.recv(4096)
            if not chunk:
                break
            data += chunk
    head, _, body = data.partition(b"\r\n\r\n")       # 빈 줄이 헤더와 본문의 경계
    print(">>", req.split("\r\n")[0])
    for line in head.decode().split("\r\n"):
        if not line.startswith(("Date:", "Server:")):   # 실행마다 바뀌는 줄은 빼요
            print("  ", line)
    print("   본문:", body.decode() or "(없음)")

for path in ["/hello", "/old", "/nope"]:
    ask(path)
srv.shutdown()
```

실행 결과

```text
>> GET /hello HTTP/1.1
   HTTP/1.1 200 OK
   Content-Length: 6
   본문: 안녕
>> GET /old HTTP/1.1
   HTTP/1.1 301 Moved Permanently
   Location: /hello
   Content-Length: 0
   본문: (없음)
>> GET /nope HTTP/1.1
   HTTP/1.1 404 Not Found
   Content-Length: 0
   본문: (없음)
```

"안녕" 두 글자는 UTF-8로 6바이트라서 `Content-Length: 6` 줄이 붙었어요. HTTP/1.1은 기본으로 연결을 열어 두기 때문에(RFC 9112 §9.3), 받는 쪽은 이 길이만큼 읽고 본문이 끝났다고 판단해요.

## 왜 이렇게 돼요?

1. **첫 자리 분류**: 처음 보는 코드도 첫 자리만 알면 대응할 수 있어요. RFC 9110 §15는 모르는 코드를 같은 종류의 x00 코드처럼 다루라고 해요. 모르는 299를 받으면 200처럼요.
2. **Host 헤더**: IP 주소 하나에 사이트 여러 개가 살 수 있어요. 그래서 어느 사이트에 묻는지를 요청에 적어요.
3. **빈 줄과 길이**: TCP에는 메시지 경계가 없어요. 그래서 헤더 끝은 빈 줄로, 본문 끝은 `Content-Length` 값으로 HTTP가 스스로 알려요.
4. **요청끼리 독립(stateless)**: 서버는 요청 사이를 기억하지 않아요. 그래서 서버를 여러 대로 늘리기 쉽고, 로그인 상태는 쿠키나 토큰 헤더로 매번 실어 보내요.

## 이럴 땐 조심해요

- **Host가 빠지면**: HTTP/1.1 요청에 Host 헤더가 없으면 서버는 400(Bad Request)으로 답해야 해요(RFC 9112 §3.2).
- **다시 보내도 되는 요청**: 안전한 메서드(safe method)는 서버 상태를 바꾸지 않겠다고 약속한 메서드로, GET, HEAD, OPTIONS, TRACE예요(RFC 9110 §9.2.1). 멱등 메서드(idempotent method)는 여러 번 보내도 한 번 보낸 것과 결과가 같은 메서드로, PUT, DELETE와 안전한 메서드들이에요(§9.2.2). POST는 아니에요. 답을 못 받았다고 POST 주문을 자동으로 다시 보내면 주문이 두 번 생길 수 있어요.
- **401과 403**: 401(Unauthorized)은 "누구인지 확인할 정보가 없거나 틀렸어요", 403(Forbidden)은 "누군지는 알지만 허락하지 않아요"예요.
- **길이가 틀리면**: `Content-Length` 값이 실제보다 크면 받는 쪽은 오지 않을 바이트를 기다려요. 작으면 남은 바이트가 다음 응답 앞에 섞여요.
- **HTTP/2, HTTP/3**: 메서드와 상태 코드의 뜻(RFC 9110)은 같고, 바이트로 싣는 모양만 달라요.

::: fold
**JavaScript를 안다면**

`fetch()` 함수는 404 응답도 "응답을 받았다"로 보고 Promise를 이행해요. 연결 자체가 안 될 때만 거부해요. 그래서 `if (!r.ok)` 검사를 직접 넣어야 해요.

```js
import http from "node:http";

const srv = http.createServer((req, res) => {
  res.statusCode = 404;
  res.end();
});
srv.listen(0, "127.0.0.1", async () => {
  const r = await fetch(`http://127.0.0.1:${srv.address().port}/nope`);
  console.log("/nope 이행(fulfilled) · status", r.status, "· ok", r.ok);
  try {
    await fetch("http://127.0.0.1:1/");   // 아무도 안 듣는 포트
  } catch (e) {
    console.log("포트 1 거부(rejected)", e.name);
  }
  srv.close();
});
```

실행 결과

```text
/nope 이행(fulfilled) · status 404 · ok false
포트 1 거부(rejected) TypeError
```
:::

## 스스로 확인해 봐요

::: check
`GET /a HTTP/1.1` 요청에 Host 헤더가 없으면 HTTP/1.1 서버는 어떻게 답해야 할까요? 왜 그런 규칙이 있을까요?

400(Bad Request)으로 답해야 해요(RFC 9112 §3.2). IP 하나에 여러 사이트가 있을 수 있어서, Host 값이 없으면 어느 사이트의 /a인지 알 수 없거든요.
:::

::: check
결제 요청이 시간 초과로 끝났어요. 클라이언트가 자동으로 다시 보내도 되는 메서드는 PUT과 POST 중 어느 쪽일까요?

PUT이에요. 멱등이라 두 번 보내도 결과가 한 번 보낸 것과 같아요. POST는 멱등이 아니어서 결제가 두 번 될 수 있어요.
:::

::: check
안 보고 `/old` 주소에 대한 301 응답 전체(상태 줄, 헤더, 빈 줄)를 써 보세요.

`HTTP/1.1 301 Moved Permanently`, `Location: /hello`, `Content-Length: 0`, 그리고 빈 줄 하나예요.
:::
