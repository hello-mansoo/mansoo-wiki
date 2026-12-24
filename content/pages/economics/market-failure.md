---
{
  "title": "시장 실패와 외부 효과",
  "titleEn": "Market Failure · Externality",
  "summary": "거래하지 않은 사람에게 비용이 넘어가면, 시장 균형이 사회 전체로 보아 너무 많아져요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["externality","market-failure","pigou"],
  "links": [
    {"to":"economics/supply-demand","kind":"builds_on","reason":"외부 효과는 공급 곡선이 사회 전체의 비용을 다 담지 못할 때 생겨요. 수요와 공급에서 균형이 어디서 정해지는지 먼저 알아야 시장 실패에서 무엇이 어긋나는지 보여요."},
    {"to":"economics/marginal-thinking","kind":"builds_on","reason":"공장은 자기 한계비용이 가격과 같아질 때까지 만들어요. 한계적 사고로 보면 주민이 떠안는 한계 피해가 그 계산에서 빠진 게 과잉 생산의 원인이에요."},
    {"to":"economics/fiscal-policy","kind":"related","reason":"피구세는 외부 비용만큼 세금을 매겨 가격에 비용을 되돌려 넣어요. 이런 세금과 공공재 공급은 재정정책의 수입과 지출 양쪽에 걸려 있어요."}
  ],
  "sources": [
    {"title":"The Economics of Welfare (A. C. Pigou, 1920)","publisher":"Macmillan","kind":"book","accessed":"2026-12-21"},
    {"title":"The Problem of Social Cost (Ronald H. Coase), Journal of Law and Economics 3, 1960","publisher":"University of Chicago Press","kind":"paper","accessed":"2026-12-21"},
    {"title":"The Market for \"Lemons\": Quality Uncertainty and the Market Mechanism (George A. Akerlof), Quarterly Journal of Economics 84(3), 1970","publisher":"Oxford University Press","kind":"paper","accessed":"2026-12-21"},
    {"title":"The SO2 Allowance Trading System: The Ironic History of a Grand Policy Experiment (Richard Schmalensee, Robert N. Stavins), Journal of Economic Perspectives 27(1), 2013","publisher":"American Economic Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"Principles of Economics (N. Gregory Mankiw), Ch. 10 Externalities","publisher":"Cengage","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

강가 공장이 폐수를 흘려보내요. 피해는 누가 볼까요? 공장도 아니고 공장 물건을 산 손님도 아닌, 거래에 끼지도 않은 주민이에요.

수요와 공급의 균형은 "사는 사람과 파는 사람이 모든 비용과 이익을 치른다"는 전제가 있을 때만 사회 전체로 좋은 결과예요. 공장 장부에 폐수 피해가 없으면 공장은 너무 많이 만들어요. 시장이 스스로 좋은 양을 못 찾는 경우를 알아야 세금, 규제, 배출권 같은 정책이 왜 있는지 이해할 수 있어요.

## 이름부터 알고 가요

- **시장 실패(Market Failure)**: 시장 균형이 사회 전체의 순이익을 가장 크게 만들지 못하는 상태예요.
- **외부 효과(Externality)**: 거래 밖의 사람에게 대가 없이 넘어가는 비용(부정적 외부 효과)이나 이익(긍정적 외부 효과)이에요.
- **사적 한계비용(Private Marginal Cost)**: 생산자가 한 단위 더 만들 때 직접 내는 비용이에요.
- **사회적 한계비용(Social Marginal Cost)**: 사적 한계비용에 남이 떠안는 한계 피해를 더한 값이에요.
- **사중손실(Deadweight Loss)**: 잘못된 양 때문에 사라진 사회 전체의 순이익이에요.
- **피구세(Pigouvian Tax)**: 외부 비용만큼 매기는 세금이에요. 피구(A. C. Pigou)가 제안했어요.
- **코스 정리(Coase Theorem)**: 권리가 분명하고 협상 비용이 없으면, 당사자끼리 협상해서 같은 효율적인 양에 닿는다는 주장이에요.

외부 효과 말고도 **공공재(Public Good)**, **정보 비대칭(Information Asymmetry)**, **시장 지배력(Market Power)**이 대표적인 시장 실패 원인이에요.

계산서를 반만 받은 식당을 떠올려 보세요. 음식값의 절반을 옆 테이블이 낸다면 누구든 평소보다 많이 시키겠죠.

## 한 칸씩 따라가 봐요

강가 공장의 시장이에요. 숫자는 설명을 위해 고른 거예요(단위 생략).

- q번째 제품에 사는 쪽이 내려는 값: **100 − q** (q는 생산량)
- 공장의 사적 한계비용: **20 + q**
- 한 단위마다 주민이 입는 피해: **20** → 사회적 한계비용은 **40 + q**

| 생산량 | 사는 쪽이 내려는 값 | 사적 한계비용 | 사회적 한계비용 | 공장 판단 | 사회 판단 |
|---|---|---|---|---|---|
| 20 | 80 | 40 | 60 | 만들어요 | 만들어요 |
| 30 | 70 | 50 | **70** | 만들어요 | **여기서 멈춰요** |
| 35 | 65 | 55 | 75 | 만들어요 | 손해예요 |
| 40 | 60 | **60** | 80 | **여기서 멈춰요** | 손해예요 |

::: sketch
```json
{"caption": "강가 공장: 주민 피해를 빼고 계산하면 40개, 넣으면 30개가 맞아요", "kind": "frames", "width": 640, "height": 450, "frames": [{"title": "시장 균형", "add": [{"id": "ax", "type": "arrow", "x": 70, "y": 380, "x2": 606, "y2": 380}, {"id": "ay", "type": "arrow", "x": 70, "y": 380, "x2": 70, "y2": 80}, {"id": "yl", "type": "text", "x": 24, "y": 66, "label": "값", "tone": "mute", "size": 18}, {"id": "xl", "type": "text", "x": 536, "y": 426, "label": "생산량", "tone": "mute", "size": 18}, {"id": "tp20", "type": "text", "x": 34, "y": 323.2, "label": "20", "tone": "mute", "size": 18}, {"id": "tp40", "type": "text", "x": 34, "y": 266.4, "label": "40", "tone": "mute", "size": 18}, {"id": "tp60", "type": "text", "x": 34, "y": 209.6, "label": "60", "tone": "mute", "size": 18}, {"id": "tp80", "type": "text", "x": 34, "y": 152.8, "label": "80", "tone": "mute", "size": 18}, {"id": "tq10", "type": "text", "x": 146.7, "y": 400, "label": "10", "tone": "mute", "size": 18}, {"id": "tq20", "type": "text", "x": 233.3, "y": 400, "label": "20", "tone": "mute", "size": 18}, {"id": "tq30", "type": "text", "x": 320, "y": 400, "label": "30", "tone": "mute", "size": 18}, {"id": "tq40", "type": "text", "x": 406.7, "y": 400, "label": "40", "tone": "mute", "size": 18}, {"id": "tq50", "type": "text", "x": 493.3, "y": 400, "label": "50", "tone": "mute", "size": 18}, {"id": "D", "type": "line", "x": 70, "y": 96, "x2": 590, "y2": 266.4}, {"id": "P", "type": "line", "x": 70, "y": 323.2, "x2": 590, "y2": 152.8}, {"id": "lD", "type": "text", "x": 489.2, "y": 292.4, "label": "사는 쪽 가치", "size": 18}, {"id": "lP", "type": "text", "x": 82, "y": 343.2, "label": "공장 비용", "size": 18}, {"id": "M", "type": "circle", "x": 416.7, "y": 209.6, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "Mv", "type": "line", "x": 416.7, "y": 217.6, "x2": 416.7, "y2": 379, "tone": "mute"}, {"id": "Mh", "type": "line", "x": 71, "y": 209.6, "x2": 408.7, "y2": 209.6, "tone": "mute"}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "시장: 40개 · 가격 60", "tone": "blue", "size": 19}], "note": "공장은 자기 비용(**20 + q**)과 사는 쪽의 가치(**100 − q**)만 봐요. 두 선이 만나는 곳(==40개, 가격 60==)까지 만들어요.", "guess": {"ask": "주민 피해를 더한 사회 비용 선은 공장 비용 선보다?", "choices": ["20 위", "20 아래", "같아요"], "answer": ["20 위"]}}, {"title": "주민 피해 20", "add": [{"id": "S", "type": "line", "x": 70, "y": 266.4, "x2": 590, "y2": 96, "tone": "red"}, {"id": "lS", "type": "text", "x": 400.7, "y": 82, "label": "사회 비용(+주민 피해)", "tone": "red", "size": 18}, {"id": "gap", "type": "arrow", "x": 520.7, "y": 177.5, "x2": 520.7, "y2": 116.7, "tone": "red"}, {"id": "gapt", "type": "text", "x": 530.7, "y": 147.1, "label": "+20", "tone": "red", "size": 18}, {"id": "st1", "type": "text", "x": 230, "y": 28, "label": "주민 피해 단위당 20", "tone": "red", "size": 19}], "note": "한 개 만들 때마다 주민이 피해(**20**)를 봐요. 사회 전체의 비용은 공장 비용보다 20 높은 빨간 선(40 + q)이에요.", "guess": {"ask": "피해까지 넣으면 사회가 원하는 양은?", "choices": ["30개", "40개", "50개"], "answer": ["30개"]}}, {"title": "사회 최적", "remove": ["gap", "gapt"], "add": [{"id": "M", "type": "circle", "x": 416.7, "y": 209.6, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "O", "type": "circle", "x": 330, "y": 181.2, "r": 7, "tone": "red", "fill": "solid"}, {"id": "Ov", "type": "line", "x": 330, "y": 189.2, "x2": 330, "y2": 379, "tone": "mute"}, {"id": "Oh", "type": "line", "x": 71, "y": 181.2, "x2": 322, "y2": 181.2, "tone": "mute"}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "시장: 40개", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 230, "y": 28, "label": "사회 최적: 30개 · 가격 70", "tone": "red", "size": 19}], "note": "사회 전체로 보면 가치와 사회 비용이 만나는 곳(==30개, 가격 70==)에서 멈춰야 해요. 공장은 10개를 더 만들고 있었어요."}, {"title": "사라진 순이익", "add": [{"id": "w32", "type": "line", "x": 347.3, "y": 185.9, "x2": 347.3, "y2": 176.5, "tone": "red"}, {"id": "w34", "type": "line", "x": 364.7, "y": 191.6, "x2": 364.7, "y2": 170.8, "tone": "red"}, {"id": "w36", "type": "line", "x": 382, "y": 197.2, "x2": 382, "y2": 165.2, "tone": "red"}, {"id": "w38", "type": "line", "x": 399.3, "y": 202.9, "x2": 399.3, "y2": 159.5, "tone": "red"}, {"id": "w40", "type": "line", "x": 417.7, "y": 201.6, "x2": 417.7, "y2": 153.8, "tone": "red"}, {"id": "st1", "type": "text", "x": 230, "y": 28, "label": "사회 최적: 30개", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 470, "y": 28, "label": "사중손실 100", "tone": "red", "size": 19}], "note": "31번째부터 40번째 단위는 사회 비용이 가치보다 커요. 그 차이를 다 더한 빨간 삼각형이 사중손실(==100==)이에요. 밑변 10 × 높이 20 ÷ 2로 구해요.", "guess": {"ask": "단위당 세금 20을 매기면 공장이 만드는 양은?", "choices": ["30개", "35개", "40개"], "answer": ["30개"]}}, {"title": "피구세 20", "remove": ["M", "Mv", "Mh", "w32", "w34", "w36", "w38", "w40", "st2"], "add": [{"id": "S", "type": "line", "x": 70, "y": 266.4, "x2": 590, "y2": 96, "tone": "blue"}, {"id": "lS", "type": "text", "x": 415.5, "y": 82, "label": "공장 비용 + 세금 20", "tone": "blue", "size": 18}, {"id": "rev", "type": "box", "x": 71, "y": 181.2, "w": 259, "h": 56.8, "tone": "blue", "fill": "hachure"}, {"id": "revt", "type": "text", "x": 78, "y": 195.4, "label": "세수 600", "tone": "blue", "size": 18}, {"id": "O", "type": "circle", "x": 330, "y": 181.2, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "피구세 20", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 230, "y": 28, "label": "공장도 30개에서 멈춰요", "tone": "red", "size": 19}], "note": "공장에 단위당 세금(**20**)을 매기면 공장 비용 + 세금이 사회 비용 선과 겹쳐요. 공장이 스스로 ==30개==에서 멈추고, 세수는 20 × 30 = 600이에요."}]}
```
:::

검은 선 두 개는 사는 쪽의 가치와 공장이 보는 비용이고, 빨간 선은 주민 피해까지 더한 사회 전체의 비용이에요. 빨간 세로줄이 채운 삼각형이 사라진 순이익이에요.

```python
def value(q): return 100 - q          # 사는 쪽이 q번째 단위에 내려는 값
def private_mc(q): return 20 + q      # 공장의 한계비용
EXT = 20                              # 한 단위당 주민 피해
q_market = next(q for q in range(101) if value(q) <= private_mc(q))
q_social = next(q for q in range(101) if value(q) <= private_mc(q) + EXT)
print("시장:", q_market, "가격", value(q_market))
print("사회 최적:", q_social, "가격", value(q_social))
print("사중손실:", (q_market - q_social) * EXT / 2)
```

실행 결과

```text
시장: 40 가격 60
사회 최적: 30 가격 70
사중손실: 100.0
```

1. **시장 결과**: 공장은 자기 비용만 보니까 100 − q = 20 + q가 되는 곳, 곧 40단위(가격 60)까지 만들어요.
2. **사회 최적**: 피해까지 넣으면 100 − q = 40 + q가 되는 곳, 곧 30단위(가격 70)가 맞아요.
3. **손실**: 31번째부터 40번째 단위는 사회 비용이 사는 쪽의 가치보다 커요. 그 차이를 다 더한 순이익 100이 사라져요(밑변 10, 높이 20인 삼각형의 넓이).
4. **피구세 20**: 공장에 한 단위당 20을 매기면 공장 비용이 40 + q가 되어 스스로 30단위에서 멈춰요. 세수는 20 × 30 = 600이에요.

## 왜 이렇게 돼요?

1. 각자는 자기가 치르는 비용과 얻는 이익만으로 "하나 더"를 정해요.
2. 외부 비용은 공장의 계산에 없으니, 공장이 보는 한계비용이 실제보다 낮아요.
3. 낮은 비용으로 계산하면, 실제 비용이 가치를 넘는 단위까지 만들어져요.
4. 피구세는 빠진 비용을 가격에 다시 넣어서 공장이 스스로 사회 최적에서 멈추게 해요. 누가 몇 개 만들라고 정해 주지 않아도 돼요.

## 이 설명이 깔고 있는 가정

::: assume
피해가 단위당 20으로 일정하고 정확히 잴 수 있다고 가정했어요. 실제로는 피해를 재는 게 가장 어려운 부분이고, 세율이 틀리면 정책도 틀린 양을 만들어요.
:::

- **배출권 거래는 실제로 작동했어요.** 미국은 1990년 대기정화법 개정으로 발전소의 이산화황 배출권 거래 제도를 만들었어요. Schmalensee와 Stavins(2013, Journal of Economic Perspectives)는 이 제도가 배출을 줄이면서 일률 규제보다 비용을 낮췄다고 평가했어요.
- **코스의 반론**: 코스(1960)는 피해가 "공장 때문"만이 아니라 공장과 주민이 같은 강을 쓰기 때문에 생기는 상호적 문제라고 봤어요. 누가 권리를 갖든 협상 비용이 낮으면 당사자끼리 효율적인 양에 닿을 수 있다는 거예요. 다만 피해자가 수천 명이면 협상 비용이 커서 현실에서는 잘 안 돼요.
- **정부 실패(Government Failure)**: 세금이나 규제를 정하는 쪽도 정보가 모자라고 이해관계의 압력을 받아요. 시장 실패가 있다고 정부 개입이 늘 더 낫다는 보장은 없어요.

## 이럴 땐 조심해요

- **긍정적 외부 효과**: 백신이나 기초 연구는 남에게 이익이 넘어가서 시장에서 너무 적게 만들어져요. 이때는 세금 대신 보조금이 같은 논리로 쓰여요.
- **정보 비대칭**: 애컬로프(Akerlof, 1970)의 중고차 시장처럼 파는 쪽만 품질을 알면 좋은 차가 시장을 떠나고 거래 자체가 줄어요. 외부 효과와 원인이 달라서 처방도 달라요(보증, 인증).
- **피해가 문턱을 넘을 때만 생기면**: 피해가 양에 비례하지 않으면 단위당 고정 세금보다 총량 제한이 맞을 수 있어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**피구세(가격으로)**

단위당 값을 정해 줘요. 양은 공장들이 알아서 정해요. 피해 크기를 잘못 재면 양이 빗나가요.
:::
::: col
**배출권 거래(양으로)**

전체 배출량을 정해 주고 권리를 사고팔게 해요. 값은 시장에서 정해져요. 줄이기 싼 곳이 먼저 줄여요.
:::
::::

## 스스로 확인해 봐요

::: check
공장이 40단위를 만드는 게 공장에게는 합리적인데 사회에는 왜 손해일까요?

공장은 자기 한계비용(20 + q)만 보고 가격 60과 같아질 때까지 만들어요. 31~40번째 단위는 주민 피해 20을 더하면 비용이 사는 쪽의 가치보다 커서 사회 전체로는 손해예요.
:::

::: check
피구세를 20이 아니라 10으로 매기면 생산량은 얼마가 될까요? 안 보고 계산해 보세요.

100 − q = 20 + q + 10에서 q = 35예요. 사회 최적 30보다 여전히 많아요.
:::

::: check
코스 정리가 현실에서 잘 안 통하는 이유를 한 문장으로 말해 보세요.

피해자가 많고 흩어져 있으면 모여서 협상하는 비용이 너무 커서, 협상 비용이 없다는 전제가 깨져요.
:::
