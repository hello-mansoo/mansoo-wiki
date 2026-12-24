---
{
  "title": "인터페이스와 추상화",
  "titleEn": "Interfaces and Abstraction",
  "summary": "무엇을 해 주는지만 적은 약속에 기대면, 구현을 바꿔 끼워도 부르는 코드는 그대로예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["interface","abstraction","protocol","testing","design"],
  "asOf": "2026-12-23",
  "reviewAfter": "2027-06-23",
  "links": [
    {"to":"python/type-hints","kind":"builds_on","reason":"타입 힌트는 실행할 때가 아니라 검사 도구가 읽는 표시라서, 타입 힌트를 알면 typing.Protocol로 적은 인터페이스가 어긋난 구현을 언제 잡아 주고 언제 못 잡는지 보여요."},
    {"to":"cs/adapter-ports","kind":"then","reason":"인터페이스가 '무엇을 해 주나'만 정한 약속이라는 걸 알면, 모양이 다른 바깥 서비스를 그 약속에 맞춰 끼우는 어댑터 패턴과 포트·어댑터 구조로 바로 넘어갈 수 있어요."},
    {"to":"cs/dependency-inversion-layers","kind":"then","reason":"인터페이스로 부르는 쪽과 구현을 떼어 놓을 수 있으면, 의존성 역전 원칙이 그 약속을 규칙 쪽에 두어 import 방향을 뒤집는 이유와 계층 구조를 지키는 방법이 이어져요."},
    {"to":"javascript/typescript-structural","kind":"related","reason":"TypeScript 구조적 타입은 이름이 아니라 메서드 모양으로 인터페이스를 맞췄는지 판정해서, Python의 Protocol 인터페이스와 같은 생각을 실행 전 검사로 보여 줘요."}
  ],
  "sources": [
    {"title":"typing — Support for type hints: Protocol, runtime_checkable, Nominal vs structural subtyping","url":"https://docs.python.org/3/library/typing.html#typing.Protocol","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-23"},
    {"title":"abc — Abstract Base Classes: ABC, abstractmethod","url":"https://docs.python.org/3/library/abc.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-23"},
    {"title":"PEP 544 – Protocols: Structural subtyping (static duck typing)","url":"https://peps.python.org/pep-0544/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-23"},
    {"title":"Design Patterns: Elements of Reusable Object-Oriented Software (Gamma, Helm, Johnson, Vlissides), ch. 1 'Program to an interface, not an implementation'","publisher":"Addison-Wesley, 1994","kind":"book","accessed":"2026-12-23"},
    {"title":"Design Principles from Design Patterns — A Conversation with Erich Gamma, Part III (Bill Venners, 2005-06-06)","url":"https://www.artima.com/articles/design-principles-from-design-patterns","publisher":"Artima","kind":"article","accessed":"2026-12-23"},
    {"title":"The Law of Leaky Abstractions (Joel Spolsky, 2002-11-11)","url":"https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/","publisher":"Joel on Software","kind":"article","accessed":"2026-12-23"},
    {"title":"TypeScript Handbook — Type Compatibility","url":"https://www.typescriptlang.org/docs/handbook/type-compatibility.html","publisher":"Microsoft (TypeScript)","kind":"official","accessed":"2026-12-23"}
  ]
}
---
## 왜 필요해요?

"산 값보다 3% 이상 오르면 판다"는 규칙을 만들었어요. 시세는 거래소에서 받아 와요. 그런데 규칙 코드 안에서 거래소 응답을 직접 뜯어 읽으면 어떤 일이 생길까요?

- 거래소를 바꾸면 규칙 코드를 고쳐야 해요. 판매 기준은 그대로인데도요.
- 규칙을 시험하려면 진짜 거래소에 접속해야 해요. 가격이 딱 103,000원이 되는 순간을 기다릴 수도 없고요.
- 같은 규칙을 백테스트나 모의 투자에서 다시 쓰기 어려워요.

해결책은 규칙과 시세 사이에 **약속**을 하나 두는 거예요. "종목 이름을 주면 지금 가격을 정수로 돌려준다." 규칙은 이 약속만 보고, 약속을 지키는 것이면 거래소든 손으로 만든 표든 무엇이든 끼울 수 있어요.

