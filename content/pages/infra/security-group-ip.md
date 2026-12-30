---
{
  "title": "보안 그룹과 바뀌는 IP",
  "titleEn": "Security Groups and Changing IP Addresses",
  "summary": "보안 그룹은 주소로 문을 여는 명단이라, 집이나 서버의 IP가 바뀌면 갑자기 막혀요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cloud","aws","security-group","ip-address","nat"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-12-22",
  "links": [
    {"to":"cs/ip-port-cidr","kind":"builds_on","reason":"보안 그룹 규칙은 'TCP 22번 포트, 출발지 203.0.113.7/32'처럼 포트와 CIDR로 적어요. IP 주소·포트·CIDR을 먼저 알면 보안 그룹 규칙 한 줄이 누구를 들여보내는지 바로 읽혀요."},
    {"to":"cs/tcp-handshake","kind":"builds_on","reason":"보안 그룹은 들어온 연결을 기억했다가 그 답장을 자동으로 내보내요. TCP 3단계 악수에서 연결이 SYN으로 시작해 양쪽이 주고받는 흐름을 알면, 보안 그룹의 상태 저장이 무엇을 기억하는지 보여요."},
    {"to":"cs/tcp-udp","kind":"builds_on","reason":"보안 그룹 규칙마다 프로토콜을 TCP나 UDP로 골라요. TCP와 UDP가 포트 번호로 프로그램을 고른다는 걸 알아야 보안 그룹 규칙의 '프로토콜·포트' 칸이 무슨 뜻인지 알 수 있어요."},
    {"to":"cs/network-layers","kind":"builds_on","reason":"계층 모델에서 출발 주소는 IP 헤더에, 포트는 그 위 전송 계층 헤더에 있어요. 보안 그룹과 NAT 게이트웨이는 IP 층 장비이면서 포트까지 들여다보는 대표적인 예예요."},
    {"to":"cs/dns","kind":"related","reason":"서버의 공인 IP가 바뀌면 그 주소를 가리키던 DNS 기록도 고쳐야 해요. AWS 문서는 바뀌지 않는 탄력적 IP를 도메인의 DNS 기록에 넣는 방법을 소개해요."},
    {"to":"cs/authn-authz","kind":"contrasts","reason":"보안 그룹의 IP 허용 목록은 '어디서 왔나'만 보고, 인증은 '누구인가'를 확인해요. 인증과 인가를 알면 IP 명단 대신 신원으로 접속을 허락하는 방식이 왜 주소 변화에 강한지 보여요."}
  ],
  "sources": [
    {"title":"Amazon VPC User Guide — Control traffic to your AWS resources using security groups","url":"https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"Amazon VPC User Guide — Security group rules","url":"https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"Amazon EC2 User Guide — Amazon EC2 security group connection tracking","url":"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"Amazon EC2 User Guide — Amazon EC2 instance IP addressing","url":"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"Amazon EC2 User Guide — Elastic IP addresses","url":"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"Amazon VPC User Guide — NAT gateways; NAT gateway use cases","url":"https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"Amazon EC2 User Guide — Troubleshoot issues connecting to your Amazon EC2 Linux instance (Connection timed out; Host key verification failed)","url":"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"AWS Systems Manager User Guide — AWS Systems Manager Session Manager","url":"https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"Google Cloud — VPC firewall rules","url":"https://docs.cloud.google.com/firewall/docs/firewalls","publisher":"Google","kind":"official","accessed":"2026-12-22"},
    {"title":"Azure network security groups overview","url":"https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview","publisher":"Microsoft","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 1918 Address Allocation for Private Internets, §3","url":"https://www.rfc-editor.org/rfc/rfc1918","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 2131 Dynamic Host Configuration Protocol, §1, §2.2","url":"https://www.rfc-editor.org/rfc/rfc2131","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 5737 IPv4 Address Blocks Reserved for Documentation","url":"https://www.rfc-editor.org/rfc/rfc5737","publisher":"IETF","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

어제까지 집에서 잘 들어가던 클라우드 서버에, 오늘 아침 갑자기 SSH 접속이 안 돼요. 서버는 멀쩡히 돌고 있어요. 무엇이 바뀐 걸까요?

흔한 답은 **IP 주소가 바뀌었다**예요. 클라우드 서버 앞에는 "어느 주소에서 어느 포트로 오는 것만 들여보낸다"는 명단(보안 그룹)이 있어요. 그런데 집 인터넷 주소는 인터넷 회사가 빌려준 것이라 바뀔 수 있고, 서버의 공인 IP도 껐다 켜면 바뀔 수 있어요. 명단은 옛 주소를 그대로 들고 있으니 문이 닫혀요.

반대 방향도 같아요. 내 서버의 주소를 허용 명단에 올려 둔 바깥 서비스(결제 API 같은)는, 서버 주소가 바뀌는 순간 요청을 막아요.

이 문서는 AWS를 예로 들어요. Google Cloud에는 VPC 방화벽 규칙(VPC firewall rules), Azure에는 네트워크 보안 그룹(network security group)이라는, 같은 일을 하는 장치가 있어요.

## 이름부터 알고 가요

- **공인 IP 주소(public IP address)**: 인터넷 어디서나 닿는 주소예요.
- **사설 IP 주소(private IP address)**: 한 네트워크 안에서만 쓰는 주소예요. RFC 1918이 정한 세 범위(10.0.0.0~10.255.255.255, 172.16.0.0~172.31.255.255, 192.168.0.0~192.168.255.255)가 대표적이에요. 집 공유기 안의 노트북도, AWS 서버가 처음 받는 주소도 사설 IP예요.
- **CIDR 표기(Classless Inter-Domain Routing notation)**: 주소 범위를 "앞쪽 몇 비트가 같은 주소들"로 적는 방법이에요. `203.0.113.7/32` 표기는 32비트가 모두 같은 주소, 곧 그 주소 하나예요. `0.0.0.0/0` 표기는 모든 IPv4 주소예요. 자세히는 IP 주소·포트·CIDR 문서에서 봐요.
- **가상 사설 클라우드(Virtual Private Cloud, VPC)와 서브넷(subnet)**: VPC는 클라우드 안의 내 전용 네트워크, 서브넷은 그것을 나눈 한 칸이에요. 인터넷 게이트웨이로 바로 가는 길이 있으면 공개(퍼블릭) 서브넷, 없으면 사설(프라이빗) 서브넷이에요. 칸을 나누는 과정은 [VPC와 서브넷](/wiki/infra/vpc-subnet)에 있어요.
- **보안 그룹(security group)**: AWS에서 서버(EC2 인스턴스) 같은 자원에 들어오고 나가는 트래픽을 정하는 가상 방화벽이에요. 규칙마다 프로토콜, 포트 범위, 그리고 출발지(들어오는 규칙)나 목적지(나가는 규칙)를 적어요.
- **인바운드 규칙(inbound rule)과 아웃바운드 규칙(outbound rule)**: 들어오는 트래픽과 나가는 트래픽에 대한 규칙이에요.
- **상태 저장(stateful)**: 허용한 연결을 기억해서, 그 연결의 답장은 반대 방향 규칙과 상관없이 통과시키는 성질이에요.
- **탄력적 IP(Elastic IP address)**: 내 AWS 계정에 묶어 두는 고정 공인 IPv4 주소예요. 내가 놓아줄(release) 때까지 내 것이에요.
- **NAT 게이트웨이(NAT gateway)**: 주소 변환(Network Address Translation) 장치예요. 사설 서브넷의 서버가 바깥으로 나갈 때 출발 주소를 자기 주소로 바꿔 줘요. 바깥에서 먼저 연결을 걸어 들어올 수는 없어요.
- **동적 IP(dynamic IP)와 DHCP 임대(lease)**: DHCP(Dynamic Host Configuration Protocol)로 주소를 정해진 기간만 빌려주는 방식이에요. RFC 2131은 그 기간을 "임대(lease)"라고 불러요.

비유하면 보안 그룹은 **건물 경비실의 출입 명단**인데, 이름 대신 "사는 집 주소"가 적혀 있어요. 이사하면(집 IP가 바뀌면) 같은 사람인데도 명단에서 빠져요. 경비원은 들어간 손님 얼굴을 기억해서 나갈 때는 다시 묻지 않아요(상태 저장). 자동으로 받은 공인 IP는 **호텔 방 번호**예요. 체크아웃(중지)하면 반납하고, 다시 오면 다른 방을 받아요. NAT 게이트웨이는 **회사 대표 번호**예요. 직원 누가 전화를 걸어도 상대 화면에는 대표 번호 하나가 떠요.

## 처음엔 이렇게 생겼어요

| 무엇 | 값 |
|---|---|
| 우리 집 노트북 | 사설 192.168.0.10, 집 공유기 뒤에 있어요 |
| 우리 집 공유기의 공인 IP | 203.0.113.7 (인터넷 회사가 빌려준 주소) |
| 서버(EC2 인스턴스) | 사설 10.0.1.25, 공인 198.51.100.20 (자동으로 받은 주소) |
| 보안 그룹 인바운드 규칙 ① | TCP 22(SSH) ← 203.0.113.7/32 |
| 보안 그룹 인바운드 규칙 ② | TCP 443(HTTPS) ← 0.0.0.0/0 |
| 보안 그룹 아웃바운드 규칙 | 모든 트래픽 → 0.0.0.0/0 (새로 만들 때 기본값) |
| 결제 API의 허용 명단 | 198.51.100.20 |

서버가 보는 우리 집 주소는 노트북의 192.168.0.10이 아니라 공유기의 203.0.113.7이에요. 사설 주소는 인터넷으로 나가지 않으니까요.

모든 주소는 RFC 5737이 문서용으로 남겨 둔 범위(192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24)와 사설 범위에서 골랐어요. 실제 인터넷의 누군가를 가리키지 않아요.

## 한 칸씩 따라가 봐요

들어오는 길의 규칙은 이래요. **(프로토콜, 포트, 출발 주소)가 인바운드 규칙 중 하나에 맞으면 통과, 하나도 안 맞으면 버려요. 통과한 연결은 기억해서 그 답장은 그냥 내보내요.** AWS 보안 그룹에는 허용 규칙만 있고 거부 규칙은 없어요. 처음 만든 보안 그룹에는 인바운드 규칙이 하나도 없어서, 규칙을 넣기 전까지는 아무것도 못 들어와요.

::: sketch
```json
{"caption": "보안 그룹은 출발 주소와 포트로 문을 열어요. 집 IP가 바뀌면 같은 사람도 막혀요", "kind": "frames", "width": 860, "height": 480, "frames": [{"title": "처음", "add": [{"id": "home", "type": "box", "x": 20, "y": 70, "w": 200, "h": 64, "label": "우리 집", "fill": "solid"}, {"id": "homeip", "type": "text", "x": 24, "y": 162, "label": "203.0.113.7", "size": 19}, {"id": "str", "type": "box", "x": 20, "y": 210, "w": 200, "h": 64, "label": "낯선 컴퓨터", "fill": "solid"}, {"id": "strip", "type": "text", "x": 24, "y": 302, "label": "192.0.2.66", "size": 19}, {"id": "gateT", "type": "text", "x": 370, "y": 34, "label": "보안 그룹", "size": 20}, {"id": "gate", "type": "line", "x": 430, "y": 52, "x2": 430, "y2": 300}, {"id": "srv", "type": "box", "x": 640, "y": 120, "w": 200, "h": 64, "label": "서버", "fill": "solid"}, {"id": "srvpriv", "type": "text", "x": 644, "y": 210, "label": "사설 10.0.1.25", "size": 19}, {"id": "srvpub", "type": "text", "x": 644, "y": 240, "label": "공인 198.51.100.20", "size": 19}, {"id": "rules", "type": "box", "x": 20, "y": 330, "w": 560, "h": 136}, {"id": "rulesT", "type": "text", "x": 36, "y": 354, "label": "들어오는 규칙 (인바운드)", "size": 19}, {"id": "r1", "type": "text", "x": 36, "y": 388, "label": "① TCP 22  ← 203.0.113.7/32", "size": 19}, {"id": "r2", "type": "text", "x": 36, "y": 418, "label": "② TCP 443 ← 0.0.0.0/0", "size": 19}, {"id": "r3", "type": "text", "x": 36, "y": 448, "label": "명단에 없으면: 버려요", "size": 19}, {"id": "mem", "type": "box", "x": 600, "y": 330, "w": 240, "h": 136}, {"id": "memT", "type": "text", "x": 616, "y": 354, "label": "기억한 연결", "size": 19}, {"id": "mem1", "type": "text", "x": 616, "y": 392, "label": "아직 없음", "size": 19}], "note": "서버 앞에 **보안 그룹**이 문지기처럼 서 있어요. 들어오는 규칙은 둘이에요. 22번(SSH)은 우리 집 주소 ==203.0.113.7== 하나만, 443번(HTTPS)은 누구나예요. 명단에 없으면 들여보내지 않아요.", "guess": {"ask": "집(203.0.113.7)에서 22번으로 접속하면?", "choices": ["통과", "버림"], "answer": ["통과"]}}, {"title": "집에서 SSH", "add": [{"id": "r1", "type": "text", "x": 36, "y": 388, "label": "① TCP 22  ← 203.0.113.7/32", "size": 19, "tone": "blue"}, {"id": "mem1", "type": "text", "x": 616, "y": 392, "label": "203.0.113.7 → 22", "size": 19, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 222, "y": 102, "x2": 426, "y2": 102, "label": "SSH 22번", "size": 18, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 434, "y": 102, "x2": 636, "y2": 146, "tone": "blue"}], "note": "집에서 22번으로 접속해요. 출발 주소가 203.0.113.7이라 규칙 ①에 맞아서 **통과**예요. 문지기는 이 연결을 ==기억==해 둬요.", "guess": {"ask": "서버의 답장은 무엇 덕분에 나갈까요?", "choices": ["기억해 둔 연결", "답장용 규칙"], "answer": ["기억해 둔 연결"]}}, {"title": "답장", "remove": ["a1", "a2"], "add": [{"id": "r1", "type": "text", "x": 36, "y": 388, "label": "① TCP 22  ← 203.0.113.7/32", "size": 19}, {"id": "b1", "type": "arrow", "x": 636, "y": 168, "x2": 434, "y2": 168, "label": "답장", "size": 18, "tone": "blue"}, {"id": "b2", "type": "arrow", "x": 426, "y": 168, "x2": 222, "y2": 120, "tone": "blue"}], "note": "서버의 답장이 나가요. 들어올 때 기억해 둔 연결의 답이라서 나가는 규칙과 상관없이 **통과**예요. 이렇게 기억하는 성질을 상태 저장(stateful)이라고 해요.", "guess": {"ask": "낯선 컴퓨터가 22번을 두드리면 무엇을 받을까요?", "choices": ["거절 답장", "아무 답도 없음"], "answer": ["아무 답도 없음"]}}, {"title": "낯선 컴퓨터", "remove": ["b1", "b2"], "add": [{"id": "mem1", "type": "text", "x": 616, "y": 392, "label": "203.0.113.7 → 22", "size": 19}, {"id": "c1", "type": "arrow", "x": 222, "y": 242, "x2": 418, "y2": 242, "label": "SSH 22번", "size": 18, "tone": "red"}, {"id": "x", "type": "text", "x": 421, "y": 242, "label": "✕", "size": 26, "tone": "red"}, {"id": "xnote", "type": "text", "x": 450, "y": 286, "label": "답이 없어 결국 '시간 초과'", "size": 18, "tone": "red"}], "note": "낯선 컴퓨터(192.0.2.66)가 22번을 두드려요. 맞는 규칙이 없어서 **그냥 버려요**. 거절한다는 답도 가지 않아서, 상대는 기다리다 '시간 초과'를 보게 돼요.", "guess": {"ask": "집 주소가 바뀌면 보안 그룹 규칙도 따라 바뀔까요?", "choices": ["따라 바뀌어요", "그대로예요"], "answer": ["그대로예요"]}}, {"title": "집 IP가 바뀜", "remove": ["c1", "x", "xnote"], "add": [{"id": "homeip", "type": "text", "x": 24, "y": 162, "label": "203.0.113.58", "size": 19, "tone": "red"}, {"id": "lease", "type": "text", "x": 24, "y": 190, "label": "ISP가 새 주소를 빌려줬어요", "size": 18, "tone": "red"}], "note": "공유기를 껐다 켰더니 인터넷 회사(ISP)가 새 주소를 빌려줬어요. 이제 우리 집 주소는 ==203.0.113.58== 하나예요. 보안 그룹 규칙은 **그대로**예요.", "guess": {"ask": "새 주소(203.0.113.58)로 22번에 접속하면?", "choices": ["통과", "버림"], "answer": ["버림"]}}, {"title": "새 주소로 SSH", "remove": ["lease"], "add": [{"id": "homeip", "type": "text", "x": 24, "y": 162, "label": "203.0.113.58", "size": 19}, {"id": "r1", "type": "text", "x": 36, "y": 388, "label": "① TCP 22  ← 203.0.113.7/32", "size": 19, "tone": "red"}, {"id": "d1", "type": "arrow", "x": 222, "y": 102, "x2": 418, "y2": 102, "label": "SSH 22번", "size": 18, "tone": "red"}, {"id": "x", "type": "text", "x": 421, "y": 102, "label": "✕", "size": 26, "tone": "red"}, {"id": "mem2", "type": "text", "x": 616, "y": 426, "label": "(새 주소는 없음)", "size": 18}], "note": "새 주소로 22번에 접속해요. 규칙 ①은 아직 203.0.113.7 하나만 허용해서 **버려져요**. 서버는 멀쩡한데 접속만 안 되는, 바로 그 상황이에요.", "guess": {"ask": "규칙 ①의 출발지를 무엇으로 바꾸면 다시 들어갈까요?", "choices": ["203.0.113.58/32", "203.0.113.7/32"], "answer": ["203.0.113.58/32"]}}, {"title": "규칙 고치기", "remove": ["d1", "x"], "add": [{"id": "r1", "type": "text", "x": 36, "y": 388, "label": "① TCP 22  ← 203.0.113.58/32", "size": 19, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 222, "y": 102, "x2": 426, "y2": 102, "label": "SSH 22번", "size": 18, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 434, "y": 102, "x2": 636, "y2": 146, "tone": "blue"}, {"id": "mem2", "type": "text", "x": 616, "y": 426, "label": "203.0.113.58 → 22", "size": 19, "tone": "blue"}], "note": "규칙 ①의 출발지를 203.0.113.58/32로 고치면 다시 들어가요. 하지만 ISP가 주소를 또 바꾸면 또 막혀요. 더 튼튼한 방법은 '이럴 땐 조심해요'에 있어요."}]}
```
:::

왼쪽이 바깥, 가운데 세로선이 보안 그룹, 오른쪽이 서버예요. 아래 왼쪽 상자가 규칙 명단, 오른쪽 상자가 보안 그룹이 기억한 연결이에요. 파란색은 통과, 빨간색은 막히거나 바뀐 곳이에요.

같은 판단을 Python의 `ipaddress` 모듈로 해 볼게요. 상태 저장을 또렷하게 보이려고 아웃바운드 규칙은 일부러 비웠어요.

```python
import ipaddress

INBOUND = [(22, "203.0.113.7/32"),     # SSH(22번): 우리 집 공인 IP 하나만
           (443, "0.0.0.0/0")]         # HTTPS(443번): 어디서든
OUTBOUND = []                          # 보기 쉽게 아웃바운드 규칙은 비워 뒀어요
remembered = set()                     # 기억하는 연결: (상대 IP, 상대 포트, 서버 포트)

def allowed(rules, ip, port):
    return any(port == p and ipaddress.ip_address(ip) in ipaddress.ip_network(c) for p, c in rules)

def arrive(src, sport, dport):         # 바깥 → 서버
    if (src, sport, dport) in remembered or allowed(INBOUND, src, dport):
        remembered.add((src, sport, dport))
        return "통과"
    return "버림"

def leave(dst, dport, sport):          # 서버 → 바깥
    if (dst, dport, sport) in remembered:
        return "통과(기억한 연결의 답장)"
    return "통과" if allowed(OUTBOUND, dst, dport) else "버림"

print("집 203.0.113.7 → 22   :", arrive("203.0.113.7", 50001, 22))
print("서버 답장 → 집        :", leave("203.0.113.7", 50001, 22))
print("낯선 192.0.2.66 → 22  :", arrive("192.0.2.66", 40000, 22))
print("낯선 192.0.2.66 → 443 :", arrive("192.0.2.66", 40001, 443))
print("서버가 먼저 바깥 443로:", leave("192.0.2.80", 443, 41000))
print("새 집 203.0.113.58 → 22:", arrive("203.0.113.58", 50002, 22))
```

실행 결과

```text
집 203.0.113.7 → 22   : 통과
서버 답장 → 집        : 통과(기억한 연결의 답장)
낯선 192.0.2.66 → 22  : 버림
낯선 192.0.2.66 → 443 : 통과
서버가 먼저 바깥 443로: 버림
새 집 203.0.113.58 → 22: 버림
```

- 아웃바운드 규칙이 하나도 없는데도 답장은 나갔어요. 기억한 연결이니까요. 반대로 서버가 먼저 바깥에 거는 새 연결은 막혔어요.
- 같은 낯선 컴퓨터라도 22번은 버려지고 443번은 통과해요. 규칙은 주소와 포트를 **함께** 봐요.

이번엔 반대 방향, 서버가 바깥으로 나가는 길이에요. 여기서는 바깥 서비스가 들고 있는 허용 명단이 문지기 노릇을 해요.

::: sketch
```json
{"caption": "나가는 길: 서버를 껐다 켜면 공인 IP가 바뀌고, NAT 게이트웨이의 탄력적 IP는 그대로예요", "kind": "frames", "width": 860, "height": 410, "frames": [{"title": "처음", "add": [{"id": "srv", "type": "box", "x": 20, "y": 120, "w": 200, "h": 64, "label": "서버", "fill": "solid"}, {"id": "srvpriv", "type": "text", "x": 24, "y": 212, "label": "사설 10.0.1.25", "size": 19}, {"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "공인 198.51.100.20", "size": 19}, {"id": "api", "type": "box", "x": 640, "y": 120, "w": 200, "h": 64, "label": "결제 API", "fill": "solid"}, {"id": "allowT", "type": "text", "x": 644, "y": 58, "label": "허용 명단", "size": 18}, {"id": "allow", "type": "text", "x": 644, "y": 88, "label": "198.51.100.20", "size": 19}, {"id": "go", "type": "arrow", "x": 222, "y": 152, "x2": 636, "y2": 152, "label": "출발 주소 198.51.100.20", "size": 18, "tone": "blue"}], "note": "서버가 결제 API를 불러요. 결제 API는 **허용 명단**에 있는 출발 주소만 받아요. 서버의 공인 IP(==198.51.100.20==)가 명단에 있어서 통과예요.", "guess": {"ask": "서버를 중지하면 자동으로 받은 공인 IP는?", "choices": ["그대로 남아요", "반납돼요"], "answer": ["반납돼요"]}}, {"title": "서버 중지", "remove": ["go"], "add": [{"id": "srv", "type": "box", "x": 20, "y": 120, "w": 200, "h": 64, "label": "서버 (중지)", "tone": "gray", "fill": "solid"}, {"id": "srvpriv", "type": "text", "x": 24, "y": 212, "label": "사설 10.0.1.25", "size": 19, "tone": "blue"}, {"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "공인 IP 없음", "size": 19, "tone": "gray"}], "note": "서버를 **중지**했어요. AWS는 서버가 자동으로 받은 공인 IP를 중지할 때 **반납**받아요. 사설 IP 10.0.1.25는 그대로 남아요.", "guess": {"ask": "다시 시작하면 공인 IP는?", "choices": ["예전 주소", "새 주소"], "answer": ["새 주소"]}}, {"title": "다시 시작", "add": [{"id": "srv", "type": "box", "x": 20, "y": 120, "w": 200, "h": 64, "label": "서버", "fill": "solid"}, {"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "공인 198.51.100.73", "size": 19, "tone": "red"}], "note": "서버를 다시 **시작**했어요. 공인 IP는 새 주소(==198.51.100.73==)를 받아요. 반납된 예전 주소는 다시 쓸 수 없어요.", "guess": {"ask": "이제 API를 부르면?", "choices": ["통과", "막혀요"], "answer": ["막혀요"]}}, {"title": "API가 막음", "add": [{"id": "srvpriv", "type": "text", "x": 24, "y": 212, "label": "사설 10.0.1.25", "size": 19}, {"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "공인 198.51.100.73", "size": 19}, {"id": "allow", "type": "text", "x": 644, "y": 88, "label": "198.51.100.20", "size": 19, "tone": "red"}, {"id": "go", "type": "arrow", "x": 222, "y": 152, "x2": 620, "y2": 152, "label": "출발 주소 198.51.100.73", "size": 18, "tone": "red"}, {"id": "x", "type": "text", "x": 624, "y": 152, "label": "✕", "size": 26, "tone": "red"}], "note": "API를 다시 불러요. API가 보는 출발 주소는 198.51.100.73인데 명단엔 198.51.100.20뿐이라 **막혀요**.", "guess": {"ask": "NAT 게이트웨이를 쓰면 API가 보는 출발 주소는?", "choices": ["10.0.1.25", "198.51.100.73", "198.51.100.200"], "answer": ["198.51.100.200"]}}, {"title": "NAT 게이트웨이", "remove": ["go", "x"], "add": [{"id": "srvpub", "type": "text", "x": 24, "y": 242, "label": "공인 IP 없음", "size": 19, "tone": "gray"}, {"id": "allow", "type": "text", "x": 644, "y": 88, "label": "198.51.100.200", "size": 19, "tone": "blue"}, {"id": "nat", "type": "box", "x": 330, "y": 120, "w": 200, "h": 64, "label": "NAT 게이트웨이", "fill": "solid", "size": 20}, {"id": "natip", "type": "text", "x": 334, "y": 212, "label": "탄력적 IP", "size": 19}, {"id": "natip2", "type": "text", "x": 334, "y": 242, "label": "198.51.100.200", "size": 19, "tone": "blue"}], "note": "**NAT 게이트웨이**를 두고 **탄력적 IP** 198.51.100.200을 붙였어요. 서버는 공인 IP 없이 사설 서브넷에 두고, 바깥으로 가는 길을 NAT 게이트웨이로 돌려요. API 명단에는 198.51.100.200을 올려요.", "guess": {"ask": "사설 IP 10.0.1.25가 API까지 그대로 갈까요?", "choices": ["그대로 가요", "NAT가 바꿔요"], "answer": ["NAT가 바꿔요"]}}, {"title": "NAT로 나가기", "add": [{"id": "allow", "type": "text", "x": 644, "y": 88, "label": "198.51.100.200", "size": 19}, {"id": "natip2", "type": "text", "x": 334, "y": 242, "label": "198.51.100.200", "size": 19}, {"id": "go", "type": "arrow", "x": 222, "y": 152, "x2": 326, "y2": 152, "tone": "blue"}, {"id": "go2", "type": "arrow", "x": 534, "y": 152, "x2": 636, "y2": 152, "tone": "blue"}, {"id": "srcnote", "type": "text", "x": 250, "y": 86, "label": "출발 주소를 탄력적 IP로 바꿔요", "size": 18, "tone": "blue"}], "note": "서버가 API를 불러요. NAT 게이트웨이가 출발 주소를 자기 탄력적 IP(==198.51.100.200==)로 바꿔 내보내서 API는 **통과**시켜요. 답장은 NAT 게이트웨이가 다시 10.0.1.25로 돌려줘요.", "guess": {"ask": "서버 2를 더 두면 API 명단에 무엇을 더 올릴까요?", "choices": ["10.0.1.26", "아무것도 안 올려요"], "answer": ["아무것도 안 올려요"]}}, {"title": "서버를 늘려도", "add": [{"id": "go", "type": "arrow", "x": 222, "y": 152, "x2": 326, "y2": 152}, {"id": "go2", "type": "arrow", "x": 534, "y": 152, "x2": 636, "y2": 152}, {"id": "srcnote", "type": "text", "x": 250, "y": 86, "label": "출발 주소를 탄력적 IP로 바꿔요", "size": 18}, {"id": "srv2", "type": "box", "x": 20, "y": 280, "w": 200, "h": 64, "label": "서버 2", "fill": "solid"}, {"id": "srv2priv", "type": "text", "x": 24, "y": 372, "label": "사설 10.0.1.26", "size": 19, "tone": "red"}, {"id": "go3", "type": "arrow", "x": 222, "y": 302, "x2": 326, "y2": 176, "tone": "red"}], "note": "서버를 늘려도(10.0.1.26), 껐다 켜도 바깥에서 보이는 출발 주소는 198.51.100.200 하나예요. 탄력적 IP는 내가 놓아줄 때까지 내 계정에 남아요."}]}
```
:::

왼쪽이 우리 서버, 오른쪽이 결제 API이고, 그 위 글자가 API의 허용 명단이에요. 가운데 상자가 NAT 게이트웨이예요.

## 왜 이렇게 돼요?

1. 문지기가 볼 수 있는 건 패킷에 적힌 **출발 주소와 포트**뿐이에요. "누가" 보냈는지는 모르고 "어디서" 왔는지만 알아요.
2. IP 주소는 그 네트워크를 가진 쪽이 나눠 줘요. 집 주소는 인터넷 회사가, EC2 인스턴스의 자동 공인 IP는 AWS의 주소 묶음(pool)이 줘요. 둘 다 빌린 주소라 돌려줄 때가 와요.
3. 규칙과 허용 명단은 주소의 **복사본**을 들고 있어요. 원래 주소가 바뀌어도 복사본은 저절로 따라가지 않아요.
4. 그래서 해결은 두 갈래예요. 주소를 **고정**하거나(탄력적 IP, NAT 게이트웨이), 주소 대신 **신원**을 보거나(IAM 권한으로 접속을 허락하는 Session Manager 같은 방식)예요.
5. 상태 저장도 같은 사슬에서 나와요. 답장은 손님이 고른 임시 포트로 돌아가서, 답장용 규칙을 미리 적어 두기 어려워요. 상태를 기억하지 않는 네트워크 ACL은 그래서 임시 포트(1024~65535)로 나가는 규칙을 따로 열어야 해요. 기억해 둔 연결이면 통과시키는 쪽이 단순하고 좁아요.

::: why
보안 그룹과 허용 명단은 "어디서 왔나"를 보는 명단이에요. 주소는 빌린 것이라 바뀌고, 명단은 따라 바뀌지 않아요. 그러니 바뀌지 않는 주소를 쓰거나, 주소가 아닌 신원을 보게 해야 해요.
:::

## 이럴 땐 조심해요

- **"내 IP만 허용"은 집 주소가 바뀌면 깨져요.** AWS 문제 해결 문서는 "Connection timed out"이 뜨면 내 컴퓨터의 공인 IPv4 주소를 허용하는 규칙이 있는지 보라고 해요. 회사 네트워크나 인터넷 회사(ISP)를 거쳐 접속하면 주소가 고정이 아닐 수 있다며, 주소 하나 대신 내 쪽이 쓰는 주소 범위를 넣으라고 권해요.
- **22번을 0.0.0.0/0으로 열면 누구나 두드려요.** AWS는 SSH(22)와 RDP(3389) 규칙에는 특정 주소 범위만 허용하라고 권해요.
- **서버를 껐다 켜면 자동 공인 IP가 바뀌어요.** 중지, 최대 절전(hibernate), 종료하면 반납되고, 다시 시작하면 새 주소를 받아요. 사설 IP는 중지했다 시작해도 그대로예요. 그 주소를 DNS에 적어 뒀다면 고쳐야 하고, AWS는 동적 DNS로 새 주소가 퍼지는 데 최대 24시간이 걸릴 수 있다고 해요.
- **탄력적 IP도 공짜는 아니에요.** AWS는 실행 중인 인스턴스의 공인 IPv4와 탄력적 IP를 포함해 모든 공인 IPv4 주소에 요금을 받아요. 잡아만 두고 안 쓰는 탄력적 IP에도요. 기본 한도는 계정마다 리전(Region)당 5개예요.
- **규칙을 지워도 이미 열린 연결은 바로 안 끊길 수 있어요.** 보안 그룹은 추적 중인 연결을 시간이 다 될 때까지 계속 통과시켜요. 반대로 0.0.0.0/0을 양방향으로 연 흐름처럼 추적하지 않는 흐름은 규칙을 지우는 순간 끊겨요. 바로 끊어야 하면 상태를 기억하지 않는 네트워크 ACL을 써요.
- **탄력적 IP를 붙이거나 떼면 SSH가 "Host key verification failed"를 낼 수 있어요.** 같은 서버를 다른 주소로 찾아가서, 내 컴퓨터에 저장된 기록과 안 맞기 때문이에요.

**주소에 덜 기대는 방법도 있어요.**

- **Session Manager**: AWS Systems Manager의 기능이에요. 들어오는 포트를 열지 않고, 배스천 호스트나 SSH 키 없이 서버에 접속해요. 누가 어느 서버에 들어갈지는 IAM 정책으로 정하고, 접속 기록도 남길 수 있어요. 주소가 아니라 신원을 봐요.
- **EC2 Instance Connect 엔드포인트**: 인스턴스에 공인 IPv4 주소가 없어도 인터넷에서 접속하게 해 준다고 AWS 문서는 설명해요.
- **배스천 호스트(bastion host)**: 공개 서브넷에 접속용 서버 하나만 두고, 나머지 서버는 그 서버의 사설 주소에서 오는 SSH만 받게 해요. 바깥 문은 하나로 줄지만, 그 문의 규칙은 여전히 주소로 판단해요.
- **VPN**: 내 기기를 사설망에 붙이면, 보안 그룹에는 잘 바뀌지 않는 VPN 쪽 주소 범위만 적으면 돼요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**보안 그룹 (AWS)**

- 인스턴스의 네트워크 인터페이스에 붙여요
- 허용 규칙만 있어요
- 상태 저장: 허용한 연결의 답장은 자동 통과
- 여러 보안 그룹을 붙이면 규칙을 모두 모아 한 묶음으로 판단해요
:::
::: col
**네트워크 ACL (AWS)**

- 서브넷에 붙여요
- 상태를 기억하지 않아서 답장도 규칙으로 열어야 해요(임시 포트 1024~65535)
- 막는 규칙을 넣으면 이미 열린 연결도 끊겨요
:::
::::

다른 클라우드의 같은 장치와 견주면 이래요.

| | AWS 보안 그룹 | Google Cloud VPC 방화벽 규칙 | Azure 네트워크 보안 그룹 |
|---|---|---|---|
| 상태 저장 | 예 | 예 | 예 |
| 규칙의 동작 | 허용만 | 허용 또는 거부 | 허용 또는 거부, 우선순위 100~4096 |
| 규칙이 없을 때 인터넷에서 들어오는 것 | 막혀요 | 막혀요(암묵적 거부) | 막혀요(기본 규칙 DenyAllInbound) |

**IP 허용 목록과 신원 확인**도 견줘 볼 만해요. IP 목록은 "어디서 왔나"를 보고, 로그인이나 IAM 권한은 "누구인가"를 봐요. 집 주소가 바뀌어도 나는 나라서, 신원으로 허락하는 쪽은 주소 변화에 흔들리지 않아요.

## 스스로 확인해 봐요

::: check
규칙 ①의 출발지를 203.0.113.0/24로 넓히면, 집 주소가 203.0.113.58로 바뀌어도 들어갈 수 있을까요? 그 대가는 무엇일까요?

들어갈 수 있어요. 203.0.113.0/24는 203.0.113.0부터 203.0.113.255까지 256개 주소라 203.0.113.58도 들어 있어요. 대신 그 256개 주소의 누구든 22번을 두드릴 수 있어요.
:::

::: check
서버를 중지했다가 다시 시작했더니 결제 API가 요청을 막았어요. 왜 그런지, 그리고 해결책 두 가지를 말해 보세요.

자동으로 받은 공인 IP가 중지할 때 반납되고, 시작할 때 새 주소를 받았기 때문이에요. 서버에 탄력적 IP를 붙이거나, 서버를 사설 서브넷에 두고 탄력적 IP를 단 NAT 게이트웨이로 내보내면 출발 주소가 고정돼요.
:::

::: check
아웃바운드 규칙을 모두 지웠는데도 SSH 답장이 집에 닿는 이유를 내 말로 설명해 보세요.

보안 그룹은 상태를 저장해요. 인바운드 규칙으로 들여보낸 연결을 기억하고, 그 연결의 답장은 아웃바운드 규칙과 상관없이 내보내요.
:::

::: check
안 보고 다시 만들기: (포트, CIDR) 규칙 목록과 출발 주소, 포트를 받아 "통과" 또는 "버림"을 돌려주는 함수를 `ipaddress` 모듈로 짜 보세요.

규칙마다 포트가 같고 `ipaddress.ip_address(출발 주소) in ipaddress.ip_network(CIDR)` 식이 참이면 "통과"를 돌려주고, 끝까지 맞는 규칙이 없으면 "버림"을 돌려줘요.
:::
