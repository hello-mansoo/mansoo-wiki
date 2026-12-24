---
{
  "title": "계층 모델",
  "titleEn": "Network Layer Models · OSI · TCP/IP",
  "summary": "통신 일을 층으로 나누고, 내려갈 때마다 그 층의 헤더를 앞에 붙여 보내요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["network","osi","tcp-ip","encapsulation"],
  "links": [
    {"to":"cs/tcp-udp","kind":"then","reason":"계층 모델의 전송 계층이 포트 번호로 프로그램을 골라요. 그 위에서 '순서와 재전송을 보장할지'를 TCP와 UDP가 서로 다르게 정해요."},
    {"to":"cs/http","kind":"then","reason":"HTTP는 응용 계층 프로토콜이라 아래 계층이 바이트를 상대 프로그램까지 날라 준다고 믿고 요청 문장만 정해요. 계층 모델을 알면 HTTP가 맡는 몫이 또렷해져요."},
    {"to":"cs/url-to-page","kind":"applies","reason":"URL 하나를 열 때 DNS·TCP·TLS·HTTP가 각자 자기 층의 헤더를 붙였다 떼며 차례로 일해요. 계층 모델이 실제로 돌아가는 모습이에요."},
    {"to":"algorithms/stack","kind":"related","reason":"보내는 쪽이 마지막에 붙인 바깥 헤더를 받는 쪽이 가장 먼저 벗겨요. 넣은 역순으로 꺼내는 스택의 LIFO 순서와 같아요."}
  ],
  "sources": [
    {"title":"RFC 1122 Requirements for Internet Hosts — Communication Layers, §1.1.3 Internet Protocol Suite, §1.3.1","url":"https://www.rfc-editor.org/rfc/rfc1122","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 768 User Datagram Protocol","url":"https://www.rfc-editor.org/rfc/rfc768","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 791 Internet Protocol, §3.1 Internet Header Format","url":"https://www.rfc-editor.org/rfc/rfc791","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 5737 IPv4 Address Blocks Reserved for Documentation","url":"https://www.rfc-editor.org/rfc/rfc5737","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"ISO/IEC 7498-1:1994 Open Systems Interconnection — Basic Reference Model","publisher":"ISO/IEC","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

브라우저가 메시지 하나를 보낼 때마다 Wi-Fi 전파, 어느 라우터를 거칠지, 잃어버린 조각 다시 보내기를 전부 직접 처리해야 한다면 어떨까요? 프로그램마다 같은 일을 또 짜야 하고, Wi-Fi를 유선으로 바꾸면 브라우저 코드까지 고쳐야 해요.

계층 모델은 통신 일을 **층으로 나눠서, 각 층이 바로 아래층의 서비스만 쓰고 바로 위층에 서비스를 주게** 만들어요. 그래서 한 층을 바꿔도 다른 층은 그대로 둘 수 있어요.

## 이름부터 알고 가요

- **계층(layer)**: 통신 일 가운데 한 부분을 맡는 단위예요. 위층은 아래층이 "어떻게" 하는지 모르고, "무엇을" 해 주는지만 알아요.
- **OSI 참조 모델(OSI reference model)**: ISO가 정한 7계층 모델이에요. 아래부터 물리, 데이터 링크, 네트워크, 전송, 세션, 표현, 응용이에요. 주로 설명용 기준 틀로 써요.
- **TCP/IP 모델(Internet protocol suite)**: 인터넷이 실제로 쓰는 4계층이에요. RFC 1122 §1.1.3은 응용(application), 전송(transport), 인터넷(internet), 링크(link) 계층으로 나눠요.
- **헤더(header)와 페이로드(payload)**: 헤더는 그 층이 일하는 데 필요한 정보(주소, 번호 등)이고, 페이로드는 위층에서 받은 내용 전체예요.
- **캡슐화(encapsulation)**: 아래층으로 내려가며 그 층의 헤더를 앞에 붙이는 일이에요. 받는 쪽은 바깥부터 벗겨요(역캡슐화, decapsulation).
- **IP 주소(IP address)**: 인터넷 계층에서 컴퓨터를 가리키는 주소예요. **포트(port)**는 전송 계층에서 그 컴퓨터 안의 어느 프로그램인지 가리키는 16비트 번호예요.

비유하면 **편지를 봉투에 넣고, 그 봉투를 다시 택배 상자에 넣는 일**이에요. 편지에는 내용만, 봉투에는 받는 사람 이름(포트), 상자에는 주소(IP)를 적어요. 택배 기사는 상자의 주소만 보고, 받는 집에서는 상자 → 봉투 → 편지 순서로 열어요.

## 한 칸씩 따라가 봐요

내 컴퓨터(192.168.0.10)의 프로그램이 서버(192.0.2.53, 문서 예시용 주소)의 53번 포트로 2바이트(`hi`)를 UDP로 보내려 해요. 처음엔 응용 계층에 보낼 내용 `hi`만 있어요. 규칙은 **내려갈 때마다 그 층의 헤더를 앞에 붙이고, 받는 쪽은 바깥 헤더부터 읽고 벗긴다**예요.

::: sketch
```json
{"caption": "'hi' 2바이트가 층을 내려가며 헤더를 하나씩 두르고, 받는 쪽이 바깥부터 벗기기", "kind": "frames", "width": 800, "height": 430, "frames": [{"title": "응용: 'hi'", "add": [{"id": "Lapp", "type": "text", "x": 24, "y": 76, "label": "응용 · 2바이트", "tone": "red", "size": 18}, {"id": "appd", "type": "box", "x": 620, "y": 52, "w": 90, "h": 48, "label": "hi", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "dir", "type": "text", "x": 24, "y": 24, "label": "보낼 때 ↓", "tone": "mute", "size": 19}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "응용 프로그램이 보낼 내용: 'hi' (68 69)", "tone": "red", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "보낼 곳: 192.0.2.53의 53번 포트", "size": 19}], "note": "내 컴퓨터(192.168.0.10)의 프로그램이 서버(192.0.2.53)의 53번 포트로 **'hi' 2바이트**를 보내려 해요. 응용 계층은 내용만 정해요.", "guess": {"ask": "UDP 헤더(8바이트)가 붙으면 모두 몇 바이트일까요?", "choices": ["2", "10", "30"], "answer": ["10"]}}, {"title": "전송: UDP 헤더", "add": [{"id": "Lapp", "type": "text", "x": 24, "y": 76, "label": "응용 · 2바이트", "tone": "mute", "size": 18}, {"id": "appd", "type": "box", "x": 620, "y": 52, "w": 90, "h": 48, "label": "hi", "size": 20, "fill": "hachure"}, {"id": "Ludp", "type": "text", "x": 24, "y": 146, "label": "전송 (UDP) · 10바이트", "tone": "red", "size": 18}, {"id": "udpu", "type": "box", "x": 470, "y": 122, "w": 142, "h": 48, "label": "UDP 헤더 8", "size": 20, "tone": "red"}, {"id": "udpd", "type": "box", "x": 620, "y": 122, "w": 90, "h": 48, "label": "hi", "size": 20, "fill": "hachure"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "UDP 헤더: 출발 포트 50000 · 도착 포트 53 · 길이 10 · 검사합 0", "tone": "red", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "c3 50 00 35 00 0a 00 00", "size": 19}], "note": "전송 계층(UDP)이 앞에 **8바이트 헤더**를 붙여요. 출발·도착 포트, 길이, 검사합이 2바이트씩 들어가요. 이제 ==10바이트==예요.", "guess": {"ask": "IP 헤더(20바이트)가 붙으면 모두 몇 바이트일까요?", "choices": ["22", "30", "40"], "answer": ["30"]}}, {"title": "인터넷: IP 헤더", "add": [{"id": "Ludp", "type": "text", "x": 24, "y": 146, "label": "전송 (UDP) · 10바이트", "tone": "mute", "size": 18}, {"id": "udpu", "type": "box", "x": 470, "y": 122, "w": 142, "h": 48, "label": "UDP 헤더 8", "size": 20}, {"id": "Lip", "type": "text", "x": 24, "y": 216, "label": "인터넷 (IPv4) · 30바이트", "tone": "red", "size": 18}, {"id": "ipi", "type": "box", "x": 300, "y": 192, "w": 162, "h": 48, "label": "IP 헤더 20", "size": 20, "tone": "red"}, {"id": "ipu", "type": "box", "x": 470, "y": 192, "w": 142, "h": 48, "label": "UDP 헤더 8", "size": 20}, {"id": "ipd", "type": "box", "x": 620, "y": 192, "w": 90, "h": 48, "label": "hi", "size": 20, "fill": "hachure"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "IP 헤더: 전체 길이 30 · TTL 64 · 다음 계층 17(UDP)", "tone": "red", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "192.168.0.10 → 192.0.2.53", "size": 19}], "note": "인터넷 계층(IPv4)이 UDP 10바이트 **전체** 앞에 20바이트 헤더를 또 붙여요. 다음 계층 번호 **17**가 '안에 든 건 UDP'라는 표시예요. 이제 ==30바이트==예요."}, {"title": "링크: 틀에 담기", "add": [{"id": "Lip", "type": "text", "x": 24, "y": 216, "label": "인터넷 (IPv4) · 30바이트", "tone": "mute", "size": 18}, {"id": "ipi", "type": "box", "x": 300, "y": 192, "w": 162, "h": 48, "label": "IP 헤더 20", "size": 20}, {"id": "Llink", "type": "text", "x": 24, "y": 286, "label": "링크", "tone": "red", "size": 18}, {"id": "linklh", "type": "box", "x": 170, "y": 262, "w": 122, "h": 48, "label": "링크 헤더", "size": 20, "tone": "red"}, {"id": "linki", "type": "box", "x": 300, "y": 262, "w": 162, "h": 48, "label": "IP 헤더 20", "size": 20}, {"id": "linku", "type": "box", "x": 470, "y": 262, "w": 142, "h": 48, "label": "UDP 헤더 8", "size": 20}, {"id": "linkd", "type": "box", "x": 620, "y": 262, "w": 90, "h": 48, "label": "hi", "size": 20, "fill": "hachure"}, {"id": "linklt", "type": "box", "x": 718, "y": 262, "w": 62, "h": 48, "label": "끝", "size": 20, "tone": "red"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "링크 계층(이더넷, Wi-Fi)의 틀에 담겨 나가요", "tone": "red", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "틀의 모양은 링크 종류마다 달라요", "size": 19}], "note": "링크 계층이 30바이트를 이더넷이나 Wi-Fi의 **틀**에 담아 내보내요. 틀의 모양은 링크마다 달라서 여기선 상자로만 그렸어요. 라우터는 이 틀과 IP 헤더만 보고 길을 골라요."}, {"title": "받는 쪽: 틀 벗기기", "add": [{"id": "Llink", "type": "text", "x": 24, "y": 286, "label": "링크", "tone": "blue", "size": 18}, {"id": "linklh", "type": "box", "x": 170, "y": 262, "w": 122, "h": 48, "label": "링크 헤더", "size": 20, "tone": "blue"}, {"id": "linklt", "type": "box", "x": 718, "y": 262, "w": 62, "h": 48, "label": "끝", "size": 20, "tone": "blue"}, {"id": "dir", "type": "text", "x": 24, "y": 24, "label": "받을 때 ↑", "tone": "blue", "size": 19}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "받는 쪽 링크 계층이 틀을 벗기고", "tone": "blue", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "안의 30바이트를 IP에게 넘겨요", "size": 19}], "note": "이제 받는 쪽이에요. 아래층부터 거꾸로 올라가요. 링크 계층이 바깥 **틀을 벗기고** 안의 30바이트를 IP에게 넘겨요.", "guess": {"ask": "IP 헤더의 다음 계층 번호 17은 누구에게 넘기라는 뜻일까요?", "choices": ["TCP", "UDP", "HTTP"], "answer": ["UDP"]}}, {"title": "IP 헤더 읽기", "add": [{"id": "Lip", "type": "text", "x": 24, "y": 216, "label": "인터넷 (IPv4) · 30바이트", "tone": "blue", "size": 18}, {"id": "ipi", "type": "box", "x": 300, "y": 192, "w": 162, "h": 48, "label": "IP 헤더 20", "size": 20, "tone": "blue"}, {"id": "Llink", "type": "text", "x": 24, "y": 286, "label": "링크", "tone": "mute", "size": 18}, {"id": "linklh", "type": "box", "x": 170, "y": 262, "w": 122, "h": 48, "label": "링크 헤더", "size": 20, "tone": "gray"}, {"id": "linklt", "type": "box", "x": 718, "y": 262, "w": 62, "h": 48, "label": "끝", "size": 20, "tone": "gray"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "IP 헤더를 읽어요: 다음 계층 번호 17 = UDP", "tone": "blue", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "→ 헤더를 벗기고 10바이트를 UDP에게", "size": 19}], "note": "IP가 자기 헤더만 읽어요. 다음 계층 번호가 **17**이니 UDP 몫이에요. 20바이트 헤더를 ==벗기고== 남은 10바이트를 UDP에게 넘겨요.", "guess": {"ask": "UDP는 'hi'를 받을 프로그램을 무엇으로 고를까요?", "choices": ["도착 포트", "출발 포트", "IP 주소"], "answer": ["도착 포트"]}}, {"title": "UDP 헤더 읽기", "add": [{"id": "appd", "type": "box", "x": 620, "y": 52, "w": 90, "h": 48, "label": "hi", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "Ludp", "type": "text", "x": 24, "y": 146, "label": "전송 (UDP) · 10바이트", "tone": "blue", "size": 18}, {"id": "udpu", "type": "box", "x": 470, "y": 122, "w": 142, "h": 48, "label": "UDP 헤더 8", "size": 20, "tone": "blue"}, {"id": "Lip", "type": "text", "x": 24, "y": 216, "label": "인터넷 (IPv4) · 30바이트", "tone": "mute", "size": 18}, {"id": "ipi", "type": "box", "x": 300, "y": 192, "w": 162, "h": 48, "label": "IP 헤더 20", "size": 20, "tone": "gray"}, {"id": "linki", "type": "box", "x": 300, "y": 262, "w": 162, "h": 48, "label": "IP 헤더 20", "size": 20, "tone": "gray"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "UDP 헤더를 읽어요: 도착 포트 53", "tone": "blue", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "→ 53번 포트를 연 프로그램에게 'hi'를 넘겨요", "size": 19}], "note": "UDP가 자기 헤더를 읽어요. 도착 포트 **53**를 보고, 그 포트를 연 프로그램에게 'hi'만 넘겨요. 마지막에 붙인 헤더를 가장 먼저 벗겼어요."}]}
```
:::

한 줄이 한 층에서 본 모습이에요. 빨간 칸은 그 층이 방금 붙인 헤더, 회색 칸은 받는 쪽이 이미 벗긴 헤더예요. 그림의 바이트 수와 헤더 값은 아래 코드가 만든 바이트에서 나왔어요.

실제 바이트를 만들어 볼게요.

```python
import struct

app = b"hi"                                            # 응용 계층이 보낼 내용
udp = struct.pack("!HHHH", 50000, 53, 8 + len(app), 0) + app
                     # ↑ UDP 헤더(RFC 768): 출발 포트, 도착 포트, 길이, 검사합 — 각 2바이트

def checksum(b):                                       # IPv4 헤더 검사합
    s = sum(struct.unpack("!10H", b))
    while s >> 16:
        s = (s & 0xFFFF) + (s >> 16)
    return ~s & 0xFFFF

src, dst = bytes([192, 168, 0, 10]), bytes([192, 0, 2, 53])
hdr = struct.pack("!BBHHHBBH4s4s", 0x45, 0, 20 + len(udp), 1, 0, 64, 17, 0, src, dst)
                     # ↑ IPv4 헤더(옵션 없이 20바이트): 버전·길이, 전체 길이, TTL 64, 다음 계층 17(UDP) …
hdr = hdr[:10] + struct.pack("!H", checksum(hdr)) + hdr[12:]
ip = hdr + udp

for name, data in [("응용", app), ("UDP", udp), ("IPv4", ip)]:
    print(f"{name:4} {len(data):2}바이트  {data.hex(' ')}")

ihl = (ip[0] & 0x0F) * 4                               # 받는 쪽: 바깥부터 벗겨요
proto = ip[9]
sport, dport, length, _ = struct.unpack("!HHHH", ip[ihl:ihl + 8])
print("IP 헤더 길이", ihl, "· 다음 계층 번호", proto, "· 도착 포트", dport, "· 내용", ip[ihl + 8:])
```

실행 결과

```text
응용    2바이트  68 69
UDP  10바이트  c3 50 00 35 00 0a 00 00 68 69
IPv4 30바이트  45 00 00 1e 00 01 00 00 40 11 f7 e6 c0 a8 00 0a c0 00 02 35 c3 50 00 35 00 0a 00 00 68 69
IP 헤더 길이 20 · 다음 계층 번호 17 · 도착 포트 53 · 내용 b'hi'
```

- UDP 줄의 첫 두 바이트(`c3 50`)는 50000, 다음 두 바이트(`00 35`)는 53이에요. 내용(`68 69`) 앞에 8바이트가 **붙었어요**.
- IPv4 줄은 UDP 10바이트 전체 앞에 20바이트가 **더 붙었어요**. 바이트 `11`(10진수 17)이 "안에 든 건 UDP"라는 표시예요.

## 왜 이렇게 돼요?

1. 각 층은 **자기 헤더만 읽어요**. 라우터는 IP 주소만 보고 다음 길을 고르니까, 안의 내용이 HTTP인지 DNS인지 몰라도 돼요.
2. 그래서 한 층을 바꿔도 위아래는 그대로예요. Wi-Fi를 유선으로 바꿔도 IP 헤더와 그 안쪽은 같아요.
3. 받는 쪽이 올바른 위층에 넘기려면 "안에 든 게 무엇인지"가 헤더에 있어야 해요. 그 역할을 IP의 다음 계층 번호와 전송 계층의 포트가 맡아요.
4. 대가는 **헤더 비용**이에요. 위 예에서 내용 2바이트를 보내려고 30바이트가 됐어요. 작은 메시지일수록 헤더 비율이 커져요.

## 이럴 땐 조심해요

- **층이 딱 나뉘지는 않아요**: RFC 1122 §1.3.1은 엄격한 계층화가 불완전한 모델(imperfect model)이라고 적어요. 공유기의 주소 변환(NAT)이나 방화벽은 IP 층 장비인데도 포트까지 들여다봐요.
- **TLS의 자리**: TLS는 TCP 위, HTTP 아래에 끼어 있어서 4계층 어디에 넣을지 애매해요. 그림의 층 이름보다 "누가 누구의 서비스를 쓰나"를 보면 돼요.
- **OSI 5·6층**: TCP/IP 모델에는 세션·표현 계층이 따로 없어요. RFC 1122 §1.1.3은 인터넷의 응용 계층이 OSI의 위 두 층(표현과 응용) 일을 합쳐 맡는다고 설명해요.

## 비슷한 것과 견줘 봐요

| OSI 7계층 | TCP/IP 4계층 | 예 |
|---|---|---|
| 응용·표현·세션 | 응용 | HTTP, DNS |
| 전송 | 전송 | TCP, UDP |
| 네트워크 | 인터넷 | IP |
| 데이터 링크·물리 | 링크 | 이더넷, Wi-Fi |

헤더를 붙이고 벗기는 순서는 스택(stack)과 같아요. 마지막에 붙인 링크 틀을 가장 먼저 벗기고, 가장 먼저 붙인 UDP 헤더를 가장 나중에 벗겨요.

::: fold
**JavaScript를 안다면**

`fetch()` 함수를 쓸 때 개발자는 응용 계층(요청 줄과 헤더)만 정해요. 아래 층은 운영체제와 네트워크 장비가 맡아요. 객체로 비유하면 `{ ip: { udp: { data: "hi" } } }` 모양이고, 꺼낼 때는 바깥 껍질부터 열어요.
:::

## 스스로 확인해 봐요

::: check
라우터는 왜 HTTP 요청인지 DNS 질의인지 몰라도 패킷을 전달할 수 있을까요?

라우터는 IP 헤더(도착 주소)만 보고 다음 길을 고르기 때문이에요. 그 안의 UDP·TCP 헤더와 내용은 페이로드로 그대로 실어 날라요.
:::

::: check
받는 컴퓨터가 30바이트를 받았을 때, `hi`를 어느 프로그램에 줄지 정하는 정보 두 가지는 무엇일까요?

IP 헤더의 다음 계층 번호 17(UDP에게 넘김)과 UDP 헤더의 도착 포트 53(그 포트를 연 프로그램에게 넘김)이에요.
:::

::: check
안 보고 OSI 7계층과 TCP/IP 4계층을 아래에서부터 적고, 서로 어떻게 대응하는지 선으로 이어 보세요.

물리·데이터 링크 → 링크, 네트워크 → 인터넷, 전송 → 전송, 세션·표현·응용 → 응용이에요.
:::
