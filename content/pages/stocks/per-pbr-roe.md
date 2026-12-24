---
{
  "title": "PER·PBR·ROE의 관계",
  "titleEn": "PBR = PER × ROE (P/B = P/E × ROE)",
  "summary": "PBR은 PER과 ROE의 곱이에요. 1을 곱해 쪼개는 항등식과, ROE가 PBR을 정하는 모형",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["valuation","per","pbr","roe"],
  "links": [
    {"to":"stocks/per","kind":"builds_on","reason":"쪼갠 식의 첫 조각이 주가 ÷ EPS, 곧 PER이에요. PER이 무엇에 반응하는지 알아야 PBR의 변화를 나눠 읽을 수 있어요."},
    {"to":"stocks/pbr","kind":"builds_on","reason":"이 페이지는 주가 ÷ BPS라는 PBR의 정의에서 출발해 EPS를 끼워 넣어요."},
    {"to":"stocks/roe","kind":"builds_on","reason":"쪼갠 식의 둘째 조각 EPS ÷ BPS에서 주식 수가 약분되면 순이익 ÷ 자본, 곧 ROE가 남아요."},
    {"to":"stocks/dcf","kind":"then","reason":"PBR = (ROE − g) ÷ (r − g) 모형은 앞으로의 배당을 할인하는 DCF의 한 형태예요. 주주에게 돌아올 현금을 다르게 잡으면 같은 할인율에서도 값이 달라져요."},
    {"to":"physics/quantities-units-vectors","kind":"related","reason":"km/h × h = km처럼 단위가 약분되듯, EPS ÷ BPS에서 '÷ 주식 수'가 위아래로 약분되어 회사 전체 비율인 ROE가 남아요."}
  ],
  "sources": [
    {"title":"Penman (1996), The Articulation of Price-Earnings Ratios and Market-to-Book Ratios and the Evaluation of Growth, Journal of Accounting Research 34(2): 235–259","url":"https://business.columbia.edu/faculty/research/articulation-price-earnings-ratios-and-market-book-ratios-and-evaluation-growth","publisher":"Columbia Business School (초록)","kind":"paper","accessed":"2026-12-21"},
    {"title":"CFA Digest 27(2), 1997 — Penman (1996) 요약","url":"https://rpc.cfainstitute.org/research/cfa-digest/1997/05/the-articulation-of-priceearnings-ratios-and-market-to-book-ratios-and-the-evaluation-of-growt","publisher":"CFA Institute","kind":"article","accessed":"2026-12-22"},
    {"title":"Financial Statement Analysis and Security Valuation, 5th ed. (Penman) — 잔여이익 모형과 P/B","publisher":"McGraw-Hill","kind":"book","accessed":"2026-12-21"},
    {"title":"Investment Valuation, 3rd ed. (Damodaran) — Price/Book Value Multiples","publisher":"Wiley","kind":"book","accessed":"2026-12-21"},
    {"title":"한국 증시 도약을 위한 기업 밸류업 지원방안 (별첨2, 표1: 주요국 10년 평균 ROE·PBR·PER, 출처 Bloomberg)","url":"https://www.fsc.go.kr/no010101/81780","publisher":"금융위원회 등 유관기관 합동 (2024-02-26)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"장부가치의 반값에 거래되는 회사는 싼 것 아닌가요?" "이익 대비 가격이 같은 두 회사가 장부 대비 가격은 왜 다를까요?"

주가수익비율(PER), 주가순자산비율(PBR), 자기자본이익률(ROE)을 따로 외우면 서로 상관없는 세 지표처럼 보여서 이런 질문에 답할 수 없어요. 사실 PBR은 PER과 ROE의 곱이에요. 이 한 줄을 알면 낮은 PBR이 "이익에 비해 가격이 싸서(낮은 PER)"인지, "자본으로 버는 힘이 약해서(낮은 ROE)"인지 나눠 볼 수 있어요.

그리고 한 걸음 더 가면 "ROE가 어느 수준을 넘어야 PBR이 1보다 커지나"까지 설명할 수 있어요. 이건 항등식이 아니라 모형이 필요한 부분이라 둘을 나눠서 볼게요.

## 이름부터 알고 가요

- **주가수익비율(Price-to-Earnings Ratio, PER)**: 주가 ÷ 주당순이익(EPS)이에요.
- **주가순자산비율(Price-to-Book Ratio, PBR)**: 주가 ÷ 주당순자산(BPS)이에요.
- **자기자본이익률(Return on Equity, ROE)**: 순이익 ÷ 자본 = EPS ÷ BPS예요.
- **항등식(Identity)**: 정의만으로 언제나 성립하는 식이에요. 무엇이 무엇을 일으키는지는 말해 주지 않아요.
- **요구수익률(Required Return)**: 주주가 기대하는 연 수익률이에요. 식에서는 r로 줄여 쓰고, 예시에서는 9%로 가정해요.
- **성장률(Growth Rate)**: 이익과 자본이 해마다 자라는 비율이에요. 식에서는 g로 줄여 쓰고, 예시에서는 장기 2%로 가정해요.
- **잔여이익(Residual Income)**: 순이익 − 자본 × 요구수익률이에요. 주주가 요구한 만큼을 넘어서 번 몫이에요.

비유하면 **속력 × 시간 = 거리**예요. 거리가 짧은 까닭이 느려서인지 시간이 짧아서인지 곱셈을 쪼개 봐야 알 수 있죠. PBR도 PER과 ROE로 쪼개 봐야 어느 쪽이 낮은지 보여요.

## 처음엔 이렇게 생겼어요

**가상의 예시 회사 가나전자**예요. 주식 수는 1,000만 주예요.

| 항목 | 회사 전체 | 한 주 |
|---|---|---|
| 가격 | 시가총액 3,000억 | 주가 30,000원 |
| 이익 | 순이익 250억 | EPS 2,500원 |
| 자본 | 2,000억 | BPS 20,000원 |

이 숫자로 PBR = 30,000 ÷ 20,000 = 1.5예요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **값이 바뀌지 않는 조작만 하면서** PBR 식을 다시 묶어요. 1을 곱하는 것, 곱셈의 순서를 바꾸는 것이 그런 조작이에요.

::: sketch
```json
{"caption": "가나전자(가상)의 숫자로 PBR = PER × ROE를 한 단계씩 끌어내기", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "PBR에서 출발", "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "PBR = 주가 ÷ BPS", "size": 24}, {"id": "f1n", "type": "box", "x": 40, "y": 110, "w": 210, "h": 50, "label": "주가 30,000", "size": 22}, {"id": "f1l", "type": "line", "x": 40, "y": 170, "x2": 250, "y2": 170}, {"id": "f1d", "type": "box", "x": 40, "y": 180, "w": 210, "h": 50, "label": "BPS 20,000", "size": 22}, {"id": "eq", "type": "text", "x": 270, "y": 170, "label": "= 1.5", "tone": "blue", "size": 28}], "note": "가나전자의 PBR이에요. 주가 30,000원을 장부상 1주 몫(**BPS**) 20,000원으로 나누면 ==1.5==예요. 이제 값을 한 번도 바꾸지 않고 이 식을 다른 모양으로 바꿔 볼 거예요.", "guess": {"ask": "값을 바꾸지 않으려면 무엇을 곱할 수 있을까요?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "1을 곱함", "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "1을 곱해요: EPS ÷ EPS = 1", "tone": "red", "size": 24}, {"id": "x", "type": "text", "x": 262, "y": 170, "label": "×", "size": 30}, {"id": "f2n", "type": "box", "x": 300, "y": 110, "w": 210, "h": 50, "label": "EPS 2,500", "tone": "red", "size": 22}, {"id": "f2l", "type": "line", "x": 300, "y": 170, "x2": 510, "y2": 170}, {"id": "f2d", "type": "box", "x": 300, "y": 180, "w": 210, "h": 50, "label": "EPS 2,500", "tone": "red", "size": 22}, {"id": "eq", "type": "text", "x": 540, "y": 170, "label": "= 1.5", "tone": "blue", "size": 28}], "note": "어떤 수에 1을 곱해도 값은 같아요. 1을 **EPS ÷ EPS**(2,500 ÷ 2,500)로 써서 곱했어요. 왜 하필 EPS일까요? 다음 장면에서 보여요. 값은 여전히 1.5예요.", "guess": {"ask": "두 분모의 자리를 바꾸면 값은?", "choices": ["커져요", "그대로예요", "작아져요"], "answer": ["그대로예요"]}}, {"title": "분모 자리 바꿈", "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "분모 둘의 자리를 바꿔요", "tone": "red", "size": 24}, {"id": "f1d", "type": "box", "x": 40, "y": 180, "w": 210, "h": 50, "label": "EPS 2,500", "tone": "red", "size": 22}, {"id": "f2n", "type": "box", "x": 300, "y": 110, "w": 210, "h": 50, "label": "EPS 2,500", "size": 22}, {"id": "f2d", "type": "box", "x": 300, "y": 180, "w": 210, "h": 50, "label": "BPS 20,000", "tone": "red", "size": 22}], "note": "곱셈은 순서를 바꿔도 같아요. 그래서 분모 둘의 자리를 바꿨어요. 이제 앞 조각은 **주가 ÷ EPS**, 뒤 조각은 **EPS ÷ BPS**예요. 값은 여전히 1.5예요.", "guess": {"ask": "앞 조각 주가 ÷ EPS의 이름은?", "choices": ["PER", "ROE", "BPS"], "answer": ["PER"]}}, {"title": "이름 붙이기", "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "두 조각에 이름을 붙여요", "tone": "red", "size": 24}, {"id": "f1d", "type": "box", "x": 40, "y": 180, "w": 210, "h": 50, "label": "EPS 2,500", "size": 22}, {"id": "f2d", "type": "box", "x": 300, "y": 180, "w": 210, "h": 50, "label": "BPS 20,000", "size": 22}, {"id": "n1", "type": "text", "x": 74, "y": 268, "label": "PER = 12", "tone": "blue", "size": 24}, {"id": "n2", "type": "text", "x": 320, "y": 268, "label": "ROE = 12.5%", "tone": "blue", "size": 24}, {"id": "c1", "type": "text", "x": 30, "y": 318, "label": "EPS ÷ BPS = (250억 ÷ 1,000만 주) ÷ (2,000억 ÷ 1,000만 주)", "size": 18}, {"id": "c2", "type": "text", "x": 30, "y": 352, "label": "주식 수가 약분돼요 → 250억 ÷ 2,000억 = 12.5%", "tone": "red", "size": 20}], "note": "앞 조각 주가 ÷ EPS는 ==PER 12==예요. 뒤 조각 EPS ÷ BPS는 위아래의 \"÷ 1,000만 주\"가 약분되어 순이익 ÷ 자본, 곧 ==ROE 12.5%==가 돼요. EPS를 고른 까닭이 이거예요.", "guess": {"ask": "12 × 12.5%는?", "choices": ["1.2", "1.5", "15"], "answer": ["1.5"]}}, {"title": "확인", "remove": ["c2"], "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "곱해서 확인해요", "tone": "red", "size": 24}, {"id": "c1", "type": "text", "x": 30, "y": 330, "label": "PER × ROE = 12 × 0.125 = 1.5 = PBR", "tone": "red", "size": 26}], "note": "두 조각을 곱하면 12 × 0.125 = 1.5로 처음 PBR과 같아요. 값이 바뀌는 조작을 한 번도 안 했으니 당연하죠. 그래서 **PBR = PER × ROE**는 언제나 맞는 항등식이에요.", "guess": {"ask": "PER 12 그대로, ROE만 6.25%가 되면 PBR은?", "choices": ["0.75", "1.5", "3"], "answer": ["0.75"]}}, {"title": "ROE가 반이면", "remove": ["f1n", "f1l", "f1d", "x", "f2n", "f2l", "f2d", "eq", "n1", "n2", "c1"], "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "PER은 그대로, ROE가 반이 되면", "tone": "red", "size": 24}, {"id": "r1", "type": "text", "x": 40, "y": 130, "label": "PER 12 × ROE 12.5% = PBR 1.5", "tone": "gray", "size": 26}, {"id": "r2", "type": "text", "x": 40, "y": 200, "label": "PER 12 × ROE 6.25% = PBR 0.75", "tone": "red", "size": 26}, {"id": "r3", "type": "text", "x": 40, "y": 280, "label": "PER로는 싸지 않은데 PBR은 1 아래예요", "size": 22}], "note": "PER은 12 그대로인데 ROE만 반(6.25%)이 되면 PBR은 ==0.75==예요. 이익에 매긴 값으로는 전혀 싸지 않은데 PBR은 1 아래로 내려가요. **낮은 PBR의 원인이 가격이 아니라 ROE**일 수 있다는 뜻이에요.", "guess": {"ask": "PER 5, ROE 8%인 은행(가상)의 PBR은?", "choices": ["0.4", "4", "13"], "answer": ["0.4"]}}, {"title": "세 회사", "remove": ["r1", "r2", "r3"], "add": [{"id": "head", "type": "text", "x": 30, "y": 40, "label": "같은 곱셈, 세 회사(모두 가상)", "size": 24}, {"id": "th0", "type": "text", "x": 40, "y": 100, "label": "회사", "tone": "mute", "size": 20}, {"id": "th1", "type": "text", "x": 300, "y": 100, "label": "PER", "tone": "mute", "size": 20}, {"id": "th2", "type": "text", "x": 400, "y": 100, "label": "ROE", "tone": "mute", "size": 20}, {"id": "th3", "type": "text", "x": 510, "y": 100, "label": "PBR", "tone": "mute", "size": 20}, {"id": "t00", "type": "text", "x": 40, "y": 150, "label": "가나전자", "size": 24}, {"id": "t01", "type": "text", "x": 300, "y": 150, "label": "12", "size": 24}, {"id": "t02", "type": "text", "x": 400, "y": 150, "label": "12.5%", "size": 24}, {"id": "t03", "type": "text", "x": 510, "y": 150, "label": "1.5", "size": 24}, {"id": "t10", "type": "text", "x": 40, "y": 206, "label": "마바은행", "tone": "blue", "size": 24}, {"id": "t11", "type": "text", "x": 300, "y": 206, "label": "5", "tone": "blue", "size": 24}, {"id": "t12", "type": "text", "x": 400, "y": 206, "label": "8%", "tone": "blue", "size": 24}, {"id": "t13", "type": "text", "x": 510, "y": 206, "label": "0.4", "tone": "blue", "size": 24}, {"id": "t20", "type": "text", "x": 40, "y": 262, "label": "다라소프트", "tone": "red", "size": 24}, {"id": "t21", "type": "text", "x": 300, "y": 262, "label": "40", "tone": "red", "size": 24}, {"id": "t22", "type": "text", "x": 400, "y": 262, "label": "25%", "tone": "red", "size": 24}, {"id": "t23", "type": "text", "x": 510, "y": 262, "label": "10", "tone": "red", "size": 24}, {"id": "tf", "type": "text", "x": 40, "y": 330, "label": "PER × ROE = PBR", "size": 22}], "note": "가상의 세 회사예요. 마바은행의 PBR 0.4는 낮은 PER(5)과 낮은 ROE(8%)가 함께 만들었고, 다라소프트의 PBR 10은 높은 PER(40)과 높은 ROE(25%)가 함께 만들었어요. 낮은 PBR을 보면 **어느 조각이 낮은지**부터 봐요."}]}
```
:::

위아래 상자가 분수의 분자와 분모예요. 빨간 상자가 이번 장면에서 바뀐 곳이고, 파란 "= 1.5"는 장면마다 값이 그대로라는 표시예요.

같은 곱셈을 코드로 확인하고, 이어서 "모형"이 내놓는 값도 계산해 봐요. 모형은 아래 "왜 이렇게 돼요?"에서 설명해요.

```python
price, eps, bps = 30_000, 2_500, 20_000          # 가나전자(가상)
per, roe = price / eps, eps / bps
print("PBR 직접:", price / bps, "| PER × ROE:", per, "×", roe, "=", per * roe)

for name, p, r in [("가나전자", 12, 0.125), ("마바은행(가상)", 5, 0.08), ("다라소프트(가상)", 40, 0.25), ("가나전자 ROE 반토막", 12, 0.0625)]:
    print(f"{name:14s} PER {p:>4} × ROE {r:6.2%} = PBR {p * r:.2f}")

r_req = 0.09                                     # 요구수익률 가정
print("\n모형: PBR = (ROE - g) / (r - g), PER(다음 해 이익) = (1 - g/ROE) / (r - g)")
for roe_m in (0.06, 0.09, 0.125):
    row = []
    for g in (0.0, 0.02, 0.04):
        pbr_m = (roe_m - g) / (r_req - g)
        per_m = (1 - g / roe_m) / (r_req - g)
        row.append(f"g={g:.0%}: PBR {pbr_m:.2f} PER {per_m:.1f}")
    print(f"ROE {roe_m:5.1%} | " + " | ".join(row))
print("g=2%일 때 배당 가능 비율 1 - g/ROE =", round(1 - 0.02 / 0.125, 2))
```

실행 결과

```text
PBR 직접: 1.5 | PER × ROE: 12.0 × 0.125 = 1.5
가나전자           PER   12 × ROE 12.50% = PBR 1.50
마바은행(가상)       PER    5 × ROE  8.00% = PBR 0.40
다라소프트(가상)      PER   40 × ROE 25.00% = PBR 10.00
가나전자 ROE 반토막   PER   12 × ROE  6.25% = PBR 0.75

모형: PBR = (ROE - g) / (r - g), PER(다음 해 이익) = (1 - g/ROE) / (r - g)
ROE  6.0% | g=0%: PBR 0.67 PER 11.1 | g=2%: PBR 0.57 PER 9.5 | g=4%: PBR 0.40 PER 6.7
ROE  9.0% | g=0%: PBR 1.00 PER 11.1 | g=2%: PBR 1.00 PER 11.1 | g=4%: PBR 1.00 PER 11.1
ROE 12.5% | g=0%: PBR 1.39 PER 11.1 | g=2%: PBR 1.50 PER 12.0 | g=4%: PBR 1.70 PER 13.6
g=2%일 때 배당 가능 비율 1 - g/ROE = 0.84
```

## 왜 이렇게 돼요?

항등식은 "언제나 성립한다"까지만 말해요. **왜 ROE가 높은 회사의 PBR이 높은지**는 모형이 있어야 설명돼요. 가장 단순한 모형은 이렇게 이어져요.

1. 주가는 앞으로 받을 배당을 요구수익률로 할인한 값이에요. 배당이 해마다 성장률만큼 자라면 주가 = 다음 해 배당 ÷ (r − g)예요. 이걸 고든 성장 모형(Gordon Growth Model)이라고 불러요.
2. 다음 해 이익 = ROE × 지금 자본이에요.
3. 성장률만큼 자라려면 이익 가운데 g ÷ ROE만큼을 다시 투자해야 해요(새 돈도 같은 ROE를 번다고 가정해요). 그래서 나눠 줄 수 있는 몫은 1 − g ÷ ROE예요.
4. 1~3을 합치면 주가 = 자본 × (ROE − g) ÷ (r − g)예요. 그래서 **PBR = (ROE − g) ÷ (r − g)**, 다음 해 이익 기준 PER = (1 − g ÷ ROE) ÷ (r − g)예요. 둘을 나누면 다시 ROE가 나오니까 항등식과도 어긋나지 않아요.
5. 가나전자(ROE 12.5%, r 9%, g 2%)를 넣으면 PBR 1.50, PER 12.0으로 시장 가격과 맞아요.

코드의 표에서 세 가지가 읽혀요.

- **ROE가 r과 같으면** 성장률과 상관없이 PBR 1, PER 11.1이에요. 버는 만큼만 요구받는 돈은 더 굴려도 가치가 늘지 않아요.
- **ROE가 r보다 크면** 성장할수록 PBR과 PER이 올라요.
- **ROE가 r보다 작으면** 성장할수록 오히려 PBR과 PER이 내려가요. 요구보다 못 버는 사업을 키우면 가치가 줄어요.

::: why
PBR은 "ROE가 r을 얼마나 넘는가"를 담아요. PER은 거기에 "그 초과분이 얼마나 오래, 크게 자라는가"를 더 담아요. 그래서 PBR을 설명할 때는 ROE가 먼저 나와요.
:::

## 이 설명이 깔고 있는 가정

::: assume
항등식 PBR = PER × ROE는 세 지표를 같은 시점, 같은 기준으로 잴 때 가정 없이 맞아요. 모형은 다르게 세 가지를 가정해요. 첫째, ROE와 r과 g가 영원히 일정해요. 둘째, 새로 투자한 돈도 같은 ROE를 벌어요. 셋째, 이익에서 g ÷ ROE만 재투자하고 나머지는 주주에게 돌아와요. 가나전자는 실제로 이익의 40%만 배당한다고 했는데, 모형은 84%를 나눠 줄 수 있다고 봐요. 시장 가격과 숫자가 맞는다고 모형의 가정까지 맞는 건 아니에요.
:::

**실제 데이터와 맞나요?**

항등식은 실제 자료에서도 거의 맞아요. 금융위원회 자료(2024-02-26, Bloomberg 인용)의 2014~2023년 10년 평균으로 PER × ROE를 계산해 발표된 PBR과 견줘 봐요.

```python
data = {   # 2014~2023년 10년 평균, 금융위원회 밸류업 지원방안(2024-02-26) 표1, 출처 Bloomberg
    "한국": (14.16, 7.98, 1.04), "미국": (21.78, 14.85, 3.64), "일본": (16.86, 8.34, 1.40),
    "신흥국 평균": (14.32, 11.08, 1.58), "선진국 평균": (19.69, 11.55, 2.50),
}
for k, (per, roe, pbr) in data.items():
    print(f"{k:7s} PER {per:5.2f} × ROE {roe:5.2f}% = {per * roe / 100:.2f}  | 발표 PBR {pbr:.2f}")
```

실행 결과

```text
한국      PER 14.16 × ROE  7.98% = 1.13  | 발표 PBR 1.04
미국      PER 21.78 × ROE 14.85% = 3.23  | 발표 PBR 3.64
일본      PER 16.86 × ROE  8.34% = 1.41  | 발표 PBR 1.40
신흥국 평균  PER 14.32 × ROE 11.08% = 1.59  | 발표 PBR 1.58
선진국 평균  PER 19.69 × ROE 11.55% = 2.27  | 발표 PBR 2.50
```

일본과 신흥국은 거의 같고, 한국, 미국, 선진국은 조금 어긋나요. 세 지표를 10년 동안 **각각 따로 평균**했기 때문이에요. 곱의 평균은 평균의 곱과 달라요. 시장 전체 비율을 낼 때 적자 회사를 어떻게 다뤘는지도 지표마다 다를 수 있고요.

- **ROE는 PBR과 묶여요**: 펜먼(Penman, 1996)은 ROE의 차이가 PBR의 차이에는 반영되지만 PER의 차이에는 극단을 빼면 반영되지 않고, PER은 이후 이익 성장과 더 관련된다고 보고했어요. CFA Institute의 요약도 PBR이 PER보다 장래 ROE를 더 잘 잰다고 정리해요. 위 "왜 이렇게 돼요?"의 해석과 맞아요.

**다른 설명도 있어요.**

- **같은 할인율, 다른 답**: 현재가치와 DCF 페이지는 같은 9%, 2%를 쓰고도 주당 약 21,531원을 얻어요. 그쪽은 주주 몫 현금을 실제 잉여현금흐름 130억 원(성장 투자를 빼고 남는 돈)에서 출발하고, 이 모형은 이익 250억 원의 84%가 주주 몫이라고 봐요. 모형의 답은 "주주에게 실제로 돌아올 현금"을 어떻게 잡느냐에 크게 달려 있어요.
- **낮은 PBR의 원인은 하나가 아니에요**: 곱셈으로는 PER과 ROE 중 어느 조각이 낮은지까지만 보여요. 그 조각이 왜 낮은지는 위험, 성장 전망, 일시적인 이익 변화 같은 다른 이야기로 설명해야 해요.

## 이럴 땐 조심해요

- **적자**: EPS가 음수면 PER이 뜻을 잃어요. 곱셈은 여전히 맞지만(음수 × 음수) 해석할 수 없어요.
- **자본이 음수**: BPS와 ROE가 모두 뜻을 잃어요.
- **정의가 섞이면 등호가 깨져요**: ROE는 평균 자본으로, BPS는 기말 자본으로 계산하거나, EPS는 가중평균 주식 수로, BPS는 기말 주식 수로 나누면 PER × ROE가 PBR과 정확히 같지 않아요. 예상 이익으로 잰 선행 PER과 지난 이익으로 잰 ROE를 섞어도 마찬가지예요.
- **항등식은 원인을 말하지 않아요**: 자사주 매입이나 빚으로 ROE를 올리면 PER이 그대로인 한 PBR도 올라요. 하지만 위험이 커져 시장이 PER을 낮추면 PBR은 그대로이거나 내려갈 수 있어요.
- **모형의 분모**: r − g가 0에 가까우면 값이 폭발해요. 영원히 r만큼 자라는 회사는 없으니, g는 경제 전체의 성장보다 낮게 잡아요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**항등식 PBR = PER × ROE**

정의에서 바로 나와요. 가정이 없고 언제나 맞아요. 대신 "무엇이 무엇을 움직이는지"는 말하지 않아요.
:::
::: col
**모형 PBR = (ROE − g) ÷ (r − g)**

할인, 성장, 재투자에 대한 가정이 필요해요. 틀릴 수 있지만 "ROE가 r을 넘을 때만 장부보다 비싸다"는 원인을 설명해요.
:::
::::

물리에서 km/h × h = km처럼 단위가 약분되는 것과 같은 모양이에요. EPS ÷ BPS에서 "÷ 주식 수"가 위아래로 약분되어 회사 전체의 비율인 ROE가 남아요. 단위만 맞춰 봐도 식이 맞는지 가늠할 수 있어요.

## 스스로 확인해 봐요

::: check
안 보고 PBR = PER × ROE를 처음부터 끌어내 보세요. 어느 단계에서 주식 수가 사라지나요?

PBR = 주가 ÷ BPS = (주가 ÷ BPS) × (EPS ÷ EPS) = (주가 ÷ EPS) × (EPS ÷ BPS) = PER × (EPS ÷ BPS)예요. 마지막 조각에서 EPS = 순이익 ÷ 주식 수, BPS = 자본 ÷ 주식 수이니까 주식 수가 약분되어 순이익 ÷ 자본, 곧 ROE가 돼요.
:::

::: check
PBR 0.6인 두 회사가 있어요. A는 PER 4·ROE 15%, B는 PER 12·ROE 5%예요. 낮은 PBR의 원인이 각각 무엇인지 내 말로 설명해 보세요.

A는 자본으로 잘 버는데(ROE 15%) 이익에 매긴 가격이 낮아요(PER 4). B는 이익 대비 가격은 보통인데(PER 12) 자본으로 버는 힘이 약해요(ROE 5%). 같은 0.6이라도 B의 낮은 PBR은 "싸다"보다 "요구수익률보다 못 번다"에 가까워요.
:::

::: check
요구수익률 9%에서 ROE 6%인 회사가 이익을 더 많이 재투자해 성장률을 2%에서 4%로 올리면, 모형상 PBR은 어떻게 될까요? 왜 그럴까요?

0.57에서 0.40으로 내려가요. ROE(6%)가 요구수익률(9%)보다 낮은 사업을 키우면, 주주가 다른 곳에서 얻을 수 있는 9%보다 못한 곳에 돈을 더 묶는 셈이기 때문이에요.
:::
