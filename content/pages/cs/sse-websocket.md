---
{
  "title": "SSE와 웹소켓: 서버가 먼저 말하는 길",
  "titleEn": "SSE and WebSocket: letting the server speak first",
  "summary": "연결을 한 번 열어 두고 서버가 먼저 보내요. SSE는 HTTP 응답을 열어 두고, 웹소켓은 HTTP를 떠나 양쪽이 보내요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sse","websocket","http","streaming","realtime"],
  "asOf": "2026-12-23",
  "reviewAfter": "2027-06-23",
  "links": [
    {"to":"cs/http","kind":"builds_on","reason":"HTTP는 요청이 있어야 응답이 가요. SSE는 그 응답 하나를 끝내지 않는 것이고, 웹소켓은 HTTP 요청으로 시작해 상태 코드 101로 HTTP를 떠나는 것이라, 요청 줄·헤더·상태 코드를 읽을 줄 알아야 해요."},
    {"to":"cs/async-jobs-polling","kind":"builds_on","reason":"폴링은 클라이언트가 간격을 두고 계속 묻는 방법이에요. 묻는 횟수와 늦게 아는 시간 사이의 줄다리기를 먼저 보면, 연결을 열어 두는 두 길이 무엇을 없애는지 보여요."},
    {"to":"cs/tcp-udp","kind":"builds_on","reason":"웹소켓은 TCP의 바이트 흐름 위에 프레임이라는 경계를 얹은 것이에요. TCP가 순서와 재전송을 맡는다는 걸 알면 프레임 머리에 길이와 종류만 있는 이유가 보여요."},
    {"to":"ai-llm/mcp","kind":"applies","reason":"MCP의 Streamable HTTP는 POST 요청 하나에 JSON 하나 또는 text/event-stream 응답으로 답해요. 이 문서의 이벤트 스트림 형식이 그대로 쓰이는 자리예요."},
    {"to":"cs/webrtc","kind":"then","reason":"SSE와 웹소켓은 브라우저와 서버 사이의 길이에요. 브라우저끼리 음성·영상을 직접 주고받을 때는 WebRTC로 넘어가고, 그 연결을 맺는 신호를 흔히 웹소켓으로 날라요."},
    {"to":"javascript/event-loop","kind":"related","reason":"도착한 이벤트와 프레임은 브라우저의 태스크 큐에 줄을 서서 하나씩 처리돼요. 표준이 이벤트마다 '태스크를 큐에 넣는다'고 적은 자리가 이벤트 루프와 만나는 곳이에요."}
  ],
  "sources": [
    {"title":"HTML Living Standard — §9.2 Server-sent events (9.2.1–9.2.7), last updated 2026-12-21","url":"https://html.spec.whatwg.org/multipage/server-sent-events.html","publisher":"WHATWG","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 6455 The WebSocket Protocol — §1.1–1.8, §4.1, §5.1–5.7, §7.2.3, §10.1–10.8","url":"https://www.rfc-editor.org/rfc/rfc6455","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8441 Bootstrapping WebSockets with HTTP/2 — §1, §4, §5","url":"https://www.rfc-editor.org/rfc/rfc8441","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 9113 HTTP/2 — §6.5.2 SETTINGS_MAX_CONCURRENT_STREAMS, §8.6 The Upgrade Header Field","url":"https://www.rfc-editor.org/rfc/rfc9113","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 9110 HTTP Semantics — §7.8 Upgrade, §15.2.2 101 Switching Protocols","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 6202 Known Issues and Best Practices for the Use of Long Polling and Streaming in Bidirectional HTTP — §2.1, §2.2","url":"https://www.rfc-editor.org/rfc/rfc6202","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"WebSockets Living Standard — the WebSocket interface, §5 Ping and Pong frames, last updated 2026-12-21","url":"https://websockets.spec.whatwg.org/","publisher":"WHATWG","kind":"official","accessed":"2026-12-23"},
    {"title":"Fetch Living Standard — request method (\"Unless stated otherwise it is GET\")","url":"https://fetch.spec.whatwg.org/","publisher":"WHATWG","kind":"official","accessed":"2026-12-23"},
    {"title":"Using server-sent events","url":"https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"},
    {"title":"EventSource","url":"https://developer.mozilla.org/en-US/docs/Web/API/EventSource","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"},
    {"title":"The WebSocket API (WebSockets)","url":"https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"},
    {"title":"Writing WebSocket servers","url":"https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_servers","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"},
    {"title":"Using the Fetch API — Streaming the response body","url":"https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"},
    {"title":"WebTransport API","url":"https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"},
    {"title":"WebSocket Security Cheat Sheet","url":"https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-23"},
    {"title":"WebSocket proxying","url":"https://nginx.org/en/docs/http/websocket.html","publisher":"nginx","kind":"official","accessed":"2026-12-23"},
    {"title":"Module ngx_http_proxy_module — proxy_buffering, proxy_read_timeout","url":"https://nginx.org/en/docs/http/ngx_http_proxy_module.html","publisher":"nginx","kind":"official","accessed":"2026-12-23"},
    {"title":"MCP Specification 2026-07-28 — Transports: Streamable HTTP","url":"https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http","publisher":"Model Context Protocol","kind":"official","accessed":"2026-12-23"},
    {"title":"Streaming messages (Claude API docs)","url":"https://platform.claude.com/docs/en/build-with-claude/streaming","publisher":"Anthropic","kind":"official","accessed":"2026-12-23"},
    {"title":"Setting up a streaming transcription (Amazon Transcribe Developer Guide)","url":"https://docs.aws.amazon.com/transcribe/latest/dg/streaming-setting-up.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-23"}
  ]
}
---
## 왜 필요해요?

채팅 화면에서는 답이 한 글자씩 흘러나오고, 주문 화면의 "결제 완료"는 새로고침 없이 "배송 출발"로 바뀌죠. 그런데 [HTTP](/wiki/cs/http)는 클라이언트가 물어야 서버가 답하는 약속이에요. 서버는 새 소식이 생겨도 먼저 말을 걸 수 없어요.

가장 쉬운 우회는 계속 물어보는 **폴링**이에요([비동기 작업과 진행 조회](/wiki/cs/async-jobs-polling)). 하지만 빨리 알고 싶을수록 자주 물어야 하고, 그만큼 서버와 네트워크가 헛일을 해요(RFC 6202 §2.1).

그래서 **연결을 한 번 열어 두고, 소식이 생길 때마다 서버가 보내는** 길이 두 개 생겼어요. 두 길이 선 위에서 실제로 무엇을 주고받는지 한 줄씩 따라가 봐요.