## 이름부터 알고 가요

- **인터페이스(interface)**: 어떤 일을 해 주는지만 적은 약속이에요. 메서드 이름, 받는 값, 돌려주는 값을 정하고, 어떻게 하는지는 적지 않아요. 계약(contract)이라고도 불러요.
- **구현(implementation)**: 약속을 실제로 해내는 코드예요. 약속 하나에 구현이 여럿 있을 수 있어요.
- **추상화(abstraction)**: 자세한 사정은 감추고, 부르는 쪽에 필요한 것만 남기는 일이에요. 인터페이스는 추상화를 코드로 적는 방법 중 하나예요.
- **호출자(caller, client)**: 약속을 믿고 부르는 쪽이에요. 이 페이지에서는 판매 규칙이에요.
- **가짜 구현(fake)**: 시험하려고 만든 단순한 구현이에요. 네트워크 없이 손으로 정한 값을 돌려줘요.

Python에서 약속을 적는 방법은 두 가지예요.

- **프로토콜(`typing.Protocol` 클래스)**: "이 메서드만 있으면 돼요"를 적어요. 구현이 이 클래스를 상속하지 않아도, 메서드 모양(이름과 타입)이 맞으면 같은 편으로 봐요. 이걸 구조적 부분 타입(structural subtyping) 또는 정적 덕 타이핑(static duck typing)이라고 불러요(PEP 544, Python 3.8부터).
- **추상 기반 클래스(Abstract Base Class, ABC)**: `abc` 모듈의 `ABC` 클래스를 상속하고, 꼭 채울 메서드에 `@abstractmethod` 표시를 달아요. 구현은 이 클래스를 상속해야 하고, 표시된 메서드를 다 채우지 않으면 객체를 만들 수 없어요. 이름(상속 관계)으로 판정하니 명목적 부분 타입(nominal subtyping) 쪽이에요.

벽의 콘센트를 떠올려 보세요. 콘센트는 "이 모양 플러그를 꽂으면 전기를 준다"는 약속이에요. 전기가 어느 발전소에서 오는지 헤어드라이어는 몰라도 되고, 모양만 맞으면 드라이어든 충전기든 꽂을 수 있어요.

디자인 패턴 책(Gamma 외, 1994)의 첫 장도 같은 원칙을 말해요. "Program to an interface, not an implementation." 구현이 아니라 약속에 맞춰 코드를 짜라는 뜻이에요.

## 처음엔 이렇게 생겼어요

| 무엇 | 처음 상태 |
|---|---|
| 판매 규칙 `should_sell` 함수 | 산 값 100,000원. "지금 가격 × 100 ≥ 산 값 × 103"이면 팔아요(True) |
| 약속 `PriceFeed` | 메서드 하나, `price(symbol: str) -> int` |
| 구현 A `ExchangeFeed` | 거래소 응답(`{"BTC": {"close": "103000"}}`)에서 글자를 꺼내 정수로 바꿔요 |
| 구현 B `FakeFeed` | 손으로 넣은 표(`{"BTC": 101000}`)에서 꺼내요 |

1.03 같은 소수를 곱하지 않고 양쪽에 100을 곱한 건, 돈 계산을 정수로만 하려고 그랬어요. 아직 아무 구현도 규칙에 끼우지 않았어요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **판매 규칙은 약속에 적힌 `price` 메서드만 불러요. 그 뒤에 무엇이 끼워져 있는지는 묻지 않아요.**

