---
{
  "title": "TCP 3-way handshake",
  "titleEn": "TCP Three-Way Handshake",
  "summary": "SYN, SYN+ACK, ACK 세 메시지로 서로의 시작 번호를 맞추고 나서야 연결이 열려요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["network","tcp","handshake","sequence-number","syn-flood"],
  "links": [
    {"to":"cs/tcp-udp","kind":"builds_on","reason":"TCP와 UDP 문서에서 TCP가 바이트마다 번호를 붙여 순서와 재전송을 지킨다는 걸 봤어요. TCP 3단계 악수는 그 번호를 어디서부터 셀지 양쪽이 맞추는 과정이라, 먼저 읽어 두면 왜 번호부터 주고받는지 바로 보여요."},
    {"to":"cs/ip-port-cidr","kind":"builds_on","reason":"TCP 연결 하나는 양쪽의 IP 주소와 포트, 네 값으로 구별돼요. IP 주소와 포트를 알아야 TCP 3단계 악수가 누구와 누구 사이의 약속인지 읽을 수 있어요."},
    {"to":"cs/network-layers","kind":"builds_on","reason":"계층 모델에서 TCP는 IP 위에 앉아 있고, IP는 조각을 잃거나 늦게 배달해도 알려 주지 않아요. 그래서 TCP 3단계 악수가 늦게 도착한 옛 연결 요청까지 대비해야 해요."},
    {"to":"cs/https-tls","kind":"then","reason":"HTTPS는 TCP 3단계 악수로 연결을 먼저 맺은 뒤 그 위에서 TLS 악수를 시작해요. 그래서 첫 요청을 보내기 전에 두 악수의 왕복 시간이 모두 들어요."},
    {"to":"cs/url-to-page","kind":"applies","reason":"주소창에 URL을 치면 DNS로 서버 주소를 찾은 다음 브라우저가 그 서버와 TCP 3단계 악수를 해요. URL이 페이지가 되기까지의 순서 속에서 이 악수가 어디에 끼는지 볼 수 있어요."},
    {"to":"infra/security-group-ip","kind":"related","reason":"보안 그룹이 허용하지 않은 SYN을 조용히 버리면, 클라이언트는 TCP 재전송 규칙대로 SYN을 다시 보내다가 '시간 초과'를 내요. 보안 그룹 때문에 접속이 안 될 때 보이는 오류가 TCP 3단계 악수에서 시작돼요."}
  ],
  "sources": [
    {"title":"RFC 9293 Transmission Control Protocol (TCP), §3.3.2 State Machine Overview, §3.4 Sequence Numbers, §3.4.1 Initial Sequence Number Selection, §3.5 Establishing a Connection (Figures 6, 8), §3.6 Closing a Connection (Figure 12), §3.6.1, §3.8.1, §3.8.3, §4 Glossary","url":"https://www.rfc-editor.org/rfc/rfc9293","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 6298 Computing TCP's Retransmission Timer, §2.1, §5.5","url":"https://www.rfc-editor.org/rfc/rfc6298","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 4987 TCP SYN Flooding Attacks and Common Mitigations, §2.2 Theory of Operation, §3.6 SYN Cookies","url":"https://www.rfc-editor.org/rfc/rfc4987","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"socket — Low-level networking interface (listen, accept, SO_REUSEADDR and TIME_WAIT)","url":"https://docs.python.org/3/library/socket.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Node.js net module — server.listen() backlog, socket 'connect' event","url":"https://nodejs.org/api/net.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

브라우저가 서버에 데이터를 보내기 전에, TCP는 왜 꼭 메시지를 세 번 주고받을까요? 그냥 바로 보내면 안 될까요?

TCP는 보내는 바이트마다 번호를 붙여서, 빠진 조각은 다시 받고 뒤섞인 조각은 순서대로 맞춰요(TCP와 UDP 문서에서 봤어요). 그러려면 데이터를 보내기 전에 **양쪽이 "제 번호는 여기서부터예요"를 서로 알려 주고, 상대가 그걸 잘 받았는지 확인**해야 해요. 이 약속을 맞추는 짧은 인사가 3단계 악수예요.

이 인사가 없으면 받는 쪽은 첫 바이트가 몇 번인지 몰라서 순서를 맞출 수 없어요. 네트워크를 오래 떠돌다 늦게 도착한 옛 연결 요청을 새 손님으로 착각할 수도 있어요.

## 이름부터 알고 가요

- **세그먼트(segment)**: TCP가 한 번에 보내는 조각 하나예요. 앞부분 헤더에 번호와 표시가 들어 있어요.
- **제어 비트(control bits)**: 헤더에 켜고 끄는 표시예요. 이 문서에서는 SYN(synchronize, 번호 맞추기와 연결 시작), ACK(acknowledgment, 확인 번호가 들어 있음), FIN(finish, 보낼 것 끝), RST(reset, 초기화와 거절) 네 개를 써요.
- **순서 번호(sequence number, SEQ)**: 보내는 바이트마다 붙는 32비트 번호예요. 0부터 4,294,967,295(2의 32제곱 빼기 1)까지 쓰고, 끝에 닿으면 0으로 돌아가요.
- **초기 순서 번호(Initial Sequence Number, ISN)**: 연결마다 새로 고르는 시작 번호예요. RFC 9293 §3.4.1은 약 4마이크로초마다 1씩 늘어나는 시계에, 연결 정보와 비밀 키로 만든 값을 더해 고르라고 해요. 그래서 바깥에서 보면 맞히기 어려운 무작위 수처럼 보여요.
- **확인 응답 번호(acknowledgment number)**: "여기까지 받았으니 다음엔 이 번호를 주세요"라는 답이에요. 그림과 코드에서는 ACK=… 로 적어요.
- **3단계 악수(three-way handshake)**: TCP 연결을 열 때 주고받는 세 메시지, SYN → SYN+ACK → ACK예요(§3.5).
- **연결 상태(connection state)**: 양쪽이 각자 기억하는 단계예요(§3.3.2). 여는 쪽에서는 CLOSED(연결 없음), LISTEN(손님 기다림), SYN-SENT(SYN을 보내고 답 기다림), SYN-RECEIVED(SYN을 받고 답한 뒤 확인 기다림), ESTABLISHED(연결됨)를 봐요. 닫는 쪽에서는 FIN-WAIT-1, FIN-WAIT-2, CLOSE-WAIT, LAST-ACK, TIME-WAIT를 봐요.
- **왕복 시간(Round-Trip Time, RTT)**과 **재전송 타이머(Retransmission TimeOut, RTO)**: 메시지가 갔다가 답이 오기까지 걸리는 시간, 그리고 답을 기다리다 다시 보낼 때까지의 시간이에요.

비유하면 **전화 통화의 첫인사**예요. "여보세요, 제 목소리 들리세요?"(SYN) → "네, 잘 들려요. 제 목소리도 들리세요?"(SYN+ACK) → "네, 잘 들려요."(ACK) 세 마디가 끝나야 두 사람 모두 "내 말이 가고, 상대 말이 온다"를 확인해요.

## 처음엔 이렇게 생겼어요

클라이언트 A(예: 브라우저)가 서버 B의 443번 포트에 연결하려 해요. 연결 하나는 A의 IP 주소와 포트, B의 IP 주소와 포트, 이렇게 네 값으로 구별해요.

| | 클라이언트 A | 서버 B |
|---|---|---|
| 상태 | CLOSED | LISTEN (443번 포트에서 기다림) |
| 시작 번호 | 511616025 (무작위로 고름) | 아직 없음. SYN이 오면 골라요 (1372175472) |
| 상대에게서 다음에 받을 번호 | 모름 | 모름 |

두 시작 번호는 아래 코드가 Python 난수(씨앗 2026으로 고정)로 뽑은 값이에요. 실제 운영체제는 앞에서 말한 시계와 비밀 키로 골라요.

## 한 칸씩 따라가 봐요

규칙은 세 가지예요.

1. 보낼 때 SEQ 자리에는 **내 다음 번호**를 적어요.
2. **SYN과 FIN은 번호를 하나씩** 차지해요. ACK만 담은 메시지는 번호를 쓰지 않아요.
3. ACK 자리에는 **상대에게서 다음에 받고 싶은 번호**, 곧 받은 번호에 차지한 개수를 더한 값을 적어요.

::: sketch
```json
{"caption": "무작위 시작 번호로 TCP 연결을 맺고(SYN → SYN+ACK → ACK) 닫기까지(FIN·ACK 두 번), 양쪽 상태가 바뀌는 모습", "kind": "frames", "width": 860, "height": 540, "frames": [{"title": "처음", "add": [{"id": "hA", "type": "box", "x": 50, "y": 14, "w": 200, "h": 52, "label": "클라이언트 A", "fill": "solid"}, {"id": "hB", "type": "box", "x": 610, "y": 14, "w": 200, "h": 52, "label": "서버 B", "fill": "solid"}, {"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "CLOSED", "size": 19}, {"id": "iA", "type": "text", "x": 55, "y": 140, "label": "시작 번호 511616025", "size": 18}, {"id": "lA", "type": "line", "x": 150, "y": 164, "x2": 150, "y2": 524, "tone": "gray"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LISTEN", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 아직 없음", "size": 18}, {"id": "lB", "type": "line", "x": 710, "y": 164, "x2": 710, "y2": 524, "tone": "gray"}], "note": "서버 B는 손님을 기다리는 **LISTEN**, 클라이언트 A는 연결이 없는 **CLOSED**예요. A는 연결을 열기 전에 시작 번호를 무작위로 하나 골랐어요. 고른 번호는 ==511616025==번이에요.", "guess": {"ask": "A가 맨 처음 보낼 메시지는 무엇일까요?", "choices": ["SYN", "ACK", "데이터"], "answer": ["SYN"]}}, {"title": "① SYN", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "SYN-SENT", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 1372175472", "tone": "red", "size": 18}, {"id": "m0", "type": "arrow", "x": 156, "y": 204, "x2": 704, "y2": 212, "label": "SYN · SEQ=511616025", "size": 18, "tone": "red"}], "note": "A가 '연결하고 싶어요, 제 번호는 511616025부터예요'라는 연결 요청(**SYN**)을 보내요. A는 답을 기다리는 SYN-SENT가 되고, 받은 B는 SYN-RECEIVED가 되면서 자기 시작 번호도 무작위로 골라요.", "guess": {"ask": "B의 답에 들어갈 ACK 번호는?", "choices": ["511616025", "511616026", "1372175472"], "answer": ["511616026"]}}, {"title": "② SYN+ACK", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 1372175472", "size": 18}, {"id": "m0", "type": "arrow", "x": 156, "y": 204, "x2": 704, "y2": 212, "label": "SYN · SEQ=511616025", "size": 18}, {"id": "m1", "type": "arrow", "x": 704, "y": 248, "x2": 156, "y2": 256, "label": "SYN+ACK · SEQ=1372175472 · ACK=511616026", "size": 18, "tone": "red"}], "note": "B가 두 가지를 한 메시지에 담아요. '당신 번호 잘 받았어요, 다음은 ==511616026==번 주세요'(ACK)와 '제 번호는 1372175472부터예요'(SYN)예요. SYN이 번호 하나를 차지해서 +1이에요. 받은 A는 연결됨(**ESTABLISHED**) 상태가 돼요.", "guess": {"ask": "A가 보낼 마지막 악수의 ACK 번호는?", "choices": ["1372175472", "1372175473", "511616026"], "answer": ["1372175473"]}}, {"title": "③ ACK: 연결됨", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "m1", "type": "arrow", "x": 704, "y": 248, "x2": 156, "y2": 256, "label": "SYN+ACK · SEQ=1372175472 · ACK=511616026", "size": 18}, {"id": "m2", "type": "arrow", "x": 156, "y": 292, "x2": 704, "y2": 300, "label": "ACK · SEQ=511616026 · ACK=1372175473", "size": 18, "tone": "red"}], "note": "A가 'B의 번호도 잘 받았어요, 다음은 1372175473번'이라고 답해요. 이제 **B도 ESTABLISHED**예요. 양쪽이 서로의 시작 번호를 알고, 자기 번호가 닿았다는 확인도 받았어요. 데이터를 주고받는 모습은 TCP와 UDP 문서의 그림에 있어요.", "guess": {"ask": "A가 다 쓰고 닫을 때 보낼 표시는?", "choices": ["FIN", "RST", "SYN"], "answer": ["FIN"]}}, {"title": "④ FIN", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "FIN-WAIT-1", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "CLOSE-WAIT", "size": 19, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 156, "y": 292, "x2": 704, "y2": 300, "label": "ACK · SEQ=511616026 · ACK=1372175473", "size": 18}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "FIN · SEQ=511616026 · ACK=1372175473", "size": 18, "tone": "red"}], "note": "A가 '저는 보낼 게 끝났어요'라는 끝 표시(**FIN**)를 보내요. ③의 ACK는 번호를 쓰지 않아서 FIN의 SEQ도 511616026이에요. A는 FIN-WAIT-1, B는 CLOSE-WAIT가 돼요.", "guess": {"ask": "B가 FIN을 받았다고 답할 ACK 번호는?", "choices": ["511616026", "511616027"], "answer": ["511616027"]}}, {"title": "⑤ ACK", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "FIN-WAIT-2", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "CLOSE-WAIT", "size": 19}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "FIN · SEQ=511616026 · ACK=1372175473", "size": 18}, {"id": "m4", "type": "arrow", "x": 704, "y": 380, "x2": 156, "y2": 388, "label": "ACK · SEQ=1372175473 · ACK=511616027", "size": 18, "tone": "red"}], "note": "B가 FIN을 잘 받았다고 답해요. FIN도 번호 하나를 차지해서 ACK는 ==511616027==번이에요. A는 B의 FIN을 기다리는 **FIN-WAIT-2** 상태가 돼요. B는 아직 보낼 게 남았다면 더 보낼 수 있어요.", "guess": {"ask": "B도 FIN을 보내면 A는 바로 CLOSED가 될까요?", "choices": ["네, 바로", "아니요, 기다려요"], "answer": ["아니요, 기다려요"]}}, {"title": "⑥ FIN", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "TIME-WAIT", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LAST-ACK", "size": 19, "tone": "red"}, {"id": "m4", "type": "arrow", "x": 704, "y": 380, "x2": 156, "y2": 388, "label": "ACK · SEQ=1372175473 · ACK=511616027", "size": 18}, {"id": "m5", "type": "arrow", "x": 704, "y": 424, "x2": 156, "y2": 432, "label": "FIN · SEQ=1372175473 · ACK=511616027", "size": 18, "tone": "red"}], "note": "B도 다 보내서 끝 표시(**FIN**)를 보내요. B는 마지막 확인을 기다리는 LAST-ACK가 되고, FIN을 받은 A는 **TIME-WAIT** 상태에 들어가요.", "guess": {"ask": "A가 보낼 마지막 ACK 번호는?", "choices": ["1372175473", "1372175474"], "answer": ["1372175474"]}}, {"title": "⑦ ACK", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "TIME-WAIT", "size": 19}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "CLOSED", "size": 19, "tone": "red"}, {"id": "m5", "type": "arrow", "x": 704, "y": 424, "x2": 156, "y2": 432, "label": "FIN · SEQ=1372175473 · ACK=511616027", "size": 18}, {"id": "m6", "type": "arrow", "x": 156, "y": 468, "x2": 704, "y2": 476, "label": "ACK · SEQ=511616027 · ACK=1372175474", "size": 18, "tone": "red"}], "note": "A가 마지막 ACK(1372175474)를 보내고, 받은 B는 **CLOSED** 상태로 정리를 끝내요. A는 아직 TIME-WAIT예요. 이 ACK가 사라지면 B가 FIN을 다시 보낼 텐데, 그때 다시 답해 줘야 하거든요.", "guess": {"ask": "A는 TIME-WAIT에서 얼마나 기다릴까요?", "choices": ["0초", "2 MSL", "끝없이"], "answer": ["2 MSL"]}}, {"title": "2 MSL 뒤", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "CLOSED", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "CLOSED", "size": 19}, {"id": "m6", "type": "arrow", "x": 156, "y": 468, "x2": 704, "y2": 476, "label": "ACK · SEQ=511616027 · ACK=1372175474", "size": 18}, {"id": "msl", "type": "text", "x": 170, "y": 512, "label": "2 × MSL = 2 × 2분 = 4분 기다린 뒤 CLOSED", "tone": "red", "size": 19}], "note": "A는 ==2 MSL== 동안 기다린 뒤 CLOSED가 돼요. MSL(Maximum Segment Lifetime)은 조각 하나가 네트워크에 머물 수 있는 가장 긴 시간이고, RFC 9293은 2분으로 잡아요. 늦게 떠돌던 옛 조각이 다음 연결에 섞이지 않게 기다리는 거예요."}]}
```
:::

왼쪽이 A, 오른쪽이 B이고 아래로 갈수록 나중이에요. 이름 아래 칸이 각자의 상태이고, 빨간색이 방금 바뀐 곳이에요. ①~③이 여는 악수, ④~⑦이 닫는 인사예요.

같은 규칙을 코드로 돌려 볼게요. 상태가 바뀌는 규칙은 표 하나(`MOVE`)에 모았어요. 그림과 같은 순서만 다루는 작은 모형이에요.

```python
import random

rng = random.Random(2026)        # 씨앗을 고정해서 '무작위' 번호가 매번 같게 나와요
nxt = {"A": rng.getrandbits(32), "B": rng.getrandbits(32)}   # 시작 번호(ISN), 0 ~ 2**32-1
print("시작 번호  A:", nxt["A"], " B:", nxt["B"])
want = {}                        # 상대에게서 다음에 받을 번호 = 내가 보낼 ACK
state = {"A": "CLOSED", "B": "LISTEN"}
MOVE = {("CLOSED", "SYN 보냄"): "SYN-SENT", ("LISTEN", "SYN 받음"): "SYN-RECEIVED",
        ("SYN-SENT", "SYN+ACK 받음"): "ESTABLISHED", ("SYN-RECEIVED", "ACK 받음"): "ESTABLISHED",
        ("ESTABLISHED", "FIN 보냄"): "FIN-WAIT-1", ("ESTABLISHED", "FIN 받음"): "CLOSE-WAIT",
        ("FIN-WAIT-1", "ACK 받음"): "FIN-WAIT-2", ("CLOSE-WAIT", "FIN 보냄"): "LAST-ACK",
        ("FIN-WAIT-2", "FIN 받음"): "TIME-WAIT", ("LAST-ACK", "ACK 받음"): "CLOSED"}

def send(who, kind):
    other = "B" if who == "A" else "A"
    seq, ack = nxt[who], want.get(who, "-")
    size = 1 if kind in ("SYN", "SYN+ACK", "FIN") else 0   # SYN·FIN은 번호 1개, ACK는 0개
    nxt[who] = (seq + size) % 2**32
    want[other] = (seq + size) % 2**32
    state[who] = MOVE.get((state[who], kind + " 보냄"), state[who])
    state[other] = MOVE.get((state[other], kind + " 받음"), state[other])
    print(f"{who}→{other} {kind:7} SEQ={seq:<10} ACK={ack:<10}  A={state['A']:<11} B={state['B']}")

for who, kind in [("A", "SYN"), ("B", "SYN+ACK"), ("A", "ACK"),
                  ("A", "FIN"), ("B", "ACK"), ("B", "FIN"), ("A", "ACK")]:
    send(who, kind)
```

실행 결과

```text
시작 번호  A: 511616025  B: 1372175472
A→B SYN     SEQ=511616025  ACK=-           A=SYN-SENT    B=SYN-RECEIVED
B→A SYN+ACK SEQ=1372175472 ACK=511616026   A=ESTABLISHED B=SYN-RECEIVED
A→B ACK     SEQ=511616026  ACK=1372175473  A=ESTABLISHED B=ESTABLISHED
A→B FIN     SEQ=511616026  ACK=1372175473  A=FIN-WAIT-1  B=CLOSE-WAIT
B→A ACK     SEQ=1372175473 ACK=511616027   A=FIN-WAIT-2  B=CLOSE-WAIT
B→A FIN     SEQ=1372175473 ACK=511616027   A=TIME-WAIT   B=LAST-ACK
A→B ACK     SEQ=511616027  ACK=1372175474  A=TIME-WAIT   B=CLOSED
```

- ACK 칸은 늘 상대가 마지막으로 보낸 SEQ에, 그 메시지가 차지한 번호 개수를 더한 값이에요.
- 셋째 줄의 ACK와 넷째 줄의 FIN은 SEQ가 같아요. ACK만 담은 메시지는 번호를 쓰지 않으니까요. RFC 9293 그림 6에서도 마지막 ACK와 그 뒤의 첫 데이터가 같은 SEQ를 써요.

## 왜 이렇게 돼요?

1. 바이트에 번호를 붙이려면 양쪽 모두 네 가지가 필요해요. 내 시작 번호를 보내고, 그걸 받았다는 확인을 받고, 상대의 시작 번호를 받고, 받았다고 확인해 줘야 해요. RFC 9293 §3.4.1이 이 네 단계를 그대로 적어요.
2. 네 단계 중 가운데 둘, "네 번호 받았어요"(ACK)와 "제 번호는 이거예요"(SYN)는 둘 다 B가 A에게 하는 말이에요. 그래서 **한 메시지로 합칠 수 있고**, 넷이 셋이 돼요.
3. 둘로 줄이면 모자라요. SYN과 SYN+ACK만 주고받으면 **B는 자기 시작 번호가 A에게 닿았는지 확인을 못 받아요.**
4. 더 큰 이유는 **옛 중복 SYN(old duplicate SYN)**이에요. RFC 9293 §3.5는 3단계 악수의 주된 이유를 "옛 연결 요청이 혼란을 일으키지 않게 하는 것"이라고 해요. 아래 그림이 그 경우를 다룬 RFC 9293 그림 8이에요.

::: sketch
```json
{"caption": "RFC 9293 그림 8: 옛 SYN(SEQ=90)이 먼저 닿아도 세 번째 메시지 덕분에 A가 RST로 바로잡아요", "kind": "frames", "width": 860, "height": 520, "frames": [{"title": "처음", "add": [{"id": "hA", "type": "box", "x": 50, "y": 14, "w": 200, "h": 52, "label": "클라이언트 A", "fill": "solid"}, {"id": "hB", "type": "box", "x": 610, "y": 14, "w": 200, "h": 52, "label": "서버 B", "fill": "solid"}, {"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "SYN-SENT", "size": 19}, {"id": "iA", "type": "text", "x": 55, "y": 140, "label": "시작 번호 100", "size": 18}, {"id": "lA", "type": "line", "x": 150, "y": 164, "x2": 150, "y2": 504, "tone": "gray"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LISTEN", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호는 나중에", "size": 18}, {"id": "lB", "type": "line", "x": 710, "y": 164, "x2": 710, "y2": 504, "tone": "gray"}, {"id": "new", "type": "arrow", "x": 156, "y": 204, "x2": 390, "y2": 212, "label": "SYN · SEQ=100 …", "size": 18, "tone": "red"}, {"id": "ghost", "type": "text", "x": 280, "y": 242, "label": "예전 SYN(SEQ=90)이 아직 떠돌아요", "tone": "gray", "size": 18}], "note": "A는 SEQ=100으로 SYN을 보냈고, 그 SYN은 아직 오는 중이에요. 그런데 예전에 보냈다가 길에서 늦어진 **옛 SYN**(SEQ=90)이 네트워크에 남아 있어요. 번호는 RFC 9293 그림 8과 같아요.", "guess": {"ask": "B는 옛 SYN과 새 SYN을 구별할 수 있을까요?", "choices": ["있어요", "없어요"], "answer": ["없어요"]}}, {"title": "옛 SYN 도착", "remove": ["ghost"], "add": [{"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 300", "tone": "red", "size": 18}, {"id": "new", "type": "arrow", "x": 156, "y": 204, "x2": 390, "y2": 212, "label": "SYN · SEQ=100 …", "size": 18, "tone": "gray"}, {"id": "dup", "type": "arrow", "x": 390, "y": 248, "x2": 704, "y2": 256, "label": "SYN · SEQ=90 (옛것)", "size": 18, "tone": "red"}], "note": "옛 SYN이 먼저 B에 닿아요. B는 이게 옛것인지 알 방법이 없어서, 평소처럼 받아들이고 **SYN-RECEIVED** 상태가 돼요.", "guess": {"ask": "B의 SYN+ACK에 담길 ACK 번호는?", "choices": ["91", "101", "301"], "answer": ["91"]}}, {"title": "SYN+ACK", "add": [{"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 300", "size": 18}, {"id": "dup", "type": "arrow", "x": 390, "y": 248, "x2": 704, "y2": 256, "label": "SYN · SEQ=90 (옛것)", "size": 18, "tone": "gray"}, {"id": "m2", "type": "arrow", "x": 704, "y": 292, "x2": 156, "y2": 300, "label": "SYN+ACK · SEQ=300 · ACK=91", "size": 18, "tone": "red"}, {"id": "bad", "type": "text", "x": 170, "y": 326, "label": "101을 기다렸는데 91이 왔어요!", "tone": "red", "size": 18}], "note": "B가 SYN+ACK로 'ACK=91'을 보내요. A는 100번으로 시작했으니 101을 기다리고 있었죠. **91은 내가 보낸 SYN의 답이 아니에요.**", "guess": {"ask": "ACK=91을 받은 A는 어떻게 할까요?", "choices": ["받아들여요", "RST로 거절해요", "그냥 기다려요"], "answer": ["RST로 거절해요"]}}, {"title": "RST", "remove": ["bad"], "add": [{"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LISTEN", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호는 나중에", "size": 18}, {"id": "m2", "type": "arrow", "x": 704, "y": 292, "x2": 156, "y2": 300, "label": "SYN+ACK · SEQ=300 · ACK=91", "size": 18}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "RST · SEQ=91", "size": 18, "tone": "red"}], "note": "A가 **RST**(초기화)로 '그 연결은 내 것이 아니에요'라고 알려요. RST의 SEQ는 받은 ACK 값 91을 그대로 써서 B가 믿을 수 있게 해요. B는 다시 **LISTEN** 상태로 돌아가요.", "guess": {"ask": "진짜 SYN(100)이 닿으면 B는?", "choices": ["보통처럼 악수", "또 거절"], "answer": ["보통처럼 악수"]}}, {"title": "새 SYN 도착", "add": [{"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 400", "tone": "red", "size": 18}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "RST · SEQ=91", "size": 18}, {"id": "new", "type": "arrow", "x": 390, "y": 380, "x2": 704, "y2": 388, "label": "SYN · SEQ=100", "size": 18, "tone": "red"}], "note": "늦게 오던 진짜 SYN(SEQ=100)이 이제 닿아요. B는 다시 SYN-RECEIVED가 되고, 이번엔 시작 번호로 400을 골라요.", "guess": {"ask": "B의 새 SYN+ACK에 담길 ACK 번호는?", "choices": ["91", "101", "401"], "answer": ["101"]}}, {"title": "SYN+ACK", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 400", "size": 18}, {"id": "new", "type": "arrow", "x": 390, "y": 380, "x2": 704, "y2": 388, "label": "SYN · SEQ=100", "size": 18}, {"id": "m5", "type": "arrow", "x": 704, "y": 424, "x2": 156, "y2": 432, "label": "SYN+ACK · SEQ=400 · ACK=101", "size": 18, "tone": "red"}], "note": "B가 SYN+ACK(SEQ=400, ACK=101)를 보내요. 이번엔 A가 기다리던 ==101==번이 맞아서 A는 **ESTABLISHED** 상태가 돼요."}, {"title": "ACK: 연결됨", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "m5", "type": "arrow", "x": 704, "y": 424, "x2": 156, "y2": 432, "label": "SYN+ACK · SEQ=400 · ACK=101", "size": 18}, {"id": "m6", "type": "arrow", "x": 156, "y": 468, "x2": 704, "y2": 476, "label": "ACK · SEQ=101 · ACK=401", "size": 18, "tone": "red"}], "note": "A의 ACK(ACK=401)가 닿아 **B도 ESTABLISHED**예요. 세 번째 메시지에서 A가 '이게 내가 원한 연결'이라고 확인해 준 다음에야 B가 연결을 열어요. 메시지가 두 개뿐이었다면 B는 옛 SYN으로 연 연결을 붙잡고 있었을 거예요."}]}
```
:::

시작 번호를 연결마다 새로, 맞히기 어렵게 고르는 것도 같은 까닭이에요. 늘 0에서 시작하면 지난 연결의 늦은 조각이 새 연결의 번호와 겹치기 쉽고, 남이 번호를 맞혀 가짜 조각을 끼워 넣기도 쉬워요(§3.4.1).

::: why
세 번째 메시지는 "B의 번호를 받았어요"이면서 "이 연결은 내가 지금 원한 거예요"라는 A의 확인이에요. 이 확인이 와야 B가 연결을 열어요.
:::

## 이럴 땐 조심해요

**메시지가 사라지면** TCP는 기다렸다가 같은 번호로 다시 보내요. 이걸 재전송(retransmission)이라고 해요. 첫 SYN이라면 아직 왕복 시간을 잰 적이 없어서 RFC 6298 §2.1이 권하는 1초를 기다리고, 놓칠 때마다 기다리는 시간을 두 배로 늘려요(§5.5).

::: sketch
```json
{"caption": "첫 SYN이 사라지면: 1초를 기다렸다가 같은 번호로 다시 보내요", "kind": "frames", "width": 860, "height": 420, "frames": [{"title": "SYN이 사라짐", "add": [{"id": "hA", "type": "box", "x": 50, "y": 14, "w": 200, "h": 52, "label": "클라이언트 A", "fill": "solid"}, {"id": "hB", "type": "box", "x": 610, "y": 14, "w": 200, "h": 52, "label": "서버 B", "fill": "solid"}, {"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "SYN-SENT", "size": 19, "tone": "red"}, {"id": "iA", "type": "text", "x": 55, "y": 140, "label": "시작 번호 511616025", "size": 18}, {"id": "lA", "type": "line", "x": 150, "y": 164, "x2": 150, "y2": 404, "tone": "gray"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LISTEN", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 아직 없음", "size": 18}, {"id": "lB", "type": "line", "x": 710, "y": 164, "x2": 710, "y2": 404, "tone": "gray"}, {"id": "lost", "type": "arrow", "x": 156, "y": 204, "x2": 460, "y2": 212, "label": "SYN · SEQ=511616025", "size": 18, "tone": "red"}, {"id": "x", "type": "text", "x": 470, "y": 208, "label": "✕", "tone": "red", "size": 26}, {"id": "timer", "type": "box", "x": 170, "y": 232, "w": 250, "h": 40, "label": "타이머 1초, 째깍째깍", "tone": "yellow", "fill": "hachure", "size": 19}], "note": "A가 보낸 SYN이 중간에서 사라졌어요. A는 보내면서 **재전송 타이머**를 켜 둬요. 아직 왕복 시간을 잰 적이 없으니 RFC 6298이 권하는 처음 값 ==1초==로 기다려요.", "guess": {"ask": "1초 동안 답이 없으면 A는?", "choices": ["새 번호로 SYN", "같은 번호로 SYN", "바로 포기"], "answer": ["같은 번호로 SYN"]}}, {"title": "1초 뒤 다시", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "SYN-SENT", "size": 19}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 1372175472", "tone": "red", "size": 18}, {"id": "lost", "type": "arrow", "x": 156, "y": 204, "x2": 460, "y2": 212, "label": "SYN · SEQ=511616025", "size": 18, "tone": "gray"}, {"id": "x", "type": "text", "x": 470, "y": 208, "label": "✕", "tone": "gray", "size": 26}, {"id": "re", "type": "arrow", "x": 156, "y": 248, "x2": 704, "y2": 256, "label": "SYN · SEQ=511616025 (다시)", "size": 18, "tone": "red"}, {"id": "timer", "type": "box", "x": 170, "y": 276, "w": 250, "h": 40, "label": "또 놓치면 다음엔 2초", "tone": "yellow", "fill": "hachure", "size": 19}], "note": "1초가 지나도 답이 없어서 A가 **같은 SEQ 번호**로 SYN을 다시 보내요. 이번엔 닿아서 B가 SYN-RECEIVED가 돼요. 또 놓쳤다면 기다리는 시간을 두 배(2초)로 늘렸을 거예요.", "guess": {"ask": "B의 SYN+ACK에 담길 ACK 번호는?", "choices": ["511616026", "511616027"], "answer": ["511616026"]}}, {"title": "SYN+ACK", "remove": ["timer"], "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "시작 번호 1372175472", "size": 18}, {"id": "re", "type": "arrow", "x": 156, "y": 248, "x2": 704, "y2": 256, "label": "SYN · SEQ=511616025 (다시)", "size": 18}, {"id": "m2", "type": "arrow", "x": 704, "y": 292, "x2": 156, "y2": 300, "label": "SYN+ACK · SEQ=1372175472 · ACK=511616026", "size": 18, "tone": "red"}], "note": "B가 SYN+ACK로 답해요. 다시 보낸 SYN도 같은 번호라서 ACK는 처음과 같은 ==511616026==번이에요. A는 ESTABLISHED가 돼요.", "guess": {"ask": "B가 ESTABLISHED가 되려면 무엇이 와야 할까요?", "choices": ["A의 ACK", "A의 SYN 한 번 더"], "answer": ["A의 ACK"]}}, {"title": "ACK: 연결됨", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 704, "y": 292, "x2": 156, "y2": 300, "label": "SYN+ACK · SEQ=1372175472 · ACK=511616026", "size": 18}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "ACK · SEQ=511616026 · ACK=1372175473", "size": 18, "tone": "red"}], "note": "A의 ACK로 B도 ESTABLISHED예요. 1초 늦게 열렸을 뿐 번호는 그대로예요. SYN이 계속 사라지면 기다림을 늘려 가며 보내다가 결국 '시간 초과'로 포기해요."}]}
```
:::

SYN이 계속 사라지면 결국 연결 실패예요. RFC 9293 §3.8.3은 SYN 재전송을 적어도 3분 동안 이어 갈 수 있게 하라고 정해요. 앱은 그보다 일찍 포기해도 돼요. 방화벽이 SYN을 조용히 버리면 "시간 초과(timed out)"가 뜨는 이유예요. 반대로 아무도 듣지 않는 포트라면 거절(RST)이 바로 돌아와서 "연결 거부(refused)"가 떠요.

**악수는 프로그램이 아니라 운영체제가 해요.** 서버 프로그램이 `accept()` 함수를 부르기 전에 연결은 이미 맺어져 있어요.

```python
import socket

srv = socket.socket()                      # TCP 소켓
srv.bind(("127.0.0.1", 0))
srv.listen(5)                              # LISTEN: 아직 꺼내 가지 않은 연결을 5개까지 줄 세워요
cli = socket.socket()
cli.connect(srv.getsockname())             # 여기서 운영체제끼리 SYN → SYN+ACK → ACK
print("connect() 끝남. 서버 프로그램은 아직 accept()를 안 불렀어요")
conn, addr = srv.accept()                  # 이미 맺어진 연결을 줄에서 꺼내요
print("꺼낸 연결의 상대 포트 = 클라이언트 포트?", addr[1] == cli.getsockname()[1])
for s in (conn, cli, srv):
    s.close()
```

실행 결과

```text
connect() 끝남. 서버 프로그램은 아직 accept()를 안 불렀어요
꺼낸 연결의 상대 포트 = 클라이언트 포트? True
```

`listen(5)` 안의 숫자 5는 백로그(backlog)예요. Python 문서의 말로 "새 연결을 거절하기 전까지 시스템이 허용할, 아직 받아 가지 않은 연결의 수"예요.

**SYN 플러드(SYN flood)는 이 줄을 노려요.** 공격자가 가짜 출발 주소로 SYN을 잔뜩 보내요. 서버는 SYN마다 상태를 만들고 SYN+ACK를 보내지만, 마지막 ACK는 끝내 오지 않아요. SYN-RECEIVED에 걸린 반쯤 열린 연결이 백로그를 채우면 진짜 손님의 SYN이 무시되거나 다른 연결이 밀려나요(RFC 4987 §2.2).

**SYN 쿠키(SYN cookies)**는 SYN-RECEIVED 상태를 아예 저장하지 않아요. 필요한 정보를 SYN+ACK의 시작 번호 안에 담아 보내요(RFC 4987 §3.6). 진짜 손님이면 그 번호에 1을 더해 ACK로 돌려주니, 서버는 같은 계산을 다시 해서 맞는지만 보면 돼요. 아래는 그 생각만 남긴 모형이에요. 실제 방식은 시간에 따라 바뀌는 비트와 최대 세그먼트 크기(MSS) 같은 옵션 정보도 번호에 담아요.

```python
import hashlib, hmac

SECRET = b"only-the-server-knows"          # 서버만 아는 비밀 값

def cookie(ip, port, minute):              # 손님 주소·포트·시각을 비밀과 섞어 32비트로
    msg = f"{ip}:{port}|{minute}".encode()
    return int.from_bytes(hmac.new(SECRET, msg, hashlib.sha256).digest()[:4], "big")

def ack_ok(ip, port, ack, now):            # 저장해 둔 것 없이, 다시 계산해서 맞춰 봐요
    return any((cookie(ip, port, m) + 1) % 2**32 == ack for m in (now, now - 1))

y = cookie("198.51.100.7", 51000, minute=1000)    # SYN이 오면 이 값을 SYN+ACK의 SEQ로
print("SYN+ACK의 SEQ(쿠키):", y)
print("진짜 손님의 ACK      :", ack_ok("198.51.100.7", 51000, (y + 1) % 2**32, now=1000))
print("1분 뒤에 온 ACK      :", ack_ok("198.51.100.7", 51000, (y + 1) % 2**32, now=1001))
print("찍어 본 ACK          :", ack_ok("198.51.100.7", 51000, 12345, now=1000))
print("10분 뒤에 온 ACK     :", ack_ok("198.51.100.7", 51000, (y + 1) % 2**32, now=1010))
```

실행 결과

```text
SYN+ACK의 SEQ(쿠키): 4076241088
진짜 손님의 ACK      : True
1분 뒤에 온 ACK      : True
찍어 본 ACK          : False
10분 뒤에 온 ACK     : False
```

공짜는 아니에요. RFC 4987은 SYN 쿠키를 쓰면 몇몇 TCP 옵션, 특히 창 크기 배율(window scaling)을 못 쓰게 되는 걸 가장 큰 대가로 꼽아요. 그래서 보통은 공격이 의심될 만큼 몰릴 때나 관리자가 켤 때만 써요.

**TIME-WAIT 때문에 바로 다시 못 켤 때가 있어요.** 서버 프로그램을 껐다가 곧바로 켜면 "Address already in use" 오류가 날 수 있어요. Python 문서는 앞 실행이 남긴 소켓이 TIME-WAIT라서 그렇다고 설명하고, `SO_REUSEADDR` 옵션을 켜면 기다리지 않고 다시 쓸 수 있다고 해요.

**번호는 한 바퀴 돌아요.** SEQ는 4,294,967,295 다음에 0으로 돌아가서, 모든 계산을 2의 32제곱으로 나눈 나머지로 해요. 시작 번호를 고르는 시계는 약 4.55시간에 한 바퀴 돌아요(§3.4.1).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**연결 열기: 3단계 악수**

- SYN → SYN+ACK → ACK, 메시지 셋
- 양쪽 시작 번호를 맞춰요
- A는 SYN을 보내고 답을 받은 1 RTT 뒤부터 데이터를 보낼 수 있어요
:::
::: col
**연결 닫기: FIN과 ACK 두 번**

- FIN → ACK, FIN → ACK, 메시지 넷
- 방향마다 따로 닫아서, 한쪽이 닫아도 다른 쪽은 더 보낼 수 있어요(반쯤 닫힘, half-close, §3.6.1)
- 먼저 닫은 쪽은 TIME-WAIT로 2 MSL 기다려요
:::
::::

- **FIN과 RST**: FIN은 "다 보냈어요"라는 정중한 작별이고, RST는 즉시 끊기예요. RST를 보내면 연결 상태를 바로 버려요(§3.6).
- **UDP**: 악수가 없어서 첫 메시지를 바로 보내요. 대신 잃어버린 메시지는 프로그램이 직접 챙겨야 해요.
- **TLS 악수**: HTTPS는 TCP 악수가 끝난 연결 위에서 암호 설정을 위한 TLS 악수를 또 해요. 두 악수는 하는 일이 달라요. TCP는 번호를 맞추고, TLS는 키를 맞춰요.

::: fold
**JavaScript를 안다면**

Node.js의 `server.listen()` 함수도 같은 줄 길이(backlog)를 받고, 기본값은 511이에요. 실제 길이는 운영체제 설정이 정해요. 클라이언트 소켓의 `'connect'` 이벤트는 "연결이 맺어졌을 때", 곧 3단계 악수가 끝난 뒤에 와요. 브라우저의 `fetch()` 함수는 이 악수를 대신 해 줘서 코드에는 드러나지 않아요.
:::

## 스스로 확인해 봐요

::: check
A의 시작 번호가 4294967295라면, B의 SYN+ACK에 담길 ACK 번호는 몇일까요?

0이에요. SYN이 번호 하나를 차지해서 4294967296이 되어야 하는데, 번호는 2의 32제곱에서 0으로 돌아가요.
:::

::: check
메시지를 두 번만 주고받으면 무엇이 안 되는지 내 말로 설명해 보세요.

B는 자기 시작 번호가 A에게 닿았는지 확인을 못 받아요. 또 늦게 도착한 옛 SYN에 B가 답하는 순간 연결이 열린 걸로 쳐 버려서, A가 "그건 내 연결이 아니에요"라고 바로잡을 기회가 없어요.
:::

::: check
안 보고 다시 써 보기: A는 1000, B는 5000에서 시작해요. 연결을 열고, A가 'hi' 2바이트를 보내고 B가 확인한 뒤, A가 먼저 닫기까지 메시지마다 SEQ와 ACK를 적어 보세요.

SYN 1000 → SYN+ACK 5000·1001 → ACK 1001·5001 → 'hi' 1001·5001 → ACK 5001·1003 → FIN 1003·5001 → ACK 5001·1004 → FIN 5001·1004 → ACK 1004·5002예요. 앞이 SEQ, 뒤가 ACK예요.
:::

::: check
서버를 껐다 켰더니 "Address already in use"가 났어요. 어느 상태 때문이고, 그 상태는 왜 필요할까요?

먼저 닫은 쪽이 들어가는 TIME-WAIT 때문이에요. 마지막 ACK가 사라졌을 때 다시 답해 주고, 늦게 떠돌던 옛 조각이 같은 주소와 포트로 맺은 다음 연결에 섞이지 않게 2 MSL 동안 기다려요.
:::
