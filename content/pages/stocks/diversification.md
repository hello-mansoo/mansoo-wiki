---
{
  "title": "분산 투자와 상관",
  "titleEn": "Diversification · Correlation",
  "summary": "함께 움직이지 않는 자산을 섞으면 묶음의 흔들림이 각자보다 작아져요. 그 크기는 상관이 정해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["risk","diversification","correlation","portfolio"],
  "links": [
    {"to":"data-db/variance-std","kind":"builds_on","reason":"두 수익률을 섞은 묶음의 분산은 각자의 분산에 '함께 움직이는 정도(공분산)' 항이 더해진 값이에요. 분산 공식을 먼저 알아야 분산 투자 효과가 보여요."},
    {"to":"data-db/correlation-causation","kind":"builds_on","reason":"공분산을 −1에서 +1 사이로 바꾼 게 상관계수예요. 이 값 하나가 두 자산을 섞었을 때 흔들림이 얼마나 줄지를 정해요."},
    {"to":"stocks/beta-capm","kind":"then","reason":"종목을 아무리 늘려도 서로 같이 움직이는 부분은 남아요. CAPM은 분산 투자로 없앨 수 없는 이 시장 위험에만 보상이 붙는다고 봐요."},
    {"to":"stocks/rebalancing","kind":"then","reason":"정해 둔 섞는 비율은 가격이 움직이면 저절로 틀어져요. 분산 효과를 유지하려면 리밸런싱으로 비율을 다시 맞춰야 해요."},
    {"to":"pension/tdf","kind":"applies","reason":"TDF는 상관이 낮은 주식과 채권을 섞어 묶음의 흔들림을 줄이고, 은퇴가 가까워질수록 그 비율을 바꿔요."}
  ],
  "sources": [
    {"title":"Portfolio Selection (Markowitz), Journal of Finance 7(1), 1952","publisher":"American Finance Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"Extreme Correlation of International Equity Markets (Longin & Solnik), Journal of Finance 56(2), 2001","url":"https://econpapers.repec.org/RePEc:bla:jfinan:v:56:y:2001:i:2:p:649-676","publisher":"American Finance Association","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

한 종목에 전부 넣으면 그 회사 하나의 사고(실적 쇼크, 소송, 상장폐지)가 계좌 전체의 사고가 돼요. 그럼 열 종목을 사면 안전할까요?

꼭 그렇진 않아요. 늘 같은 방향으로 움직이는 자산 열 개는 사실상 한 개와 비슷해요. 서로 다르게 움직이는 자산을 섞어야 한쪽이 빠질 때 다른 쪽이 덜 빠지거나 올라서 묶음 전체가 덜 흔들려요. **얼마나 줄어드는지는 개수가 아니라 서로의 상관이 정해요.**

## 이름부터 알고 가요

- **분산 투자(Diversification)**: 여러 자산에 나눠 담아 묶음(포트폴리오, Portfolio)의 흔들림을 줄이는 거예요.
- **변동성(Volatility)**: 수익률의 표준편차, 곧 흔들림의 크기예요. 그리스 문자 σ(시그마)로 써요.
- **공분산(Covariance)**: 두 수익률이 각자의 평균보다 함께 높거나 함께 낮은 정도예요.
- **상관계수(Correlation Coefficient)**: 공분산을 두 표준편차의 곱으로 나눠 −1에서 +1 사이로 맞춘 값이에요. 그리스 문자 ρ(로)로 써요. +1은 늘 같은 방향, 0은 직선 관계 없음, −1은 늘 반대 방향이에요.
- **체계적 위험(Systematic Risk)**: 시장 전체가 함께 움직여서 생기는, 섞어도 없어지지 않는 위험이에요.
- **비체계적 위험(Idiosyncratic Risk)**: 개별 회사에만 생기는, 섞으면 줄어드는 위험이에요.

비유하면 우산 장수와 아이스크림 장수예요. 둘에게 반반 투자하면 비가 와도 맑아도 한쪽은 잘 팔려요. 둘 다 아이스크림 장수라면 비 오는 날 함께 망하죠.

## 한 칸씩 따라가 봐요

예시용으로 지어낸 두 자산의 6달 수익률(%)이에요. 둘 다 평균 1%예요. A 자산은 크게, B 자산은 조금 덜 흔들리고, 둘의 상관이 정확히 0이 되게 골랐어요. 두 자산에 반반 넣으면 어떻게 될까요?

| | 1월 | 2월 | 3월 | 4월 | 5월 | 6월 |
|---|---|---|---|---|---|---|
| A | +6 | −4 | +5 | −3 | +7 | −5 |
| B | +3 | +3 | −4 | −4 | +4 | +4 |

::: sketch
```json
{"caption": "두 예시 자산(A·B)의 6달 수익률과 반반 묶음, 그리고 상관·종목 수에 따른 묶음 변동성", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "A 자산", "add": [{"id": "zero", "type": "line", "x": 60, "y": 208, "x2": 690, "y2": 208}, {"id": "m0", "type": "text", "x": 91.4, "y": 334, "label": "1월", "size": 18}, {"id": "m1", "type": "text", "x": 195.4, "y": 334, "label": "2월", "size": 18}, {"id": "m2", "type": "text", "x": 299.4, "y": 334, "label": "3월", "size": 18}, {"id": "m3", "type": "text", "x": 403.4, "y": 334, "label": "4월", "size": 18}, {"id": "m4", "type": "text", "x": 507.4, "y": 334, "label": "5월", "size": 18}, {"id": "m5", "type": "text", "x": 611.4, "y": 334, "label": "6월", "size": 18}, {"id": "a0", "type": "box", "x": 60, "y": 106, "w": 24, "h": 102, "tone": "blue", "fill": "hachure"}, {"id": "a1", "type": "box", "x": 164, "y": 208, "w": 24, "h": 68, "tone": "blue", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 268, "y": 123, "w": 24, "h": 85, "tone": "blue", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 372, "y": 208, "w": 24, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "a4", "type": "box", "x": 476, "y": 89, "w": 24, "h": 119, "tone": "blue", "fill": "hachure"}, {"id": "a5", "type": "box", "x": 580, "y": 208, "w": 24, "h": 85, "tone": "blue", "fill": "hachure"}, {"id": "qa", "type": "box", "x": 40, "y": 28, "w": 16, "h": 16, "tone": "blue", "fill": "hachure"}, {"id": "sa", "type": "text", "x": 64, "y": 36, "label": "A σ 5.55%", "size": 21}], "note": "A 자산의 6달 수익률이에요. +7%에서 −5%까지 크게 오가서 ==변동성(σ) 5.55%==예요. 평균은 1%예요.", "guess": {"ask": "B 자산은 A 자산보다 덜 흔들려요. B 자산의 변동성은?", "choices": ["3.90%", "5.55%", "7.00%"], "answer": ["3.90%"]}}, {"title": "B 자산", "add": [{"id": "b0", "type": "box", "x": 92, "y": 157, "w": 24, "h": 51, "tone": "yellow", "fill": "hachure"}, {"id": "b1", "type": "box", "x": 196, "y": 157, "w": 24, "h": 51, "tone": "yellow", "fill": "hachure"}, {"id": "b2", "type": "box", "x": 300, "y": 208, "w": 24, "h": 68, "tone": "yellow", "fill": "hachure"}, {"id": "b3", "type": "box", "x": 404, "y": 208, "w": 24, "h": 68, "tone": "yellow", "fill": "hachure"}, {"id": "b4", "type": "box", "x": 508, "y": 140, "w": 24, "h": 68, "tone": "yellow", "fill": "hachure"}, {"id": "b5", "type": "box", "x": 612, "y": 140, "w": 24, "h": 68, "tone": "yellow", "fill": "hachure"}, {"id": "qb", "type": "box", "x": 230, "y": 28, "w": 16, "h": 16, "tone": "yellow", "fill": "solid"}, {"id": "sb", "type": "text", "x": 254, "y": 36, "label": "B σ 3.90%", "size": 21}], "note": "B 자산도 평균은 1%인데 덜 흔들려서 **σ 3.90%**예요. A 자산과 같이 오르는 달도, 엇갈리는 달도 있어서 둘의 ==상관은 0==이에요.", "guess": {"ask": "반반 섞은 묶음의 변동성은?", "choices": ["4.7% (둘의 평균)", "3.4%", "0%"], "answer": ["3.4%"]}}, {"title": "반반 묶음", "add": [{"id": "a0", "type": "box", "x": 60, "y": 106, "w": 24, "h": 102, "tone": "gray", "fill": "hachure"}, {"id": "a1", "type": "box", "x": 164, "y": 208, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 268, "y": 123, "w": 24, "h": 85, "tone": "gray", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 372, "y": 208, "w": 24, "h": 51, "tone": "gray", "fill": "hachure"}, {"id": "a4", "type": "box", "x": 476, "y": 89, "w": 24, "h": 119, "tone": "gray", "fill": "hachure"}, {"id": "a5", "type": "box", "x": 580, "y": 208, "w": 24, "h": 85, "tone": "gray", "fill": "hachure"}, {"id": "b0", "type": "box", "x": 92, "y": 157, "w": 24, "h": 51, "tone": "gray", "fill": "hachure"}, {"id": "b1", "type": "box", "x": 196, "y": 157, "w": 24, "h": 51, "tone": "gray", "fill": "hachure"}, {"id": "b2", "type": "box", "x": 300, "y": 208, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "b3", "type": "box", "x": 404, "y": 208, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "b4", "type": "box", "x": 508, "y": 140, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "b5", "type": "box", "x": 612, "y": 140, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "x0", "type": "box", "x": 124, "y": 131.5, "w": 24, "h": 76.5, "tone": "red", "fill": "solid"}, {"id": "x1", "type": "box", "x": 228, "y": 208, "w": 24, "h": 8.5, "tone": "red", "fill": "solid"}, {"id": "x2", "type": "box", "x": 332, "y": 199.5, "w": 24, "h": 8.5, "tone": "red", "fill": "solid"}, {"id": "x3", "type": "box", "x": 436, "y": 208, "w": 24, "h": 59.5, "tone": "red", "fill": "solid"}, {"id": "x4", "type": "box", "x": 540, "y": 114.5, "w": 24, "h": 93.5, "tone": "red", "fill": "solid"}, {"id": "x5", "type": "box", "x": 644, "y": 208, "w": 24, "h": 8.5, "tone": "red", "fill": "solid"}, {"id": "qa", "type": "box", "x": 40, "y": 28, "w": 16, "h": 16, "tone": "gray", "fill": "hachure"}, {"id": "qb", "type": "box", "x": 230, "y": 28, "w": 16, "h": 16, "tone": "gray", "fill": "hachure"}, {"id": "qm", "type": "box", "x": 420, "y": 28, "w": 16, "h": 16, "tone": "red", "fill": "solid"}, {"id": "sm", "type": "text", "x": 444, "y": 36, "label": "반반 묶음 σ 3.39%", "tone": "red", "size": 21}], "note": "반반 섞은 묶음은 달마다 두 수익률의 평균이에요. 서로 일부를 지워 줘서 ==σ 3.39%==, 덜 흔들리는 B 자산보다도 작아요. 평균은 그대로 1%예요.", "guess": {"ask": "20%·30%를 반반, 상관 +1이면 묶음 변동성은?", "choices": ["18%", "25%", "30%"], "answer": ["25%"]}}, {"title": "상관을 바꾸면", "remove": ["zero", "m0", "m1", "m2", "m3", "m4", "m5", "a0", "a1", "a2", "a3", "a4", "a5", "b0", "b1", "b2", "b3", "b4", "b5", "x0", "x1", "x2", "x3", "x4", "x5", "qa", "sa", "qb", "sb", "qm", "sm"], "add": [{"id": "ph", "type": "text", "x": 40, "y": 40, "label": "변동성 20%·30%를 반반: 상관만 바꾸면", "size": 20}, {"id": "rl0", "type": "text", "x": 40, "y": 114, "label": "상관 +1.0", "size": 20}, {"id": "rb0", "type": "box", "x": 170, "y": 96, "w": 375, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "rv0", "type": "text", "x": 555, "y": 114, "label": "25.0%", "tone": "blue", "size": 21}, {"id": "rl1", "type": "text", "x": 40, "y": 178, "label": "상관 +0.5", "size": 20}, {"id": "rb1", "type": "box", "x": 170, "y": 160, "w": 326.9, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "rv1", "type": "text", "x": 506.9, "y": 178, "label": "21.8%", "size": 21}, {"id": "rl2", "type": "text", "x": 40, "y": 242, "label": "상관 +0.0", "size": 20}, {"id": "rb2", "type": "box", "x": 170, "y": 224, "w": 270.4, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "rv2", "type": "text", "x": 450.4, "y": 242, "label": "18.0%", "tone": "red", "size": 21}, {"id": "rl3", "type": "text", "x": 40, "y": 306, "label": "상관 -1.0", "size": 20}, {"id": "rb3", "type": "box", "x": 170, "y": 288, "w": 75, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "rv3", "type": "text", "x": 255, "y": 306, "label": "5.0%", "size": 21}], "note": "공식으로 보면 변동성 20%와 30%를 반반 섞을 때 상관이 +1이면 **25.0%**(그냥 평균), 0이면 ==18.0%==, −1이면 5.0%예요. 상관이 낮을수록 많이 줄어요.", "guess": {"ask": "상관 0.3인 종목 100개를 섞으면 변동성은?", "choices": ["0%", "16.6%", "30%"], "answer": ["16.6%"]}}, {"title": "종목을 늘리면", "remove": ["ph", "rl0", "rb0", "rv0", "rl1", "rb1", "rv1", "rl2", "rb2", "rv2", "rl3", "rb3", "rv3"], "add": [{"id": "nh", "type": "text", "x": 40, "y": 40, "label": "변동성 30%, 상관 0.3인 종목 n개", "size": 20}, {"id": "nbase", "type": "line", "x": 50, "y": 350, "x2": 644, "y2": 350, "tone": "mute"}, {"id": "nb0", "type": "box", "x": 80, "y": 110, "w": 56, "h": 240, "tone": "blue", "fill": "hachure"}, {"id": "nv0", "type": "text", "x": 80.5, "y": 94, "label": "30.0%", "size": 19}, {"id": "nl0", "type": "text", "x": 93.4, "y": 372, "label": "1개", "tone": "mute", "size": 18}, {"id": "nb1", "type": "box", "x": 180, "y": 156.5, "w": 56, "h": 193.5, "tone": "blue", "fill": "hachure"}, {"id": "nv1", "type": "text", "x": 180.5, "y": 140.5, "label": "24.2%", "size": 19}, {"id": "nl1", "type": "text", "x": 193.4, "y": 372, "label": "2개", "tone": "mute", "size": 18}, {"id": "nb2", "type": "box", "x": 280, "y": 190.8, "w": 56, "h": 159.2, "tone": "blue", "fill": "hachure"}, {"id": "nv2", "type": "text", "x": 280.5, "y": 174.8, "label": "19.9%", "size": 19}, {"id": "nl2", "type": "text", "x": 293.4, "y": 372, "label": "5개", "tone": "mute", "size": 18}, {"id": "nb3", "type": "box", "x": 380, "y": 204, "w": 56, "h": 146, "tone": "blue", "fill": "hachure"}, {"id": "nv3", "type": "text", "x": 380.5, "y": 188, "label": "18.2%", "size": 19}, {"id": "nl3", "type": "text", "x": 387.8, "y": 372, "label": "10개", "tone": "mute", "size": 18}, {"id": "nb4", "type": "box", "x": 480, "y": 213.5, "w": 56, "h": 136.5, "tone": "blue", "fill": "hachure"}, {"id": "nv4", "type": "text", "x": 480.5, "y": 197.5, "label": "17.1%", "size": 19}, {"id": "nl4", "type": "text", "x": 487.8, "y": 372, "label": "30개", "tone": "mute", "size": 18}, {"id": "nb5", "type": "box", "x": 580, "y": 217, "w": 56, "h": 133, "tone": "blue", "fill": "hachure"}, {"id": "nv5", "type": "text", "x": 580.5, "y": 201, "label": "16.6%", "size": 19}, {"id": "nl5", "type": "text", "x": 582.3, "y": 372, "label": "100개", "tone": "mute", "size": 18}, {"id": "fl", "type": "line", "x": 50, "y": 218.5, "x2": 644, "y2": 218.5, "tone": "red"}, {"id": "ft", "type": "text", "x": 440, "y": 84, "label": "빨간 선 = 한계 16.4%", "tone": "red", "size": 19}], "note": "변동성 30%, 서로 상관 0.3인 종목을 같은 비중으로 늘려 가면 30.0% → 24.2% → … → 16.6%예요. 아무리 늘려도 ==16.4% 아래로 못 내려가요==. 남는 몫이 시장 전체의 위험이에요."}]}
```
:::

막대는 달마다의 수익률이고, 위쪽 숫자는 각자의 변동성이에요. 뒤의 두 장은 아래 공식으로 계산한 경우예요.

```python
import statistics

a = [6, -4, 5, -3, 7, -5]          # 예시 자산 A의 월 수익률(%)
b = [3, 3, -4, -4, 4, 4]           # 예시 자산 B의 월 수익률(%)
mix = [(x + y) / 2 for x, y in zip(a, b)]   # 반반 섞은 묶음

print("반반 묶음:", mix)
for name, r in (("A", a), ("B", b), ("묶음", mix)):
    print(f"{name} 평균 {statistics.mean(r):.1f}%  변동성 {statistics.stdev(r):.2f}%")
ma, mb = statistics.mean(a), statistics.mean(b)
cov = sum((x - ma) * (y - mb) for x, y in zip(a, b)) / (len(a) - 1)
print("공분산", cov, "→ 상관", cov / (statistics.stdev(a) * statistics.stdev(b)))
```

실행 결과

```text
반반 묶음: [4.5, -0.5, 0.5, -3.5, 5.5, -0.5]
A 평균 1.0%  변동성 5.55%
B 평균 1.0%  변동성 3.90%
묶음 평균 1.0%  변동성 3.39%
공분산 0.0 → 상관 0.0
```

묶음은 B보다도 덜 흔들려요. 이걸 일반 공식으로 쓰면 이래요. 두 자산의 비중을 w1, w2, 변동성을 σ1, σ2, 상관을 ρ라고 하면

`묶음 분산 = (w1·σ1)² + (w2·σ2)² + 2·w1·w2·ρ·σ1·σ2`

변동성 20%와 30%인 두 자산을 반반 섞으면서 상관만 바꿔 보고, 이어서 변동성 30%·서로 상관 0.3인 종목을 같은 비중으로 n개 섞어 봐요.

```python
import math

s1, s2 = 0.20, 0.30        # 예시: 자산 1·2의 연 변동성
w1, w2 = 0.5, 0.5          # 반반 섞음
for rho in (1.0, 0.5, 0.0, -1.0):
    var = (w1 * s1) ** 2 + (w2 * s2) ** 2 + 2 * w1 * w2 * rho * s1 * s2
    print(f"상관 {rho:+.1f} → 묶음 변동성 {math.sqrt(var):.1%}")

s, rho = 0.30, 0.3         # 예시: 종목마다 변동성 30%, 서로 상관 0.3
for n in (1, 2, 5, 10, 30, 100):
    var = s * s / n + (1 - 1 / n) * rho * s * s     # 같은 비중으로 n개
    print(f"{n:>3}종목 → {math.sqrt(var):.1%}")
print(f"한계(종목 무한) → {math.sqrt(rho) * s:.1%}")
```

실행 결과

```text
상관 +1.0 → 묶음 변동성 25.0%
상관 +0.5 → 묶음 변동성 21.8%
상관 +0.0 → 묶음 변동성 18.0%
상관 -1.0 → 묶음 변동성 5.0%
  1종목 → 30.0%
  2종목 → 24.2%
  5종목 → 19.9%
 10종목 → 18.2%
 30종목 → 17.1%
100종목 → 16.6%
한계(종목 무한) → 16.4%
```

## 왜 이렇게 돼요?

1. 상관이 +1이면 묶음 변동성은 단순 가중 평균(25%)이에요. 섞어도 줄어드는 게 없어요.
2. 상관이 1보다 작으면 세 번째 항이 작아져서 묶음 변동성이 가중 평균보다 작아져요. 상관 0이면 18%로, 덜 흔들리는 자산 1(20%) 하나만 든 것보다도 작아요. 6달 예시에서 묶음(3.39%)이 B(3.90%)보다 덜 흔들린 것도 같은 이유예요.
3. 종목 수를 늘리면 각자의 몫(첫 항)은 종목 수에 반비례해 사라지지만, 서로 같이 움직이는 몫(ρ·σ²)은 남아요. 그래서 이 예시는 아무리 늘려도 16.4% 아래로 안 내려가요. 이게 체계적 위험이에요.

::: assume
**가정**: 마코위츠(Markowitz, 1952)는 투자자가 기대 수익만이 아니라 묶음의 분산도 함께 봐야 하고, 묶음의 분산은 자산 사이의 공분산에 달려 있다고 정식화했어요. 위 공식이 그 핵심이에요. 이걸 앞날에 쓰려면 변동성과 상관이 미래에도 과거와 같다고 가정해야 해요.

**실제 자료와 맞나요?** 롱긴·솔닉(Longin & Solnik, 2001)은 1959~1996년 큰 5개 주식시장의 월간 자료로, 시장 사이의 상관이 하락장에서는 커지지만 상승장에서는 그렇지 않다고 보고했어요. 분산 효과가 가장 필요할 때 줄어들 수 있다는 뜻이에요.

**다른 설명**: 상관이 높아 보이는 건 같은 원인(금리, 경기)을 함께 받기 때문일 수도 있어요. 상관은 함께 움직였다는 기록일 뿐 원인을 말해 주지 않아요.
:::

## 이럴 땐 조심해요

- **상관 −1은 거의 없어요**: 늘 정반대로 움직이는 자산은 드물고, 있어도 기대 수익이 서로 상쇄되기 쉬워요.
- **추정 오차**: 짧은 기간으로 잰 상관은 크게 흔들려요. 위 6달 예시의 상관이 0으로 딱 떨어지는 것도 일부러 고른 숫자라서예요. 과거 상관에 맞춘 "최적" 비중이 앞으로도 최적이라는 보장은 없어요.
- **흔들림만 줄여요**: 분산 투자는 수익을 보장하지 않아요. 기대 수익은 섞은 자산들의 가중 평균이에요. 6달 예시도 A, B, 묶음 모두 평균 1%였죠.

## 스스로 확인해 봐요

::: check
변동성 30%인 자산을 20%인 자산에 섞었는데 묶음 변동성이 20%보다 작아졌어요. 어떻게 가능할까요?

두 자산의 상관이 낮아(예시는 0) 한쪽의 흔들림을 다른 쪽이 부분적으로 상쇄하기 때문이에요. 반반 섞고 상관이 0이면 18%예요.
:::

::: check
종목을 100개로 늘려도 변동성이 0이 되지 않는 이유를 공식의 두 항으로 설명해 보세요.

개별 분산 항은 종목 수에 반비례해 줄어 사라지지만, 종목끼리 같이 움직이는 공분산 항(ρ·σ²)은 종목 수(n)가 커져도 남아요. 남는 건 시장 전체의 위험이에요.
:::

::: check
안 보고 다시 해 보기: 변동성이 둘 다 10%이고 상관이 0인 두 자산을 반반 섞으면 묶음 변동성은 얼마일까요?

(0.5 × 10)² + (0.5 × 10)² = 50이고, 그 제곱근은 약 7.07%예요. 상관 항은 0이라 빠져요.
:::
