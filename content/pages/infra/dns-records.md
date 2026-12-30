---
{
  "title": "DNS 레코드: A, CNAME, MX, TXT, NS",
  "titleEn": "DNS Record Types",
  "summary": "A는 이름을 숫자 주소로, CNAME은 이름을 다른 이름으로 이어요. MX는 메일, TXT는 증명, NS는 담당을 적어요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["dns","a-record","cname","mx","txt"],
  "links": [
    {"to":"cs/dns","kind":"builds_on","reason":"질문이 네임서버까지 가는 길은 DNS 조회 문서가 다뤄요. 여기서는 그 네임서버의 장부에 무엇을 적는지를 봐요."},
    {"to":"infra/dns-ttl","kind":"then","reason":"레코드마다 TTL이라는 숫자가 하나씩 붙어요. 고친 레코드가 언제부터 보이는지는 그 숫자가 정해요."},
    {"to":"infra/cloudflare","kind":"applies","reason":"Cloudflare의 주황 구름은 A, AAAA, CNAME 레코드마다 켜고 꺼요. MX와 TXT에는 붙일 수 없어요."},
    {"to":"cs/https-tls","kind":"related","reason":"인증서를 받을 때 이 이름이 내 것임을 증명하는 데 TXT나 CNAME 레코드를 써요. 레코드는 이름의 주인만 고칠 수 있기 때문이에요."}
  ],
  "sources": [
    {"title":"RFC 1035 Domain Names: Implementation and Specification, §3.3 Standard RRs","url":"https://www.rfc-editor.org/rfc/rfc1035","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 1034 Domain Names: Concepts and Facilities, §3.6.2 Aliases and canonical names","url":"https://www.rfc-editor.org/rfc/rfc1034","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 3596 DNS Extensions to Support IP Version 6 (AAAA)","url":"https://www.rfc-editor.org/rfc/rfc3596","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 7208 Sender Policy Framework (SPF)","url":"https://www.rfc-editor.org/rfc/rfc7208","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 8659 DNS Certification Authority Authorization (CAA) Resource Record","url":"https://www.rfc-editor.org/rfc/rfc8659","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"Subdomain takeover — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Subdomain_takeover","publisher":"Mozilla","kind":"official","accessed":"2026-12-31"},
    {"title":"Choosing between alias and non-alias records","url":"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"CNAME flattening","url":"https://developers.cloudflare.com/dns/cname-flattening/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"Setting up a custom domain","url":"https://vercel.com/docs/domains/set-up-custom-domain","publisher":"Vercel","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

사이트를 도메인에 이으려는데 안내문이 이래요. "A 레코드에 이 숫자를 넣거나, CNAME에 이 이름을 넣으세요." 둘 중 무엇을 골라야 할까요? 아무거나 고르면 안 되나요?

네임서버의 장부에는 이름마다 여러 종류의 사실을 적을 수 있어요. 웹사이트의 주소, 메일을 받을 곳, 내 이름이라는 증거가 모두 달라요. **레코드의 종류는 "이 이름에 대해 무엇을 묻는 질문인가"예요.** 종류를 알면 안내문이 시키는 대로 따라 적는 데서 벗어나, 왜 그 칸인지 알고 적을 수 있어요.

## 이름부터 알고 가요

- **DNS 레코드(resource record)**: 이름, 종류, 값, TTL로 된 장부 한 줄이에요.
- **A 레코드(Address)**: 이름 → IPv4 주소예요. 예: `example.com` → 192.0.2.10
- **AAAA 레코드**: 이름 → IPv6 주소예요. IPv6 주소가 네 배 길어서 A가 네 개예요. "쿼드 에이"라고 읽어요.
- **CNAME 레코드(Canonical Name)**: 이름 → **다른 이름**이에요. "그 이름의 진짜 이름은 이거니까 거기 가서 물어보세요"라는 뜻이에요.
- **MX 레코드(Mail Exchange)**: 이 도메인의 메일을 받을 서버의 이름이에요. 앞의 숫자가 작을수록 먼저 써요.
- **TXT 레코드**: 자유로운 글이에요. 도메인이 내 것임을 증명하거나, 내 이름으로 메일을 보내도 되는 서버를 적을 때 써요.
- **NS 레코드(Name Server)**: 이 이름을 맡은 네임서버예요.
- **루트 도메인(zone apex)**: `www` 같은 앞말이 없는 맨이름이에요. `example.com`이 그래요. 설정 화면에서는 `@`로 적기도 해요.

비유하면 휴대전화의 연락처예요. A는 "엄마: 010-…"처럼 번호를 직접 적은 것, CNAME은 "담임: 김 선생님 항목을 보세요"처럼 **다른 항목을 가리킨 것**이에요. 김 선생님이 번호를 바꾸면 담임 항목은 손대지 않아도 맞아요.

## 처음엔 이렇게 생겼어요

가상의 빵집이 `example.com`을 샀고, 장부는 비어 있어요. 하고 싶은 일은 네 가지예요.

1. `example.com`과 `www.example.com`으로 우리 서버(192.0.2.10)가 열려요.
2. `shop.example.com`은 다른 회사의 쇼핑몰 서비스(`shops.example.net`)가 열려요.
3. 주문 메일은 메일 회사가 받아요.
4. 남이 우리 이름으로 가짜 메일을 보내지 못하게 해요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "장부를 한 줄씩 채워요. 손님은 A가 나올 때까지 이름을 따라가요", "width": 480, "height": 400, "frames": [{"title": "A: 숫자 주소", "note": "맨이름(`@`)에 우리 서버의 숫자 주소를 적었어요. 물으면 **바로** 답이 나와요.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "이름", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "종류", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "값", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "red"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18, "tone": "red"}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "…", "size": 18, "tone": "mute"}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "…", "size": 18, "tone": "mute"}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "…", "size": 18, "tone": "mute"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "example.com의 주소는?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 320, "label": "example.com", "size": 17, "tone": "ink"}, {"id": "p1", "type": "text", "x": 36, "y": 346, "label": "→ 192.0.2.10", "size": 17, "tone": "blue"}], "guess": {"ask": "www도 같은 서버로 열려면? 나중에 숫자를 한 곳만 고치고 싶어요.", "choices": ["A를 하나 더", "CNAME으로 맨이름을", "MX"], "answer": ["CNAME으로 맨이름을"]}}, {"title": "CNAME: 다른 이름", "note": "`www`는 숫자 대신 **이름**을 가리켜요. 손님은 그 이름으로 다시 물어서 숫자를 얻어요.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "이름", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "종류", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "값", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18, "tone": "red"}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "red"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18, "tone": "red"}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "…", "size": 18, "tone": "mute"}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "…", "size": 18, "tone": "mute"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "www.example.com의 주소는?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 320, "label": "www.example.com", "size": 17, "tone": "ink"}, {"id": "p1", "type": "text", "x": 36, "y": 346, "label": "→ example.com", "size": 17, "tone": "ink"}, {"id": "p2", "type": "text", "x": 58, "y": 372, "label": "→ 192.0.2.10", "size": 17, "tone": "blue"}]}, {"title": "남의 서비스 잇기", "note": "`shop`은 쇼핑몰 회사가 준 이름을 가리켜요. 숫자 주소는 **그 회사의 장부**에 있어요.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "이름", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "종류", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "값", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "shop", "size": 18, "tone": "red"}, {"id": "k2", "type": "text", "x": 110, "y": 134, "label": "CNAME", "size": 18, "tone": "red"}, {"id": "v2", "type": "text", "x": 210, "y": 134, "label": "shops.example.net", "size": 18, "tone": "red"}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "…", "size": 18, "tone": "mute"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "th", "type": "text", "x": 14, "y": 262, "label": "쇼핑몰 회사의 장부: A 198.51.100.7", "size": 16, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "shop.example.com의 주소는?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 320, "label": "shop.example.com", "size": 17, "tone": "ink"}, {"id": "p1", "type": "text", "x": 36, "y": 346, "label": "→ shops.example.net", "size": 17, "tone": "ink"}, {"id": "p2", "type": "text", "x": 58, "y": 372, "label": "→ 198.51.100.7", "size": 17, "tone": "blue"}], "guess": {"ask": "쇼핑몰 회사가 서버를 옮겼어요. 우리 장부에서 고칠 줄은?", "choices": ["0줄", "1줄", "전부"], "answer": ["0줄"]}}, {"title": "저쪽이 이사하면", "note": "저쪽 장부의 숫자가 바뀌었어요. 우리 장부는 **그대로**인데 손님은 새 주소로 가요. ==CNAME을 쓰는 이유==예요.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "이름", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "종류", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "값", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "shop", "size": 18}, {"id": "k2", "type": "text", "x": 110, "y": 134, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v2", "type": "text", "x": 210, "y": 134, "label": "shops.example.net", "size": 18}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "…", "size": 18, "tone": "mute"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "th", "type": "text", "x": 14, "y": 262, "label": "쇼핑몰 회사의 장부: A 203.0.113.9", "size": 16, "tone": "red"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "shop.example.com의 주소는?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 320, "label": "shop.example.com", "size": 17, "tone": "ink"}, {"id": "p1", "type": "text", "x": 36, "y": 346, "label": "→ shops.example.net", "size": 17, "tone": "ink"}, {"id": "p2", "type": "text", "x": 58, "y": 372, "label": "→ 203.0.113.9", "size": 17, "tone": "blue"}], "guess": {"ask": "example.com으로 온 메일은 어디로 갈까요? 어떤 줄이 필요할까요?", "choices": ["A", "MX", "CNAME"], "answer": ["MX"]}}, {"title": "MX: 메일 받는 곳", "note": "웹은 우리 서버, 메일은 메일 회사가 받아요. **종류가 다르면 같은 이름이라도 답이 달라요**.", "remove": ["th", "p1", "p2"], "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "이름", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "종류", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "값", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "shop", "size": 18}, {"id": "k2", "type": "text", "x": 110, "y": 134, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v2", "type": "text", "x": 210, "y": 134, "label": "shops.example.net", "size": 18}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "@", "size": 18, "tone": "red"}, {"id": "k3", "type": "text", "x": 110, "y": 170, "label": "MX", "size": 18, "tone": "red"}, {"id": "v3", "type": "text", "x": 210, "y": 170, "label": "10 mail.example.net", "size": 18, "tone": "red"}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "…", "size": 18, "tone": "mute"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "example.com의 메일은 누가 받나요?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 322, "label": "→ mail.example.net", "size": 17, "tone": "blue"}]}, {"title": "TXT: 공개 메모", "note": "'우리 이름으로 메일을 보내도 되는 곳은 MX에 적은 서버뿐'이라는 글(SPF)이에요. 받는 쪽이 이걸 보고 가짜를 걸러요.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 24, "label": "이름", "size": 15, "tone": "gray"}, {"id": "h2", "type": "text", "x": 110, "y": 24, "label": "종류", "size": 15, "tone": "gray"}, {"id": "h3", "type": "text", "x": 210, "y": 24, "label": "값", "size": 15, "tone": "gray"}, {"id": "hl", "type": "line", "x": 14, "y": 40, "x2": 466, "y2": 40, "tone": "gray"}, {"id": "n0", "type": "text", "x": 20, "y": 62, "label": "@", "size": 18}, {"id": "k0", "type": "text", "x": 110, "y": 62, "label": "A", "size": 18, "tone": "blue"}, {"id": "v0", "type": "text", "x": 210, "y": 62, "label": "192.0.2.10", "size": 18}, {"id": "n1", "type": "text", "x": 20, "y": 98, "label": "www", "size": 18}, {"id": "k1", "type": "text", "x": 110, "y": 98, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 210, "y": 98, "label": "example.com", "size": 18}, {"id": "n2", "type": "text", "x": 20, "y": 134, "label": "shop", "size": 18}, {"id": "k2", "type": "text", "x": 110, "y": 134, "label": "CNAME", "size": 18, "tone": "blue"}, {"id": "v2", "type": "text", "x": 210, "y": 134, "label": "shops.example.net", "size": 18}, {"id": "n3", "type": "text", "x": 20, "y": 170, "label": "@", "size": 18}, {"id": "k3", "type": "text", "x": 110, "y": 170, "label": "MX", "size": 18, "tone": "blue"}, {"id": "v3", "type": "text", "x": 210, "y": 170, "label": "10 mail.example.net", "size": 18}, {"id": "n4", "type": "text", "x": 20, "y": 206, "label": "@", "size": 18, "tone": "red"}, {"id": "k4", "type": "text", "x": 110, "y": 206, "label": "TXT", "size": 18, "tone": "red"}, {"id": "v4", "type": "text", "x": 210, "y": 206, "label": "v=spf1 mx -all", "size": 18, "tone": "red"}, {"id": "bl", "type": "line", "x": 14, "y": 240, "x2": 466, "y2": 240, "tone": "gray"}, {"id": "ask", "type": "text", "x": 14, "y": 292, "label": "example.com으로 메일을 보내도 되는 곳은?", "size": 16, "tone": "gray"}, {"id": "p0", "type": "text", "x": 14, "y": 322, "label": "→ v=spf1 mx -all", "size": 17, "tone": "blue"}]}]}
```
:::

위의 표가 우리 네임서버의 장부이고, 아래의 줄은 손님이 물었을 때 답을 따라가는 길이에요. 빨간 줄이 그 단계에서 새로 적거나 바뀐 곳이에요.

그림의 핵심인 "이름을 따라가기"를 코드로 해 봤어요.

```python
ours = {("example.com", "A"): "192.0.2.10",
        ("www.example.com", "CNAME"): "example.com",
        ("shop.example.com", "CNAME"): "shops.example.net"}
theirs = {("shops.example.net", "A"): "198.51.100.7"}      # 쇼핑몰 회사의 장부

def lookup(name):
    path = [name]
    book = {**ours, **theirs}
    while (name, "A") not in book:                          # A가 없으면 CNAME을 따라가요
        name = book[(name, "CNAME")]
        path.append(name)
    return " → ".join(path + [book[(name, "A")]])

print(lookup("www.example.com"))
print(lookup("shop.example.com"))
theirs[("shops.example.net", "A")] = "203.0.113.9"          # 쇼핑몰 회사가 서버를 옮겼어요
print(lookup("shop.example.com"))
```

실행 결과

```text
www.example.com → example.com → 192.0.2.10
shop.example.com → shops.example.net → 198.51.100.7
shop.example.com → shops.example.net → 203.0.113.9
```

우리 장부는 한 글자도 안 고쳤는데 `shop`이 새 주소로 가요.

## 왜 이렇게 돼요?

1. **내 서버면 A를 써요.** 주소를 내가 정하고 내가 바꾸니까 직접 적으면 돼요.
2. **남의 서버면 CNAME을 써요.** 그쪽 주소는 그쪽이 마음대로 바꿔요. 숫자를 베껴 적으면 바뀌는 날 끊겨요. 이름을 적어 두면 바뀐 주소를 따라가요.
3. **그런데 CNAME이 있는 이름에는 다른 레코드를 함께 둘 수 없어요.** "진짜 이름은 저쪽"이라고 했으니 메일도 증명도 저쪽에 물어야 앞뒤가 맞거든요(RFC 1034).
4. **그래서 맨이름에는 CNAME을 못 써요.** `example.com`에는 NS 레코드가 꼭 있어야 하니 3번과 부딪혀요. 안내문이 "맨이름은 A, `www`는 CNAME"이라고 나눠 적는 이유가 이거예요.
5. **회사들이 우회로를 만들었어요.** Route 53의 별칭(alias) 레코드, Cloudflare의 CNAME 펼치기(CNAME flattening)는 화면에서는 이름을 적게 하고, 답할 때는 그 이름의 IP를 찾아 A로 답해 줘요. 이러면 맨이름에서도 남의 이름을 가리킬 수 있어요.

## 이럴 땐 조심해요

- **CNAME 값에 `https://`나 경로를 적지 마요.** CNAME은 이름만 이어요. `example.com/shop`처럼 경로로 보내는 건 웹 서버의 리디렉션이 할 일이에요.
- **CNAME으로 가리킨다고 저쪽이 받아 주는 건 아니에요.** 저쪽 서비스에도 "`shop.example.com`은 우리 손님"이라고 등록해야 해요. 안 하면 인증서 오류나 "없는 사이트"가 나와요.
- **안 쓰는 CNAME은 지워요.** 쇼핑몰 서비스를 해지했는데 CNAME이 남으면, 다른 사람이 그 자리를 차지해 내 이름으로 페이지를 띄울 수 있어요.
- **메일을 잊지 마요.** 웹만 옮긴다고 네임서버를 통째로 바꿨다가 MX와 TXT를 빠뜨리는 일이 흔해요.
- **TXT에 비밀을 적지 마요.** DNS는 누구나 물어볼 수 있는 공개 장부예요.

## 비슷한 것과 견줘 봐요

| 하고 싶은 일 | 레코드 | 값의 모양 |
| --- | --- | --- |
| 이름으로 내 서버 열기 | A (IPv6는 AAAA) | 숫자 주소 |
| 이름으로 남의 서비스 열기 | CNAME | 이름 |
| 맨이름으로 남의 서비스 열기 | 별칭·CNAME 펼치기, 없으면 A | 이름 또는 숫자 주소 |
| 이 도메인으로 온 메일 받기 | MX | 우선순위 숫자 + 메일 서버 이름 |
| 내 도메인임을 증명하기 | TXT | 시키는 글 |
| 내 이름으로 메일을 보내도 되는 곳 알리기 | TXT | `v=spf1`로 시작하는 글(SPF) |
| 이 이름을 맡은 네임서버 알리기 | NS | 네임서버 이름 |
| 인증서를 발급해도 되는 기관 정하기 | CAA | 기관 이름 |

CNAME과 헷갈리는 게 **리디렉션(redirect)**이에요. CNAME은 주소창이 그대로이고 뒤에서 주소만 찾아요. 리디렉션은 웹 서버가 "저기로 가세요"라고 답해서 주소창이 바뀌어요.

## 스스로 확인해 봐요

::: check
`www.example.com`을 배포 서비스에 이으려고 해요. A와 CNAME 중 무엇이 나을까요?

CNAME이에요. 배포 서비스의 서버 주소는 그 회사가 바꿀 수 있어요. 이름을 가리켜 두면 바뀌어도 따라가요.
:::

::: check
`example.com`에 CNAME을 넣으려니 화면이 막아요. 왜일까요?

맨이름에는 NS 레코드가 꼭 있어야 하는데, CNAME이 있는 이름에는 다른 레코드를 둘 수 없어요. A를 쓰거나, 별칭이나 CNAME 펼치기를 해 주는 DNS 회사를 써요.
:::

::: check
안 보고 장부를 써 보세요. 맨이름은 내 서버, `www`는 맨이름, `blog`는 남의 블로그 서비스, 메일은 메일 회사가 받아요.

`@ A 192.0.2.10`, `www CNAME example.com`, `blog CNAME (블로그 서비스가 준 이름)`, `@ MX 10 (메일 회사의 서버 이름)`이에요. 메일 회사가 시키는 TXT도 함께 적으면 완성이에요.
:::
