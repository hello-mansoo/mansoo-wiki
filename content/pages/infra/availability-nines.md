---
{
  "title": "99.9%는 얼마나 멈춰도 될까",
  "titleEn": "Availability · RTO · RPO",
  "summary": "가동률을 분으로 바꿔 보고, 사고가 났을 때 얼마나 빨리(RTO), 얼마나 잃고(RPO) 돌아올지 정해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["availability","sla","slo","backup","disaster-recovery"],
  "links": [
    {"to":"data-db/transactions-acid","kind":"related","reason":"끝났다고 답한 거래가 고장 뒤에도 남아 있어야 한다는 지속성(D)이, 잃어도 되는 데이터가 몇 분치인지 정하는 일과 맞닿아 있어요."},
    {"to":"cs/idempotency-webhook","kind":"related","reason":"잠깐씩 멈추는 건 피할 수 없어서 부르는 쪽이 다시 시도해요. 두 번 와도 한 번만 처리되게 만들어야 재시도가 안전해요."}
  ],
  "sources": [
    {"title":"Site Reliability Engineering, Appendix A: Availability Table","url":"https://sre.google/sre-book/availability-table/","publisher":"Google","kind":"official","accessed":"2026-12-31"},
    {"title":"Site Reliability Engineering, Chapter 4: Service Level Objectives","url":"https://sre.google/sre-book/service-level-objectives/","publisher":"Google","kind":"official","accessed":"2026-12-31"},
    {"title":"Reliability Pillar: Availability","url":"https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/availability.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Disaster Recovery (DR) objectives: RTO and RPO","url":"https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Restoring a DB instance to a specified time for Amazon RDS","url":"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

어떤 서비스가 "가동률 99.9%"라고 자랑해요. 꽉 찬 숫자처럼 보이는데, 한 달에 몇 분 멈춘다는 뜻일까요? 우리 사이트도 그만큼 해야 할까요?

"안 멈추게 해 주세요"라는 말로는 아무것도 정할 수 없어요. **몇 분까지 멈춰도 되는지, 데이터는 몇 분치까지 잃어도 되는지**를 숫자로 정해야 AZ를 둘로 할지, 백업을 얼마나 자주 할지가 나와요.

## 이름부터 알고 가요

- **가동률(availability)**: 전체 시간 가운데 제대로 일한 시간의 비율이에요. 99.9%를 "쓰리 나인(9가 셋)"이라고도 해요.
- **SLI(Service Level Indicator)**: 실제로 잰 값이에요. 예: 지난달 요청의 99.95%가 성공했어요.
- **SLO(Service Level Objective)**: 우리가 정한 목표예요. 예: 99.9% 이상.
- **SLA(Service Level Agreement)**: 손님과 한 약속이에요. 못 지키면 요금을 돌려주는 등 대가가 따라요.
- **RTO(Recovery Time Objective)**: 멈춘 뒤 **다시 열기까지** 견딜 수 있는 최대 시간이에요.
- **RPO(Recovery Point Objective)**: 마지막으로 되돌릴 수 있는 시점과 사고 사이의 최대 간격이에요. 곧 **얼마 동안의 데이터를 잃어도 되는지**예요.

비유하면 일기장을 잃어버린 날이에요. 새 일기장을 사서 다시 쓰기까지 걸린 시간이 RTO, 마지막으로 베껴 둔 날부터 잃어버린 날까지의 일기가 RPO예요.

## 한 칸씩 따라가 봐요

가상의 빵집 DB가 매일 새벽 3시에 백업돼요. 어느 날 오전 10시에 DB가 망가졌어요.

::: sketch
```json
{"kind": "frames", "caption": "RPO는 뒤로 얼마나 잃나, RTO는 앞으로 얼마나 멈추나", "width": 480, "height": 300, "frames": [{"title": "새벽 3시 백업", "note": "매일 새벽 3시에 DB를 통째로 복사해 둬요. 그 뒤로도 **주문은 계속** 들어와요.", "add": [{"id": "ax", "type": "arrow", "x": 16, "y": 130, "x2": 470, "y2": 130, "tone": "gray"}, {"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 48, "y": 76, "label": "백업", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "o0", "type": "circle", "x": 95, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o1", "type": "circle", "x": 142, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o2", "type": "circle", "x": 189, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o3", "type": "circle", "x": 228, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o4", "type": "circle", "x": 264, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o5", "type": "circle", "x": 295, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o6", "type": "circle", "x": 322, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "leg", "type": "text", "x": 16, "y": 276, "label": "○ 백업 뒤에 들어온 주문", "size": 16, "tone": "gray"}]}, {"title": "10시에 고장", "note": "DB가 망가졌어요. 되돌릴 수 있는 가장 가까운 시점은 **3시**예요.", "add": [{"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 48, "y": 76, "label": "백업", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "o0", "type": "circle", "x": 95, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o1", "type": "circle", "x": 142, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o2", "type": "circle", "x": 189, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o3", "type": "circle", "x": 228, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o4", "type": "circle", "x": 264, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o5", "type": "circle", "x": 295, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o6", "type": "circle", "x": 322, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "fl", "type": "line", "x": 338, "y": 90, "x2": 338, "y2": 140, "tone": "red"}, {"id": "flt", "type": "text", "x": 323, "y": 76, "label": "고장", "size": 15, "tone": "red"}, {"id": "flh", "type": "text", "x": 320, "y": 158, "label": "10:00", "size": 15, "tone": "gray"}, {"id": "leg", "type": "text", "x": 16, "y": 276, "label": "○ 백업 뒤에 들어온 주문", "size": 16, "tone": "gray"}], "guess": {"ask": "백업으로 되돌리면 몇 시간 치 주문이 사라질까요?", "choices": ["0시간", "3시간", "7시간"], "answer": ["7시간"]}}, {"title": "뒤로 잃은 것: RPO", "note": "3시부터 10시까지 **7시간 치**가 사라졌어요. 목표(RPO)가 '1시간까지'였다면 하루 한 번 백업으로는 못 지켜요.", "add": [{"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 48, "y": 76, "label": "백업", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "o0", "type": "circle", "x": 95, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o1", "type": "circle", "x": 142, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o2", "type": "circle", "x": 189, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o3", "type": "circle", "x": 228, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o4", "type": "circle", "x": 264, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o5", "type": "circle", "x": 295, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o6", "type": "circle", "x": 322, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "fl", "type": "line", "x": 338, "y": 90, "x2": 338, "y2": 140, "tone": "red"}, {"id": "flt", "type": "text", "x": 323, "y": 76, "label": "고장", "size": 15, "tone": "red"}, {"id": "flh", "type": "text", "x": 320, "y": 158, "label": "10:00", "size": 15, "tone": "gray"}, {"id": "lost", "type": "box", "x": 63, "y": 180, "w": 275, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "lostt", "type": "text", "x": 125, "y": 200, "label": "잃은 데이터 7시간 치", "size": 16, "tone": "red"}, {"id": "leg", "type": "text", "x": 16, "y": 276, "label": "○ 사라진 주문", "size": 16, "tone": "red"}]}, {"title": "앞으로 멈춘 시간: RTO", "note": "새 DB를 켜고 백업을 풀고 확인하는 데 한 시간 반이 걸렸어요. 이 시간의 목표가 **RTO**예요.", "remove": ["leg"], "add": [{"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 48, "y": 76, "label": "백업", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "o0", "type": "circle", "x": 95, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o1", "type": "circle", "x": 142, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o2", "type": "circle", "x": 189, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o3", "type": "circle", "x": 228, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o4", "type": "circle", "x": 264, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o5", "type": "circle", "x": 295, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o6", "type": "circle", "x": 322, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "fl", "type": "line", "x": 338, "y": 90, "x2": 338, "y2": 140, "tone": "red"}, {"id": "flt", "type": "text", "x": 323, "y": 76, "label": "고장", "size": 15, "tone": "red"}, {"id": "flh", "type": "text", "x": 320, "y": 158, "label": "10:00", "size": 15, "tone": "gray"}, {"id": "lost", "type": "box", "x": 63, "y": 180, "w": 275, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "lostt", "type": "text", "x": 125, "y": 200, "label": "잃은 데이터 7시간 치", "size": 16, "tone": "red"}, {"id": "down", "type": "box", "x": 338, "y": 230, "w": 59, "h": 32, "tone": "yellow", "fill": "solid"}, {"id": "downt", "type": "text", "x": 150, "y": 246, "label": "멈춘 시간 1:30", "size": 16}, {"id": "op", "type": "line", "x": 397, "y": 116, "x2": 397, "y2": 140, "tone": "blue"}, {"id": "opt", "type": "text", "x": 383, "y": 102, "label": "다시 열림", "size": 15, "tone": "blue"}, {"id": "oph", "type": "text", "x": 401, "y": 158, "label": "11:30", "size": 15, "tone": "gray"}], "guess": {"ask": "백업 사이의 변경 기록을 5분마다 따로 남겼다면, 잃는 양은?", "choices": ["그대로 7시간", "5분 이하", "0"], "answer": ["5분 이하"]}}, {"title": "변경 기록도 남기면", "note": "백업에 기록을 이어 붙여 **고장 직전까지** 되돌려요. AWS의 RDS는 5분마다 기록을 올려요. 멈춘 시간을 줄이는 건 또 다른 일이라, 예비 DB가 필요해요.", "remove": ["o0", "o1", "o2", "o3", "o4", "o5", "o6"], "add": [{"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 48, "y": 76, "label": "백업", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "fl", "type": "line", "x": 338, "y": 90, "x2": 338, "y2": 140, "tone": "red"}, {"id": "flt", "type": "text", "x": 323, "y": 76, "label": "고장", "size": 15, "tone": "red"}, {"id": "flh", "type": "text", "x": 320, "y": 158, "label": "10:00", "size": 15, "tone": "gray"}, {"id": "lost", "type": "box", "x": 333, "y": 180, "w": 8, "h": 40, "tone": "red", "fill": "solid"}, {"id": "lostt", "type": "text", "x": 120, "y": 200, "label": "잃은 데이터 최대 5분 치", "size": 16, "tone": "red"}, {"id": "log", "type": "box", "x": 63, "y": 124, "w": 275, "h": 12, "tone": "blue", "fill": "solid"}, {"id": "down", "type": "box", "x": 338, "y": 230, "w": 59, "h": 32, "tone": "yellow", "fill": "solid"}, {"id": "downt", "type": "text", "x": 150, "y": 246, "label": "멈춘 시간 1:30", "size": 16}, {"id": "op", "type": "line", "x": 397, "y": 116, "x2": 397, "y2": 140, "tone": "blue"}, {"id": "opt", "type": "text", "x": 383, "y": 102, "label": "다시 열림", "size": 15, "tone": "blue"}, {"id": "oph", "type": "text", "x": 401, "y": 158, "label": "11:30", "size": 15, "tone": "gray"}]}]}
```
:::

백업이 아무리 잘 돼 있어도 되돌리는 데 시간이 걸리고, 백업 뒤의 주문은 사라져요. 잃는 양을 줄이려면 자주 남겨야 하고, 멈추는 시간을 줄이려면 예비를 미리 켜 둬야 해요.

이제 가동률을 분으로 바꿔 볼게요. 부품을 줄줄이 거쳐야 하는 사이트의 가동률도 함께 구해요.

```python
year, month = 365 * 24 * 60, 30 * 24 * 60           # 분
for nines in (99, 99.9, 99.99, 99.999):
    off = (100 - nines) / 100
    print(f"{nines}%: 1년에 {year * off:,.1f}분, 30일에 {month * off:.1f}분")

chain = 0.9999 * 0.999 * 0.9995                     # 로드 밸런서, 웹 서버, DB가 모두 살아 있어야 해요
print(f"셋을 모두 거치면 {chain:.2%}, 30일에 {month * (1 - chain):.0f}분")
pair = 1 - (1 - 0.999) ** 2                         # 웹 서버 둘 가운데 하나만 살아 있으면 돼요
print(f"웹 서버를 둘로 하면 {0.9999 * pair * 0.9995:.2%}")
```

실행 결과

```text
99%: 1년에 5,256.0분, 30일에 432.0분
99.9%: 1년에 525.6분, 30일에 43.2분
99.99%: 1년에 52.6분, 30일에 4.3분
99.999%: 1년에 5.3분, 30일에 0.4분
셋을 모두 거치면 99.84%, 30일에 69분
웹 서버를 둘로 하면 99.94%
```

줄줄이 거치면 가장 약한 부품보다도 낮아져요. 나란히 두면 올라가고요. 다만 이 계산은 **둘이 따로 고장 난다**고 볼 때만 맞아요. 같은 AZ에 있거나 같은 버그를 안고 있으면 함께 멈춰요.

## 이럴 땐 조심해요

- **9 하나를 더하는 값은 점점 비싸져요.** 99.99%면 한 달에 4분이라 사람이 일어나서 고칠 시간이 없어요. 자동으로 넘어가게 만들어야 하고, 그만큼 서버와 일이 늘어요.
- **되돌려 본 적 없는 백업은 백업이 아니에요.** 파일이 있어도 열리지 않거나 하루가 걸릴 수 있어요. 가끔 실제로 되돌려 보고 시간을 재요.
- **같은 곳에 둔 백업은 함께 사라져요.** 다른 계정이나 다른 리전에도 한 벌 둬요.
- **SLA는 보험금에 가까워요.** 약속을 못 지키면 요금을 깎아 줄 뿐, 내 손님이 떠난 것까지 물어 주지는 않아요.
- **"켜져 있음"과 "제대로 됨"은 달라요.** 서버는 켜져 있는데 결제만 안 되면 손님에게는 멈춘 거예요. 성공한 요청의 비율로 재면 이런 것도 잡혀요.

| 정하고 싶은 것 | 보는 숫자 | 줄이는 방법 |
| --- | --- | --- |
| 멈춘 시간 | RTO | 예비를 미리 켜 두기, 자동으로 넘기기, 되돌리기 연습 |
| 잃는 데이터 | RPO | 백업을 자주, 변경 기록을 계속 남기기, 동기 복제 |
| 평소의 믿음직함 | SLO | 하나뿐인 부품 없애기, 안전한 배포 |

## 스스로 확인해 봐요

::: check
매일 자정에 백업하고, 되돌리는 데 두 시간이 걸려요. 밤 11시에 DB가 망가지면 무엇을 얼마나 잃나요?

최대 23시간 치 데이터를 잃고, 적어도 두 시간 동안 멈춰요. 목표가 RPO 5분, RTO 1시간이라면 둘 다 못 지켜요.
:::

::: check
가동률 99.9%인 바깥 서비스 다섯 개를 모두 불러야 뜨는 페이지가 있어요. 이 페이지는 99.9%일까요?

아니에요. 0.999를 다섯 번 곱하면 약 99.5%예요. 하나가 안 될 때도 나머지를 보여 주게 만들면 나아져요.
:::
