## 무엇을 배우나

매일 쓰는 JavaScript인데, 왜 이렇게 동작하는지 설명할 수 있나요? 이 토픽은 스코프와 클로저, `this` 값, 프로토타입, 이벤트 루프의 실행 순서를 코드 한 줄씩 따라가며 '왜'까지 짚어요. 같은 일을 Python에서는 어떻게 하는지도 문서마다 견줘 봐요.

## 추천 순서

1. **기본**: 원시값과 객체 → var·let·const와 호이스팅 → 동등 비교와 형 변환 → [스코프와 클로저](/wiki/javascript/closure) → [this 결정 규칙](/wiki/javascript/this-binding) → [프로토타입과 class](/wiki/javascript/prototype-class) → 배열 메서드 → 구조 분해와 스프레드.
2. **비동기**: [이벤트 루프](/wiki/javascript/event-loop) → [콜백에서 Promise, async/await까지](/wiki/javascript/callback-promise-async) → Promise 조합. 끝으로 [실행 순서 맞히기](/wiki/javascript/execution-order-quiz)에서 스스로 확인해요.
3. **런타임·도구**: 모듈(ESM과 CommonJS), [브라우저 렌더링 과정](/wiki/javascript/browser-rendering), 이벤트 전파, Node.js와 libuv, 가비지 컬렉션, TypeScript 구조적 타입, [React 렌더링과 상태](/wiki/javascript/react-rendering), 번들러.
4. **비교**: [Python과 JavaScript 대응](/wiki/javascript/python-vs-javascript)에서 두 언어를 한 표에 놓고 맞대 봐요.

이벤트 루프와 Promise는 꼭 붙여서 읽어요. Promise에 걸어 둔 콜백이 언제 실행되는지를 이벤트 루프의 규칙이 정하거든요.

## 문서마다 던질 질문

- 이 줄이 실행될 때 콜 스택과 큐에는 무엇이 들어 있을까요?
- 이 호출에서 `this` 값은 어느 규칙으로 정해질까요?
- 같은 일을 Python에서는 어떻게 할까요?

목차의 순서가 곧 추천 순서예요. 아래 지도와 '다른 토픽과 이어지는 곳'에서는 문서끼리 왜 이어지는지를 이유와 함께 볼 수 있어요.