::: sketch
```json
{"caption": "판매 규칙은 약속(PriceFeed)만 알아요. 구현을 바꿔 끼워도 규칙 코드는 0줄 바뀌어요", "kind": "frames", "width": 900, "height": 480, "frames": [{"title": "처음", "add": [{"id": "rule", "type": "box", "x": 20, "y": 40, "w": 250, "h": 130}, {"id": "r0", "type": "text", "x": 36, "y": 70, "label": "판매 규칙", "size": 20}, {"id": "r1", "type": "text", "x": 36, "y": 108, "label": "should_sell", "size": 19}, {"id": "r2", "type": "text", "x": 36, "y": 144, "label": "3% 이상 오르면 팔아요", "size": 18}, {"id": "contract", "type": "box", "x": 320, "y": 40, "w": 270, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "c0", "type": "text", "x": 336, "y": 70, "label": "약속 PriceFeed", "size": 20}, {"id": "c1", "type": "text", "x": 336, "y": 108, "label": "price(종목) → 정수", "size": 19}, {"id": "c2", "type": "text", "x": 336, "y": 144, "label": "어떻게는 안 적어요", "size": 18}, {"id": "slot", "type": "box", "x": 640, "y": 40, "w": 245, "h": 130, "label": "빈 자리", "tone": "yellow", "fill": "hachure", "size": 21}, {"id": "card", "type": "box", "x": 20, "y": 210, "w": 600, "h": 250}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "판매 규칙이 아는 것", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "  feed.price(symbol) → 정수", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "판매 규칙이 모르는 것", "size": 19}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "  어느 거래소인지, 응답이 어떤 모양인지", "size": 18}, {"id": "side", "type": "box", "x": 640, "y": 210, "w": 245, "h": 250}, {"id": "sd0", "type": "text", "x": 656, "y": 244, "label": "규칙 코드에서 바뀐 줄", "size": 18}, {"id": "sd1", "type": "text", "x": 656, "y": 320, "label": "0줄", "size": 44}, {"id": "sd2", "type": "text", "x": 656, "y": 410, "label": "끼운 것: 없음", "size": 18, "tone": "mute"}], "note": "왼쪽 판매 규칙은 가운데 ==약속== 하나만 알아요. `price` 메서드에 종목 이름을 주면 정수 가격이 온다는 것뿐이에요. 오른쪽 자리는 아직 비어 있어요.", "guess": {"ask": "구현 A는 거래소의 글자 \"103000\"을 규칙에 어떻게 넘길까요?", "choices": ["글자 그대로", "정수 103000"], "answer": ["정수 103000"]}}, {"title": "구현 A 끼우기", "add": [{"id": "contract", "type": "box", "x": 320, "y": 40, "w": 270, "h": 130}, {"id": "slot", "type": "box", "x": 640, "y": 40, "w": 245, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "s0", "type": "text", "x": 656, "y": 70, "label": "구현 A: 거래소", "size": 20}, {"id": "s1", "type": "text", "x": 656, "y": 108, "label": "ExchangeFeed", "size": 19}, {"id": "s2", "type": "text", "x": 656, "y": 144, "label": "\"103000\" → 103000", "size": 18}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "구현 A 안에서 일어나는 일", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "  거래소 응답 {\"BTC\": {\"close\": \"103000\"}}", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  int(\"103000\") → 103000", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "  글자를 숫자로 바꾸는 건 구현 A의 일이에요", "size": 18}, {"id": "sd2", "type": "text", "x": 656, "y": 410, "label": "끼운 것: A", "size": 18, "tone": "mute"}], "note": "구현 A를 끼워요. 거래소 응답은 `{\"close\": \"103000\"}` 모양이라 가격이 **글자**로 와요. 글자를 정수로 바꾸는 일은 ==구현 A 안에서만== 일어나요.", "guess": {"ask": "산 값 100,000원, 시세 103,000원이면 규칙의 답은?", "choices": ["True (팔아요)", "False (안 팔아요)"], "answer": ["True (팔아요)"]}}, {"title": "구현 A로 판단", "add": [{"id": "a1", "type": "arrow", "x": 270, "y": 105, "x2": 320, "y2": 105, "tone": "red"}, {"id": "a2", "type": "arrow", "x": 590, "y": 105, "x2": 640, "y2": 105, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "should_sell(구현 A, \"BTC\", 100,000)", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "price(\"BTC\") → 103000", "size": 19}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  지금 가격 103,000 × 100 = 10,300,000", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "  산 값 100,000 × 103 = 10,300,000", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 420, "label": "10,300,000 ≥ 10,300,000 → True: 팔아요", "size": 19, "tone": "red"}], "note": "규칙이 약속대로 `price(\"BTC\")` 메서드를 부르고 가격(**103,000**)을 받아요. 계산하면 10,300,000 ≥ 10,300,000, 답은 ==True==, 팔아요. 규칙은 거래소 응답 모양을 한 번도 보지 않았어요.", "guess": {"ask": "구현 B(가짜)로 바꿔 끼우면 규칙 코드는 몇 줄 바뀔까요?", "choices": ["0줄", "1줄", "거의 다"], "answer": ["0줄"]}}, {"title": "구현 B로 바꾸기", "add": [{"id": "s0", "type": "text", "x": 656, "y": 70, "label": "구현 B: 가짜", "size": 20}, {"id": "s1", "type": "text", "x": 656, "y": 108, "label": "FakeFeed", "size": 19}, {"id": "s2", "type": "text", "x": 656, "y": 144, "label": "BTC → 101,000", "size": 18}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "should_sell(구현 B, \"BTC\", 100,000)", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "price(\"BTC\") → 101000", "size": 19}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  지금 가격 101,000 × 100 = 10,100,000", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 420, "label": "10,100,000 < 10,300,000 → False: 안 팔아요", "size": 19, "tone": "red"}, {"id": "sd1", "type": "text", "x": 656, "y": 320, "label": "0줄", "size": 44, "tone": "red"}, {"id": "sd2", "type": "text", "x": 656, "y": 410, "label": "끼운 것: A, B", "size": 18, "tone": "mute"}], "note": "구현 B(가짜)로 바꿔 끼워요. 손으로 넣은 가격(**101,000원**)이 와서 10,100,000 < 10,300,000, 답은 ==False==, 안 팔아요. 규칙 코드에서 바뀐 줄은 여전히 **0**, 그대로예요.", "guess": {"ask": "가짜 시세를 102,999원으로 넣으면?", "choices": ["팔아요 (True)", "안 팔아요 (False)"], "answer": ["안 팔아요 (False)"]}}, {"title": "경계값 시험", "remove": ["k4"], "add": [{"id": "s2", "type": "text", "x": 656, "y": 144, "label": "103,000 / 102,999", "size": 18}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "가짜 구현으로 경계값 시험", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "  103,000원 → True  ✓", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  102,999원 → False  ✓", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "  네트워크 0번, 기다린 시간 0초", "size": 18}, {"id": "sd1", "type": "text", "x": 656, "y": 320, "label": "0줄", "size": 44}], "note": "가짜 구현에 경계값을 넣어 시험해요. 103,000원은 True, 102,999원은 False예요. 진짜 거래소를 ==기다리지 않고== 원하는 가격을 바로 만들어요.", "guess": {"ask": "price를 prices로 잘못 적은 구현을 ABC 약속으로 만들면?", "choices": ["만들 때 TypeError", "부를 때까지 모름"], "answer": ["만들 때 TypeError"]}}, {"title": "약속을 어긴 구현", "remove": ["a1", "a2"], "add": [{"id": "slot", "type": "box", "x": 640, "y": 40, "w": 245, "h": 130, "tone": "red", "fill": "hachure"}, {"id": "s0", "type": "text", "x": 656, "y": 70, "label": "약속 어긴 구현", "size": 20}, {"id": "s1", "type": "text", "x": 656, "y": 108, "label": "Forgetful", "size": 19}, {"id": "s2", "type": "text", "x": 656, "y": 144, "label": "prices ← 이름 틀림", "size": 18}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "추상 기반 클래스(ABC) 약속이면", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "  Forgetful() → TypeError", "size": 18, "tone": "red"}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "  Can't instantiate abstract class Forgetful", "size": 18, "tone": "red"}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "프로토콜 약속이면 타입 검사기가 실행 전에 잡아요", "size": 19}, {"id": "sd2", "type": "text", "x": 656, "y": 410, "label": "끼운 것: A, B, ✕", "size": 18, "tone": "mute"}], "note": "`price` 대신 `prices` 이름으로 잘못 적은 구현이에요. 추상 기반 클래스로 적은 약속이면 **객체를 만드는 순간** `TypeError` 예외가 나요. 프로토콜로 적었다면 ==타입 검사기==가 실행 전에 알려 줘요."}, {"title": "정리", "remove": ["s0", "s1", "s2"], "add": [{"id": "contract", "type": "box", "x": 320, "y": 40, "w": 270, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "slot", "type": "box", "x": 640, "y": 40, "w": 245, "h": 130, "label": "A · B · 무엇이든", "tone": "blue", "fill": "hachure", "size": 21}, {"id": "k0", "type": "text", "x": 36, "y": 244, "label": "규칙: 약속에 적힌 price만 불러요", "size": 19, "tone": "blue"}, {"id": "k1", "type": "text", "x": 36, "y": 288, "label": "구현 A·B: 약속만 지키면 무엇이든 끼워요", "size": 19}, {"id": "k2", "type": "text", "x": 36, "y": 332, "label": "어긴 구현: 만들 때(ABC)나 검사 때(프로토콜) 막혀요", "size": 19}, {"id": "k3", "type": "text", "x": 36, "y": 376, "label": "고칠 곳이 나뉘어요: 응답 모양은 구현, 기준은 규칙", "size": 19}, {"id": "sd1", "type": "text", "x": 656, "y": 320, "label": "0줄", "size": 44, "tone": "blue"}], "note": "정리해요. 규칙은 약속만 알고, 구현은 약속만 지키면 돼요. 그래서 구현을 바꿔도 규칙은 ==0줄== 바뀌고, 거래소 응답이 바뀌면 구현만 고쳐요."}]}
```
:::

왼쪽 상자가 판매 규칙, 가운데가 약속, 오른쪽 칸이 지금 끼운 구현이에요. 아래 카드는 그 단계에서 실제로 계산한 값이고, 오른쪽 아래 숫자는 규칙 코드에서 바뀐 줄 수예요.

같은 이야기를 코드로 돌려 볼게요. 두 구현 모두 `PriceFeed` 클래스를 상속하지 않았다는 점을 눈여겨보세요.

```python
from typing import Protocol

