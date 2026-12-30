---
{
  "title": "직원 부르고 계산하기",
  "titleEn": "Getting the Server, Then the Check",
  "summary": "식당에서 직원과 눈을 맞추고, 더 부탁하고, 계산서를 나눠 내고, 팁을 남기는 영어예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["restaurant","server","tipping","paying"],
  "asOf": "2026-12-30",
  "reviewAfter": "2027-12-30",
  "links": [
    {"to":"english/ordering","kind":"builds_on","reason":"주문이 끝난 다음의 장면이에요. 음식이 나온 뒤에 무엇을 더 부탁하고 어떻게 끝내는지가 여기서 이어져요."},
    {"to":"english/thanks-and-sorry","kind":"related","reason":"직원을 부를 때의 Excuse me와 음식을 돌려보낼 때의 Sorry가 왜 다른 말인지를 그 문서가 나눠 줘요."},
    {"to":"english/making-requests","kind":"applies","reason":"When you get a chance는 부탁에 여유를 얹는 말이에요. 급하지 않다는 걸 먼저 알려서 부탁의 무게를 줄여요."}
  ],
  "sources": [
    {"title":"catch someone's eye: I tried to catch the waiter's eye, so we could order","url":"https://dictionary.cambridge.org/dictionary/english/catch-eye","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"server: a person who serves food in a restaurant","url":"https://www.oxfordlearnersdictionaries.com/definition/english/server","publisher":"Oxford Learner's Dictionaries","kind":"official","accessed":"2026-12-30"},
    {"title":"bill (North American English usually check): Could we have the bill, please?","url":"https://www.oxfordlearnersdictionaries.com/definition/english/bill_1","publisher":"Oxford Learner's Dictionaries","kind":"official","accessed":"2026-12-27"},
    {"title":"split: to divide money in order to share it","url":"https://dictionary.cambridge.org/dictionary/english/split","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"How Much Should You Tip in 2026? A Practical Guide to Tipping","url":"https://www.kiplinger.com/personal-finance/family-savings/a-practical-guide-to-tipping","publisher":"Kiplinger","kind":"article","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

물을 더 마시고 싶어요. 한국이라면 "저기요!" 하고 부르거나 벨을 누르면 돼요. 그런데 미국 식당에는 벨이 없고, 아무도 큰 소리로 부르지 않아요. 손을 번쩍 들고 "Hello!"라고 했더니 옆 테이블이 쳐다봐요.

그럼 다들 어떻게 할까요? **소리 대신 눈**을 써요. 눈이 마주치면 직원이 와요. 그다음에 할 말은 짧아요. 이 순서만 알면 물도, 계산서도 어렵지 않아요.

## 이름부터 알고 가요

- **server**: 음식을 나르는 직원이에요. waiter, waitress 대신 미국에서 두루 쓰는 말이에요. 부르는 말로는 쓰지 않아요.
- **catch someone's eye**: 눈을 맞춰서 알아차리게 하는 거예요.
- **when you get a chance**: '시간 되실 때요'예요. 급하지 않다는 신호예요.
- **check / bill**: 계산서예요. 앞은 미국, 뒤는 영국이에요.
- **tip / gratuity**: 팁이에요. 뒤는 계산서에 적히는 격식 있는 말이에요.

## 한 칸씩 따라가 봐요

민재(지어낸 사람이에요)가 친구와 미국 식당에서 밥을 먹고 있어요. 음식이 나온 뒤부터 나갈 때까지예요.

::: sketch
```json
{"kind": "frames", "caption": "민재의 저녁: 음식이 나온 뒤부터 나갈 때까지", "width": 480, "height": 272, "frames": [{"title": "직원이 먼저 왔어요", "note": "\"How is everything?\" 하고 물으러 왔을 때 **한꺼번에** 부탁해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "살피러 옴", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "부르기", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "먹는 중", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Everything's great, thanks!", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "Could we get more napkins?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "다 좋아요! 냅킨 좀 더 주실래요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "직원이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Of course!” 냅킨을 가져와요.", "tone": "ink", "size": 17}], "guess": {"ask": "물도 필요한데 직원이 가 버렸어요. 다시 지나갈 때 뭐라고 할까요?", "choices": ["Hey, you!", "Waiter!", "Excuse me."], "answer": ["Excuse me."]}}, {"title": "눈이 마주쳤어요", "note": "소리보다 **눈**이 먼저예요. 옆을 지날 때 말해요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "살피러 옴", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "부르기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "먹는 중", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Excuse me.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "저기요. (눈을 맞추고 보통 목소리로)", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "직원이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Hi! What can I get you?”", "tone": "ink", "size": 17}]}, {"title": "급하지 않은 부탁", "note": "**When you get a chance**는 '시간 되실 때요'예요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "살피러 옴", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "부르기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "먹는 중", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "When you get a chance,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "could we get some more water?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "시간 되실 때 물 좀 더 주시겠어요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "직원이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Sure thing.” 물병을 들고 와요.", "tone": "ink", "size": 17}], "guess": {"ask": "접시를 치우려고 해요. 아직 먹는 중이에요.", "choices": ["Yes, I am.", "I'm still working on it.", "I work here."], "answer": ["I'm still working on it."]}}, {"title": "아직 먹어요", "note": "\"Are you done with that?\"에 **Yes**라고 하면 접시를 가져가요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "살피러 옴", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "부르기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "먹는 중", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I'm still working on it, thanks.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "아직 먹고 있어요, 감사해요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "직원이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“No problem.” 접시를 두고 가요.", "tone": "ink", "size": 17}]}, {"title": "계산서와 상자", "note": "미국은 **check**, 영국은 **bill**이에요. 자리에서 계산해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "살피러 옴", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "부르기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "먹는 중", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "계산", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could we get the check, please?", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "And a box for this?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "계산서 주세요. 이건 싸 주시고요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "직원이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Whenever you're ready.” 두고 가요.", "tone": "ink", "size": 17}], "guess": {"ask": "계산서에 팁이 들었는지 모르겠어요. 뭐라고 물을까요?", "choices": ["Is the tip included?", "Tip is service?", "Do I must tip?"], "answer": ["Is the tip included?"]}}, {"title": "팁이 들어 있나요", "note": "계산서에 **gratuity**나 **service charge**가 있으면 이미 든 거예요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "살피러 옴", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "부르기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "먹는 중", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "계산", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Is the tip included?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "팁이 들어 있나요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "직원이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“No, it's not.” 15~20%쯤 적으면 돼요.", "tone": "ink", "size": 17}]}]}
```
:::

직원이 먼저 와서 묻는 순간이 두 번 있었어요. **그때 한꺼번에 부탁하면** 부를 일이 거의 없어요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **server** 서빙하는 직원 | **서**버 [ˈsɝvər] | Our server was so nice. (직원분이 참 친절했어요.) |
| **receipt** 영수증 | 리**싯** [rɪˈsit] | I need a receipt. (영수증이 필요해요.) |
| **separate** 따로인 | **세**퍼럿 [ˈsɛpərɪt] | Separate checks, please. (따로 계산해 주세요.) |
| **napkin** 냅킨 | **냅**킨 [ˈnæpkɪn] | Could we get more napkins? (냅킨 좀 더 주실래요?) |
| **tip** 팁 | **팁** [tɪp] | Is the tip included? (팁이 포함됐어요?) |
| **check** 계산서 | **첵** [tʃɛk] | Could we get the check? (계산서 주실래요?) |
| **excuse me** 저기요 | 익스**큐**즈미 | Excuse me, when you get a chance? (저기요, 시간 되실 때요.) |
| **split the check** 나눠 내다 | 스플릿더**첵** | Can we split the check? (나눠 내도 돼요?) |

## 골라 쓰는 표현

### 부르고 부탁하기

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 저기요 | Excuse me. | 눈을 맞춘 다음, 옆을 지날 때 보통 목소리로 해요 |
| 시간 되실 때 물 좀 더요 | When you get a chance, could we get some more water? | 바쁜 직원에게 가장 고마운 말이에요 |
| 냅킨 좀 더 주세요 | Could we get some extra napkins? | 접시, 소스, 포크에도 똑같아요 |
| 포크를 떨어뜨렸어요 | I dropped my fork. Could I get another one? | 까닭이 먼저, 부탁이 나중이에요 |
| 아직 먹고 있어요 | I'm still working on it. | "Are you done with that?"에 하는 대답이에요 |
| 다 먹었어요. 치워 주셔도 돼요 | I'm all done, thank you. | all이 있어서 부드러워요 |

### 문제가 있을 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 좀 식었어요 | Sorry, this is a little cold. Could you heat it up? | a little이 말을 눌러 줘요 |
| 덜 익은 것 같아요 | I think this is a bit undercooked. | 고기라면 참지 말고 말해요 |
| 음식이 아직 안 나왔어요 | We're still waiting on the pasta. | 따지지 않고 사실만 말해요 |
| 계산이 좀 다른 것 같아요 | I think there's a mistake on the check. | 계산서를 함께 보며 말해요 |

### 계산하기

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 계산서 주세요 | Could we get the check, please? / Could we have the bill, please? | 앞은 미국, 뒤는 영국이에요 |
| 따로 계산할게요 | Can we get separate checks? | 각자 먹은 만큼 내요. 주문할 때 미리 말하면 더 좋아요 |
| 반씩 낼게요 | Can we split it, please? | 똑같이 나눠요 |
| 제가 낼게요 | It's on me. / I've got this. | 친구에게 하는 말이에요 |
| 팁이 들어 있나요? | Is the tip included? | 계산서에 gratuity나 service charge가 보이면 물어요 |
| 남은 것 싸 주세요 | Could I get a box for this? | 음식을 가리키며 말해요 |

## 네이티브 팁

- **"How is everything?"이 기회예요.** 음식이 나오고 몇 분 뒤에 직원이 꼭 물으러 와요. "Great, thanks! Could we get some more water?"처럼 칭찬 한마디에 부탁을 이어요.
- **공중에 글씨를 쓰는 손짓이 '계산서요'예요.** 직원이 멀리 있으면 눈을 맞추고 허공에 서명하듯 손을 움직여요. 소리 내지 않아도 통해요.
- **미국의 앉아서 먹는 식당에서는 팁이 15~20%쯤이에요.** 카드를 돌려받으면 영수증에 Tip과 Total 칸이 비어 있어요. 팁을 적고, 음식값과 더한 돈을 Total에 적고, 서명해요.

## 이럴 땐 조심해요

- ***Hey!*, *Hello!*, *Waiter!* 하고 외치지 않아요.** 손가락을 튕기는 건 더 무례해요. 눈과 "Excuse me"면 돼요.
- **앉은 자리를 맡은 직원이 따로 있어요.** 다른 직원에게 부탁하면 "I'll let your server know"라고 해요. 거절이 아니라 담당자에게 전해 준다는 말이에요.
- **계산대로 걸어가지 않아요.** 미국 식당은 대개 앉은 자리에서 계산해요. 헷갈리면 "Do I pay here or at the counter?"라고 물어요.
- **계산서를 일찍 가져다줘도 나가라는 뜻이 아니에요.** "No rush"나 "Whenever you're ready"가 붙었다면 천천히 있어도 돼요.

::: edge
팁이 두 번 나가는 일을 조심해요. 사람이 많으면 계산서에 **gratuity**나 **service charge**가 이미 들어 있기도 해요. 그럴 때는 더 적지 않아도 돼요. 나라마다 달라서, 미국에서 하던 대로 다른 나라에서 하지는 않아요.
:::

## 스스로 확인해 봐요

영어를 가리고, 상황만 보고 소리 내어 말해 보세요.

::: check
직원이 바빠 보여요. 급하진 않은데 물을 더 마시고 싶어요.

When you get a chance, could we get some more water? 앞의 반이 '안 급해요'를 전해 줘요.
:::

::: check
직원이 접시를 가리키며 "Are you done with that?" 하고 물어요. 아직 먹는 중이에요.

I'm still working on it. *Yes*라고 하면 접시를 가져가요.
:::

::: check
수프가 식어서 나왔어요.

Sorry, this is a little cold. Could you heat it up? 미안하다는 말은 잘못해서가 아니라 말을 부드럽게 여는 거예요.
:::

::: check
안 보고 해 보기: 음식값이 40달러 나왔어요. 팁을 20% 남기려면 Tip과 Total 칸에 무엇을 적을까요? 그리고 계산서를 부탁하는 말부터 소리 내어 해 보세요.

Could we get the check, please? Tip은 8달러, Total은 48달러예요. 10%인 4달러를 먼저 떠올리고 두 배 하면 쉬워요.
:::
