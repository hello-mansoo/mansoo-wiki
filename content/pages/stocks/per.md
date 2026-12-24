---
{
  "title": "PER (주가수익비율)",
  "titleEn": "Price-to-Earnings Ratio (P/E, PER)",
  "summary": "주가 ÷ EPS예요. 1년 이익의 몇 배를 내고 사는지, 곧 몇 년치 이익인지 보여 줘요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["valuation","per","earnings"],
  "links": [
    {"to":"stocks/eps","kind":"builds_on","reason":"PER의 분모가 EPS라서, EPS가 일회성 이익이나 주식 수 변화로 흔들리면 PER도 같이 흔들려요."},
    {"to":"stocks/market-cap","kind":"builds_on","reason":"주가 ÷ EPS와 시가총액 ÷ 순이익은 분자와 분모에 같은 주식 수가 곱해져 있어서 같은 값이에요."},
    {"to":"stocks/per-pbr-roe","kind":"then","reason":"PER에 ROE를 곱하면 PBR이 돼요. 같은 PER이라도 ROE가 다르면 장부가치 대비 가격이 달라져요."},
    {"to":"stocks/peg","kind":"then","reason":"PER이 높은 이유가 성장 기대인지 보려고 PER을 EPS 성장률로 나눈 것이 PEG예요."},
    {"to":"economics/bond-price-yield","kind":"related","reason":"PER의 역수인 이익수익률은 채권 수익률과 같은 '가격 대비 연간 수익' 단위예요. 그래서 금리가 오르면 같은 이익에 매기는 배수가 낮아지는 압력이 생겨요."}
  ],
  "sources": [
    {"title":"Basu (1977), Investment Performance of Common Stocks in Relation to Their Price-Earnings Ratios, Journal of Finance 32(3): 663–682","publisher":"American Finance Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"Campbell & Shiller (1998), Valuation Ratios and the Long-Run Stock Market Outlook, Journal of Portfolio Management 24(2): 11–26","kind":"paper","accessed":"2026-12-21"},
    {"title":"Penman (1996), The Articulation of Price-Earnings Ratios and Market-to-Book Ratios and the Evaluation of Growth, Journal of Accounting Research 34(2): 235–259","url":"https://business.columbia.edu/faculty/research/articulation-price-earnings-ratios-and-market-book-ratios-and-evaluation-growth","publisher":"Columbia Business School (초록)","kind":"paper","accessed":"2026-12-21"},
    {"title":"CFA Digest 27(2), 1997 — Penman (1996) 요약: P/E와 일시적 이익, Molodovsky 효과","url":"https://rpc.cfainstitute.org/research/cfa-digest/1997/05/the-articulation-of-priceearnings-ratios-and-market-to-book-ratios-and-the-evaluation-of-growt","publisher":"CFA Institute","kind":"article","accessed":"2026-12-22"},
    {"title":"한국 증시 도약을 위한 기업 밸류업 지원방안 (별첨2, 표1·표4, 출처 Bloomberg)","url":"https://www.fsc.go.kr/no010101/81780","publisher":"금융위원회 등 유관기관 합동 (2024-02-26)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

주가 3만 원, 비싼 걸까요, 싼 걸까요?

가격만 봐서는 알 수 없어요. 같은 3만 원이라도 한 주가 1년에 3,000원을 버는 회사와 300원을 버는 회사는 전혀 달라요. 앞의 회사는 10년치 이익 값을, 뒤의 회사는 100년치 이익 값을 내는 셈이니까요.

주가수익비율(PER)은 가격을 **1년 이익**으로 나눠서 "이익 1원에 몇 원을 내고 있나"로 바꿔 줘요. 그래야 크기도 주가 수준도 다른 회사들을, 그리고 같은 회사의 다른 시점을 같은 잣대 위에 올려놓을 수 있어요.

## 이름부터 알고 가요

- **주가수익비율(Price-to-Earnings Ratio, PER)**: 주가 ÷ 주당순이익(EPS)이에요. 회사 전체로는 시가총액 ÷ 순이익이고, 단위는 "배"예요. 영어권에서는 P/E라고 써요.
- **시가총액(Market Capitalization)**: 주가 × 주식 수, 곧 회사 전체를 지금 값으로 사는 데 드는 돈이에요.
- **이익수익률(Earnings Yield)**: EPS ÷ 주가 = 1 ÷ PER이에요. "이 가격에 사면 1년에 가격의 몇 %가 이익으로 생기나"를 뜻해요.
- **후행 PER(Trailing P/E)**: 이미 발표된 최근 1년 이익(보통 최근 네 분기 합)으로 나눈 PER이에요.
- **선행 PER(Forward P/E)**: 애널리스트가 예상한 다음 1년 이익으로 나눈 PER이에요. 예상이 틀리면 같이 틀려요.
- **요구수익률(Required Return)**: 주주가 이 위험을 지는 대가로 기대하는 연 수익률이에요. 이 위키의 예시에서는 9%로 가정해요.

비유하면 **가게를 통째로 사는 값**이에요. 1년에 1억을 버는 가게를 12억에 산다면 "12년치 이익을 미리 내고 산다"는 뜻이죠. 주식 한 주를 사는 것도 회사의 아주 작은 조각을 사는 거라 셈법이 같아요.

## 처음엔 이렇게 생겼어요

그림에서는 **예시 가게** 하나를 써요. 1년에 1억 원을 벌고, 가게 값은 12억 원이에요.

코드에서는 이 위키의 **가상의 예시 회사 가나전자**를 써요.

| 항목 | 값 |
|---|---|
| 주가 | 30,000원 |
| 보고된 EPS | 2,500원 (토지 처분 이익 포함) |
| 조정 EPS | 2,100원 (일회성 제외) |
| PER | 30,000 ÷ 2,500 = 12.0배 |
| 시가총액 ÷ 순이익 | 3,000억 ÷ 250억 = 12.0배 (같은 값) |

가게와 가나전자는 둘 다 PER 12배예요. 숫자의 크기만 다르고 뜻은 같아요.

## 한 칸씩 따라가 봐요

규칙은 **PER = 가격 ÷ 1년 이익**이에요. 1년 이익을 상자 하나로 놓고, 가격만큼 채우려면 상자가 몇 개 필요한지 세어 봐요.

::: sketch
```json
{"caption": "1년에 1억을 버는 가게(예시)를 12억에 사면, 몇 년치 이익을 내는 셈일까요", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "처음", "add": [{"id": "shop", "type": "box", "x": 30, "y": 40, "w": 176, "h": 96, "label": "가게(예시)", "size": 22}, {"id": "base", "type": "line", "x": 30, "y": 392, "x2": 610, "y2": 392, "tone": "gray"}, {"id": "profit", "type": "box", "x": 220, "y": 58, "w": 198, "h": 60, "label": "이익 1억/년", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "1년에 1억을 버는 가게, 얼마면 살까요?", "size": 22}], "note": "동네 가게 하나가 1년에 **1억 원**을 벌어요(예시 숫자예요). 이 가게를 통째로 산다면 얼마까지 낼 수 있을까요? 주식 한 주를 사는 것도 회사의 아주 작은 조각을 사는 일이라 셈법이 같아요.", "guess": {"ask": "12억에 사면 1억씩 몇 년을 모아야 값을 채울까요?", "choices": ["1년", "12년", "120년"], "answer": ["12년"]}}, {"title": "PER 12배 = 12년치", "add": [{"id": "tag", "type": "box", "x": 432, "y": 58, "w": 176, "h": 60, "label": "가게 값 12억", "tone": "red", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "PER = 12억 ÷ 1억 = 12배", "tone": "red", "size": 26}, {"id": "y0", "type": "box", "x": 34, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 48.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y1", "type": "box", "x": 81, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 95.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y2", "type": "box", "x": 128, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 142.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y3", "type": "box", "x": 175, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 189.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y4", "type": "box", "x": 222, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 236.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y5", "type": "box", "x": 269, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 283.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y6", "type": "box", "x": 316, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 330.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y7", "type": "box", "x": 363, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v7", "type": "text", "x": 377.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y8", "type": "box", "x": 410, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v8", "type": "text", "x": 424.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y9", "type": "box", "x": 457, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v9", "type": "text", "x": 471.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y10", "type": "box", "x": 504, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v10", "type": "text", "x": 518.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y11", "type": "box", "x": 551, "y": 322, "w": 40, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v11", "type": "text", "x": 565.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "sum", "type": "text", "x": 40, "y": 226, "label": "1억짜리 12칸 = 12년치 이익", "size": 20}], "note": "가게 값이 12억이면 1억짜리 이익 상자를 **12개** 모아야 값을 다 채워요. 가격을 1년 이익으로 나눈 이 12가 ==PER 12배==예요. 이익이 그대로 이어진다면 \"12년치 이익을 미리 내고 산다\"는 뜻이죠.", "guess": {"ask": "이익이 해마다 8%씩 늘면 몇 년이면 12억을 넘을까요?", "choices": ["12년", "9년", "6년"], "answer": ["9년"]}}, {"title": "이익이 자라면", "remove": ["y9", "v9", "y10", "v10", "y11", "v11"], "add": [{"id": "tag", "type": "box", "x": 432, "y": 58, "w": 176, "h": 60, "label": "가게 값 12억", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "이익이 해마다 8%씩 늘면 9년", "tone": "red", "size": 26}, {"id": "y0", "type": "box", "x": 40, "y": 322, "w": 52, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 60.4, "y": 308, "label": "1", "tone": "blue", "size": 18}, {"id": "y1", "type": "box", "x": 102, "y": 316.4, "w": 52, "h": 75.6, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 108.6, "y": 302.4, "label": "1.08", "tone": "blue", "size": 18}, {"id": "y2", "type": "box", "x": 164, "y": 310.4, "w": 52, "h": 81.6, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 170.6, "y": 296.4, "label": "1.17", "tone": "blue", "size": 18}, {"id": "y3", "type": "box", "x": 226, "y": 303.8, "w": 52, "h": 88.2, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 232.6, "y": 289.8, "label": "1.26", "tone": "blue", "size": 18}, {"id": "y4", "type": "box", "x": 288, "y": 296.8, "w": 52, "h": 95.2, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 294.6, "y": 282.8, "label": "1.36", "tone": "blue", "size": 18}, {"id": "y5", "type": "box", "x": 350, "y": 289.1, "w": 52, "h": 102.9, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 356.6, "y": 275.1, "label": "1.47", "tone": "blue", "size": 18}, {"id": "y6", "type": "box", "x": 412, "y": 280.9, "w": 52, "h": 111.1, "tone": "blue", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 418.6, "y": 266.9, "label": "1.59", "tone": "blue", "size": 18}, {"id": "y7", "type": "box", "x": 474, "y": 272, "w": 52, "h": 120, "tone": "blue", "fill": "hachure"}, {"id": "v7", "type": "text", "x": 480.6, "y": 258, "label": "1.71", "tone": "blue", "size": 18}, {"id": "y8", "type": "box", "x": 536, "y": 262.4, "w": 52, "h": 129.6, "tone": "blue", "fill": "hachure"}, {"id": "v8", "type": "text", "x": 542.6, "y": 248.4, "label": "1.85", "tone": "blue", "size": 18}, {"id": "sum", "type": "text", "x": 40, "y": 226, "label": "9년 합계 12.49억 ≥ 12억", "size": 20}], "note": "이익이 해마다 8%씩 자란다면 상자가 점점 커져서 **9년**이면 12억을 넘어요. 그래서 성장할 거라고 믿는 사람은 같은 1억 이익에도 12억보다 더 낼 수 있어요. ==높은 PER의 첫째 설명은 성장 기대==예요.", "guess": {"ask": "올해만 이익이 0.5억으로 줄면 올해 PER은?", "choices": ["6배", "12배", "24배"], "answer": ["24배"]}}, {"title": "이익이 잠깐 줄면", "remove": ["v0", "v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"], "add": [{"id": "profit", "type": "box", "x": 220, "y": 58, "w": 198, "h": 60, "label": "이익 0.5억/년", "tone": "red", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "올해 PER = 12억 ÷ 0.5억 = 24배", "tone": "red", "size": 26}, {"id": "y0", "type": "box", "x": 34, "y": 357, "w": 36, "h": 35, "tone": "red", "fill": "hachure"}, {"id": "y1", "type": "box", "x": 78, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y2", "type": "box", "x": 122, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y3", "type": "box", "x": 166, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y4", "type": "box", "x": 210, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y5", "type": "box", "x": 254, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y6", "type": "box", "x": 298, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y7", "type": "box", "x": 342, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y8", "type": "box", "x": 386, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y9", "type": "box", "x": 430, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y10", "type": "box", "x": 474, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y11", "type": "box", "x": 518, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "y12", "type": "box", "x": 562, "y": 322, "w": 36, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "sum", "type": "text", "x": 40, "y": 226, "label": "내년에 1억으로 돌아오면 13년이면 채워요", "size": 20}], "note": "올해만 공사 때문에 이익이 0.5억으로 줄었어요(빨간 상자). 가게 값은 그대로라 올해 PER은 **24배**로 뛰어요. 그런데 내년에 1억으로 돌아오면 13년이면 값을 채워요. ==높은 PER의 둘째 설명은 이익이 잠깐 줄어든 것==이에요.", "guess": {"ask": "이익이 −0.2억(적자)이면 PER은?", "choices": ["−60배", "60배", "의미 없음"], "answer": ["의미 없음"]}}, {"title": "적자면", "remove": ["y1", "y2", "y3", "y4", "y5", "y6", "y7", "y8", "y9", "y10", "y11", "y12"], "add": [{"id": "profit", "type": "box", "x": 220, "y": 58, "w": 198, "h": 60, "label": "이익 −0.2억/년", "tone": "red", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "PER = 12억 ÷ (−0.2억) → 의미 없음", "tone": "red", "size": 26}, {"id": "sum", "type": "text", "x": 40, "y": 226, "label": "이익이 없으면 '몇 년치'를 셀 수 없어요", "size": 20}, {"id": "y0", "type": "box", "x": 34, "y": 392, "w": 40, "h": 14, "tone": "red", "fill": "hachure"}], "note": "적자가 나서 이익이 −0.2억이면 PER은 음수가 돼요. 음수 PER은 \"아주 싸다\"는 뜻이 아니에요. 몇 년치 이익인지 셀 수 없다는 뜻이라 보통 표에서는 빈칸으로 둬요."}, {"title": "정리", "remove": ["sum", "y0"], "add": [{"id": "profit", "type": "box", "x": 220, "y": 58, "w": 198, "h": 60, "label": "이익 1억/년", "size": 22}, {"id": "eq", "type": "text", "x": 40, "y": 186, "label": "가나전자(가상)도 같은 셈이에요", "size": 22}, {"id": "l1", "type": "text", "x": 40, "y": 236, "label": "시가총액 3,000억 ÷ 순이익 250억 = 12", "tone": "blue", "size": 22}, {"id": "l2", "type": "text", "x": 40, "y": 280, "label": "주가 30,000 ÷ EPS 2,500 = 12", "tone": "blue", "size": 22}, {"id": "l3", "type": "text", "x": 40, "y": 336, "label": "PER이 높다 = 성장 기대? 이익이 잠깐 줄어서?", "tone": "red", "size": 22}], "note": "가나전자(가상)도 똑같이 셈해요. 회사 전체를 사는 값(시가총액 3,000억)을 1년 순이익 250억으로 나누면 12배이고, 주가를 EPS로 나눠도 12배예요. PER이 높게 나오면 **성장 기대인지, 이익이 잠깐 줄어서인지**부터 물어봐요."}]}
```
:::

파란 상자 하나가 1년치 이익이고, 모든 상자는 같은 눈금으로 그렸어요(1억 = 같은 높이). 빨간색이 이번 장면에서 바뀐 곳이에요. 상자 수를 세면 "몇 년치 이익을 내고 샀는지"가 보여요.

PER은 두 숫자의 비율이라서 **가격이 움직여도, 이익이 움직여도** 바뀌어요. 가나전자에 가상의 사건을 차례로 적용해 봐요. 마지막 세 줄은 그림의 상자 세기를 회사 전체 숫자로 다시 한 거예요.

```python
def per(price, eps):
    return round(price / eps, 2) if eps > 0 else "의미 없음(적자)"

steps = [
    ("1 처음",            30_000, 2_500),
    ("2 일회성 제거",      30_000, 2_100),
    ("3 주가 +20%",        36_000, 2_100),
    ("4 다음 해 EPS +8%",  36_000, round(2_100 * 1.08)),
    ("5 불황: EPS 절반, 주가 -25%", 27_000, round(2_100 * 1.08 / 2)),
    ("6 적자",            27_000, -500),
]
for name, p, e in steps:
    print(f"{name:28s} 주가 {p:>6} EPS {e:>6} PER {per(p, e)}")

print("이익수익률(1/PER):", round(2_500 / 30_000 * 100, 2), "%")

def payback(cap, earnings):              # 시가총액만큼 이익이 쌓이는 데 몇 년?
    years, total = 0, 0
    for e in earnings:
        years += 1; total += e
        if total >= cap:
            return years, round(total)

flat = [250] * 50                        # 가나전자: 시가총액 3,000억, 순이익 250억(가상)
grow = [250 * 1.08 ** k for k in range(50)]
dip = [125] + [250] * 49                 # 올해만 이익 절반, 내년부터 원래대로
print("이익이 그대로면:", payback(3000, flat))
print("이익이 매년 8% 늘면:", payback(3000, grow))
print("올해만 반토막이면: PER", 3000 / 125, "| 실제로 채우는 데", payback(3000, dip))
```

실행 결과

```text
1 처음                         주가  30000 EPS   2500 PER 12.0
2 일회성 제거                     주가  30000 EPS   2100 PER 14.29
3 주가 +20%                    주가  36000 EPS   2100 PER 17.14
4 다음 해 EPS +8%               주가  36000 EPS   2268 PER 15.87
5 불황: EPS 절반, 주가 -25%        주가  27000 EPS   1134 PER 23.81
6 적자                         주가  27000 EPS   -500 PER 의미 없음(적자)
이익수익률(1/PER): 8.33 %
이익이 그대로면: (12, 3000)
이익이 매년 8% 늘면: (9, 3122)
올해만 반토막이면: PER 24.0 | 실제로 채우는 데 (13, 3125)
```

두 가지가 눈에 띄어요. 2단계에서는 같은 회사, 같은 가격인데 PER 12와 PER 14.29가 둘 다 나와요. 어느 EPS로 나눴는지부터 확인해야 해요. 5단계에서는 주가가 떨어졌는데 PER은 오히려 "비싸 보이는" 쪽으로 갔어요. 분모(EPS)가 분자(주가)보다 더 많이 줄었기 때문이에요.

## 왜 이렇게 돼요?

1. **배수로 읽으면 회수 기간이에요.** PER 12는 "지금 이익이 그대로 이어지면 회사를 산 값을 이익으로 채우는 데 12년"이라는 뜻이에요. 이익이 매년 8% 늘면 9년이면 넘어요. 그래서 성장 기대가 클수록 시장은 더 높은 PER을 받아들여요.
2. **역수로 읽으면 수익률이에요.** 이익수익률 8.33%는 채권 금리와 같은 단위예요. 금리가 오르면 같은 이익에 덜 내려는 압력이 생기고, 요구수익률이 높은(위험이 큰) 회사는 PER이 낮게 매겨져요.
3. **두 힘을 합치면 하나의 식이 돼요.** 배당할인모형(Dividend Discount Model)으로 정리하면 PER은 "앞으로 나눠 줄 수 있는 이익의 비율 ÷ (요구수익률 − 성장률)" 꼴이에요. PER이 높다는 것은 성장률이 높거나, 요구수익률이 낮거나, 둘 다라는 뜻이에요. 이 식을 가나전자 숫자로 따라가는 것은 PER·PBR·ROE의 관계 페이지에서 해요.
4. **분모가 한 해 숫자라서 잘 흔들려요.** 가격은 앞으로 여러 해를 보고 매겨지는데, PER의 분모는 한 해 이익이에요. 그 한 해가 유난히 나쁘면 PER이 높게, 유난히 좋으면 낮게 나와요. 그림의 "이익이 잠깐 줄면" 장면이 이 경우예요.

::: why
PER은 "가격 안에 몇 년치 이익이 들어 있나"를 재요. 그 값이 크면 시장이 앞으로 이익이 자랄 거라고 보거나, 올해 이익이 평소보다 작거나, 둘 중 하나예요.
:::

## 이 설명이 깔고 있는 가정

::: assume
PER로 "싸다, 비싸다"를 말하려면 세 가지를 가정해야 해요. 첫째, 분모의 이익이 앞으로의 이익을 대표해요. 둘째, 견주는 회사들의 위험과 성장 전망이 비슷해요. 셋째, 회계 처리가 같아요. 가게와 가나전자의 숫자는 설명을 위해 지어낸 거예요.
:::

**실제 데이터와 맞나요?**

- **낮은 PER과 이후 수익**: 바수(Basu, 1977)는 1957~1971년 뉴욕증권거래소 주식에서 PER이 낮은 묶음이 높은 묶음보다 위험을 조정한 뒤에도 수익률이 높았다고 보고했어요.
- **높은 PER에는 일시적 이익이 섞여 있어요**: 펜먼(Penman, 1996)의 1968~1985년 자료에서 PER이 높은 묶음은 이후 이익 성장도 높았어요. 그런데 펜먼은 앞으로의 이익 성장률이 지금 이익 수준에 크게 좌우되고, 그 수준은 흔히 일시적이라고 설명했어요. CFA Institute의 요약은 그래서 "PER은 장래 성장을 잘 알려 주지 못한다"고 정리해요. 반대로 올해 이익이 유난히 높았던 낮은 PER 회사는 다음 해 이익이 되돌아가는 경향(몰로돕스키 효과, Molodovsky effect)이 있었다고 적었어요.
- **시장 전체 수준**: 캠벨과 실러(Campbell & Shiller, 1998)는 시장 전체의 가격 대비 이익 비율이 역사적 평균에서 멀어졌을 때, 그 뒤 비율을 되돌린 것은 주로 이익이 아니라 가격이었다고 분석했어요.
- **한국 자료**: 금융위원회 자료(2024-02-26, Bloomberg 인용)에서 2014~2023년 10년 평균 PER은 한국 14.16배, 미국 21.78배, 선진국 평균 19.69배였어요. 같은 자료는 2023년 말 한국 PER이 19.78배로 높았던 이유를 "분모(당기순이익)가 감소"했기 때문이라고 주석에 적었어요. 주가가 비싸져서가 아니라 이익이 줄어서 PER이 올라간 실제 사례예요.

**다른 설명도 있어요.**

- **성장 기대 vs 이익의 일시적 하락**: 같은 PER 24도 "앞으로 크게 자랄 회사"일 수도 있고, "올해만 이익이 반토막 난 회사"일 수도 있어요. 둘을 가르려면 몇 년치 이익 흐름과 이익이 줄어든 까닭을 함께 봐야 해요.
- **위험의 값**: 낮은 PER은 시장의 착오가 아니라 더 큰 위험(그래서 더 높은 요구수익률)이나 더 낮은 성장 전망에 대한 정당한 가격일 수도 있어요. 위 연구들도 어느 설명이 맞는지는 학계에서 논쟁이 이어지고 있어요.

## 이럴 땐 조심해요

- **경기 순환 업종의 함정**: 호황 꼭대기에서는 이익이 가장 커서 PER이 낮아 보이고, 불황 바닥에서는 이익이 거의 없어서 PER이 치솟아요. 반도체, 철강, 해운처럼 이익이 크게 출렁이는 업종은 한 해 PER로 판단하기 어려워요.
- **이익이 0에 가까울 때**: 분모가 아주 작으면 PER이 수백 배로 튀어요. 숫자가 크다는 것 말고는 알려 주는 게 없어요.
- **업종이 다를 때**: 은행처럼 자산이 대부분 금융자산인 회사와, 연구개발비를 비용으로 써서 이익이 작게 잡히는 기술 회사는 PER의 "보통 수준"이 달라요. 같은 업종끼리 견줘요.
- **선행 PER**: 예상 이익은 낙관 쪽으로 치우칠 수 있고, 예상이 바뀌면 PER도 바뀌어요.
- **어떤 이익인가**: 지배주주 순이익, 연결 순이익, 조정 이익 중 무엇으로 나눴는지 출처마다 달라요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**PER (이익 기준)**

1년 동안 번 이익(흐름)과 가격을 견줘요. 사업이 얼마나 버는지를 반영하지만, 이익이 출렁이거나 적자면 쓰기 어려워요.
:::
::: col
**PBR (장부 기준)**

한 시점에 쌓인 자본(잔액)과 가격을 견줘요. 적자여도 계산되지만, 그 자본으로 얼마를 버는지는 따로 봐야 해요.
:::
::::

채권과도 견줘 볼 수 있어요. 채권은 받을 이자가 계약으로 정해져 있어요. 주식의 이익수익률은 회사가 실제로 벌어야 생기고 해마다 바뀌어요. 같은 8%라도 확실한 정도가 달라요.

## 스스로 확인해 봐요

::: check
주가는 그대로인데 PER이 15에서 10으로 내려갔어요. 무슨 일이 일어났을까요?

EPS가 1.5배로 늘었어요. PER = 주가 ÷ EPS이니까, 분자가 같으면 분모가 15 ÷ 10 = 1.5배가 된 거예요. 가격이 싸진 게 아니라 이익이 늘었어요.
:::

::: check
PER 24인 회사 두 곳이 있어요. 한 곳은 "성장 기대", 다른 한 곳은 "이익의 일시적 하락"이 이유예요. 어떤 자료를 보면 둘을 가를 수 있을지 내 말로 설명해 보세요.

지난 몇 년의 이익 흐름을 봐요. 이익이 꾸준히 늘어 왔고 가격이 그 성장을 앞서 반영했다면 성장 기대 쪽이에요. 평소 이익보다 올해만 크게 줄었고 그 까닭이 공사나 일회성 비용처럼 되돌아올 일이라면 일시적 하락 쪽이에요. 그림의 가게처럼, 올해 PER은 24여도 이익이 돌아오면 13년이면 값을 채워요.
:::

::: check
안 보고 다시 해 보기: 1년에 2억을 버는 가게를 30억에 사면 PER은 얼마이고, 이익수익률은 몇 %일까요?

PER = 30억 ÷ 2억 = 15배예요. 이익수익률은 1 ÷ 15 ≈ 6.67%예요. 이익이 그대로면 값을 채우는 데 15년이 걸려요.
:::
