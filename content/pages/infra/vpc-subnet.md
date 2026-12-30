---
{
  "title": "VPC와 서브넷",
  "titleEn": "VPC · Subnet · Route Table",
  "summary": "클라우드 안에 내 전용 네트워크를 만들고, 바깥에 문을 열 칸과 닫아 둘 칸을 라우팅 표로 나눠요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cloud","vpc","subnet","routing","network"],
  "links": [
    {"to":"cs/ip-port-cidr","kind":"builds_on","reason":"VPC와 서브넷은 10.0.0.0/16 같은 CIDR 주소 묶음을 잘라 만드는 것이라, 슬래시 뒤 숫자의 뜻을 알아야 나눌 수 있어요."},
    {"to":"infra/security-group-ip","kind":"related","reason":"서브넷의 라우팅 표는 길이 있는지를 정하고, 보안 그룹은 그 길로 온 요청을 들일지를 정해요. 둘 다 열려야 닿아요."},
    {"to":"infra/load-balancer","kind":"then","reason":"앱 서버를 바깥에서 못 오는 칸에 숨기면, 손님을 대신 받아 안으로 넘겨줄 로드 밸런서가 바깥 칸에 있어야 해요."}
  ],
  "sources": [
    {"title":"What is Amazon VPC?","url":"https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Subnets for your VPC","url":"https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Subnet CIDR blocks (예약된 주소 5개)","url":"https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Configure route tables","url":"https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"NAT gateways","url":"https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

DB 서버를 만들었더니 얼마 안 돼 모르는 곳에서 로그인 시도가 쏟아졌어요. 인터넷에 문을 열어 뒀기 때문이에요. DB는 내 앱만 쓰면 되는데, 왜 온 세상에서 닿아야 할까요?

그래서 클라우드에서는 먼저 **내 전용 네트워크**를 만들고, 그 안을 "바깥에서 올 수 있는 칸"과 "못 오는 칸"으로 나눠요. DB와 앱은 안쪽 칸에 숨기고, 손님을 맞을 문만 바깥 칸에 둬요.

## 이름부터 알고 가요

- **VPC(Virtual Private Cloud)**: 클라우드 안에 만든 내 전용 가상 네트워크예요. 주소 범위를 내가 정해요.
- **서브넷(subnet)**: VPC의 주소 범위를 자른 한 칸이에요. AWS에서는 한 칸이 AZ 하나에만 속해요.
- **라우팅 표(route table)**: "이 주소로 가려면 이쪽"을 적은 안내판이에요. 칸마다 하나씩 붙어요.
- **인터넷 게이트웨이(internet gateway)**: VPC와 인터넷을 잇는 문이에요.
- **퍼블릭 서브넷(public subnet)**: 라우팅 표에 인터넷 게이트웨이로 바로 가는 길이 있는 칸이에요. 그 길이 없으면 **프라이빗 서브넷(private subnet)**이에요.
- **NAT 게이트웨이(NAT gateway)**: 안쪽 칸에서 **나가는** 연결만 대신 내보내 주는 장치예요. 바깥에서 먼저 거는 연결은 들이지 않아요.

비유하면 VPC는 가게 건물이에요. 홀(퍼블릭)에는 손님이 들어오고, 주방과 금고(프라이빗)에는 직원만 가요. 주방에서 재료를 주문하러 나갈 때는 뒷문(NAT)을 써요. 뒷문은 안에서만 열려요.

## 한 칸씩 따라가 봐요

VPC `10.0.0.0/16`을 만들고 칸을 나눠 볼게요. 바깥 주소로 나오는 198.51.100.20은 문서 예시용이에요.

::: sketch
```json
{"kind": "frames", "caption": "바깥과 닿는 칸과 닿지 않는 칸은 라우팅 표가 갈라요", "width": 480, "height": 440, "frames": [{"title": "내 네트워크", "note": "주소 범위 `10.0.0.0/16`으로 **VPC**를 만들었어요. 아직 바깥과 이어지지 않은 빈 건물이에요.", "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "인터넷", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "red"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "red", "size": 16}]}, {"title": "칸 나누기", "note": "주소를 잘라 칸 두 개를 만들었어요. 그런데 이름만 붙였을 뿐, 지금은 **둘 다** 바깥과 닿지 않아요.", "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "인터넷", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "red"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "퍼블릭 10.0.1.0/24", "size": 15, "tone": "red"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "red"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "프라이빗 10.0.21.0/24", "size": 15, "tone": "red"}], "guess": {"ask": "위 칸을 진짜 퍼블릭으로 만드는 건 무엇일까요?", "choices": ["이름표", "라우팅 표 한 줄", "더 큰 서버"], "answer": ["라우팅 표 한 줄"]}}, {"title": "문과 안내판", "note": "**인터넷 게이트웨이**를 달고, 위 칸의 표에만 그리로 가는 줄을 적었어요. ==이 한 줄이 퍼블릭과 프라이빗을 갈라요==.", "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "인터넷", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "igw", "type": "box", "x": 130, "y": 58, "w": 220, "h": 34, "label": "인터넷 게이트웨이", "size": 16, "tone": "red"}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "gray"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "퍼블릭 10.0.1.0/24", "size": 15, "tone": "gray"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "gray"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "프라이빗 10.0.21.0/24", "size": 15, "tone": "gray"}, {"id": "pr", "type": "text", "x": 36, "y": 248, "label": "0.0.0.0/0 → 인터넷 게이트웨이", "size": 15, "tone": "red"}, {"id": "rr", "type": "text", "x": 36, "y": 394, "label": "0.0.0.0/0 → 없음", "size": 15, "tone": "blue"}]}, {"title": "손님 맞기", "note": "로드 밸런서만 바깥 칸에 뒀어요. 손님은 여기까지 오고, 로드 밸런서가 안쪽 앱 서버에 넘겨요.", "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "인터넷", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "igw", "type": "box", "x": 130, "y": 58, "w": 220, "h": 34, "label": "인터넷 게이트웨이", "size": 16}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "gray"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "퍼블릭 10.0.1.0/24", "size": 15, "tone": "gray"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "gray"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "프라이빗 10.0.21.0/24", "size": 15, "tone": "gray"}, {"id": "pr", "type": "text", "x": 36, "y": 248, "label": "0.0.0.0/0 → 인터넷 게이트웨이", "size": 15, "tone": "blue"}, {"id": "rr", "type": "text", "x": 36, "y": 394, "label": "0.0.0.0/0 → 없음", "size": 15, "tone": "blue"}, {"id": "lb", "type": "box", "x": 308, "y": 154, "w": 136, "h": 42, "label": "로드 밸런서", "size": 16}, {"id": "app", "type": "box", "x": 308, "y": 300, "w": 136, "h": 42, "label": "앱 서버", "size": 16}, {"id": "dbs", "type": "box", "x": 40, "y": 300, "w": 110, "h": 42, "label": "DB", "size": 16}, {"id": "q", "type": "arrow", "x": 304, "y": 321, "x2": 154, "y2": 321, "tone": "gray"}, {"id": "p0", "type": "arrow", "x": 240, "y": 44, "x2": 240, "y2": 56, "tone": "blue"}, {"id": "p1", "type": "arrow", "x": 320, "y": 92, "x2": 368, "y2": 150, "tone": "blue"}, {"id": "p2", "type": "arrow", "x": 376, "y": 196, "x2": 376, "y2": 296, "tone": "blue"}], "guess": {"ask": "바깥에서 DB로 바로 접속하면?", "choices": ["닿는다", "길이 없어 못 닿는다"], "answer": ["길이 없어 못 닿는다"]}}, {"title": "바로 들어오기", "note": "안쪽 칸의 표에는 바깥으로 가는 줄이 **없어요**. 그래서 바깥과 연결이 맺어지지 않아요.", "remove": ["p2"], "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "인터넷", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "igw", "type": "box", "x": 130, "y": 58, "w": 220, "h": 34, "label": "인터넷 게이트웨이", "size": 16}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "gray"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "퍼블릭 10.0.1.0/24", "size": 15, "tone": "gray"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "gray"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "프라이빗 10.0.21.0/24", "size": 15, "tone": "gray"}, {"id": "pr", "type": "text", "x": 36, "y": 248, "label": "0.0.0.0/0 → 인터넷 게이트웨이", "size": 15, "tone": "blue"}, {"id": "rr", "type": "text", "x": 36, "y": 394, "label": "0.0.0.0/0 → 없음", "size": 15, "tone": "red"}, {"id": "lb", "type": "box", "x": 308, "y": 154, "w": 136, "h": 42, "label": "로드 밸런서", "size": 16}, {"id": "app", "type": "box", "x": 308, "y": 300, "w": 136, "h": 42, "label": "앱 서버", "size": 16}, {"id": "dbs", "type": "box", "x": 40, "y": 300, "w": 110, "h": 42, "label": "DB", "size": 16}, {"id": "q", "type": "arrow", "x": 304, "y": 321, "x2": 154, "y2": 321, "tone": "gray"}, {"id": "p0", "type": "arrow", "x": 240, "y": 44, "x2": 240, "y2": 56, "tone": "red"}, {"id": "p1", "type": "arrow", "x": 278, "y": 92, "x2": 278, "y2": 284, "tone": "red"}, {"id": "x", "type": "text", "x": 262, "y": 368, "label": "길이 없어요", "tone": "red", "size": 16}], "guess": {"ask": "앱 서버가 바깥 결제 회사에 요청을 보내려면?", "choices": ["NAT", "퍼블릭으로 이사", "DB 하나 더"], "answer": ["NAT"]}}, {"title": "나가는 길만", "note": "**NAT**를 바깥 칸에 두고 안쪽 표가 그리로 가게 했어요. 안에서 시작한 연결만 나갔다 돌아와요. 바깥에서는 여전히 못 들어와요.", "remove": ["p0", "x"], "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "인터넷", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "igw", "type": "box", "x": 130, "y": 58, "w": 220, "h": 34, "label": "인터넷 게이트웨이", "size": 16}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "gray"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "퍼블릭 10.0.1.0/24", "size": 15, "tone": "gray"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "gray"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "프라이빗 10.0.21.0/24", "size": 15, "tone": "gray"}, {"id": "pr", "type": "text", "x": 36, "y": 248, "label": "0.0.0.0/0 → 인터넷 게이트웨이", "size": 15, "tone": "blue"}, {"id": "rr", "type": "text", "x": 36, "y": 394, "label": "0.0.0.0/0 → NAT", "size": 15, "tone": "red"}, {"id": "lb", "type": "box", "x": 308, "y": 154, "w": 136, "h": 42, "label": "로드 밸런서", "size": 16}, {"id": "app", "type": "box", "x": 308, "y": 300, "w": 136, "h": 42, "label": "앱 서버", "size": 16}, {"id": "dbs", "type": "box", "x": 40, "y": 300, "w": 110, "h": 42, "label": "DB", "size": 16}, {"id": "q", "type": "arrow", "x": 304, "y": 321, "x2": 154, "y2": 321, "tone": "gray"}, {"id": "nat", "type": "box", "x": 180, "y": 154, "w": 104, "h": 42, "label": "NAT", "size": 16, "tone": "red"}, {"id": "p1", "type": "arrow", "x": 340, "y": 298, "x2": 268, "y2": 200, "tone": "red"}, {"id": "p2", "type": "arrow", "x": 232, "y": 152, "x2": 232, "y2": 96, "tone": "red"}, {"id": "p3", "type": "arrow", "x": 240, "y": 56, "x2": 240, "y2": 46, "tone": "red"}]}]}
```
:::

실제로는 AZ마다 이 두 칸을 똑같이 만들어서, 칸이 네 개(AZ 두 개 × 퍼블릭·프라이빗)인 모양이 흔해요.

칸을 가르는 건 이름이 아니라 **라우팅 표**예요. 안쪽 칸의 표에는 두 줄이 있어요. 받는 주소가 두 줄에 다 맞으면, 더 좁은 묶음(슬래시 뒤 숫자가 큰 쪽)이 이겨요. 직접 해 볼게요.

```python
import ipaddress
routes = {"10.0.0.0/16": "VPC 안", "0.0.0.0/0": "NAT 게이트웨이"}   # 안쪽 칸의 라우팅 표

def where(ip):
    hits = [n for n in map(ipaddress.ip_network, routes) if ipaddress.ip_address(ip) in n]
    return routes[str(max(hits, key=lambda n: n.prefixlen))]          # 더 좁은 묶음이 이겨요

for ip in ("10.0.21.7", "198.51.100.20"):
    print(ip, "→", where(ip))
```

실행 결과

```text
10.0.21.7 → VPC 안
198.51.100.20 → NAT 게이트웨이
```

`0.0.0.0/0`은 "그 밖의 모든 주소"라는 뜻이에요. 이 줄이 인터넷 게이트웨이를 가리키면 퍼블릭, NAT를 가리키거나 아예 없으면 프라이빗이에요.

## 이럴 땐 조심해요

- **이름만 "private"인 칸이 있어요.** 이름은 메모일 뿐이에요. 라우팅 표에 인터넷 게이트웨이로 가는 줄이 있으면 그 칸은 퍼블릭이에요.
- **길과 문은 따로예요.** 라우팅 표가 길을 열어도 [보안 그룹](/wiki/infra/security-group-ip)이 막으면 못 닿아요. 연결이 안 될 때는 둘 다 봐요.
- **주소 범위는 넉넉히 잡아요.** AWS는 칸마다 주소 다섯 개를 미리 떼어 써요. `/24` 칸은 256개 가운데 251개를 쓸 수 있어요.
- **다른 네트워크와 겹치지 않게 해요.** 회사 네트워크도 `10.0.0.0/16`이면 나중에 둘을 이을 때 어느 쪽 주소인지 알 수 없어요.
- **NAT 게이트웨이는 켜 두는 시간과 지나간 양만큼 값이 나와요.** 안쪽 서버가 바깥에 나갈 일이 없으면 없어도 돼요.

## 스스로 확인해 봐요

::: check
퍼블릭 서브넷과 프라이빗 서브넷을 실제로 가르는 건 무엇인가요?

라우팅 표예요. 인터넷 게이트웨이로 바로 가는 길이 있으면 퍼블릭, 없으면 프라이빗이에요.
:::

::: check
안쪽 칸의 앱 서버가 바깥의 결제 회사에 요청을 보내야 해요. 바깥에서는 앱 서버로 못 들어오게 하면서요. 무엇을 쓰나요?

NAT 게이트웨이를 퍼블릭 칸에 두고, 안쪽 칸의 라우팅 표에서 `0.0.0.0/0`이 NAT를 가리키게 해요. 안에서 시작한 연결만 나갔다 돌아와요.
:::
