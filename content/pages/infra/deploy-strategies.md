---
{
  "title": "멈추지 않고 새 버전 올리기",
  "titleEn": "Rolling · Blue/Green · Canary",
  "summary": "한 대씩 바꾸기, 한 벌 더 만들어 갈아타기, 조금만 먼저 보내 보기. 잘못됐을 때 돌아가는 길이 달라요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["deployment","rolling","blue-green","canary","rollback"],
  "links": [
    {"to":"infra/load-balancer","kind":"builds_on","reason":"서버를 하나씩 빼고 넣거나 손님을 새 쪽으로 돌리는 일은 모두 로드 밸런서가 해요. 상태 확인이 있어야 덜 켜진 서버로 안 보내요."},
    {"to":"data-db/schema-migration","kind":"related","reason":"옛 버전과 새 버전이 잠시 같은 DB를 함께 써요. 그래서 표를 바꿀 때는 두 버전이 모두 도는 순서로 나눠 바꿔야 해요."},
    {"to":"infra/availability-nines","kind":"then","reason":"배포하다 멈추는 시간도 가동률에서 빠져요. 한 달에 몇 분까지 괜찮은지가 정해지면 어느 방법을 쓸지도 정해져요."}
  ],
  "sources": [
    {"title":"Deployments (rolling update, maxSurge, maxUnavailable)","url":"https://kubernetes.io/docs/concepts/workloads/controllers/deployment/","publisher":"Kubernetes","kind":"official","accessed":"2026-12-31"},
    {"title":"Overview of Deployment Options on AWS: Rolling deployments","url":"https://docs.aws.amazon.com/whitepapers/latest/overview-deployment-options/rolling-deployments.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Blue/Green Deployments on AWS","url":"https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/welcome.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"The Site Reliability Workbook: Canarying Releases","url":"https://sre.google/workbook/canarying-releases/","publisher":"Google","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

새 버전을 올리려고 서버를 껐다 켰어요. 그 1분 동안 들어온 손님은 오류를 봤어요. 게다가 새 버전에 버그가 있으면 모두가 한꺼번에 겪어요.

배포(deployment)에는 두 가지 걱정이 있어요. **바꾸는 동안 멈추지 않을 것, 그리고 잘못됐을 때 빨리 돌아갈 것.** 방법마다 이 둘을 얼마에 사는지가 달라요.

## 이름부터 알고 가요

- **배포(deployment)**: 새 버전의 코드를 손님이 쓰는 서버에 올리는 일이에요.
- **롤백(rollback)**: 문제가 있어 옛 버전으로 되돌리는 일이에요.
- **모두 멈추고 바꾸기(recreate)**: 옛 것을 다 끄고 새 것을 켜요. 그 사이에는 멈춰요.
- **롤링 배포(rolling)**: 서버를 몇 대씩 차례로 바꿔요.
- **블루/그린 배포(blue/green)**: 똑같은 한 벌(그린)을 새 버전으로 따로 만들어 두고, 손님을 한꺼번에 돌려요.
- **카나리 배포(canary)**: 새 버전에 손님의 일부만 먼저 보내 보고, 괜찮으면 늘려요. 광산에서 공기를 살피던 새에서 온 이름이에요.

## 한 칸씩 따라가 봐요

### 롤링: 네 대를 차례로

쿠버네티스의 기본 규칙을 따라가 볼게요. 네 대일 때 "한 대까지 더 켜도 되고, 한 대까지 빠져도 된다"(각각 25%)예요. 그림은 더 조심스럽게, 새 것이 준비된 뒤에 옛 것을 하나씩 내려요.

::: sketch
```json
{"kind": "frames", "caption": "롤링: 새 것이 준비되면 옛 것을 하나 내려요. 손님을 받는 서버는 늘 네 대예요", "width": 480, "height": 256, "frames": [{"title": "옛 버전 네 대", "note": "네 대가 모두 옛 버전(`v1`)이에요. 한 대를 더 켤 자리가 있어요.", "add": [{"id": "lb", "type": "box", "x": 130, "y": 14, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "s0", "type": "box", "x": 14, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a0", "type": "arrow", "x": 170, "y": 56, "x2": 56, "y2": 126, "tone": "gray"}, {"id": "s1", "type": "box", "x": 106, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a1", "type": "arrow", "x": 205, "y": 56, "x2": 148, "y2": 126, "tone": "gray"}, {"id": "s2", "type": "box", "x": 198, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a2", "type": "arrow", "x": 240, "y": 56, "x2": 240, "y2": 126, "tone": "gray"}, {"id": "s3", "type": "box", "x": 290, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a3", "type": "arrow", "x": 275, "y": 56, "x2": 332, "y2": 126, "tone": "gray"}, {"id": "s4", "type": "box", "x": 382, "y": 130, "w": 84, "h": 66, "label": "빈자리", "size": 15, "tone": "mute"}, {"id": "n", "type": "text", "x": 14, "y": 232, "label": "손님을 받는 서버: 4대", "size": 17}]}, {"title": "새 것 하나 켜기", "note": "새 버전 `v2`를 하나 켰어요. **상태 확인을 통과하기 전**이라 아직 손님을 안 받아요.", "add": [{"id": "lb", "type": "box", "x": 130, "y": 14, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "s0", "type": "box", "x": 14, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a0", "type": "arrow", "x": 170, "y": 56, "x2": 56, "y2": 126, "tone": "gray"}, {"id": "s1", "type": "box", "x": 106, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a1", "type": "arrow", "x": 205, "y": 56, "x2": 148, "y2": 126, "tone": "gray"}, {"id": "s2", "type": "box", "x": 198, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a2", "type": "arrow", "x": 240, "y": 56, "x2": 240, "y2": 126, "tone": "gray"}, {"id": "s3", "type": "box", "x": 290, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a3", "type": "arrow", "x": 275, "y": 56, "x2": 332, "y2": 126, "tone": "gray"}, {"id": "s4", "type": "box", "x": 382, "y": 130, "w": 84, "h": 66, "label": "v2 준비", "size": 14, "tone": "yellow", "fill": "hachure"}, {"id": "n", "type": "text", "x": 14, "y": 232, "label": "손님을 받는 서버: 4대", "size": 17}], "guess": {"ask": "새 것이 준비되면 다음에 할 일은?", "choices": ["옛 것 하나 내리기", "옛 것 모두 내리기"], "answer": ["옛 것 하나 내리기"]}}, {"title": "옛 것 하나 내리기", "note": "새 것이 손님을 받기 시작하고, 옛 것 하나가 내려갔어요. 손님을 받는 서버는 **그대로 네 대**예요.", "remove": ["a0"], "add": [{"id": "lb", "type": "box", "x": 130, "y": 14, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "s0", "type": "box", "x": 14, "y": 130, "w": 84, "h": 66, "label": "빈자리", "size": 15, "tone": "mute"}, {"id": "s1", "type": "box", "x": 106, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a1", "type": "arrow", "x": 205, "y": 56, "x2": 148, "y2": 126, "tone": "gray"}, {"id": "s2", "type": "box", "x": 198, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a2", "type": "arrow", "x": 240, "y": 56, "x2": 240, "y2": 126, "tone": "gray"}, {"id": "s3", "type": "box", "x": 290, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a3", "type": "arrow", "x": 275, "y": 56, "x2": 332, "y2": 126, "tone": "gray"}, {"id": "s4", "type": "box", "x": 382, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a4", "type": "arrow", "x": 310, "y": 56, "x2": 424, "y2": 126, "tone": "blue"}, {"id": "n", "type": "text", "x": 14, "y": 232, "label": "손님을 받는 서버: 4대", "size": 17}]}, {"title": "반쯤 왔어요", "note": "같은 일을 되풀이해요. ==지금은 두 버전이 함께== 돌아요. DB는 두 버전이 모두 읽을 수 있는 모양이어야 해요.", "remove": ["a1"], "add": [{"id": "lb", "type": "box", "x": 130, "y": 14, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "s0", "type": "box", "x": 14, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a0", "type": "arrow", "x": 170, "y": 56, "x2": 56, "y2": 126, "tone": "blue"}, {"id": "s1", "type": "box", "x": 106, "y": 130, "w": 84, "h": 66, "label": "빈자리", "size": 15, "tone": "mute"}, {"id": "s2", "type": "box", "x": 198, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a2", "type": "arrow", "x": 240, "y": 56, "x2": 240, "y2": 126, "tone": "gray"}, {"id": "s3", "type": "box", "x": 290, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a3", "type": "arrow", "x": 275, "y": 56, "x2": 332, "y2": 126, "tone": "gray"}, {"id": "s4", "type": "box", "x": 382, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a4", "type": "arrow", "x": 310, "y": 56, "x2": 424, "y2": 126, "tone": "blue"}, {"id": "n", "type": "text", "x": 14, "y": 232, "label": "손님을 받는 서버: 4대", "size": 17}], "guess": {"ask": "새 버전이 상태 확인을 통과하지 못하면 어떻게 될까요?", "choices": ["거기서 멈춘다", "끝까지 바꾼다"], "answer": ["거기서 멈춘다"]}}, {"title": "고장이면 멈춰요", "note": "준비가 안 되니 옛 것을 더 내리지 않아요. 손님을 받는 네 대는 그대로예요. 고쳐서 다시 올리거나 되돌려요.", "add": [{"id": "lb", "type": "box", "x": 130, "y": 14, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "s0", "type": "box", "x": 14, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a0", "type": "arrow", "x": 170, "y": 56, "x2": 56, "y2": 126, "tone": "blue"}, {"id": "s1", "type": "box", "x": 106, "y": 130, "w": 84, "h": 66, "label": "v2 고장", "size": 14, "tone": "red", "fill": "hachure"}, {"id": "s2", "type": "box", "x": 198, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a2", "type": "arrow", "x": 240, "y": 56, "x2": 240, "y2": 126, "tone": "gray"}, {"id": "s3", "type": "box", "x": 290, "y": 130, "w": 84, "h": 66, "label": "v1", "size": 14, "tone": "ink"}, {"id": "a3", "type": "arrow", "x": 275, "y": 56, "x2": 332, "y2": 126, "tone": "gray"}, {"id": "s4", "type": "box", "x": 382, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a4", "type": "arrow", "x": 310, "y": 56, "x2": 424, "y2": 126, "tone": "blue"}, {"id": "n", "type": "text", "x": 14, "y": 232, "label": "손님을 받는 서버: 4대", "size": 17}]}, {"title": "다 바뀌었어요", "note": "문제가 없었다면 이렇게 끝나요. 네 대가 모두 새 버전이고, 한 번도 멈추지 않았어요.", "remove": ["a3"], "add": [{"id": "lb", "type": "box", "x": 130, "y": 14, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "s0", "type": "box", "x": 14, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a0", "type": "arrow", "x": 170, "y": 56, "x2": 56, "y2": 126, "tone": "blue"}, {"id": "s1", "type": "box", "x": 106, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a1", "type": "arrow", "x": 205, "y": 56, "x2": 148, "y2": 126, "tone": "blue"}, {"id": "s2", "type": "box", "x": 198, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a2", "type": "arrow", "x": 240, "y": 56, "x2": 240, "y2": 126, "tone": "blue"}, {"id": "s3", "type": "box", "x": 290, "y": 130, "w": 84, "h": 66, "label": "빈자리", "size": 15, "tone": "mute"}, {"id": "s4", "type": "box", "x": 382, "y": 130, "w": 84, "h": 66, "label": "v2", "size": 14, "tone": "blue", "fill": "hachure"}, {"id": "a4", "type": "arrow", "x": 310, "y": 56, "x2": 424, "y2": 126, "tone": "blue"}, {"id": "n", "type": "text", "x": 14, "y": 232, "label": "손님을 받는 서버: 4대", "size": 17}]}]}
```
:::

### 블루/그린과 카나리: 손님의 길을 바꾸기

이번엔 서버를 바꾸지 않고 손님이 가는 길을 바꿔요.

::: sketch
```json
{"kind": "frames", "caption": "블루/그린은 한꺼번에, 카나리는 조금씩 손님의 길을 바꿔요", "width": 480, "height": 300, "frames": [{"title": "블루/그린: 한 벌 더", "note": "새 버전으로 **똑같은 한 벌**을 만들었어요. 손님은 아직 모두 옛 쪽이에요. 새 쪽은 마음껏 시험해요.", "add": [{"id": "u", "type": "box", "x": 180, "y": 12, "w": 120, "h": 38, "label": "손님", "size": 16}, {"id": "lb", "type": "box", "x": 130, "y": 82, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "in", "type": "arrow", "x": 240, "y": 50, "x2": 240, "y2": 78}, {"id": "b", "type": "box", "x": 14, "y": 196, "w": 210, "h": 88, "tone": "ink"}, {"id": "bt", "type": "text", "x": 89, "y": 220, "label": "블루 v1", "size": 18, "tone": "ink"}, {"id": "bn", "type": "text", "x": 84, "y": 256, "label": "손님 100%", "size": 16, "tone": "blue"}, {"id": "g", "type": "box", "x": 256, "y": 196, "w": 210, "h": 88, "tone": "yellow"}, {"id": "gt", "type": "text", "x": 331, "y": 220, "label": "그린 v2", "size": 18, "tone": "blue"}, {"id": "gn", "type": "text", "x": 298, "y": 256, "label": "손님 없이 시험 중", "size": 16, "tone": "ink"}, {"id": "ab", "type": "arrow", "x": 200, "y": 122, "x2": 130, "y2": 192, "tone": "blue"}], "guess": {"ask": "시험이 끝났어요. 손님을 옮기려면 무엇을 바꾸나요?", "choices": ["로드 밸런서의 길", "서버의 코드"], "answer": ["로드 밸런서의 길"]}}, {"title": "블루/그린: 갈아타기", "note": "길을 돌리니 **한꺼번에** 새 버전이에요. 옛 쪽은 잠시 남겨 둬요. 잘못되면 길만 다시 돌리면 돼요.", "remove": ["ab"], "add": [{"id": "u", "type": "box", "x": 180, "y": 12, "w": 120, "h": 38, "label": "손님", "size": 16}, {"id": "lb", "type": "box", "x": 130, "y": 82, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17, "tone": "red"}, {"id": "in", "type": "arrow", "x": 240, "y": 50, "x2": 240, "y2": 78}, {"id": "b", "type": "box", "x": 14, "y": 196, "w": 210, "h": 88, "tone": "gray"}, {"id": "bt", "type": "text", "x": 89, "y": 220, "label": "블루 v1", "size": 18, "tone": "gray"}, {"id": "bn", "type": "text", "x": 50, "y": 256, "label": "쉬는 중(돌아갈 곳)", "size": 16, "tone": "gray"}, {"id": "g", "type": "box", "x": 256, "y": 196, "w": 210, "h": 88, "tone": "blue"}, {"id": "gt", "type": "text", "x": 331, "y": 220, "label": "그린 v2", "size": 18, "tone": "blue"}, {"id": "gn", "type": "text", "x": 326, "y": 256, "label": "손님 100%", "size": 16, "tone": "blue"}, {"id": "ag", "type": "arrow", "x": 280, "y": 122, "x2": 350, "y2": 192, "tone": "blue"}]}, {"title": "카나리: 조금만", "note": "이번엔 새 버전에 **5%만** 보내요. 오류 비율을 옛 버전과 견줘 봐요.", "add": [{"id": "u", "type": "box", "x": 180, "y": 12, "w": 120, "h": 38, "label": "손님", "size": 16}, {"id": "lb", "type": "box", "x": 130, "y": 82, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "in", "type": "arrow", "x": 240, "y": 50, "x2": 240, "y2": 78}, {"id": "b", "type": "box", "x": 14, "y": 196, "w": 210, "h": 88, "tone": "ink"}, {"id": "bt", "type": "text", "x": 109, "y": 220, "label": "v1", "size": 18, "tone": "ink"}, {"id": "bn", "type": "text", "x": 88, "y": 256, "label": "손님 95%", "size": 16, "tone": "blue"}, {"id": "g", "type": "box", "x": 256, "y": 196, "w": 210, "h": 88, "tone": "blue"}, {"id": "gt", "type": "text", "x": 351, "y": 220, "label": "v2", "size": 18, "tone": "blue"}, {"id": "gn", "type": "text", "x": 334, "y": 256, "label": "손님 5%", "size": 16, "tone": "blue"}, {"id": "ab", "type": "arrow", "x": 200, "y": 122, "x2": 130, "y2": 192, "tone": "blue"}, {"id": "ag", "type": "arrow", "x": 280, "y": 122, "x2": 350, "y2": 192, "tone": "blue"}], "guess": {"ask": "새 버전의 오류가 확 늘었어요. 겪은 손님은 얼마나 될까요?", "choices": ["5%", "50%", "100%"], "answer": ["5%"]}}, {"title": "카나리: 괜찮지 않으면", "note": "**5%만** 겪고 바로 뺄 수 있어요. 괜찮았다면 25%, 50%, 100%로 늘려 가요.", "add": [{"id": "u", "type": "box", "x": 180, "y": 12, "w": 120, "h": 38, "label": "손님", "size": 16}, {"id": "lb", "type": "box", "x": 130, "y": 82, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "in", "type": "arrow", "x": 240, "y": 50, "x2": 240, "y2": 78}, {"id": "b", "type": "box", "x": 14, "y": 196, "w": 210, "h": 88, "tone": "ink"}, {"id": "bt", "type": "text", "x": 109, "y": 220, "label": "v1", "size": 18, "tone": "ink"}, {"id": "bn", "type": "text", "x": 88, "y": 256, "label": "손님 95%", "size": 16, "tone": "blue"}, {"id": "g", "type": "box", "x": 256, "y": 196, "w": 210, "h": 88, "tone": "red"}, {"id": "gt", "type": "text", "x": 351, "y": 220, "label": "v2", "size": 18, "tone": "red"}, {"id": "gn", "type": "text", "x": 343, "y": 256, "label": "오류!", "size": 16, "tone": "red"}, {"id": "ab", "type": "arrow", "x": 200, "y": 122, "x2": 130, "y2": 192, "tone": "blue"}, {"id": "ag", "type": "arrow", "x": 280, "y": 122, "x2": 350, "y2": 192, "tone": "red"}]}]}
```
:::

## 이럴 땐 조심해요

- **두 버전이 함께 도는 시간이 있어요.** 롤링과 카나리는 옛 버전과 새 버전이 같은 DB를 함께 써요. 칸 이름을 바꾸면 옛 버전이 곧바로 깨져요. 새 칸을 더하고 → 두 곳에 쓰고 → 옮기고 → 옛 칸을 지우는 순서로 나눠요.
- **코드는 되돌려도 데이터는 안 돌아가요.** 새 버전이 데이터를 지웠다면 롤백으로 살릴 수 없어요. 지우는 변경은 배포와 날을 나눠요.
- **상태 확인이 없으면 롤링이 고장을 퍼뜨려요.** 켜지기만 하면 준비됐다고 보는 설정이면, 망가진 새 버전으로 끝까지 다 바꿔 버려요.
- **카나리는 볼 숫자가 있어야 해요.** 오류 비율이나 응답 시간을 옛 버전과 견주지 않으면, 조금만 보내는 뜻이 없어요. 손님이 아주 적은 사이트에서는 차이가 잘 안 보여요.
- **하던 일을 마저 하게 둬요.** 서버를 내릴 때는 새 요청만 끊고, 받은 요청은 끝낸 뒤에 꺼요.

| | 멈추는 시간 | 더 드는 서버 | 잘못됐을 때 |
| --- | --- | --- | --- |
| 모두 멈추고 바꾸기 | 있어요 | 없어요 | 또 멈추고 되돌려요 |
| 롤링 | 거의 없어요 | 조금 | 차례로 다시 되돌려요 |
| 블루/그린 | 거의 없어요 | 한 벌 더(잠시) | 길만 다시 돌리면 돼요 |
| 카나리 | 거의 없어요 | 조금 | 일부 손님만 겪고 바로 빼요 |

## 스스로 확인해 봐요

::: check
블루/그린은 서버가 두 벌 드는데도 왜 쓸까요?

새 버전을 손님이 오기 전에 진짜 환경에서 시험할 수 있고, 잘못되면 길만 옛 쪽으로 돌려 바로 돌아갈 수 있어서예요.
:::

::: check
롤링 배포 중에 옛 버전만 오류가 나기 시작했어요. 무엇이 의심되나요?

새 버전과 함께 DB의 모양을 바꿨을 수 있어요. 옛 버전이 아는 칸이 사라진 거예요. 두 버전이 모두 도는 모양을 거쳐 가야 해요.
:::
