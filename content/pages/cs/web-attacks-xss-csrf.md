---
{
  "title": "XSS·CSRF와 같은 출처 정책",
  "titleEn": "XSS, CSRF and the Same-Origin Policy",
  "summary": "다른 출처끼리는 서로 못 읽게 막는 규칙과 그 틈을 노리는 XSS·CSRF, 그리고 막는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["security","xss","csrf","cors","web"],
  "links": [
    {"to":"cs/cookie-session-storage","kind":"builds_on","reason":"CSRF는 브라우저가 쿠키를 맞는 요청마다 저절로 싣는 성질을, XSS는 같은 출처의 스크립트가 웹 저장소와 HttpOnly가 아닌 쿠키를 읽는 성질을 노려서, 쿠키·세션·브라우저 저장소를 먼저 알면 두 공격이 왜 되는지 보여요."},
    {"to":"cs/http","kind":"builds_on","reason":"요청이 어디서 왔는지는 Origin 요청 헤더로, 다른 출처에 읽기를 허락하는지는 Access-Control-Allow-Origin 응답 헤더로 오가서, HTTP 헤더를 알면 같은 출처 정책과 CORS의 대화가 읽혀요."},
    {"to":"cs/authn-authz","kind":"builds_on","reason":"CSRF는 이미 로그인한 사람의 인증 결과(세션 쿠키)를 빌려 쓰는 공격이라서, 인증과 인가를 알면 '맞는 쿠키가 왔으니 허락'만으로는 왜 모자란지 보여요."},
    {"to":"cs/login-flow","kind":"then","reason":"로그인 만들기에서 세션 쿠키에 SameSite를 붙이고 폼에 CSRF 토큰을 숨기고 화면 출력을 이스케이프하는 줄은 모두 XSS·CSRF를 막으려고 있어서, 두 공격을 알면 로그인 흐름의 그 줄들이 왜 필요한지 보여요."},
    {"to":"cs/access-refresh-token","kind":"then","reason":"토큰을 localStorage에 두면 XSS 한 번에 읽히고 HttpOnly 쿠키에 두면 CSRF를 따로 막아야 해서, XSS·CSRF를 알아야 액세스 토큰과 리프레시 토큰을 어디에 둘지 고를 수 있어요."}
  ],
  "sources": [
    {"title":"Same-origin policy — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Cross-Origin Resource Sharing (CORS) — MDN Web Docs (simple requests, preflighted requests, credentials)","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Site — MDN Web Docs Glossary","url":"https://developer.mozilla.org/en-US/docs/Glossary/Site","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Set-Cookie header — MDN Web Docs (SameSite)","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Content Security Policy (CSP) — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Element: innerHTML property — Security considerations, MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Cross Site Scripting (XSS) — stored, reflected and DOM based","url":"https://community.owasp.org/attacks/xss","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP Cross Site Scripting Prevention Cheat Sheet","url":"https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP DOM based XSS Prevention Cheat Sheet","url":"https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP Cross-Site Request Forgery Prevention Cheat Sheet","url":"https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"Cookies: HTTP State Management Mechanism (draft-ietf-httpbis-rfc6265bis-22, Internet-Draft) — §4.1.2.7 The SameSite Attribute","url":"https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"html — HyperText Markup Language support (html.escape) and html.parser, Python documentation","url":"https://docs.python.org/3/library/html.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"hmac.compare_digest — Python documentation","url":"https://docs.python.org/3/library/hmac.html#hmac.compare_digest","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

은행 사이트에 로그인해 둔 채 다른 탭에서 낯선 블로그를 열었어요. 그 블로그가 은행 탭의 잔액을 읽을 수 있을까요? 은행에 "송금해 주세요"라는 요청을 보낼 수는 있을까요?

브라우저 하나에는 여러 사이트의 쿠키, 저장소, 열린 페이지가 함께 살아요. 아무 규칙이 없으면 아무 페이지나 다른 사이트의 화면과 데이터를 읽어 가겠죠. **같은 출처 정책**이 그 사이에 선 벽이에요. 그런데 이 벽에는 틈이 둘 있어요. 남의 코드가 벽 **안**에서 도는 경우(XSS), 그리고 벽 너머로 **보내기**는 막지 않는다는 점(CSRF)이에요. 로그인과 결제를 만들 때 쿠키에 SameSite를 붙이고, 폼에 토큰을 숨기고, 화면에 내보내는 글을 이스케이프하는 이유가 모두 여기 있어요.

## 이름부터 알고 가요

- **출처(origin)**: 주소의 스킴(`http`/`https`), 호스트, 포트 세 가지 묶음이에요. 셋이 모두 같아야 같은 출처예요(MDN).
- **같은 출처 정책(Same-Origin Policy, SOP)**: 한 출처에서 온 문서나 스크립트가 다른 출처의 자원과 주고받는 걸 제한하는 브라우저 규칙이에요. MDN은 이렇게 정리해요. 다른 출처로 **보내기**(링크, 리디렉션, 폼 제출)와 **끼워 넣기**(그림, 스크립트 파일, 스타일시트, iframe)는 대개 허용하고, 다른 출처의 응답을 **읽기**는 대개 막아요.
- **사이트(site)**: 스킴과 등록 가능한 도메인(registrable domain)으로 정하는 더 넓은 범위예요. `api.shop.example` 호스트와 `shop.example` 호스트는 출처는 달라도 같은 사이트예요. 쿠키의 `SameSite` 속성이 이 기준을 써요.
- **교차 출처 리소스 공유(Cross-Origin Resource Sharing, CORS)**: 서버가 응답 헤더로 "이 다른 출처에는 내 응답을 읽게 해 줘도 돼요"라고 허락하는 방법이에요. 벽에 서버가 직접 다는 문이에요.
- **사전 요청(preflight request)**: CORS에서 본 요청을 보내기 전에 브라우저가 `OPTIONS` 메서드로 "이런 요청 보내도 돼요?"라고 먼저 묻는 요청이에요.
- **교차 사이트 스크립팅(Cross-Site Scripting, XSS)**: 공격자의 스크립트가 남의 사이트 페이지 안에 끼어들어 그 사이트의 출처로 실행되는 공격이에요. OWASP는 이 스크립트가 그 사이트에서 쓰는 쿠키, 세션 토큰, 다른 민감한 정보에 닿을 수 있고 페이지 내용도 바꿀 수 있다고 해요.
  - **저장형(stored)**: 댓글이나 게시판처럼 서버에 저장된 스크립트가 그걸 보는 사람마다 실행돼요.
  - **반사형(reflected)**: 오류 메시지나 검색 결과처럼 요청에 담긴 글을 서버가 응답에 그대로 되비춰요. 피해자는 메일이나 다른 사이트의 링크를 눌러 걸려요.
  - **DOM 기반(DOM-based)**: 서버가 아니라 페이지 자신의 스크립트가 믿을 수 없는 값을 HTML로 끼워 넣다가 생겨요.
- **교차 사이트 요청 위조(Cross-Site Request Forgery, CSRF)**: 다른 사이트가 로그인한 사용자의 브라우저를 속여, 믿는 사이트에 원치 않는 일을 시키는 공격이에요(OWASP). 브라우저가 맞는 쿠키를 저절로 붙이기 때문에 가능해요.
- **출력 이스케이프(output escaping)**: 사용자 글을 HTML에 넣기 전에 꺾쇠 같은 특수 문자를 `&lt;` 같은 글자 표기로 바꾸는 일이에요. OWASP는 출력 인코딩(output encoding)이라고 불러요.
- **콘텐츠 보안 정책(Content Security Policy, CSP)**: 이 페이지가 어디서 온 스크립트를 실행해도 되는지 서버가 `Content-Security-Policy` 응답 헤더로 브라우저에 알려 주는 규칙이에요.
- **CSRF 토큰(CSRF token)**: 서버가 세션마다 만든 맞히기 어려운 값을 자기 폼에만 숨겨 두고, 요청에 그 값이 있는지 확인하는 방법이에요.

비유하면 출처는 **한 거리의 가게**예요. 가게끼리는 서로의 진열장 안(응답)을 들여다볼 수 없어요. 하지만 남의 가게로 쪽지를 보내는 건 막지 않아요. **CSRF**는 공격 가게가 위조 쪽지를 손님 바구니에 몰래 넣는 일이에요. 손님의 회원 카드(쿠키)가 쪽지에 저절로 붙어 가죠. **XSS**는 가게 게시판에 붙은 스티커가, 소리 내어 읽으면 전혀 다른 말이 되는 일이에요. 가게 안에서 가게 목소리로 읽히니 벽이 소용없어요.

## 처음엔 이렇게 생겼어요

거리에 가게가 둘 있어요.

- **1번 가게** `https://shop.example`: mina가 로그인해 있어요. 세션 쿠키 줄은 `Set-Cookie: sid=s1; Path=/; Secure; HttpOnly; SameSite=None` 모양이에요. 공격을 보여 주려고 일부러 `SameSite=None` 값으로 시작해요. 주문 창구(`POST /order`)는 쿠키만 확인하고, 게시판은 댓글을 받은 그대로 화면에 내보내요.
- **2번 가게** `https://evil.example`: 공격자가 연 가게예요.
- **mina의 브라우저**: 1번 탭에는 1번 가게가, 2번 탭에는 링크를 따라 들어온 2번 가게가 열려 있어요.

1번 가게의 출처와 다른 주소들을 견줘 보면 이래요.

| 주소 | 같은 출처? | 같은 사이트? | 이유 |
|---|---|---|---|
| https://shop.example/board | 같아요 | 같아요 | 경로만 달라요 |
| https://shop.example:8443/ | 달라요 | 같아요 | 포트가 달라요(https 기본은 443) |
| https://api.shop.example/ | 달라요 | 같아요 | 호스트가 달라요 |
| http://shop.example/ | 달라요 | 달라요 | 스킴이 달라요(SameSite는 스킴도 봐요) |
| https://evil.example/ | 달라요 | 달라요 | 등록 가능한 도메인이 달라요 |

## 한 칸씩 따라가 봐요

브라우저의 규칙은 셋이에요. **다른 출처의 응답은 허락 없이 못 읽어요. 그래도 요청은 보낼 수 있고, 맞는 쿠키가 저절로 붙어요. 그리고 페이지 안에서 도는 스크립트는 누가 썼든 그 페이지의 출처로 돌아요.** 이 셋으로 공격 둘과 방어가 모두 설명돼요.

::: sketch
```json
{"caption": "한 거리의 두 가게(두 출처): 위조 쪽지(CSRF)와 읽으면 말이 바뀌는 스티커(XSS), 그리고 막는 법", "kind": "frames", "width": 900, "height": 580, "frames": [{"title": "처음: 두 가게", "add": [{"id": "shopA", "type": "box", "x": 20, "y": 20, "w": 420, "h": 230}, {"id": "shopAt", "type": "text", "x": 38, "y": 46, "label": "1번 가게 · shop.example", "size": 20}, {"id": "shopB", "type": "box", "x": 460, "y": 20, "w": 420, "h": 230}, {"id": "shopBt", "type": "text", "x": 478, "y": 46, "label": "2번 가게 · evil.example", "size": 20}, {"id": "browser", "type": "box", "x": 20, "y": 330, "w": 860, "h": 230}, {"id": "brt", "type": "text", "x": 38, "y": 354, "label": "mina의 브라우저 (거리의 손님)", "size": 20}, {"id": "sess", "type": "text", "x": 38, "y": 82, "label": "세션 표: sid=s1 → mina", "size": 18}, {"id": "board", "type": "box", "x": 34, "y": 100, "w": 392, "h": 64}, {"id": "boardt", "type": "text", "x": 48, "y": 118, "label": "게시판", "size": 18}, {"id": "order", "type": "box", "x": 34, "y": 174, "w": 392, "h": 64}, {"id": "ordert", "type": "text", "x": 48, "y": 192, "label": "주문 창구 · POST /order", "size": 18}, {"id": "tab1", "type": "box", "x": 34, "y": 372, "w": 300, "h": 172}, {"id": "tab1t", "type": "text", "x": 48, "y": 394, "label": "1번 탭 · shop.example", "size": 18}, {"id": "pocket", "type": "box", "x": 348, "y": 372, "w": 200, "h": 172}, {"id": "pockett", "type": "text", "x": 362, "y": 394, "label": "주머니 (쿠키)", "size": 18}, {"id": "tab2", "type": "box", "x": 562, "y": 372, "w": 304, "h": 172}, {"id": "tab2t", "type": "text", "x": 576, "y": 394, "label": "2번 탭 · evil.example", "size": 18}, {"id": "sticker", "type": "text", "x": 48, "y": 146, "label": "(댓글이 그대로 화면에 나가요)", "tone": "mute", "size": 18}, {"id": "evil", "type": "text", "x": 478, "y": 82, "label": "공격자가 연 가게예요", "tone": "mute", "size": 18}, {"id": "gap", "type": "text", "x": 150, "y": 290, "label": "https · shop.example · 443  ≠  https · evil.example · 443", "tone": "red", "size": 18}, {"id": "t1l0", "type": "text", "x": 48, "y": 426, "label": "로그인해 둔 채예요", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "링크를 따라 들어왔어요", "size": 18}, {"id": "card", "type": "box", "x": 362, "y": 410, "w": 172, "h": 120}, {"id": "c0", "type": "text", "x": 374, "y": 436, "label": "sid=s1", "size": 18}, {"id": "c1", "type": "text", "x": 374, "y": 466, "label": "HttpOnly", "size": 18}, {"id": "c2", "type": "text", "x": 374, "y": 496, "label": "SameSite=None", "size": 18}], "note": "한 거리에 가게가 둘 있어요. 출처는 **스킴·호스트·포트** 묶음이라 호스트가 다른 두 가게는 다른 출처예요. mina는 1번 가게에 로그인해 둔 채, 2번 탭에서 낯선 가게를 열었어요.", "guess": {"ask": "2번 탭(evil.example)의 스크립트가 shop.example의 응답을 읽을 수 있을까요?", "choices": ["읽어요", "못 읽어요"], "answer": ["못 읽어요"]}}, {"title": "같은 출처 정책", "remove": ["gap"], "add": [{"id": "arr", "type": "arrow", "x": 600, "y": 326, "x2": 400, "y2": 254, "tone": "red"}, {"id": "gapl", "type": "text", "x": 38, "y": 290, "label": "요청은 1번 가게에 도착 · 응답 {user: mina}", "tone": "red", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "요청: shop.example/me", "size": 18}, {"id": "t2l1", "type": "text", "x": 576, "y": 456, "label": "응답 읽기 ✕ (CORS 허락 없음)", "tone": "red", "size": 18}], "note": "2번 탭의 스크립트가 1번 가게에 요청을 보내요. 요청은 ==도착하지만==, 1번 가게가 허락(CORS)하지 않았으니 브라우저가 **응답을 못 읽게** 막아요. 이게 같은 출처 정책이에요."}, {"title": "CSRF ① 숨은 폼", "remove": ["evil", "arr", "gapl", "t2l1"], "add": [{"id": "form", "type": "box", "x": 474, "y": 100, "w": 392, "h": 64, "tone": "red"}, {"id": "formt", "type": "text", "x": 488, "y": 118, "label": "숨은 폼 · 열자마자 자동 제출", "size": 18}, {"id": "formn", "type": "text", "x": 488, "y": 146, "label": "쪽지: POST /order 비싼 것", "tone": "red", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "바구니에 몰래 든 쪽지", "tone": "red", "size": 18}], "note": "읽기는 막혀도 **보내기**는 막지 않아요. 다른 출처로 폼을 제출하는 건 웹의 기본이거든요. 공격 가게는 주문 쪽지를 숨은 폼에 넣어 mina의 바구니에 몰래 넣어요.", "guess": {"ask": "숨은 폼이 보내는 POST에 sid 카드(SameSite=None)가 따라갈까요?", "choices": ["따라가요", "안 따라가요"], "answer": ["따라가요"]}}, {"title": "CSRF ② 쪽지 도착", "add": [{"id": "form", "type": "box", "x": 474, "y": 100, "w": 392, "h": 64}, {"id": "formn", "type": "text", "x": 488, "y": 146, "label": "쪽지: POST /order 비싼 것", "size": 18}, {"id": "arr", "type": "arrow", "x": 600, "y": 326, "x2": 400, "y2": 254, "tone": "red"}, {"id": "gapr", "type": "text", "x": 540, "y": 290, "label": "쿠키 sid=s1 따라감", "tone": "red", "size": 18}, {"id": "orderv", "type": "text", "x": 48, "y": 220, "label": "쿠키 맞음 → 200 mina님 주문 접수", "tone": "red", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "바구니에 몰래 든 쪽지", "size": 18}, {"id": "card", "type": "box", "x": 362, "y": 410, "w": 172, "h": 120, "tone": "red", "fill": "solid"}], "note": "브라우저는 쪽지를 1번 가게로 나르면서 **SameSite=None** 카드를 저절로 붙여요. 서버는 맞는 쿠키만 보고 ==mina의 주문으로 받아요==. 누가 쪽지를 썼는지는 쿠키로 알 수 없어요.", "guess": {"ask": "서버가 위조 쪽지를 가려낼 단서는? (모두 고르기)", "choices": ["Origin 헤더", "CSRF 토큰", "쿠키 값"], "answer": ["Origin 헤더", "CSRF 토큰"]}}, {"title": "CSRF 막기", "remove": ["form", "formt", "formn"], "add": [{"id": "evil", "type": "text", "x": 478, "y": 82, "label": "공격자가 연 가게예요", "tone": "mute", "size": 18}, {"id": "arr", "type": "arrow", "x": 600, "y": 326, "x2": 400, "y2": 254}, {"id": "gapr", "type": "text", "x": 540, "y": 290, "label": "쿠키 없이 쪽지만 감", "tone": "blue", "size": 18}, {"id": "orderv", "type": "text", "x": 48, "y": 220, "label": "쿠키 ✕ · Origin ✕ · 토큰 ✕ → 거절", "tone": "blue", "size": 18}, {"id": "card", "type": "box", "x": 362, "y": 410, "w": 172, "h": 120, "tone": "gray"}, {"id": "c2", "type": "text", "x": 374, "y": 496, "label": "SameSite=Lax", "tone": "blue", "size": 18}], "note": "세 겹으로 막아요. 카드를 **SameSite=Lax**로 바꾸면 다른 사이트의 POST엔 안 실려요. 서버는 `Origin` 헤더(evil.example)를 보고, 1번 가게 폼에만 숨겨 둔 **CSRF 토큰**이 없는 것도 봐요. 하나만으로도 거절돼요."}, {"title": "XSS ① 스티커", "remove": ["arr", "gapr", "orderv"], "add": [{"id": "sticker", "type": "text", "x": 48, "y": 146, "label": "<script>훔치기()</script>", "tone": "red", "size": 18}, {"id": "evil", "type": "text", "x": 478, "y": 82, "label": "공격자가 1번 가게 게시판에 글을 남겨요", "tone": "red", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "링크를 따라 들어왔어요", "size": 18}, {"id": "card", "type": "box", "x": 362, "y": 410, "w": 172, "h": 120}, {"id": "c2", "type": "text", "x": 374, "y": 496, "label": "SameSite=Lax", "size": 18}], "note": "이번엔 공격자가 1번 가게 게시판에 댓글을 남겼어요. 가게는 댓글을 ==그대로== 저장해 화면에 내보내요. 글자처럼 보이지만 브라우저가 읽으면 명령이 되는 **스티커**예요.", "guess": {"ask": "mina가 게시판을 열면 이 스티커는 어떻게 될까요?", "choices": ["글자로 보여요", "코드로 실행돼요"], "answer": ["코드로 실행돼요"]}}, {"title": "XSS ② 소리 내어 읽기", "add": [{"id": "evil", "type": "text", "x": 478, "y": 82, "label": "공격자가 연 가게예요", "tone": "mute", "size": 18}, {"id": "arr", "type": "arrow", "x": 180, "y": 326, "x2": 180, "y2": 254, "tone": "red"}, {"id": "arr2", "type": "arrow", "x": 330, "y": 326, "x2": 560, "y2": 254, "tone": "red"}, {"id": "gapr", "type": "text", "x": 600, "y": 290, "label": "읽은 값을 밖으로 보내요", "tone": "red", "size": 18}, {"id": "orderv", "type": "text", "x": 48, "y": 220, "label": "200 mina님 주문 접수", "tone": "red", "size": 18}, {"id": "t1l0", "type": "text", "x": 48, "y": 426, "label": "실행 · 출처 shop.example", "tone": "red", "size": 18}, {"id": "t1l1", "type": "text", "x": 48, "y": 456, "label": "localStorage 읽기 ✓", "tone": "red", "size": 18}, {"id": "t1l2", "type": "text", "x": 48, "y": 486, "label": "mina 이름으로 주문 ✓", "tone": "red", "size": 18}, {"id": "t1l3", "type": "text", "x": 48, "y": 516, "label": "sid는 못 읽어요 (HttpOnly)", "size": 18}, {"id": "c1", "type": "text", "x": 374, "y": 466, "label": "HttpOnly", "tone": "blue", "size": 18}], "note": "mina가 게시판을 열자 브라우저가 스티커를 코드로 읽어요. 스크립트는 **1번 가게의 출처로** 돌아서 같은 출처 정책이 도와주지 못해요. localStorage를 읽고 mina 이름으로 주문도 보내요. HttpOnly인 sid만 못 읽어요.", "guess": {"ask": "스티커를 그냥 글자로 만드는 방어는?", "choices": ["출력 이스케이프", "HttpOnly", "SameSite"], "answer": ["출력 이스케이프"]}}, {"title": "XSS 막기", "remove": ["arr", "arr2", "gapr", "orderv"], "add": [{"id": "sticker", "type": "text", "x": 48, "y": 146, "label": "&lt;script&gt;훔치기()&lt;/script&gt;", "tone": "blue", "size": 18}, {"id": "t1l0", "type": "text", "x": 48, "y": 426, "label": "화면엔 글자 그대로 보여요", "size": 18}, {"id": "t1l1", "type": "text", "x": 48, "y": 456, "label": "<script>훔치기()</script>", "tone": "blue", "size": 18}, {"id": "t1l2", "type": "text", "x": 48, "y": 486, "label": "CSP: 인라인 스크립트 금지", "size": 18}, {"id": "t1l3", "type": "text", "x": 48, "y": 516, "label": "HttpOnly: sid는 못 읽어요", "size": 18}], "note": "**출력 이스케이프**로 꺾쇠(`<`)를 `&lt;` 표기로 바꿔 내보내면 스티커는 그냥 글자로 보여요. CSP는 그래도 새어 든 인라인 스크립트를 막는 둘째 벽, HttpOnly는 세션 ID 도난을 막는 셋째 벽이에요."}]}
```
:::

위는 두 가게, 아래는 mina의 브라우저예요. 가운데 작은 칸이 쿠키 주머니예요. 빨간 것은 공격이 지나가는 곳, 파란 것은 방어가 일하는 곳이에요. 그림의 동작은 지어낸 두 가게를 내 컴퓨터에 흉내 내고 헤드리스 Chromium 148로 확인했어요. 위조 POST에는 `SameSite=None` 쿠키가 붙고 `Lax` 값에선 빠졌어요. 저장된 스크립트는 `https://shop.example` 출처로 돌며 localStorage를 읽었지만 HttpOnly 쿠키는 못 읽었어요.

**CORS 한 문단.** 1번 가게가 협력 가게(`https://partner.example`)에게만 응답 읽기를 열고 싶다면, 응답에 `Access-Control-Allow-Origin: https://partner.example` 헤더를 붙여요. 쿠키까지 실은 요청이라면 `Access-Control-Allow-Credentials: true` 헤더도 있어야 하고, 이때 허락 출처를 `*` 기호로 적을 수 없어요(MDN). 메서드가 GET, HEAD, POST이고 내용 형식이 폼이나 평문이며 직접 붙인 특별한 헤더가 없는 "단순 요청"이 아니면, 브라우저는 본 요청 전에 사전 요청을 보내요. 내 컴퓨터의 두 서버로 확인해 보니, 다른 출처에서 JSON으로 보낸 PUT은 `OPTIONS` 요청이 먼저 갔고 허락이 없자 본 요청은 아예 안 갔어요. 반대로 단순 POST는 허락이 없어도 서버에 **도착**했고, 응답만 못 읽었어요. CORS는 읽기를 여는 문이지 보내기를 막는 자물쇠가 아니에요.

스티커를 글자로 바꾸는 출력 이스케이프를 파이썬 표준 라이브러리로 해 볼게요. `html.parser` 모듈로 브라우저처럼 읽어서, 어떤 태그가 생기는지도 같이 봐요.

```python
import html
from html.parser import HTMLParser

class Tags(HTMLParser):                         # 브라우저처럼 읽어서 태그와 속성 이름만 모아요
    def __init__(self, page):
        super().__init__()
        self.found = []
        self.feed(page)
    def handle_starttag(self, tag, attrs):
        names = ", ".join(a for a, _ in attrs)
        self.found.append(f"{tag}({names})" if names else tag)

comment = "<script>훔치기()</script>"            # 공격자가 남긴 댓글 (함수 이름은 지어낸 거예요)
raw = "<li>" + comment + "</li>"                # 그대로 끼워 넣기
safe = "<li>" + html.escape(comment) + "</li>"  # 이스케이프하고 끼워 넣기
for page in [raw, safe]:
    print(page, "→ 태그:", " ".join(Tags(page).found))

name = '" autofocus onfocus="훔치기()'          # 속성 값 자리에 들어갈 글
for page in ['<input value="' + html.escape(name, quote=False) + '">',   # 따옴표는 그대로 둔 것
             '<input value="' + html.escape(name) + '">']:               # 따옴표까지 바꾼 것
    print(page, "→ 태그:", " ".join(Tags(page).found))
```

실행 결과

```text
<li><script>훔치기()</script></li> → 태그: li script
<li>&lt;script&gt;훔치기()&lt;/script&gt;</li> → 태그: li
<input value="" autofocus onfocus="훔치기()"> → 태그: input(value, autofocus, onfocus)
<input value="&quot; autofocus onfocus=&quot;훔치기()"> → 태그: input(value)
```

그대로 넣은 댓글은 script 태그를 하나 더 만들어요. 이스케이프한 댓글은 태그가 늘지 않고 화면에 글자로만 보여요. 아래 두 줄은 속성 값 자리예요. 따옴표를 안 바꾸면 글이 값 칸을 닫고 나와 `onfocus` 같은 새 속성을 만들어요. 그래서 OWASP는 HTML 본문, 속성 값, 스크립트, CSS, URL 자리마다 이스케이프 방법이 다르다고 강조해요.

## 왜 이렇게 돼요?

1. 브라우저 하나에 여러 사이트가 함께 살아요. 다른 출처의 응답을 마음대로 읽게 하면 아무 페이지나 내 메일과 잔액을 읽겠죠. 그래서 **읽기**는 기본으로 막아요.
2. 하지만 웹은 처음부터 다른 사이트로 링크를 걸고, 폼을 보내고, 그림을 끼워 넣으며 자랐어요. 이걸 다 막으면 웹이 깨져요. 그래서 **보내기**와 끼워 넣기는 대개 허용해요.
3. 쿠키는 누가 시작한 요청인지가 아니라 목적지 주소를 보고 붙어요. 그래서 남이 시작한 요청에도 내 쿠키가 붙고, 이게 CSRF예요. `SameSite` 속성은 "누가 시작했나"를 쿠키 규칙에 더한 장치예요.
4. 같은 출처 정책은 코드가 **어느 페이지 안에서 도느냐**로 출처를 정해요. 공격자가 쓴 스크립트라도 `shop.example` 페이지 안에서 돌면 그 출처의 코드예요. 그래서 XSS에는 벽이 소용없고, 스크립트가 아예 못 들어오게 출력에서 막아야 해요.
5. CORS는 서버가 벽에 다는 문이에요. 읽기를 여는 장치라서 보내기를 막지 못하고, CSRF 방어가 될 수 없어요.

::: why
두 공격의 뿌리는 같아요. 브라우저는 출처와 사이트를 보고 믿는데, XSS는 믿는 출처 **안**으로 코드를 들이고, CSRF는 밖에서 시작한 요청에 믿음의 표시(쿠키)가 저절로 붙는 걸 이용해요.
:::

## 이럴 땐 조심해요

- **XSS 하나면 CSRF 방어가 다 뚫려요**: OWASP의 경고예요. 페이지 안의 스크립트는 숨겨 둔 CSRF 토큰도 읽고, 같은 사이트 요청이라 SameSite도 통과해요.
- **HttpOnly는 피해를 줄일 뿐이에요**: 쿠키 값을 훔쳐 가는 건 막지만, 스크립트가 그 페이지에서 사용자인 척 요청을 보내는 건 못 막아요. OWASP는 쿠키 속성이 XSS의 영향을 줄이려 할 뿐 실행 자체는 막지 못한다고 해요.
- **localStorage에 둔 토큰**: XSS 한 번이면 그대로 읽혀요. 그림의 스크립트도 localStorage를 읽었어요.
- **이스케이프는 자리마다 달라요**: HTML 본문용 이스케이프를 URL이나 스크립트 자리에 쓰면 막지 못해요. 사용자에게 HTML 서식을 허락해야 한다면 이스케이프 대신 검증된 HTML 정리기(sanitizer)를 써요. OWASP는 DOMPurify를 권해요.
- **CSP는 둘째 벽이에요**: MDN과 OWASP 모두 CSP가 출력 이스케이프와 입력 정리를 대신하지 못한다고 해요. 빠뜨린 곳이 있을 때 피해를 줄이는 장치예요.
- **상태를 바꾸는 GET은 만들지 마세요**: `Lax` 값은 다른 사이트에서 링크로 넘어오는 GET 이동에 쿠키를 실어요. 주문을 GET으로 받으면 링크 하나로 CSRF가 돼요. OWASP도 상태를 바꾸는 일에 GET을 쓰지 말라고 해요.
- **SameSite만 믿지 마세요**: 값을 안 적으면 브라우저마다 다르게 다루고, 같은 사이트의 다른 하위 도메인에서 시작한 요청은 SameSite가 거르지 못해요. OWASP는 SameSite를 토큰과 함께 쓰는 겹 방어(defense in depth)로 봐요.
- **`Origin` 헤더가 없을 때**: OWASP는 `Origin` 값이 없으면 `Referer` 헤더로 확인하고, 둘 다 없으면 토큰 같은 다른 방어가 통과할 때만 받으라고 해요.

아래는 주문 창구가 위조 쪽지를 가려내는 작은 검사기예요. 쿠키, `Origin` 헤더, CSRF 토큰을 차례로 봐요. 토큰 비교에 쓴 `hmac.compare_digest` 함수는 비교에 걸리는 시간으로 값이 새지 않게 해 줘요.

```python
import hmac, secrets

SITE = "https://shop.example"
SESSIONS = {}                                   # 세션 ID → 사용자와 그 세션의 CSRF 토큰

def login(user):
    sid = secrets.token_urlsafe(16)
    SESSIONS[sid] = {"user": user, "csrf": secrets.token_urlsafe(32)}
    return sid

def check(req):
    """주문(POST /order) 하나를 받아도 되는지 차례로 따져요."""
    sess = SESSIONS.get(req["cookies"].get("sid"))
    if sess is None:
        return "401 로그인 쿠키가 없어요"
    origin = req["headers"].get("Origin")
    if origin is not None and origin != SITE:
        return f"403 다른 출처에서 왔어요 ({origin})"
    if not hmac.compare_digest(req["form"].get("csrf", ""), sess["csrf"]):
        return "403 CSRF 토큰이 없거나 틀려요"
    return f"200 {sess['user']}님 주문 접수"

sid = login("mina")
token = SESSIONS[sid]["csrf"]                    # shop.example이 자기 폼에만 숨겨 넣는 값

requests = {
    "가게의 진짜 폼":        {"cookies": {"sid": sid}, "headers": {"Origin": SITE}, "form": {"item": "책", "csrf": token}},
    "evil 폼, 쿠키 실림":     {"cookies": {"sid": sid}, "headers": {"Origin": "https://evil.example"}, "form": {"item": "비싼 것"}},
    "Origin 없음, 토큰 없음": {"cookies": {"sid": sid}, "headers": {}, "form": {"item": "비싼 것"}},
    "토큰을 지어냄":          {"cookies": {"sid": sid}, "headers": {}, "form": {"item": "비싼 것", "csrf": "A" * 43}},
    "SameSite=Lax로 쿠키 빠짐": {"cookies": {}, "headers": {"Origin": "https://evil.example"}, "form": {"item": "비싼 것"}},
}
for name, req in requests.items():
    print(f"{name}: {check(req)}")
```

실행 결과

```text
가게의 진짜 폼: 200 mina님 주문 접수
evil 폼, 쿠키 실림: 403 다른 출처에서 왔어요 (https://evil.example)
Origin 없음, 토큰 없음: 403 CSRF 토큰이 없거나 틀려요
토큰을 지어냄: 403 CSRF 토큰이 없거나 틀려요
SameSite=Lax로 쿠키 빠짐: 401 로그인 쿠키가 없어요
```

토큰은 실행할 때마다 새로 만들어지지만 출력에는 안 나와서 결과가 늘 같아요. 공격 가게는 같은 출처 정책 때문에 1번 가게의 폼을 읽어 토큰을 베껴 갈 수 없어요. 이 검사기가 통하는 이유가 바로 그 벽이에요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**XSS: 안에서 도는 남의 코드**

공격 코드가 사이트 **안**에서, 그 사이트의 출처로 돌아요. 읽기도 보내기도 다 할 수 있어요. 막는 법은 출력 이스케이프, HTML 정리, CSP, 그리고 피해를 줄이는 HttpOnly예요.
:::
::: col
**CSRF: 밖에서 보낸 위조 쪽지**

공격 사이트는 **밖**에 있어서 응답을 못 읽고 보내기만 해요. 막는 법은 SameSite 쿠키, CSRF 토큰, `Origin` 확인, 그리고 상태를 바꾸는 GET을 만들지 않는 거예요.
:::
::::

비슷해 보이는 규칙 넷은 기준과 하는 일이 달라요.

| 규칙 | 기준 | 정하는 것 | 누가 켜나 |
|---|---|---|---|
| 같은 출처 정책 | 출처 | 스크립트가 다른 출처의 응답을 읽을 수 있나 | 브라우저(늘 켜져 있어요) |
| CORS | 출처 | 그 읽기를 서버가 허락하나 | 서버(응답 헤더) |
| SameSite | 사이트 | 다른 사이트가 시작한 요청에 쿠키가 실리나 | 서버(쿠키 속성) |
| CSRF 토큰 | 세션 | 요청이 우리 폼에서 나왔나 | 서버(폼과 검사) |

::: fold
**JavaScript를 안다면**

DOM 기반 XSS는 대개 이런 한 줄에서 생겨요. 아래 결과는 헤드리스 Chromium에서 확인했어요.

```javascript
const comment = "<img src=x onerror=\"훔치기()\">";   // 사용자가 쓴 글 (함수 이름은 지어낸 거예요)

box.textContent = comment;  // 글자 그대로 보여요: 안전
box.innerHTML = comment;    // HTML로 해석돼서 onerror가 실행돼요: 위험
```

MDN에 따르면 `innerHTML` 속성으로 넣은 script 태그는 실행되지 않아요. 하지만 위의 `onerror` 속성처럼 다른 길이 많아서, 글자를 넣을 땐 `textContent` 속성을 쓰라고 해요. OWASP도 `innerHTML` 같은 위험한 곳(sink) 대신 `textContent`, `value` 같은 속성을 쓰라고 해요. React 같은 프레임워크는 `{comment}` 모양으로 넣은 값을 자동으로 이스케이프하지만, `dangerouslySetInnerHTML` 같은 탈출구(escape hatch)는 그 보호를 꺼요.

CORS 쪽에서는 쿠키를 실은 요청을 이렇게 보내요.

```javascript
// https://partner.example 페이지에서
const r = await fetch("https://shop.example/me", { credentials: "include" });
// shop.example 응답에 Access-Control-Allow-Origin: https://partner.example 과
// Access-Control-Allow-Credentials: true 가 있어야 r.json()을 읽을 수 있어요.
```

허락이 없으면 Promise가 `TypeError` 오류로 거부되고, 왜 막혔는지는 콘솔에만 나와요(MDN).
:::

## 스스로 확인해 봐요

::: check
`https://shop.example` 주소와 견줘서, `https://shop.example:443/cart`, `http://shop.example/`, `https://api.shop.example/` 주소는 같은 출처일까요? 같은 사이트일까요?

첫 번째는 같은 출처이고 같은 사이트예요. https의 기본 포트가 443이라 포트를 적어도 같거든요. 두 번째는 스킴이 달라 출처도 사이트도 달라요. 세 번째는 호스트가 달라 다른 출처지만, 등록 가능한 도메인이 같아 같은 사이트예요.
:::

::: check
"우리 서버는 CORS 허락 헤더를 안 보내니까 CSRF도 막혀요." 이 말이 왜 틀렸는지 내 말로 설명해 보세요.

CORS가 막는 건 다른 출처의 스크립트가 응답을 **읽는** 일이에요. 폼으로 보내는 단순 POST는 허락 헤더가 없어도 서버에 도착하고, 쿠키의 SameSite 값이 허락하면 쿠키도 붙어요. CSRF는 응답을 읽을 필요가 없으니, SameSite, CSRF 토큰, `Origin` 확인 같은 방어가 따로 있어야 해요.
:::

::: check
안 보고 다시 만들어 보기: 두 가게와 브라우저를 그리고, 위조 쪽지가 주문 창구까지 가는 길에 방어 세 겹을 표시해 보세요. 다음엔 스티커가 실행되는 길에 방어 세 겹을 표시해 보세요.

CSRF 길: 쿠키가 실리는 곳에 SameSite, 창구에서 `Origin` 헤더 확인, 같은 창구에서 CSRF 토큰 확인이에요. XSS 길: 게시판이 화면에 내보내는 곳에 출력 이스케이프, 브라우저가 실행하려는 곳에 CSP, 쿠키 주머니에 HttpOnly예요.
:::