## 이름부터 알고 가요

- **폴링(polling)**: 클라이언트가 일정한 간격으로 "바뀐 것 있어요?" 하고 요청을 보내는 방식이에요.
- **롱 폴링(long polling)**: 서버가 소식이 생기거나 정한 시간이 다 될 때까지 응답을 미루는 폴링이에요. 응답을 받은 클라이언트는 곧 다음 요청을 걸어 둬요(RFC 6202 §2.1).
- **서버 전송 이벤트(Server-Sent Events, SSE)**: 서버가 HTTP 응답 하나를 끝내지 않고 열어 둔 채, 이벤트를 글자로 계속 흘려보내는 방식이에요. 이 응답 본문의 형식을 이벤트 스트림(`text/event-stream`)이라 부르고, 브라우저에서 이걸 받는 창구가 `EventSource` 인터페이스예요(WHATWG HTML 표준 §9.2).
- **웹소켓(WebSocket)**: HTTP 요청 하나로 시작해서, 같은 TCP 연결을 양쪽이 아무 때나 보낼 수 있는 길로 바꾸는 프로토콜이에요. RFC 6455가 정해요.
- **여는 핸드셰이크(opening handshake)와 업그레이드(upgrade)**: 클라이언트가 `Upgrade: websocket` 헤더로 "이 연결의 약속을 바꾸자"고 청하고, 서버가 상태 코드 **101**(Switching Protocols)로 받아들이는 절차예요.
- **프레임(frame)**: 웹소켓이 데이터를 싣는 단위예요. 머리에 종류 번호(opcode)와 길이가 붙어요. 글자(text)와 바이트(binary) 프레임이 있고, 제어용으로 닫기(close)·핑(ping)·퐁(pong) 프레임이 있어요.
- **마스킹(masking)**: 클라이언트가 보내는 프레임의 내용을 4바이트 키와 XOR(두 비트가 다르면 1) 해서 싣는 규칙이에요.
- **핑·퐁(ping/pong)**: 핑을 받으면 퐁으로 답해야 하는 제어 프레임이에요. 연결이 살아 있는지 확인할 때 써요.
- **단방향(unidirectional)·양방향(bidirectional)·전이중(full-duplex)**: 한쪽만 보내면 단방향, 양쪽이 보내면 양방향, 양쪽이 서로 기다리지 않고 동시에 보낼 수 있으면 전이중이에요. SSE는 서버에서 클라이언트로 가는 단방향이고, 웹소켓은 RFC 6455의 말로 "양쪽이 상대와 상관없이 마음대로 보내는" 길이에요.

비유하면 SSE는 **라디오**예요. 주파수를 한 번 맞추면 방송국만 계속 말해요. 웹소켓은 **전화**예요. 한 번 연결하면 둘 다 아무 때나 말해요.

## 처음엔 이렇게 생겼어요

쇼핑몰(`shop.example`)의 주문 42번 화면이 열려 있어요. 서버는 이 주문의 상태를 세 번 알려 주려고 해요.

| 순서 | 보낼 값 | 뜻 |
|---|---|---|
| 1 | `paid` | 결제 완료 |
| 2 | `packed` | 포장 완료 |
| 3 | `shipped` | 배송 출발 |

화면은 비어 있고 열린 연결도 아직 없어요. 같은 세 소식을 SSE로 한 번, 웹소켓으로 한 번 보내 볼게요. 주소와 값은 예시예요.

## 한 칸씩 따라가 봐요

먼저 SSE예요. 규칙은 하나예요. **브라우저는 GET을 한 번 보내고, 서버는 그 응답을 닫지 않은 채 "줄 몇 개 + 빈 줄"을 이벤트 하나로 흘려보내요.**

