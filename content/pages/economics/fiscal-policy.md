---
{
  "title": "재정정책과 국가 부채",
  "titleEn": "Fiscal Policy · Public Debt Dynamics",
  "summary": "정부가 지출과 세금으로 수요를 조절하고, 쌓인 부채 비율은 금리·성장률·기초수지로 움직여요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["fiscal-policy","public-debt","multiplier"],
  "links": [
    {"to":"economics/compound-present-value","kind":"builds_on","reason":"국가 부채는 이자율로, GDP는 성장률로 복리처럼 불어나요. 그래서 부채 비율은 두 복리 속도의 비 (1 + 금리) ÷ (1 + 성장률)를 따라 움직여요."},
    {"to":"economics/transmission","kind":"contrasts","reason":"통화정책은 금리를 바꿔 여러 단계를 거쳐 지출에 닿지만, 재정정책은 정부가 직접 돈을 써서 지출을 바로 바꿔요. 대신 예산 절차가 길어 결정이 늦어요."},
    {"to":"economics/case-2020-pandemic","kind":"applies","reason":"2020년 미국은 CARES Act로 대규모 재정 지출을 했어요. 금리가 이미 0 근처라 통화정책만으로 모자랄 때 재정정책이 앞에 선 사례예요."}
  ],
  "sources": [
    {"title":"Macroeconomics (Olivier Blanchard), Ch. Fiscal Policy: A Summing Up — debt dynamics","publisher":"Pearson","kind":"book","accessed":"2026-12-21"},
    {"title":"Public Debt and Low Interest Rates (Olivier Blanchard), American Economic Review 109(4), 2019","publisher":"American Economic Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"Ten Years after the Financial Crisis: What Have We Learned from the Renaissance in Fiscal Research? (Valerie A. Ramey), Journal of Economic Perspectives 33(2), 2019","publisher":"American Economic Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"Are Government Bonds Net Wealth? (Robert J. Barro), Journal of Political Economy 82(6), 1974","publisher":"University of Chicago Press","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

정부가 100을 쓰면 경제는 딱 100만큼 커질까요? 그리고 그 돈이 빚으로 남으면, "국가 부채가 GDP의 몇 %"라는 숫자는 언제 위험할까요?

경기가 갑자기 얼어붙어 사람들이 돈을 안 쓰면 가게가 문을 닫고, 일자리를 잃은 사람이 더 안 쓰는 악순환이 생겨요. 중앙은행이 금리를 내리려 해도 이미 0 근처면 더 내릴 수 없어요. 이때 정부가 직접 돈을 쓰거나 세금을 깎아요. 그 효과가 얼마나 퍼지는지, 남은 빚이 어떻게 불어나는지는 둘 다 간단한 규칙으로 따라갈 수 있어요.

## 이름부터 알고 가요

- **재정정책(Fiscal Policy)**: 정부가 지출, 세금, 이전지출(지원금)을 바꿔 경제에 영향을 주는 정책이에요.
- **재정수지(Budget Balance)**: 세입 − 세출이에요. 음수면 재정적자(Deficit)예요.
- **기초재정수지(Primary Balance)**: 이자 지급을 뺀 재정수지예요. "이자 말고 나머지 살림이 흑자냐 적자냐"를 봐요.
- **국가 부채 비율(Debt-to-GDP Ratio)**: 정부 부채 ÷ 명목 GDP예요.
- **한계소비성향(Marginal Propensity to Consume, MPC)**: 소득이 1원 늘 때 소비가 늘어나는 금액이에요. 아래 예에서는 0.6이에요.
- **재정 승수(Fiscal Multiplier)**: 정부지출 1원이 GDP를 몇 원 늘리는지예요.
- **자동 안정 장치(Automatic Stabilizer)**: 경기가 나빠지면 세금이 저절로 줄고 실업급여가 저절로 늘어서, 따로 정하지 않아도 재정이 경기를 받쳐 주는 구조예요.
- **구축 효과(Crowding Out)**: 정부가 돈을 많이 빌려 금리가 오르면 민간 투자가 줄어드는 효과예요.

승수는 **잔잔한 물에 던진 돌의 물결**과 닮았어요. 한 번 던졌는데 물결이 여러 겹 퍼지다가, 겹마다 조금씩 약해져서 결국 멈춰요.

## 한 칸씩 따라가 봐요

정부가 도로 공사에 100을 써요. 처음엔 아무도 돈을 받지 않은 상태예요. 규칙은 하나예요. **돈을 받은 사람은 그중 60%를 다시 쓰고, 나머지 40%는 저축·세금·수입으로 새어 나가요.**

::: sketch
```json
{"caption": "정부가 100을 쓰면 받은 사람이 60%씩 다시 써서 소득이 250까지 늘어요 (한계소비성향 0.6)", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "1회차: 도로 공사", "add": [{"id": "hd", "type": "text", "x": 20, "y": 30, "label": "받은 돈의 60%는 다시 쓰고, 40%는 새어 나가요", "size": 20}, {"id": "lg", "type": "text", "x": 20, "y": 62, "label": "색칠: 다시 씀 · 회색: 새는 몫 · 오른쪽: 그 회차 소득", "tone": "gray", "size": 18}, {"id": "base", "type": "line", "x": 110, "y": 82, "x2": 110, "y2": 276, "tone": "gray"}, {"id": "rl0", "type": "text", "x": 20, "y": 102, "label": "1회차", "size": 18}, {"id": "sp0", "type": "box", "x": 110, "y": 87, "w": 120, "h": 30, "label": "60", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk0", "type": "box", "x": 230, "y": 87, "w": 80, "h": 30, "label": "40", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv0", "type": "text", "x": 320, "y": 102, "label": "100", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "누적 100", "tone": "red", "size": 18}, {"id": "cb0", "type": "box", "x": 110, "y": 338, "w": 200, "h": 30, "tone": "red", "fill": "hachure"}], "note": "정부가 도로 공사에 100을 써요. 공사 인부의 소득이 **100** 늘었어요. 인부는 그중 60(색칠한 칸)을 다시 쓰고, 40(회색 칸)은 저축하거나 세금·수입품에 써서 ==국내 소득에서 새어 나가요==.", "guess": {"ask": "인부가 100 중 60%를 쓰면 다음 사람 소득은?", "choices": ["40", "60", "100"], "answer": ["60"]}}, {"title": "2회차: 식당", "add": [{"id": "sp0", "type": "box", "x": 110, "y": 87, "w": 120, "h": 30, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv0", "type": "text", "x": 320, "y": 102, "label": "100", "tone": "blue", "size": 18}, {"id": "rl1", "type": "text", "x": 20, "y": 140, "label": "2회차", "size": 18}, {"id": "sp1", "type": "box", "x": 110, "y": 125, "w": 72, "h": 30, "label": "36", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk1", "type": "box", "x": 182, "y": 125, "w": 48, "h": 30, "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv1", "type": "text", "x": 240, "y": 140, "label": "60", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "누적 160", "tone": "red", "size": 18}, {"id": "cb0", "type": "box", "x": 110, "y": 338, "w": 200, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "cb1", "type": "box", "x": 310, "y": 338, "w": 120, "h": 30, "tone": "red", "fill": "hachure"}], "note": "인부가 식당에서 쓴 60이 식당 주인의 소득이 돼요. 주인도 60%인 36을 다시 써요. 늘어난 소득의 합은 100 + 60 = ==160==이에요."}, {"title": "3회차", "add": [{"id": "sp1", "type": "box", "x": 110, "y": 125, "w": 72, "h": 30, "label": "36", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv1", "type": "text", "x": 240, "y": 140, "label": "60", "tone": "blue", "size": 18}, {"id": "rl2", "type": "text", "x": 20, "y": 178, "label": "3회차", "size": 18}, {"id": "sp2", "type": "box", "x": 110, "y": 163, "w": 43.2, "h": 30, "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk2", "type": "box", "x": 153.2, "y": 163, "w": 28.8, "h": 30, "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv2", "type": "text", "x": 192, "y": 178, "label": "36", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "누적 196", "tone": "red", "size": 18}, {"id": "cb1", "type": "box", "x": 310, "y": 338, "w": 120, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "cb2", "type": "box", "x": 430, "y": 338, "w": 72, "h": 30, "tone": "red", "fill": "hachure"}], "note": "36을 받은 사람이 21.6을 다시 써요. 누적 ==196==이에요. 회차마다 앞 회차의 **0.6배**만 넘어가요.", "guess": {"ask": "4회차에 다음 사람이 받는 소득은?", "choices": ["21.6", "24", "30"], "answer": ["21.6"]}}, {"title": "4회차", "add": [{"id": "sp2", "type": "box", "x": 110, "y": 163, "w": 43.2, "h": 30, "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv2", "type": "text", "x": 192, "y": 178, "label": "36", "tone": "blue", "size": 18}, {"id": "rl3", "type": "text", "x": 20, "y": 216, "label": "4회차", "size": 18}, {"id": "sp3", "type": "box", "x": 110, "y": 201, "w": 25.9, "h": 30, "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk3", "type": "box", "x": 135.9, "y": 201, "w": 17.3, "h": 30, "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv3", "type": "text", "x": 163.2, "y": 216, "label": "21.6", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "누적 217.6", "tone": "red", "size": 18}, {"id": "cb2", "type": "box", "x": 430, "y": 338, "w": 72, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "cb3", "type": "box", "x": 502, "y": 338, "w": 43.2, "h": 30, "tone": "red", "fill": "hachure"}], "note": "21.6을 받은 사람이 12.96을 다시 써요. 누적 ==217.6==이에요. 늘어나는 폭이 점점 줄어요."}, {"title": "5회차", "add": [{"id": "sp3", "type": "box", "x": 110, "y": 201, "w": 25.9, "h": 30, "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv3", "type": "text", "x": 163.2, "y": 216, "label": "21.6", "tone": "blue", "size": 18}, {"id": "rl4", "type": "text", "x": 20, "y": 254, "label": "5회차", "size": 18}, {"id": "sp4", "type": "box", "x": 110, "y": 239, "w": 15.6, "h": 30, "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk4", "type": "box", "x": 125.6, "y": 239, "w": 10.4, "h": 30, "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv4", "type": "text", "x": 145.9, "y": 254, "label": "12.96", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "누적 230.56", "tone": "red", "size": 18}, {"id": "cb3", "type": "box", "x": 502, "y": 338, "w": 43.2, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "cb4", "type": "box", "x": 545.2, "y": 338, "w": 25.9, "h": 30, "tone": "red", "fill": "hachure"}], "note": "5회차까지 더하면 누적 ==230.56==이에요. 남은 회차들의 몫은 점점 작아져요.", "guess": {"ask": "끝없이 이어 더하면 누적은?", "choices": ["250", "300", "끝없이 커져요"], "answer": ["250"]}}, {"title": "끝까지 더하면", "add": [{"id": "sp4", "type": "box", "x": 110, "y": 239, "w": 15.6, "h": 30, "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv4", "type": "text", "x": 145.9, "y": 254, "label": "12.96", "tone": "blue", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "누적 230.56", "size": 18}, {"id": "cb4", "type": "box", "x": 545.2, "y": 338, "w": 25.9, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "rest", "type": "box", "x": 571.1, "y": 338, "w": 38.9, "h": 30, "tone": "gray", "fill": "hachure"}, {"id": "lim", "type": "line", "x": 610, "y": 328, "x2": 610, "y2": 378, "tone": "red"}, {"id": "limt", "type": "text", "x": 538, "y": 320, "label": "끝 250", "tone": "red", "size": 18}, {"id": "fm", "type": "text", "x": 20, "y": 404, "label": "100 ÷ (1 − 0.6) = 250 · 새는 몫의 합 = 100", "tone": "red", "size": 20}], "note": "끝까지 더하면 ==100 ÷ (1 − 0.6) = 250==이에요. 교과서의 단순 승수 **2.5**예요. 회색 칸(새는 몫)을 끝까지 다 더하면 처음 지출 100과 같아져서 물결이 멈춰요."}]}
```
:::

한 줄이 한 회차예요. 색칠한 칸은 다음 사람의 소득이 되는 몫, 회색 칸은 새어 나간 몫이에요. 맨 아래 막대가 지금까지 늘어난 소득의 합이에요.

승수와 부채 비율을 코드로 계산해요. 코드에서는 정부가 빚에 내는 평균 금리(r)와 명목 성장률(g)을 쓰고, 부채 비율 단위는 GDP 대비 %예요.

```python
spend, total = 100.0, 0.0                       # 정부가 100을 쓰고, 받은 사람은 60%를 다시 써요
for rnd in range(1, 6):
    total += spend
    print(f"{rnd}회차 지출 {spend:.2f} 누적 {total:.2f}")
    spend *= 0.6
print("끝까지 더한 값:", round(100 / (1 - 0.6), 2))

def path(d, r, g, primary_deficit, years=5):    # 다음 해 비율 = 비율 × (1+r)/(1+g) + 기초적자 비율
    out = [d]
    for _ in range(years):
        d = d * (1 + r) / (1 + g) + primary_deficit
        out.append(round(d, 2))
    return out

print("r 3%, g 4%, 적자 2%:", path(50, 0.03, 0.04, 2))
print("r 5%, g 3%, 적자 2%:", path(50, 0.05, 0.03, 2))
print("r 5%, g 3%, 적자 0%:", path(50, 0.05, 0.03, 0))
print("비율 50% 유지에 필요한 흑자(r 5%, g 3%):", round(50 * (0.05 - 0.03) / 1.03, 2))
```

실행 결과

```text
1회차 지출 100.00 누적 100.00
2회차 지출 60.00 누적 160.00
3회차 지출 36.00 누적 196.00
4회차 지출 21.60 누적 217.60
5회차 지출 12.96 누적 230.56
끝까지 더한 값: 250.0
r 3%, g 4%, 적자 2%: [50, 51.52, 53.02, 54.51, 55.99, 57.45]
r 5%, g 3%, 적자 2%: [50, 52.97, 56.0, 59.09, 62.23, 65.44]
r 5%, g 3%, 적자 0%: [50, 50.97, 51.96, 52.97, 54.0, 55.05]
비율 50% 유지에 필요한 흑자(r 5%, g 3%): 0.97
```

**부채 비율 읽기**

1. **r < g**: 금리 3%, 성장 4%면 이자가 붙어도 GDP가 더 빨리 커져서 기존 부채 비율은 저절로 줄어요. 그래도 해마다 기초적자 2%를 내면 비율은 50 → 57.45로 천천히 올라요.
2. **r > g**: 금리 5%, 성장 3%면 같은 적자에서 비율이 65.44까지 더 빨리 올라요.
3. **적자가 0이어도**: r > g면 이자 때문에 비율이 50 → 55.05로 올라요. 비율을 50에 묶어 두려면 해마다 GDP의 약 0.97%만큼 기초 흑자를 내야 해요.

## 왜 이렇게 돼요?

1. **승수**: 한 사람의 지출은 다른 사람의 소득이고, 소득의 일부는 다시 지출돼요. 그래서 처음 지출보다 GDP가 더 늘 수 있어요. 새는 몫(저축, 세금, 수입)이 클수록 승수는 작아져요. 새는 몫을 끝까지 다 더하면 처음 지출 100과 같아져서 물결이 멈춰요.
2. **부채 비율**: 분자(부채)는 이자만큼 해마다 (1 + r)배, 분모(GDP)는 (1 + g)배로 자라요. 그래서 비율은 (1 + r) ÷ (1 + g)배가 되고, 여기에 그해 새로 낸 기초적자가 더해져요.
3. 결국 국가 부채의 위험은 비율 숫자 하나가 아니라 **금리와 성장률의 차이, 그리고 기초수지**가 함께 정해요.

## 이 설명이 깔고 있는 가정

::: assume
단순 승수는 금리와 물가가 그대로이고, 사람들이 미래 세금을 걱정하지 않으며, 놀고 있는 자원(실업자, 빈 공장)이 있다고 가정해요. 부채 식은 금리(r)와 성장률(g)이 일정하다고 가정해요. 데이터는 교과서 숫자보다 작은 쪽이에요. Ramey(2019)는 금융위기 뒤 쏟아진 재정 승수 연구를 정리하며, 추정치가 방법·시기·나라에 따라 넓게 퍼져 있고 교과서의 2.5보다 대체로 작다고 했어요. 다른 설명으로 리카도 동등성(Ricardian Equivalence)이 있어요. Barro(1974)는 사람들이 오늘의 감세가 내일의 증세로 돌아올 걸 알면 그만큼 저축해서 소비가 안 늘 수 있다고 주장했어요. 현실의 가계가 그렇게 멀리 내다보는지에는 반론이 많아요.
:::

- **금리가 바닥일 때 더 크다는 설명**: 중앙은행이 금리를 올려 상쇄하지 않으면(이미 0 근처라 움직이지 않으면) 구축 효과가 작아 승수가 커진다는 연구가 있어요.
- **r < g 논쟁**: Blanchard(2019)는 미국에서 국채 금리가 성장률보다 낮은 시기가 길었고, 그런 환경에서는 부채의 비용이 생각보다 작을 수 있다고 했어요. 다만 2022년 이후처럼 금리가 오르면 금리와 성장률의 관계가 바뀔 수 있어서, 이 결론은 금리 환경에 달려 있어요.

## 이럴 땐 조심해요

- **놀고 있는 자원이 없을 때**: 모두 일하고 공장이 꽉 차 있으면 정부지출은 생산을 늘리지 못하고 물가만 올려요. 승수가 0에 가까워져요.
- **외화 부채**: 자기 나라 돈으로 빌린 빚과 달리, 외화로 빌린 빚은 환율이 오르면 갑자기 무거워지고 중앙은행이 그 통화를 찍을 수도 없어요.
- **수입으로 새는 몫**: 작은 개방 경제에서는 늘어난 소비의 상당 부분이 수입품으로 가서 국내 승수가 작아요.
- **시차와 정치**: 예산은 국회 절차를 거쳐야 해서 경기 대응이 늦을 수 있고, 한 번 늘린 지출은 경기가 회복돼도 줄이기 어려워요.

## 스스로 확인해 봐요

::: check
한계소비성향이 0.8이면 단순 승수는 얼마일까요? 0.6일 때보다 왜 큰지 내 말로 설명해 보세요.

1 ÷ (1 − 0.8) = 5예요. 돈을 받은 사람이 더 많이 다시 써서, 다음 사람의 소득으로 넘어가는 몫이 크기 때문이에요.
:::

::: check
적자를 전혀 내지 않는데도 부채 비율이 오를 수 있는 이유를 식으로 설명해 보세요.

비율은 해마다 (1 + r) ÷ (1 + g)배가 돼요. 금리(r)가 성장률(g)보다 높으면 이 값이 1보다 커서, 기초수지가 0이어도 이자 때문에 부채가 GDP보다 빨리 자라요.
:::

::: check
안 보고 계산해 보세요. 부채 비율 60%, r 4%, g 2%일 때 비율을 그대로 두려면 기초 흑자가 GDP의 약 몇 %여야 할까요?

60 × (0.04 − 0.02) ÷ 1.02 ≈ 1.18%예요.
:::
