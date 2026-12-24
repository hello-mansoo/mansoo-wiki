---
{
  "title": "RLHF와 선호 학습",
  "titleEn": "RLHF · Reward Model · DPO (preference optimization)",
  "summary": "사람이 고른 '더 나은 답' 비교로 보상 모델을 만들어 강화 학습하거나(RLHF), 바로 학습해요(DPO)",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["llm","alignment","training"],
  "links": [
    {"to":"ai-llm/sft","kind":"builds_on","reason":"InstructGPT의 강화 학습은 지도 미세조정(SFT) 모델에서 출발하고, 그 모델에서 너무 멀어지지 않게 KL 벌점을 걸어요. DPO의 기준 모델도 보통 SFT 모델이에요."},
    {"to":"ai-llm/softmax","kind":"builds_on","reason":"보상 모델에서 두 답 중 하나를 고를 확률 σ(r_w − r_l)은 후보가 두 개뿐인 소프트맥스와 같아요. 그래서 점수의 차이만 확률을 정해요."},
    {"to":"ai-llm/gradient-descent","kind":"builds_on","reason":"보상 모델과 DPO는 모두 −log σ(점수 차이)라는 손실을 경사 하강법으로 줄여요. 차이가 클수록 손실과 기울기가 작아지는 모양을 경사 하강법에서 볼 수 있어요."},
    {"to":"algorithms/sorting-compare","kind":"related","reason":"비교 정렬이 '둘 중 어느 쪽이 앞인가'만으로 전체 순서를 정하듯, RLHF의 보상 모델은 사람의 쌍 비교만으로 답마다 점수 하나를 배워요."}
  ],
  "sources": [
    {"title":"Training language models to follow instructions with human feedback (Ouyang et al., 2022), §3.1, §3.2, §3.5 Eq. (1)–(2)","url":"https://arxiv.org/abs/2203.02155","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Direct Preference Optimization: Your Language Model is Secretly a Reward Model (Rafailov et al., 2023), Abstract, §4 Eq. (7)","url":"https://arxiv.org/abs/2305.18290","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

좋은 답을 처음부터 직접 쓰는 것과, 두 답 중 나은 쪽을 고르는 것 중 어느 게 쉬울까요? 고르는 쪽이 훨씬 쉽죠. 게다가 고르기에는 "무엇이 더 나쁜가"라는 정보도 담겨요. 지도 미세조정(SFT)은 모범 답 하나를 흉내 낼 뿐이라 이 정보를 못 써요.

InstructGPT(Ouyang 외, 2022)는 이 비교 데이터로 모델을 더 다듬었고, 사람 평가에서 13억 파라미터 InstructGPT의 답이 1750억 파라미터 GPT-3의 답보다 선호됐다고 보고해요(초록). **RLHF(Reinforcement Learning from Human Feedback, 사람 피드백 강화 학습)**와 **DPO(Direct Preference Optimization, 직접 선호 최적화)**는 이 비교 정보를 모델에 넣는 두 방법이에요.

## 이름부터 알고 가요

- **선호 데이터(preference data)**: 같은 프롬프트 x에 대한 두 답 중 사람이 고른 답(y_w, win)과 안 고른 답(y_l, lose)의 쌍이에요.
- **보상 모델(reward model, RM)**: (프롬프트, 답)을 받아 점수 하나 r을 내는 모델이에요.
- **시그모이드(sigmoid) σ**: 실수 z를 0~1 사이 값으로 바꾸는 함수 1/(1 + e^−z)예요. e는 약 2.718인 자연로그의 밑이에요.
- **브래들리-테리 모형(Bradley-Terry model)**: "고른 답 쪽이 이길 확률 = σ(r_w − r_l)"이라는 가정이에요.
- **PPO(Proximal Policy Optimization)**: InstructGPT가 쓴 강화 학습 방법이에요. 보상을 높이는 방향으로 모델(정책, policy)을 조금씩 바꿔요.
- **기준 모델(reference model, π_ref)**: 비교 대상으로 고정해 둔 모델이에요. 보통 SFT 모델이에요. 학습 중인 모델은 π로 써요.
- **KL 벌점(KL penalty)**: 학습 중인 모델이 기준 모델과 너무 달라지면 깎는 점수예요. β가 그 세기예요.

비유하면 보상 모델은 두 요리를 맛보고 "이쪽이 낫다"고만 말하던 심사위원들의 판정을 모아, 요리마다 점수를 매기는 법을 배운 채점관이에요.

## 한 칸씩 따라가 봐요

**RLHF (InstructGPT 3.1절).** 1단계 SFT 뒤에 두 단계가 이어져요.

- 2단계: 라벨러가 한 프롬프트의 답 4~9개를 순위로 매기고, 이걸 쌍 비교로 풀어 보상 모델을 학습해요. 손실은 −log σ(r(x, y_w) − r(x, y_l))예요(식 1). 보상 모델 데이터의 학습 프롬프트는 약 3만 3천 개예요(3.2절).
- 3단계: 보상 모델의 점수를 보상으로 삼아 SFT 모델을 PPO로 학습해요. 토큰마다 SFT 모델로부터의 KL 벌점을 더해 보상 모델의 허점만 파고드는 걸 막아요(3.5절). PPO 데이터는 API 프롬프트 약 3만 1천 개예요.

**DPO (Rafailov 외, 2023).** 보상 모델을 따로 만들지 않고, 선호 쌍으로 언어 모델을 바로 학습해요. 손실은 이래요(식 7).

`−log σ( β · [ (log π(y_w|x) − log π_ref(y_w|x)) − (log π(y_l|x) − log π_ref(y_l|x)) ] )`

말로 풀면 "고른 답의 확률을 기준 모델보다 얼마나 올렸나"에서 "안 고른 답의 확률을 얼마나 올렸나"를 뺀 값이 클수록 손실이 작아요. 논문은 이게 RLHF와 같은 문제를 "단순한 분류 손실"로 푸는 거고, 학습 중 언어 모델에서 샘플을 뽑을 필요가 없다고 말해요(초록).

처음엔 선호 쌍 하나와, 기준 모델이 두 답에 준 로그 확률이 있어요. 학습 모델의 로그 확률이 바뀔 때마다 손실이 어떻게 되는지 따라가 봐요.

::: sketch
```json
{"caption": "선호 쌍 하나에서 DPO 손실(β = 0.1)이 학습 모델의 로그 확률 변화에 따라 바뀌는 모습", "kind": "frames", "width": 820, "height": 470, "frames": [{"title": "선호 쌍", "add": [{"id": "px", "type": "text", "x": 24, "y": 40, "label": "프롬프트 x: 고양이를 한 줄로 소개해 줘", "size": 20}, {"id": "yw", "type": "box", "x": 24, "y": 70, "w": 640, "h": 48, "label": "y_w (고른 답): 털이 부드럽고 낮잠을 좋아하는 동물이에요", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "yl", "type": "box", "x": 24, "y": 136, "w": 640, "h": 48, "label": "y_l (안 고른 답): 몰라요", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "pn", "type": "text", "x": 24, "y": 230, "label": "사람이 둘 중 y_w를 골랐어요", "size": 19}], "note": "선호 데이터 한 쌍이에요. 같은 프롬프트에 두 답이 있고, 사람이 **y_w**를 골랐어요. DPO는 이 비교만으로 언어 모델을 바로 학습해요."}, {"title": "기준 모델", "remove": ["yw", "yl", "pn"], "add": [{"id": "hc0", "type": "text", "x": 250, "y": 74, "label": "기준 모델", "size": 18}, {"id": "hr0", "type": "text", "x": 24, "y": 136, "label": "고른 답 y_w", "tone": "blue", "size": 19}, {"id": "hr1", "type": "text", "x": 24, "y": 196, "label": "안 고른 답 y_l", "tone": "gray", "size": 19}, {"id": "hlog", "type": "text", "x": 24, "y": 74, "label": "로그 확률", "size": 18}, {"id": "ref0", "type": "box", "x": 250, "y": 116, "w": 112, "h": 40, "label": "−12", "size": 19}, {"id": "ref1", "type": "box", "x": 250, "y": 176, "w": 112, "h": 40, "label": "−11", "size": 19}, {"id": "rn", "type": "text", "x": 24, "y": 262, "label": "기준 모델(SFT)은 안 고른 답을", "size": 19}, {"id": "rn2", "type": "text", "x": 24, "y": 296, "label": "조금 더 그럴듯하게 봐요 (−11 > −12)", "size": 19}, {"id": "rb", "type": "text", "x": 24, "y": 350, "label": "β = 0.1", "size": 19}], "note": "기준 모델(보통 SFT 모델)이 두 답에 준 로그 확률은 −12와 −11이에요. 기준 모델은 오히려 ==안 고른 답을 조금 더== 그럴듯하게 봐요. β는 0.1로 둘게요.", "guess": {"ask": "학습 모델이 기준 모델과 똑같으면 손실은?", "choices": ["0", "0.693", "1"], "answer": ["0.693"]}}, {"title": "출발", "remove": ["rn", "rn2", "rb"], "add": [{"id": "hc1", "type": "text", "x": 400, "y": 74, "label": "학습 모델", "size": 18}, {"id": "hc2", "type": "text", "x": 550, "y": 74, "label": "기준보다", "size": 18}, {"id": "pol0", "type": "box", "x": 400, "y": 116, "w": 112, "h": 40, "label": "−12", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "chg0", "type": "box", "x": 550, "y": 116, "w": 112, "h": 40, "label": "0", "size": 19}, {"id": "pol1", "type": "box", "x": 400, "y": 176, "w": 112, "h": 40, "label": "−11", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "chg1", "type": "box", "x": 550, "y": 176, "w": 112, "h": 40, "label": "0", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 262, "label": "차이 = (0) − (0) = 0", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 302, "label": "β × 차이 = 0.1 × 0 = 0.0", "size": 19}, {"id": "f3", "type": "text", "x": 24, "y": 342, "label": "σ(0.0) = 0.500", "size": 19}, {"id": "f4", "type": "text", "x": 24, "y": 382, "label": "손실 = −log σ = 0.693", "tone": "red", "size": 21}, {"id": "pax", "type": "arrow", "x": 540, "y": 410, "x2": 800, "y2": 410, "tone": "gray"}, {"id": "pay", "type": "arrow", "x": 602.5, "y": 410, "x2": 602.5, "y2": 230, "tone": "gray"}, {"id": "pyl", "type": "text", "x": 610.5, "y": 236, "label": "손실", "size": 18}, {"id": "pxl", "type": "text", "x": 690, "y": 434, "label": "β×차이", "size": 18}, {"id": "pt0", "type": "text", "x": 597.5, "y": 432, "label": "0", "size": 18}, {"id": "pt1", "type": "text", "x": 660.0, "y": 432, "label": "1", "size": 18}, {"id": "cv0", "type": "line", "x": 540.0, "y": 259.9, "x2": 555.6, "y2": 280.1, "tone": "blue"}, {"id": "cv1", "type": "line", "x": 555.6, "y": 280.1, "x2": 571.2, "y2": 298.7, "tone": "blue"}, {"id": "cv2", "type": "line", "x": 571.2, "y": 298.7, "x2": 586.9, "y2": 315.6, "tone": "blue"}, {"id": "cv3", "type": "line", "x": 586.9, "y": 315.6, "x2": 602.5, "y2": 330.8, "tone": "blue"}, {"id": "cv4", "type": "line", "x": 602.5, "y": 330.8, "x2": 618.1, "y2": 344.2, "tone": "blue"}, {"id": "cv5", "type": "line", "x": 618.1, "y": 344.2, "x2": 633.8, "y2": 355.8, "tone": "blue"}, {"id": "cv6", "type": "line", "x": 633.8, "y": 355.8, "x2": 649.4, "y2": 365.8, "tone": "blue"}, {"id": "cv7", "type": "line", "x": 649.4, "y": 365.8, "x2": 665.0, "y2": 374.2, "tone": "blue"}, {"id": "cv8", "type": "line", "x": 665.0, "y": 374.2, "x2": 680.6, "y2": 381.2, "tone": "blue"}, {"id": "cv9", "type": "line", "x": 680.6, "y": 381.2, "x2": 696.2, "y2": 387.0, "tone": "blue"}, {"id": "cv10", "type": "line", "x": 696.2, "y": 387.0, "x2": 711.9, "y2": 391.7, "tone": "blue"}, {"id": "cv11", "type": "line", "x": 711.9, "y": 391.7, "x2": 727.5, "y2": 395.5, "tone": "blue"}, {"id": "cv12", "type": "line", "x": 727.5, "y": 395.5, "x2": 743.1, "y2": 398.5, "tone": "blue"}, {"id": "cv13", "type": "line", "x": 743.1, "y": 398.5, "x2": 758.8, "y2": 401.0, "tone": "blue"}, {"id": "cv14", "type": "line", "x": 758.8, "y": 401.0, "x2": 774.4, "y2": 402.9, "tone": "blue"}, {"id": "cv15", "type": "line", "x": 774.4, "y": 402.9, "x2": 790.0, "y2": 404.4, "tone": "blue"}, {"id": "pp0", "type": "box", "x": 596.5, "y": 324.8, "w": 12, "h": 12, "tone": "red", "fill": "solid"}], "note": "학습 모델이 기준 모델과 똑같이 출발하면 두 답 모두 변화가 0이라 차이가 0이에요. σ(0) = 0.5라서 손실은 **0.693**(= log 2)이에요.", "guess": {"ask": "고른 답 +2, 안 고른 답 −2면 차이는?", "choices": ["0", "+2", "+4"], "answer": ["+4"]}}, {"title": "한 걸음", "add": [{"id": "pol0", "type": "box", "x": 400, "y": 116, "w": 112, "h": 40, "label": "−10", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "chg0", "type": "box", "x": 550, "y": 116, "w": 112, "h": 40, "label": "+2", "tone": "red", "fill": "hachure", "size": 19}, {"id": "pol1", "type": "box", "x": 400, "y": 176, "w": 112, "h": 40, "label": "−13", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "chg1", "type": "box", "x": 550, "y": 176, "w": 112, "h": 40, "label": "−2", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 262, "label": "차이 = (+2) − (−2) = +4", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 302, "label": "β × 차이 = 0.1 × 4 = 0.4", "size": 19}, {"id": "f3", "type": "text", "x": 24, "y": 342, "label": "σ(0.4) = 0.599", "size": 19}, {"id": "f4", "type": "text", "x": 24, "y": 382, "label": "손실 = −log σ = 0.513", "tone": "red", "size": 21}, {"id": "pp0", "type": "box", "x": 596.5, "y": 324.8, "w": 12, "h": 12, "fill": "solid"}, {"id": "pp1", "type": "box", "x": 621.5, "y": 345.4, "w": 12, "h": 12, "tone": "red", "fill": "solid"}], "note": "한 걸음 뒤 학습 모델이 고른 답을 2 올리고 안 고른 답을 2 내렸어요. 차이는 **+4**, β를 곱하면 0.4, 손실은 0.513으로 줄어요. 곡선 위 점이 ==오른쪽 아래로== 움직여요."}, {"title": "두 걸음", "add": [{"id": "pol0", "type": "box", "x": 400, "y": 116, "w": 112, "h": 40, "label": "−8", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "chg0", "type": "box", "x": 550, "y": 116, "w": 112, "h": 40, "label": "+4", "tone": "red", "fill": "hachure", "size": 19}, {"id": "pol1", "type": "box", "x": 400, "y": 176, "w": 112, "h": 40, "label": "−16", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "chg1", "type": "box", "x": 550, "y": 176, "w": 112, "h": 40, "label": "−5", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 262, "label": "차이 = (+4) − (−5) = +9", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 302, "label": "β × 차이 = 0.1 × 9 = 0.9", "size": 19}, {"id": "f3", "type": "text", "x": 24, "y": 342, "label": "σ(0.9) = 0.711", "size": 19}, {"id": "f4", "type": "text", "x": 24, "y": 382, "label": "손실 = −log σ = 0.341", "tone": "red", "size": 21}, {"id": "pp1", "type": "box", "x": 621.5, "y": 345.4, "w": 12, "h": 12, "fill": "solid"}, {"id": "pp2", "type": "box", "x": 652.8, "y": 365.0, "w": 12, "h": 12, "tone": "red", "fill": "solid"}], "note": "더 가면 +4와 −5, 차이 **+9**예요. 손실은 0.341이에요. 차이가 커질수록 손실이 줄지만, 곡선이 ==점점 평평해져서== 줄어드는 폭은 작아져요.", "guess": {"ask": "두 답을 똑같이 +2씩 올리면 손실은?", "choices": ["줄어요", "0.693 그대로", "늘어요"], "answer": ["0.693 그대로"]}}, {"title": "둘 다 올리면", "add": [{"id": "pol0", "type": "box", "x": 400, "y": 116, "w": 112, "h": 40, "label": "−10", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "chg0", "type": "box", "x": 550, "y": 116, "w": 112, "h": 40, "label": "+2", "tone": "red", "fill": "hachure", "size": 19}, {"id": "pol1", "type": "box", "x": 400, "y": 176, "w": 112, "h": 40, "label": "−9", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "chg1", "type": "box", "x": 550, "y": 176, "w": 112, "h": 40, "label": "+2", "tone": "red", "fill": "hachure", "size": 19}, {"id": "f1", "type": "text", "x": 24, "y": 262, "label": "차이 = (+2) − (+2) = 0", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 302, "label": "β × 차이 = 0.1 × 0 = 0.0", "size": 19}, {"id": "f3", "type": "text", "x": 24, "y": 342, "label": "σ(0.0) = 0.500", "size": 19}, {"id": "f4", "type": "text", "x": 24, "y": 382, "label": "손실 = −log σ = 0.693", "tone": "red", "size": 21}, {"id": "pp0", "type": "box", "x": 596.5, "y": 324.8, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pp2", "type": "box", "x": 652.8, "y": 365.0, "w": 12, "h": 12, "fill": "solid"}], "note": "두 답을 ==똑같이 +2씩== 올리면 어떨까요? 차이는 (+2) − (+2) = 0이라 손실은 다시 **0.693**이에요. DPO는 확률의 크기가 아니라 두 답 사이의 ==벌어진 정도==만 봐요."}]}
```
:::

표의 "기준보다" 칸이 학습 모델이 각 답의 로그 확률을 얼마나 바꿨는지예요. 오른쪽 아래 곡선은 손실 −log σ(z)이고, 빨간 점이 지금의 손실이에요.

```python
import math

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

for r_w, r_l in [(1.0, 0.2), (0.2, 1.0), (3.0, 0.0)]:          # 보상 모델 점수
    print(f"r_w={r_w}, r_l={r_l}: P(고른 답이 이김)={sigmoid(r_w - r_l):.3f}, 손실={-math.log(sigmoid(r_w - r_l)):.3f}")

beta = 0.1
ref_w, ref_l = -12.0, -11.0          # 기준 모델(SFT)이 두 답에 준 로그 확률
for logp_w, logp_l in [(-12.0, -11.0), (-10.0, -13.0), (-8.0, -16.0), (-10.0, -9.0)]:
    margin = (logp_w - ref_w) - (logp_l - ref_l)
    loss = -math.log(sigmoid(beta * margin))
    print(f"학습 모델 logp_w={logp_w}, logp_l={logp_l}: 차이 {margin:+.1f} -> DPO 손실 {loss:.3f}")
```

실행 결과

```text
r_w=1.0, r_l=0.2: P(고른 답이 이김)=0.690, 손실=0.371
r_w=0.2, r_l=1.0: P(고른 답이 이김)=0.310, 손실=1.171
r_w=3.0, r_l=0.0: P(고른 답이 이김)=0.953, 손실=0.049
학습 모델 logp_w=-12.0, logp_l=-11.0: 차이 +0.0 -> DPO 손실 0.693
학습 모델 logp_w=-10.0, logp_l=-13.0: 차이 +4.0 -> DPO 손실 0.513
학습 모델 logp_w=-8.0, logp_l=-16.0: 차이 +9.0 -> DPO 손실 0.341
학습 모델 logp_w=-10.0, logp_l=-9.0: 차이 +0.0 -> DPO 손실 0.693
```

보상 모델 쪽도 같은 모양이에요. 점수 순서가 사람의 선택과 반대면(둘째 줄) 손실이 커요. 마지막 줄처럼 두 답을 똑같이 올리면 DPO 손실은 그대로예요.

## 왜 이렇게 돼요?

1. 두 답 중 하나를 고를 확률을 σ(점수 차이)로 두면, 점수에 같은 값을 더해도 확률이 안 바뀌어요. 그래서 손실은 차이만 봐요.
2. −log σ(z)는 z가 클수록 작아지지만 0에 가까워질수록 평평해져요. 이미 잘 가른 쌍은 기울기가 작아서 가중치를 덜 움직여요.
3. DPO는 이 "점수"를 따로 학습하지 않고 β × (기준 모델 대비 로그 확률 변화)로 대신 써요. 그래서 보상 모델과 강화 학습 단계 없이 분류 손실 하나로 끝나요.
4. 기준 모델 대비 변화를 보니까, 학습 모델이 기준에서 멀리 벗어나는 걸 β가 조절해요.

## 이럴 땐 조심해요

- **보상 모델에도 허점이 있어요**: 보상 모델은 사람 판단의 근사예요. 그 점수만 끝까지 높이면 사람이 원하지 않는 답에서 점수가 높아질 수 있어서, InstructGPT는 KL 벌점으로 SFT 모델 근처에 묶어 둬요.
- **β의 뜻**: DPO에서 β가 크면 기준 모델과의 작은 차이에도 손실이 크게 변해요. 논문은 β를 기준 정책에서 벗어나는 정도를 조절하는 값으로 설명해요.
- **성능이 떨어질 수 있어요**: InstructGPT는 RLHF 뒤 공개 자연어 처리(NLP) 데이터셋에서 성능이 떨어지는 문제를 보고하고, 사전 학습 기울기를 섞은 PPO-ptx로 줄였어요(3.5절).
- **선호가 정답은 아니에요**: 라벨러가 고른 답이 사실상 맞다는 보장은 없어요. 선호 데이터의 편향도 함께 배워요.

## 스스로 확인해 봐요

::: check
보상 모델 손실에서 두 점수 r_w, r_l을 똑같이 10씩 올리면 손실은 어떻게 될까요? 이유도 말해 보세요.

그대로예요. 손실은 차이 r_w − r_l에만 달려 있어요. InstructGPT도 이 성질 때문에 강화 학습 전에 보상의 기준점을 따로 맞춰요.
:::

::: check
DPO가 RLHF보다 단순하다고 하는 이유를 단계 수로 설명해 보세요.

RLHF는 보상 모델 학습과, 그 보상으로 하는 강화 학습(만든 답에서 샘플을 뽑아 가며)을 따로 해요. DPO는 선호 쌍에 대한 분류 손실 하나로 언어 모델을 바로 학습해요.
:::

::: check
안 보고 다시 계산해 보기: 기준 모델이 −12, −11이고 학습 모델이 −11, −12라면 DPO 손실은 얼마일까요(β = 0.1)?

변화는 +1과 −1이라 차이는 +2, β를 곱하면 0.2예요. σ(0.2) ≈ 0.550이라 손실은 약 0.598이에요.
:::