::: sketch
```json
{"caption": "SSE: GET 한 번으로 연 응답에 상태 셋이 흘러오고, 끊기면 브라우저가 이어받아요", "kind": "frames", "width": 760, "height": 464, "frames": [{"title": "처음", "add": [{"id": "browser", "type": "box", "x": 16, "y": 10, "w": 170, "h": 46, "label": "브라우저", "size": 20}, {"id": "server", "type": "box", "x": 574, "y": 10, "w": 170, "h": 46, "label": "서버", "size": 20}, {"id": "idle", "type": "text", "x": 312, "y": 33, "label": "열린 연결 없음", "tone": "gray", "size": 18}, {"id": "panel", "type": "box", "x": 16, "y": 68, "w": 728, "h": 220}, {"id": "w0", "type": "text", "x": 50, "y": 90, "label": "(아직 아무것도 지나가지 않았어요)", "tone": "gray", "size": 18}, {"id": "cl", "type": "box", "x": 16, "y": 298, "w": 430, "h": 154}, {"id": "cr", "type": "box", "x": 458, "y": 298, "w": 286, "h": 154}, {"id": "clh", "type": "text", "x": 30, "y": 322, "label": "브라우저가 기억하는 것", "size": 19}, {"id": "crh", "type": "text", "x": 472, "y": 322, "label": "화면: 주문 42", "size": 19}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CONNECTING (0)", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "마지막 이벤트 ID: (없음)", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "다시 연결 전 대기: 브라우저가 정한 값", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "보낸 HTTP 요청: 0번", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "(비어 있어요)", "tone": "gray", "size": 18}], "note": "주문 42번 화면이 열렸어요. 페이지가 받는 창구(`EventSource`)를 만들면 브라우저는 상태를 **CONNECTING(0)**으로 두고 연결을 준비해요. 선 위에는 아직 아무것도 없어요.", "guess": {"ask": "브라우저가 맨 처음 보내는 것은 무엇일까요?", "choices": ["GET 요청 하나", "빈 이벤트", "아무것도 안 보내요"], "answer": ["GET 요청 하나"]}}, {"title": "GET 한 번", "remove": ["idle"], "add": [{"id": "flow", "type": "arrow", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "blue", "label": "HTTP 요청", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "브라우저 → 서버", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "GET /orders/42/events HTTP/1.1", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Host: shop.example", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "Accept: text/event-stream", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "보낸 HTTP 요청: 1번", "tone": "red", "size": 18}], "note": "브라우저가 **GET 요청 하나**를 보내요. `Accept: text/event-stream` 헤더는 브라우저가 붙여도 된다고(may) 표준에 적혀 있어요. 이 뒤로 브라우저는 ==더 묻지 않아요==."}, {"title": "응답이 열려요", "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "HTTP 응답 (끝내지 않아요)", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "서버 → 브라우저", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "HTTP/1.1 200 OK", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Content-Type: text/event-stream", "tone": "red", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "(빈 줄: 여기부터 본문이고, 서버가 닫지 않아요)", "tone": "gray", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": ": order 42", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "retry: 3000", "tone": "red", "size": 18}, {"id": "w6", "type": "text", "x": 50, "y": 240, "label": "(빈 줄)", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "tone": "red", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "다시 연결 전 대기: 3000 ms", "tone": "red", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "보낸 HTTP 요청: 1번", "size": 18}], "note": "서버가 **200**과 `Content-Type: text/event-stream` 헤더로 답하고 ==응답을 끝내지 않아요==. 상태는 **OPEN(1)**이 돼요. 콜론으로 시작하는 줄은 주석이라 무시하고, `retry: 3000` 줄은 끊겼을 때 기다릴 시간을 3000 ms로 정해요.", "guess": {"ask": "data: paid 줄이 도착했어요. 화면에는 언제 뜰까요?", "choices": ["줄이 오자마자", "빈 줄이 온 뒤"], "answer": ["빈 줄이 온 뒤"]}}, {"title": "첫 이벤트", "remove": ["w5", "w6"], "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "같은 응답의 다음 줄", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "id: 1", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "event: status", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "data: paid", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "(빈 줄) → 이벤트 하나 완성", "tone": "red", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "마지막 이벤트 ID: 1", "tone": "red", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "다시 연결 전 대기: 3000 ms", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "paid", "tone": "red", "size": 18}], "note": "첫 소식이에요. `id`, `event`, `data` 줄이 차례로 오고, **빈 줄**이 와야 이벤트 하나가 완성돼요. 그제야 화면에 값(`paid`)이 뜨고, 브라우저는 ==마지막 이벤트 ID를 1로== 적어 둬요. 그사이 브라우저는 아무것도 묻지 않았어요."}, {"title": "주석 줄과 둘째 이벤트", "add": [{"id": "w1", "type": "text", "x": 50, "y": 115, "label": ": keep-alive", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "(빈 줄)", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "id: 2", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "event: status", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "data: packed", "size": 18}, {"id": "w6", "type": "text", "x": 50, "y": 240, "label": "(빈 줄) → 이벤트 하나 완성", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "마지막 이벤트 ID: 2", "tone": "red", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "paid", "size": 18}, {"id": "r1", "type": "text", "x": 472, "y": 380, "label": "packed", "tone": "red", "size": 18}], "note": "조용한 동안 서버가 주석 줄(`: keep-alive`)을 보내요. 화면에는 아무 일도 없지만, 중간 장비가 조용한 연결을 끊지 않게 해 줘요. 이어서 둘째 소식(`packed`)이 빈 줄과 함께 완성돼요. 마지막 이벤트 ID는 **2**예요.", "guess": {"ask": "셋째 이벤트가 빈 줄 전에 끊기면, 이미 온 data 줄은 어떻게 될까요?", "choices": ["화면에 떠요", "버려져요"], "answer": ["버려져요"]}}, {"title": "도중에 끊김", "remove": ["w5", "w6"], "add": [{"id": "flow", "type": "line", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "red", "label": "연결이 끊겼어요", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "id: 3", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "event: status", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "data: shipped", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "✕ 빈 줄이 오기 전에 끊겼어요 → 덜 온 이벤트는 버려요", "tone": "red", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CONNECTING (0)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "마지막 이벤트 ID: 2", "size": 18}, {"id": "r1", "type": "text", "x": 472, "y": 380, "label": "packed", "size": 18}], "note": "셋째 소식이 오다가 **빈 줄 전에** 연결이 끊겼어요. 덜 온 이벤트는 ==버려져요==. 화면에 셋째 값은 뜨지 않고, 마지막 이벤트 ID도 **2** 그대로예요. 브라우저는 상태를 CONNECTING(0)으로 돌리고 3000 ms를 기다려요.", "guess": {"ask": "다시 연결하는 요청에 붙는 헤더는 무엇일까요?", "choices": ["Last-Event-ID: 2", "Last-Event-ID: 3", "안 붙어요"], "answer": ["Last-Event-ID: 2"]}}, {"title": "스스로 다시 연결", "add": [{"id": "flow", "type": "arrow", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "blue", "label": "새 HTTP 요청", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "브라우저 → 서버 (3000 ms 기다린 뒤, 스스로)", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "GET /orders/42/events HTTP/1.1", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Host: shop.example", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "Accept: text/event-stream", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "Last-Event-ID: 2", "tone": "red", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CONNECTING (0)", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "보낸 HTTP 요청: 2번", "tone": "red", "size": 18}], "note": "시키지 않아도 브라우저가 **스스로 다시 요청**해요. 이번에는 `Last-Event-ID: 2` 헤더가 붙어요. \"2번까지는 받았어요\"라는 뜻이에요."}, {"title": "이어받기", "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "새 응답 (다시 열어 둬요)", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "서버 → 브라우저", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "HTTP/1.1 200 OK", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "(머리말과 retry 줄은 처음과 같아요)", "tone": "gray", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "id: 3", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "event: status", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "data: shipped", "size": 18}, {"id": "w6", "type": "text", "x": 50, "y": 240, "label": "data: track KR123", "size": 18}, {"id": "w7", "type": "text", "x": 50, "y": 265, "label": "(빈 줄) → 이벤트 하나 완성", "tone": "red", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "마지막 이벤트 ID: 3", "tone": "red", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "보낸 HTTP 요청: 2번", "size": 18}, {"id": "r2", "type": "text", "x": 472, "y": 408, "label": "shipped · track KR123", "tone": "red", "size": 18}], "note": "서버가 그 헤더를 보고 3번부터 보내요. 이건 표준이 아니라 서버가 짜 둔 동작이에요. `data` 줄이 두 개라 값은 줄바꿈으로 이어진 두 줄이에요. 빈 줄이 오자 화면에 뜨고, 마지막 이벤트 ID는 **3**이 돼요."}, {"title": "닫기", "remove": ["flow", "w2", "w3", "w4", "w5", "w6", "w7"], "add": [{"id": "idle", "type": "text", "x": 335, "y": 33, "label": "연결 닫음", "tone": "gray", "size": 18}, {"id": "w0", "type": "text", "x": 50, "y": 90, "label": "(페이지가 close()를 불러 연결을 닫았어요)", "tone": "gray", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "(이제 브라우저는 다시 연결하지 않아요)", "tone": "gray", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CLOSED (2)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "마지막 이벤트 ID: 3", "size": 18}, {"id": "r2", "type": "text", "x": 472, "y": 408, "label": "shipped · track KR123", "size": 18}], "note": "주문이 끝나 페이지가 연결을 닫아요. 상태는 **CLOSED(2)**이고 브라우저는 더 다시 연결하지 않아요. 소식 셋을 받는 동안 보낸 요청은 처음 한 번과 끊긴 뒤 한 번, ==모두 두 번==이에요."}]}
```
:::

