---
{
  "title": "도메인을 사서 사이트에 잇기까지",
  "titleEn": "Registrar · Name Server · Hosting",
  "summary": "이름을 산 곳, 주소를 적는 곳, 서버가 있는 곳은 서로 다를 수 있어요. 네임서버가 이 셋을 이어요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["domain","dns","registrar","nameserver","hosting"],
  "links": [
    {"to":"cs/dns","kind":"builds_on","reason":"손님의 질문이 루트, com, example 서버로 내려가는 순서를 알면, 네임서버를 바꾼다는 것이 com 서버가 가리키는 곳을 바꾸는 일임이 보여요."},
    {"to":"infra/dns-records","kind":"then","reason":"네임서버를 정했으면 그 회사의 화면에서 A, CNAME, MX 같은 레코드를 적어야 이름이 서버에 닿아요."},
    {"to":"infra/cloudflare","kind":"then","reason":"Cloudflare를 쓰려면 보통 네임서버를 Cloudflare 것으로 바꿔요. 그래야 그 회사가 이름에 대한 답을 정할 수 있어요."}
  ],
  "sources": [
    {"title":"What is Amazon Route 53?","url":"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"How domain registration works","url":"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-domain-registration.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Making Route 53 the DNS service for a domain that's in use","url":"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/migrate-dns-domain-in-use.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Set up a primary zone (Full setup)","url":"https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Cloudflare Registrar","url":"https://developers.cloudflare.com/registrar/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Working with domains","url":"https://vercel.com/docs/domains/working-with-domains","publisher":"Vercel","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

도메인은 A 회사에서 샀고, 사이트는 Vercel에 올렸고, 누군가는 Cloudflare를 쓰라고 해요. 그러면 주소는 어느 화면에서 바꿔야 할까요?

여기서 헷갈리는 건 당연해요. **한 이름을 쓰는 데 서로 다른 일 세 가지**가 필요하고, 그 일을 한 회사가 다 할 수도, 세 회사가 나눠 할 수도 있거든요. 어느 일이 어디에 있는지만 알면 고칠 화면이 정해져요.

## 이름부터 알고 가요

- **레지스트리(registry)**: `.com`처럼 끝 이름 하나를 통째로 관리하는 곳이에요. 어떤 이름을 어느 네임서버가 맡는지 적힌 장부를 갖고 있어요.
- **등록 대행자(registrar)**: 레지스트리에 내 이름을 올려 주는 판매처예요. 도메인을 "산 곳"이 여기예요. 사실은 정해진 기간만큼 빌리는 거라 때가 되면 갱신해요.
- **네임서버(name server, NS)**: 내 이름에 대한 질문에 답하는 서버예요. **레코드를 적는 화면은 네임서버를 가진 회사에 있어요.**
- **호스팅(hosting)**: 사이트가 실제로 돌아가는 서버를 빌려주는 일이에요.

비유하면 가게를 여는 일과 비슷해요. 상호를 등록하는 곳(등록 대행자), 전화번호부에 번호를 싣는 곳(네임서버), 실제 가게 건물(호스팅)은 서로 다른 곳이에요.

## 한 칸씩 따라가 봐요

가상의 빵집이 `example.com`을 쓰는 과정이에요. `ns.dns-a.example`과 `ns.dns-b.example`은 지어낸 네임서버 이름이에요.

::: sketch
```json
{"kind": "frames", "caption": "이름을 산 곳, 답하는 곳, 서버가 있는 곳은 서로 달라요", "width": 480, "height": 440, "frames": [{"title": "이름 사기", "note": "**등록 대행자**에게 `example.com`을 샀어요. 대행자가 레지스트리의 장부에 올려 줘요. 아직 누가 답할지는 비어 있어요.", "add": [{"id": "rg", "type": "box", "x": 14, "y": 12, "w": 180, "h": 66, "tone": "red"}, {"id": "rgt", "type": "text", "x": 59, "y": 32, "label": "등록 대행자", "size": 17, "tone": "red"}, {"id": "rgs", "type": "text", "x": 62, "y": 58, "label": "이름을 산 곳", "size": 15, "tone": "gray"}, {"id": "ry", "type": "box", "x": 236, "y": 12, "w": 230, "h": 66}, {"id": "ryt", "type": "text", "x": 289, "y": 32, "label": ".com 레지스트리", "size": 17}, {"id": "rys", "type": "text", "x": 311, "y": 58, "label": "(아직 없음)", "size": 15, "tone": "gray"}, {"id": "up", "type": "arrow", "x": 196, "y": 45, "x2": 232, "y2": 45, "tone": "red"}], "guess": {"ask": "다음에 정할 것은?", "choices": ["누가 답할지(네임서버)", "서버 색깔", "검색 순위"], "answer": ["누가 답할지(네임서버)"]}}, {"title": "네임서버 정하기", "note": "DNS 회사 A의 **네임서버**를 적었어요. 이제 이 이름에 대한 질문은 모두 A 회사로 가요.", "add": [{"id": "rg", "type": "box", "x": 14, "y": 12, "w": 180, "h": 66}, {"id": "rgt", "type": "text", "x": 59, "y": 32, "label": "등록 대행자", "size": 17}, {"id": "rgs", "type": "text", "x": 62, "y": 58, "label": "이름을 산 곳", "size": 15, "tone": "gray"}, {"id": "ry", "type": "box", "x": 236, "y": 12, "w": 230, "h": 66, "tone": "red"}, {"id": "ryt", "type": "text", "x": 289, "y": 32, "label": ".com 레지스트리", "size": 17, "tone": "red"}, {"id": "rys", "type": "text", "x": 281, "y": 58, "label": "example.com → dns-a", "size": 15, "tone": "red"}, {"id": "up", "type": "arrow", "x": 196, "y": 45, "x2": 232, "y2": 45, "tone": "red"}, {"id": "da", "type": "box", "x": 14, "y": 132, "w": 216, "h": 92}, {"id": "dta", "type": "text", "x": 79, "y": 154, "label": "DNS 회사 A", "size": 17}, {"id": "dna", "type": "text", "x": 63, "y": 178, "label": "ns.dns-a.example", "size": 15, "tone": "gray"}, {"id": "dra", "type": "text", "x": 80, "y": 204, "label": "레코드 없음", "size": 16, "tone": "gray"}, {"id": "ns", "type": "arrow", "x": 300, "y": 80, "x2": 160, "y2": 128, "tone": "red"}]}, {"title": "레코드 적기", "note": "A 회사 화면에서 'example.com의 주소는 192.0.2.10'이라는 **레코드**를 적었어요. 서버는 또 다른 곳에 있어요.", "remove": ["up"], "add": [{"id": "rg", "type": "box", "x": 14, "y": 12, "w": 180, "h": 66}, {"id": "rgt", "type": "text", "x": 59, "y": 32, "label": "등록 대행자", "size": 17}, {"id": "rgs", "type": "text", "x": 62, "y": 58, "label": "이름을 산 곳", "size": 15, "tone": "gray"}, {"id": "ry", "type": "box", "x": 236, "y": 12, "w": 230, "h": 66}, {"id": "ryt", "type": "text", "x": 289, "y": 32, "label": ".com 레지스트리", "size": 17}, {"id": "rys", "type": "text", "x": 281, "y": 58, "label": "example.com → dns-a", "size": 15, "tone": "blue"}, {"id": "da", "type": "box", "x": 14, "y": 132, "w": 216, "h": 92, "tone": "red"}, {"id": "dta", "type": "text", "x": 79, "y": 154, "label": "DNS 회사 A", "size": 17, "tone": "red"}, {"id": "dna", "type": "text", "x": 63, "y": 178, "label": "ns.dns-a.example", "size": 15, "tone": "gray"}, {"id": "dra", "type": "text", "x": 78, "y": 204, "label": "A 192.0.2.10", "size": 16, "tone": "red"}, {"id": "ns", "type": "arrow", "x": 300, "y": 80, "x2": 160, "y2": 128, "tone": "blue"}, {"id": "srv", "type": "box", "x": 290, "y": 268, "w": 176, "h": 46, "label": "서버", "size": 16}, {"id": "sip", "type": "text", "x": 300, "y": 328, "label": "192.0.2.10", "size": 15, "tone": "gray"}]}, {"title": "손님이 찾아와요", "note": "장부 → 네임서버 → 레코드 순서로 물어서 서버에 닿았어요. ==세 곳이 이어져야== 사이트가 열려요.", "add": [{"id": "rg", "type": "box", "x": 14, "y": 12, "w": 180, "h": 66}, {"id": "rgt", "type": "text", "x": 59, "y": 32, "label": "등록 대행자", "size": 17}, {"id": "rgs", "type": "text", "x": 62, "y": 58, "label": "이름을 산 곳", "size": 15, "tone": "gray"}, {"id": "ry", "type": "box", "x": 236, "y": 12, "w": 230, "h": 66}, {"id": "ryt", "type": "text", "x": 289, "y": 32, "label": ".com 레지스트리", "size": 17}, {"id": "rys", "type": "text", "x": 281, "y": 58, "label": "example.com → dns-a", "size": 15, "tone": "blue"}, {"id": "da", "type": "box", "x": 14, "y": 132, "w": 216, "h": 92}, {"id": "dta", "type": "text", "x": 79, "y": 154, "label": "DNS 회사 A", "size": 17}, {"id": "dna", "type": "text", "x": 63, "y": 178, "label": "ns.dns-a.example", "size": 15, "tone": "gray"}, {"id": "dra", "type": "text", "x": 78, "y": 204, "label": "A 192.0.2.10", "size": 16, "tone": "blue"}, {"id": "ns", "type": "arrow", "x": 300, "y": 80, "x2": 160, "y2": 128, "tone": "blue"}, {"id": "srv", "type": "box", "x": 290, "y": 268, "w": 176, "h": 46, "label": "서버", "size": 16}, {"id": "sip", "type": "text", "x": 300, "y": 328, "label": "192.0.2.10", "size": 15, "tone": "gray"}, {"id": "vis", "type": "box", "x": 14, "y": 268, "w": 150, "h": 46, "label": "손님", "size": 16, "tone": "blue"}, {"id": "q0", "type": "text", "x": 14, "y": 356, "label": "1  .com에 물어요: A 회사가 알아요", "size": 16, "tone": "blue"}, {"id": "q1", "type": "text", "x": 14, "y": 382, "label": "2  A 회사에 물어요: 192.0.2.10", "size": 16, "tone": "blue"}, {"id": "q2", "type": "text", "x": 14, "y": 408, "label": "3  그 서버로 가요", "size": 16, "tone": "blue"}], "guess": {"ask": "B 회사로 네임서버를 바꾸고, 새 주소를 A 회사 화면에 적었어요. 손님은?", "choices": ["새 서버로 간다", "못 찾는다"], "answer": ["못 찾는다"]}}, {"title": "엉뚱한 화면", "note": "장부는 이제 B 회사를 가리켜요. **A 회사에 뭘 적어도 아무도 안 물어요**. B 회사에는 레코드가 없어서 손님은 못 찾아요.", "remove": ["q2"], "add": [{"id": "rg", "type": "box", "x": 14, "y": 12, "w": 180, "h": 66}, {"id": "rgt", "type": "text", "x": 59, "y": 32, "label": "등록 대행자", "size": 17}, {"id": "rgs", "type": "text", "x": 62, "y": 58, "label": "이름을 산 곳", "size": 15, "tone": "gray"}, {"id": "ry", "type": "box", "x": 236, "y": 12, "w": 230, "h": 66}, {"id": "ryt", "type": "text", "x": 289, "y": 32, "label": ".com 레지스트리", "size": 17}, {"id": "rys", "type": "text", "x": 281, "y": 58, "label": "example.com → dns-b", "size": 15, "tone": "blue"}, {"id": "da", "type": "box", "x": 14, "y": 132, "w": 216, "h": 92, "tone": "gray"}, {"id": "dta", "type": "text", "x": 79, "y": 154, "label": "DNS 회사 A", "size": 17, "tone": "gray"}, {"id": "dna", "type": "text", "x": 63, "y": 178, "label": "ns.dns-a.example", "size": 15, "tone": "gray"}, {"id": "dra", "type": "text", "x": 74, "y": 204, "label": "A 203.0.113.9", "size": 16, "tone": "gray"}, {"id": "db", "type": "box", "x": 250, "y": 132, "w": 216, "h": 92, "tone": "red"}, {"id": "dtb", "type": "text", "x": 315, "y": 154, "label": "DNS 회사 B", "size": 17, "tone": "red"}, {"id": "dnb", "type": "text", "x": 299, "y": 178, "label": "ns.dns-b.example", "size": 15, "tone": "gray"}, {"id": "drb", "type": "text", "x": 316, "y": 204, "label": "레코드 없음", "size": 16, "tone": "red"}, {"id": "ns", "type": "arrow", "x": 351, "y": 80, "x2": 358, "y2": 128, "tone": "blue"}, {"id": "srv", "type": "box", "x": 290, "y": 268, "w": 176, "h": 46, "label": "새 서버", "size": 16}, {"id": "sip", "type": "text", "x": 300, "y": 328, "label": "203.0.113.9", "size": 15, "tone": "gray"}, {"id": "vis", "type": "box", "x": 14, "y": 268, "w": 150, "h": 46, "label": "손님", "size": 16, "tone": "blue"}, {"id": "q0", "type": "text", "x": 14, "y": 356, "label": "1  .com에 물어요: B 회사가 알아요", "size": 16, "tone": "blue"}, {"id": "q1", "type": "text", "x": 14, "y": 382, "label": "2  B 회사에 물어요: 그런 레코드 없음", "size": 16, "tone": "red"}], "guess": {"ask": "어디를 고치면 될까요?", "choices": ["A 회사 레코드", "B 회사 레코드", "서버 재시작"], "answer": ["B 회사 레코드"]}}, {"title": "답하는 곳에 적기", "note": "레코드를 **지금 네임서버를 가진 B 회사**에 적었어요. 이제 닿아요. 순서를 바꿔, 옮기기 전에 먼저 적어 두면 끊기지도 않아요.", "add": [{"id": "rg", "type": "box", "x": 14, "y": 12, "w": 180, "h": 66}, {"id": "rgt", "type": "text", "x": 59, "y": 32, "label": "등록 대행자", "size": 17}, {"id": "rgs", "type": "text", "x": 62, "y": 58, "label": "이름을 산 곳", "size": 15, "tone": "gray"}, {"id": "ry", "type": "box", "x": 236, "y": 12, "w": 230, "h": 66}, {"id": "ryt", "type": "text", "x": 289, "y": 32, "label": ".com 레지스트리", "size": 17}, {"id": "rys", "type": "text", "x": 281, "y": 58, "label": "example.com → dns-b", "size": 15, "tone": "blue"}, {"id": "da", "type": "box", "x": 14, "y": 132, "w": 216, "h": 92, "tone": "gray"}, {"id": "dta", "type": "text", "x": 79, "y": 154, "label": "DNS 회사 A", "size": 17, "tone": "gray"}, {"id": "dna", "type": "text", "x": 63, "y": 178, "label": "ns.dns-a.example", "size": 15, "tone": "gray"}, {"id": "dra", "type": "text", "x": 74, "y": 204, "label": "A 203.0.113.9", "size": 16, "tone": "gray"}, {"id": "db", "type": "box", "x": 250, "y": 132, "w": 216, "h": 92, "tone": "red"}, {"id": "dtb", "type": "text", "x": 315, "y": 154, "label": "DNS 회사 B", "size": 17, "tone": "red"}, {"id": "dnb", "type": "text", "x": 299, "y": 178, "label": "ns.dns-b.example", "size": 15, "tone": "gray"}, {"id": "drb", "type": "text", "x": 310, "y": 204, "label": "A 203.0.113.9", "size": 16, "tone": "red"}, {"id": "ns", "type": "arrow", "x": 351, "y": 80, "x2": 358, "y2": 128, "tone": "blue"}, {"id": "srv", "type": "box", "x": 290, "y": 268, "w": 176, "h": 46, "label": "새 서버", "size": 16}, {"id": "sip", "type": "text", "x": 300, "y": 328, "label": "203.0.113.9", "size": 15, "tone": "gray"}, {"id": "vis", "type": "box", "x": 14, "y": 268, "w": 150, "h": 46, "label": "손님", "size": 16, "tone": "blue"}, {"id": "q0", "type": "text", "x": 14, "y": 356, "label": "1  .com에 물어요: B 회사가 알아요", "size": 16, "tone": "blue"}, {"id": "q1", "type": "text", "x": 14, "y": 382, "label": "2  B 회사에 물어요: 203.0.113.9", "size": 16, "tone": "blue"}, {"id": "q2", "type": "text", "x": 14, "y": 408, "label": "3  새 서버로 가요", "size": 16, "tone": "blue"}]}]}
```
:::

문제가 생기면 이 순서로 보면 돼요. **이름이 살아 있나(등록) → 누가 답하나(네임서버) → 뭐라고 답하나(레코드) → 그 서버가 살아 있나(호스팅).**

잘 알려진 이름들이 어느 일을 하는지 적어 봤어요.

| | 도메인 등록 | 네임서버(DNS) | 사이트 앞단(프록시) | 서버·호스팅 |
| --- | --- | --- | --- | --- |
| Route 53 (AWS) | ○ | ○ | 다른 AWS 서비스가 해요 | 다른 AWS 서비스가 해요 |
| Cloudflare | ○ | ○ | ○ | 일부 해요 |
| Vercel | ○ | ○ | 배포한 사이트에 포함 | ○ |

그래서 "Route 53을 쓸까, Cloudflare를 쓸까"는 네임서버 칸에서 고르는 질문이에요. 서버를 옮기는 이야기가 아니에요.

## 이럴 땐 조심해요

- **옛 화면에서 레코드를 고쳐요.** 네임서버를 B 회사로 바꿨는데 A 회사 화면에서 고치면 아무 일도 안 일어나요. 지금 네임서버가 어디인지부터 확인해요. 터미널에서는 `dig NS example.com`으로 볼 수 있어요.
- **네임서버를 바꾸기 전에 레코드를 먼저 옮겨요.** 웹 주소만 옮기고 메일용 MX 레코드를 빠뜨리면 메일이 안 와요. 새 회사에 전부 똑같이 적어 두고 나서 바꿔요.
- **DNSSEC을 켜 뒀다면 먼저 꺼요.** 답에 서명을 붙이는 기능인데, 켜 둔 채 네임서버를 바꾸면 이름이 통째로 안 열릴 수 있어요. Cloudflare 문서도 옮기기 전에 끄라고 해요.
- **바꾼 게 바로 안 보여요.** 네임서버 기록의 TTL은 보통 이틀(172800초)이에요. 옛 네임서버의 레코드도 그동안 지우지 말고 둬요.
- **만료가 가장 허무한 사고예요.** 이름이 만료되면 서버가 멀쩡해도 사이트와 메일이 함께 멈춰요. 자동 갱신과 결제 카드를 확인해요.

## 스스로 확인해 봐요

::: check
도메인은 A 회사에서 샀고 네임서버는 Cloudflare예요. 서버 주소가 바뀌었어요. 어디서 고칠까요?

Cloudflare 화면이에요. 레코드는 네임서버를 가진 곳에 적어요. A 회사에서 하는 일은 갱신과 네임서버 지정이에요.
:::

::: check
도메인을 다른 등록 대행자로 옮기면 사이트가 멈출까요?

이름표를 산 곳만 바뀌고 네임서버를 그대로 두면 답하는 곳이 같아서 사이트는 그대로예요. 다만 지금 쓰는 네임서버가 옛 등록 대행자의 것이라면, 네임서버부터 옮겨 두어야 해요.
:::
