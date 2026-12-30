---
{
  "title": "WebRTC: 브라우저끼리 직접 잇기",
  "titleEn": "WebRTC: connecting browsers directly",
  "summary": "서버로 주소 후보를 주고받고, 공유기 너머로 서로 두드려 길을 연 뒤 암호화한 소리와 영상을 바로 보내요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["webrtc","nat","ice","stun-turn","realtime"],
  "asOf": "2026-12-23",
  "reviewAfter": "2027-06-23",
  "links": [
    {"to":"cs/tcp-udp","kind":"builds_on","reason":"UDP는 잃어버린 패킷을 기다리지 않고 다음 것을 넘겨줘요. 그래서 늦으면 쓸모없는 통화 소리를 WebRTC는 UDP에 실어요."},
    {"to":"cs/ip-port-cidr","kind":"builds_on","reason":"사설 IP 주소와 포트, 주소 변환(NAT)을 알면 WebRTC가 왜 host·srflx·relay 세 가지 주소 후보를 모으는지 읽혀요."},
    {"to":"cs/sse-websocket","kind":"builds_on","reason":"웹소켓은 서버와 브라우저가 서로 먼저 말할 수 있는 길이에요. WebRTC의 제안·응답과 주소 후보는 흔히 이 길로 상대에게 전해져요."},
    {"to":"cs/https-tls","kind":"builds_on","reason":"TLS의 키 합의와 인증서 확인을 알면, 같은 일을 UDP 위에서 하는 DTLS가 WebRTC 미디어의 암호 키를 만드는 과정이 읽혀요."},
    {"to":"cs/public-key-signature","kind":"builds_on","reason":"인증서와 해시를 알면, WebRTC가 인증서의 지문을 시그널링으로 미리 보내 두고 DTLS 악수 때 대조하는 이유가 보여요."},
    {"to":"infra/security-group-ip","kind":"related","reason":"보안 그룹은 나간 연결을 기억해 두고 돌아오는 답만 들여보내요. 집 공유기도 같은 식이라, WebRTC는 양쪽이 먼저 밖으로 보내서 들어올 길을 열어요."}
  ],
  "sources": [
    {"title":"WebRTC: Real-Time Communication in Browsers (W3C Recommendation, 13 March 2025) — §4.1 Introduction, §10.1 Simple Peer-to-peer Example","url":"https://www.w3.org/TR/webrtc/","publisher":"W3C","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8825 Overview: Real-Time Protocols for Browser-Based Applications — §2.2 (definition of Signaling), §3 Figure 2 and text","url":"https://www.rfc-editor.org/rfc/rfc8825","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8445 Interactive Connectivity Establishment (ICE) — §1, §2, §2.1, §2.2, §2.3, §5.1.2.1, §5.1.2.2, §6.1.2.3, §11","url":"https://www.rfc-editor.org/rfc/rfc8445","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8489 Session Traversal Utilities for NAT (STUN) — Abstract, §8.1 (default port 3478)","url":"https://www.rfc-editor.org/rfc/rfc8489","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8656 Traversal Using Relays around NAT (TURN) — §1 Introduction, §3.1 Transports, §3.3 Permissions, §7.2 (relayed port range)","url":"https://www.rfc-editor.org/rfc/rfc8656","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8829 JavaScript Session Establishment Protocol (JSEP) — §3.1 Signaling Model, §3.2, §3.5.1 ICE Gathering Overview, §3.5.2 ICE Candidate Trickling","url":"https://www.rfc-editor.org/rfc/rfc8829","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8827 WebRTC Security Architecture — §4.1–§4.3, §6.2 Device Permissions Model, §6.4, §6.5 Communications Security, §9.1","url":"https://www.rfc-editor.org/rfc/rfc8827","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8831 WebRTC Data Channels — Abstract, §5, §6.4 Data Channel Definition","url":"https://www.rfc-editor.org/rfc/rfc8831","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8835 Transports for WebRTC — §3.4 Middlebox-Related Functions, §3.5","url":"https://www.rfc-editor.org/rfc/rfc8835","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 4787 NAT Behavioral Requirements for Unicast UDP — §3 Terminology, §4.1 Address and Port Mapping, §4.3 Mapping Refresh, §5 Filtering Behavior","url":"https://www.rfc-editor.org/rfc/rfc4787","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8828 WebRTC IP Address Handling Requirements — §3 Problem Statement, §5","url":"https://www.rfc-editor.org/rfc/rfc8828","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 8842 SDP Offer/Answer Considerations for DTLS and TLS — §5.1 (certificate must match the SDP fingerprint); RFC 8122 §5","url":"https://www.rfc-editor.org/rfc/rfc8842","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 7667 RTP Topologies — §1, §3.4 Point to Multipoint Using Mesh, §3.6.1 Media-Mixing Mixer, §3.7 Selective Forwarding Middlebox, §4.4 Aggregation of Media","url":"https://www.rfc-editor.org/rfc/rfc7667","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 9605 Secure Frame (SFrame) — §1 Introduction (SFU, hop-by-hop and end-to-end encryption)","url":"https://www.rfc-editor.org/rfc/rfc9605","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 6455 The WebSocket Protocol — Abstract, §3 WebSocket URIs (ws, wss)","url":"https://www.rfc-editor.org/rfc/rfc6455","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 3711 SRTP — Abstract; RFC 6347 DTLS 1.2 — Abstract; RFC 5764 DTLS-SRTP — Abstract","url":"https://www.rfc-editor.org/rfc/rfc3711","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 3550 RTP: A Transport Protocol for Real-Time Applications — Abstract, §1 Introduction","url":"https://www.rfc-editor.org/rfc/rfc3550","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 1918 Address Allocation for Private Internets — §3; RFC 5737 IPv4 Address Blocks Reserved for Documentation","url":"https://www.rfc-editor.org/rfc/rfc1918","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"Using Multicast DNS to protect privacy when exposing ICE candidates (draft-ietf-mmusic-mdns-ice-candidates-03, expired Internet-Draft, not a standard)","url":"https://datatracker.ietf.org/doc/draft-ietf-mmusic-mdns-ice-candidates/","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"WebRTC API; Introduction to WebRTC protocols","url":"https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Protocols","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"},
    {"title":"RTCPeerConnection: createOffer(), setLocalDescription(), addIceCandidate(), addTrack(), icecandidate event; RTCIceCandidate: address, type","url":"https://developer.mozilla.org/en-US/docs/Web/API/RTCPeerConnection","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"},
    {"title":"MediaDevices: getUserMedia() method — secure context, permission","url":"https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"}
  ]
}
---
## 왜 필요해요?

화상 통화에서 내 목소리가 서버를 거치지 않고 상대 브라우저로 바로 간다고들 해요. 그런데 둘 다 집 공유기 뒤에 있으면 서로의 주소도 모르잖아요. 어떻게 찾아서 이을까요? 그냥 웹소켓으로 보내면 안 될까요?

통화에서는 늦게 온 소리가 쓸모없어요. 조금 잃더라도 빨리 오는 편이 나아서, 빠진 것을 다시 받느라 뒤따르는 것까지 붙잡아 두는 TCP보다 UDP가 맞아요([TCP와 UDP](/wiki/cs/tcp-udp)). 웹소켓은 TCP 위에서 돌고 늘 서버를 거쳐요(RFC 6455). 둘을 직접 이으면 지연과 손실이 줄고 운영 비용도 아낀다고 ICE 명세(RFC 8445 §1)는 적어요.

걸림돌은 공유기예요. 집 안 기기는 사설 주소를 쓰고, 밖에서는 그 주소로 찾아올 수 없어요([IP 주소·포트·CIDR](/wiki/cs/ip-port-cidr)). WebRTC는 이 벽을 넘어 두 브라우저를 잇는 방법이에요.

## 이름부터 알고 가요

- **WebRTC(Web Real-Time Communication)**: 브라우저가 소리, 영상, 데이터를 실시간으로 주고받게 하는 표준 묶음이에요. 브라우저 API는 W3C가, 프로토콜은 IETF가 정해요(RFC 8825).
- **피어(peer)**: 연결의 양쪽 끝이에요.
- **주소 변환(Network Address Translation, NAT)**: 공유기가 안쪽의 사설 주소·포트를 자기 공인 주소·포트로 바꿔 내보내고, 그 짝을 표(매핑, mapping)에 적어 두는 일이에요.
- **시그널링(signaling)**: 미디어가 다닐 길을 만들고 관리하려고 주고받는 연락이에요(RFC 8825).
- **SDP(Session Description Protocol)**: "무엇을 어떤 형식으로 주고받을지"를 적은 글이에요. 한쪽이 **제안(offer)**을 보내고 상대가 **응답(answer)**으로 답해요.
- **ICE(Interactive Connectivity Establishment)**: 주소 **후보(candidate)**를 여러 개 모아 서로 바꾸고, 짝지어 하나씩 두드려 보며 통하는 길을 찾는 절차예요(RFC 8445). 후보는 세 가지예요.
  - 호스트 후보(host candidate): 기기에 붙은 주소 그대로예요. 집에서는 사설 주소예요.
  - 서버 반사 후보(server-reflexive candidate, 줄여서 srflx): 공유기 바깥쪽에서 보이는 내 공인 주소와 포트예요.
  - 중계 후보(relayed candidate, 줄여서 relay): 중계 서버가 빌려준 주소예요.
- **STUN(Session Traversal Utilities for NAT)**: "밖에서 본 당신 주소는 이거예요"라고 알려 주는 프로토콜이에요. ICE의 연결 확인도 STUN 메시지로 해요(RFC 8489).
- **TURN(Traversal Using Relays around NAT)**: 직접 길이 없을 때 서버가 패킷을 대신 날라 주는 프로토콜이에요(RFC 8656).
- **DTLS(Datagram Transport Layer Security)**: [TLS](/wiki/cs/https-tls)와 같은 보호를 UDP처럼 덩어리로 보내는 통신에 주는 프로토콜이에요(RFC 6347).
- **SRTP(Secure Real-time Transport Protocol)**: 실시간 소리·영상을 나르는 RTP에 암호화와 변조 확인을 더한 것이에요(RFC 3711).
- **데이터 채널(data channel)**: 소리·영상이 아닌 데이터를 피어끼리 주고받는 길이에요. DTLS 위에 SCTP(Stream Control Transmission Protocol)를 얹어요(RFC 8831).
- **메시(mesh), SFU(Selective Forwarding Unit), MCU(Multipoint Control Unit)**: 여럿이 통화할 때 잇는 모양 세 가지예요. 아래에서 견줘요.

비유하면 두 사람이 각자 경비실 있는 아파트에 살아요. 경비실(공유기)은 주민이 먼저 연락한 상대의 답만 들여보내요. 둘 다 아는 친구(시그널링 서버)가 쪽지를 전해 주고, 둘이 함께 서로에게 연락하면 양쪽 경비실이 문을 열어요.

## 처음엔 이렇게 생겼어요

주소는 모두 문서용으로 비워 둔 범위(RFC 5737)와 사설 범위(RFC 1918)에서 지어낸 값이에요.

| 누가 | 주소 | 처음에 아는 것 |
|---|---|---|
| 브라우저 A | 192.168.0.10:5000 (사설) | 자기 사설 주소뿐이에요 |
| 공유기 A | 203.0.113.7 (공인) | 표가 비어 있어요 |
| 브라우저 B | 192.168.0.20:6000 (사설) | 자기 사설 주소뿐이에요 |
| 공유기 B | 198.51.100.9 (공인) | 표가 비어 있어요 |
| 시그널링 서버 | 통화 서비스의 웹 서버 | A와 B가 각각 접속해 있어요 |
| STUN 서버 | 192.0.2.1:3478 | 물어보는 쪽의 출발 주소를 그대로 알려 줘요 |
| TURN 서버 | 192.0.2.2:3478 | 중계 주소 192.0.2.2:49152를 A에게 빌려줄 수 있어요 |

두 집이 똑같이 192.168.0.x를 써요. 사설 주소는 집마다 다시 쓰는 번호라 인터넷에서는 길이 없어요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **갈 수 있을지도 모르는 주소를 다 모아 상대에게 알리고, 양쪽이 서로에게 보내 보며 통하는 짝을 골라요.**

::: sketch
```json
{"caption": "두 브라우저가 시그널링, STUN, 연결 확인, DTLS를 거쳐 직접 이어지고, 안 되면 TURN으로 돌아가는 과정", "kind": "frames", "width": 920, "height": 552, "frames": [{"title": "처음", "add": [{"id": "sig", "type": "box", "x": 140, "y": 14, "w": 180, "h": 46, "label": "시그널링 서버", "size": 20}, {"id": "stun", "type": "box", "x": 370, "y": 14, "w": 180, "h": 46, "label": "STUN 192.0.2.1", "size": 18}, {"id": "turn", "type": "box", "x": 600, "y": 14, "w": 180, "h": 46, "label": "TURN 192.0.2.2", "size": 18}, {"id": "actA", "type": "box", "x": 14, "y": 150, "w": 130, "h": 50, "label": "브라우저 A", "size": 20}, {"id": "subA", "type": "text", "x": 18, "y": 218, "label": "192.168.0.10", "tone": "gray", "size": 18}, {"id": "actRA", "type": "box", "x": 190, "y": 150, "w": 150, "h": 50, "label": "공유기 A", "size": 20}, {"id": "subRA", "type": "text", "x": 198, "y": 218, "label": "203.0.113.7", "tone": "gray", "size": 18}, {"id": "actRB", "type": "box", "x": 580, "y": 150, "w": 150, "h": 50, "label": "공유기 B", "size": 20}, {"id": "subRB", "type": "text", "x": 588, "y": 218, "label": "198.51.100.9", "tone": "gray", "size": 18}, {"id": "actB", "type": "box", "x": 776, "y": 150, "w": 130, "h": 50, "label": "브라우저 B", "size": 20}, {"id": "subB", "type": "text", "x": 764, "y": 218, "label": "192.168.0.20", "tone": "gray", "size": 18}, {"id": "la", "type": "line", "x": 144, "y": 175, "x2": 190, "y2": 175, "tone": "gray"}, {"id": "lb", "type": "line", "x": 730, "y": 175, "x2": 776, "y2": 175, "tone": "gray"}, {"id": "c0", "type": "box", "x": 14, "y": 298, "w": 440, "h": 240}, {"id": "c0h", "type": "text", "x": 28, "y": 322, "label": "A가 아는 것", "size": 20}, {"id": "c0r0", "type": "text", "x": 28, "y": 350, "label": "내 주소(host): 192.168.0.10:5000", "size": 18}, {"id": "c0r1", "type": "text", "x": 28, "y": 376, "label": "공인 주소(srflx): 아직 몰라요", "tone": "gray", "size": 18}, {"id": "c0r2", "type": "text", "x": 28, "y": 402, "label": "중계 주소(relay): 아직 몰라요", "tone": "gray", "size": 18}, {"id": "c0r3", "type": "text", "x": 28, "y": 428, "label": "B의 주소: 아직 몰라요", "tone": "gray", "size": 18}, {"id": "c0r4", "type": "text", "x": 28, "y": 454, "label": "공유기 A 표: 비어 있어요", "size": 18}, {"id": "c1", "type": "box", "x": 466, "y": 298, "w": 440, "h": 240}, {"id": "c1h", "type": "text", "x": 480, "y": 322, "label": "B가 아는 것", "size": 20}, {"id": "c1r0", "type": "text", "x": 480, "y": 350, "label": "내 주소(host): 192.168.0.20:6000", "size": 18}, {"id": "c1r1", "type": "text", "x": 480, "y": 376, "label": "공인 주소(srflx): 아직 몰라요", "tone": "gray", "size": 18}, {"id": "c1r2", "type": "text", "x": 480, "y": 402, "label": "A의 주소: 아직 몰라요", "tone": "gray", "size": 18}, {"id": "c1r3", "type": "text", "x": 480, "y": 428, "label": "공유기 B 표: 비어 있어요", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A와 B는 같은 통화 서비스(시그널링 서버)에 접속해 있어요.", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "서로의 주소는 몰라요. 자기 공인 주소도 몰라요.", "size": 19}], "note": "브라우저 A와 B는 각자 집 공유기 뒤에 있어요. A는 자기 사설 주소(`192.168.0.10:5000`)만 알고, 공유기 밖에서 자기가 어떻게 보이는지도 몰라요. 두 공유기의 표는 ==비어 있어요==. 둘이 공통으로 닿는 곳은 통화 서비스의 **시그널링 서버**뿐이에요.", "guess": {"ask": "A가 통화를 걸려면 무엇부터 보낼까요?", "choices": ["소리와 영상", "제안(offer)"], "answer": ["제안(offer)"]}}, {"title": "제안(offer)", "add": [{"id": "m1", "type": "arrow", "x": 250, "y": 150, "x2": 200, "y2": 62, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 260, "y": 62, "x2": 670, "y2": 150, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "제안(offer, SDP): 소리·영상을 어떤 형식으로 보낼지", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "+ A의 DTLS 인증서 지문(fingerprint)", "tone": "red", "size": 19}], "note": "A가 **제안(offer)**을 만들어요. 소리와 영상을 어떤 형식으로 주고받을 수 있는지와, 나중에 쓸 ==DTLS 인증서의 지문==이 SDP 글로 적혀 있어요. 이 글은 B에게 직접 갈 길이 없으니 시그널링 서버가 전해 줘요. 이 전달 방법은 WebRTC가 정하지 않아요."}, {"title": "응답(answer)", "add": [{"id": "m1", "type": "arrow", "x": 670, "y": 150, "x2": 260, "y2": 62, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 200, "y": 62, "x2": 250, "y2": 150, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "응답(answer, SDP): B가 고른 형식", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "+ B의 DTLS 인증서 지문", "tone": "red", "size": 19}], "note": "B가 **응답(answer)**으로 답해요. 자기가 고른 형식과 ==자기 인증서의 지문==이 들어 있고, 같은 길을 거꾸로 타고 A에게 가요. 이제 둘은 무엇을 주고받을지는 합의했어요. 어디로 보낼지는 아직 몰라요.", "guess": {"ask": "A가 공유기 밖에서 보이는 자기 주소를 알려면?", "choices": ["B에게 물어봐요", "STUN 서버에 물어봐요"], "answer": ["STUN 서버에 물어봐요"]}}, {"title": "주소 후보 모으기", "add": [{"id": "c0r1", "type": "text", "x": 28, "y": 376, "label": "공인 주소(srflx): 203.0.113.7:40001", "tone": "red", "size": 18}, {"id": "c0r2", "type": "text", "x": 28, "y": 402, "label": "중계 주소(relay): 192.0.2.2:49152", "tone": "red", "size": 18}, {"id": "c0r4", "type": "text", "x": 28, "y": 454, "label": "공유기 A 표: 40001 → STUN, TURN", "tone": "red", "size": 18}, {"id": "c1r1", "type": "text", "x": 480, "y": 376, "label": "공인 주소(srflx): 198.51.100.9:50001", "tone": "red", "size": 18}, {"id": "c1r3", "type": "text", "x": 480, "y": 428, "label": "공유기 B 표: 50001 → STUN", "tone": "red", "size": 18}, {"id": "m1", "type": "arrow", "x": 285, "y": 150, "x2": 430, "y2": 62, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 635, "y": 150, "x2": 490, "y2": 62, "tone": "red"}, {"id": "m3", "type": "arrow", "x": 305, "y": 150, "x2": 660, "y2": 62, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "STUN의 답: A는 203.0.113.7:40001 · B는 198.51.100.9:50001", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "TURN이 A에게 빌려준 중계 주소: 192.0.2.2:49152", "tone": "red", "size": 19}], "note": "둘 다 **STUN 서버**에 물어봐요. 요청이 공유기를 지나며 표에 한 줄이 생기고, STUN은 자기가 본 출발 주소를 그대로 답해요. A에게는 주소(`203.0.113.7:40001`)를, B에게는 주소(`198.51.100.9:50001`)를 알려 줘요. 이게 서버 반사 후보(**srflx**)예요. A는 TURN 서버에서 중계 주소(`192.0.2.2:49152`)도 빌려 둬요."}, {"title": "후보 주고받기", "remove": ["m3"], "add": [{"id": "c0r1", "type": "text", "x": 28, "y": 376, "label": "공인 주소(srflx): 203.0.113.7:40001", "size": 18}, {"id": "c0r2", "type": "text", "x": 28, "y": 402, "label": "중계 주소(relay): 192.0.2.2:49152", "size": 18}, {"id": "c0r3", "type": "text", "x": 28, "y": 428, "label": "B의 host: 192.168.0.20:6000", "tone": "red", "size": 18}, {"id": "c0r4", "type": "text", "x": 28, "y": 454, "label": "B의 srflx: 198.51.100.9:50001", "tone": "red", "size": 18}, {"id": "c0r5", "type": "text", "x": 28, "y": 480, "label": "공유기 A 표: 40001 → STUN, TURN", "size": 18}, {"id": "c1r1", "type": "text", "x": 480, "y": 376, "label": "공인 주소(srflx): 198.51.100.9:50001", "size": 18}, {"id": "c1r2", "type": "text", "x": 480, "y": 402, "label": "A의 host: 192.168.0.10:5000", "tone": "red", "size": 18}, {"id": "c1r3", "type": "text", "x": 480, "y": 428, "label": "A의 srflx: 203.0.113.7:40001", "tone": "red", "size": 18}, {"id": "c1r4", "type": "text", "x": 480, "y": 454, "label": "A의 relay: 192.0.2.2:49152", "tone": "red", "size": 18}, {"id": "c1r5", "type": "text", "x": 480, "y": 480, "label": "공유기 B 표: 50001 → STUN", "size": 18}, {"id": "m1", "type": "line", "x": 250, "y": 150, "x2": 200, "y2": 62, "tone": "red"}, {"id": "m2", "type": "line", "x": 670, "y": 150, "x2": 260, "y2": 62, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A의 후보 3개 → B · B의 후보 2개 → A", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "후보도 시그널링 서버가 전해 줘요.", "size": 19}], "note": "모은 주소 후보를 ==시그널링 서버로== 서로에게 보내요. 이제 A는 B의 후보 2개를, B는 A의 후보 3개를 알아요. 공유기 표는 그대로예요. 아직 서로에게 보낸 적은 없으니까요.", "guess": {"ask": "A가 B의 공인 주소(srflx)로 먼저 확인을 보내면 공유기 B는?", "choices": ["들여보내요", "버려요"], "answer": ["버려요"]}}, {"title": "A가 먼저 두드려요", "remove": ["m2"], "add": [{"id": "c0r3", "type": "text", "x": 28, "y": 428, "label": "B의 host: 192.168.0.20:6000", "size": 18}, {"id": "c0r4", "type": "text", "x": 28, "y": 454, "label": "B의 srflx: 198.51.100.9:50001", "size": 18}, {"id": "c0r5", "type": "text", "x": 28, "y": 480, "label": "공유기 A 표: 40001 → STUN, TURN, B", "tone": "red", "size": 18}, {"id": "c1r2", "type": "text", "x": 480, "y": 402, "label": "A의 host: 192.168.0.10:5000", "size": 18}, {"id": "c1r3", "type": "text", "x": 480, "y": 428, "label": "A의 srflx: 203.0.113.7:40001", "size": 18}, {"id": "c1r4", "type": "text", "x": 480, "y": 454, "label": "A의 relay: 192.0.2.2:49152", "size": 18}, {"id": "m1", "type": "arrow", "x": 340, "y": 166, "x2": 580, "y2": 166, "tone": "red", "label": "연결 확인 ✗", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A → host 192.168.0.20:6000: 길이 없어요 (사설 주소)", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "A → srflx 198.51.100.9:50001: 공유기 B가 버려요", "tone": "red", "size": 19}], "note": "A가 우선순위가 높은 후보부터 두드려요. B의 host 주소는 사설 주소라 길이 없어요. B의 srflx 주소로 보낸 확인은 **공유기 B가 버려요**. B가 A에게 먼저 보낸 적이 없으니까요. 그래도 헛수고는 아니에요. 공유기 A의 표에 =='B에게 보냄'==이 남았어요.", "guess": {"ask": "이번엔 B가 A의 공인 주소로 확인을 보내요. 공유기 A는?", "choices": ["들여보내요", "버려요"], "answer": ["들여보내요"]}}, {"title": "B의 확인이 들어와요", "add": [{"id": "c0r5", "type": "text", "x": 28, "y": 480, "label": "공유기 A 표: 40001 → STUN, TURN, B", "size": 18}, {"id": "c1r5", "type": "text", "x": 480, "y": 480, "label": "공유기 B 표: 50001 → STUN, A", "tone": "red", "size": 18}, {"id": "m1", "type": "arrow", "x": 580, "y": 186, "x2": 340, "y2": 186, "tone": "blue", "label": "연결 확인 ✓", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "B → srflx 203.0.113.7:40001: 공유기 A를 통과해요", "tone": "blue", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "공유기 A의 표에 'B에게 보냄'이 이미 있어서예요.", "size": 19}], "note": "이번엔 B가 A의 srflx 주소(`203.0.113.7:40001`)로 확인을 보내요. 공유기 A는 표에서 'B에게 보냄'을 찾고 **들여보내요**. 밖에서 먼저 온 것 같지만, 공유기 A가 보기에는 ==내가 먼저 보낸 상대의 답==이에요. 공유기 B의 표에도 'A에게 보냄'이 생겼어요."}, {"title": "양쪽이 통해요: 짝 선택", "add": [{"id": "c1r5", "type": "text", "x": 480, "y": 480, "label": "공유기 B 표: 50001 → STUN, A", "size": 18}, {"id": "m1", "type": "arrow", "x": 340, "y": 166, "x2": 580, "y2": 166, "tone": "blue", "label": "연결 확인 ✓", "size": 18}, {"id": "m2", "type": "arrow", "x": 580, "y": 186, "x2": 340, "y2": 186, "tone": "blue", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A → srflx 198.51.100.9:50001: 이번엔 공유기 B도 통과해요", "tone": "blue", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "고른 짝: A 203.0.113.7:40001 ↔ B 198.51.100.9:50001 (직접)", "tone": "blue", "size": 19}], "note": "A가 다시 보낸 확인은 이제 공유기 B도 통과해요. ==양쪽 표에 서로가 적혔으니까요==. 두 방향이 모두 통한 이 짝(A의 srflx ↔ B의 srflx)을 미디어가 다닐 길로 골라요. 직접 가는 길이라 중계 후보는 쓰지 않아요.", "guess": {"ask": "길을 골랐어요. 이제 바로 소리를 보낼까요?", "choices": ["네, 바로 보내요", "DTLS 악수가 먼저예요"], "answer": ["DTLS 악수가 먼저예요"]}}, {"title": "DTLS 악수, 그리고 SRTP", "remove": ["m2"], "add": [{"id": "m1", "type": "line", "x": 340, "y": 176, "x2": 580, "y2": 176, "tone": "blue", "label": "DTLS → SRTP", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "DTLS 악수: 받은 인증서의 해시가 SDP의 지문과 같아야 이어 가요.", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "그 뒤 소리·영상(SRTP)은 서버를 거치지 않고 A ↔ B로 가요.", "tone": "blue", "size": 19}], "note": "고른 길 위에서 먼저 **DTLS 악수**를 해요. 상대가 내민 인증서의 해시가 시그널링으로 받은 지문과 같아야 해요. 악수에서 나온 키로 소리와 영상을 암호화(**SRTP**)해서 보내요. 이 패킷은 ==서버를 거치지 않고== 공유기 A와 B 사이를 바로 오가요.", "guess": {"ask": "공유기가 상대마다 공인 포트를 새로 내준다면 직접 길은?", "choices": ["그래도 열려요", "안 열려서 TURN으로 가요"], "answer": ["안 열려서 TURN으로 가요"]}}, {"title": "까다로운 공유기라면: 중계", "add": [{"id": "turn", "type": "box", "x": 600, "y": 14, "w": 180, "h": 46, "label": "TURN 192.0.2.2", "tone": "blue", "size": 18}, {"id": "c0r5", "type": "text", "x": 28, "y": 480, "label": "공유기 A 표: 40001→STUN,", "tone": "red", "size": 18}, {"id": "c0r6", "type": "text", "x": 28, "y": 506, "label": "      40002→TURN, 40003→B", "tone": "red", "size": 18}, {"id": "c1r5", "type": "text", "x": 480, "y": 480, "label": "공유기 B 표: 50001→STUN,", "tone": "red", "size": 18}, {"id": "c1r6", "type": "text", "x": 480, "y": 506, "label": "      50002→A, 50003→중계", "tone": "red", "size": 18}, {"id": "m1", "type": "arrow", "x": 340, "y": 176, "x2": 580, "y2": 176, "tone": "red", "label": "직접 ✗", "size": 18}, {"id": "m2", "type": "line", "x": 305, "y": 150, "x2": 660, "y2": 62, "tone": "blue"}, {"id": "m3", "type": "line", "x": 615, "y": 150, "x2": 720, "y2": 62, "tone": "blue"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A가 B로 나간 주소 203.0.113.7:40003 ≠ STUN이 알려 준 203.0.113.7:40001", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "B → relay 192.0.2.2:49152: 통과. TURN이 A에게 날라 줘요.", "tone": "blue", "size": 19}], "note": "같은 통화를 ==상대마다 공인 포트를 새로 내주는 공유기==로 다시 돌린 거예요. A가 B로 보낼 때 나간 주소(`203.0.113.7:40003`)가 STUN이 알려 줘서 B가 아는 주소(`203.0.113.7:40001`)와 달라요. 그래서 직접 길은 끝내 안 열려요. 그래서 B가 중계 주소로 보내고, **TURN**이 암호화된 미디어를 그대로 날라요."}]}
```
:::

위 세 상자가 서버, 가운데 줄이 두 집이에요. 빨간 것이 이번 단계에 오가는 것, 파란 것이 통한 길이에요. 아래 두 카드는 A와 B가 지금 아는 주소와 공유기 표예요.

꼭 짚고 갈 네 가지예요.

1. **시그널링 방법은 WebRTC가 정하지 않아요.** JSEP(RFC 8829 §3.1)는 제안과 응답을 상대에게 전하는 방법을 "전적으로 애플리케이션에 맡긴다"고 해요. RFC 8825의 그림은 이 길을 "HTTPS나 웹소켓 위에서 애플리케이션이 정하는 것"으로 그려요([SSE와 웹소켓](/wiki/cs/sse-websocket)).
2. **STUN은 주소만 알려 주고, TURN은 데이터를 실제로 날라요.** STUN 명세는 STUN이 그 자체로 NAT를 넘는 해결책은 아니고 도구라고 적어요.
3. **미디어는 늘 암호화돼요.** RFC 8827 §6.5는 모든 미디어를 SRTP로 보호해야 하고(MUST) 암호화 없는 RTP로 보내면 안 된다고 해요. 그 키는 DTLS-SRTP로 주고받아야 하고(RFC 8835 §3.5), 데이터 채널도 DTLS로 보호해야 해요.
4. **"서버가 없다"는 정확하지 않아요.** 시그널링을 전해 줄 서버는 꼭 있어야 하고, 공유기 뒤라면 주소를 알려 줄 STUN 서버도 필요해요. 직접 길이 막히면 TURN 서버가 미디어를 날라요. 서버를 거치지 않는 것은 길이 열린 뒤의 미디어예요.

이 과정을 공유기 표만 남긴 작은 모형으로 돌려 볼게요. 실제 네트워크는 안 써요.

```python
STUN, TURN, RELAY = ("192.0.2.1", 3478), ("192.0.2.2", 3478), ("192.0.2.2", 49152)

class Router:                                  # 공유기(NAT). strict=True면 까다로운 공유기
    def __init__(self, ip, first_port, strict):
        self.ip, self.port, self.strict, self.table = ip, first_port, strict, {}

    def out(self, inner, dst):                 # 안 → 밖: 출발 주소를 공인 주소로 바꾸고 표에 적어요
        for port, (who, sent) in self.table.items():
            if who == inner and (dst in sent or not self.strict):
                sent.add(dst)                  # 쓰던 공인 포트를 그대로 써요
                return (self.ip, port)
        self.table[self.port] = (inner, {dst}) # 새 공인 포트를 하나 내줘요
        self.port += 1
        return (self.ip, self.port - 1)

    def back(self, src, port):                 # 밖 → 안: 그 포트로 src에게 먼저 보낸 적이 있어야 통과
        who, sent = self.table.get(port, (None, ()))
        return who if src in sent else None

def call(strict):
    a, b = ("192.168.0.10", 5000), ("192.168.0.20", 6000)
    ra, rb = Router("203.0.113.7", 40001, strict), Router("198.51.100.9", 50001, strict)
    net = {ra.ip: ra, rb.ip: rb}               # 인터넷이 길을 아는 공유기들
    cand_a = {"host": a, "srflx": ra.out(a, STUN), "relay": RELAY}   # STUN이 본 출발 주소 = srflx
    cand_b = {"host": b, "srflx": rb.out(b, STUN)}
    a_turn = ra.out(a, TURN)                   # A가 TURN에 중계 주소를 빌릴 때 나간 주소
    allowed = {cand_b["srflx"][0]}             # A가 TURN에 "이 IP는 받아 주세요"라고 해 둬요
    # 시그널링 서버가 cand_a를 B에게, cand_b를 A에게 전해 줬다고 해요

    def check(me, router, target):             # 연결 확인: me가 target으로 보내 봐요
        if target == RELAY:                    # TURN은 허락된 IP에서 온 것만 A에게 넘겨줘요
            seen = router.out(me, target)
            return seen, seen[0] in allowed and ra.back(TURN, a_turn[1]) == a
        if target[0] not in net:               # 사설 주소: 인터넷에는 그런 길이 없어요
            return None, False
        seen = router.out(me, target)
        return seen, net[target[0]].back(seen, target[1]) is not None

    plan = [("A", a, ra, "host", cand_b), ("A", a, ra, "srflx", cand_b),
            ("B", b, rb, "srflx", cand_a), ("A", a, ra, "srflx", cand_b)]
    log = []
    for who, me, router, kind, cands in plan:
        log.append((who, kind, cands[kind]) + check(me, router, cands[kind]))
    if not log[-1][-1]:                        # 직접 길이 안 되면 중계 후보로
        log.append(("B", "relay", RELAY) + check(b, rb, RELAY))
    return cand_a, cand_b, log, ra, rb

def show(t):
    return f"{t[0]}:{t[1]}" if t else "-"

for strict in (False, True):
    cand_a, cand_b, log, ra, rb = call(strict)
    print("까다로운 공유기" if strict else "보통 공유기")
    print("  A의 후보:", " · ".join(f"{k} {show(v)}" for k, v in cand_a.items()))
    print("  B의 후보:", " · ".join(f"{k} {show(v)}" for k, v in cand_b.items()))
    for who, kind, target, seen, ok in log:
        print(f"  {who} → {kind} {show(target)} | 나간 주소 {show(seen)} | {'성공' if ok else '실패'}")
    print("  고른 길:", "중계(TURN)" if log[-1][1] == "relay" else "직접")
```

실행 결과

```text
보통 공유기
  A의 후보: host 192.168.0.10:5000 · srflx 203.0.113.7:40001 · relay 192.0.2.2:49152
  B의 후보: host 192.168.0.20:6000 · srflx 198.51.100.9:50001
  A → host 192.168.0.20:6000 | 나간 주소 - | 실패
  A → srflx 198.51.100.9:50001 | 나간 주소 203.0.113.7:40001 | 실패
  B → srflx 203.0.113.7:40001 | 나간 주소 198.51.100.9:50001 | 성공
  A → srflx 198.51.100.9:50001 | 나간 주소 203.0.113.7:40001 | 성공
  고른 길: 직접
까다로운 공유기
  A의 후보: host 192.168.0.10:5000 · srflx 203.0.113.7:40001 · relay 192.0.2.2:49152
  B의 후보: host 192.168.0.20:6000 · srflx 198.51.100.9:50001
  A → host 192.168.0.20:6000 | 나간 주소 - | 실패
  A → srflx 198.51.100.9:50001 | 나간 주소 203.0.113.7:40003 | 실패
  B → srflx 203.0.113.7:40001 | 나간 주소 198.51.100.9:50002 | 실패
  A → srflx 198.51.100.9:50001 | 나간 주소 203.0.113.7:40003 | 실패
  B → relay 192.0.2.2:49152 | 나간 주소 198.51.100.9:50003 | 성공
  고른 길: 중계(TURN)
```

보통 공유기에서 A의 첫 확인은 실패해요. 공유기 B의 표에 "A에게 보낸 적 있음"이 아직 없으니까요. 하지만 그 시도가 공유기 A의 표에 "B에게 보냄"을 남겨서, 뒤이은 B의 확인이 들어오고 A의 다음 확인도 통해요.

까다로운 공유기는 상대가 바뀌면 공인 포트도 새로 내줘요. A가 B에게 보낼 때 나간 포트는 40003번인데 STUN이 알려 준 포트는 40001번이라, B가 아는 주소로는 아무리 두드려도 안 열려요. 그래서 TURN이 빌려준 주소로 돌아가요.

이건 줄인 모형이에요. 빠진 것은 이래요. 실제 연결 확인은 요청과 응답이 한 쌍인 STUN 메시지이고 비밀번호가 붙어요. 실제로는 제안을 만든 직후부터 후보를 모으고, 생기는 대로 하나씩 보낼 수 있어요(trickle, RFC 8829 §3.5). 공유기 표의 줄은 한동안 안 쓰면 지워져서 ICE가 주기적으로 살려 둬요(RFC 8445 §11). 시그널링 접속이 표에 남기는 줄, 확인 도중 새로 알게 되는 주소(피어 반사 후보, peer-reflexive), 양쪽 역할과 최종 지명, B 쪽의 중계 후보, IPv6, DTLS와 SRTP도 뺐어요. 공유기가 포트를 차례대로 내주는 것도 모형의 가정이에요.

## 왜 이렇게 돼요?

1. **공유기는 나간 것을 기억해요.** 안에서 밖으로 보내면 공유기가 공인 주소·포트를 내주고, 그 상대의 답이 돌아올 수 있게 표에 적어 둬요(RFC 4787 §4.1). 표에 없는 포트로 온 것은 갈 곳이 없어 버려요. 표에 있는 포트라도 안에서 먼저 보낸 상대가 아니면 버리는 공유기도 있어요(§5). 위 모형의 공유기가 그래요.
2. **그래서 양쪽이 다 보내요.** ICE에서는 두 피어가 같은 짝에 대해 각자 확인을 보내요(RFC 8445 §2.2). 양쪽 표에 서로가 적히면 양방향이 다 열려요.
3. **직접 길을 먼저 두드려요.** ICE는 후보마다 우선순위를 매기고 높은 짝부터 확인해요. 권장값은 호스트 126, 피어 반사 110, 서버 반사 100, 중계 0이에요. 0은 "마지막 수단"이라는 뜻이에요(RFC 8445 §5.1.2).
4. **지문이 암호화를 시그널링에 묶어요.** SDP에는 각자의 DTLS 인증서 지문(fingerprint, 인증서의 해시)이 들어 있어요. DTLS 악수에서 받은 인증서가 그 지문과 다르면 연결을 바로 끊어야 해요(RFC 8842 §5.1). 그래서 시그널링이 온전하다면, 길 중간에 끼어든 쪽이 자기 인증서를 내밀 수 없어요. 해시와 인증서는 [공개키와 서명](/wiki/cs/public-key-signature)에서 다뤄요.

3번의 공식을 계산해 볼게요.

```python
TYPE_PREF = {"host": 126, "prflx": 110, "srflx": 100, "relay": 0}   # RFC 8445 §5.1.2.2 권장값

def priority(kind, local_pref=65535, component=1):                   # RFC 8445 §5.1.2.1
    return 2**24 * TYPE_PREF[kind] + 2**8 * local_pref + (256 - component)

def pair_priority(g, d):                                             # RFC 8445 §6.1.2.3
    return 2**32 * min(g, d) + 2 * max(g, d) + (1 if g > d else 0)

for kind in TYPE_PREF:
    print(f"{kind:5} {priority(kind):>10}")
pairs = [("host", "host"), ("relay", "srflx"), ("srflx", "srflx")]   # (A의 후보, B의 후보)
for g, d in sorted(pairs, key=lambda p: -pair_priority(priority(p[0]), priority(p[1]))):
    print(f"{g}-{d} {pair_priority(priority(g), priority(d))}")
```

실행 결과

```text
host  2130706431
prflx 1862270975
srflx 1694498815
relay   16777215
host-host 9151314442783293438
srflx-srflx 7277816996924751870
relay-srflx 72057593131958270
```

나머지 항을 다 더해도 2의 24제곱보다 작아서, 종류가 다르면 종류 선호값이 순서를 정해요. 짝의 우선순위는 둘 중 낮은 쪽이 좌우해서, 중계가 낀 짝은 맨 뒤로 가요.

::: why
공유기는 "내가 먼저 보낸 상대의 답"만 들여보내요. 그래서 서로의 바깥 주소를 제3자에게서 전해 듣고 양쪽이 함께 보내면, 밖에서는 못 여는 문이 안에서 열려요.
:::

## 이럴 땐 조심해요

- **직접 길이 안 열리는 공유기가 있어요.** TURN 명세(RFC 8656 §1)는 양쪽 공유기가 모두 상대 주소에 따라 매핑을 달리하면(address-dependent 또는 address and port-dependent mapping) 구멍 뚫기(hole punching)가 "대체로 실패한다"고 해요. 위 모형의 까다로운 공유기가 그 경우예요. MDN은 TURN이 필요한 공유기를 대칭형 NAT(symmetric NAT)이라고 부르는데, RFC 4787 §3은 그런 옛 분류가 혼란을 낳았다며 동작 이름을 써요. 그래서 WebRTC 구현은 TURN을 반드시 지원해야 해요(RFC 8835 §3.4).
- **중계는 비싸요.** RFC 8656 §1은 TURN 서버가 보통 대역폭이 큰 회선이 필요해 운영자에게 비용이 크다고, 그래서 직접 길을 못 찾을 때만 쓰는 게 좋다고 해요. 통화의 몇 퍼센트가 중계를 타는지는 제가 연 공식 문서에 없어서 적지 않아요.
- **UDP를 통째로 막는 방화벽이 있어요.** 이때를 위해 브라우저와 TURN 서버 사이를 TCP나 TLS로 잇는 방식도 지원해야 해요(RFC 8835 §3.4). 대신 WebRTC 트래픽을 TCP로 보내면 미디어 품질 문제가 따른다고 RFC 8828 §5.1은 적어요.
- **시그널링이 뚫리면 암호화도 뚫려요.** RFC 8827 §9.1에 따르면 시그널링에 HTTPS를 쓰지 않으면 길목의 공격자가 지문을 바꿔치기할 수 있어요. HTTPS를 써도 시그널링 서버 자신은 따로 키를 확인할 방법이 없는 한 중간자가 될 수 있어요.
- **주소가 드러나요.** 후보에는 사설 주소와 공인 주소가 담겨 웹 페이지와 상대에게 전해져요(RFC 8828 §3). 중계 후보만 쓰게 하면 상대에게 주소를 숨길 수 있어요(RFC 8827 §6.4). 사설 주소 대신 mDNS 이름을 싣는 방법은 만료된 IETF 초안에 있어요. 표준이 아니고, 브라우저마다 어떻게 하는지는 확인하지 못했어요.
- **마이크와 카메라는 허락이 있어야 해요.** 브라우저는 사용자 동의를 받아야 하고 HTTP 출처에는 허락하면 안 돼요(RFC 8827 §6.2). MDN도 이 기능이 HTTPS 같은 보안 컨텍스트(secure context)에서만 된다고 적어요.
- **메시는 사람이 늘면 버거워요.** 모두가 모두와 직접 이으면 연결이 n(n−1)/2개이고, 한 사람이 자기 영상을 n−1번 보내야 해요(RFC 7667 §3.4).

```python
print(" n  메시 연결  한 사람이 보내는 곳  SFU 연결")
for n in range(2, 9):
    print(f"{n:2} {n * (n - 1) // 2:8} {n - 1:14} {n:12}")
```

실행 결과

```text
 n  메시 연결  한 사람이 보내는 곳  SFU 연결
 2        1              1            2
 3        3              2            3
 4        6              3            4
 5       10              4            5
 6       15              5            6
 7       21              6            7
 8       28              7            8
```

SFU를 두면 각자 SFU와 연결 하나만 맺고 한 번만 올려 보내요. SFU 연결 수는 참가자마다 하나로 센 값이에요.

## 비슷한 것과 견줘 봐요

| | 웹소켓 | WebRTC |
|---|---|---|
| 누구와 누구 | 브라우저와 서버 | 피어와 피어(상대가 서버일 수도 있어요) |
| 실어 보내는 길 | TCP | 주로 UDP. UDP가 막히면 TURN 서버까지 TCP로 가기도 해요 |
| 잃어버리면 | TCP가 다시 보내고 순서를 맞춰요 | 미디어를 나르는 RTP는 전달도 순서도 보장하지 않아요(RFC 3550 §1). 데이터 채널은 채널마다 신뢰·순서 여부를 골라요 |
| 암호화 | TLS를 쓰는 주소(`wss://`)일 때 | 항상(DTLS, SRTP) |
| 내가 돌릴 것 | 웹소켓 서버 | 시그널링 서버와 STUN, 흔히 TURN도, 여럿이면 흔히 SFU(뒤의 둘은 관행) |

그래서 둘은 경쟁하기보다 함께 써요. 웹소켓으로 제안·응답과 후보를 나르고, 소리와 영상은 WebRTC로 보내요.

| | 메시 | SFU | MCU |
|---|---|---|---|
| 모양 | 모두가 모두와 직접 | 각자 서버 하나와 | 각자 서버 하나와 |
| 서버가 하는 일 | 없음 | 받은 흐름을 골라 그대로 전달 | 여러 흐름을 풀어 하나로 섞어 전달 |
| 치르는 값 | 각자 n−1곳에 따로 보내요 | 고르기만 해서 서버에 신호 처리가 없어요 | 섞는 데 서버 자원이 들고, 영상은 계산이 복잡해요 |

표는 RFC 7667 §3.4, §3.7, §4.4를 옮긴 거예요. 이 RFC는 SFU를 선택적 전달 미들박스(Selective Forwarding Middlebox, SFM)라고 부르고 지연이 매우 낮다고 해요. MCU는 업계에서 여러 뜻으로 쓰는 이름이라, 여기서는 섞는 방식(media-mixing mixer)만 가리켜요. SFU를 거치면 SRTP 암호화는 참가자와 SFU 사이 구간마다 걸려요. SFU도 못 읽게 하려면 종단 간 암호화를 한 겹 더 씌워야 해요(RFC 9605 §1).

예를 들면 둘이 하는 영상 통화는 직접 연결이, 여럿이 하는 회의는 SFU가, 브라우저에서 말로 대화하는 음성 서비스는 상대 피어가 서버인 구성이 어울려요. 어디까지나 예시예요.

::: fold
**JavaScript를 안다면**

브라우저 API의 이름은 이래요. 브라우저에서만 도는 코드라 실행 결과는 없어요. W3C 명세 §10.1 예제와 MDN 문서의 이름을 따랐어요. 전달 통로(`signaling`)는 내가 만들어야 해요(예: 웹소켓).

```javascript
const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.example.org" }] });

// 후보가 생길 때마다 시그널링으로 상대에게 보내요
pc.onicecandidate = ({ candidate }) => signaling.send({ candidate });

// 거는 쪽: 마이크·카메라를 허락받아 붙이고, 제안을 만들어 보내요
const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
for (const track of stream.getTracks()) pc.addTrack(track, stream);
const offer = await pc.createOffer();
await pc.setLocalDescription(offer);          // 이때부터 후보를 모으기 시작해요
signaling.send({ description: pc.localDescription });

// 양쪽: 시그널링으로 온 제안·응답과 후보를 넣어요
signaling.onmessage = async ({ data: { description, candidate } }) => {
  if (description) {
    await pc.setRemoteDescription(description);
    if (description.type === "offer") {
      await pc.setLocalDescription(await pc.createAnswer());
      signaling.send({ description: pc.localDescription });
    }
  } else if (candidate) {
    await pc.addIceCandidate(candidate);
  }
};
```

STUN·TURN 요청, 연결 확인, DTLS 악수는 `RTCPeerConnection` 객체가 알아서 해요. 내가 짜는 것은 시그널링뿐이에요.
:::

## 스스로 확인해 봐요

::: check
STUN과 TURN이 하는 일을 한 문장씩 내 말로 말해 보세요.

STUN은 공유기 밖에서 보이는 내 주소와 포트를 알려 줄 뿐이고, 미디어는 지나가지 않아요. TURN은 직접 길이 없을 때 빌려준 주소로 온 패킷을 나에게 대신 날라 줘요.
:::

::: check
보통 공유기 실행 결과에서 A의 첫 srflx 확인은 왜 실패하고, 같은 확인이 두 번째에는 왜 성공할까요?

첫 번째에는 공유기 B의 표에 A의 주소(203.0.113.7:40001)로 보낸 기록이 없어서 버려져요. 그 사이 B가 A에게 확인을 보내면서 공유기 B의 표에 그 기록이 생겨요. 그래서 두 번째에는 "먼저 보낸 상대의 답"으로 통과해요.
:::

::: check
6명이 메시로 통화하면 연결은 몇 개이고, 한 사람은 자기 영상을 몇 곳에 보낼까요? SFU를 두면요?

연결은 6×5÷2 = 15개이고, 한 사람이 5곳에 보내요. SFU를 두면 연결은 참가자마다 하나씩 6개이고, 각자 SFU 한 곳에만 보내요.
:::

::: check
"WebRTC는 서버 없이 된다"는 말에서 맞는 부분과 틀린 부분을 가려 보세요.

길이 열린 뒤의 소리와 영상은 서버를 거치지 않고 갈 수 있어요. 하지만 제안·응답과 후보를 전할 시그널링 서버가 필요하고, 공유기 뒤에서는 주소를 알려 줄 STUN 서버도 필요해요. 직접 길이 막히면 TURN 서버가 미디어를 날라요.
:::
