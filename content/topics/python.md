## 무엇을 배우나

Python으로 코딩 테스트와 스크립트를 쓰려면, 문법보다 '이름이 객체를 가리키는 방식'과 표준 라이브러리를 먼저 알아 두면 좋아요. 프로그래밍을 처음 배워도 따라올 수 있게 썼고, 다른 언어와 견주는 설명은 문서마다 접힌 상자에 따로 두었어요.

## 추천 순서

1. **기본**: [이름과 객체](/wiki/python/names-objects) → [가변과 불변](/wiki/python/mutable-immutable)을 먼저 읽어요. 내장 자료형, 슬라이싱, 컴프리헨션, 함수 인자, 스코프와 클로저, 예외 처리가 모두 이 두 문서 위에 얹혀요.
2. **코딩 테스트 도구**: [빠른 입력](/wiki/python/fast-input), 정렬과 key, [collections 모듈](/wiki/python/collections)의 deque, [heapq](/wiki/python/heapq), [bisect](/wiki/python/bisect), 그리고 [재귀 한도와 RecursionError](/wiki/python/recursion-limit)예요.
3. **언어 안쪽**: [이터레이터와 제너레이터](/wiki/python/iterator-generator) → 데코레이터 → 클래스와 특수 메서드 → 타입 힌트 → 모듈과 import → [GIL과 동시성](/wiki/python/gil-concurrency) → 가상 환경과 패키지.
4. **짧은 글**: [Python 정수는 왜 넘치지 않나](/wiki/python/arbitrary-precision-int)와 [is와 ==](/wiki/python/is-vs-eq) 두 편이에요. 뒤의 글은 같은 객체인지 묻는 `is`, 값이 같은지 묻는 `==`의 차이를 다뤄요.

## 문서마다 던질 질문

- 이 코드에서 두 이름이 같은 객체를 가리킬까요?
- 이 연산은 원래 객체를 바꿀까요, 새 객체를 만들까요?
- 표준 라이브러리에 이미 이 일을 하는 도구가 있을까요?

목차의 순서가 곧 추천 순서예요. 아래 지도와 '다른 토픽과 이어지는 곳'에서는 문서끼리 왜 이어지는지를 이유와 함께 볼 수 있어요.
