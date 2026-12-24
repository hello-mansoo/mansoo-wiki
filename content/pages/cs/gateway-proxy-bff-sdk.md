---
{
  "title": "API 게이트웨이·리버스 프록시·BFF·SDK 구분하기",
  "titleEn": "API Gateway, Reverse Proxy, BFF and SDK",
  "summary": "요청을 직접 끝내는지, 넘겨주는지, 열쇠를 바꿔 끼우는지로 다섯 가지를 구분해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["gateway","reverse-proxy","bff","sdk","architecture"],
  "links": [
    {"to":"cs/http","kind":"builds_on","reason":"HTTP 규격(RFC 9110)이 요청을 받아 넘기는 중개자를 프록시·게이트웨이·터널로 나눠 정의해서, 요청과 헤더를 알아야 게이트웨이와 리버스 프록시가 무엇을 떼고 붙이는지 보여요."},
    {"to":"cs/oauth-oidc","kind":"builds_on","reason":"인증 SDK는 OAuth 로그인을 대신 해 주는 라이브러리이고 BFF는 화면 대신 OAuth 클라이언트가 되는 서버라서, OAuth 흐름을 알면 둘이 토큰을 어디에 두는지 구분돼요."},
    {"to":"cs/bff-token-handler","kind":"then","reason":"게이트웨이와 BFF를 구분하고 나면, BFF가 쿠키를 토큰으로 바꿔 끼우는 토큰 핸들러 패턴을 브라우저 보안 관점에서 자세히 볼 수 있어요."},
    {"to":"ai-llm/ai-gateway","kind":"then","reason":"AI 게이트웨이는 팀 키를 받아 모델 회사의 진짜 키로 바꿔 끼우고 기록을 남기는 나가는 쪽 게이트웨이라서, 게이트웨이를 고르는 다섯 질문이 그대로 적용돼요."},
    {"to":"cs/token-exchange","kind":"related","reason":"중개 서버가 받은 자격 증명을 다른 자격 증명으로 바꿔 끼우는 일을 표준으로 정한 것이 토큰 교환이라서, 게이트웨이가 열쇠를 바꾸는 방식을 더 안전하게 만드는 방법을 알 수 있어요."},
    {"to":"cs/async-jobs-polling","kind":"related","reason":"테스트 작업을 받아 돌리는 API 서버는 오래 걸리는 일을 작업 큐로 넘기고 진행 조회로 답해서, 게이트웨이와 API 서버를 가르는 예시가 비동기 작업 설계로 이어져요."}
  ],
  "sources": [
    {"title":"RFC 9110 HTTP Semantics — §3.6 Origin Server, §3.7 Intermediaries, §7.6.1 Connection, §7.6.3 Via, §15.6.3 502, §15.6.5 504","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"NGINX Reverse Proxy (admin guide)","url":"https://docs.f5.com/nginx/admin-guide/web-server/reverse-proxy/","publisher":"F5 NGINX","kind":"official","accessed":"2026-12-22"},
    {"title":"HTTP Load Balancing (admin guide)","url":"https://docs.f5.com/nginx/admin-guide/load-balancer/http-load-balancer/","publisher":"F5 NGINX","kind":"official","accessed":"2026-12-22"},
    {"title":"Module ngx_http_proxy_module (proxy_pass, proxy_set_header)","url":"https://nginx.org/en/docs/http/ngx_http_proxy_module.html","publisher":"nginx.org","kind":"official","accessed":"2026-12-22"},
    {"title":"API gateways — Azure Architecture Center (updated 2026-01-24)","url":"https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Gateway Offloading pattern (updated 2026-11-21)","url":"https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-offloading","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Gateway Routing pattern (updated 2026-11-19)","url":"https://learn.microsoft.com/en-us/azure/architecture/patterns/gateway-routing","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Backends for Frontends pattern (updated 2026-11-21)","url":"https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Pattern: Backends For Frontends (Sam Newman, 2015)","url":"https://samnewman.io/patterns/architectural/bff/","publisher":"samnewman.io","kind":"article","accessed":"2026-12-22"},
    {"title":"RFC 10017 (BCP 212) OAuth 2.0 for Browser-Based Applications, August 2026 — §6.1 Backend for Frontend, §6.1.3.6 Proxy Restrictions","url":"https://www.rfc-editor.org/rfc/rfc10017","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"What is Amazon API Gateway?","url":"https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"},
    {"title":"What Is an API Gateway? (2026-06-10)","url":"https://konghq.com/blog/learning-center/what-is-an-api-gateway","publisher":"Kong","kind":"article","accessed":"2026-12-22"},
    {"title":"About credential manager in Azure API Management","url":"https://learn.microsoft.com/en-us/azure/api-management/credentials-overview","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Overview of the Microsoft Authentication Library (MSAL)","url":"https://learn.microsoft.com/en-us/entra/identity-platform/msal-overview","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Egress Gateways (Istio traffic management task)","url":"https://istio.io/latest/docs/tasks/traffic-management/egress/egress-gateway/","publisher":"Istio","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

내가 만든 서버를 누가 보고 "그거 게이트웨이죠?"라고 물으면 뭐라고 답할까요? 요청을 받아서 다른 서버로 넘기는 엔드포인트가 몇 개 있으면 게이트웨이일까요? 로그인을 도와주는 라이브러리를 나눠 주면 그건 프록시일까요?

게이트웨이, 리버스 프록시, BFF, SDK는 모두 "두 프로그램 사이"에 있어서 자주 섞여 불려요. 이름을 헐겁게 쓰면 두 가지 일이 생겨요. 작은 서버를 게이트웨이라고 부풀리거나, 반대로 진짜 게이트웨이 역할을 하는 부품을 놓쳐요. 놓친 부품에는 인증, 한도, 감사 기록 같은 규칙이 빠지기 쉬워요.

이 페이지는 다섯 가지 이름을 공식 정의로 먼저 잡고, 어떤 시스템에든 대 볼 수 있는 **질문 다섯 개**를 드려요. 그다음 가상의 사내 플랫폼 하나를 부품별로 판정해 봐요.

## 이름부터 알고 가요

- **중개자(intermediary)**: HTTP 요청이 여러 연결을 거쳐 가게 하는 프로그램이에요. HTTP 규격(RFC 9110 §3.7)은 흔한 모양을 프록시, 게이트웨이, 터널 세 가지로 나눠요.
- **원 서버(origin server)**: 어떤 자원에 대해 권위 있는 응답을 직접 만들어 낼 수 있는 프로그램이에요(RFC 9110 §3.6). 요청이 끝나는 곳이죠.
- **API 서버(API server)**: 이 페이지에서는 업무 로직을 돌려 답을 만드는 원 서버를 가리켜요. 업무 로직(business logic)은 그 서비스만의 규칙이에요. 어떤 테스트를 돌릴지 고르기, 주문의 주인 확인하기 같은 것들이요.
- **리버스 프록시(reverse proxy)**: 서버들 앞에 서서 요청을 대신 받아 뒤의 서버(upstream)로 넘기는 중개자예요. RFC 9110은 이것을 **게이트웨이(gateway)**라고 부르고 "리버스 프록시라고도 한다"고 적어요. 클라이언트에게는 원 서버처럼 보이지만, 받은 요청을 고쳐 안쪽 서버로 넘겨요. 부하 분산(load balancing), TLS 끝내기(TLS termination), 캐시에 흔히 써요. 예를 들어 NGINX는 서버 묶음에 넘길 때 따로 정하지 않으면 돌아가며(round robin) 골라요.
- **포워드 프록시(forward proxy)**: RFC 9110에서 그냥 "프록시"라고 부르는 것이에요. **클라이언트가 설정으로 골라** 쓰는 중개자예요. 리버스 프록시는 서버 쪽이 세우고, 포워드 프록시는 보내는 쪽이 골라요.
- **API 게이트웨이(API gateway)**: 여러 백엔드 API 앞에 선 **한 입구**예요. Azure 아키텍처 센터는 리버스 프록시처럼 요청을 알맞은 서비스로 보내면서 인증, TLS 끝내기, 속도 제한 같은 **교차 관심사(cross-cutting concerns)**를 함께 맡는 것으로 설명해요. 교차 관심사는 여러 서비스가 똑같이 필요한 일이에요. Kong은 요청·응답 바꾸기(transformation)와 기록도 꼽고, Azure API Management는 바깥 서비스로 넘길 요청에 저장해 둔 액세스 토큰을 붙여 줘요. 이것을 흔히 자격 증명 주입(credential injection)이라고 해요. AWS는 API Gateway를 뒤쪽 서비스의 데이터와 업무 로직에 닿는 "정문(front door)"이라고 불러요. 업무 로직은 문 뒤에 있다는 뜻이죠. Azure 문서도 "업무 로직은 절대 게이트웨이로 옮기지 말라"고 해요.
- **나가는 쪽 게이트웨이(egress gateway)**: 안에서 **밖으로 나가는** 요청이 모두 지나는 출구예요. Istio 문서는 "메시(mesh)에서 나가는 출구를 정하는 것"이라고 설명해요.
- **BFF(Backend for Frontend)**: 화면(프런트엔드) **하나만을 위한** 백엔드예요. Sam Newman은 "범용 API 백엔드 대신 사용자 경험마다 백엔드 하나"라고 정의하고, 대개 그 화면을 만드는 팀이 맡는다고 해요. 여러 서비스를 대신 불러 모아(aggregation) 화면에 맞는 모양으로 돌려줘요. IETF RFC 10017(2026년 8월)은 브라우저 앱의 BFF를 **OAuth 클라이언트**로 정의해요. 토큰은 BFF가 서버 쪽에 들고, 브라우저는 쿠키 세션만 가져요.
- **인증 SDK(authentication SDK)**: SDK는 소프트웨어 개발 도구 모음(Software Development Kit)이에요. 인증 SDK는 **부르는 쪽 앱 안에서** 돌면서 로그인하고, 토큰을 보관하고, 내가 보내는 요청에 토큰을 붙여 주는 라이브러리예요. Microsoft의 MSAL이 대표적이에요. 토큰 캐시를 들고 만료가 가까우면 새로 받아요. 남의 요청을 받지 않으니 **넘겨주는 것이 없어요**.

비유하면 회사 건물이에요. **리버스 프록시는 1층 안내 데스크**예요. 손님은 데스크에 말하고, 데스크가 알맞은 층으로 보내요. 일은 안 해요. **API 게이트웨이는 보안 게이트가 붙은 안내 데스크**예요. 출입증을 확인하고, 방문객 수를 세고, 방문 기록을 적고, 안쪽 문을 여는 카드를 대신 대 줘요. **BFF는 사장님 한 분 전담 비서**예요. 사장님 열쇠를 맡아 두고, 여러 부서를 돌아 필요한 것만 모아 와요. **인증 SDK는 내 지갑 속 출입 카드 지갑**이에요. 내가 문을 지날 때 내 카드를 대 줄 뿐, 남의 우편물은 받지 않아요. **API 서버는 실제로 일하는 부서 사무실**이고, **나가는 쪽 게이트웨이는 우편실**이에요. 밖으로 나가는 우편이 모두 거기를 지나고, 우편실이 회사 직인을 찍고 발송 대장에 적어요.

## 처음엔 이렇게 생겼어요

가상의 사내 테스트 플랫폼이 있어요. 부품은 네 개예요.

| 부품 | 하는 일 |
|---|---|
| 테스트 서버(`qa-api`) | `POST /jobs` 요청을 받으면 테스트를 골라 작업으로 돌려요. `GET /issues/*` 같은 몇 엔드포인트는 사내 이슈 트래커로 거의 그대로 넘겨요 |
| 인증 SDK(`qa-sdk`) | 다른 사내 도구가 가져다 쓰는 라이브러리예요. 로그인해서 받은 토큰을 테스트 서버로 가는 요청에 붙여요 |
| 나가는 프록시(`egress-proxy`) | 테스트 서버가 밖으로 부르는 요청이 모두 지나가요. 내부 서비스 토큰을 떼고 외부 API의 진짜 키를 붙인 뒤, 감사 기록을 한 줄 남겨요 |
| 외부 메신저 API | 작업이 끝나면 알림을 받는 바깥 서비스예요. 진짜 키는 나가는 프록시의 금고에만 있어요 |

이 플랫폼에 요청 세 개가 차례로 들어와요. 도구가 보내는 작업 요청, 도구가 보내는 이슈 조회, 그리고 작업 중에 테스트 서버가 밖으로 보내는 알림이에요.

## 한 칸씩 따라가 봐요

판정 규칙은 이래요. **부품마다, 아니 엔드포인트마다 다섯 질문을 차례로 물어요.**

1. 업무 로직을 돌려요?
2. 요청이 여기서 끝나요(최종 목적지예요)?
3. 자격 증명을 들고 있거나 바꿔 끼워요?
4. 요청을 거의 그대로 넘겨요?
5. 누가, 무엇에 닿으려고 불러요?

::: sketch
```json
{"caption": "가상의 테스트 플랫폼을 다섯 질문으로 판정해요: 테스트 서버는 API 서버, 나가는 프록시가 게이트웨이예요", "kind": "frames", "width": 940, "height": 650, "frames": [{"title": "처음", "add": [{"id": "tool", "type": "box", "x": 20, "y": 40, "w": 150, "h": 230}, {"id": "tool_t", "type": "text", "x": 32, "y": 64, "label": "사내 도구", "size": 19}, {"id": "sdk", "type": "box", "x": 32, "y": 96, "w": 126, "h": 96, "label": "인증 SDK", "size": 19}, {"id": "api", "type": "box", "x": 320, "y": 40, "w": 280, "h": 240}, {"id": "api_t", "type": "text", "x": 334, "y": 64, "label": "테스트 서버 qa-api", "size": 19}, {"id": "epA", "type": "box", "x": 334, "y": 90, "w": 252, "h": 44, "label": "GET /issues/* 넘김", "size": 18}, {"id": "epB", "type": "box", "x": 334, "y": 150, "w": 252, "h": 44, "label": "POST /jobs 일함", "size": 18}, {"id": "tracker", "type": "box", "x": 720, "y": 90, "w": 200, "h": 44, "label": "이슈 트래커", "size": 19}, {"id": "egress", "type": "box", "x": 720, "y": 220, "w": 200, "h": 44, "label": "나가는 프록시", "size": 19}, {"id": "msg", "type": "box", "x": 720, "y": 300, "w": 200, "h": 44, "label": "외부 메신저 API", "size": 19}, {"id": "side", "type": "box", "x": 560, "y": 360, "w": 360, "h": 130}, {"id": "side_t", "type": "text", "x": 576, "y": 384, "label": "나가는 프록시의 금고·기록", "size": 18}, {"id": "vault", "type": "text", "x": 576, "y": 424, "label": "금고: 메신저 키 msg-key", "size": 18}, {"id": "audit", "type": "text", "x": 576, "y": 460, "label": "기록: 아직 없음", "size": 18}, {"id": "head", "type": "text", "x": 20, "y": 512, "label": "판정표  ①로직 ②목적지 ③자격 증명 ④그대로 넘김", "size": 18}, {"id": "card", "type": "box", "x": 20, "y": 360, "w": 520, "h": 130, "tone": "yellow", "fill": "hachure"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "요청 카드: 아직 없음", "size": 19}], "note": "가상의 사내 테스트 플랫폼이에요. 왼쪽 사내 도구 안에 인증 SDK가 있고, 가운데 테스트 서버, 오른쪽에 이슈 트래커와 나가는 프록시, 외부 메신저 API가 있어요. 메신저의 진짜 키는 ==나가는 프록시의 금고==에만 있어요.", "guess": {"ask": "도구가 테스트 서버를 부를 때, 토큰은 누가 붙일까요?", "choices": ["도구 안의 SDK", "테스트 서버", "나가는 프록시"], "answer": ["도구 안의 SDK"]}}, {"title": "① SDK가 토큰을 붙여요", "add": [{"id": "sdk", "type": "box", "x": 32, "y": 96, "w": 126, "h": 96, "label": "인증 SDK", "tone": "red", "size": 19}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "요청 카드 ①: 사내 도구 안에서", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "POST /jobs  {suite: login}", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "+ Authorization: Bearer tok-A (SDK가 붙임)", "size": 18}, {"id": "c3", "type": "text", "x": 36, "y": 474, "label": "⑤ 사내 도구가 테스트를 돌리려고", "size": 18}, {"id": "r_sdk", "type": "text", "x": 20, "y": 544, "label": "인증 SDK: ①✕ ②✕ ③내 토큰을 붙임 ④넘길 것 없음 → 라이브러리", "size": 18, "tone": "red"}], "note": "도구 코드가 SDK 함수를 부르면, SDK가 로그인해서 받아 둔 토큰(**tok-A**)을 요청에 붙여요. SDK는 도구 ==안에서== 도는 함수라서 남의 요청을 받지 않아요. 넘겨주는 것이 없으니 중개자가 아니라 라이브러리예요.", "guess": {"ask": "POST /jobs 요청을 받은 테스트 서버는 무엇을 할까요?", "choices": ["테스트를 직접 돌려요", "다른 서버로 넘겨요"], "answer": ["테스트를 직접 돌려요"]}}, {"title": "② 작업 요청", "add": [{"id": "sdk", "type": "box", "x": 32, "y": 96, "w": 126, "h": 96, "label": "인증 SDK", "size": 19}, {"id": "epB", "type": "box", "x": 334, "y": 150, "w": 252, "h": 44, "label": "POST /jobs 일함", "tone": "red", "size": 18}, {"id": "job", "type": "box", "x": 334, "y": 220, "w": 252, "h": 44, "label": "job-7 실행 중", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "a_jobs", "type": "arrow", "x": 170, "y": 172, "x2": 334, "y2": 172, "size": 18, "label": "작업 요청", "tone": "red"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "요청 카드 ②: 사내 도구 → 테스트 서버", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "POST /jobs 요청은 테스트 서버에서 끝나요", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "답: 202 작업 번호 job-7", "size": 18}, {"id": "r_sdk", "type": "text", "x": 20, "y": 544, "label": "인증 SDK: ①✕ ②✕ ③내 토큰을 붙임 ④넘길 것 없음 → 라이브러리", "size": 18}, {"id": "r_jobs", "type": "text", "x": 20, "y": 574, "label": "POST /jobs: ①○ ②○ ③토큰 확인 ④✕ → API 서버", "size": 18, "tone": "red"}], "note": "요청이 테스트 서버의 POST /jobs 엔드포인트에서 ==끝나요==. 서버가 어떤 테스트를 돌릴지 고르고 작업(**job-7**)을 만들어요. 업무 로직이 있고 최종 목적지이니 이 엔드포인트는 API 서버예요. 오래 걸리는 일이라 202 응답과 작업 번호만 먼저 돌려줘요.", "guess": {"ask": "GET /issues/42 요청의 답은 누가 만들까요?", "choices": ["테스트 서버", "이슈 트래커"], "answer": ["이슈 트래커"]}}, {"title": "③ 이슈 조회", "add": [{"id": "epA", "type": "box", "x": 334, "y": 90, "w": 252, "h": 44, "label": "GET /issues/* 넘김", "tone": "red", "size": 18}, {"id": "epB", "type": "box", "x": 334, "y": 150, "w": 252, "h": 44, "label": "POST /jobs 일함", "size": 18}, {"id": "tracker", "type": "box", "x": 720, "y": 90, "w": 200, "h": 44, "label": "이슈 트래커", "tone": "red", "size": 19}, {"id": "a_jobs", "type": "arrow", "x": 170, "y": 172, "x2": 334, "y2": 172, "size": 18, "label": "작업 요청", "tone": "gray"}, {"id": "a_issues", "type": "arrow", "x": 170, "y": 112, "x2": 334, "y2": 112, "size": 18, "label": "이슈 조회", "tone": "red"}, {"id": "a_fwd", "type": "arrow", "x": 586, "y": 112, "x2": 720, "y2": 112, "size": 18, "label": "그대로", "tone": "red"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "요청 카드 ③: 도구 → 테스트 서버 → 트래커", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "GET /issues/42  거의 그대로 (+Via)", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "답은 이슈 트래커가 만들어요", "size": 18}, {"id": "c3", "type": "text", "x": 36, "y": 474, "label": "⑤ 사내 도구가 이슈 트래커에 닿으려고", "size": 18}, {"id": "r_jobs", "type": "text", "x": 20, "y": 574, "label": "POST /jobs: ①○ ②○ ③토큰 확인 ④✕ → API 서버", "size": 18}, {"id": "r_issues", "type": "text", "x": 20, "y": 604, "label": "GET /issues/*: ①✕ ②✕ ③✕ ④○ → 이 부분만 게이트웨이처럼", "size": 18, "tone": "red"}], "note": "같은 서버의 다른 엔드포인트예요. 테스트 서버는 이 요청에 ==업무 로직을 쓰지 않고== 거의 그대로 이슈 트래커로 넘겨요. 답도 이슈 트래커가 만들어요. 이 엔드포인트만 보면 리버스 프록시, 곧 게이트웨이처럼 동작해요.", "guess": {"ask": "알림을 보낼 때 메신저의 진짜 키는 누가 들고 있을까요?", "choices": ["테스트 서버", "나가는 프록시", "사내 도구"], "answer": ["나가는 프록시"]}}, {"title": "④ 밖으로 가는 알림", "add": [{"id": "epA", "type": "box", "x": 334, "y": 90, "w": 252, "h": 44, "label": "GET /issues/* 넘김", "size": 18}, {"id": "tracker", "type": "box", "x": 720, "y": 90, "w": 200, "h": 44, "label": "이슈 트래커", "size": 19}, {"id": "job", "type": "box", "x": 334, "y": 220, "w": 252, "h": 44, "label": "job-7 끝, 알림 보내요", "tone": "red", "size": 18}, {"id": "a_issues", "type": "arrow", "x": 170, "y": 112, "x2": 334, "y2": 112, "size": 18, "label": "이슈 조회", "tone": "gray"}, {"id": "a_fwd", "type": "arrow", "x": 586, "y": 112, "x2": 720, "y2": 112, "size": 18, "label": "그대로", "tone": "gray"}, {"id": "a_out", "type": "arrow", "x": 586, "y": 242, "x2": 720, "y2": 242, "size": 18, "label": "알림", "tone": "red"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "요청 카드 ④: 테스트 서버 → 나가는 프록시", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "POST /messages  \"job-7 통과\"", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "Authorization: Bearer svc-qa (내부 토큰)", "size": 18}, {"id": "c3", "type": "text", "x": 36, "y": 474, "label": "⑤ 테스트 서버가 외부 메신저에 닿으려고", "size": 18}, {"id": "r_issues", "type": "text", "x": 20, "y": 604, "label": "GET /issues/*: ①✕ ②✕ ③✕ ④○ → 이 부분만 게이트웨이처럼", "size": 18}], "note": "작업이 끝나서 테스트 서버가 메신저로 알림을 보내요. 테스트 서버는 메신저 키를 모르고, 내부 서비스 토큰(**svc-qa**)만 붙여 나가는 프록시로 보내요. 이번엔 테스트 서버가 ==부르는 쪽==이에요.", "guess": {"ask": "나가는 프록시가 요청에서 바꿔 끼우는 것은?", "choices": ["메시지 본문", "자격 증명"], "answer": ["자격 증명"]}}, {"title": "⑤ 열쇠 교체와 기록", "add": [{"id": "egress", "type": "box", "x": 720, "y": 220, "w": 200, "h": 44, "label": "나가는 프록시", "tone": "red", "size": 19}, {"id": "msg", "type": "box", "x": 720, "y": 300, "w": 200, "h": 44, "label": "외부 메신저 API", "tone": "red", "size": 19}, {"id": "vault", "type": "text", "x": 576, "y": 424, "label": "금고: msg-key 꺼내 붙임", "size": 18, "tone": "red"}, {"id": "audit", "type": "text", "x": 576, "y": 460, "label": "기록: job-7 → 메신저 200", "size": 18, "tone": "red"}, {"id": "job", "type": "box", "x": 334, "y": 220, "w": 252, "h": 44, "label": "job-7 끝, 알림 보내요", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "a_out", "type": "arrow", "x": 586, "y": 242, "x2": 720, "y2": 242, "size": 18, "label": "알림", "tone": "gray"}, {"id": "a_msg", "type": "arrow", "x": 820, "y": 264, "x2": 820, "y2": 300, "size": 18, "tone": "red"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "요청 카드 ⑤: 나가는 프록시 → 메신저", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "- Bearer svc-qa   + API 키 msg-key", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "본문은 그대로, 감사 기록 한 줄", "size": 18}, {"id": "r_egress", "type": "text", "x": 20, "y": 634, "label": "나가는 프록시: ①✕ ②✕ ③키 교체 ④○ + 기록 → 게이트웨이", "size": 18, "tone": "red"}], "note": "나가는 프록시가 내부 토큰을 떼고 ==금고의 메신저 키==를 붙여요. 본문은 손대지 않고, 감사 기록을 한 줄 남긴 뒤 메신저로 넘겨요. 업무 로직 없이 자격 증명 바꾸기와 기록을 맡으니, 이 플랫폼의 **게이트웨이**는 이 프록시예요."}, {"title": "정리", "remove": ["a_jobs", "a_issues", "a_fwd", "a_out", "a_msg"], "add": [{"id": "egress", "type": "box", "x": 720, "y": 220, "w": 200, "h": 44, "label": "나가는 프록시", "size": 19}, {"id": "msg", "type": "box", "x": 720, "y": 300, "w": 200, "h": 44, "label": "외부 메신저 API", "size": 19}, {"id": "vault", "type": "text", "x": 576, "y": 424, "label": "금고: msg-key 꺼내 붙임", "size": 18}, {"id": "audit", "type": "text", "x": 576, "y": 460, "label": "기록: job-7 → 메신저 200", "size": 18}, {"id": "card", "type": "box", "x": 20, "y": 360, "w": 520, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "정리", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "테스트 서버 = API 서버 (+ 넘기는 곳 몇 개)", "size": 18, "tone": "blue"}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "나가는 프록시 = 게이트웨이 (나가는 쪽)", "size": 18, "tone": "blue"}, {"id": "c3", "type": "text", "x": 36, "y": 474, "label": "SDK = 라이브러리 · BFF는 이 그림에 없어요", "size": 18, "tone": "blue"}, {"id": "r_jobs", "type": "text", "x": 20, "y": 574, "label": "POST /jobs: ①○ ②○ ③토큰 확인 ④✕ → API 서버", "size": 18, "tone": "blue"}, {"id": "r_egress", "type": "text", "x": 20, "y": 634, "label": "나가는 프록시: ①✕ ②✕ ③키 교체 ④○ + 기록 → 게이트웨이", "size": 18, "tone": "blue"}], "note": "판정을 모아 봐요. 테스트 서버는 ==API 서버==이고, 넘기는 엔드포인트 몇 개만 게이트웨이처럼 동작해요. 게이트웨이라고 부를 부품은 나가는 프록시예요. SDK는 도구 안의 라이브러리이고, 화면 하나를 위해 토큰을 들어 주는 서버가 없으니 BFF는 없어요."}]}
```
:::

노란 카드가 지금 움직이는 요청이고, 빨간 화살표가 방금 지나간 길이에요. 아래쪽 판정표에 부품마다 다섯 질문의 답과 이름이 한 줄씩 쌓여요.

## 왜 이렇게 돼요?

1. **HTTP는 처음부터 중간에 누가 끼는 걸 허용해요.** RFC 9110 §3.7은 요청 하나가 여러 연결을 거쳐 원 서버에 닿을 수 있다고 해요. 중간에 선 것들은 이름이 달라도 "받아서 넘긴다"는 점이 같아요. 그래서 "넘기느냐, 끝내느냐"가 첫 갈림길이에요.
2. **넘기는 자리는 공통 일을 맡기 좋아요.** 모든 요청이 지나는 곳에서 인증, 한도, 기록을 한 번만 하면 뒤의 서비스마다 같은 코드를 쓰지 않아도 돼요. Azure는 이것을 게이트웨이 오프로딩(gateway offloading)이라고 불러요.
3. **그런데 업무 로직이 들어가면 입구가 서비스에 묶여요.** 서비스 규칙이 바뀔 때마다 게이트웨이를 다시 배포해야 하거든요. 그래서 Azure 문서는 업무 로직을 게이트웨이로 옮기지 말라고 하고, 서비스 전용 로직이 게이트웨이에 들어가야 하는 경우에는 이 패턴이 맞지 않는다고 해요.
4. **BFF는 화면 하나에 묶이는 게 목적이에요.** 그 화면 팀이 맡아서 화면에 맞게 모으고 다듬어요. 그 대신 Azure는 인가, 모니터링 같은 공통 기능은 BFF 밖으로 빼라고 해요. RFC 10017은 BFF를 게이트웨이나 리버스 프록시와 헷갈리지 않게, BFF가 화면 대신 **OAuth 클라이언트**가 된다는 점을 기억하라고 해요.
5. **SDK는 요청을 받는 자리에 서지 않아요.** 부르는 쪽 프로세스 안에서 함수로 돌아요. 그래서 중개자가 아니에요. 토큰을 붙이는 일은 같아도, 게이트웨이는 남의 요청에 붙이고 SDK는 내 요청에 붙여요.

::: why
이름은 생김새가 아니라 **자리와 역할**로 정해져요. 요청을 끝내면 API 서버, 공통 검사를 하며 여러 API 앞에서 넘기면 API 게이트웨이, 검사 없이 받아 넘기면 리버스 프록시, 화면 하나를 위해 토큰을 들고 모아 오면 BFF, 부르는 쪽 안에서 토큰을 붙이면 SDK예요.
:::

## 이럴 땐 조심해요

- **같은 단어, 두 층위.** RFC 9110의 "게이트웨이"는 HTTP 수준에서 리버스 프록시와 같은 말이에요. 제품이나 패턴으로서의 "API 게이트웨이"는 그 위에 인증, 한도, 변환 같은 정책을 얹은 것이에요. 설명할 때 어느 뜻인지 먼저 밝히면 오해가 줄어요.
- **방향을 말해요.** 나가는 프록시처럼 보내는 쪽이 골라서 쓰는 중개자는 HTTP 용어로는 포워드 프록시이고, 아키텍처 용어로는 나가는 쪽 게이트웨이예요. 둘 다 맞는 말이니 "들어오는 쪽인지 나가는 쪽인지"를 붙여 말해요.
- **판정은 상자가 아니라 엔드포인트마다 해요.** RFC 9110 §3.7은 한 중개자가 요청에 따라 원 서버, 프록시, 게이트웨이, 터널 사이를 오갈 수 있다고 해요. 테스트 서버가 바로 그래요. 대부분은 API 서버이고, 넘기는 엔드포인트만 게이트웨이처럼 동작해요.
- **게이트웨이를 돌아가는 길을 막아요.** 뒤의 서비스가 게이트웨이를 거치지 않은 요청도 받으면, 인증·한도·기록이 그 길에서 모두 사라져요(Azure, Gateway Offloading).
- **넘겨받은 헤더를 신원 증명으로 믿지 마세요.** 게이트웨이가 붙였다는 `X-User` 같은 헤더는, 요청이 게이트웨이를 거치지 않고 오면 누구나 써 넣을 수 있어요. 게이트웨이와 뒤 서비스 사이도 따로 인증해야 해요(같은 문서).
- **BFF가 아무 곳으로나 넘기면 토큰이 새요.** RFC 10017 §6.1.3.6은 BFF가 허용 목록에 있는 목적지로만 넘겨야 한다고(MUST) 해요. 그러지 않으면 공격자가 BFF를 자기 서버로 돌려 사용자의 액세스 토큰을 빼 갈 수 있어요.
- **입구가 하나면 그 입구가 약점이 돼요.** 게이트웨이는 요청마다 한 번 더 거치는 단계(hop)라서 지연이 늘고, 멈추면 뒤가 다 멈춰요. 여러 대로 돌리고 최대 부하에 맞춰 준비해요.
- **502 응답과 504 응답은 중개자의 말이에요.** 502 Bad Gateway 응답은 게이트웨이나 프록시가 안쪽 서버에서 이상한 응답을 받았다는 뜻이고, 504 Gateway Timeout 응답은 제때 응답을 못 받았다는 뜻이에요(RFC 9110 §15.6.3, §15.6.5).

**API 서버에서 게이트웨이를 떼어 낼 때.** 테스트 서버의 넘기는 엔드포인트가 몇 개뿐이면 그대로 둬도 괜찮아요. 그런데 **부르는 사람들이 테스트 서버 자체의 기능이 아니라 그 뒤의 서비스에 닿으려고 테스트 서버를 부르기 시작하면** 떼어 낼 때가 온 거예요. 아래 신호는 Azure 문서가 드는 주의점(서비스와 입구가 묶임, 변경 병목, 단일 장애점)에서 끌어낸 판단 기준이에요.

- 들어오는 요청 중 넘기는 요청이 대부분이 돼요.
- 다른 팀 서비스가 바뀔 때마다 테스트 서버의 넘기는 경로 목록을 고쳐 다시 배포해요.
- 넘기는 쪽에도 인증, 한도, 감사 기록 같은 공통 규칙이 필요해져요.
- 넘기는 쪽에 필요한 규모나 가용성이 테스트 실행 쪽과 달라져요.

그러면 넘기는 경로는 전용 게이트웨이로 옮기고, 테스트 서버에는 테스트 업무만 남겨요.

## 비슷한 것과 견줘 봐요

다섯 질문으로 한 번에 견줘 볼게요.

| | 리버스 프록시 | API 게이트웨이 | BFF | 인증 SDK | API 서버 |
|---|---|---|---|---|---|
| 어디서 돌아요 | 서버들 앞 | 여러 API 앞의 한 입구 | 화면 하나 전용 서버 | 부르는 쪽 앱 안 | 서버 |
| ① 업무 로직 | 없어요 | 없어요(넣지 말라고 해요) | 화면 전용 로직만(모으기, 모양 맞추기) | 없어요 | 있어요 |
| ② 최종 목적지 | 아니에요 | 아니에요(거절은 직접 답해요) | 대개 아니에요(뒤 API를 불러요) | 아니에요(보내는 쪽이에요) | 맞아요 |
| ③ 자격 증명 | 사용자 것은 보통 안 다뤄요(TLS를 끝내면 서버 인증서는 들어요) | 확인하고, 뒤쪽용으로 바꿔 끼우기도 해요 | 사용자 토큰을 들고 쿠키를 토큰으로 바꿔요 | 내 토큰을 받아 보관하고 붙여요 | 받은 것을 확인해요 |
| ④ 그대로 넘김 | 네 | 네(검사 뒤에) | 일부(모아서 새로 만들기도 해요) | 넘길 게 없어요 | 아니요 |
| ⑤ 누가, 무엇에 닿으려고 | 클라이언트가 "그 사이트"에 | 여러 클라이언트가 뒤의 여러 API에 | 한 화면이 자기 데이터에 | 내 코드가 API에 | 클라이언트가 이 서버의 기능에 |

:::: compare
::: col
**API 게이트웨이**

여러 클라이언트가 함께 쓰는 입구예요. 인증, 한도, 기록처럼 모두에게 같은 일을 해요. Azure는 보안처럼 전문성이 필요한 공통 일을 전담 팀이 맡을 수 있다는 점을 장점으로 꼽아요.
:::
::: col
**BFF**

화면 하나만 쓰는 백엔드예요. 그 화면에 맞게 여러 API를 모으고, 사용자 토큰을 들어요. 그 화면 팀이 맡아요.
:::
::::

부하 분산기(load balancer)와도 견줘 볼 만해요. Kong은 4계층(TCP/UDP)에서 일하는 전통적인 부하 분산기는 요청 내용을 모른다고 설명해요. API 게이트웨이는 내용을 보고 경로, 인증, 한도를 정하고, 부하 분산은 그중 한 기능이에요.

넷을 한 줄로 세워 코드로 돌려 볼게요. 각 부품이 요청에서 무엇을 떼고 붙이는지, 누가 직접 답하는지 찍어요. 실제로는 순서와 개수가 시스템마다 달라요. SDK는 이 줄에 없어요. 요청을 받는 쪽이 아니라 보내는 쪽(브라우저나 도구) 안에 있으니까요.

```python
SESSIONS = {"s1": "tok-mina", "s2": "tok-old"}     # BFF: 쿠키 속 세션 → 그 사람의 액세스 토큰
TOKENS = {"tok-mina": "mina"}                       # 살아 있는 토큰 → 사용자 (tok-old는 만료)
ORDERS = {"7": {"owner": "mina", "item": "우산"}}   # 업무 데이터는 API 서버만 가져요
log = []                                            # 게이트웨이의 기록

def changes(before, after):                         # 무엇을 떼고 붙였는지 글로 적어요
    b, a = before["headers"], after["headers"]
    out = [f"-{k}" for k in b if k not in a] + [f"+{k}: {a[k]}" for k in a if k not in b]
    if before["path"] != after["path"]:
        out.append(f"(경로 {before['path']} → {after['path']})")
    return " ".join(out)

def reverse_proxy(req):        # 서버 앞에서 받아 넘겨요
    out = {"path": req["path"], "headers": dict(req["headers"])}
    out["headers"].pop("Connection", None)          # 이 연결에만 쓰는 헤더는 떼요
    out["headers"]["Via"] = "1.1 front"             # 거쳐 간 흔적을 남겨요
    return "넘김", out

def bff(req):                  # 화면 하나 전용: 쿠키를 토큰으로 바꿔 끼워요
    token = SESSIONS.get(req["headers"].get("Cookie", "").removeprefix("session="))
    if token is None:
        return "답함", (401, "로그인이 필요해요")
    out = {"path": req["path"].removeprefix("/api"), "headers": dict(req["headers"])}
    del out["headers"]["Cookie"]
    out["headers"]["Authorization"] = "Bearer " + token
    return "넘김", out

def gateway(req):              # 여러 API 앞의 한 입구: 공통 검사만 해요
    user = TOKENS.get(req["headers"].get("Authorization", "").removeprefix("Bearer "))
    log.append(f"{req['path']} {user or '?'}")
    if user is None:
        return "답함", (401, "모르는 토큰이에요")
    out = {"path": req["path"], "headers": dict(req["headers"])}
    out["headers"]["X-Request-Id"] = f"r-{len(log)}"
    return "넘김", out

def api_server(req):           # 최종 목적지: 업무 규칙으로 답을 만들어요
    user = TOKENS.get(req["headers"]["Authorization"].removeprefix("Bearer "))
    order = ORDERS.get(req["path"].split("/")[-1])
    if order is None or order["owner"] != user:     # 남의 주문은 없는 셈 쳐요
        return "답함", (404, "그런 주문이 없어요")
    return "답함", (200, {"item": order["item"]})

CHAIN = [("리버스 프록시", reverse_proxy), ("BFF", bff), ("API 게이트웨이", gateway), ("API 서버", api_server)]

def send(cookie):
    req = {"path": "/api/orders/7",
           "headers": {"Host": "shop.example", "Connection": "keep-alive", "Cookie": cookie}}
    for name, handler in CHAIN:
        kind, result = handler(req)
        if kind == "답함":
            print(f"  {name}: 답함 {result[0]} {result[1]}")
            return
        print(f"  {name}: 넘김 {changes(req, result)}")
        req = result

print("요청 1: 세션 s1")
send("session=s1")
print("요청 2: 세션 s2 (토큰이 만료됨)")
send("session=s2")
print("게이트웨이 기록:", log)
```

실행 결과

```text
요청 1: 세션 s1
  리버스 프록시: 넘김 -Connection +Via: 1.1 front
  BFF: 넘김 -Cookie +Authorization: Bearer tok-mina (경로 /api/orders/7 → /orders/7)
  API 게이트웨이: 넘김 +X-Request-Id: r-1
  API 서버: 답함 200 {'item': '우산'}
요청 2: 세션 s2 (토큰이 만료됨)
  리버스 프록시: 넘김 -Connection +Via: 1.1 front
  BFF: 넘김 -Cookie +Authorization: Bearer tok-old (경로 /api/orders/7 → /orders/7)
  API 게이트웨이: 답함 401 모르는 토큰이에요
게이트웨이 기록: ['/orders/7 mina', '/orders/7 ?']
```

리버스 프록시는 이 연결에만 쓰는 `Connection` 헤더를 떼고 `Via` 헤더를 붙였어요. RFC 9110이 중개자에게 시키는 일이에요(§7.6.1, §7.6.3). 실제 NGINX도 따로 정하지 않으면 `Host` 헤더를 뒤 서버 이름으로, `Connection` 헤더를 `close` 값으로 바꿔 넘겨요. BFF는 쿠키를 떼고 토큰을 붙였어요. RFC 10017 §6.1.1이 설명하는 BFF의 일 그대로예요. 게이트웨이는 기록을 남기고 추적 번호를 붙였을 뿐, 답을 직접 만든 건 거절(401)할 때뿐이에요. 우산이라는 업무 데이터로 답한 곳은 API 서버 하나예요.

::: fold
**JavaScript를 안다면**

Express 미들웨어처럼 "요청을 받아 고쳐 넘기는 함수"가 프록시이고, `fetch` 함수를 감싸 토큰을 붙이는 함수가 SDK예요. 둘 다 헤더를 붙이지만, 프록시는 남의 요청을 받고 SDK는 내가 보낼 요청을 만들어요.

```javascript
// SDK: 내 앱 안에서 돌아요. 요청을 받지 않고, 내가 보내는 요청에 토큰을 붙여요.
function makeSdk(getToken, send) {
  return (path) => send({ path, headers: { Authorization: `Bearer ${getToken()}` } });
}

// 리버스 프록시: 남의 요청을 받아서, 조금 고쳐 넘겨요.
function makeProxy(upstream) {
  return (req) => upstream({ ...req, headers: { ...req.headers, Via: "1.1 front" } });
}

// API 서버: 받은 요청에 답을 만들어요.
const apiServer = (req) => `200 ${req.path} ${JSON.stringify(req.headers)}`;

const call = makeSdk(() => "tok-mina", makeProxy(apiServer));
console.log(call("/orders/7"));
```

실행 결과

```text
200 /orders/7 {"Authorization":"Bearer tok-mina","Via":"1.1 front"}
```
:::

## 스스로 확인해 봐요

::: check
웹 화면 전용 서버가 브라우저 쿠키를 받아 세션에서 사용자 토큰을 찾고, 쿠키를 떼고 토큰을 붙여 주문 API로 넘겨요. 다섯 질문으로 판정해 보세요.

① 업무 로직은 없어요. ② 최종 목적지가 아니에요. ③ 사용자 토큰을 들고 쿠키를 토큰으로 바꿔요. ④ 거의 그대로 넘겨요. ⑤ 화면 하나가 자기 데이터에 닿으려고 불러요. 그래서 BFF예요.
:::

::: check
누가 "테스트 서버(`qa-api`)는 게이트웨이죠?"라고 물으면 두세 문장으로 답해 보세요.

"테스트 서버는 테스트 작업을 골라 돌리는 API 서버예요. 이슈 조회처럼 몇 엔드포인트는 거의 그대로 넘겨서 그 부분만 게이트웨이처럼 동작해요. 밖으로 나가는 요청의 자격 증명을 바꿔 끼우고 감사 기록을 남기는 나가는 프록시가 이 플랫폼의 게이트웨이예요."
:::

::: check
인증 SDK도 요청에 토큰을 붙이는데, 왜 프록시나 게이트웨이가 아닐까요? 내 말로 설명해 보세요.

SDK는 부르는 쪽 앱 안에서 함수로 돌아요. 남이 보낸 요청을 받는 자리에 서지 않으니 넘겨주는 것이 없어요. 게이트웨이는 남의 요청을 받아 넘기면서 토큰을 붙이고, SDK는 내가 보낼 요청에 내 토큰을 붙여요.
:::

::: check
테스트 서버에서 넘기는 엔드포인트를 떼어 전용 게이트웨이로 옮길 때가 온 신호를 두 가지 이상 말해 보세요.

부르는 사람들이 주로 뒤의 서비스에 닿으려고 테스트 서버를 불러요. 넘기는 요청이 대부분이에요. 다른 팀 서비스가 바뀔 때마다 경로 목록을 고쳐 배포해요. 넘기는 쪽에 인증·한도·감사 기록이 필요해져요. 넘기는 쪽에 필요한 규모나 가용성이 달라져요.
:::