가운데 상자가 이번 단계에 선 위를 지나가는 글자예요. 파란 줄은 보내는 방향, 빨간 줄은 눈여겨볼 곳이에요. 아래 왼쪽은 브라우저가 기억하는 값, 오른쪽은 화면이에요.

이번에는 웹소켓이에요. **HTTP 요청과 응답을 한 번 주고받아 약속을 바꾼 다음, 같은 연결에서 양쪽이 프레임을 보내요.** 두 자리씩 적힌 것은 바이트를 16진수로 쓴 거예요.

::: sketch
```json
{"caption": "웹소켓: HTTP로 핸드셰이크한 뒤 같은 연결에서 양쪽이 프레임을 보내고, Close 프레임으로 닫아요", "kind": "frames", "width": 760, "height": 464, "frames": [{"title": "처음", "add": [{"id": "browser", "type": "box", "x": 16, "y": 10, "w": 170, "h": 46, "label": "브라우저", "size": 20}, {"id": "server", "type": "box", "x": 574, "y": 10, "w": 170, "h": 46, "label": "서버", "size": 20}, {"id": "idle", "type": "text", "x": 312, "y": 33, "label": "열린 연결 없음", "tone": "gray", "size": 18}, {"id": "panel", "type": "box", "x": 16, "y": 68, "w": 728, "h": 220}, {"id": "w0", "type": "text", "x": 50, "y": 90, "label": "(아직 아무것도 지나가지 않았어요)", "tone": "gray", "size": 18}, {"id": "cl", "type": "box", "x": 16, "y": 298, "w": 430, "h": 154}, {"id": "cr", "type": "box", "x": 458, "y": 298, "w": 286, "h": 154}, {"id": "clh", "type": "text", "x": 30, "y": 322, "label": "브라우저가 기억하는 것", "size": 19}, {"id": "crh", "type": "text", "x": 472, "y": 322, "label": "화면: 주문 42", "size": 19}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CONNECTING (0)", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "이 연결이 쓰는 약속: (아직 없음)", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "보낸 프레임 0개 · 받은 프레임 0개", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "(비어 있어요)", "tone": "gray", "size": 18}], "note": "같은 화면을 이번에는 웹소켓으로 열어요. 상태는 **CONNECTING(0)**이에요. 브라우저는 먼저 서버와 TCP 연결을 맺어요(주소가 `wss://` 꼴이면 TLS도요). 그림은 그 뒤에 선 위로 가는 것부터 따라가요.", "guess": {"ask": "웹소켓 연결에서 선 위로 가는 첫 메시지는 무엇일까요?", "choices": ["HTTP GET 요청", "웹소켓 프레임"], "answer": ["HTTP GET 요청"]}}, {"title": "여는 핸드셰이크: 요청", "remove": ["idle"], "add": [{"id": "flow", "type": "arrow", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "blue", "label": "HTTP 요청", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "브라우저 → 서버", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "GET /orders/42 HTTP/1.1", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Host: shop.example", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "Upgrade: websocket", "tone": "red", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "Connection: Upgrade", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==", "tone": "red", "size": 18}, {"id": "w6", "type": "text", "x": 50, "y": 240, "label": "Sec-WebSocket-Version: 13", "size": 18}, {"id": "w7", "type": "text", "x": 50, "y": 265, "label": "Origin: https://shop.example", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "이 연결이 쓰는 약속: HTTP/1.1", "tone": "red", "size": 18}], "note": "첫 메시지는 웹소켓 프레임이 아니라 **HTTP GET 요청**이에요. `Upgrade: websocket` 헤더로 약속을 바꾸자고 청하고, 무작위 16바이트를 base64로 적은 키를 실어요. `Origin` 헤더는 어느 사이트의 페이지가 여는지 알려 줘요. 여기 적힌 키는 RFC 6455의 예시 값이에요.", "guess": {"ask": "서버가 약속을 바꾸는 데 동의하면 상태 코드는 무엇일까요?", "choices": ["200", "101", "202"], "answer": ["101"]}}, {"title": "여는 핸드셰이크: 101", "remove": ["w6", "w7"], "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "HTTP 응답", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "서버 → 브라우저", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "HTTP/1.1 101 Switching Protocols", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Upgrade: websocket", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "Connection: Upgrade", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=", "tone": "red", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "(HTTP는 여기까지. 이 뒤로는 프레임만 지나가요)", "tone": "gray", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "이 연결이 쓰는 약속: 웹소켓 프레임", "tone": "red", "size": 18}], "note": "서버가 **101 Switching Protocols**로 받아들여요. `Sec-WebSocket-Accept` 값은 받은 키에 고정 문자열을 붙여 SHA-1과 base64를 거친 것이에요. 브라우저가 이 값을 확인하면 상태는 **OPEN(1)**이 되고, ==이 연결은 이제 HTTP가 아니에요==."}, {"title": "서버가 먼저 보내요", "remove": ["w5"], "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "프레임 하나", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "81 04 70 61 69 64", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "81 = 마지막 조각(FIN) + 글자(text)", "tone": "gray", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "04 = 마스크 없음 + 내용 4바이트", "tone": "gray", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "70 61 69 64 = paid", "tone": "gray", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "이 연결이 쓰는 약속: 웹소켓 프레임", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "보낸 프레임 0개 · 받은 프레임 1개", "tone": "red", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "paid", "tone": "red", "size": 18}], "note": "서버가 묻지도 않았는데 먼저 보내요. 프레임 하나가 6바이트예요. 머리 두 바이트가 종류와 길이를 말하고, 나머지가 내용(`paid`)이에요. HTTP 헤더는 다시 실리지 않아요.", "guess": {"ask": "브라우저가 보내는 프레임에만 붙는 것은 무엇일까요?", "choices": ["마스킹 키 4바이트", "상태 코드", "id 줄"], "answer": ["마스킹 키 4바이트"]}}, {"title": "브라우저도 보내요", "add": [{"id": "flow", "type": "arrow", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "blue", "label": "프레임 하나 (마스킹)", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "브라우저 → 서버", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "81 85 37 fa 21 3d 7f 9f 4d 51 58", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "85 = 마스크 있음 + 내용 5바이트", "tone": "gray", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "37 fa 21 3d = 마스킹 키", "tone": "gray", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "7f 9f 4d 51 58 = 키와 XOR 하면 Hello", "tone": "gray", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "보낸 프레임 1개 · 받은 프레임 1개", "tone": "red", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "paid", "size": 18}], "note": "브라우저도 아무 때나 보내요. 브라우저가 보내는 프레임에는 **마스킹 키 4바이트**가 붙고, 내용은 키와 XOR 해서 실려요. 서버가 같은 키로 다시 XOR 하면 원래 내용(`Hello`)이 나와요. 이 11바이트는 RFC 6455 §5.7의 예시와 같아요."}, {"title": "소식 둘이 연달아", "remove": ["w4"], "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "프레임 둘, 연달아", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "서버 → 브라우저", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "81 06 70 61 63 6b 65 64   (packed)", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "81 07 73 68 69 70 70 65 64   (shipped)", "tone": "red", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "(사이에 요청이 없어요. 머리는 프레임마다 2바이트)", "tone": "gray", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "보낸 프레임 1개 · 받은 프레임 3개", "tone": "red", "size": 18}, {"id": "r1", "type": "text", "x": 472, "y": 380, "label": "packed", "tone": "red", "size": 18}, {"id": "r2", "type": "text", "x": 472, "y": 408, "label": "shipped", "tone": "red", "size": 18}], "note": "소식 둘이 연달아 와요. ==사이에 요청이 끼지 않아요==. 프레임마다 붙는 머리는 2바이트뿐이에요."}, {"title": "핑과 퐁", "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 24, "x2": 196, "y2": 24, "tone": "blue"}, {"id": "flow2", "type": "arrow", "x": 196, "y": 44, "x2": 564, "y2": 44, "tone": "blue"}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "89 00   (ping)", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 30, "y": 140, "label": "브라우저 → 서버", "tone": "blue", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "8a 80 37 fa 21 3d   (pong)", "tone": "red", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "(퐁도 브라우저가 보내는 프레임이라 마스킹 키가 붙어요)", "tone": "gray", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "보낸 프레임 2개 · 받은 프레임 4개", "tone": "red", "size": 18}, {"id": "r1", "type": "text", "x": 472, "y": 380, "label": "packed", "size": 18}, {"id": "r2", "type": "text", "x": 472, "y": 408, "label": "shipped", "size": 18}], "note": "조용할 때 서버가 **핑**을 보내면 브라우저는 **퐁**으로 답해야 해요. 상대가 살아 있는지 확인하고, 중간 장비가 조용한 연결을 끊지 않게 하는 데 써요. 브라우저에서는 페이지가 아니라 브라우저가 알아서 답해요.", "guess": {"ask": "연결을 닫을 때 Close 프레임은 어떻게 오갈까요?", "choices": ["한쪽만 보내요", "양쪽이 하나씩 보내요"], "answer": ["양쪽이 하나씩 보내요"]}}, {"title": "닫는 핸드셰이크", "add": [{"id": "w0", "type": "text", "x": 30, "y": 90, "label": "브라우저 → 서버", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "88 82 37 fa 21 3d 34 12   (close 1000)", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 30, "y": 140, "label": "서버 → 브라우저", "tone": "blue", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "88 02 03 e8   (close 1000)", "tone": "red", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "(그 뒤 서버가 TCP 연결을 닫아요)", "tone": "gray", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CLOSED (3)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "이 연결이 쓰는 약속: (연결 끝)", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "보낸 프레임 3개 · 받은 프레임 5개", "size": 18}], "note": "닫을 때는 **Close 프레임을 양쪽이 하나씩** 보내요. 끝의 두 바이트(`03 e8`)가 닫는 이유 1000(정상 종료)이에요. 그 뒤 서버가 TCP 연결을 닫고 상태는 **CLOSED(3)**이 돼요. 웹소켓은 ==스스로 다시 연결하지 않아요==."}]}
```
:::

SSE 쪽 규칙을 코드로 옮기면 이래요. 줄을 읽는 규칙과 ①의 예시 스트림 두 개는 HTML 표준 §9.2.6에서 그대로 가져왔고, ②의 주문 스트림은 이 문서가 만든 예시예요.

```python
import re