class PriceFeed(Protocol):                 # 약속: 무엇을 하는지만 적어요
    def price(self, symbol: str) -> int: ...

def should_sell(feed: PriceFeed, symbol: str, bought: int) -> bool:
    now = feed.price(symbol)               # 약속에 적힌 메서드만 불러요
    return now * 100 >= bought * 103       # 3% 이상 올랐으면 팔아요

class ExchangeFeed:                        # 구현 A: 거래소 응답을 읽어요(여기선 흉내)
    def __init__(self):
        self.response = {"BTC": {"close": "103000"}}
    def price(self, symbol):
        return int(self.response[symbol]["close"])

class FakeFeed:                            # 구현 B: 테스트용, 값을 손으로 정해요
    def __init__(self, prices):
        self.prices = prices
    def price(self, symbol):
        return self.prices[symbol]

print("거래소 시세:", should_sell(ExchangeFeed(), "BTC", 100_000))
print("가짜 시세 101,000:", should_sell(FakeFeed({"BTC": 101_000}), "BTC", 100_000))

# 가짜 구현으로 경계값을 시험해요. 네트워크도 시계도 필요 없어요.
assert should_sell(FakeFeed({"BTC": 103_000}), "BTC", 100_000) is True
assert should_sell(FakeFeed({"BTC": 102_999}), "BTC", 100_000) is False
print("테스트 2개 통과")
```

실행 결과

```text
거래소 시세: True
가짜 시세 101,000: False
테스트 2개 통과
```

## 왜 이렇게 돼요?

1. 규칙이 아는 건 약속에 적힌 메서드 이름과 받는 값, 돌려주는 값뿐이에요. 거래소 응답의 모양(`close` 키, 글자로 된 숫자)은 구현 A 안에 갇혀 있어요.
2. 그래서 고칠 이유가 나뉘어요. 거래소 응답이 바뀌면 구현 A만, 판매 기준이 바뀌면 규칙만 고쳐요.
3. 어떤 구현을 끼울지는 규칙 밖에서 정해요. 부르는 쪽이 `should_sell(FakeFeed(...), ...)` 모양으로 골라서 넘기고, 규칙은 받은 것을 쓰기만 해요.
4. 가짜 구현도 약속을 지키는 구현 하나일 뿐이에요. 그래서 규칙을 한 줄도 안 바꾸고 102,999원과 103,000원 같은 경계값을 바로 시험할 수 있어요.

::: why
"부르는 쪽은 약속만 안다"와 "구현은 약속을 지킨다", 이 두 가지가 맞물려서 구현을 바꿔 끼워도 부르는 쪽이 그대로예요. Gamma는 인터뷰에서 이렇게 말했어요. "Once you depend on interfaces only, you're decoupled from the implementation."
:::

## 이럴 땐 조심해요

**약속을 어긴 구현은 언제 잡힐까요?** 추상 기반 클래스로 적으면 상속이 필수인 대신, 빠뜨린 메서드를 객체를 만드는 순간 잡아 줘요.

```python
from abc import ABC, abstractmethod

