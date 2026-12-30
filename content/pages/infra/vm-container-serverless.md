---
{
  "title": "가상 머신, 컨테이너, 서버리스",
  "titleEn": "VM · Container · Serverless",
  "summary": "셋 다 내 코드를 돌리는 방법이에요. 어디까지 내가 챙기고 어디부터 맡기는지가 달라요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["vm","container","docker","serverless","cloud"],
  "links": [
    {"to":"cs/process-thread","kind":"builds_on","reason":"컨테이너는 가벼운 컴퓨터가 아니라 따로 격리한 프로세스예요. 프로세스가 무엇인지 알면 왜 금방 켜지는지 보여요."},
    {"to":"infra/deploy-strategies","kind":"then","reason":"코드와 실행 환경을 이미지 하나로 묶어 두면, 새 버전을 옆에 띄우고 옛 버전을 내리는 배포가 쉬워져요."},
    {"to":"cs/async-jobs-polling","kind":"related","reason":"서버리스 함수에는 시간 제한이 있어서, 오래 걸리는 일은 작업으로 맡기고 나중에 결과를 묻는 구조로 나눠야 해요."}
  ],
  "sources": [
    {"title":"What is a container?","url":"https://docs.docker.com/learn/content/what-is-a-container/","publisher":"Docker","kind":"official","accessed":"2026-12-31"},
    {"title":"Overview: Why you need Kubernetes (deployment eras)","url":"https://kubernetes.io/docs/concepts/overview/","publisher":"Kubernetes","kind":"official","accessed":"2026-12-31"},
    {"title":"Lambda quotas","url":"https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Understanding the Lambda execution environment lifecycle","url":"https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

"제 컴퓨터에서는 되는데요." 서버에 올리면 안 돌아요. 언어 버전이 다르고, 라이브러리가 없고, 다른 프로그램이 같은 포트를 쓰고 있어요. 어떻게 하면 어디서나 똑같이 돌까요?

방법은 크게 셋이에요. 컴퓨터를 통째로 흉내 내거나(가상 머신), 프로그램과 필요한 것만 묶거나(컨테이너), 코드만 주고 나머지는 맡기거나(서버리스). **무엇이 더 새롭냐가 아니라, 어디까지 내가 챙길 거냐의 차이**예요.

## 이름부터 알고 가요

- **커널(kernel)**: 운영체제의 심장이에요. 하드웨어를 만지는 일은 모두 커널을 거쳐요.
- **가상 머신(Virtual Machine, VM)**: 컴퓨터 한 대인 척하는 소프트웨어예요. 저마다 운영체제를 통째로 갖고 켜져요. 클라우드에서 빌리는 서버(예: EC2)가 보통 이거예요.
- **컨테이너(container)**: 자기만의 파일을 가진, 격리된 프로세스예요. 커널은 그 컴퓨터의 것을 함께 써요. Docker가 대표적인 도구예요.
- **이미지(image)**: 컨테이너를 켜는 데 필요한 파일과 설정을 묶은 꾸러미예요. 같은 이미지는 어디서나 같게 켜져요.
- **서버리스(serverless)**: 서버가 없는 게 아니라 **내가 신경 쓰지 않는** 방식이에요. 함수를 올려 두면 요청이 올 때 켜 줘요. AWS Lambda가 대표예요.
- **콜드 스타트(cold start)**: 쉬고 있던 함수를 처음 켤 때 걸리는 준비 시간이에요.

비유하면 집이에요. VM은 **단독주택**(보일러까지 따로), 컨테이너는 **아파트 한 호**(벽은 따로, 배관은 함께), 서버리스는 **호텔 방**(쓸 때만 열쇠를 받고 청소는 남이 해요)이에요.

## 한 칸씩 따라가 봐요

파이썬 버전이 서로 다른 프로그램 A와 B를 한 컴퓨터에서 돌려 볼게요.

::: sketch
```json
{"kind": "frames", "caption": "내가 챙기는 파란 칸이 점점 줄어요", "width": 480, "height": 350, "frames": [{"title": "한 컴퓨터에 그냥", "note": "A는 Python 3.9, B는 3.14가 필요해요. 같은 곳에 깔면 **서로 부딪혀요**. 하나를 올리면 다른 하나가 안 돌아요.", "add": [{"id": "app0", "type": "box", "x": 24, "y": 118, "w": 206, "h": 44, "label": "프로그램 A", "size": 16, "tone": "blue"}, {"id": "app1", "type": "box", "x": 250, "y": 118, "w": 206, "h": 44, "label": "프로그램 B", "size": 16, "tone": "blue"}, {"id": "py", "type": "box", "x": 14, "y": 176, "w": 452, "h": 44, "label": "Python은 어느 버전?", "size": 17, "tone": "red", "fill": "hachure"}, {"id": "os", "type": "box", "x": 14, "y": 234, "w": 452, "h": 44, "label": "운영체제 (커널)", "size": 17, "tone": "blue"}, {"id": "hw", "type": "box", "x": 14, "y": 292, "w": 452, "h": 44, "label": "컴퓨터(하드웨어)", "size": 17, "tone": "gray"}], "guess": {"ask": "서로 부딪히지 않게 컴퓨터를 통째로 나눠 주는 방법은?", "choices": ["VM", "더 빠른 CPU", "DNS"], "answer": ["VM"]}}, {"title": "가상 머신", "note": "컴퓨터를 둘인 척 나눴어요. 안 부딪히지만 **운영체제가 두 벌**이라 무겁고 켜는 데 오래 걸려요.", "remove": ["py", "os"], "add": [{"id": "v0", "type": "box", "x": 14, "y": 36, "w": 226, "h": 194, "tone": "blue"}, {"id": "v1", "type": "box", "x": 240, "y": 36, "w": 226, "h": 194, "tone": "blue"}, {"id": "vt0", "type": "text", "x": 26, "y": 54, "label": "VM 1", "tone": "blue", "size": 15}, {"id": "vt1", "type": "text", "x": 252, "y": 54, "label": "VM 2", "tone": "blue", "size": 15}, {"id": "app0", "type": "box", "x": 24, "y": 70, "w": 206, "h": 44, "label": "프로그램 A", "size": 16, "tone": "blue"}, {"id": "app1", "type": "box", "x": 250, "y": 70, "w": 206, "h": 44, "label": "프로그램 B", "size": 16, "tone": "blue"}, {"id": "py0", "type": "box", "x": 24, "y": 122, "w": 206, "h": 44, "label": "Python 3.9", "size": 16, "tone": "blue"}, {"id": "py1", "type": "box", "x": 250, "y": 122, "w": 206, "h": 44, "label": "Python 3.14", "size": 16, "tone": "blue"}, {"id": "os0", "type": "box", "x": 24, "y": 174, "w": 206, "h": 44, "label": "운영체제 (커널)", "size": 16, "tone": "red"}, {"id": "os1", "type": "box", "x": 250, "y": 174, "w": 206, "h": 44, "label": "운영체제 (커널)", "size": 16, "tone": "red"}, {"id": "hv", "type": "box", "x": 14, "y": 238, "w": 452, "h": 44, "label": "하이퍼바이저: 컴퓨터를 나눠 줘요", "size": 17, "tone": "gray"}, {"id": "hw", "type": "box", "x": 14, "y": 292, "w": 452, "h": 44, "label": "컴퓨터(하드웨어)", "size": 17, "tone": "gray"}], "guess": {"ask": "더 가볍게 하려면 무엇을 함께 쓰면 될까요?", "choices": ["운영체제의 커널", "프로그램", "Python"], "answer": ["운영체제의 커널"]}}, {"title": "컨테이너", "note": "**커널은 하나를 함께** 쓰고, 파일과 Python만 따로 가져요. 이 꾸러미가 이미지예요. 어디서 켜도 똑같아요.", "remove": ["os0", "os1", "hv"], "add": [{"id": "v0", "type": "box", "x": 14, "y": 66, "w": 226, "h": 114, "tone": "blue"}, {"id": "v1", "type": "box", "x": 240, "y": 66, "w": 226, "h": 114, "tone": "blue"}, {"id": "vt0", "type": "text", "x": 26, "y": 50, "label": "컨테이너 1", "tone": "blue", "size": 15}, {"id": "vt1", "type": "text", "x": 252, "y": 50, "label": "컨테이너 2", "tone": "blue", "size": 15}, {"id": "app0", "type": "box", "x": 24, "y": 76, "w": 206, "h": 44, "label": "프로그램 A", "size": 16, "tone": "blue"}, {"id": "app1", "type": "box", "x": 250, "y": 76, "w": 206, "h": 44, "label": "프로그램 B", "size": 16, "tone": "blue"}, {"id": "py0", "type": "box", "x": 24, "y": 128, "w": 206, "h": 44, "label": "Python 3.9", "size": 16, "tone": "blue"}, {"id": "py1", "type": "box", "x": 250, "y": 128, "w": 206, "h": 44, "label": "Python 3.14", "size": 16, "tone": "blue"}, {"id": "eng", "type": "box", "x": 14, "y": 186, "w": 452, "h": 40, "label": "컨테이너 엔진 (Docker 등)", "size": 16}, {"id": "os", "type": "box", "x": 14, "y": 238, "w": 452, "h": 44, "label": "운영체제 (커널 하나를 함께)", "size": 17, "tone": "red"}, {"id": "hw", "type": "box", "x": 14, "y": 292, "w": 452, "h": 44, "label": "컴퓨터(하드웨어)", "size": 17, "tone": "gray"}]}, {"title": "서버리스 함수", "note": "이제 내가 주는 건 **코드뿐**이에요. 부를 때 켜지고 쓴 만큼 내요. 대신 오래 달리지 못하고, 쉬다 켜지면 잠깐 늦어요.", "remove": ["v0", "v1", "vt0", "vt1", "py0", "py1", "eng", "os", "hw"], "add": [{"id": "app0", "type": "box", "x": 24, "y": 66, "w": 206, "h": 44, "label": "함수 A", "size": 16, "tone": "blue"}, {"id": "app1", "type": "box", "x": 250, "y": 66, "w": 206, "h": 44, "label": "함수 B", "size": 16, "tone": "blue"}, {"id": "cloud", "type": "box", "x": 14, "y": 150, "w": 452, "h": 186, "tone": "gray"}, {"id": "c1", "type": "text", "x": 145, "y": 186, "label": "클라우드 회사가 맡아요", "size": 18, "tone": "gray"}, {"id": "c2", "type": "text", "x": 132, "y": 222, "label": "실행 환경 · 운영체제 · 컴퓨터", "size": 16, "tone": "gray"}, {"id": "c3", "type": "text", "x": 156, "y": 262, "label": "부를 때 켜고, 쉬면 꺼요", "size": 16, "tone": "red"}]}]}
```
:::

아래로 갈수록 바탕이에요. 파란 칸이 내가 챙기는 부분, 회색 칸이 남이 챙기거나 함께 쓰는 부분이에요. 오른쪽으로 갈수록 파란 칸이 줄어요.

| | VM | 컨테이너 | 서버리스 함수 |
| --- | --- | --- | --- |
| 켜지는 시간 | 운영체제부터 켜요(수십 초~몇 분) | 프로세스만 켜요(1초 안팎) | 쉬다 켜면 잠깐, 그다음은 바로 |
| 내가 챙기는 것 | 운영체제 업데이트까지 | 이미지와 돌릴 곳 | 코드 |
| 안 쓸 때 | 켜 둔 만큼 돈이 나가요 | 돌릴 서버가 켜져 있으면 나가요 | 안 부르면 거의 안 나가요 |
| 격리 | 가장 강해요(커널이 따로) | 커널을 함께 써요 | 회사가 맡아요 |

## 이럴 땐 조심해요

- **컨테이너 안에 저장하면 사라져요.** 컨테이너를 지우고 새로 켜면 처음 이미지로 돌아가요. 남길 것은 DB나 볼륨, 파일 저장소에 둬요.
- **컨테이너는 스스로 되살아나지 않아요.** 여러 대에 나눠 띄우고, 죽으면 다시 켜는 일은 쿠버네티스(Kubernetes)나 ECS 같은 관리 도구가 해요. 컨테이너가 두세 개라면 도구 없이도 충분해요.
- **서버리스는 오래 못 달려요.** Lambda 함수는 한 번에 30분까지이고, 이 한도는 바뀔 수 있어요. 더 긴 일은 나누거나 다른 곳에 맡겨요.
- **서버리스와 DB 연결.** 요청이 몰리면 함수가 수백 개로 늘고, 저마다 DB에 연결해서 연결 수가 바닥나기도 해요. 연결을 모아 주는 중간 부품(connection pooler)을 둬요.
- **늘 바쁘면 서버리스가 더 비쌀 수 있어요.** 쓴 만큼 내는 방식은 드문드문 쓸 때 유리해요. 하루 종일 꽉 차게 돌면 서버를 켜 두는 편이 나을 수 있으니 계산해 봐요.

## 스스로 확인해 봐요

::: check
컨테이너가 VM보다 빨리 켜지는 이유는 무엇일까요?

켤 운영체제가 없어요. 이미 돌고 있는 커널 위에서 격리된 프로세스 하나를 시작할 뿐이에요.
:::

::: check
한 달에 몇 번, 그림을 올릴 때만 크기를 줄이는 일이 있어요. 셋 중 무엇이 어울릴까요?

서버리스 함수예요. 짧게 끝나고 드물게 부르니, 서버를 한 달 내내 켜 둘 까닭이 없어요.
:::
