## 무엇을 배우나

데이터를 오래, 안전하게, 빠르게 꺼내 쓰려면 무엇을 알아야 할까요? 표를 어떻게 나눠 저장하는지, SQL 한 줄이 어떤 순서로 표를 바꿔 가는지, 엔진 안쪽에서 인덱스와 트랜잭션이 무슨 일을 하는지예요. 마지막으로 숫자를 잘못 읽지 않게 도와주는 통계 기초도 다뤄요.

## 추천 순서

1. **데이터 모델**: 데이터베이스와 그것을 관리하는 프로그램(DB와 DBMS) → 관계형 모델 → [기본 키와 외래 키](/wiki/data-db/keys) → [정규화](/wiki/data-db/normalization) → 비정규화 → 빈 값을 다루는 NULL과 3값 논리.
2. **SQL**: [논리적 실행 순서](/wiki/data-db/logical-query-order)를 가장 먼저 읽어요. FROM 절부터 WHERE, GROUP BY, HAVING, SELECT, ORDER BY 절까지 중간 표가 바뀌는 모습을 보고 나면 [JOIN 종류](/wiki/data-db/joins), 집계, 서브쿼리, [윈도 함수](/wiki/data-db/window-functions)가 훨씬 쉬워져요.
3. **엔진 안쪽**: [인덱스와 B+트리](/wiki/data-db/index-btree) → 실행 계획 → [트랜잭션과 ACID](/wiki/data-db/transactions-acid) → [격리 수준과 이상 현상](/wiki/data-db/isolation-levels) → 락과 MVCC → 스키마 마이그레이션.
4. **넓게**: 거래를 처리하는 일(OLTP)과 분석하는 일(OLAP)의 차이, NoSQL 종류, [캐시와 일관성](/wiki/data-db/cache-consistency).
5. **통계 기초**: [평균·중앙값·이상치](/wiki/data-db/mean-median-outlier) → 분산과 표준편차 → [상관과 인과](/wiki/data-db/correlation-causation) → 표본과 편향.

## 문서마다 던질 질문

- 이 질의의 각 절이 끝나면 중간 표는 어떤 모양일까요?
- 인덱스가 없으면 몇 행을 읽어야 할까요?
- 두 트랜잭션이 같은 행을 동시에 바꾸면 각자 무엇을 보게 될까요?
- 이 숫자 하나가 전체를 대표한다고 말해도 될까요?

목차의 순서가 곧 추천 순서예요. 아래 지도와 '다른 토픽과 이어지는 곳'에서는 문서끼리 왜 이어지는지를 이유와 함께 볼 수 있어요.
