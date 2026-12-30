---
{
  "title": "DNS 조회",
  "titleEn": "DNS Resolution",
  "summary": "이름을 IP 주소로 바꾸려고 루트부터 위임을 따라 내려가고, 답은 TTL 동안 캐시해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["network","dns","cache","udp"],
  "links": [
    {"to":"cs/tcp-udp","kind":"builds_on","reason":"DNS 질문은 질문 하나에 답 하나로 끝나는 작은 메시지라서 연결 준비 없이 UDP 53번 포트로 묻고, 답이 잘리면 TCP로 다시 물어요."},
    {"to":"algorithms/tree-bst","kind":"related","reason":"도메인 이름 공간은 루트에서 갈라지는 트리라서, DNS 조회는 루트에서 레이블 하나씩 아래 노드로 내려가는 트리 탐색과 같은 모양이에요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"DNS 답의 TTL과 HTTP 캐시의 max-age는 둘 다 원본 주인이 정한 시간 동안만 사본을 쓰게 해서, 빠르기와 최신성을 맞바꿔요."},
    {"to":"cs/https-tls","kind":"related","reason":"기본 DNS 답에는 서명이 없어 가짜 IP를 받을 수 있지만, HTTPS라면 가짜 서버가 그 도메인의 인증서를 내밀지 못해 TLS 악수에서 걸려요."},
    {"to":"cs/url-to-page","kind":"then","reason":"브라우저가 URL을 열 때 가장 먼저 하는 네트워크 일이 DNS 조회예요. 얻은 IP 주소로 TCP 연결을 시작하는 전체 순서를 이어서 볼 수 있어요."}
  ],
  "sources": [
    {"title":"RFC 1034 Domain Names — Concepts and Facilities, §2.3, §2.4, §3.6, §4.2.1, §4.3.1, §5.3.2, §5.3.3","url":"https://www.rfc-editor.org/rfc/rfc1034","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 1035 Domain Names — Implementation and Specification, §2.3.4, §3.2.2, §4.1.1, §4.1.2, §4.2.1","url":"https://www.rfc-editor.org/rfc/rfc1035","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 6891 Extension Mechanisms for DNS (EDNS(0)), §4.3, §6.2.3","url":"https://www.rfc-editor.org/rfc/rfc6891","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"RFC 5737 IPv4 Address Blocks Reserved for Documentation","url":"https://www.rfc-editor.org/rfc/rfc5737","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"Node.js DNS documentation — Implementation considerations","url":"https://nodejs.org/api/dns.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

주소창에 `www.example.com` 주소를 쳤는데, 내 컴퓨터는 그 서버가 어디 있는지 어떻게 알까요?

인터넷의 패킷은 숫자 주소(IP 주소)로만 가요. 사람은 이름을 기억하고, 서버는 이사 다니며 주소가 바뀌어요. 세상의 모든 이름을 서버 한 대의 표에 모으면 그 서버가 모든 질문과 모든 수정을 떠안아야 하죠. DNS(Domain Name System, 도메인 이름 시스템)는 이름을 **트리로 나눠 각 부분의 주인에게 맡기고(위임), 받은 답을 정해진 시간 동안 캐시**해서 이 문제를 풀어요.

## 이름부터 알고 가요

- **도메인 이름 공간(domain name space)**: 루트에서 갈라지는 이름 트리예요. `www.example.com.` 이름은 오른쪽부터 루트(맨 끝 점) → `com` → `example` → `www` 순서로 내려간 자리예요. 점 사이 한 칸(레이블)은 63바이트, 이름 전체는 255바이트 이하예요(RFC 1035 §2.3.4).
- **리소스 레코드(Resource Record, RR)**: 이름에 붙은 정보 한 줄이에요. A(IPv4 주소), NS(그 영역을 맡은 서버), CNAME(별칭) 등이 있어요(§3.2.2).
- **권한 네임서버(authoritative name server)**: 어떤 영역의 레코드를 직접 가진 서버예요. 아래 영역은 "저 서버에 물어보세요"라는 NS 레코드로 넘겨요. 이걸 **위임(delegation)**이라고 해요.
- **리졸버(resolver)**: 질문을 받아 여러 네임서버를 돌며 답을 찾아 주는 프로그램이에요(RFC 1034 §2.4).
- **재귀(recursive) 질의와 반복(iterative) 질의**: 재귀는 받은 쪽이 끝까지 대신 찾아 주는 방식, 반복은 "저기 물어보세요"라고 돌려보내면 묻는 쪽이 따라가는 방식이에요(§2.3, §4.3.1).
- **TTL(Time To Live)**: 레코드를 캐시에 둬도 되는 시간(초)이에요(§3.6).

비유하면 DNS는 **안내 데스크를 거쳐 사람 찾기**예요. 본사 안내(루트)는 "com 건물로 가세요"만 알려 주고, com 건물 안내는 "example 층으로", example 층에서 비로소 자리 번호를 알려 줘요. 한 번 들은 길은 수첩(캐시)에 적어 두고요.

## 한 칸씩 따라가 봐요

처음엔 리졸버의 캐시가 비어 있어요. 서버마다 아는 건 하나뿐이에요. 루트는 "`com.` 영역은 com 서버 담당", com 서버는 "`example.com.` 영역은 example 서버 담당", example 서버는 "`www.example.com.` 이름의 A = 192.0.2.10, TTL 300초"를 알아요. 이 IP 주소(192.0.2.10)는 문서 예시용으로 따로 떼어 둔 주소예요(RFC 5737). 같은 이름을 0초, 10초, 400초에 물어볼게요.

::: sketch
```json
{"caption": "DNS 조회: 0초엔 루트 → com → example, 10초엔 캐시, 400초엔 남은 위임으로 example 서버에 바로", "kind": "frames", "width": 900, "height": 580, "frames": [{"title": "0초: 질문", "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 0초", "tone": "red", "size": 22}, {"id": "hresolver", "type": "box", "x": 40, "y": 46, "w": 140, "h": 40, "label": "리졸버", "size": 19}, {"id": "lresolver", "type": "line", "x": 110, "y": 92, "x2": 110, "y2": 352, "tone": "mute"}, {"id": "hroot", "type": "box", "x": 455, "y": 46, "w": 130, "h": 40, "label": "루트", "size": 19}, {"id": "lroot", "type": "line", "x": 520, "y": 92, "x2": 520, "y2": 352, "tone": "mute"}, {"id": "hcom", "type": "box", "x": 600, "y": 46, "w": 130, "h": 40, "label": "com 서버", "size": 19}, {"id": "lcom", "type": "line", "x": 665, "y": 92, "x2": 665, "y2": 352, "tone": "mute"}, {"id": "hexample", "type": "box", "x": 740, "y": 46, "w": 150, "h": 40, "label": "example 서버", "size": 19}, {"id": "lexample", "type": "line", "x": 815, "y": 92, "x2": 815, "y2": 352, "tone": "mute"}, {"id": "q", "type": "text", "x": 124, "y": 112, "label": "내 컴퓨터: www.example.com의 IP는?", "tone": "red", "size": 19}, {"id": "sep", "type": "line", "x": 20, "y": 372, "x2": 880, "y2": 372, "tone": "mute"}, {"id": "ch", "type": "text", "x": 30, "y": 396, "label": "리졸버 캐시 (이름 → 값 · 남은 시간)", "tone": "mute", "size": 18}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "(비어 있어요)", "tone": "mute", "size": 19}], "note": "내 컴퓨터가 리졸버에게 `www.example.com` 이름의 IP 주소를 물어요. 리졸버의 **캐시는 비어 있어서** 처음부터 찾아야 해요.", "guess": {"ask": "캐시가 비었어요. 리졸버가 처음 물을 곳은?", "choices": ["루트", "com 서버", "example 서버"], "answer": ["루트"]}}, {"title": "루트", "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 0초", "size": 22}, {"id": "q", "type": "text", "x": 124, "y": 112, "label": "내 컴퓨터: www.example.com의 IP는?", "size": 19}, {"id": "a0", "type": "arrow", "x": 116, "y": 160, "x2": 514, "y2": 160, "tone": "red"}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "www.example.com A?", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 514, "y": 196, "x2": 116, "y2": 196, "tone": "red"}, {"id": "t1", "type": "text", "x": 124, "y": 182, "label": "위임: com. 영역 → com 서버", "tone": "red", "size": 18}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "com. → com 서버 · 172800초 남음", "tone": "red", "size": 19}], "note": "리졸버가 **루트**에 물어요. 루트는 답을 모르고 'com. 영역은 com 서버에게 물어보세요'라고 ==위임==만 알려 줘요. 리졸버는 이걸 캐시에 적어요.", "guess": {"ask": "다음엔 누구에게 물을까요?", "choices": ["루트", "com 서버", "example 서버"], "answer": ["com 서버"]}}, {"title": "com 서버", "add": [{"id": "a0", "type": "arrow", "x": 116, "y": 160, "x2": 514, "y2": 160}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "www.example.com A?", "size": 18}, {"id": "a1", "type": "arrow", "x": 514, "y": 196, "x2": 116, "y2": 196}, {"id": "t1", "type": "text", "x": 124, "y": 182, "label": "위임: com. 영역 → com 서버", "size": 18}, {"id": "a2", "type": "arrow", "x": 116, "y": 232, "x2": 659, "y2": 232, "tone": "red"}, {"id": "t2", "type": "text", "x": 124, "y": 218, "label": "www.example.com A?", "tone": "red", "size": 18}, {"id": "a3", "type": "arrow", "x": 659, "y": 268, "x2": 116, "y2": 268, "tone": "red"}, {"id": "t3", "type": "text", "x": 124, "y": 254, "label": "위임: example.com. 영역 → example 서버", "tone": "red", "size": 18}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "com. → com 서버 · 172800초 남음", "size": 19}, {"id": "c1", "type": "text", "x": 40, "y": 472, "label": "example.com. → example 서버 · 172800초 남음", "tone": "red", "size": 19}], "note": "**com 서버**도 답 대신 'example.com. 영역은 example 서버에게'라고 위임해요. 이것도 캐시에 적어요."}, {"title": "example 서버", "add": [{"id": "a2", "type": "arrow", "x": 116, "y": 232, "x2": 659, "y2": 232}, {"id": "t2", "type": "text", "x": 124, "y": 218, "label": "www.example.com A?", "size": 18}, {"id": "a3", "type": "arrow", "x": 659, "y": 268, "x2": 116, "y2": 268}, {"id": "t3", "type": "text", "x": 124, "y": 254, "label": "위임: example.com. 영역 → example 서버", "size": 18}, {"id": "a4", "type": "arrow", "x": 116, "y": 304, "x2": 809, "y2": 304, "tone": "red"}, {"id": "t4", "type": "text", "x": 124, "y": 290, "label": "www.example.com A?", "tone": "red", "size": 18}, {"id": "a5", "type": "arrow", "x": 809, "y": 340, "x2": 116, "y2": 340, "tone": "red"}, {"id": "t5", "type": "text", "x": 124, "y": 326, "label": "답: A 192.0.2.10 · TTL 300", "tone": "red", "size": 18}, {"id": "c1", "type": "text", "x": 40, "y": 472, "label": "example.com. → example 서버 · 172800초 남음", "size": 19}, {"id": "c2", "type": "text", "x": 40, "y": 510, "label": "www.example.com. → 192.0.2.10 · 300초 남음", "tone": "red", "size": 19}], "note": "**example 서버**는 이 이름의 주인이라 답을 알아요. A 레코드 192.0.2.10, TTL 300초. 리졸버는 답을 캐시에 적고 내 컴퓨터에 돌려줘요. 물어본 곳 ==3곳==이에요.", "guess": {"ask": "10초 뒤 같은 질문이 오면 몇 곳에 물을까요?", "choices": ["0곳", "1곳", "3곳"], "answer": ["0곳"]}}, {"title": "10초: 캐시", "remove": ["a0", "a1", "t1", "a2", "t2", "a3", "t3", "a4", "t4", "a5", "t5"], "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 10초", "tone": "red", "size": 22}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "캐시에 있어요 → 바로 답 (물어본 곳 0)", "tone": "red", "size": 19}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "com. → com 서버 · 172790초 남음", "size": 19}, {"id": "c1", "type": "text", "x": 40, "y": 472, "label": "example.com. → example 서버 · 172790초 남음", "size": 19}, {"id": "c2", "type": "text", "x": 40, "y": 510, "label": "www.example.com. → 192.0.2.10 · 290초 남음", "size": 19}], "note": "10초 뒤 같은 질문이 와요. 답의 남은 시간이 **290초**라 아무에게도 묻지 않고 캐시에서 바로 답해요.", "guess": {"ask": "400초가 되면 www 답(TTL 300)은 어떻게 될까요?", "choices": ["아직 써요", "만료돼요"], "answer": ["만료돼요"]}}, {"title": "400초: 만료", "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 400초", "tone": "red", "size": 22}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "캐시: 답은 만료, 위임은 남았어요", "tone": "red", "size": 19}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "com. → com 서버 · 172400초 남음", "size": 19}, {"id": "c1", "type": "text", "x": 40, "y": 472, "label": "example.com. → example 서버 · 172400초 남음", "size": 19}, {"id": "c2", "type": "text", "x": 40, "y": 510, "label": "www.example.com. → 192.0.2.10 · 만료 (100초 지남)", "tone": "gray", "size": 19}], "note": "400초가 됐어요. 답은 300초에 끝나서 ==만료==됐어요. 하지만 example.com. 위임은 아직 **172400초** 남았어요.", "guess": {"ask": "그럼 어디부터 다시 물을까요?", "choices": ["루트", "com 서버", "example 서버"], "answer": ["example 서버"]}}, {"title": "400초: 바로 example", "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 400초", "size": 22}, {"id": "a0", "type": "arrow", "x": 116, "y": 160, "x2": 809, "y2": 160, "tone": "red"}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "www.example.com A?", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 809, "y": 196, "x2": 116, "y2": 196, "tone": "red"}, {"id": "t1", "type": "text", "x": 124, "y": 182, "label": "답: A 192.0.2.10 · TTL 300", "tone": "red", "size": 18}, {"id": "c2", "type": "text", "x": 40, "y": 510, "label": "www.example.com. → 192.0.2.10 · 300초 남음", "tone": "red", "size": 19}, {"id": "sum", "type": "text", "x": 30, "y": 552, "label": "물어본 곳: 0초 → 3곳 · 10초 → 0곳 · 400초 → 1곳", "tone": "blue", "size": 19}], "note": "그래서 루트와 com 서버를 건너뛰고 **example 서버에 바로** 물어요. 새 답은 700초까지 써요. 캐시는 가장 아래 위임부터 다시 내려가게 해 줘요."}]}
```
:::

왼쪽 세로줄이 리졸버, 오른쪽 세 줄이 네임서버예요. 화살표는 질문과 답이고, 아래 칸은 리졸버의 캐시예요. 그림은 간단히 한 거예요. 실제 위임 답에는 서버 이름(NS)과 그 주소(glue 레코드, §4.2.1)가 함께 오고, 리졸버는 루트 서버 주소를 설정 파일로 미리 갖고 있어요(§5.3.2).

같은 흐름을 코드로 흉내 냈어요. 위임의 TTL 172800초는 예시 값이에요.

```python
SERVERS = {   # 서버마다 아는 것: 영역 → (종류, 값, TTL 초)
    "루트":         {"com.": ("위임", "com 서버", 172800)},
    "com 서버":     {"example.com.": ("위임", "example 서버", 172800)},
    "example 서버": {"www.example.com.": ("답", "192.0.2.10", 300)},
}
cache = {}                                   # 이름 → (값, 만료 시각)

def resolve(name, now):
    if name in cache and cache[name][1] > now:
        return cache[name][0], ["캐시"]
    asked, server = [], "루트"
    for zone in ["example.com.", "com."]:    # 캐시에 남은 가장 아래 위임부터
        if zone in cache and cache[zone][1] > now:
            server = cache[zone][0]
            break
    while True:
        asked.append(server)
        zone = next(z for z in SERVERS[server] if name.endswith(z))
        kind, value, ttl = SERVERS[server][zone]
        cache[zone if kind == "위임" else name] = (value, now + ttl)
        if kind == "답":
            return value, asked
        server = value

for now in [0, 10, 400]:
    ip, asked = resolve("www.example.com.", now)
    print(f"{now:>3}초: {ip}  물어본 곳 {asked}")
```

실행 결과

```text
  0초: 192.0.2.10  물어본 곳 ['루트', 'com 서버', 'example 서버']
 10초: 192.0.2.10  물어본 곳 ['캐시']
400초: 192.0.2.10  물어본 곳 ['example 서버']
```

실제로 선을 타는 질문 메시지도 만들어 봤어요(RFC 1035 §4.1.1 헤더, §4.1.2 질문).

```python
import struct
header = struct.pack("!HHHHHH", 0x1234, 0x0100, 1, 0, 0, 0)   # ID, 플래그(RD=1), 질문 1개
qname = b"".join(bytes([len(p)]) + p.encode() for p in "www.example.com".split(".")) + b"\x00"
msg = header + qname + struct.pack("!HH", 1, 1)               # QTYPE 1(A), QCLASS 1(IN)
print(len(msg), "바이트:", msg.hex(" "))
```

실행 결과

```text
33 바이트: 12 34 01 00 00 01 00 00 00 00 00 00 03 77 77 77 07 65 78 61 6d 70 6c 65 03 63 6f 6d 00 00 01 00 01
```

이름은 점 대신 "길이 + 글자"로 들어가요. `03 77 77 77` 바이트가 세 글자 www, `07` 바이트로 시작하는 일곱 글자가 example, 마지막 `00` 바이트가 루트예요. 플래그의 RD(Recursion Desired)는 "끝까지 찾아 주세요"라는 재귀 요청 표시예요.

## 이럴 땐 조심해요

- **바뀐 주소가 바로 안 보여요**: 서버 주인이 주소를 바꿔도, 이미 캐시한 리졸버는 TTL이 끝날 때까지 옛 답을 써요. 언제 다 바뀌는지, 끊기지 않게 옮기려면 무엇부터 하는지는 [TTL 문서](/wiki/infra/dns-ttl)에서 따라가 봐요.
- **없는 이름**: 응답 코드(RCODE) 3은 "그런 이름이 없어요(Name Error)"예요(RFC 1035 §4.1.1).
- **UDP 512바이트**: 확장 없는 UDP 메시지는 512바이트까지예요. 넘으면 잘렸다는 TC 표시를 켜고(§4.2.1), 묻는 쪽은 TCP로 다시 물어요. 요즘 리졸버는 EDNS(0) 확장으로 더 큰 UDP 답을 받을 수 있다고 질문에 적어 보내요(RFC 6891 §4.3, §6.2.3).
- **위조**: 기본 DNS 답에는 서명이 없어서 가짜 IP를 받을 수 있어요. HTTPS라면 그 가짜 서버는 도메인 인증서를 내밀 수 없어서 TLS에서 걸려요.

::: fold
**JavaScript를 안다면**

Node.js의 `dns.lookup()` 함수는 운영체제 기능(hosts 파일과 OS 설정 포함)을 쓰고, `dns.resolve4()` 함수는 늘 네트워크로 DNS 질문을 보내요(Node.js 문서). 그래서 hosts 파일에만 있는 이름은 `lookup` 함수로는 풀려도 `resolve4` 함수로는 안 풀릴 수 있어요. Python의 `socket.getaddrinfo()` 함수는 `lookup` 쪽과 같은 운영체제 경로를 써요.
:::

## 스스로 확인해 봐요

::: check
400초 질문이 루트가 아니라 example 서버부터 시작한 이유는 뭘까요?

`www.example.com.` 답은 TTL 300초가 지나 만료됐지만, `example.com.` 위임은 TTL 172800초라 캐시에 남아 있었어요. 리졸버는 캐시에 남은 가장 아래 위임부터 내려가요.
:::

::: check
0초에 답을 받은 뒤 example 서버가 멈췄어요. 100초와 400초에 같은 이름을 물으면 각각 어떻게 될까요?

100초에는 답이 나와요. TTL 300초가 아직 안 지나서 캐시로 답해요. 400초에는 캐시가 만료돼 example 서버에 물어야 하는데 대답이 없으니, 기본 규칙대로라면 조회가 실패해요.
:::

::: check
안 보고 `mail.example.com` 이름의 질문 이름(QNAME) 바이트를 16진수로 써 보세요.

`04 6d 61 69 6c 07 65 78 61 6d 70 6c 65 03 63 6f 6d 00` 바이트예요. mail 레이블은 네 글자라 길이 바이트 04로 시작해요.
:::
