---
{
  "title": "IP 주소·포트·CIDR",
  "titleEn": "IP Addresses, Ports and CIDR",
  "summary": "IP 주소는 컴퓨터 번호, 포트는 그 안의 프로그램 번호, CIDR는 앞 비트가 같은 주소 묶음이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["network","ip","port","cidr","subnet"],
  "links": [
    {"to":"cs/network-layers","kind":"builds_on","reason":"계층 모델에서 IP 주소는 인터넷 계층이 컴퓨터를 고르는 번호이고, 포트는 전송 계층이 프로그램을 고르는 번호예요. 두 번호가 어느 층 헤더에 적히는지 알면 IP 주소와 포트가 하는 일이 또렷해져요."},
    {"to":"cs/binary-twos-complement","kind":"builds_on","reason":"IP 주소와 CIDR 접두사는 32칸짜리 2진수의 앞 몇 칸을 보는 일이에요. 2진수 자릿값을 알고 오면 /24 같은 CIDR 표기와 넷마스크가 바로 읽혀요."},
    {"to":"infra/security-group-ip","kind":"then","reason":"보안 그룹 규칙은 '이 CIDR 블록에서 이 포트로 오는 연결만 허용'처럼 적어요. IP 주소·포트·CIDR를 알고 나면 보안 그룹 규칙이 무엇을 열고 닫는지, IP가 바뀌면 왜 막히는지 읽혀요."},
    {"to":"cs/tcp-handshake","kind":"then","reason":"TCP 연결은 양 끝의 소켓 주소(IP 주소와 포트의 짝) 두 개로 구별돼요. 소켓 주소를 먼저 알면 TCP 3-way handshake가 누구와 누구 사이의 약속인지 보여요."},
    {"to":"cs/dns","kind":"related","reason":"DNS는 도메인 이름을 IP 주소로 바꿔 주고, 그 질문은 잘 알려진 53번 포트로 보내요. IP 주소와 포트를 알면 DNS 조회 메시지가 어디로 가는지 따라갈 수 있어요."}
  ],
  "sources": [
    {"title":"RFC 791 Internet Protocol — §2.3 Addressing, Glossary","url":"https://www.rfc-editor.org/rfc/rfc791","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 1918 Address Allocation for Private Internets — §2, §3 Private Address Space","url":"https://www.rfc-editor.org/rfc/rfc1918","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 4632 Classless Inter-domain Routing (CIDR) — Abstract, §3.1 Basic Concept and Prefix Notation","url":"https://www.rfc-editor.org/rfc/rfc4632","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 6335 IANA Procedures for the Management of the Service Name and Transport Protocol Port Number Registry — §3, §6 Port Number Ranges","url":"https://www.rfc-editor.org/rfc/rfc6335","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9293 Transmission Control Protocol — §3.1 Header Format, §3.4.1, §4 Glossary (socket)","url":"https://www.rfc-editor.org/rfc/rfc9293","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 3022 Traditional IP Network Address Translator (Traditional NAT) — Abstract, §1","url":"https://www.rfc-editor.org/rfc/rfc3022","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"Service Name and Transport Protocol Port Number Registry (ports 22, 53, 80, 443)","url":"https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml","publisher":"IANA","kind":"official","accessed":"2026-12-22"},
    {"title":"ipaddress — IPv4/IPv6 manipulation library, Python documentation","url":"https://docs.python.org/3/library/ipaddress.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"socket — Low-level networking interface (AF_INET address pairs, getservbyname), Python documentation","url":"https://docs.python.org/3/library/socket.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Google Public DNS — Get started (8.8.8.8, 2001:4860:4860::8888)","url":"https://developers.google.com/speed/public-dns/docs/using","publisher":"Google","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

택배를 보내려면 받는 사람 주소가 있어야 하죠. 인터넷도 같아요. 데이터가 찾아가려면 "**어느 컴퓨터**의 **어느 프로그램**"인지 정확히 말할 수 있어야 해요.

그런데 주소 하나만으로는 모자랄 때가 많아요. 서버 방화벽이나 클라우드 보안 그룹에 "우리 사무실 컴퓨터들만 들어오게 해 줘"라고 적고 싶다고 해 봐요. 주소를 수백 개씩 한 줄 한 줄 적을 수는 없으니, **주소 묶음을 한 줄로 쓰는 방법**이 필요해요.

보안 그룹 설정에서 `10.0.0.0/16` 같은 글자를 본 적 있나요? 거기에 주소가 몇 개 들어 있는지, 내 노트북 주소가 그 안에 드는지 바로 답할 수 있으면 이 페이지는 끝이에요. 그 세 도구, IP 주소와 포트와 CIDR를 차례로 볼게요.

## 이름부터 알고 가요

- **IP 주소(IP address)**: 인터넷 계층에서 컴퓨터(정확히는 네트워크에 붙은 연결 하나)를 가리키는 번호예요. 이 페이지에서 주로 다루는 IPv4 주소는 **32비트** 길이예요. RFC 791 §2.3은 주소가 "네 옥텟(32비트)의 고정 길이"라고 적어요.
- **옥텟(octet)**: 8비트 묶음이에요. IPv4 주소를 점으로 나눈 네 칸이 각각 한 옥텟이라서 칸마다 0~255가 들어가요. 이렇게 쓰는 법을 점 십진 표기(dotted decimal)라고 해요.
- **네트워크 부분과 호스트 부분(network part, host part)**: RFC 791은 주소가 "네트워크 번호로 시작하고, 그 뒤에 나머지(rest)라고 부르는 지역 주소가 온다"고 해요. 앞부분이 같은 주소끼리 같은 네트워크예요. 호스트(host)는 네트워크에 붙은 컴퓨터를 뜻해요.
- **CIDR(Classless Inter-Domain Routing, 클래스 없는 도메인 간 라우팅)**: 네트워크 부분이 몇 비트인지 주소 뒤에 슬래시와 숫자(`/n`)로 적는 방식이에요. RFC 4632 §3.1은 슬래시 뒤에 0부터 32까지의 십진수를 쓰고, 그 수가 "의미 있는 비트 수"라고 해요. 이 앞부분을 **접두사(prefix)**라고 불러요.
- **넷마스크(netmask)**: 앞 n비트는 1, 나머지는 0인 32비트 값이에요. 크기(n)가 24인 접두사의 넷마스크는 255.255.255.0이에요.
- **포트(port)**: 한 컴퓨터 안에서 데이터를 어느 프로그램에게 줄지 고르는 번호예요. RFC 6335는 포트가 16비트 수라고 해서 0~65535까지 있어요.
- **소켓 주소(socket address)**: IP 주소와 포트를 콜론(:)으로 붙인 짝이에요. 예를 들면 `192.168.10.37:443` 모양이에요. RFC 9293 용어집은 소켓을 "인터넷 주소와 TCP 포트를 이어 붙인 주소"라고 정의해요.
- **사설 주소(private address)**: RFC 1918이 회사나 집 안 네트워크용으로 떼어 둔 세 블록이에요. 인터넷에서 길을 알려 주지 않는 주소라서, 바깥에서 바로 찾아올 수 없어요. 나머지 주소는 흔히 공인 주소(public address)라고 불러요.

비유하면 **아파트 주소**예요. 동 번호가 네트워크 부분, 호수가 호스트 부분, 집 안의 방 번호가 포트예요. 같은 동에 사는 집은 동 번호가 같고, 택배 기사(라우터)는 먼저 동을 찾은 다음 호수를 찾아요.

::: sketch
```json
{"caption": "아파트로 보는 192.168.10.37:443 — 동은 네트워크, 호는 호스트, 방은 포트", "kind": "frames", "width": 860, "height": 410, "frames": [{"title": "동 = 네트워크", "add": [{"id": "roofL", "type": "line", "x": 40, "y": 96, "x2": 220, "y2": 40}, {"id": "roofR", "type": "line", "x": 220, "y": 40, "x2": 400, "y2": 96}, {"id": "bldg", "type": "box", "x": 40, "y": 96, "w": 360, "h": 300}, {"id": "bname", "type": "text", "x": 60, "y": 128, "label": "192.168.10동", "tone": "blue", "size": 22}, {"id": "u0", "type": "box", "x": 58, "y": 160, "w": 96, "h": 56, "label": "1호", "size": 20}, {"id": "u1", "type": "box", "x": 172, "y": 160, "w": 96, "h": 56, "label": "2호", "size": 20}, {"id": "u2", "type": "box", "x": 286, "y": 160, "w": 96, "h": 56, "label": "3호", "size": 20}, {"id": "u3", "type": "box", "x": 58, "y": 236, "w": 96, "h": 56, "label": "…", "size": 20}, {"id": "u4", "type": "box", "x": 172, "y": 236, "w": 96, "h": 56, "label": "37호", "size": 20}, {"id": "u5", "type": "box", "x": 286, "y": 236, "w": 96, "h": 56, "label": "…", "size": 20}, {"id": "u6", "type": "box", "x": 58, "y": 312, "w": 96, "h": 56, "label": "200호", "size": 20}, {"id": "u7", "type": "box", "x": 172, "y": 312, "w": 96, "h": 56, "label": "…", "size": 20}, {"id": "u8", "type": "box", "x": 286, "y": 312, "w": 96, "h": 56, "label": "254호", "size": 20}, {"id": "addr", "type": "text", "x": 440, "y": 60, "label": "192.168.10.37", "size": 26}, {"id": "l1", "type": "text", "x": 440, "y": 112, "label": "192.168.10 → 동 (네트워크)", "tone": "blue", "size": 20}], "note": "IP 주소(**192.168.10.37**)를 아파트 주소처럼 읽어 볼게요. 앞 24비트(**192.168.10**)는 ==동 번호==예요. 같은 동에 사는 집은 이 부분이 모두 같아요.", "guess": {"ask": "37호를 가리키는 건 주소의 어느 부분일까요?", "choices": ["앞 24비트", "뒤 8비트"], "answer": ["뒤 8비트"]}}, {"title": "호 = 호스트", "add": [{"id": "bname", "type": "text", "x": 60, "y": 128, "label": "192.168.10동", "size": 22}, {"id": "u4", "type": "box", "x": 172, "y": 236, "w": 96, "h": 56, "label": "37호", "tone": "red", "fill": "solid", "size": 20}, {"id": "l1", "type": "text", "x": 440, "y": 112, "label": "192.168.10 → 동 (네트워크)", "size": 20}, {"id": "l2", "type": "text", "x": 440, "y": 152, "label": "37 → 호 (호스트)", "tone": "red", "size": 20}], "note": "뒤 8비트(**37**)는 ==호수==예요. 동 안에서 집 한 채를 골라요. 이 동에는 0호부터 255호까지 256칸이 있어요.", "guess": {"ask": "37호 안에서 HTTPS 서버는 몇 번 방에 있을까요?", "choices": ["22번", "80번", "443번"], "answer": ["443번"]}}, {"title": "방 = 포트", "add": [{"id": "addr", "type": "text", "x": 440, "y": 60, "label": "192.168.10.37:443", "tone": "red", "size": 26}, {"id": "l2", "type": "text", "x": 440, "y": 152, "label": "37 → 호 (호스트)", "size": 20}, {"id": "l3", "type": "text", "x": 440, "y": 192, "label": "443 → 방 (포트)", "tone": "red", "size": 20}, {"id": "inside", "type": "box", "x": 430, "y": 228, "w": 404, "h": 136}, {"id": "insideT", "type": "text", "x": 444, "y": 254, "label": "37호 안의 방들", "tone": "mute", "size": 18}, {"id": "r0", "type": "box", "x": 444, "y": 282, "w": 120, "h": 62, "label": "22 SSH", "size": 18}, {"id": "r1", "type": "box", "x": 572, "y": 282, "w": 120, "h": 62, "label": "80 HTTP", "size": 18}, {"id": "r2", "type": "box", "x": 700, "y": 282, "w": 120, "h": 62, "label": "443 HTTPS", "tone": "red", "fill": "solid", "size": 18}], "note": "한 집 안에도 방이 여러 개예요. 포트 번호가 ==방 번호==예요. 443번 방에는 HTTPS 서버가 있어요. 그래서 소켓 주소(**192.168.10.37:443**)는 '192.168.10동 37호 443번 방'이라는 뜻이에요.", "guess": {"ask": "192.168.11.5는 192.168.10동에 살까요?", "choices": ["네", "아니요"], "answer": ["아니요"]}}, {"title": "같은 동, 다른 동", "remove": ["inside", "insideT", "r0", "r1", "r2"], "add": [{"id": "u4", "type": "box", "x": 172, "y": 236, "w": 96, "h": 56, "label": "37호", "tone": "gray", "size": 20}, {"id": "u6", "type": "box", "x": 58, "y": 312, "w": 96, "h": 56, "label": "200호", "tone": "blue", "fill": "solid", "size": 20}, {"id": "addr", "type": "text", "x": 440, "y": 60, "label": "192.168.10.37:443", "size": 26}, {"id": "l1", "type": "text", "x": 440, "y": 112, "label": "192.168.10 → 동 (네트워크)", "tone": "gray", "size": 20}, {"id": "l2", "type": "text", "x": 440, "y": 152, "label": "37 → 호 (호스트)", "tone": "gray", "size": 20}, {"id": "l3", "type": "text", "x": 440, "y": 192, "label": "443 → 방 (포트)", "tone": "gray", "size": 20}, {"id": "near", "type": "text", "x": 440, "y": 232, "label": "192.168.10.200 → 같은 동 200호", "tone": "blue", "size": 20}, {"id": "farT", "type": "text", "x": 440, "y": 272, "label": "192.168.11.5 → 다른 동이에요", "size": 20}, {"id": "roofL2", "type": "line", "x": 500, "y": 334, "x2": 620, "y2": 302}, {"id": "roofR2", "type": "line", "x": 620, "y": 302, "x2": 740, "y2": 334}, {"id": "far", "type": "box", "x": 500, "y": 334, "w": 240, "h": 60, "label": "192.168.11동", "size": 18}], "note": "**192.168.10.200** 주소는 앞 24비트가 같아서 같은 동 200호예요. **192.168.11.5** 주소는 동 번호(192.168.11)가 달라서 다른 동이에요. 다른 동으로 가는 편지는 라우터가 날라 줘요."}]}
```
:::

이 비유는 접두사가 24비트일 때 딱 맞아요. 접두사 길이를 바꾸면 동과 호를 나누는 선이 움직여요. 그게 바로 다음 그림이에요.

## 처음엔 이렇게 생겼어요

집 공유기에 붙은 내 노트북에는 **192.168.10.37** 주소가 붙어 있어요. 노트북 안에서는 웹 서버 프로그램이 443번 포트에서 연결을 기다려요. 그러니 이 프로그램의 소켓 주소는 `192.168.10.37:443` 하나로 적어요.

네 칸을 2진수로 펼쳐 두면 이래요.

| 칸(옥텟) | 십진수 | 2진수 8자리 | 어떻게 나왔나 |
|---|---|---|---|
| 첫째 | 192 | 11000000 | 128 + 64 |
| 둘째 | 168 | 10101000 | 128 + 32 + 8 |
| 셋째 | 10 | 00001010 | 8 + 2 |
| 넷째 | 37 | 00100101 | 32 + 4 + 1 |

아직 접두사 길이를 정하지 않았으니, 어디까지가 네트워크 부분인지는 몰라요. 궁금한 건 두 가지예요. 블록 192.168.10.0/24 안에는 주소가 몇 개일까요? 주소 192.168.10.200과 192.168.11.5는 그 안에 들까요?

잘 알려진 포트(well-known port) 번호는 IANA라는 기관이 표로 관리해요. 22번은 SSH, 53번은 DNS, 80번은 HTTP, 443번은 HTTPS예요. 운영체제도 서비스 이름과 번호 표를 갖고 있어서, 이름으로 번호를 찾을 수 있어요.

```python
import socket

for name in ("ssh", "domain", "http", "https"):
    print(name, socket.getservbyname(name, "tcp"))   # 이름으로 잘 알려진 포트 번호 찾기
```

실행 결과

```text
ssh 22
domain 53
http 80
https 443
```

DNS의 서비스 이름은 domain이라서, IANA 표에도 53번이 그 이름으로 올라 있어요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **접두사 길이가 n이면 앞 n비트가 같은 주소끼리 한 블록이고, 블록 안 주소 개수는 2를 (32 − n)번 곱한 수예요.** 남은 비트 하나마다 0과 1 두 갈래가 생기니까요. 2를 24번 곱한 수는 2²⁴처럼 작게 올려 쓰거나 2^24로 써요. 접두사를 /8 → /16 → /24 → /32로 늘리고, 마지막에 /0도 봐요.

::: sketch
```json
{"caption": "192.168.10.37의 32비트에서 앞 n비트(네트워크 부분)를 칠해 가며 /8 · /16 · /24 · /32 · /0 블록 읽기", "kind": "frames", "width": 960, "height": 440, "frames": [{"title": "주소 한 개", "add": [{"id": "ldec", "type": "text", "x": 20, "y": 52, "label": "주소", "tone": "mute", "size": 18}, {"id": "d0", "type": "box", "x": 118, "y": 30, "w": 190, "h": 44, "label": "192", "size": 24}, {"id": "d1", "type": "box", "x": 324, "y": 30, "w": 190, "h": 44, "label": "168", "size": 24}, {"id": "d2", "type": "box", "x": 530, "y": 30, "w": 190, "h": 44, "label": "10", "size": 24}, {"id": "d3", "type": "box", "x": 736, "y": 30, "w": 190, "h": 44, "label": "37", "size": 24}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "점으로 나눈 네 칸, 칸마다 0~255", "size": 21}], "note": "IPv4 주소(**192.168.10.37**)는 점으로 나눈 네 칸이에요. 칸마다 0부터 255까지 들어가요. 숫자 255가 2진수 8자리로 쓸 수 있는 가장 큰 수라서 그래요.", "guess": {"ask": "192를 2진수 8자리로 쓰면 무엇일까요?", "choices": ["11000000", "10101000", "00001010"], "answer": ["11000000"]}}, {"title": "32비트로 펼치기", "add": [{"id": "lbits", "type": "text", "x": 20, "y": 116, "label": "비트", "tone": "mute", "size": 18}, {"id": "b0", "type": "box", "x": 118, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b1", "type": "box", "x": 142, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b2", "type": "box", "x": 166, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b3", "type": "box", "x": 190, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b4", "type": "box", "x": 214, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b5", "type": "box", "x": 238, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b6", "type": "box", "x": 262, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b7", "type": "box", "x": 286, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b8", "type": "box", "x": 324, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b9", "type": "box", "x": 348, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b10", "type": "box", "x": 372, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b11", "type": "box", "x": 396, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b12", "type": "box", "x": 420, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b13", "type": "box", "x": 444, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b14", "type": "box", "x": 468, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b15", "type": "box", "x": 492, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b16", "type": "box", "x": 530, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b17", "type": "box", "x": 554, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b18", "type": "box", "x": 578, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b19", "type": "box", "x": 602, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b20", "type": "box", "x": 626, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b21", "type": "box", "x": 650, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b22", "type": "box", "x": 674, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b23", "type": "box", "x": 698, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b24", "type": "box", "x": 736, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b25", "type": "box", "x": 760, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b26", "type": "box", "x": 784, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b27", "type": "box", "x": 808, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b28", "type": "box", "x": 832, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b29", "type": "box", "x": 856, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b30", "type": "box", "x": 880, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b31", "type": "box", "x": 904, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "한 칸 = 8비트(옥텟) → 4칸 × 8 = 32비트", "tone": "red", "size": 21}], "note": "각 칸을 2진수 8자리로 펼치면 ==32칸==이 돼요. 첫 칸의 192는 128과 64의 합이라서 ==11000000==, 넷째 칸의 37은 32와 4와 1의 합이라서 ==00100101==로 적어요. 컴퓨터는 이 32비트를 숫자 하나로 다뤄요.", "guess": {"ask": "/8 블록에는 주소가 몇 개 들어 있을까요?", "choices": ["8", "256", "16,777,216"], "answer": ["16,777,216"]}}, {"title": "/8", "add": [{"id": "b0", "type": "box", "x": 118, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b1", "type": "box", "x": 142, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b2", "type": "box", "x": 166, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b3", "type": "box", "x": 190, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b4", "type": "box", "x": 214, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b5", "type": "box", "x": 238, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b6", "type": "box", "x": 262, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b7", "type": "box", "x": 286, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 308, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "네트워크 8비트", "tone": "blue", "size": 18}, {"id": "bhost", "type": "line", "x": 324, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 324, "y": 174, "label": "호스트 24비트", "tone": "mute", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "블록 192.0.0.0/8", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "넷마스크 255.0.0.0", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "주소 개수 2²⁴ = 16,777,216개 (남은 24비트)", "size": 21}], "note": "**/8** 표기는 '앞 8비트가 네트워크 부분'이라는 뜻이에요. 파란 칸이 같은 주소는 모두 한 블록이에요. 나머지 24비트는 아무 값이나 될 수 있어서 블록 안 주소는 2²⁴ = ==16,777,216개==예요.", "guess": {"ask": "/16 블록에는 주소가 몇 개일까요?", "choices": ["16", "65,536", "16,777,216"], "answer": ["65,536"]}}, {"title": "/16", "add": [{"id": "b8", "type": "box", "x": 324, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b9", "type": "box", "x": 348, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b10", "type": "box", "x": 372, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b11", "type": "box", "x": 396, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b12", "type": "box", "x": 420, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b13", "type": "box", "x": 444, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b14", "type": "box", "x": 468, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b15", "type": "box", "x": 492, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 514, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "네트워크 16비트", "tone": "blue", "size": 18}, {"id": "bhost", "type": "line", "x": 530, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 530, "y": 174, "label": "호스트 16비트", "tone": "mute", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "블록 192.168.0.0/16", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "넷마스크 255.255.0.0", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "주소 개수 2¹⁶ = 65,536개 (남은 16비트)", "size": 21}], "note": "**/16** 블록이면 앞 16비트를 칠해요. 블록은 **192.168.0.0/16**, 주소는 2¹⁶ = ==65,536개==예요. 이 블록은 RFC 1918이 정한 사설 주소 블록 192.168/16과 똑같아요.", "guess": {"ask": "/24 블록의 네트워크 주소는 무엇일까요?", "choices": ["192.168.10.0", "192.168.0.0", "192.168.10.37"], "answer": ["192.168.10.0"]}}, {"title": "/24", "add": [{"id": "b16", "type": "box", "x": 530, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b17", "type": "box", "x": 554, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b18", "type": "box", "x": 578, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b19", "type": "box", "x": 602, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b20", "type": "box", "x": 626, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b21", "type": "box", "x": 650, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b22", "type": "box", "x": 674, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b23", "type": "box", "x": 698, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 720, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "네트워크 24비트", "tone": "blue", "size": 18}, {"id": "bhost", "type": "line", "x": 736, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 736, "y": 174, "label": "호스트 8비트", "tone": "mute", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "블록 192.168.10.0/24", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "넷마스크 255.255.255.0", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "주소 개수 2⁸ = 256개 (남은 8비트)", "size": 21}], "note": "**/24** 블록이면 앞 24비트를 칠해요. 블록은 **192.168.10.0/24**, 넷마스크는 255.255.255.0이에요. 남은 8비트로 만들 수 있는 주소는 2⁸ = ==256개==예요. 비트를 8칸 더 칠할 때마다 블록이 256분의 1로 줄었어요.", "guess": {"ask": "/32 블록에는 주소가 몇 개일까요?", "choices": ["0", "1", "32"], "answer": ["1"]}}, {"title": "/32", "remove": ["bhost", "thost"], "add": [{"id": "b24", "type": "box", "x": 736, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b25", "type": "box", "x": 760, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b26", "type": "box", "x": 784, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b27", "type": "box", "x": 808, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b28", "type": "box", "x": 832, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b29", "type": "box", "x": 856, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b30", "type": "box", "x": 880, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b31", "type": "box", "x": 904, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 926, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "네트워크 32비트", "tone": "blue", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "블록 192.168.10.37/32", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "넷마스크 255.255.255.255", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "주소 개수 2⁰ = 1개 (남은 0비트)", "size": 21}], "note": "**/32** 블록이면 32칸을 다 칠해요. 남은 비트가 0개라 2⁰ = ==1개==, 이 주소 하나뿐이에요. '이 주소 하나만'을 CIDR 블록으로 적을 때 이렇게 써요.", "guess": {"ask": "0.0.0.0/0 블록에는 주소가 몇 개일까요?", "choices": ["0", "1", "4,294,967,296"], "answer": ["4,294,967,296"]}}, {"title": "/0", "remove": ["bnet", "tnet"], "add": [{"id": "b0", "type": "box", "x": 118, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b1", "type": "box", "x": 142, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b2", "type": "box", "x": 166, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b3", "type": "box", "x": 190, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b4", "type": "box", "x": 214, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b5", "type": "box", "x": 238, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b6", "type": "box", "x": 262, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b7", "type": "box", "x": 286, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b8", "type": "box", "x": 324, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b9", "type": "box", "x": 348, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b10", "type": "box", "x": 372, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b11", "type": "box", "x": 396, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b12", "type": "box", "x": 420, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b13", "type": "box", "x": 444, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b14", "type": "box", "x": 468, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b15", "type": "box", "x": 492, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b16", "type": "box", "x": 530, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b17", "type": "box", "x": 554, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b18", "type": "box", "x": 578, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b19", "type": "box", "x": 602, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b20", "type": "box", "x": 626, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b21", "type": "box", "x": 650, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b22", "type": "box", "x": 674, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b23", "type": "box", "x": 698, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b24", "type": "box", "x": 736, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b25", "type": "box", "x": 760, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b26", "type": "box", "x": 784, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b27", "type": "box", "x": 808, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b28", "type": "box", "x": 832, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b29", "type": "box", "x": 856, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b30", "type": "box", "x": 880, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b31", "type": "box", "x": 904, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "bhost", "type": "line", "x": 118, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 118, "y": 174, "label": "호스트 32비트", "tone": "mute", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "블록 0.0.0.0/0", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "넷마스크 0.0.0.0", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "주소 개수 2³² = 4,294,967,296개 (IPv4 전부)", "size": 21}], "note": "**/0** 블록은 한 칸도 칠하지 않아요. 어떤 비트도 따지지 않으니 IPv4 주소 2³² = ==4,294,967,296개==가 전부 들어가요. 그래서 블록 **0.0.0.0/0** 표기는 '인터넷 전체'를 뜻해요.", "guess": {"ask": "192.168.10.200은 192.168.10.0/24 안일까요?", "choices": ["안", "밖"], "answer": ["안"]}}, {"title": "같은 블록일까? (1)", "add": [{"id": "b0", "type": "box", "x": 118, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b1", "type": "box", "x": 142, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b2", "type": "box", "x": 166, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b3", "type": "box", "x": 190, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b4", "type": "box", "x": 214, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b5", "type": "box", "x": 238, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b6", "type": "box", "x": 262, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b7", "type": "box", "x": 286, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b8", "type": "box", "x": 324, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b9", "type": "box", "x": 348, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b10", "type": "box", "x": 372, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b11", "type": "box", "x": 396, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b12", "type": "box", "x": 420, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b13", "type": "box", "x": 444, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b14", "type": "box", "x": 468, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b15", "type": "box", "x": 492, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b16", "type": "box", "x": 530, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b17", "type": "box", "x": 554, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b18", "type": "box", "x": 578, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b19", "type": "box", "x": 602, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b20", "type": "box", "x": 626, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b21", "type": "box", "x": 650, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b22", "type": "box", "x": 674, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b23", "type": "box", "x": 698, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 720, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "네트워크 24비트", "tone": "blue", "size": 18}, {"id": "bhost", "type": "line", "x": 736, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 736, "y": 174, "label": "호스트 8비트", "tone": "mute", "size": 18}, {"id": "ltest", "type": "text", "x": 20, "y": 234, "label": "검사", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 118, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c1", "type": "box", "x": 142, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c2", "type": "box", "x": 166, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c3", "type": "box", "x": 190, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c4", "type": "box", "x": 214, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c5", "type": "box", "x": 238, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c6", "type": "box", "x": 262, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c7", "type": "box", "x": 286, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c8", "type": "box", "x": 324, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c9", "type": "box", "x": 348, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c10", "type": "box", "x": 372, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c11", "type": "box", "x": 396, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c12", "type": "box", "x": 420, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c13", "type": "box", "x": 444, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c14", "type": "box", "x": 468, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c15", "type": "box", "x": 492, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c16", "type": "box", "x": 530, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c17", "type": "box", "x": 554, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c18", "type": "box", "x": 578, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c19", "type": "box", "x": 602, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c20", "type": "box", "x": 626, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c21", "type": "box", "x": 650, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c22", "type": "box", "x": 674, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c23", "type": "box", "x": 698, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c24", "type": "box", "x": 736, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "c25", "type": "box", "x": 760, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "c26", "type": "box", "x": 784, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c27", "type": "box", "x": 808, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c28", "type": "box", "x": 832, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "c29", "type": "box", "x": 856, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c30", "type": "box", "x": 880, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c31", "type": "box", "x": 904, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "블록 192.168.10.0/24", "size": 21}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "검사할 주소 192.168.10.200", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "앞 24비트가 모두 같아요 → 블록 안이에요", "tone": "blue", "size": 22}], "note": "다시 **/24** 블록으로 돌아와요. 주소 **192.168.10.200** 하나가 이 블록 안인지 보려면 앞 24비트만 맞춰 보면 돼요. 앞 24비트가 ==모두 같아서== 블록 안이에요. 뒤 8비트는 달라도 상관없어요.", "guess": {"ask": "192.168.11.5는 192.168.10.0/24 안일까요?", "choices": ["안", "밖"], "answer": ["밖"]}}, {"title": "같은 블록일까? (2)", "add": [{"id": "c23", "type": "box", "x": 698, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "red", "size": 18}, {"id": "c24", "type": "box", "x": 736, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c25", "type": "box", "x": 760, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c28", "type": "box", "x": 832, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c29", "type": "box", "x": 856, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "c31", "type": "box", "x": 904, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "검사할 주소 192.168.11.5", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "24번째 비트가 달라요 → 블록 밖이에요", "tone": "red", "size": 22}], "note": "**192.168.11.5** 주소는 앞 23비트까지 같고 ==24번째 비트==가 달라요. 셋째 칸이 10(00001010)과 11(00001011)로 달라서 그래요. 한 비트라도 다르면 블록 밖이에요."}]}
```
:::

파란 칸은 네트워크 부분(접두사), 흰 칸은 호스트 부분이에요. 아래 줄에 그 블록의 이름, 넷마스크, 주소 개수가 나와요. 마지막 두 장면에서는 검사할 주소를 한 줄 더 놓고, 앞 24비트가 같으면 파랑, 처음 달라진 비트는 빨강으로 칠했어요.

그림의 숫자는 파이썬 `ipaddress` 모듈로 계산했어요.

```python
import ipaddress

addr = ipaddress.ip_address("192.168.10.37")
print(int(addr))                    # 주소는 사실 32비트 정수 하나예요
print(format(int(addr), "032b"))    # 32자리 2진수로 펼치기

for n in (8, 16, 24, 32, 0):
    block = ipaddress.ip_network(f"{addr}/{n}", strict=False)   # 앞 n비트만 남겨요
    print(f"/{n:<2}", block, block.netmask, block.num_addresses)
```

실행 결과

```text
3232238117
11000000101010000000101000100101
/8  192.0.0.0/8 255.0.0.0 16777216
/16 192.168.0.0/16 255.255.0.0 65536
/24 192.168.10.0/24 255.255.255.0 256
/32 192.168.10.37/32 255.255.255.255 1
/0  0.0.0.0/0 0.0.0.0 4294967296
```

- 접두사가 8비트 늘 때마다 주소 개수가 256분의 1로 줄어요. 16,777,216 → 65,536 → 256 → 1이에요.
- RFC 4632 §3.1의 표도 같은 수를 적어요. /24 블록은 256개, /32 블록은 1개("host route"), 0.0.0.0/0 블록은 4,294,967,296개("default route")예요.

## 왜 이렇게 돼요?

1. IPv4 주소는 32비트라서 만들 수 있는 주소는 모두 2³² = 4,294,967,296개예요.
2. 앞 n비트를 고정하면 자유롭게 바뀌는 건 남은 (32 − n)비트뿐이에요. 그래서 블록 크기는 2^(32 − n)개예요. 접두사가 한 비트 길어질 때마다 블록은 절반이 돼요.
3. "이 주소가 블록 안인가?"는 앞 n비트만 비교하면 돼요. 컴퓨터는 주소와 넷마스크를 비트 AND(두 칸이 모두 1일 때만 1) 해서 뒤쪽을 0으로 지운 다음, 블록의 네트워크 주소와 같은지 봐요. 비교 한 번이면 끝나요.
4. 덕분에 라우터는 주소 하나하나가 아니라 **블록 하나로 길을 기억**해요. RFC 4632의 요약도 CIDR의 목적을 "주소 공간을 아끼고 전 세계 라우팅 정보가 늘어나는 속도를 줄이는 것"이라고 적어요.

AND로 직접 비교해 보고, `in` 연산자의 답과 맞춰 볼게요.

```python
import ipaddress

block = ipaddress.ip_network("192.168.10.0/24")
mask = int(block.netmask)                  # 앞 24비트가 1, 뒤 8비트가 0인 수

for text in ("192.168.10.200", "192.168.11.5"):
    a = ipaddress.ip_address(text)
    by_hand = (int(a) & mask) == int(block.network_address)   # 앞 24비트만 남겨 비교
    print(text, by_hand, a in block)
```

실행 결과

```text
192.168.10.200 True True
192.168.11.5 False False
```

::: why
블록은 "앞 n비트가 같다"는 한 가지 조건으로 정해져요. 그래서 크기는 남은 비트 수만으로 정해지고(2^(32 − n)), 안에 드는지는 앞 n비트 비교 한 번으로 알 수 있어요.
:::

## 이럴 땐 조심해요

- **172.16/12 블록의 끝**: 사설 블록 172.16.0.0/12는 172.16.0.0부터 172.31.255.255까지예요. 172.32.0.1 주소는 이 블록 밖의 공인 주소예요. "172로 시작하면 사설"이라고 외우면 틀려요.
- **파이썬의 `is_private` 속성은 RFC 1918보다 넓어요**: 파이썬 문서는 이 속성이 IANA 특수 목적 주소 표에서 "전 세계에서 닿을 수 없다"고 정한 주소를 모두 참으로 본다고 해요. 그래서 127.0.0.1 주소(내 컴퓨터 자신)도 참이에요. 3.13 버전에서 판정이 일부 고쳐졌다고도 적혀 있어요. RFC 1918 세 블록만 따지려면 직접 비교해요.

```python
import ipaddress

rfc1918 = [ipaddress.ip_network(b) for b in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")]
for b in rfc1918:
    print(b, b[0], "~", b[-1], b.num_addresses)    # 첫 주소 ~ 마지막 주소, 개수

for text in ("172.31.255.255", "172.32.0.1", "8.8.8.8", "127.0.0.1"):
    a = ipaddress.ip_address(text)
    print(text, any(a in b for b in rfc1918), a.is_private)   # RFC 1918 안인가, is_private
```

실행 결과

```text
10.0.0.0/8 10.0.0.0 ~ 10.255.255.255 16777216
172.16.0.0/12 172.16.0.0 ~ 172.31.255.255 1048576
192.168.0.0/16 192.168.0.0 ~ 192.168.255.255 65536
172.31.255.255 True True
172.32.0.1 False False
8.8.8.8 False False
127.0.0.1 False True
```

- **사설 주소는 밖에서 바로 못 와요**: RFC 1918 §3은 사설 주소를 쓰는 컴퓨터가 회사 안 컴퓨터와는 통신하지만 "회사 밖 컴퓨터와 IP로 직접 연결될 수는 없다"고 해요. 밖으로 나가려면 중간 장치를 거쳐야 해요. 그런 방법 가운데 하나가 주소 변환(Network Address Translation, NAT)이에요. RFC 3022는 NAT를 "IP 주소를 한 묶음에서 다른 묶음으로 옮겨 적는 방법"이라고 하고, 사설 네트워크의 컴퓨터가 바깥 네트워크에 닿게 해 준다고 설명해요. NAT를 거치면 서버가 보는 보낸 쪽 주소는 192.168.10.37이 아니라 NAT 장치의 공인 주소예요.
- **사설 주소는 겹쳐요**: RFC 1918 §2는 내부 네트워크가 "유일하지 않은" 번호를 써도 된다고 해요. 우리 집 192.168.0.5와 옆집 192.168.0.5가 동시에 있을 수 있어요.
- **블록의 맨 앞과 맨 뒤**: /24 블록이라고 256대 모두에게 주소를 주지는 않아요. 맨 앞(.0)은 네트워크 주소, 맨 뒤(.255)는 브로드캐스트 주소(네트워크의 모두에게 보내는 주소)라서, 파이썬 `hosts()` 메서드는 254개만 돌려줘요.
- **호스트 비트가 남은 표기**: `192.168.10.37/24` 표기는 블록 이름으로 쓰면 오류예요. 뒤 8비트가 0이 아니라서, 파이썬은 기본값(`strict=True`)에서 `ValueError` 예외를 내요. 블록으로 바꾸려면 `strict=False` 인자를 줘요.

```python
import ipaddress

block = ipaddress.ip_network("192.168.10.0/24")
hosts = list(block.hosts())                      # 컴퓨터에 줄 수 있는 주소
print(len(hosts), hosts[0], hosts[-1], block.broadcast_address)

try:
    ipaddress.ip_network("192.168.10.37/24")      # 뒤 8비트(호스트 부분)가 0이 아니에요
except ValueError as err:
    print("ValueError:", err)
print(ipaddress.ip_network("192.168.10.37/24", strict=False))
```

실행 결과

```text
254 192.168.10.1 192.168.10.254 192.168.10.255
ValueError: 192.168.10.37/24 has host bits set
192.168.10.0/24
```

- **0.0.0.0/0 블록 열기**: 보안 그룹에서 이 블록을 허용하면 IPv4 주소 전부, 곧 인터넷 전체에 문을 여는 거예요. 22번(SSH) 같은 관리용 포트에는 특히 조심해요.
- **포트 번호는 약속일 뿐이에요**: 443번은 HTTPS용으로 등록돼 있지만, 서버 프로그램은 다른 번호에서도 기다릴 수 있어요. RFC 6335는 0~1023을 시스템 포트(잘 알려진 포트), 1024~49151을 사용자 포트, 49152~65535를 동적 포트(임시 포트라고도 불러요)로 나누고, 동적 포트는 IANA가 배정하지 않는다고 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**IP 주소**

"어느 컴퓨터(연결)"인지 가리켜요. 인터넷 계층(IP) 헤더에 적혀요. IPv4는 32비트예요. 라우터는 이 주소의 접두사를 보고 다음 길을 골라요.
:::
::: col
**포트**

"그 컴퓨터 안의 어느 프로그램"인지 가리켜요. 전송 계층(TCP, UDP) 헤더에 적혀요. 16비트라서 0~65535예요. 라우터는 보통 이 번호를 보지 않아요.
:::
::::

IPv4 주소는 모두 합쳐 2³² = 4,294,967,296개, 약 43억 개예요. 훨씬 넓은 주소 공간을 쓰는 **IPv6** 주소는 길이가 **128비트**예요. 파이썬 문서 설명대로 16비트씩 여덟 묶음을 16진수로 쓰고 콜론(:)으로 나눠요. 0만 있는 묶음이 이어지면 `::` 기호로 한 번 줄여 써요. CIDR 표기와 "앞 n비트가 같으면 한 블록"이라는 규칙은 그대로 써요. 접두사 길이만 0~128로 넓어져요. 예를 들어 구글 공개 DNS(Google Public DNS) 서버의 IPv4 주소는 8.8.8.8이고, IPv6 주소는 2001:4860:4860::8888이에요.

```python
import ipaddress

v4 = ipaddress.ip_address("8.8.8.8")
v6 = ipaddress.ip_address("2001:4860:4860::8888")
print(v4.max_prefixlen, v6.max_prefixlen)        # 주소 길이(비트)
print(v6.exploded)                               # 줄이지 않은 모양
print(2 ** 32, 2 ** 128)
```

실행 결과

```text
32 128
2001:4860:4860:0000:0000:0000:0000:8888
4294967296 340282366920938463463374607431768211456
```

TCP 연결 하나는 내 쪽 소켓 주소와 상대 쪽 소켓 주소, 두 짝으로 구별돼요. RFC 9293 §3.4.1도 "연결은 소켓 한 쌍으로 정해진다"고 해요. 그래서 같은 서버의 443번 포트에 연결이 여러 개 붙어도 서로 섞이지 않아요. 내 쪽 포트 번호가 연결마다 달라서예요.

::: fold
**JavaScript를 안다면**

Node.js의 `net.BlockList` 클래스로 CIDR 블록 검사를 할 수 있어요. 브라우저와 Node.js의 `URL` 객체는 주소에서 호스트와 포트를 나눠 줘요. 기본 포트(https의 443)는 빈 문자열로 나와요.

```javascript
const net = require("node:net");

const list = new net.BlockList();
list.addSubnet("192.168.10.0", 24, "ipv4");
console.log(list.check("192.168.10.200", "ipv4"), list.check("192.168.11.5", "ipv4"));

const url = new URL("https://192.168.10.37:8443/login");
console.log(url.hostname, url.port, JSON.stringify(new URL("https://example.com/").port));
```

실행 결과

```text
true false
192.168.10.37 8443 ""
```
:::

## 스스로 확인해 봐요

::: check
보안 그룹에 `10.0.0.0/16` 블록이 적혀 있어요. 주소가 몇 개 들어 있을까요? 10.0.255.1 주소와 10.1.0.1 주소는 안일까요?

남은 비트가 16개라서 2¹⁶ = 65,536개예요. 블록은 10.0.0.0부터 10.0.255.255까지라서 10.0.255.1 주소는 안이고, 둘째 칸이 다른 10.1.0.1 주소는 밖이에요.
:::

::: check
/32 블록에는 왜 주소가 하나뿐이고, /0 블록에는 왜 모든 주소가 들어갈까요? 내 말로 설명해 보세요.

/32 블록은 32비트를 모두 고정해서 바뀔 수 있는 비트가 없어요(2⁰ = 1). /0 블록은 아무 비트도 고정하지 않아서 32비트가 모두 자유로워요(2³² = 4,294,967,296).
:::

::: check
172.20.5.5 주소와 172.32.0.1 주소 가운데 RFC 1918 사설 주소는 어느 쪽일까요? 그 이유를 2진수로 말해 보세요.

172.20.5.5 주소예요. 블록 172.16.0.0/12는 앞 12비트(10101100.0001)가 같아야 해요. 둘째 칸 20은 00010100이라 앞 네 비트가 0001로 같고, 32는 00100000이라 0010으로 달라요.
:::

::: check
안 보고 다시 해 보기: 종이에 192.168.10.37의 32비트를 그리고 앞 20비트를 칠해 보세요. 블록 이름과 주소 개수, 마지막 주소는 무엇일까요?

셋째 칸 10(00001010)의 앞 네 비트가 0000이라서 블록은 192.168.0.0/20이에요. 주소는 2¹² = 4,096개, 마지막 주소는 192.168.15.255예요.
:::