class PriceFeed(ABC):                      # 약속을 '부모 클래스'로 적어요
    @abstractmethod
    def price(self, symbol: str) -> int: ...

class GoodFeed(PriceFeed):                 # 상속하고 price를 채워요
    def price(self, symbol):
        return 103_000

class Forgetful(PriceFeed):                # 상속은 했는데
    def prices(self, symbol):              # 이름을 잘못 적었어요
        return 103_000

print(GoodFeed().price("BTC"))
try:
    Forgetful()                            # 만드는 순간 막혀요
except TypeError as e:
    print("TypeError:", e)
```

실행 결과

```text
103000
TypeError: Can't instantiate abstract class Forgetful with abstract method price
```

위 문장은 Python 3.9의 메시지예요. 버전에 따라 문장은 조금 달라질 수 있어요.

프로토콜은 반대예요. mypy 같은 정적 타입 검사기(static type checker)가 실행 전에 모양을 비교해 줘요. 실행 중에는 아무도 검사하지 않아요. `@runtime_checkable` 표시를 달면 `isinstance()` 함수로 물어볼 수는 있지만, 공식 문서 말대로 메서드가 **있는지만** 보고 받는 값과 돌려주는 값은 안 봐요.

```python
from typing import Protocol, runtime_checkable

@runtime_checkable
class PriceFeed(Protocol):
    def price(self, symbol: str) -> int: ...

