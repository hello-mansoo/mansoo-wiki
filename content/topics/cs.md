## 무엇을 배우나

내가 쓴 코드는 기계 안에서 어떻게 돌고, 내가 보낸 요청은 서버까지 어떻게 갈까요? 이 토픽은 숫자가 비트로 저장되는 모양, 두 실행 흐름이 같은 값을 두고 다투는 순서, 요청 하나가 네트워크 층을 지나가는 길을 한 단계씩 따라가요. 그 위에서 로그인과 결제를 실제로 어떻게 만드는지까지 이어져요.

## 추천 순서

1. **컴퓨터 구조**: 2진수와 2의 보수 → [부동소수점](/wiki/cs/floating-point) → 메모리 계층.
2. **운영체제**: 프로세스와 스레드 → [경쟁 상태와 락](/wiki/cs/race-condition-lock) → 교착 상태.
3. **네트워크**: [계층 모델](/wiki/cs/network-layers) → [IP 주소·포트·CIDR](/wiki/cs/ip-port-cidr) → [TCP와 UDP](/wiki/cs/tcp-udp) → [TCP 3-way handshake](/wiki/cs/tcp-handshake) → [HTTP 요청과 상태 코드](/wiki/cs/http) → [HTTPS와 TLS](/wiki/cs/https-tls) → [터널링](/wiki/cs/tunneling) → [DNS 조회](/wiki/cs/dns) → [주소창에 URL을 치면 일어나는 일](/wiki/cs/url-to-page). 서버를 어디에 두고 누구를 들일지(보안 그룹, AZ, DNS 레코드)는 [인프라·클라우드](/wiki/infra)에 있어요.
4. **보안·웹**: [해시·암호화·인코딩](/wiki/cs/hash-encrypt-encode) → [공개키 암호와 전자서명](/wiki/cs/public-key-signature) → [인증과 인가](/wiki/cs/authn-authz) → [쿠키·세션·브라우저 저장소](/wiki/cs/cookie-session-storage) → [XSS·CSRF와 같은 출처 정책](/wiki/cs/web-attacks-xss-csrf).
5. **로그인·결제 만들기**: [액세스 토큰과 리프레시 토큰](/wiki/cs/access-refresh-token) → [JWT](/wiki/cs/jwt) → [OAuth 2.0과 OpenID Connect](/wiki/cs/oauth-oidc) → [로그인은 실제로 어떻게 만들까](/wiki/cs/login-flow) → [멱등성·재시도·웹훅](/wiki/cs/idempotency-webhook) → [결제는 실제로 어떻게 만들까](/wiki/cs/payment-flow).
6. **캐싱**: [캐시와 CDN](/wiki/cs/cache-cdn) → [캐싱, 어디에 둘까](/wiki/cs/caching-where) → [캐시는 언제까지 유효할까](/wiki/cs/cache-lifetime) → [캐시와 일관성](/wiki/data-db/cache-consistency). 서버 메모리, Redis, 디스크 중 어디에 두고 언제 버릴지를 정하는 법이에요.

**무엇부터 읽을까요?** 처음부터 차근차근 볼 거라면 1부터 읽어요. 로그인·결제가 목표라면 1과 2는 미뤄 두고 **네트워크의 [계층 모델](/wiki/cs/network-layers)부터** 3 → 4 → 5를 화살표 순서대로 읽어요. 앞 문서가 뒤 문서의 바탕이라, 5로 바로 가면 4의 인증과 인가, 쿠키와 세션, 웹 공격 이야기가 빠져서 막혀요. CIDR 주소 묶음과 해시에는 비트 이야기가 나오니 2진수와 2의 보수만은 먼저 훑어 두면 편해요. 결제 앞의 멱등성 문서는 [트랜잭션과 ACID](/wiki/data-db/transactions-acid)도 깔고 있어요.

## 문서마다 던질 질문

- 이 값은 메모리에 어떤 비트로 저장될까요?
- 두 실행 흐름이 같은 값을 동시에 고치면 어떤 순서들이 가능할까요?
- 요청 하나가 거치는 단계는 무엇이고, 각 단계는 앞 단계에서 무엇을 받아 쓰나요?
- 이 값은 누가 볼 수 있고 누가 바꿀 수 있나요? 같은 요청이 두 번 오면 어떻게 되나요?

목차의 순서가 곧 추천 순서예요. 아래 지도와 '다른 토픽과 이어지는 곳'에서는 문서끼리 왜 이어지는지를 이유와 함께 볼 수 있어요.
