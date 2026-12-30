## 무엇을 배우나

AZ는 뭐고 왜 두 개로 하나요? TTL은 뭐고, A와 CNAME은 어떻게 다르고, Cloudflare는 무엇을 해 주나요? 이 토픽은 이 이름들을 한꺼번에 외우지 않아요. 서버 한 대에서 시작해서, **무엇이 고장 날 때 어떤 부품이 붙는지**를 하나씩 봐요. 부품마다 막으려는 고장이 있다는 걸 알면 이름은 저절로 남아요.

예시는 모두 가상의 빵집 `example.com`이에요. 설명은 AWS와 Cloudflare의 공식 문서를 바탕으로 했고, 다른 클라우드에서도 생각은 같아요.

## 추천 순서

1. **큰 그림**: [서버 한 대에서 시작하는 인프라 지도](/wiki/infra/infra-map). 여기부터 읽어요. 나머지 문서가 이 그림의 어디에 있는지 보여요.
2. **서버와 네트워크**: [리전과 가용 영역(AZ)](/wiki/infra/region-az) → [AZ를 두 개로 하는 이유](/wiki/infra/multi-az) → [VPC와 서브넷](/wiki/infra/vpc-subnet) → [보안 그룹과 바뀌는 IP](/wiki/infra/security-group-ip) → [로드 밸런서와 상태 확인](/wiki/infra/load-balancer) → [서버를 키울까, 늘릴까](/wiki/infra/scaling).
3. **도메인과 DNS**: [도메인을 사서 사이트에 잇기까지](/wiki/infra/domain-to-site) → [DNS 레코드](/wiki/infra/dns-records) → [TTL](/wiki/infra/dns-ttl).
4. **사이트 앞단**: [Cloudflare는 무엇을 해 주나요](/wiki/infra/cloudflare).
5. **실행과 배포**: [가상 머신, 컨테이너, 서버리스](/wiki/infra/vm-container-serverless) → [멈추지 않고 새 버전 올리기](/wiki/infra/deploy-strategies) → [99.9%는 얼마나 멈춰도 될까](/wiki/infra/availability-nines).

**무엇부터 읽을까요?** 지금 도메인을 연결하는 중이라면 3번만 먼저 읽어도 돼요. AZ나 이중화 이야기가 궁금하면 1번 다음에 2번의 앞 두 문서면 충분해요. IP 주소와 DNS 조회가 처음이라면 [IP 주소·포트·CIDR](/wiki/cs/ip-port-cidr)과 [DNS 조회](/wiki/cs/dns)를 먼저 훑어 두면 편해요.

**CS 기초와 어떻게 다른가요?** [CS 기초](/wiki/cs)는 IP, DNS 조회, TLS, HTTP 캐시가 **어떻게 움직이는지**를 다뤄요. 이 토픽은 그것으로 **내 서버를 어디에 두고, 어떻게 잇고, 누구를 들일지**를 다뤄요. 같은 이름이 나오면 원리는 그쪽 문서로 이어 뒀어요.

## 문서마다 던질 질문

- 이 부품이 없으면 무엇이 안 되나요? 어떤 고장을 막나요?
- 이 부품이 멈추면 무엇이 함께 멈추나요? 하나뿐인가요?
- 바꾼 것이 언제부터 보이나요? 누가 옛 답을 외우고 있나요?
- 이 일은 어느 회사의 어느 화면에서 하나요?

목차의 순서가 곧 추천 순서예요. 아래 지도에서는 문서끼리 왜 이어지는지를 이유와 함께 볼 수 있어요.