class EventStream:                               # 이벤트 스트림을 읽는 규칙 (HTML 표준 §9.2.6)
    def __init__(self):
        self.last_event_id = ""                  # 다시 연결할 때 Last-Event-ID 헤더로 보내는 값
        self.retry_ms = None                     # 다시 연결하기 전에 기다릴 시간

    def read(self, raw):                         # raw = 연결 하나에서 받은 바이트
        text = raw.decode("utf-8")
        text = text[1:] if text.startswith("﻿") else text
        lines = re.split(r"\r\n|\n|\r", text)[:-1]          # 줄 끝이 온 줄만 봐요
        data, kind, id_buf, events = "", "", "", []
        for line in lines:
            if line == "":                                  # 빈 줄: 모아 둔 것을 이벤트로 내보내요
                self.last_event_id = id_buf
                if data != "":
                    events.append((kind or "message", data[:-1], self.last_event_id))
                data, kind = "", ""
            elif line.startswith(":"):                      # 주석 줄: 무시해요
                continue
            else:
                field, _, value = line.partition(":")
                value = value[1:] if value.startswith(" ") else value
                if field == "data":
                    data += value + "\n"                    # 여러 줄이면 줄바꿈으로 이어져요
                elif field == "event":
                    kind = value
                elif field == "id" and "\x00" not in value:
                    id_buf = value
                elif field == "retry" and value and all(c in "0123456789" for c in value):
                    self.retry_ms = int(value)
        return events                                       # 빈 줄 없이 끝난 조각은 버려져요

# ① 표준에 실린 예시 스트림 두 개와, 표준이 적어 둔 결과
SPEC = [
    (": test stream\n\ndata: first event\nid: 1\n\ndata:second event\nid\n\ndata:  third event\n\n",
     [("first event", "1"), ("second event", ""), (" third event", "")]),
    ("data\n\ndata\ndata\n\ndata:", [("", ""), ("\n", "")]),
]
for n, (stream, want) in enumerate(SPEC, 1):
    got = [(d, i) for _, d, i in EventStream().read(stream.encode())]
    print(f"표준 예시 {n}: {'같아요' if got == want else '달라요'} {[d for d, _ in got]}")