class WrongShape:
    def price(self):                       # 종목 이름을 안 받고
        return "103,000원"                  # 정수 대신 글자를 돌려줘요

feed = WrongShape()
print("isinstance:", isinstance(feed, PriceFeed))   # 이름만 봐요
try:
    feed.price("BTC")
except TypeError as e:
    print("TypeError:", e)
```

실행 결과

```text
isinstance: True
TypeError: price() takes 1 positional argument but 2 were given
```

- **새는 추상화(leaky abstraction)**: Spolsky는 2002년에 "All non-trivial abstractions, to some degree, are leaky"라고 썼어요. `price` 약속은 "정수를 돌려준다"만 말하지만, 진짜 거래소는 느리기도 하고 점검 중이기도 해요. 실패를 어떻게 알릴지(어떤 예외를 던질지)를 약속에 적어 두지 않으면, 부르는 쪽이 결국 거래소 사정을 알아야 해요.
- **너무 잘게 쪼갠 약속**: 구현이 하나뿐이고 바꿀 일도, 가짜로 시험할 일도 없는데 약속부터 만들면, 코드를 읽을 때 한 번 더 건너뛰어야 해요. 이 위키는 구현이 둘 이상 생기거나 가짜로 시험해야 할 때 약속을 만들기를 권해요.
- **이미 내놓은 약속 바꾸기**: 약속에 메서드를 하나 더하면 모든 구현이 따라 고쳐야 해요. 추상 기반 클래스라면 안 고친 구현은 객체를 만들 수조차 없어요. Gamma도 공개한 인터페이스는 "immutable"로 다루라고 했어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**프로토콜 (`typing.Protocol` 클래스)**

모양으로 판정해요. 상속하지 않아도 메서드 모양만 맞으면 돼요. 그래서 내가 고칠 수 없는 바깥 라이브러리 클래스도 약속에 맞는지 볼 수 있어요. 검사는 타입 검사기가 실행 전에 해요. 일부러 상속하면 약속에 적은 기본 구현도 물려받아요(PEP 544).
:::
::: col
**추상 기반 클래스 (`abc.ABC` 클래스)**

이름으로 판정해요. 구현이 약속 클래스를 상속해야 해요. 빠뜨린 메서드는 실행 중에 객체를 만들 때 `TypeError` 예외로 막혀요. 여러 구현이 함께 쓸 코드를 부모 클래스에 둘 수 있어요.
:::
::::

아무것도 적지 않는 덕 타이핑(duck typing)도 Python에서는 돌아가요. "오리처럼 걷고 꽥꽥거리면 오리"라는 말처럼, `price` 메서드만 있으면 실행은 돼요. 프로토콜은 그 약속을 글로 적어서 검사 도구도 읽을 수 있게 한 거예요.

::: fold
**JavaScript를 안다면**

TypeScript의 `interface` 선언은 Python 프로토콜과 같은 쪽이에요. 공식 핸드북은 TypeScript의 타입 호환이 구조적 부분 타입에 기반한다고 해요. `implements` 선언이 없어도 모양이 같으면 대입할 수 있고, 모양이 다르면 실행 전에 막혀요.

```ts
interface PriceFeed {
  price(symbol: string): number;
}

