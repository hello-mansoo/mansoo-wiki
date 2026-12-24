---
{
  "title": "주당순자산 BPS",
  "titleEn": "Book Value Per Share (BPS)",
  "summary": "장부상 자본(자산 − 부채)을 주식 수로 나눈 값이에요. 한 주에 쌓인 회계상 몫이죠",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["valuation","book-value","equity"],
  "links": [
    {"to":"stocks/financial-statements","kind":"builds_on","reason":"BPS의 분자는 재무상태표의 자본이고, 자본은 순이익만큼 늘고 배당만큼 줄어요. 그래서 BPS를 읽으려면 재무제표 세 장이 어떻게 이어지는지부터 알아야 해요."},
    {"to":"stocks/pbr","kind":"then","reason":"주가를 BPS로 나누면 PBR이 돼요. BPS가 한 주의 장부 몫이라서 주가와 바로 견줄 수 있어요."},
    {"to":"stocks/eps","kind":"contrasts","reason":"EPS는 1년 동안 흘러간 이익(흐름)을, BPS는 한 시점에 쌓인 자본(잔액)을 한 주 단위로 나눈 값이에요. 배당하지 않은 EPS가 해마다 BPS를 키워요."},
    {"to":"stocks/roe","kind":"then","reason":"EPS를 BPS로 나누면 주식 수가 지워져서 ROE가 돼요. 같은 이익이라도 BPS가 클수록 ROE는 낮아져요."}
  ],
  "sources": [
    {"title":"IAS 1 Presentation of Financial Statements (자산·부채·자본의 표시)","url":"https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/","publisher":"IFRS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Financial Statement Analysis and Security Valuation, 5th ed. (Penman)","publisher":"McGraw-Hill","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

올해 적자가 난 회사예요. 이익으로는 가격을 잴 수 없는데, 그럼 무엇으로 잴까요?

이익(EPS)은 1년 동안의 성적이라 해마다 출렁이고, 적자가 나면 음수가 돼요. 그럴 때도 "이 회사가 지금까지 쌓아 둔 주주 몫은 장부상 얼마인가"는 물을 수 있어요. 주당순자산(BPS)은 재무상태표의 자본을 한 주 단위로 바꿔서, 주가와 견줄 수 있는 두 번째 기준점을 줘요.

## 이름부터 알고 가요

- **자본(Equity, 순자산)**: 자산 − 부채예요. 빚을 다 갚고 남는 주주 몫의 장부 금액이죠.
- **장부가치(Book Value)**: 재무상태표에 적힌 금액이에요. 시장 가격(Market Value)과 달라요.
- **주당순자산(Book Value Per Share, BPS)**: 자본 ÷ 주식 수예요. 자회사가 있으면 비지배지분을 뺀 지배주주 자본을 쓰고, 자기주식은 주식 수에서 빼는 게 보통이에요.
- **자사주 매입(Share Buyback)**: 회사가 자기 주식을 사들이는 일이에요. 사들인 주식을 없애면(소각) 주식 수가 줄어요.
- **자본잠식(Capital Impairment)**: 손실이 쌓여 자본이 줄어든 상태예요. 자본이 바닥나 음수가 되면 완전 자본잠식이라고 불러요.

비유하면 BPS는 **모임 통장 잔액을 회원 수로 나눈 1인당 몫**이에요. 회비가 쌓이면 늘고, 돌려주면 줄고, 회원이 들고 날 때도 바뀌어요.

## 한 칸씩 따라가 봐요

**가상의 예시 회사 가나전자**(1,000만 주)의 기초 자본은 1,850억 원이라 BPS는 18,500원이에요. 1년 동안 이익이 쌓이고 배당이 나가요. 그다음 기말 상태에서 "만약"을 하나씩 따로 적용해 봐요. 규칙은 하나예요. **BPS = 자본 ÷ 주식 수.**

::: sketch
```json
{"caption": "가나전자(가상)의 자본 ÷ 주식 수 = BPS: 1년 동안의 사건과 세 가지 '만약'", "kind": "frames", "width": 640, "height": 390, "frames": [{"title": "기초", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "기초: 자본 1,850억 원, 1,000만 주", "size": 21}, {"id": "leq", "type": "text", "x": 24, "y": 89, "label": "자본", "size": 20}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 249.3, "h": 46, "fill": "hachure"}, {"id": "veq", "type": "text", "x": 401.3, "y": 89, "label": "1,850억", "size": 20}, {"id": "lsh", "type": "text", "x": 24, "y": 169, "label": "주식 수", "size": 20}, {"id": "bsh", "type": "box", "x": 140, "y": 146, "w": 281.8, "h": 46, "fill": "hachure"}, {"id": "vsh", "type": "text", "x": 433.8, "y": 169, "label": "1,000만 주", "size": 20}, {"id": "lbps", "type": "text", "x": 24, "y": 249, "label": "BPS", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 273.1, "h": 46, "tone": "blue", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 425.1, "y": 249, "label": "18,500원", "size": 21}], "note": "자본 1,850억 원을 주식 1,000만 주로 나누면 ==BPS 18,500원==이에요. 세 막대가 위에서부터 분자, 분모, 그 결과예요.", "guess": {"ask": "순이익 250억이 쌓이면 BPS는?", "choices": ["18,500원", "21,000원", "25,000원"], "answer": ["21,000원"]}}, {"title": "순이익", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "순이익 250억이 자본에 쌓여요", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 283, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 435, "y": 89, "label": "2,100억", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 310, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 462, "y": 249, "label": "21,000원", "tone": "red", "size": 21}], "note": "1년 동안 번 250억이 자본에 쌓여 2,100억이 됐어요. 주식 수는 그대로라 BPS가 **21,000원**으로 커져요."}, {"title": "배당", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "배당 100억이 나가요", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 269.6, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 421.6, "y": 89, "label": "2,000억", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 295.2, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 447.2, "y": 249, "label": "20,000원", "tone": "red", "size": 21}, {"id": "ref", "type": "line", "x": 435.2, "y": 216, "x2": 435.2, "y2": 282, "tone": "gray"}, {"id": "reflab", "type": "text", "x": 140, "y": 306, "label": "회색 선 = 기말 BPS 20,000원", "tone": "gray", "size": 18}], "note": "배당 100억이 주주에게 나가 자본은 2,000억, ==BPS는 20,000원==이에요. 여기가 기말 상태예요. 이제 이 상태에서 '만약'을 하나씩 따로 해 봐요.", "guess": {"ask": "자사주를 BPS보다 비싼 30,000원에 사서 없애면 BPS는?", "choices": ["올라요", "그대로예요", "내려요"], "answer": ["내려요"]}}, {"title": "만약 자사주 매입", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "만약: 자사주 50만 주를 30,000원에 매입", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 249.3, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 401.3, "y": 89, "label": "1,850억", "tone": "red", "size": 20}, {"id": "bsh", "type": "box", "x": 140, "y": 146, "w": 267.7, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vsh", "type": "text", "x": 419.7, "y": 169, "label": "950만 주", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 287.5, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 447.2, "y": 249, "label": "19,473.7원", "tone": "red", "size": 21}, {"id": "verdict", "type": "text", "x": 24, "y": 350, "label": "20,000원보다 내렸어요", "tone": "red", "size": 22}], "note": "자사주 50만 주를 30,000원에 사서 없애면 자본은 150억 줄고 주식은 950만 주가 돼요. BPS(20,000원)보다 **비싸게** 사서 ==19,473.7원==으로 내려가요.", "guess": {"ask": "신주를 BPS보다 비싼 30,000원에 팔면 BPS는?", "choices": ["올라요", "그대로예요", "내려요"], "answer": ["올라요"]}}, {"title": "만약 30,000원 증자", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "만약: 신주 100만 주를 30,000원에 발행", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 310, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 462, "y": 89, "label": "2,300억", "tone": "red", "size": 20}, {"id": "bsh", "type": "box", "x": 140, "y": 146, "w": 310, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vsh", "type": "text", "x": 462, "y": 169, "label": "1,100만 주", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 308.7, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 460.7, "y": 249, "label": "20,909.1원", "tone": "red", "size": 21}, {"id": "verdict", "type": "text", "x": 24, "y": 350, "label": "20,000원보다 올랐어요", "tone": "red", "size": 22}], "note": "기말 상태로 돌아가서, 신주 100만 주를 30,000원에 팔면 자본은 2,300억, 주식은 1,100만 주예요. BPS보다 **비싸게** 팔아서 ==20,909.1원==으로 올라가요.", "guess": {"ask": "신주를 BPS보다 싼 15,000원에 팔면 BPS는?", "choices": ["올라요", "그대로예요", "내려요"], "answer": ["내려요"]}}, {"title": "만약 15,000원 증자", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "만약: 신주 100만 주를 15,000원에 발행", "tone": "red", "size": 21}, {"id": "beq", "type": "box", "x": 140, "y": 66, "w": 289.8, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "veq", "type": "text", "x": 441.8, "y": 89, "label": "2,150억", "tone": "red", "size": 20}, {"id": "bbps", "type": "box", "x": 140, "y": 226, "w": 288.5, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "vbps", "type": "text", "x": 447.2, "y": 249, "label": "19,545.5원", "tone": "red", "size": 21}, {"id": "verdict", "type": "text", "x": 24, "y": 350, "label": "20,000원보다 내렸어요", "tone": "red", "size": 22}], "note": "같은 100만 주를 15,000원에 팔면 들어오는 돈이 150억뿐이에요. BPS보다 **싸게** 팔아서 ==19,545.5원==으로 내려가요. 기존 주주의 장부 몫이 실제로 희석돼요."}]}
```
:::

위에서부터 자본(억 원), 주식 수, 그 둘을 나눈 BPS 막대예요. 빨간색이 이번 사건으로 바뀐 곳이고, 회색 세로선은 기말 BPS 20,000원 자리예요.

```python
EOK = 100_000_000
def bps(equity, shares):                      # equity: 억 원
    return round(equity * EOK / shares, 1)

eq, sh = 1850, 10_000_000                     # 가나전자(가상) 기초
print("기초          :", bps(eq, sh))
eq += 250; print("+ 순이익 250  :", bps(eq, sh))
eq -= 100; print("- 배당 100    :", bps(eq, sh))

print("자사주 50만 주를 30,000원에 매입:", bps(2000 - 150, sh - 500_000))
print("신주 100만 주를 30,000원에 발행 :", bps(2000 + 300, sh + 1_000_000))
print("신주 100만 주를 15,000원에 발행 :", bps(2000 + 150, sh + 1_000_000))
```

실행 결과

```text
기초          : 18500.0
+ 순이익 250  : 21000.0
- 배당 100    : 20000.0
자사주 50만 주를 30,000원에 매입: 19473.7
신주 100만 주를 30,000원에 발행 : 20909.1
신주 100만 주를 15,000원에 발행 : 19545.5
```

## 왜 이렇게 돼요?

1. 이익은 자본에 쌓이고 배당은 자본에서 나가요. 그래서 BPS는 "지금까지 번 것 중 남겨 둔 것"을 한 주 단위로 보여 줘요.
2. 주식을 **BPS보다 비싸게** 사들이면(자사주 30,000원 > BPS 20,000원), 나간 돈의 비율(150 ÷ 2,000 = 7.5%)이 줄어든 주식 수의 비율(5%)보다 커서 BPS가 내려가요.
3. 반대로 BPS보다 비싸게 새 주식을 팔면 들어온 돈이 기존 한 주 몫보다 커서 BPS가 오르고, BPS보다 싸게 팔면 내려가요.
4. 한 줄로 정리하면, **BPS와 다른 가격으로 주식 수를 바꾸는 거래는 기존 주주의 BPS를 움직여요.** BPS와 같은 가격이면 그대로예요.

## 이럴 땐 조심해요

- **장부는 과거 가격이에요.** 30년 전에 산 땅은 산 값(취득원가)으로 남아 있을 수 있어서, 지금 팔 수 있는 값보다 훨씬 작을 수 있어요.
- **장부에 없는 자산이 있어요.** 브랜드, 직접 쌓은 기술력처럼 비용으로 처리돼 자산에 오르지 않은 가치는 BPS에 없어요. 그래서 기술·소비재 회사는 BPS가 실제 가치를 작게 보여 주기 쉬워요.
- **장부보다 못한 자산도 있어요.** 팔리지 않는 재고, 받기 어려운 외상(매출채권)은 장부 금액만큼 가치가 없을 수 있어요.
- **자본이 음수면** BPS도 음수라서, PBR이나 ROE로 이어 가는 계산이 모두 뜻을 잃어요.

## 스스로 확인해 봐요

::: check
EPS와 BPS의 차이를 "흐름"과 "잔액"이라는 말로 내 말로 설명해 보세요.

EPS는 1년 동안 흐른 이익을 한 주 단위로 본 것이고, BPS는 기말 한 시점에 쌓여 있는 자본을 한 주 단위로 본 것이에요. 해마다 EPS 중 배당하지 않은 부분이 BPS에 더해져요.
:::

::: check
BPS 20,000원인 회사가 주가 10,000원에 자사주를 사들이면 BPS는 오를까요, 내릴까요? 이유는요?

올라요. 한 주를 없앨 때 자본은 10,000원만 줄지만, 그 한 주가 갖고 있던 장부 몫은 20,000원이라 남은 주식의 몫이 커져요.
:::

::: check
안 보고 다시 계산해 보세요. 가나전자(자본 2,000억 원, 1,000만 주)가 신주 100만 주를 20,000원에 발행하면 BPS는 얼마일까요?

자본은 2,000 + 200 = 2,200억 원, 주식은 1,100만 주라서 BPS는 20,000원 그대로예요. BPS와 같은 가격에 발행하면 BPS는 안 바뀌어요.
:::