# ② 우리 예시: 주문 42번의 상태 세 번
UPDATES = [("1", "paid"), ("2", "packed"), ("3", "shipped\ntrack KR123")]

def server(last_event_id=""):                    # 받은 번호 다음부터 보내는 건 서버가 짤 몫이에요
    out = ": order 42\nretry: 3000\n\n"
    for eid, data in UPDATES:
        if last_event_id and int(eid) <= int(last_event_id):
            continue
        if eid == "2":
            out += ": keep-alive\n\n"
        out += f"id: {eid}\nevent: status\n" + "".join(f"data: {d}\n" for d in data.split("\n")) + "\n"
    return out.encode("utf-8")

es, screen = EventStream(), []

def connect(raw, header=""):
    print("GET /orders/42/events" + (f" + Last-Event-ID: {header}" if header else ""))
    for kind, data, eid in es.read(raw):
        screen.append(data.split("\n")[0])
        print(f"  {kind} {data!r} id={eid}")

first = server()
cut = first[:first.index(b"data: track")]        # 셋째 이벤트 도중에 연결이 끊겨요
connect(cut)
print(f"  끊김: 마지막 이벤트 ID {es.last_event_id!r}, {es.retry_ms} ms 뒤 다시 연결")
connect(server(es.last_event_id), es.last_event_id)
print("  화면:", screen)
```

실행 결과

```text
표준 예시 1: 같아요 ['first event', 'second event', ' third event']
표준 예시 2: 같아요 ['', '\n']
GET /orders/42/events
  status 'paid' id=1
  status 'packed' id=2
  끊김: 마지막 이벤트 ID '2', 3000 ms 뒤 다시 연결
GET /orders/42/events + Last-Event-ID: 2
  status 'shipped\ntrack KR123' id=3
  화면: ['paid', 'packed', 'shipped']
```

웹소켓 쪽은 두 가지를 계산해 봐요. 먼저 서버가 돌려주는 수락 값이에요. 고정 문자열, 예시 키, 기대하는 답은 모두 RFC 6455 §1.3에 적힌 값이에요.

```python
import base64, hashlib

GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"            # RFC 6455 §1.3이 정해 둔 고정 문자열

def accept(key):                                          # 서버가 돌려줄 Sec-WebSocket-Accept 값
    return base64.b64encode(hashlib.sha1((key + GUID).encode("ascii")).digest()).decode("ascii")

key = "dGhlIHNhbXBsZSBub25jZQ=="                          # RFC 예시의 Sec-WebSocket-Key
nonce = base64.b64decode(key)
print("키를 풀면:", nonce, f"({len(nonce)}바이트)")
print("Sec-WebSocket-Accept:", accept(key))
print("RFC 예시 값과 같아요?", accept(key) == "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=")
```

실행 결과

```text
키를 풀면: b'the sample nonce' (16바이트)
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
RFC 예시 값과 같아요? True
```

다음은 프레임이에요. 마스킹 키(`37 fa 21 3d`)와 `Hello` 프레임 두 개의 바이트는 RFC 6455 §5.7의 예시예요. 진짜 브라우저는 프레임마다 새 무작위 키를 뽑아야 해요(MUST). 여기서는 결과가 매번 같도록 예시 키를 다시 썼어요.

```python
NAMES = {0x1: "text", 0x2: "binary", 0x8: "close", 0x9: "ping", 0xA: "pong"}

def frame(opcode, payload=b"", key=None):                 # 머리 2바이트 (+ 키 4바이트) + 내용
    assert len(payload) <= 125                            # 더 길면 길이 칸이 늘어나요
    head = bytes([0x80 | opcode, (0x80 if key else 0) | len(payload)])    # FIN=1, MASK 비트, 길이
    if key:
        payload = bytes(b ^ key[i % 4] for i, b in enumerate(payload))    # 마스킹: 키와 XOR
    return head + (key or b"") + payload

def read(raw):                                            # 받은 프레임을 풀어요
    opcode, masked, n = raw[0] & 0x0F, raw[1] >> 7, raw[1] & 0x7F
    key = raw[2:6] if masked else b""
    body = raw[2 + len(key):2 + len(key) + n]
    if masked:
        body = bytes(b ^ key[i % 4] for i, b in enumerate(body))          # 같은 XOR을 한 번 더
    return NAMES[opcode], "masked" if masked else "unmasked", body

KEY = bytes.fromhex("37fa213d")                           # RFC 6455 §5.7 예시의 마스킹 키
hello = frame(0x1, b"Hello", KEY)
print("브라우저→서버", hello.hex(" "), read(hello))
print("RFC 예시와 같아요?", hello.hex(" ") == "81 85 37 fa 21 3d 7f 9f 4d 51 58",
      frame(0x1, b"Hello").hex(" ") == "81 05 48 65 6c 6c 6f")
for word in ("paid", "packed", "shipped"):
    print("서버→브라우저", frame(0x1, word.encode()).hex(" "))