class FakeFeed {                         // implements PriceFeed 없이
  price(symbol: string) { return 101000; }
}
const ok: PriceFeed = new FakeFeed();    // 통과: 모양이 같아요

class Forgetful {
  prices(symbol: string) { return 0; }
}
const bad: PriceFeed = new Forgetful();  // 오류
```

`tsc --noEmit --strict` 검사 결과(TypeScript 5.9)

```text
feed.ts(13,7): error TS2741: Property 'price' is missing in type 'Forgetful' but required in type 'PriceFeed'.
```

다른 점도 있어요. TypeScript 타입은 실행 전에 지워져요. 그래서 실행 중에 `instanceof` 연산자로 인터페이스를 물어볼 수 없어요. Python 프로토콜은 클래스로 남아서 `@runtime_checkable` 표시를 달면 `isinstance()` 함수로 물어볼 수 있어요(메서드 이름만 보지만요).
:::

## 스스로 확인해 봐요

::: check
파일에서 시세를 읽는 구현 C(`CsvFeed` 클래스)를 새로 붙이려고 해요. `should_sell` 함수는 몇 줄 고쳐야 할까요? 구현 C는 무엇을 지켜야 하나요?

0줄이에요. 구현 C는 `price(symbol)` 메서드를 갖고, 정수를 돌려주면 돼요. 파일에서 읽은 글자 "103000"은 구현 C 안에서 정수로 바꿔야 해요.
:::

::: check
산 값이 100,000원일 때 지금 가격이 102,999원이면 팔까요? 103,001원이면요? 규칙의 식으로 계산해 보세요.

102,999 × 100 = 10,299,900은 100,000 × 103 = 10,300,000보다 작아서 안 팔아요(False). 103,001 × 100 = 10,300,100은 크거나 같아서 팔아요(True).
:::

::: check
`WrongShape` 객체는 `isinstance()` 검사를 통과했는데, 왜 부르자마자 오류가 났을까요? 내 말로 설명해 보세요.

`@runtime_checkable` 표시를 단 프로토콜은 `price` 메서드가 있는지만 봐요. `WrongShape` 객체의 `price` 메서드는 종목 이름을 받지 않아서, `price("BTC")` 호출처럼 값을 하나 넘기면 인자 개수가 안 맞아요. 모양까지 비교하는 건 실행 전의 타입 검사기 몫이에요.
:::

::: check
안 보고 다시 써 보기: 프로토콜로 `PriceFeed` 약속을 적고, 손으로 값을 넣는 가짜 구현과 경계값 시험 두 줄(103,000원은 True, 102,999원은 False)을 써 보세요.

약속은 `class PriceFeed(Protocol)` 안에 `def price(self, symbol: str) -> int: ...` 한 줄이면 돼요. 가짜 구현은 표를 받아 `self.prices[symbol]` 값을 돌려주고, 시험은 `assert should_sell(FakeFeed({"BTC": 103_000}), "BTC", 100_000) is True` 문장처럼 적어요.
:::
