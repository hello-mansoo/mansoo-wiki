---
{
  "title": "PEG",
  "titleEn": "Price/Earnings-to-Growth Ratio (PEG)",
  "summary": "PER을 예상 이익 성장률(%)로 나눠 성장 차이를 거칠게 맞춘 배수예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["valuation","multiple","growth"],
  "links": [
    {"to":"stocks/per","kind":"builds_on","reason":"PEG의 분자가 PER이에요. 이익이 빨리 자라면 같은 주가에서도 몇 년 뒤 PER이 낮아지니, 그 차이를 성장률로 나눠 맞추려는 게 PEG예요."},
    {"to":"stocks/eps","kind":"builds_on","reason":"PEG 분모의 성장률은 EPS가 해마다 몇 % 느는지예요. 일회성 이익이 들어간 EPS에서 출발하면 성장률도 PEG도 비뚤어져요."},
    {"to":"stocks/dcf","kind":"then","reason":"PEG는 성장률 하나로 나누지만, DCF는 성장 기간·요구수익률·재투자를 모두 넣어 미래 현금을 할인해요. PEG가 생략한 가정이 DCF에서 드러나요."},
    {"to":"economics/compound-present-value","kind":"related","reason":"EPS가 8%씩 3년 자라 약 1.26배가 되는 건 복리 규칙이에요. 먼 미래 이익이 크게 할인돼서 PER이 성장률에 정비례하지 않는 이유도 현재가치에 있어요."}
  ],
  "sources": [
    {"title":"One Up on Wall Street (Peter Lynch with John Rothchild)","publisher":"Simon & Schuster","kind":"book","accessed":"2026-12-21"},
    {"title":"Investment Valuation, 3rd ed. (Aswath Damodaran) — Earnings Multiples","publisher":"Wiley","kind":"book","accessed":"2026-12-21"},
    {"title":"Price Earnings Ratios by Industry Sector (US), data as of January 2026 (Expected growth - next 5 years, PEG Ratio)","url":"https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/pedata.html","publisher":"Aswath Damodaran, NYU Stern","kind":"data","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

PER 12인 회사와 PER 40인 회사가 있어요. 어느 쪽이 쌀까요?

숫자만 보면 앞쪽이에요. 그런데 뒤쪽 회사의 이익이 해마다 30%씩 자란다면 몇 년 뒤엔 이야기가 달라져요. 이익이 커지면 같은 주가에서도 PER이 내려가니까요. PEG는 PER을 예상 이익 성장률로 나눠서 "성장까지 감안하면 얼마나 비싼가"를 숫자 하나로 보려는 지표예요.

피터 린치(Peter Lynch)가 『One Up on Wall Street』에서 "적정한 가격의 회사는 PER이 이익 성장률과 비슷하다"는 경험칙을 소개하면서 널리 알려졌어요. 어디까지나 경험칙이고, 어떤 이론에서 유도된 공식은 아니에요.

## 이름부터 알고 가요

- **주가수익비율(Price-to-Earnings Ratio, PER)**: 주가 ÷ 주당순이익이에요. 1년 이익의 몇 배를 주고 사는지 보여 줘요.
- **주당순이익(Earnings Per Share, EPS)**: 순이익을 주식 수로 나눈 값, 곧 1주 몫의 1년 이익이에요.
- **EPS 성장률(EPS Growth Rate)**: EPS가 1년에 몇 % 느는지예요. 보통 앞으로 3~5년의 예상치를 써요.
- **PEG(Price/Earnings-to-Growth Ratio)**: PER ÷ 성장률이에요. 성장률은 %를 뗀 숫자로 넣어요. 8%면 8로 나눠요.

비유하면 과일나무 값이에요. 올해 열매 수의 몇 배를 주고 사는지가 PER이라면, 그 배수를 "열매가 해마다 느는 속도"로 한 번 더 나눈 게 PEG예요. 어린 나무가 비싸 보여도 열매가 빨리 늘면 PEG로는 비슷해 보일 수 있죠.

## 한 칸씩 따라가 봐요

이 위키의 가치 지표 페이지는 **가상의 예시 회사 가나전자**를 써요(실제 회사가 아니에요). 주가 30,000원, EPS 2,500원이라 PER은 12예요. 앞으로 3년 동안 EPS가 해마다 8% 자란다고 **가정**하고, 주가는 그대로 둬요.

::: sketch
```json
{"caption": "가나전자(가상): 주가는 그대로, EPS가 해마다 8% 자랄 때 PER과 PEG", "kind": "frames", "width": 760, "height": 400, "frames": [{"title": "지금", "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "주가 30,000원 (그대로)", "size": 20}, {"id": "leg", "type": "text", "x": 40, "y": 70, "label": "막대 = EPS, 막대 위 숫자 = PER", "tone": "mute", "size": 18}, {"id": "base", "type": "line", "x": 36, "y": 320, "x2": 462, "y2": 320, "tone": "mute"}, {"id": "b0", "type": "box", "x": 48, "y": 169.2, "w": 72, "h": 150.8, "label": "2,500", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p0", "type": "text", "x": 71.6, "y": 147.2, "label": "12", "tone": "blue", "size": 20}, {"id": "y0", "type": "text", "x": 66, "y": 346, "label": "지금", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "EPS 2,500원", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "PER = 30,000 ÷ 2,500", "size": 20}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 12", "tone": "blue", "size": 26}], "note": "주가 30,000원을 EPS 2,500원으로 나누면 **PER 12**예요. 1년 이익의 12배를 주고 사는 셈이에요.", "guess": {"ask": "EPS가 8% 자라면 1년 뒤 PER은?", "choices": ["12", "11.11", "13"], "answer": ["11.11"]}}, {"title": "1년 뒤", "add": [{"id": "p0", "type": "text", "x": 71.6, "y": 147.2, "label": "12", "size": 20}, {"id": "b1", "type": "box", "x": 158, "y": 157.1, "w": 72, "h": 162.9, "label": "2,700", "tone": "red", "fill": "hachure", "size": 18}, {"id": "p1", "type": "text", "x": 165.9, "y": 135.1, "label": "11.11", "tone": "red", "size": 20}, {"id": "y1", "type": "text", "x": 167.7, "y": 346, "label": "1년 뒤", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "EPS 2,700원", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "PER = 30,000 ÷ 2,700", "size": 20}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 11.11", "tone": "red", "size": 26}], "note": "EPS가 8% 자라 **2,700원**이 됐어요. 주가는 그대로라 PER이 ==11.11==로 내려가요."}, {"title": "2년 뒤", "add": [{"id": "b1", "type": "box", "x": 158, "y": 157.1, "w": 72, "h": 162.9, "label": "2,700", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p1", "type": "text", "x": 165.9, "y": 135.1, "label": "11.11", "size": 20}, {"id": "b2", "type": "box", "x": 268, "y": 144.1, "w": 72, "h": 175.9, "label": "2,916", "tone": "red", "fill": "hachure", "size": 18}, {"id": "p2", "type": "text", "x": 275.9, "y": 122.1, "label": "10.29", "tone": "red", "size": 20}, {"id": "y2", "type": "text", "x": 277.7, "y": 346, "label": "2년 뒤", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "EPS 2,916원", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "PER = 30,000 ÷ 2,916", "size": 20}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 10.29", "tone": "red", "size": 26}], "note": "또 8% 자라 **2,916원**이에요. PER은 ==10.29==예요. 이익이 자라는 만큼 같은 가격이 점점 싸져요.", "guess": {"ask": "3년 뒤 PER은 9보다 클까요?", "choices": ["9보다 커요", "9보다 작아요"], "answer": ["9보다 커요"]}}, {"title": "3년 뒤", "add": [{"id": "b2", "type": "box", "x": 268, "y": 144.1, "w": 72, "h": 175.9, "label": "2,916", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p2", "type": "text", "x": 275.9, "y": 122.1, "label": "10.29", "size": 20}, {"id": "b3", "type": "box", "x": 378, "y": 130, "w": 72, "h": 190, "label": "3,149", "tone": "red", "fill": "hachure", "size": 18}, {"id": "p3", "type": "text", "x": 392.1, "y": 108, "label": "9.53", "tone": "red", "size": 20}, {"id": "y3", "type": "text", "x": 387.7, "y": 346, "label": "3년 뒤", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "EPS 3,149원", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "PER = 30,000 ÷ 3,149", "size": 20}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 9.53", "tone": "red", "size": 26}], "note": "3년 뒤 EPS는 **3,149원**, PER은 ==9.53==이에요. 지금 PER 12가 '빨리 자라는 회사'에겐 그리 비싸지 않을 수 있다는 뜻이에요.", "guess": {"ask": "지금 PER 12를 성장률 8로 나누면?", "choices": ["0.67", "1.5", "96"], "answer": ["1.5"]}}, {"title": "PEG", "add": [{"id": "b0", "type": "box", "x": 48, "y": 169.2, "w": 72, "h": 150.8, "label": "2,500", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "p0", "type": "text", "x": 71.6, "y": 147.2, "label": "12", "size": 20, "tone": "mute"}, {"id": "b1", "type": "box", "x": 158, "y": 157.1, "w": 72, "h": 162.9, "label": "2,700", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "p1", "type": "text", "x": 165.9, "y": 135.1, "label": "11.11", "size": 20, "tone": "mute"}, {"id": "b2", "type": "box", "x": 268, "y": 144.1, "w": 72, "h": 175.9, "label": "2,916", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "p2", "type": "text", "x": 275.9, "y": 122.1, "label": "10.29", "size": 20, "tone": "mute"}, {"id": "b3", "type": "box", "x": 378, "y": 130, "w": 72, "h": 190, "label": "3,149", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "p3", "type": "text", "x": 392.1, "y": 108, "label": "9.53", "size": 20, "tone": "mute"}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "PEG = PER ÷ 성장률", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "= 12 ÷ 8", "size": 21}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 1.5", "tone": "red", "size": 26}], "note": "이 효과를 한 번에 반영하려고 지금 PER을 예상 성장률(%를 뗀 숫자)로 나눠요. 12 ÷ 8 = ==PEG 1.5==예요.", "guess": {"ask": "성장 예상만 10%로 바꾸면 PEG는?", "choices": ["1.8", "1.5", "1.2"], "answer": ["1.2"]}}, {"title": "예상만 바꾸면", "add": [{"id": "r1", "type": "text", "x": 490, "y": 120, "label": "성장 6% 예상 → 2.00", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "성장 8% 예상 → 1.50", "size": 21}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "성장 10% 예상 → 1.20", "tone": "red", "size": 21}], "note": "주가는 그대로인데 성장 예상만 6%, 10%로 바꾸면 PEG가 **2.00**, **1.20**이 돼요. 분모가 예측치라 숫자가 쉽게 흔들려요."}]}
```
:::

막대는 해마다의 EPS, 막대 위 숫자는 지금 주가(30,000원)로 계산한 PER이에요. 빨간색이 이번 단계에서 바뀐 곳이에요.

같은 계산을 코드로 해 봐요.

```python
price, eps, per = 30_000, 2_500, 12
for t in (1, 2, 3):                         # EPS가 8%씩 자라면 지금 가격의 PER은?
    e = eps * 1.08 ** t
    print(f"{t}년 뒤 EPS {e:,.0f}원 → PER {price / e:.2f}")
for g in (6, 8, 10):                        # 연 EPS 성장률(%) 예상
    print(f"성장 {g}% 예상 → PEG {per / g:.2f}")
```

실행 결과

```text
1년 뒤 EPS 2,700원 → PER 11.11
2년 뒤 EPS 2,916원 → PER 10.29
3년 뒤 EPS 3,149원 → PER 9.53
성장 6% 예상 → PEG 2.00
성장 8% 예상 → PEG 1.50
성장 10% 예상 → PEG 1.20
```

## 왜 이렇게 돼요?

1. 주가가 그대로여도 EPS가 자라면 PER은 해마다 내려가요. 12 → 11.11 → 10.29 → 9.53이죠.
2. 성장이 빠를수록 PER이 빨리 내려가니, 오늘 PER이 높아도 비싸지 않을 수 있어요.
3. PEG는 이 효과를 "PER ÷ 성장률"이라는 나눗셈 한 번으로 거칠게 반영해요. 성장 8%에 PER 12인 회사와 성장 16%에 PER 24인 회사는 PEG가 1.5로 같아요.

그런데 정말 PER이 성장률에 정비례할까요? 작은 모형으로 시험해 봐요. 주주가 바라는 연 수익률(요구수익률)은 9%예요. 처음 5년은 성장률만큼 자라며 이익의 40%를 배당하고, 그 뒤로는 연 2%씩 자라면서 그 성장에 필요한 만큼만 재투자해요(재투자한 돈이 해마다 12.5%를 번다고 둬요). 성장률만 바꾸고 나머지는 모두 같은 가상의 회사들이에요.

```python
def fair_per(g, r=0.09, payout=0.4, g2=0.02, roe=0.125, years=5):
    e, v = 1.0, 0.0                         # EPS 1원짜리 회사의 적정 PER
    for t in range(1, years + 1):
        e *= 1 + g
        v += e * payout / (1 + r) ** t      # 고성장 5년 동안 받는 배당의 현재가치
    tv = e * (1 + g2) * (1 - g2 / roe) / (r - g2)   # 6년째부터 연 2% 성장
    return v + tv / (1 + r) ** years

for g in (0.04, 0.08, 0.12, 0.16, 0.20):
    p = fair_per(g)
    print(f"성장 {g:.0%} → 적정 PER {p:.1f}, PEG {p / (g * 100):.2f}")
```

실행 결과

```text
성장 4% → 적정 PER 11.4, PEG 2.85
성장 8% → 적정 PER 13.6, PEG 1.70
성장 12% → 적정 PER 16.2, PEG 1.35
성장 16% → 적정 PER 19.1, PEG 1.20
성장 20% → 적정 PER 22.5, PEG 1.12
```

성장률이 4%에서 20%로 오르는 동안 모형의 적정 PEG는 2.85에서 1.12로 내려가요. 고성장은 정해진 기간만 이어지고 먼 미래 이익은 크게 할인되니까, PER이 성장률만큼 빨리 늘지 않아요.

::: assume
**가정**: "PEG 1이면 적정"은 PER이 성장률에 정비례하고, 위험과 성장 기간이 회사마다 같다고 가정해요. 위 모형도 요구수익률 9%, 고성장 5년 같은 가정을 깐 계산이라 증거는 아니에요.

**실제 자료와 맞나요?** 다모다란(Damodaran)의 2026년 1월 미국 업종 자료에서 시장 전체의 PEG는 1.90(앞으로 5년 예상 성장률 13.95%)이었어요. 시장 전체가 PEG 1보다 한참 위에서 거래된 셈이에요. 성장 예상이 낮은 일반 유틸리티(6.91%)는 PEG 2.96, 담배(6.11%)는 3.24로 높았고, 시스템·응용 소프트웨어(22.76%)는 1.65였어요. 성장이 낮을수록 PEG가 높다는 모형의 방향과 맞아요. 다만 반도체는 성장 예상 22.88%인데 PEG 2.13이라 성장률만으로 다 설명되지는 않아요.

**다른 설명**: 지역 은행은 성장 예상 13.96%에 PEG 0.90이었어요. "싸다"로 읽을 수도 있지만, 시장이 은행의 위험을 다르게 보거나 성장 예상 자체를 덜 믿는 것일 수도 있어요. PEG 하나로는 둘을 가를 수 없어요.
:::

## 이럴 땐 조심해요

- **성장률은 예측치예요**: 분모가 가장 불확실한 숫자예요. 6%와 10% 사이에서 PEG가 2.0과 1.2로 갈려요. 주가는 그대로인데 예상만 바뀌어도 "싸졌다"가 나와요.
- **출발점 EPS**: 가나전자의 EPS 2,500원에는 일회성 토지 처분 이익이 들어 있어요. 이걸 뺀 조정 EPS 2,100원으로 하면 PER은 약 14.29, PEG는 약 1.79예요.
- **성장이 0이거나 음수, 또는 적자**: 분모가 0이면 나눌 수 없고, 음수면 뜻이 뒤집혀요.
- **경기 정점**: 호황기의 높은 성장률을 그대로 쓰면 PEG가 싸 보이다가, 이익이 꺾이면 한꺼번에 비싸져요.
- **위험과 성장 기간은 안 들어가요**: 가상의 다라소프트(PER 40, 성장 30% 가정)는 PEG 약 1.33, 가상의 마바은행(PER 5, 성장 2% 가정)은 PEG 2.5예요. 은행이 더 비싸 보이지만, 저성장 업종에 PEG를 쓰면 이렇게 늘 높게 나와요.

## 스스로 확인해 봐요

::: check
가나전자의 성장률 예상이 8%에서 10%로 바뀌면 PEG는 얼마예요? 주가가 그대로인데 왜 "싸졌다"고 나올까요?

12 ÷ 10 = 1.2예요. 가격은 그대로인데 분모인 예상치가 바뀌었기 때문이에요. PEG의 변화가 가격이 아니라 예측의 변화에서 나올 수 있다는 뜻이에요.
:::

::: check
모형에서 성장률이 높을수록 적정 PEG가 낮아지는 이유를 내 말로 설명해 보세요.

PER은 성장률에 정비례하지 않아요. 고성장은 정해진 기간만 이어지고 먼 미래 이익은 크게 할인되니까, PER이 성장률만큼 빨리 늘지 않아요. 그래서 PER ÷ 성장률이 점점 작아져요.
:::

::: check
안 보고 다시 해 보기: 주가 30,000원, EPS 2,500원, EPS가 해마다 8% 자랄 때 2년 뒤 PER을 구해 보세요.

2년 뒤 EPS는 2,500 × 1.08 × 1.08 = 2,916원이라 PER은 30,000 ÷ 2,916 ≈ 10.29예요.
:::