ping, pong = frame(0x9), frame(0xA, key=KEY)
print("서버→브라우저", ping.hex(" "), read(ping), "| 브라우저→서버", pong.hex(" "), read(pong))
bye = (1000).to_bytes(2, "big")                           # 닫는 이유 1000 = 정상 종료
print("브라우저→서버", frame(0x8, bye, KEY).hex(" "), "| 서버→브라우저", frame(0x8, bye).hex(" "))
```

실행 결과

```text
브라우저→서버 81 85 37 fa 21 3d 7f 9f 4d 51 58 ('text', 'masked', b'Hello')
RFC 예시와 같아요? True True
서버→브라우저 81 04 70 61 69 64
서버→브라우저 81 06 70 61 63 6b 65 64
서버→브라우저 81 07 73 68 69 70 70 65 64
서버→브라우저 89 00 ('ping', 'unmasked', b'') | 브라우저→서버 8a 80 37 fa 21 3d ('pong', 'masked', b'')
브라우저→서버 88 82 37 fa 21 3d 34 12 | 서버→브라우저 88 02 03 e8
```

`paid` 한 단어가 6바이트예요. 폴링이라면 요청과 응답의 헤더가 매번 같이 실려요.

## 왜 이렇게 돼요?

1. **SSE는 끝나지 않는 HTTP 응답 하나예요.** HTML 표준은 응답이 200이고 `Content-Type` 값이 이벤트 스트림(`text/event-stream`)일 때만 본문을 한 줄씩 읽으라고 해요. 여전히 보통의 HTTP라서 같은 출처의 쿠키와 리다이렉트(301·307)가 그대로 통하고, HTTP/2에서는 스트림 하나로 실려요.
2. **빈 줄이 이벤트의 끝이에요.** 글자는 조각조각 도착하니 "여기까지가 하나"라는 표시가 필요해요. `data` 줄이 여러 개면 줄바꿈으로 잇고, 빈 줄 없이 끊긴 조각은 버려요.
3. **`id` 줄이 책갈피예요.** 브라우저는 마지막으로 완성된 이벤트의 ID를 기억했다가, 끊기면 기다린 뒤 `Last-Event-ID` 헤더에 실어 스스로 다시 요청해요. 기다리는 시간은 브라우저가 정한 값(표준의 말로 "아마 몇 초쯤")에서 시작하고, `retry` 줄이 밀리초 단위로 바꿔요. 그 번호 다음부터 다시 보내는 일은 서버가 짜야 해요.
4. **웹소켓은 HTTP로 문을 열고 HTTP를 떠나요.** 여는 요청이 올바른 HTTP 업그레이드 요청이라 HTTP 서버와 같은 포트(80·443)를 쓸 수 있어요. RFC 6455 §1.7은 웹소켓이 TCP 위의 독립된 프로토콜이고, HTTP와의 관계는 핸드셰이크뿐이라고 해요([TCP와 UDP](/wiki/cs/tcp-udp)). 101 뒤로는 요청과 응답의 짝이 없으니 양쪽이 아무 때나 프레임을 보내요.
5. **수락 값은 "핸드셰이크를 읽었다"는 증명이에요.** 웹소켓을 모르는 서버는 이 값을 만들 수 없고, 폼 제출 같은 보통의 요청은 `Sec-` 글자로 시작하는 키 헤더를 붙일 수 없어요. 그래서 웹소켓이 아닌 상대와 연결이 맺어지는 일을 양쪽에서 막아요(§1.3, §1.6). 비밀은 아니에요. 위 코드처럼 누구나 계산해요.
6. **마스킹은 중간 장비를 지켜요.** 악성 페이지가 프레임 내용을 HTTP 요청처럼 꾸며 보내, 이를 HTTP로 착각한 캐시 프록시에 가짜 응답을 심는 공격이 실험으로 확인됐어요(§10.3). 프레임마다 예측 못 할 키로 XOR 하면 페이지는 선 위의 바이트를 고를 수 없어요. 키가 같이 실리니 암호화는 아니에요. 서버가 보내는 프레임은 마스킹하지 않아요.
7. **닫을 때도 서로 확인해요.** 한쪽이 Close 프레임을 보내면 상대도 Close 프레임으로 답한 뒤 TCP 연결을 닫아요. 오는 중이던 데이터를 잃지 않으려는 거예요(§1.4).

::: why
SSE는 HTTP 안에 머물러서 단순하고, 웹소켓은 HTTP를 떠나서 자유로워요. 자동 재연결, 바이너리, 인증 방법, 프록시 설정 같은 나머지 차이는 거의 이 한 가지에서 나와요.
:::

## 이럴 땐 조심해요

- **HTTP/1.1에서는 탭 몇 개가 SSE 연결을 다 써 버려요.** MDN은 HTTP/2가 아닐 때 열 수 있는 연결이 브라우저와 도메인마다 6개라고 적어요. HTTP/2에서는 연결 하나에 스트림 여러 개가 실려서, 한도가 서버와 협상한 동시 스트림 수로 바뀌어요(MDN은 기본 100이라 적고, RFC 9113은 100 이상을 권해요).
- **`EventSource` 인터페이스는 주소와 `withCredentials` 값만 받아요.** 메서드, 헤더, 본문을 정할 자리가 없어서 요청은 GET이고 `Authorization` 헤더를 붙일 수 없어요. 그래서 쿠키로 인증하거나(다른 출처면 `withCredentials` 값을 켜요), `fetch` 함수로 요청을 보내고 응답 본문을 도착하는 조각째 읽어요(MDN). 그러면 형식 해석과 다시 연결은 직접 짜야 해요. [MCP](/wiki/ai-llm/mcp)의 Streamable HTTP가 그런 예예요. POST 요청에 JSON 하나 또는 `text/event-stream` 응답으로 답하고, 사양(2026-07-28)은 `Last-Event-ID` 헤더로 이어받기를 지원하지 않는다고 적어요.
- **중간 장비가 모아 두거나 끊어요.** nginx는 기본 설정에서 응답을 버퍼에 모으고(`proxy_buffering`), 60초 동안 아무것도 안 오면 연결을 닫아요(`proxy_read_timeout`). 그래서 서버는 버퍼링을 끄고(nginx는 `X-Accel-Buffering: no` 응답 헤더를 알아들어요), 조용할 때는 주석 줄을 보내요. HTML 표준은 15초쯤마다 보내라고 조언해요.
- **SSE는 글자(UTF-8)만 실어요.** 이미지나 소리 같은 바이트는 웹소켓의 바이너리 프레임이 맞아요.
- **웹소켓은 프록시에 따로 알려야 해요.** `Upgrade` 헤더는 한 구간에서만 통해서(hop-by-hop), nginx 같은 리버스 프록시에는 뒤쪽 서버로 넘기라고 적어 줘야 해요. 여기서도 60초 침묵이면 끊겨서 핑 프레임을 주기적으로 보내요.
- **웹소켓은 스스로 다시 연결하지 않아요.** WHATWG 웹소켓 표준에는 재연결 동작이 없어요. 끊기면 앱이 다시 열고, 어디까지 받았는지도 앱이 맞춰야 해요. RFC 6455 §7.2.3은 모두가 한꺼번에 다시 붙지 않게, 첫 시도는 무작위로 미루고(예: 0~5초) 실패할수록 간격을 늘리라고 해요.
- **웹소켓 인증은 핸드셰이크 때 해요.** 브라우저의 웹소켓 생성자는 주소와 하위 프로토콜만 받아서 헤더를 붙일 수 없어요. 대신 쿠키는 자동으로 실려요. 그래서 남의 사이트가 내 서버로 웹소켓을 열어도 로그인된 연결이 생길 수 있어요. 이게 **교차 사이트 웹소켓 탈취(Cross-Site WebSocket Hijacking, CSWSH)**예요. 서버는 `Origin` 헤더를 허용 목록과 대조하고, 아니면 403으로 거절해요(RFC 6455 §10.2, OWASP). OWASP는 접속 기록에 남으니 토큰을 주소 뒤 쿼리에 싣지 말라고도 해요. [CSRF](/wiki/cs/web-attacks-xss-csrf)의 사촌이에요.
- **마스킹은 암호화가 아니에요.** 엿보기와 변조는 [TLS](/wiki/cs/https-tls) 위에서(`wss://` 주소) 돌려야 막아요(RFC 6455 §10.6).
- **열린 연결은 서버 한 대에 붙어 있어요.** 소식은 그 연결을 쥔 서버까지 가야 해요. RFC 6455 §1.8도 서버가 여러 대면 웹소켓 전용 서버를 따로 두는 편이 관리하기 쉽다고 해요.
- **HTTP/2에는 `Upgrade` 헤더와 101이 없어요**(RFC 9113 §8.6). 대신 RFC 8441이 확장 CONNECT 요청(`:protocol = websocket`)으로 스트림 하나를 웹소켓 통로로 쓰는 법을 정해요. HTTP/3 위에서 스트림 여러 개와 데이터그램을 쓰는 WebTransport도 있어요(MDN).

