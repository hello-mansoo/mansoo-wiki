---
{
  "title": "Cloudflare는 무엇을 해 주나요",
  "titleEn": "Cloudflare · DNS and Proxy",
  "summary": "이름에 답하는 DNS와, 손님과 서버 사이에 서는 프록시예요. 주황 구름을 켜면 요청이 Cloudflare를 거쳐요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cloudflare","cdn","proxy","dns","waf"],
  "links": [
    {"to":"cs/cache-cdn","kind":"builds_on","reason":"손님 가까운 곳에서 파일 사본을 주는 일이 CDN이에요. 언제 사본을 쓰고 언제 원본에 묻는지는 HTTP 캐시 규칙을 그대로 따라요."},
    {"to":"cs/https-tls","kind":"related","reason":"프록시를 켜면 암호화 구간이 둘로 나뉘어요. 손님과 Cloudflare 사이, Cloudflare와 원본 사이에 인증서가 각각 필요해요."},
    {"to":"cs/gateway-proxy-bff-sdk","kind":"related","reason":"Cloudflare의 프록시는 서버 앞에 서서 요청을 대신 받는 리버스 프록시의 대표적인 예예요."},
    {"to":"infra/security-group-ip","kind":"applies","reason":"원본의 방화벽에서 Cloudflare의 주소만 들여야 공격자가 프록시를 건너뛰고 서버로 바로 오는 길이 막혀요."}
  ],
  "sources": [
    {"title":"How Cloudflare works","url":"https://developers.cloudflare.com/fundamentals/concepts/how-cloudflare-works/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Proxy status","url":"https://developers.cloudflare.com/dns/proxy-status/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Default cache behavior","url":"https://developers.cloudflare.com/cache/concepts/default-cache-behavior/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"SSL/TLS encryption modes","url":"https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Cloudflare IP addresses","url":"https://developers.cloudflare.com/fundamentals/concepts/cloudflare-ip-addresses/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Cloudflare Tunnel","url":"https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Network ports","url":"https://developers.cloudflare.com/fundamentals/reference/network-ports/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Cloudflare HTTP headers (CF-Connecting-IP)","url":"https://developers.cloudflare.com/fundamentals/reference/http-headers/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Cloudflare Web Application Firewall","url":"https://developers.cloudflare.com/waf/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

"도메인은 Cloudflare에 연결하세요", "Cloudflare로 막으세요", "Cloudflare 캐시 지워 보세요". 같은 이름인데 할 때마다 하는 일이 달라 보여요. 도대체 뭐 하는 곳일까요?

Cloudflare는 한 가지 물건이 아니라 **여러 일을 묶어 파는 회사**예요. 그래도 중심은 두 가지뿐이에요. 하나는 이름에 답해 주는 **DNS**, 다른 하나는 손님과 내 서버 사이에 서서 요청을 대신 받는 **프록시**예요. 캐시, 공격 막기, HTTPS는 모두 "사이에 서 있으니까" 할 수 있는 일이에요.

## 이름부터 알고 가요

- **리버스 프록시(reverse proxy)**: 서버 앞에 서서 요청을 대신 받고, 필요할 때만 서버에 넘기는 중간 서버예요.
- **원본 서버(origin)**: 진짜 답을 만드는 내 서버예요.
- **엣지(edge)**: 손님과 가까운 곳에 있는 Cloudflare의 데이터센터예요.
- **애니캐스트(anycast)**: 같은 IP 주소를 여러 데이터센터에서 함께 쓰는 방식이에요. 손님은 보통 가까운 곳에 닿아요.
- **프록시 켜기(proxied, 주황 구름)와 DNS만(DNS only, 회색 구름)**: 레코드마다 고르는 스위치예요. 켜면 요청이 Cloudflare를 지나가고, 끄면 Cloudflare는 주소만 알려 줘요.
- **WAF(Web Application Firewall)**: 요청의 내용을 규칙으로 살펴 나쁜 요청을 거르는 방화벽이에요.
- **DDoS**: 엄청난 양의 요청을 한꺼번에 보내 서비스를 못 쓰게 하는 공격이에요.

비유하면 건물의 안내 데스크예요. DNS만 쓰면 전화로 "그 가게는 3층이에요"라고 알려 주는 것까지 해요. 프록시를 켜면 손님은 데스크까지만 와요. 전단지는 데스크에서 바로 주고, 수상한 사람은 돌려보내고, 꼭 필요한 일만 3층에 전해요.

## 처음엔 이렇게 생겼어요

가상의 빵집 `example.com`의 원본 서버는 192.0.2.10이에요. 네임서버는 이미 Cloudflare로 바꿨어요. A 레코드는 하나이고, 구름은 아직 **회색(DNS만)**이에요. 그림에서 Cloudflare의 주소는 203.0.113.80이라고 할게요. 둘 다 문서 예시용 주소예요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "회색이면 주소만 알려 주고, 주황이면 사이에 서서 받아요", "width": 480, "height": 430, "frames": [{"title": "회색: DNS만", "note": "이름을 물으면 **내 서버 주소**(192.0.2.10)를 알려 줘요. 요청은 Cloudflare를 지나가지 않고 바로 원본으로 가요.", "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "손님", "size": 17}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 192.0.2.10", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112, "tone": "gray"}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "회색 구름: DNS만", "size": 15, "tone": "gray", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "원본 서버", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "req", "type": "text", "x": 64, "y": 104, "label": "GET /logo.png", "size": 16}, {"id": "p1", "type": "arrow", "x": 50, "y": 56, "x2": 50, "y2": 362, "tone": "blue"}], "guess": {"ask": "주황 구름을 켜면 이름의 답은 어떻게 바뀔까요?", "choices": ["그대로 원본 주소", "Cloudflare의 주소"], "answer": ["Cloudflare의 주소"]}}, {"title": "주황: 사이에 서기", "note": "이제 이름을 물으면 **Cloudflare의 주소**로 답해요. 그래서 요청이 먼저 이리로 와요. 처음 온 그림은 원본에서 받아 오면서 ==사본을 남겨요==.", "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "손님", "size": 17}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "red"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "주황 구름: 프록시", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "원본 서버", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png 사본", "size": 15, "tone": "red"}, {"id": "req", "type": "text", "x": 176, "y": 104, "label": "GET /logo.png", "size": 16}, {"id": "p1", "type": "arrow", "x": 110, "y": 56, "x2": 190, "y2": 146, "tone": "blue"}, {"id": "back", "type": "text", "x": 124, "y": 226, "label": "원본에 물어봐요", "size": 16, "tone": "blue"}, {"id": "p2", "type": "arrow", "x": 190, "y": 264, "x2": 130, "y2": 362, "tone": "blue"}], "guess": {"ask": "다음 손님이 같은 그림을 달라고 하면 어디까지 갈까요?", "choices": ["Cloudflare까지", "원본까지"], "answer": ["Cloudflare까지"]}}, {"title": "사본으로 답하기", "note": "가까운 데이터센터가 **사본으로 바로** 답했어요. 원본은 이 손님이 온 줄도 몰라요. 이게 CDN이에요.", "remove": ["p2"], "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "손님", "size": 17}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "주황 구름: 프록시", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "원본 서버", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png 사본", "size": 15, "tone": "red"}, {"id": "req", "type": "text", "x": 176, "y": 104, "label": "GET /logo.png", "size": 16}, {"id": "p1", "type": "arrow", "x": 110, "y": 56, "x2": 190, "y2": 146, "tone": "blue"}, {"id": "back", "type": "text", "x": 124, "y": 226, "label": "여기서 바로 답", "size": 16, "tone": "blue"}], "guess": {"ask": "이번엔 첫 화면(HTML)이에요. 기본 설정이라면 어디까지 갈까요?", "choices": ["Cloudflare까지", "원본까지"], "answer": ["원본까지"]}}, {"title": "HTML은 원본까지", "note": "HTML은 사람마다 다를 수 있어서 **기본으로는 사본을 두지 않아요**. 매번 원본에 물어요.", "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "손님", "size": 17}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "주황 구름: 프록시", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "원본 서버", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png 사본", "size": 15}, {"id": "req", "type": "text", "x": 176, "y": 104, "label": "GET /", "size": 16}, {"id": "p1", "type": "arrow", "x": 110, "y": 56, "x2": 190, "y2": 146, "tone": "blue"}, {"id": "back", "type": "text", "x": 124, "y": 226, "label": "원본에 물어봐요", "size": 16, "tone": "blue"}, {"id": "p2", "type": "arrow", "x": 190, "y": 264, "x2": 130, "y2": 362, "tone": "blue"}]}, {"title": "나쁜 요청 막기", "note": "공격은 Cloudflare에서 **걸러져요**. 요청이 아무리 많아도 여러 데이터센터가 나눠 받고, 원본까지는 안 내려와요.", "remove": ["p2"], "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "공격자", "size": 17, "tone": "red"}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "주황 구름: 프록시", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "원본 서버", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png 사본", "size": 15}, {"id": "req", "type": "text", "x": 176, "y": 104, "label": "요청 수백만 개", "size": 16, "tone": "red"}, {"id": "p1", "type": "arrow", "x": 110, "y": 56, "x2": 190, "y2": 146, "tone": "red"}, {"id": "back", "type": "text", "x": 124, "y": 226, "label": "WAF·DDoS 방어: 거절", "size": 16, "tone": "red"}], "guess": {"ask": "공격자가 원본 주소 192.0.2.10을 알고 있다면요?", "choices": ["그래도 막힌다", "돌아서 바로 간다"], "answer": ["돌아서 바로 간다"]}}, {"title": "뒷길 닫기", "note": "주소를 알면 Cloudflare를 **건너뛰고** 올 수 있어요. 그래서 원본의 방화벽은 Cloudflare에서 온 요청만 들이게 해요.", "remove": ["back"], "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "공격자", "size": 17, "tone": "red"}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "주황 구름: 프록시", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "원본 서버", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png 사본", "size": 15}, {"id": "wall", "type": "box", "x": 6, "y": 344, "w": 300, "h": 80, "tone": "blue"}, {"id": "wt", "type": "text", "x": 172, "y": 412, "label": "Cloudflare만 통과", "size": 15, "tone": "blue"}, {"id": "req", "type": "text", "x": 64, "y": 104, "label": "192.0.2.10으로 바로!", "size": 16, "tone": "red"}, {"id": "p1", "type": "arrow", "x": 50, "y": 56, "x2": 50, "y2": 338, "tone": "red"}, {"id": "no", "type": "text", "x": 62, "y": 318, "label": "막힘", "size": 16, "tone": "red"}, {"id": "p2", "type": "arrow", "x": 190, "y": 264, "x2": 130, "y2": 362, "tone": "blue"}]}]}
```
:::

위가 손님, 가운데가 Cloudflare, 아래가 내 서버예요. 왼쪽 끝은 Cloudflare를 지나지 않는 옆길이에요. 화살표가 어느 길로 어디까지 내려가는지 봐요.

기억할 것은 하나예요. **회색이면 Cloudflare는 전화번호부이고, 주황이면 문지기예요.** 캐시도 WAF도 주황일 때만 일해요.

### HTTPS는 두 구간이에요

프록시를 켜면 암호화가 두 번 있어요. 뒷구간을 어떻게 할지 고르는 것이 SSL/TLS 모드예요.

| 모드 | 손님 ↔ Cloudflare | Cloudflare ↔ 원본 | 언제 |
| --- | --- | --- | --- |
| Flexible | HTTPS | **HTTP(암호화 없음)** | 원본에 인증서가 없을 때. 되도록 피해요 |
| Full | HTTPS | HTTPS, 인증서는 확인하지 않아요 | 원본 인증서가 스스로 만든 것일 때 |
| Full (strict) | HTTPS | HTTPS, 인증서도 확인해요 | 이걸 목표로 해요 |

주소창에 자물쇠가 떠도 Flexible이면 뒷구간은 그냥 글자로 지나가요.

## 왜 이렇게 돼요?

1. **DNS를 쥐고 있으니 길을 바꿀 수 있어요.** 이름을 물었을 때 내 서버 대신 자기 주소를 답하면, 손님은 저절로 Cloudflare로 와요. 그래서 네임서버를 바꾸라고 하는 거예요.
2. **사이에 서면 내용을 볼 수 있어요.** 같은 그림을 천 번 달라고 하면 원본에 한 번만 묻고 나머지는 사본으로 답할 수 있어요.
3. **여러 곳에 흩어져 있어 공격을 나눠 받아요.** 엄청난 요청이 와도 세계의 데이터센터가 나눠 맞고, 내 서버까지는 안 내려와요.
4. **내 서버 주소를 숨겨요.** 이름을 물어도 Cloudflare의 주소만 나와요. 주소를 모르면 바로 때리기 어려워요.
5. **대신 모든 요청이 한 회사를 지나가요.** 그 회사가 멈추면 내 서버가 멀쩡해도 사이트가 안 열려요. 편리함과 맞바꾼 약점이에요.

## 이럴 땐 조심해요

- **HTML은 기본으로 캐시하지 않아요.** Cloudflare는 파일 확장자를 보고 그림, CSS, 글꼴 같은 것만 사본을 둬요. HTML과 JSON은 규칙을 따로 만들어야 캐시돼요. 로그인한 화면을 캐시하면 남의 화면이 보일 수 있으니 조심해요.
- **서버가 보는 손님의 주소가 달라져요.** 원본에는 Cloudflare의 IP가 찍혀요. 진짜 손님의 IP는 `CF-Connecting-IP` 헤더에 있어요. 이 헤더는 Cloudflare에서 온 요청일 때만 믿어요.
- **원본 주소를 아는 사람은 돌아서 올 수 있어요.** 원본의 방화벽에서 Cloudflare의 IP만 들이거나, Cloudflare Tunnel을 써요. 터널은 내 서버가 **안에서 밖으로** 연결을 걸어 두는 방식이라 들어오는 문을 아예 안 열어도 돼요.
- **웹이 아닌 건 못 지나가요.** 프록시는 HTTP와 HTTPS용이고 정해진 포트만 받아요. SSH(22번)나 메일용 레코드는 회색으로 둬요. MX와 TXT는 늘 DNS만이에요.
- **자물쇠와 무한 이동.** Flexible인데 원본이 "HTTPS로 오세요"라고 돌려보내면 끝없이 돌아요. 모드를 Full (strict)로 올리면 풀려요.

## 비슷한 것과 견줘 봐요

| | 이름에 답하기(DNS) | 사이에 서기(CDN·프록시) | 서버 돌리기 |
| --- | --- | --- | --- |
| Cloudflare | ○ | ○ | Workers 같은 작은 프로그램 |
| Route 53 | ○ | 하지 않아요 | 하지 않아요 |
| CloudFront (AWS) | 하지 않아요 | ○ | 작은 함수 정도 |
| Vercel | ○ | ○ (올린 사이트에 자동으로) | ○ |

"Route 53과 Cloudflare 중 무엇?"은 DNS끼리만 견주면 둘 다 충분해요. 앞에서 막고 나눠 주는 일까지 원하면 Cloudflare, AWS 안의 자원을 별칭으로 이을 일이 많으면 Route 53이 편해요. Vercel에 올린 사이트는 이미 앞단이 있어서, 그 앞에 프록시를 하나 더 두면 캐시와 원인 찾기가 두 겹이 돼요.

로드 밸런서와도 달라요. 로드 밸런서는 **내 서버들 사이에서** 나눠 주고, Cloudflare는 **세상과 내 서버 사이에서** 거르고 대신 답해요. 둘을 함께 쓰는 곳도 많아요.

## 스스로 확인해 봐요

::: check
주황 구름을 켠 뒤 `dig example.com`을 해 보니 내 서버가 아닌 주소가 나와요. 고장일까요?

아니에요. 프록시를 켜면 Cloudflare가 자기 주소로 답해요. 요청이 먼저 Cloudflare로 오게 하려고 그러는 거예요.
:::

::: check
CSS 파일은 바로 뜨는데 첫 화면(HTML)은 원본이 느리면 같이 느려요. 왜일까요?

Cloudflare는 기본으로 HTML을 캐시하지 않아요. 그래서 HTML 요청은 매번 원본까지 내려가요.
:::

::: check
공격을 막으려고 프록시를 켰는데도 서버로 공격이 바로 들어와요. 무엇을 의심할까요?

원본 주소가 알려졌고 방화벽이 아무나 들이는 상태예요. 예전 DNS 기록이나 회색 구름 레코드에서 주소가 새는 일이 많아요. Cloudflare의 IP만 들이거나 터널을 쓰고, 필요하면 원본 주소를 바꿔요.
:::
