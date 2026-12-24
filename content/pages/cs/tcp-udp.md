---
{
  "title": "TCP와 UDP",
  "titleEn": "TCP · UDP · 3-Way Handshake",
  "summary": "TCP는 연결을 맺고 순서·재전송을 보장하는 바이트 흐름, UDP는 보장 없이 메시지 단위로 보내요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["network","tcp","udp","handshake"],
  "links": [
    {"to":"cs/network-layers","kind":"builds_on","reason":"TCP와 UDP는 계층 모델에서 IP 위의 전송 계층이에요. IP가 컴퓨터까지 날라 주면, 이 층이 포트 번호로 프로그램을 골라요."},
    {"to":"cs/http","kind":"then","reason":"HTTP/1.1은 TCP가 주는 순서 맞는 바이트 흐름 위에서 요청 문장을 주고받고, 한 번 맺은 TCP 연결을 여러 요청에 다시 써요."},
    {"to":"cs/https-tls","kind":"then","reason":"TLS는 아래 전송에 '빠짐없이 순서대로 오는 바이트'만 요구해요. 그래서 TCP 연결이 맺어진 뒤 그 위에서 TLS 악수를 시작해요."},
    {"to":"cs/dns","kind":"applies","reason":"DNS 질의는 작고 한 번에 끝나서 연결 준비 없이 UDP 53번 포트로 보내요. 답이 잘리면 TCP로 다시 물어요."}
  ],
  "sources": [
    {"title":"RFC 9293 Transmission Control Protocol (TCP), §2.2 Key TCP Concepts, §3.1 Header Format, §3.5 Establishing a Connection, §3.6 Closing a Connection","url":"https://www.rfc-editor.org/rfc/rfc9293","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 768 User Datagram Protocol","url":"https://www.rfc-editor.org/rfc/rfc768","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 9000 QUIC: A UDP-Based Multiplexed and Secure Transport","url":"https://www.rfc-editor.org/rfc/rfc9000","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"socket — Low-level networking interface, Python documentation","url":"https://docs.python.org/3/library/socket.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

IP는 패킷을 최선을 다해 나를 뿐, 중간에 잃어버리거나 순서가 바뀌어도 알려 주지 않아요. 그런데 프로그램마다 바라는 게 달라요. 웹 페이지는 한 바이트만 빠져도 깨지고, 짧은 질문 하나는 준비 없이 빨리 던지는 편이 나아요. 어떻게 둘 다 만족시킬까요?

전송 계층은 두 가지를 줘요. **TCP는 연결을 맺고 빠짐없이 순서대로 전달하고, UDP는 준비 없이 메시지를 하나씩 던져요.**

## 이름부터 알고 가요

- **TCP(Transmission Control Protocol)**: RFC 9293 §2.2의 말로 "신뢰할 수 있고, 순서가 맞는 바이트 흐름(byte-stream) 서비스"를 주는 프로토콜이에요.
- **UDP(User Datagram Protocol)**: RFC 768의 말로 "최소한의 장치"로 메시지를 보내요. 전달과 중복 방지는 보장하지 않아요. 헤더는 출발 포트, 도착 포트, 길이, 검사합 네 칸(8바이트)이에요.
- **데이터그램(datagram)**: UDP가 한 번에 보내는 메시지 한 덩어리예요. 받는 쪽도 그 덩어리 그대로 받아요.
- **순서 번호(sequence number, SEQ)와 확인 응답 번호(acknowledgment number, ACK)**: TCP가 바이트마다 붙이는 번호, 그리고 "여기까지 받았으니 다음은 이 번호"라는 답이에요.
- **제어 비트(control bits)**: TCP 헤더의 표시예요. SYN(연결 시작), ACK(확인 번호가 유효함), FIN(보낼 것 끝), RST(연결 거절·강제 종료) 등이 있어요(§3.1).
- **3단계 악수(three-way handshake)**: TCP 연결을 맺는 세 메시지 교환이에요(§3.5).
- **왕복 시간(Round-Trip Time, RTT)**: 메시지가 상대에게 갔다가 답이 돌아오기까지 걸리는 시간이에요.

비유하면 TCP는 **번호를 매긴 등기 우편**이에요. 먼저 "보낼게요" "네, 받을게요" "그럼 보낼게요"로 서로 확인하고, 받은 쪽은 몇 번까지 받았는지 답장해요. UDP는 **엽서**예요. 바로 부칠 수 있지만, 잘 갔는지는 아무도 알려 주지 않아요.

## 한 칸씩 따라가 봐요

RFC 9293 §3.5의 그림 6 예를 따라가요. 처음엔 서버 B가 연결을 기다리는 LISTEN 상태, 클라이언트 A는 CLOSED 상태예요. A는 시작 번호로 100, B는 300을 골라요. 연결을 맺은 뒤 A가 'hello'와 'world'를 보내고, FIN으로 보내기를 닫아요.

::: sketch
```json
{"caption": "TCP 3단계 악수로 연결을 맺고, 'hello'·'world'를 보내고, A가 FIN으로 보내기를 닫기까지의 번호", "kind": "frames", "width": 800, "height": 506, "frames": [{"title": "처음", "add": [{"id": "hA", "type": "box", "x": 90, "y": 20, "w": 160, "h": 40, "label": "클라이언트 A", "size": 20}, {"id": "hB", "type": "box", "x": 550, "y": 20, "w": 160, "h": 40, "label": "서버 B", "size": 20}, {"id": "sA", "type": "text", "x": 134, "y": 84, "label": "CLOSED", "size": 19}, {"id": "sB", "type": "text", "x": 594, "y": 84, "label": "LISTEN", "size": 19}, {"id": "iA", "type": "text", "x": 122, "y": 112, "label": "시작 번호 100", "tone": "mute", "size": 18}, {"id": "iB", "type": "text", "x": 582, "y": 112, "label": "시작 번호 300", "tone": "mute", "size": 18}, {"id": "lA", "type": "line", "x": 170, "y": 134, "x2": 170, "y2": 490, "tone": "mute"}, {"id": "lB", "type": "line", "x": 630, "y": 134, "x2": 630, "y2": 490, "tone": "mute"}], "note": "서버 B는 연결을 기다리는 **LISTEN** 상태, 클라이언트 A는 **CLOSED** 상태예요. 번호는 RFC 9293 그림 6의 예를 따라 A가 100, B가 300에서 시작해요.", "guess": {"ask": "A가 SYN(SEQ=100)을 보내면 B가 답할 ACK 번호는?", "choices": ["100", "101", "300"], "answer": ["101"]}}, {"title": "SYN", "add": [{"id": "sA", "type": "text", "x": 122, "y": 84, "label": "SYN-SENT", "size": 19, "tone": "red"}, {"id": "sB", "type": "text", "x": 558, "y": 84, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "m0", "type": "arrow", "x": 176, "y": 174, "x2": 624, "y2": 182, "label": "SYN · SEQ=100", "size": 18, "tone": "red"}], "note": "A가 연결 시작 표시(**SYN**)에 자기 시작 번호 100을 실어 보내요. A는 답을 기다리는 SYN-SENT, B는 SYN-RECEIVED가 돼요.", "guess": {"ask": "A는 언제 연결됨(ESTABLISHED)이 될까요?", "choices": ["SYN+ACK를 받을 때", "자기 ACK를 보낸 뒤"], "answer": ["SYN+ACK를 받을 때"]}}, {"title": "SYN+ACK", "add": [{"id": "sA", "type": "text", "x": 104, "y": 84, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "sB", "type": "text", "x": 558, "y": 84, "label": "SYN-RECEIVED", "size": 19}, {"id": "m0", "type": "arrow", "x": 176, "y": 174, "x2": 624, "y2": 182, "label": "SYN · SEQ=100", "size": 18}, {"id": "m1", "type": "arrow", "x": 624, "y": 212, "x2": 176, "y2": 220, "label": "SYN+ACK · SEQ=300 · ACK=101", "size": 18, "tone": "red"}], "note": "B가 자기 시작 번호 300과 함께 **ACK=101**을 보내요. 'SYN이 100번 자리를 차지했으니 다음은 101번'이라는 뜻이에요. 이걸 받는 순간 ==A는 연결됨==이에요."}, {"title": "ACK: 연결됨", "add": [{"id": "sA", "type": "text", "x": 104, "y": 84, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "sB", "type": "text", "x": 564, "y": 84, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "m1", "type": "arrow", "x": 624, "y": 212, "x2": 176, "y2": 220, "label": "SYN+ACK · SEQ=300 · ACK=101", "size": 18}, {"id": "m2", "type": "arrow", "x": 176, "y": 250, "x2": 624, "y2": 258, "label": "ACK · SEQ=101 · ACK=301", "size": 18, "tone": "red"}], "note": "A가 ACK=301로 B의 번호를 확인해 줘요. 이제 B도 연결됨이에요. A는 SYN을 보내고 답을 받은 **1 RTT** 뒤부터 데이터를 보낼 수 있어요. 이 ACK에 데이터를 실어도 돼요.", "guess": {"ask": "'hello' 5바이트를 SEQ=101부터 보내면 B의 ACK는?", "choices": ["102", "105", "106"], "answer": ["106"]}}, {"title": "'hello' 보내기", "add": [{"id": "sB", "type": "text", "x": 564, "y": 84, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "m2", "type": "arrow", "x": 176, "y": 250, "x2": 624, "y2": 258, "label": "ACK · SEQ=101 · ACK=301", "size": 18}, {"id": "m3", "type": "arrow", "x": 176, "y": 288, "x2": 624, "y2": 296, "label": "'hello' 5바이트 · SEQ=101", "size": 18, "tone": "red"}, {"id": "m4", "type": "arrow", "x": 624, "y": 326, "x2": 176, "y2": 334, "label": "ACK=106", "size": 18, "tone": "red"}], "note": "A가 'hello' **5바이트**를 SEQ=101부터 보내요. 바이트마다 번호가 하나씩이라 101~105번이에요. B는 **ACK=106**, 곧 '다음은 106번'이라고 답해요.", "guess": {"ask": "'world'는 몇 번부터일까요?", "choices": ["101", "106", "111"], "answer": ["106"]}}, {"title": "'world' 보내기", "add": [{"id": "m3", "type": "arrow", "x": 176, "y": 288, "x2": 624, "y2": 296, "label": "'hello' 5바이트 · SEQ=101", "size": 18}, {"id": "m4", "type": "arrow", "x": 624, "y": 326, "x2": 176, "y2": 334, "label": "ACK=106", "size": 18}, {"id": "m5", "type": "arrow", "x": 176, "y": 364, "x2": 624, "y2": 372, "label": "'world' 5바이트 · SEQ=106", "size": 18, "tone": "red"}, {"id": "m6", "type": "arrow", "x": 624, "y": 402, "x2": 176, "y2": 410, "label": "ACK=111", "size": 18, "tone": "red"}], "note": "'world'는 이어서 **106**번부터예요. B는 ACK=111로 답해요. 번호가 바이트 흐름 위의 위치라서, 받는 쪽은 순서를 맞추고 빠진 곳을 알아낼 수 있어요.", "guess": {"ask": "FIN을 SEQ=111로 보내면 B의 ACK는?", "choices": ["111", "112"], "answer": ["112"]}}, {"title": "FIN: 보내기 끝", "add": [{"id": "sA", "type": "text", "x": 110, "y": 84, "label": "FIN-WAIT-2", "size": 19, "tone": "red"}, {"id": "sB", "type": "text", "x": 570, "y": 84, "label": "CLOSE-WAIT", "size": 19, "tone": "red"}, {"id": "m5", "type": "arrow", "x": 176, "y": 364, "x2": 624, "y2": 372, "label": "'world' 5바이트 · SEQ=106", "size": 18}, {"id": "m6", "type": "arrow", "x": 624, "y": 402, "x2": 176, "y2": 410, "label": "ACK=111", "size": 18}, {"id": "m7", "type": "arrow", "x": 176, "y": 440, "x2": 624, "y2": 448, "label": "FIN · SEQ=111 · ACK=301", "size": 18, "tone": "red"}, {"id": "m8", "type": "arrow", "x": 624, "y": 478, "x2": 176, "y2": 486, "label": "ACK=112", "size": 18, "tone": "red"}], "note": "A가 보낼 게 끝나서 **FIN**(SEQ=111)을 보내요. FIN도 SYN처럼 번호 하나를 차지해서 답은 **ACK=112**예요. A는 FIN-WAIT-2, B는 CLOSE-WAIT가 되고, B는 아직 보낼 수 있어요."}]}
```
:::

왼쪽이 A, 오른쪽이 B이고 아래로 갈수록 나중이에요. 맨 위 글자는 각자의 상태이고, 빨간 화살표가 방금 오간 메시지예요. 간단히 하려고 데이터 조각마다 바로 ACK를 그렸어요. 실제로는 ACK를 조금 미루거나 묶어 보내기도 해요.

같은 컴퓨터 안에서 TCP와 UDP를 직접 써 볼게요.

```python
import socket, threading

srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)    # TCP
srv.bind(("127.0.0.1", 0)); srv.listen(1)
port = srv.getsockname()[1]
got = []

def serve():
    conn, _ = srv.accept()          # 3단계 악수가 끝난 연결을 받아요
    while True:
        chunk = conn.recv(1024)
        if not chunk:               # 상대가 보내기를 닫으면(FIN) 빈 바이트가 와요
            break
        got.append(chunk)
    conn.close()

t = threading.Thread(target=serve); t.start()
c = socket.create_connection(("127.0.0.1", port))
c.sendall(b"hello"); c.sendall(b"world")
c.shutdown(socket.SHUT_WR)          # 보낼 것 끝(FIN)
t.join(); c.close(); srv.close()
print("TCP 받은 내용:", b"".join(got))

r = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); r.bind(("127.0.0.1", 0))   # UDP
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(b"hello", r.getsockname()); s.sendto(b"world", r.getsockname())
print("UDP 1번째:", r.recvfrom(1024)[0], "· 2번째:", r.recvfrom(1024)[0])

closed = r.getsockname()[1]; r.close()                  # 아무도 듣지 않는 포트
try:
    socket.create_connection(("127.0.0.1", closed), timeout=2)
except OSError as e:
    print("TCP 연결 시도:", type(e).__name__)
print("UDP 보내기:", s.sendto(b"x", ("127.0.0.1", closed)), "바이트 보냄(오류 없음)")
```

실행 결과

```text
TCP 받은 내용: b'helloworld'
UDP 1번째: b'hello' · 2번째: b'world'
TCP 연결 시도: ConnectionRefusedError
UDP 보내기: 1 바이트 보냄(오류 없음)
```

TCP는 두 번 보낸 것을 경계 없는 바이트 흐름으로 넘겨요. UDP는 보낸 덩어리 그대로 두 번 받아요. 아무도 듣지 않는 포트에 TCP는 RST 거절을 받아 바로 오류가 나지만, UDP는 보내기 자체는 성공해요.

## 왜 이렇게 돼요?

1. 양쪽 모두 "내 시작 번호"를 알리고 "네 시작 번호를 받았다"는 확인을 받아야 해요. SYN이 A의 번호를, SYN+ACK가 B의 번호와 A 번호 확인을, 마지막 ACK가 B 번호 확인을 날라요. 두 번만 주고받으면 B는 자기 번호가 도착했는지 몰라요.
2. RFC 9293 §3.5는 3단계 악수의 주된 이유로, 네트워크에 떠돌던 옛 연결 요청(old duplicate)이 새 연결로 오해받는 일을 막는 것을 들어요.
3. 번호가 있으니 받는 쪽은 순서를 다시 맞추고, 빠진 번호를 알려 다시 받을 수 있어요. 이게 신뢰성의 바탕이에요.
4. UDP는 이 준비를 모두 빼서 첫 메시지를 바로 보내요. 잃어버린 걸 처리하는 건 그 위의 프로그램 몫이에요.

## 이럴 땐 조심해요

- **TCP에는 메시지 경계가 없어요.** `recv` 한 번에 얼마가 올지 보장되지 않아서, 위 코드는 FIN이 올 때까지 모아 읽었어요. HTTP가 `Content-Length` 헤더로 본문 길이를 알리는 이유예요.
- **순서 보장의 대가**: 앞 조각 하나가 빠지면 뒤에 이미 도착한 바이트도 그 조각을 다시 받을 때까지 프로그램에 넘어가지 않아요. HTTP/3이 쓰는 QUIC은 UDP 위에서 스트림마다 순서를 따로 관리해서, 한 스트림의 손실이 다른 스트림을 막지 않게 해요(RFC 9000).
- **UDP 보내기 성공 ≠ 도착**: 위 실행처럼 아무도 없는 포트에도 보내기는 성공해요. 답이 안 오면 기다렸다 다시 묻는 일을 프로그램이 직접 해야 해요.
- **닫기**: 먼저 닫은 쪽은 TIME-WAIT 상태로 최대 세그먼트 수명의 두 배(2 MSL) 동안 머물러요(§3.6.1). 늦게 도착한 옛 조각이 다음 연결에 섞이지 않게 하려는 거예요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**TCP**

- 연결을 먼저 맺어요(1 RTT)
- 순서·재전송을 보장해요
- 바이트 흐름이라 경계가 없어요
- 예: HTTP/1.1, HTTP/2, TLS
:::
::: col
**UDP**

- 준비 없이 바로 보내요
- 보장이 없어서 프로그램이 처리해요
- 메시지(데이터그램) 단위예요
- 예: DNS 질의, QUIC(HTTP/3)
:::
::::

::: fold
**JavaScript를 안다면**

Node.js에서는 `net` 모듈이 TCP, `dgram` 모듈이 UDP예요. 브라우저의 JavaScript는 소켓을 직접 열 수 없고, `fetch()` 함수가 브라우저 안에서 TCP나 QUIC 연결을 대신 써요.
:::

## 스스로 확인해 봐요

::: check
3단계 악수의 두 번째 메시지에 ACK=101이 들어가는 이유를 번호로 설명해 보세요.

A가 SYN을 SEQ=100으로 보냈고, SYN이 번호 하나를 차지해요. 그래서 B는 "100번까지 받았고 다음은 101번"이라는 뜻으로 101을 보내요.
:::

::: check
TCP로 "hello"와 "world"를 따로 보냈는데, 받는 쪽이 "hellowor"와 "ld"로 받을 수 있을까요?

있어요. TCP는 바이트 흐름이라 보낸 횟수의 경계를 지키지 않아요. 메시지를 나누려면 길이나 구분자를 프로그램이 정해야 해요.
:::

::: check
DNS 질의를 TCP로만 보낸다면 질의마다 무엇이 늘어날까요?

데이터를 보내기 전에 3단계 악수가 필요해서 적어도 1 RTT가 더 들고, 연결 상태를 양쪽이 기억해야 해요.
:::