## 비슷한 것과 견줘 봐요

| | 폴링 | 롱 폴링 | SSE | 웹소켓 |
|---|---|---|---|---|
| 누가 보내나 | 물을 때만 서버가 답해요 | 묻고, 서버가 답을 미뤄요 | 서버 → 클라이언트 (단방향) | 양쪽 (양방향) |
| 실리는 길 | HTTP 요청·응답을 매번 | HTTP 요청·응답, 소식마다 한 쌍 | HTTP 응답 하나를 열어 둠 | HTTP로 시작해 TCP 위의 프레임으로 |
| 끊기면 | 다음 요청이 곧 재시도예요 | 같아요 | 브라우저가 알아서 다시 연결하고 `Last-Event-ID` 값을 보내요 | 앱이 직접 다시 열어요 |
| 바이트 데이터 | HTTP 본문이라 형식이 자유로워요 | 같아요 | 글자(UTF-8)만 | 글자와 바이너리 프레임 |
| 흔한 쓰임 (예) | 가끔 바뀌는 작업의 진행 조회 | 웹소켓 이전부터 쓰던 우회 | 글자가 흘러나오는 답, 진행 알림 | 채팅, 공동 편집, 게임 |

쓰임은 정해진 답이 아니라 예시예요.

- **서버만 흘려보내면 되는 일은 SSE가 가벼워요.** LLM의 답을 토큰 단위로 받는 것이 대표적이에요. Claude API 문서는 요청에 스트림 옵션(`"stream": true`)을 켜면 응답을 SSE로 흘려보낸다고 적어요.
- **양쪽이 수시로 보내는 일은 웹소켓이 맞아요.** RFC 6455 §1.1은 메신저, 게임, 여럿이 함께 고치는 편집을 예로 들어요. 마이크 소리를 음성 인식 서비스로 흘려보내는 것도 그래요. Amazon Transcribe 문서는 실시간 받아쓰기 스트림을 HTTP/2나 웹소켓으로 여는 법을 설명해요.
- **브라우저끼리 음성과 영상을 직접 주고받는 일**은 [WebRTC](/wiki/cs/webrtc)의 몫이에요.

::: fold
**JavaScript를 안다면**

브라우저에서 쓰는 모양이에요. 서버가 있어야 돌아서 여기서는 실행하지 않아요.

```javascript
// SSE: 받기만 해요. 끊기면 브라우저가 알아서 다시 연결해요.
const source = new EventSource("/orders/42/events");
source.addEventListener("status", (e) => {            // event: status 줄이 붙은 이벤트
  console.log(e.data, e.lastEventId);                 // "paid" "1"
});

// 웹소켓: 보내기도 해요. 끊기면 직접 다시 열어야 해요.
const socket = new WebSocket("wss://shop.example/orders/42");
socket.onopen = () => socket.send("Hello");
socket.onmessage = (e) => console.log(e.data);        // "paid"
socket.onclose = (e) => console.log(e.code);          // 1000이면 정상 종료
```

`event:` 줄로 이름을 붙인 이벤트는 기본 핸들러(`onmessage`)가 아니라 그 이름의 리스너로 와요. 이름이 없을 때만 기본 종류(`message`)가 돼요. 도착한 이벤트는 태스크 큐에 줄을 서서 하나씩 처리돼요([이벤트 루프](/wiki/javascript/event-loop)).
:::

## 스스로 확인해 봐요

::: check
SSE에서 `data: shipped` 줄까지 오고 연결이 끊겼어요. 화면에 그 값이 뜰까요? 다시 연결하는 요청에는 어떤 헤더가 붙을까요?

안 떠요. 빈 줄이 오기 전이라 이벤트가 완성되지 않았고, 덜 온 조각은 버려져요. 마지막으로 완성된 이벤트가 2번이라 `Last-Event-ID: 2` 헤더가 붙어요.
:::

::: check
종이에 다음 11바이트(`81 85 37 fa 21 3d 7f 9f 4d 51 58`)를 적고 손으로 풀어 보세요. 누가 보낸 프레임일까요?

첫 바이트(`81`)는 마지막 조각(FIN)인 글자 프레임이에요. 둘째 바이트(`85`)는 마스크가 켜진 5바이트라서 브라우저가 보낸 거예요. 키는 그다음 4바이트(`37 fa 21 3d`)예요. 내용의 첫 바이트(`7f`)와 키의 첫 바이트(`37`)를 XOR 하면 글자 H의 코드(`48`)가 나와요. 끝까지 풀면 Hello예요.
:::

::: check
무엇을 고를까요? 이유도 말해 보세요. (가) LLM의 답을 한 글자씩 화면에 띄우기 (나) 여럿이 동시에 고치는 문서 편집기 (다) 5분에 한 번쯤 바뀌는 배치 작업의 진행률

(가)는 SSE예요. 서버에서 화면으로 가는 한 방향 글자라 HTTP로 충분해요. (나)는 웹소켓이에요. 양쪽이 서로 기다리지 않고 수시로 보내야 해요. (다)는 폴링이면 돼요. 그 정도 값에 연결을 열어 둘 이유가 없어요.
:::

::: check
수락 값과 마스킹은 각각 무엇을 막을까요? 둘 다 비밀이 아닌 이유도 내 말로 설명해 보세요.

수락 값은 웹소켓이 아닌 상대와 연결이 맺어지는 일을 막아요. 고정 문자열과 해시로 누구나 계산하니 비밀이 아니에요. 마스킹은 페이지가 선 위의 바이트를 골라 중간 프록시를 속이는 일을 막아요. 키가 같이 실리니 누구나 풀어요. 엿보기는 TLS가 막아요.
:::
