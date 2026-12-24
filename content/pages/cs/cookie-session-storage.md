---
{
  "title": "쿠키·세션·브라우저 저장소",
  "titleEn": "Cookies, Sessions and Browser Storage",
  "summary": "기억이 없는 HTTP에서 서버가 준 쿠키를 브라우저가 골라 다시 내밀어 상태를 이어 가요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cookie","session","web-storage","http","security"],
  "links": [
    {"to":"cs/http","kind":"builds_on","reason":"HTTP 요청은 서로를 기억하지 않아서, 쿠키는 Set-Cookie 응답 헤더로 받아 두었다가 Cookie 요청 헤더로 돌려주는 방식으로 HTTP 위에 상태를 얹어요."},
    {"to":"cs/authn-authz","kind":"builds_on","reason":"인증으로 확인한 '이 사람은 mina'라는 결과를 다음 요청까지 이어 주는 그릇이 세션 쿠키라서, 인증과 인가를 먼저 알면 쿠키에 무엇을 담아야 하는지가 보여요."},
    {"to":"cs/https-tls","kind":"related","reason":"쿠키의 Secure 속성은 HTTPS로 암호화된 연결에만 쿠키를 싣게 해서, TLS가 지키는 통로 밖으로 세션 ID가 새지 않게 해요."},
    {"to":"cs/web-attacks-xss-csrf","kind":"then","reason":"쿠키의 HttpOnly 속성은 XSS가 쿠키를 읽는 길을, SameSite 속성은 CSRF가 쿠키를 몰래 실어 보내는 길을 좁혀서, 두 공격이 실제로 어떻게 생기는지 XSS·CSRF와 같은 출처 정책에서 이어 볼 수 있어요."},
    {"to":"cs/login-flow","kind":"then","reason":"로그인 만들기는 비밀번호를 확인한 뒤 세션 ID를 Secure·HttpOnly·SameSite 쿠키로 내려 주는 데서 시작해서, 쿠키 속성과 서버 세션을 알면 로그인 흐름의 각 줄이 왜 있는지 읽혀요."},
    {"to":"cs/access-refresh-token","kind":"then","reason":"액세스 토큰과 리프레시 토큰을 HttpOnly 쿠키에 둘지 메모리에 둘지는 쿠키가 저절로 실려 가는 성질과 웹 저장소를 스크립트가 읽는 성질을 견줘서 정해요."}
  ],
  "sources": [
    {"title":"RFC 6265 HTTP State Management Mechanism — §3, §4.1.2 (Expires, Max-Age, Domain, Path, Secure, HttpOnly), §4.2.2, §5.1.3, §5.1.4, §5.3, §5.4, §8.5","url":"https://www.rfc-editor.org/rfc/rfc6265","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"Cookies: HTTP State Management Mechanism (draft-ietf-httpbis-rfc6265bis-22, Internet-Draft) — §4.1.2.7 The SameSite Attribute, §5.7","url":"https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"Using HTTP cookies — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Set-Cookie header — MDN Web Docs (Domain, Max-Age, SameSite)","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Site — MDN Web Docs Glossary","url":"https://developer.mozilla.org/en-US/docs/Glossary/Site","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Third-party cookies — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"Window: localStorage property / Window: sessionStorage property — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage","publisher":"Mozilla","kind":"official","accessed":"2026-12-22"},
    {"title":"HTML Standard — §12 Web storage (§12.1, §12.2, §12.4.2)","url":"https://html.spec.whatwg.org/multipage/webstorage.html","publisher":"WHATWG","kind":"official","accessed":"2026-12-22"},
    {"title":"OWASP Session Management Cheat Sheet — Session ID entropy and content, cookie attributes, renewal, expiration, Web Storage","url":"https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html","publisher":"OWASP","kind":"official","accessed":"2026-12-22"},
    {"title":"http.cookies — HTTP state management, Python documentation","url":"https://docs.python.org/3/library/http.cookies.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"secrets — Generate secure random numbers, Python documentation","url":"https://docs.python.org/3/library/secrets.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

쇼핑몰에 로그인하고 장바구니에 책을 담은 뒤 다른 페이지로 넘어갔어요. 서버는 방금 온 요청이 아까 그 사람이라는 걸 어떻게 알까요?

HTTP는 기본적으로 **무상태(stateless)**예요(MDN). 요청 하나하나가 따로 처리되고, 서버는 앞 요청을 기억해 두지 않아요. 아무 장치가 없으면 페이지를 옮길 때마다 다시 로그인해야 하고, 장바구니도 매번 비어 있겠죠. 쿠키는 이 틈을 메우려고 생겼어요. RFC 6265는 쿠키를 "대체로 무상태인 HTTP 위에서 서버가 상태 있는 세션을 이어 가게 하는 장치"라고 소개해요.

그런데 브라우저에 무언가를 맡기는 순간 새 질문이 생겨요. 그걸 어느 요청에 실어 보낼지, 페이지 안의 스크립트가 읽어도 되는지, 언제 지울지요. 이 문서는 그 규칙을 하나씩 봐요. 로그인, 토큰, XSS·CSRF 이야기가 모두 이 규칙 위에 서 있어요.

## 이름부터 알고 가요

- **무상태(stateless)**: 서버가 요청과 요청 사이를 기억하지 않는 성질이에요.
- **쿠키(HTTP cookie)**: 서버가 브라우저에게 맡기는 작은 `이름=값` 한 쌍이에요. 언제, 어디로 다시 보낼지 정하는 **속성(attribute)**이 함께 붙어 와요.
- **`Set-Cookie` 응답 헤더**: 서버가 "이 쿠키를 보관해 주세요"라고 할 때 쓰는 헤더예요. 쿠키 하나에 한 줄이고, 여러 개면 여러 줄을 보내요(RFC 6265 §3).
- **`Cookie` 요청 헤더**: 브라우저가 맞는 쿠키들을 `이름=값; 이름=값` 모양으로 한 줄에 모아 보내는 헤더예요. 속성은 돌려보내지 않아요(§4.2.2).
- **세션 쿠키(session cookie)와 영구 쿠키(persistent cookie)**: 만료 시각이 없으면 브라우저 세션이 끝날 때 지워지는 세션 쿠키, `Expires`·`Max-Age` 속성이 있으면 그때까지 남는 영구 쿠키예요.
- **서버 세션(server-side session)**: 사용자 상태(누구인지, 장바구니)는 서버 표에 두고, 쿠키에는 그 줄을 찾는 무작위 번호인 **세션 ID(session identifier)**만 넣는 방식이에요.
- **웹 저장소(Web Storage)**: 브라우저 안에 글자를 저장하는 두 칸이에요. `localStorage` 칸은 지우기 전까지 남고, `sessionStorage` 칸은 탭을 닫으면 사라져요. 둘 다 서버로 저절로 가지 않아요.
- **출처(origin)**: 주소의 스킴(`http`/`https`), 호스트, 포트 세 가지 묶음이에요. 웹 저장소는 출처마다 따로 있어요.
- **사이트(site)**: 스킴과 등록 가능한 도메인(registrable domain)으로 정하는 더 넓은 범위예요. 등록 가능한 도메인은 누구나 그 아래 이름을 사는 부분(공개 접미사, public suffix, 예: `com`, `co.uk`)에 한 칸을 더한 이름이에요. 그래서 `img.shop.example` 호스트와 `shop.example` 호스트는 출처는 달라도 같은 사이트예요(MDN Site).

쿠키 카드의 뒷면에는 속성이 이렇게 적혀요.

- **`Domain`**: 빼면 쿠키를 준 호스트에만 돌려줘요. 이런 쿠키를 host-only 쿠키라고 불러요(RFC 6265 §4.1.2.3). 적으면 그 도메인과 모든 하위 도메인에 보내서, 적는 쪽이 오히려 넓어요(MDN). 남의 도메인이나 `com` 같은 공개 접미사는 적을 수 없어요.
- **`Path`**: 요청 경로가 이 경로와 같거나 그 아래일 때만 보내요. `Path=/docs` 쿠키는 `/docs`, `/docs/Web/` 경로에는 가지만 `/docsets`, `/` 경로에는 안 가요(§5.1.4, MDN). 빼면 응답을 준 주소의 폴더가 기본값이에요.
- **`Expires` / `Max-Age`**: 언제 지울지예요. `Expires` 값은 날짜, `Max-Age` 값은 초예요. 둘 다 있으면 `Max-Age` 쪽을 따르고(§4.1.2.2), 0 이하면 바로 지워요. 둘 다 없으면 세션 쿠키예요.
- **`Secure`**: 암호화된 연결(HTTPS)일 때만 실어요(§4.1.2.5). 브라우저는 `http:` 페이지가 `Secure` 쿠키를 만드는 것도 막아요(MDN).
- **`HttpOnly`**: HTTP 요청에만 싣고, 페이지 스크립트가 쿠키를 읽는 길(RFC는 non-HTTP API라고 불러요)에는 안 보여 줘요(§4.1.2.6).
- **`SameSite`**: 다른 사이트에서 시작된 요청에도 실을지예요. RFC 6265에는 없고, 그 개정 초안(RFC 6265bis, 아직 RFC 번호를 받기 전이에요)과 MDN이 이렇게 정해요.
  - `Strict`: 같은 사이트에서 시작된 요청에만 실어요.
  - `Lax`: 같은 사이트 요청에 더해, 다른 사이트에서 링크를 눌러 주소창의 주소가 바뀌는 이동(최상위 이동, top-level navigation) 중 GET처럼 안전한 메서드일 때도 실어요.
  - `None`: 모든 요청에 실어요. 반드시 `Secure` 속성과 같이 써야 해요.

비유하면 브라우저는 **주머니**예요. 가게(서버)는 손님에게 **카드**(쿠키)를 건네고, 카드 뒷면에 "어느 가게에서, 어느 층에서, 언제까지, 잠긴 통로로만, 직원에게만, 다른 가게에서 왔을 때도 낼지"를 적어 둬요. 손님은 가게에 들어갈 때마다 주머니를 뒤져 뒷면 규칙에 맞는 카드만 꺼내 보여 줘요.

## 처음엔 이렇게 생겼어요

가게(`https://shop.example`)에 로그인했더니 응답에 `Set-Cookie` 헤더가 세 줄 왔어요. 값은 짧게 줄인 예시예요.

```http
Set-Cookie: sid=k3J9xQ; Path=/; Secure; HttpOnly; SameSite=Lax
Set-Cookie: lang=ko; Domain=shop.example; Path=/; Max-Age=2592000; SameSite=Lax
Set-Cookie: cart=3; Path=/cart; Secure; SameSite=Strict
```

| 카드 | 하는 일 | 어디로 | 통로 | 스크립트 | 다른 사이트 | 수명 |
|---|---|---|---|---|---|---|
| sid=k3J9xQ | 세션 ID(로그인 상태) | shop.example만, / 아래 전부 | HTTPS만 | 못 읽음 | Lax | 세션 동안 |
| lang=ko | 화면 언어 | shop.example과 하위 도메인, / 아래 전부 | 아무 통로 | 읽음 | Lax | 30일(2,592,000초) |
| cart=3 | 장바구니 개수 | shop.example만, /cart 아래 | HTTPS만 | 읽음 | Strict | 세션 동안 |

로그인 요청을 보낼 때까지 주머니(쿠키 저장소, cookie store)는 비어 있었어요. 이제 이 카드 세 장을 들고 요청 일곱 번과 스크립트 읽기 한 번을 차례로 따라가 볼게요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **요청을 보낼 때마다 브라우저가 카드를 한 장씩 꺼내 뒷면 규칙(Domain, Path, Secure, SameSite)을 모두 통과한 카드만 `Cookie` 헤더에 실어요.** 경로가 긴 카드가 앞에 서요(RFC 6265 §5.4).

::: sketch
```json
{"caption": "브라우저 주머니의 쿠키 카드 세 장: 요청마다 Domain·Path·Secure·SameSite 규칙을 통과한 카드만 실려요", "kind": "frames", "width": 880, "height": 540, "frames": [{"title": "처음: 빈 주머니", "add": [{"id": "band", "type": "box", "x": 20, "y": 14, "w": 840, "h": 92}, {"id": "pocket", "type": "box", "x": 20, "y": 124, "w": 840, "h": 300}, {"id": "ptitle", "type": "text", "x": 40, "y": 148, "label": "브라우저 주머니 = 쿠키 저장소", "size": 19}, {"id": "out", "type": "box", "x": 20, "y": 440, "w": 840, "h": 86}, {"id": "who", "type": "text", "x": 40, "y": 40, "label": "주소창에 직접 입력해 로그인", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "POST https://shop.example/login", "size": 21}, {"id": "outh", "type": "text", "x": 40, "y": 464, "label": "이번 요청에 실린 헤더", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "(Cookie 헤더 없음)", "size": 21}], "note": "로그인 전이라 주머니(쿠키 저장소)가 비어 있어요. 그래서 첫 요청에는 `Cookie` 헤더가 **없어요**. 서버는 이 요청만 보고는 누가 보냈는지 몰라요."}, {"title": "카드 세 장", "add": [{"id": "outh", "type": "text", "x": 40, "y": 464, "label": "응답에서 받은 헤더", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Set-Cookie × 3 → 카드 세 장", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242}, {"id": "namesid", "type": "text", "x": 54, "y": 200, "label": "sid=k3J9xQ", "size": 22}, {"id": "sidr0", "type": "text", "x": 54, "y": 234, "label": "Domain 없음", "size": 18}, {"id": "sidr1", "type": "text", "x": 54, "y": 266, "label": "Path=/", "size": 18}, {"id": "sidr2", "type": "text", "x": 54, "y": 298, "label": "Secure", "size": 18}, {"id": "sidr3", "type": "text", "x": 54, "y": 330, "label": "HttpOnly", "size": 18}, {"id": "sidr4", "type": "text", "x": 54, "y": 362, "label": "SameSite=Lax", "size": 18}, {"id": "sidr5", "type": "text", "x": 54, "y": 394, "label": "만료 없음 → 세션 쿠키", "size": 18}, {"id": "cardlang", "type": "box", "x": 320, "y": 170, "w": 250, "h": 242}, {"id": "namelang", "type": "text", "x": 334, "y": 200, "label": "lang=ko", "size": 22}, {"id": "langr0", "type": "text", "x": 334, "y": 234, "label": "Domain=shop.example", "size": 18}, {"id": "langr1", "type": "text", "x": 334, "y": 266, "label": "Path=/", "size": 18}, {"id": "langr2", "type": "text", "x": 334, "y": 298, "label": "Secure 없음", "size": 18}, {"id": "langr3", "type": "text", "x": 334, "y": 330, "label": "HttpOnly 없음", "size": 18}, {"id": "langr4", "type": "text", "x": 334, "y": 362, "label": "SameSite=Lax", "size": 18}, {"id": "langr5", "type": "text", "x": 334, "y": 394, "label": "Max-Age=30일", "size": 18}, {"id": "cardcart", "type": "box", "x": 600, "y": 170, "w": 250, "h": 242}, {"id": "namecart", "type": "text", "x": 614, "y": 200, "label": "cart=3", "size": 22}, {"id": "cartr0", "type": "text", "x": 614, "y": 234, "label": "Domain 없음", "size": 18}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "size": 18}, {"id": "cartr2", "type": "text", "x": 614, "y": 298, "label": "Secure", "size": 18}, {"id": "cartr3", "type": "text", "x": 614, "y": 330, "label": "HttpOnly 없음", "size": 18}, {"id": "cartr4", "type": "text", "x": 614, "y": 362, "label": "SameSite=Strict", "size": 18}, {"id": "cartr5", "type": "text", "x": 614, "y": 394, "label": "만료 없음 → 세션 쿠키", "size": 18}], "note": "응답의 `Set-Cookie` 세 줄이 카드 **세 장**이 됐어요. 주머니는 `이름=값` 쌍과 함께 카드 뒷면의 속성(어디로, 어떤 통로로, 언제까지)도 기억해요.", "guess": {"ask": "주소창에 https://shop.example/cart를 치면 실리는 카드는?", "choices": ["sid", "lang", "cart"], "answer": ["sid", "lang", "cart"]}}, {"title": "/cart 요청", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "주소창에 직접 입력", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://shop.example/cart", "size": 21}, {"id": "outh", "type": "text", "x": 40, "y": 464, "label": "이번 요청에 실린 헤더", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: cart=3; sid=k3J9xQ; lang=ko", "tone": "blue", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "cardlang", "type": "box", "x": 320, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "cardcart", "type": "box", "x": 600, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}], "note": "세 장 모두 규칙을 통과해서 ==다 실렸어요==. 경로가 긴 `cart` 카드(`/cart`)가 맨 앞이고, 나머지는 받은 순서예요. 속성은 빼고 `이름=값` 쌍만 보내요.", "guess": {"ask": "홈(https://shop.example/)으로 가면 주머니에 남는 카드는?", "choices": ["sid", "lang", "cart"], "answer": ["cart"]}}, {"title": "홈 / 요청", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "같은 사이트 안에서 홈으로", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://shop.example/", "size": 21}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: sid=k3J9xQ; lang=ko", "tone": "blue", "size": 21}, {"id": "cardcart", "type": "box", "x": 600, "y": 170, "w": 250, "h": 242, "tone": "gray"}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "tone": "red", "size": 18}], "note": "`cart` 카드의 경로(**Path=/cart**)는 홈(`/`)과 안 맞아서 이번엔 안 실려요. 요청 경로가 카드의 경로이거나 그 아래일 때만 맞거든요.", "guess": {"ask": "주소를 http://shop.example/cart 로 치면 실리는 카드는?", "choices": ["sid", "lang", "cart"], "answer": ["lang"]}}, {"title": "http:// 요청", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "주소창에 http://로 입력", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET http://shop.example/cart", "size": 21}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: lang=ko", "tone": "blue", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242, "tone": "gray"}, {"id": "sidr2", "type": "text", "x": 54, "y": 298, "label": "Secure", "tone": "red", "size": 18}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "size": 18}, {"id": "cartr2", "type": "text", "x": 614, "y": 298, "label": "Secure", "tone": "red", "size": 18}], "note": "같은 `/cart` 주소지만 암호화 안 된 `http://` 요청이에요. **Secure** 카드 두 장(`sid`, `cart`)은 남고 `lang` 카드만 실려요. 이 길에선 중간에서 엿볼 수 있으니까요."}, {"title": "하위 도메인 그림", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "shop.example 페이지 안의 그림", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://img.shop.example/logo.png", "size": 21}, {"id": "sidr0", "type": "text", "x": 54, "y": 234, "label": "Domain 없음", "tone": "red", "size": 18}, {"id": "sidr2", "type": "text", "x": 54, "y": 298, "label": "Secure", "size": 18}, {"id": "cartr0", "type": "text", "x": 614, "y": 234, "label": "Domain 없음", "tone": "red", "size": 18}, {"id": "cartr2", "type": "text", "x": 614, "y": 298, "label": "Secure", "size": 18}], "note": "그림 주소의 호스트(`img.shop.example`)는 카드를 준 호스트와 달라요. **Domain 없는** 카드는 준 호스트(`shop.example`)에만 가요. `Domain=shop.example` 속성이 있는 `lang` 카드만 하위 도메인까지 가요.", "guess": {"ask": "blog.example 글의 링크로 /cart에 오면 실리는 카드는?", "choices": ["sid", "lang", "cart"], "answer": ["sid", "lang"]}}, {"title": "다른 사이트의 링크", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "blog.example 글의 링크를 눌러 이동", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://shop.example/cart", "size": 21}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: sid=k3J9xQ; lang=ko", "tone": "blue", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "sidr0", "type": "text", "x": 54, "y": 234, "label": "Domain 없음", "size": 18}, {"id": "cartr0", "type": "text", "x": 614, "y": 234, "label": "Domain 없음", "size": 18}, {"id": "cartr4", "type": "text", "x": 614, "y": 362, "label": "SameSite=Strict", "tone": "red", "size": 18}], "note": "다른 사이트(`blog.example`)에서 시작했지만, 링크를 눌러 주소창이 바뀌는 GET 이동이에요. `Lax` 카드는 실리고 **SameSite=Strict** 속성의 `cart` 카드는 남아요.", "guess": {"ask": "evil.example의 숨은 폼이 /order로 POST하면 실리는 카드는?", "choices": ["sid", "lang", "cart", "하나도 없음"], "answer": ["하나도 없음"]}}, {"title": "다른 사이트의 POST", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "evil.example 페이지의 숨은 폼이 자동 제출", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "POST https://shop.example/order", "size": 21}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "(Cookie 헤더 없음)", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242, "tone": "gray"}, {"id": "sidr4", "type": "text", "x": 54, "y": 362, "label": "SameSite=Lax", "tone": "red", "size": 18}, {"id": "cardlang", "type": "box", "x": 320, "y": 170, "w": 250, "h": 242, "tone": "gray"}, {"id": "langr4", "type": "text", "x": 334, "y": 362, "label": "SameSite=Lax", "tone": "red", "size": 18}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "tone": "red", "size": 18}, {"id": "cartr4", "type": "text", "x": 614, "y": 362, "label": "SameSite=Strict", "size": 18}], "note": "다른 사이트가 시작한 **POST**예요. `Lax` 카드는 다른 사이트의 POST엔 안 실리고, `cart` 카드는 경로(`/order`)부터 안 맞아요. ==하나도 안 실렸어요==. CSRF를 막는 장면이에요.", "guess": {"ask": "/cart 페이지의 스크립트가 쿠키를 읽으면 안 보이는 카드는?", "choices": ["sid", "lang", "cart"], "answer": ["sid"]}}, {"title": "스크립트가 읽기", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "shop.example/cart 페이지 안의 스크립트", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "쿠키 읽기 (요청이 아니에요)", "size": 21}, {"id": "outh", "type": "text", "x": 40, "y": 464, "label": "스크립트가 보는 값", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "cart=3; lang=ko", "tone": "blue", "size": 21}, {"id": "sidr3", "type": "text", "x": 54, "y": 330, "label": "HttpOnly", "tone": "red", "size": 18}, {"id": "sidr4", "type": "text", "x": 54, "y": 362, "label": "SameSite=Lax", "size": 18}, {"id": "cardlang", "type": "box", "x": 320, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "langr4", "type": "text", "x": 334, "y": 362, "label": "SameSite=Lax", "size": 18}, {"id": "cardcart", "type": "box", "x": 600, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "size": 18}], "note": "이번엔 요청이 아니라 페이지 스크립트가 주머니를 들여다봐요. **HttpOnly** 속성이 있는 `sid` 카드는 안 보여요. 스크립트가 끼어들어도(XSS) 세션 ID는 못 읽어요.", "guess": {"ask": "브라우저를 껐다 켜면 주머니에 남는 카드는?", "choices": ["sid", "lang", "cart"], "answer": ["lang"]}}, {"title": "껐다 켠 뒤", "remove": ["cardsid", "namesid", "sidr0", "sidr1", "sidr2", "sidr3", "sidr4", "sidr5", "cardcart", "namecart", "cartr0", "cartr1", "cartr2", "cartr3", "cartr4", "cartr5"], "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "브라우저를 껐다 켠 뒤 주소창 입력", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://shop.example/", "size": 21}, {"id": "outh", "type": "text", "x": 40, "y": 464, "label": "이번 요청에 실린 헤더", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: lang=ko", "tone": "blue", "size": 21}, {"id": "gonesid", "type": "text", "x": 54, "y": 291, "label": "(세션이 끝나 지워졌어요)", "tone": "mute", "size": 18}, {"id": "langr5", "type": "text", "x": 334, "y": 394, "label": "Max-Age=30일", "tone": "red", "size": 18}, {"id": "gonecart", "type": "text", "x": 614, "y": 291, "label": "(세션이 끝나 지워졌어요)", "tone": "mute", "size": 18}], "note": "만료가 없던 `sid`, `cart` 카드는 세션이 끝날 때 지워졌어요. **Max-Age=30일** 속성의 `lang` 카드만 남아 실려요. 탭을 되살리는 브라우저는 세션 쿠키를 남기기도 해요."}]}
```
:::

위 띠는 이번 요청을 누가 어떻게 보냈는지, 가운데는 주머니 속 카드, 아래 띠는 실제로 나간 헤더예요. 파란 카드는 실린 카드, 회색 카드는 남은 카드, 빨간 줄은 그 카드를 남게 만든 규칙이에요. 껐다 켜는 마지막 장면을 빼면, 그림의 헤더는 같은 카드 세 장을 헤드리스 Chromium 148에 넣고 같은 요청을 보내 받은 값과 같아요.

서버 쪽에서 이 헤더를 만들고 읽는 일은 파이썬 표준 라이브러리 `http.cookies` 모듈로 할 수 있어요.

```python
from http.cookies import SimpleCookie

# 서버 쪽: 카드 세 장을 Set-Cookie 헤더로 만들어요
jar = SimpleCookie()
jar["sid"] = "k3J9xQ"
jar["sid"].update({"path": "/", "secure": True, "httponly": True, "samesite": "Lax"})
jar["lang"] = "ko"
jar["lang"].update({"domain": "shop.example", "path": "/", "max-age": 60 * 60 * 24 * 30, "samesite": "Lax"})
jar["cart"] = "3"
jar["cart"].update({"path": "/cart", "secure": True, "samesite": "Strict"})
print(jar.output())                      # 쿠키마다 Set-Cookie 한 줄 (이름순)

# 서버 쪽: 브라우저가 보낸 Cookie 헤더를 읽어요
got = SimpleCookie("cart=3; sid=k3J9xQ; lang=ko")
print({name: m.value for name, m in got.items()})
print("Path 속성도 왔나요?", repr(got["sid"]["path"]))
```

실행 결과

```text
Set-Cookie: cart=3; Path=/cart; SameSite=Strict; Secure
Set-Cookie: lang=ko; Domain=shop.example; Max-Age=2592000; Path=/; SameSite=Lax
Set-Cookie: sid=k3J9xQ; HttpOnly; Path=/; SameSite=Lax; Secure
{'cart': '3', 'sid': 'k3J9xQ', 'lang': 'ko'}
Path 속성도 왔나요? ''
```

속성 순서는 위의 세 줄과 달라도 뜻은 같아요. 마지막 줄이 빈 글자인 건 `Cookie` 헤더에 속성이 실려 오지 않기 때문이에요. 서버는 돌아온 카드가 어느 경로용이었는지 알 수 없어요.

## 왜 이렇게 돼요?

1. HTTP는 무상태라서, "아까 그 사람"이라는 사실을 브라우저가 매번 다시 들고 와야 해요.
2. 사람이 매번 챙기게 할 수는 없으니, 브라우저가 맞는 요청마다 **저절로** 실어요.
3. 저절로 실린다는 건 원치 않는 요청에도 실린다는 뜻이에요. 그래서 범위를 좁히는 속성이 생겼어요. `Domain`·`Path` 속성은 어느 주소로, `Secure` 속성은 어느 통로로, `SameSite` 속성은 누가 시작한 요청에, `HttpOnly` 속성은 누가 읽을 수 있게, `Expires`·`Max-Age` 속성은 언제까지를 줄여요.
4. 카드에 "나는 mina"라고 적어 두면 손님이 고쳐 쓸 수 있어요. 그래서 서버 세션은 맞히기 어려운 무작위 번호만 건네고 진짜 상태는 서버 표에 둬요. OWASP는 세션 ID에 64비트 이상의 무작위성(entropy)을 요구하고, 값 자체는 아무 뜻이 없어야 한다고 해요.
5. 웹 저장소는 반대쪽 선택이에요. 저절로 실리지 않으니 남이 시작한 요청에 섞일 일은 없지만, 같은 출처에서 도는 스크립트는 누구나 읽어요. 그래서 OWASP는 세션 ID나 토큰을 웹 저장소에 두지 말라고 해요.

::: why
"저절로 실린다"는 편리함과 위험이 한 몸이에요. 쿠키 속성은 그 자동 배달의 범위를 줄이는 장치이고, 서버 세션은 배달되는 카드에 아무 의미도 담지 않는 장치예요.
:::

## 이럴 땐 조심해요

- **포트는 나누지 않아요**: 쿠키는 포트별로 나뉘지 않고 스킴별로도 나뉘지 않아요(RFC 6265 §8.5). 같은 호스트의 다른 포트에서 도는 서버도 같은 쿠키를 받아요. 출처마다 따로인 웹 저장소와 다른 점이에요. 그래서 `Secure` 속성이 스킴 대신 통로를 갈라요.
- **`Domain` 속성을 적으면 넓어져요**: 적는 순간 모든 하위 도메인으로 가요. OWASP는 세션 쿠키에 `Domain` 속성을 적지 말라고 해요.
- **세션 쿠키가 안 지워질 수 있어요**: "세션이 끝날 때"는 브라우저가 정해요. 다시 켤 때 탭을 되살리는(session restoring) 브라우저에서는 세션 쿠키가 계속 남을 수 있어요(MDN). 로그아웃은 서버 표에서 세션을 지워야 끝나요.
- **`SameSite` 값은 꼭 적어요**: 안 적으면 브라우저마다 달라요. 몇몇 브라우저는 `Lax` 값으로 다루는데, 이때는 조금 느슨해서 만든 지 2분이 안 된 쿠키는 다른 사이트의 POST에도 실어요(MDN). `None` 값을 `Secure` 없이 쓰면 쿠키가 버려져요.
- **크기와 개수**: 쿠키 하나는 보통 4KB, 도메인당 개수는 브라우저마다 달라도 대개 수백 개까지예요(MDN). 맞는 요청마다 다 실리니 많이 넣을수록 요청이 무거워져요.
- **로그인 직후엔 세션 ID를 바꿔요**: 로그인 전에 받은 번호를 그대로 쓰면, 공격자가 미리 심어 둔 번호로 피해자가 로그인하게 만드는 세션 고정(session fixation)이 가능해요. OWASP는 권한이 바뀔 때마다 세션 ID를 새로 만들라고 해요.
- **웹 저장소의 함정**: 값은 모두 글자로 저장돼요. 숫자를 넣어도 꺼내 보면 글자예요. `localStorage` 칸은 만료가 없고, `sessionStorage` 칸은 탭에 묶여 새 탭에서는 비어 있어요. `http://` 주소와 `https://` 주소는 다른 출처라 저장소도 따로예요. HTML 표준은 경로로 나누는 기능이 없다고 해요(§12.4.2). 한 호스트를 여러 사람이 나눠 쓰면 서로의 저장소를 읽을 수 있어요.

서버 세션을 아주 작게 만들어 보면 위의 몇 가지가 한눈에 보여요. 아래 코드는 서버 메모리의 표 하나가 세션 저장소예요.

```python
import secrets
from http.cookies import SimpleCookie

SESSIONS = {}                                  # 서버 메모리: 세션 ID → 그 사람의 상태

def login(user):
    sid = secrets.token_urlsafe(16)            # 16바이트 = 128비트 무작위
    SESSIONS[sid] = {"user": user, "cart": []}
    return sid

def handle(cookie_header, add=None):           # 세션 방식: 카드엔 번호만
    card = SimpleCookie(cookie_header).get("sid")
    data = SESSIONS.get(card.value) if card else None
    if data is None:
        return "401 누구인지 몰라요"
    if add:
        data["cart"].append(add)
    return f"200 {data['user']}님, 장바구니 {data['cart']}"

def logout(cookie_header):
    SESSIONS.pop(SimpleCookie(cookie_header)["sid"].value, None)   # 서버 표에서 지워요

def handle_naive(cookie_header):               # 카드에 적힌 이름을 그대로 믿는 서버
    return f"200 {SimpleCookie(cookie_header)['user'].value}님, 환영해요"

sid = login("mina")
print("세션 ID:", len(sid), "글자, 실행할 때마다 달라요")
mine = f"sid={sid}"
print("1.", handle(mine, add="책"))
print("2.", handle(mine, add="펜"))
print("3.", handle("sid=" + "A" * 22))         # 지어낸 번호
print("4.", handle("user=mina"))               # 번호 없이 이름만
logout(mine)
print("5.", handle(mine))                      # 로그아웃 뒤 같은 카드
print("6.", handle_naive("user=mina"))
print("7.", handle_naive("user=admin"))        # 브라우저 쪽에서 고쳐 쓴 카드
```

실행 결과

```text
세션 ID: 22 글자, 실행할 때마다 달라요
1. 200 mina님, 장바구니 ['책']
2. 200 mina님, 장바구니 ['책', '펜']
3. 401 누구인지 몰라요
4. 401 누구인지 몰라요
5. 401 누구인지 몰라요
6. 200 mina님, 환영해요
7. 200 admin님, 환영해요
```

장바구니는 서버 표에 쌓이고, 카드에는 22글자 번호만 있어요. 지어낸 번호(3번)와 로그아웃한 카드(5번)는 표에 없으니 거절돼요. 반대로 이름을 카드에 직접 적게 한 서버(6, 7번)는 손님이 관리자 이름(`admin`)으로 고쳐 써도 그대로 믿어요.

## 비슷한 것과 견줘 봐요

| | 쿠키 | localStorage | sessionStorage |
|---|---|---|---|
| 서버로 가나 | 맞는 요청마다 저절로 | 안 가요 | 안 가요 |
| 나뉘는 단위 | Domain·Path (포트 구분 없음) | 출처 | 출처 + 탭 |
| 수명 | Expires/Max-Age, 없으면 세션 동안 | 지우기 전까지 | 탭을 닫을 때까지 |
| 페이지 스크립트가 읽나 | HttpOnly면 못 읽어요 | 같은 출처 스크립트는 모두 | 같은 출처 스크립트는 모두 |
| 크기 | 하나에 보통 4KB | 쿠키보다 커요 | 쿠키보다 커요 |

웹 저장소의 크기는 HTML 표준이 숫자로 정하지 않고, 넘치면 오류를 내라고만 해요. MDN은 서버로 보낼 필요 없는 데이터라면 쿠키 대신 웹 저장소나 IndexedDB 같은 저장 API를 쓰라고 권해요.

:::: compare
::: col
**서버 세션(server-side session)**

카드에는 무작위 번호만 있고 상태는 서버 표에 있어요. 서버가 표에서 지우면 그 순간 끝나서 로그아웃이나 강제 종료가 쉬워요. 대신 서버가 표를 들고 있어야 하고, 서버가 여러 대면 같은 표를 같이 봐야 해요.
:::
::: col
**상태를 클라이언트에 두기**

쿠키나 웹 저장소에 상태 자체를 넣어요. 서버는 표가 필요 없어요. 대신 고쳐 쓰기를 막으려면 서버만 만들 수 있는 서명(signature)을 붙여야 하고, 이미 나간 값을 도중에 무르기 어려워요. JWT 문서가 이 방식을 다뤄요.
:::
::::

**서드파티 쿠키(third-party cookie)**도 한 문단으로 짚고 갈게요. 주소창에 보이는 사이트와 도메인이나 스킴이 같은 쿠키를 퍼스트파티 쿠키(first-party cookie), 다른 쿠키를 서드파티 쿠키라고 해요(MDN). 예를 들어 뉴스 사이트(`news.example`) 기사 안에 광고 서버(`ads.example`)의 그림이나 iframe(페이지 안에 박아 넣은 다른 페이지)이 들어 있으면, 그 요청에는 `ads.example` 쿠키가 실리고 새로 생기기도 해요. 같은 광고 서버가 여러 사이트에 박혀 있으면 한 사람을 사이트 너머로 따라다닐 수 있죠. 그래서 Firefox는 기본 설정에서 사이트마다 쿠키 통을 따로 나누고(Total Cookie Protection), Safari도 비슷한 보호(ITP)를 기본으로 켜요. Chrome은 기본으로 막지 않고 시크릿 모드나 사용자 설정에서 막아요(MDN, 2026-12-22 확인). 사이트마다 따로 나눈 통에 담기겠다고 쿠키 쪽에서 고르는 `Partitioned` 속성(CHIPS)도 있어요.

::: fold
**JavaScript를 안다면**

브라우저 개발자 도구 콘솔에서 쿠키와 웹 저장소를 직접 만져 볼 수 있어요. 아래 주석의 값은 위 카드 세 장을 넣은 헤드리스 Chromium의 `https://shop.example/cart` 페이지에서 확인한 값이에요.

```javascript
document.cookie;                       // "cart=3; lang=ko"  ← HttpOnly인 sid는 안 보여요
document.cookie = "theme=dark; Path=/; Max-Age=3600";   // 덮어쓰기가 아니라 카드 한 장 추가
document.cookie;                       // "cart=3; lang=ko; theme=dark"
document.cookie = "sid=fake; Path=/";  // 같은 이름의 HttpOnly 카드는 스크립트가 못 바꿔요
document.cookie;                       // 그대로 "cart=3; lang=ko; theme=dark"

localStorage.setItem("n", 5);
typeof localStorage.getItem("n");      // "string": 숫자도 글자로 저장돼요
sessionStorage.setItem("step", "2");   // 이 탭에서만 보여요. 새 탭에서는 null
```

`document.cookie` 속성은 읽을 때 `Cookie` 헤더처럼 `이름=값` 쌍만 보여 주고, 쓸 때는 `Set-Cookie` 한 줄처럼 받아요. 이미 있는 HttpOnly 쿠키를 스크립트가 같은 이름으로 덮지 못하는 건 RFC 6265 §5.3의 규칙이에요. 같은 출처의 어떤 스크립트든 `localStorage` 값을 읽을 수 있다는 점이 XSS 이야기의 출발점이에요.
:::

## 스스로 확인해 봐요

::: check
가게(`https://shop.example`)가 `Set-Cookie: pref=1; Path=/admin; Secure` 줄을 보냈어요. 다음 요청 중 이 쿠키가 실리는 건 어느 것일까요? `https://shop.example/admin/users`, `https://shop.example/administrator`, `http://shop.example/admin`, `https://m.shop.example/admin`

첫 번째만 실려요. `/administrator` 경로는 `/admin` 다음 글자가 빗금(`/`)이 아니라서 안 맞아요. `http://` 요청은 `Secure` 속성 때문에, `m.shop.example` 호스트는 `Domain` 속성을 안 적은 host-only 쿠키라서 빠져요.
:::

::: check
카드에 이름(`user=mina`)을 적지 않고 22글자 무작위 번호만 넣는 이유를 내 말로 설명해 보세요.

카드는 손님 손에 있어서 고쳐 쓸 수 있어요. 이름을 적으면 관리자 이름(`admin`)으로 바꿔 내밀 수 있죠. 무작위 번호는 고쳐 봤자 서버 표에 없는 번호가 될 뿐이고, 128비트라 맞혀서 남의 번호를 얻을 수도 없어요. 서버가 표에서 지우면 로그아웃도 바로 돼요.
:::

::: check
안 보고 다시 만들어 보기: 세션 ID 쿠키 한 장의 `Set-Cookie` 줄을 써 보고, 속성마다 무엇을 막는지 한 줄씩 붙여 보세요.

예: `Set-Cookie: sid=<무작위 번호>; Path=/; Secure; HttpOnly; SameSite=Lax`. `Domain` 속성은 빼서 이 호스트에만 보내요. `Secure` 속성은 암호화 안 된 통로에서 새는 걸, `HttpOnly` 속성은 스크립트가 읽는 걸, `SameSite=Lax` 속성은 다른 사이트가 시작한 POST에 실리는 걸 막아요. 만료를 안 적으면 세션 쿠키예요.
:::
