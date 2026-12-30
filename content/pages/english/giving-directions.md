---
{
  "title": "길과 지하철 알려 주기",
  "titleEn": "Giving Directions",
  "summary": "길을 묻는 사람에게 노선, 갈아타는 곳, 출구, 걷는 길을 차례로 알려 주는 영어예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["directions","subway","walking","helping"],
  "links": [
    {"to":"english/bus-and-subway","kind":"contrasts","reason":"거기서는 내가 묻고 타는 쪽이고 여기서는 내가 알려 주는 쪽이에요. transfer와 get off를 양쪽에서 써 보면 말이 더 빨리 붙어요."},
    {"to":"english/asking-questions","kind":"builds_on","reason":"길을 묻는 사람의 질문은 거의 정해져 있어요. 어떤 모양으로 물어 오는지 알면 무엇을 답해야 하는지 바로 들려요."},
    {"to":"english/buying-time","kind":"related","reason":"상대가 찾는 곳 이름을 못 알아들었을 때는 아는 척하지 않고 그 부분만 다시 물어요. 그때 쓰는 말이 그 문서에 있어요."}
  ],
  "sources": [
    {"title":"you can't miss it: it is easy to find","url":"https://dictionary.cambridge.org/dictionary/english/you-can-t-miss-it","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"block: the distance along a street","url":"https://dictionary.cambridge.org/dictionary/english/block","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

지하철역에서 지도를 든 사람이 물어요. "Excuse me, how do I get to the museum?" 길은 훤히 아는데 입에서는 *This way, and... that way*만 나와요.

한국어로 떠올린 긴 설명을 한 문장으로 옮기려고 해서 그래요. 길 안내는 **짧은 명령문을 순서대로 놓는 일**이에요. "Take Line 2." "Get off at Central." 부탁할 때는 조심하던 명령문이 여기서는 가장 친절한 말이 돼요. 상대를 시키는 게 아니라 상대에게 필요한 단계를 알려 주는 거니까요.

## 이름부터 알고 가요

- **take**: 노선, 버스, 출구, 길을 '타다, 고르다'예요. "Take Line 2", "Take Exit 3"처럼 다 돼요.
- **toward …**: '… 방면'이에요. 지하철에서 방향을 알려 줄 때 써요.
- **transfer / change**: 갈아타다예요. 앞은 미국, 뒤는 영국에서 더 자주 들려요.
- **block**: 길과 길 사이의 한 칸이에요. 북미 도시에서는 거리를 block으로 세요.
- **landmark**: 눈에 잘 띄어서 길잡이가 되는 건물이에요.

## 한 칸씩 따라가 봐요

지호(지어낸 사람이에요)가 역에서 헤매는 여행자를 만났어요. 박물관까지 가는 길을 한 마디에 하나씩 알려 줘요.

::: sketch
```json
{"kind": "frames", "caption": "박물관까지: 여행자에게 한 마디에 하나씩 알려 주기", "width": 480, "height": 272, "frames": [{"title": "먼저 다가가기", "note": "여행자가 \"The museum\"이라고 답했어요. **looking for**는 '찾고 있는'이에요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "말 걸기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "타기", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "갈아타기", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "걷기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Are you looking for something?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "뭐 찾으세요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "여행자가 이제 아는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "도와줄 사람이 생겼어요.", "tone": "ink", "size": 17}], "guess": {"ask": "2호선을 타라고 알려 줄 때는?", "choices": ["Go to Line 2.", "Take Line 2.", "Ride on Line 2 please."], "answer": ["Take Line 2."]}}, {"title": "무엇을 탈까", "note": "**take**는 '타다, 고르다'예요. **toward** 뒤에 방면을 붙여요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "말 걸기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "타기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "갈아타기", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "걷기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Take Line 2 toward City Hall.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "It's this platform.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "시청 방면 2호선이요. 이 승강장이에요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "여행자가 이제 아는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "노선과 방향을 알아요.", "tone": "ink", "size": 17}]}, {"title": "어디서 내릴까", "note": "내릴 역을 말하고 정거장 수를 붙이면 세면서 갈 수 있어요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "말 걸기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "갈아타기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "걷기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Get off at Central. It's four stops.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "중앙역에서 내리세요. 네 정거장이에요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "여행자가 이제 아는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "몇 정거장인지 세며 갈 수 있어요.", "tone": "ink", "size": 17}], "guess": {"ask": "'4호선으로 갈아타세요'는?", "choices": ["transfer to Line 4", "exchange to Line 4", "go up Line 4"], "answer": ["transfer to Line 4"]}}, {"title": "갈아타기", "note": "갈아타기는 **transfer**예요. 영국에서는 **change**라고 해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "말 걸기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "갈아타기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "걷기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Then transfer to Line 4.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "그다음 4호선으로 갈아타세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "여행자가 이제 아는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "어디서 무엇으로 바꾸는지 알아요.", "tone": "ink", "size": 17}]}, {"title": "나가서 걷기", "note": "출구도 **take**예요. **block**은 길과 길 사이 한 칸이에요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "말 걸기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "갈아타기", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "걷기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Take Exit 3 and go straight", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "for two blocks.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "3번 출구로 나가서 두 블록 쭉 가세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "여행자가 이제 아는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "나가는 곳과 걷는 거리를 알아요.", "tone": "ink", "size": 17}], "guess": {"ask": "'왼쪽에 있어요'는?", "choices": ["It's in your left.", "It's on your left.", "It's left you."], "answer": ["It's on your left."]}}, {"title": "도착", "note": "**on your left**, 상대가 걸어가는 쪽에서 본 왼쪽이에요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "말 걸기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "갈아타기", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "걷기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It's on your left.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "You can't miss it.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "왼쪽에 있어요. 금방 보여요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "여행자가 이제 아는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "끝까지 혼자 갈 수 있어요.", "tone": "ink", "size": 17}]}]}
```
:::

순서를 보세요. **무엇을 타고 → 어디서 내리고 → 어디로 나가서 → 어느 쪽인지**예요. 여행자가 겪을 순서 그대로라서, 듣는 사람은 외우지 않고 따라갈 수 있어요.

길 낱말을 지도에서 하나씩 짚어 봐요.

::: sketch
```json
{"kind": "frames", "caption": "지도에서 익히는 길 낱말", "width": 480, "height": 308, "frames": [{"title": "intersection", "note": "길 둘이 만나는 곳이에요. 신호등이 있으면 **at the light**라고도 해요.", "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "ix", "type": "box", "x": 130, "y": 96, "w": 56, "h": 48, "tone": "red", "fill": "hachure"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "gray", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "gray", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "gray", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "gray", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "gray", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "gray"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "gray"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "intersection", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "Turn left at the intersection.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 220, "y": 260, "label": "교차로", "tone": "ink", "size": 18}]}, {"title": "crosswalk", "note": "**cross**(건너다)와 walk가 붙었어요.", "remove": ["ix"], "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "red", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "red", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "red", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "red", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "red", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "gray"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "gray"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "crosswalk", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "Use the crosswalk.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 220, "y": 260, "label": "횡단보도", "tone": "ink", "size": 18}], "guess": {"ask": "교차로에서 다음 교차로까지를 뭐라고 할까요?", "choices": ["block", "line", "road"], "answer": ["block"]}}, {"title": "block", "note": "교차로에서 다음 교차로까지가 **한 블록**이에요.", "remove": ["z0", "z1", "z2", "z3", "z4"], "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "gray"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "gray"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "one", "type": "arrow", "x": 190, "y": 120, "x2": 404, "y2": 120, "tone": "red"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "block", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "Go straight for one block.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 220, "y": 260, "label": "블록", "tone": "ink", "size": 18}]}, {"title": "on the corner", "note": "길 둘에 닿아 있어서 **on**이에요.", "remove": ["one"], "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "gray", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "gray", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "gray", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "gray", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "gray", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "red"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "gray"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "on the corner", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "The bank is on the corner.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 220, "y": 260, "label": "길모퉁이에", "tone": "ink", "size": 18}], "guess": {"ask": "은행과 카페가 길을 두고 마주 봐요. The cafe is ___ the bank.", "choices": ["next to", "across from", "behind"], "answer": ["across from"]}}, {"title": "across from", "note": "길을 **건너서** 마주 보는 자리예요.", "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "gray", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "gray", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "gray", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "gray", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "gray", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "red"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "red"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "gray"}, {"id": "over", "type": "arrow", "x": 234, "y": 92, "x2": 234, "y2": 150, "tone": "red"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "across from", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "The cafe is across from the bank.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 220, "y": 260, "label": "맞은편에", "tone": "ink", "size": 18}]}, {"title": "next to", "note": "사이에 아무것도 없어요. 둘 사이면 **between**이에요.", "remove": ["over"], "add": [{"id": "h1", "type": "line", "x": 16, "y": 96, "x2": 464, "y2": 96, "tone": "ink"}, {"id": "h2", "type": "line", "x": 16, "y": 144, "x2": 464, "y2": 144, "tone": "ink"}, {"id": "v1", "type": "line", "x": 130, "y": 16, "x2": 130, "y2": 226, "tone": "ink"}, {"id": "v2", "type": "line", "x": 186, "y": 16, "x2": 186, "y2": 226, "tone": "ink"}, {"id": "v3", "type": "line", "x": 408, "y": 16, "x2": 408, "y2": 226, "tone": "ink"}, {"id": "v4", "type": "line", "x": 452, "y": 16, "x2": 452, "y2": 226, "tone": "ink"}, {"id": "z0", "type": "line", "x": 194, "y": 100, "x2": 214, "y2": 100, "tone": "gray", "width": 4}, {"id": "z1", "type": "line", "x": 194, "y": 110, "x2": 214, "y2": 110, "tone": "gray", "width": 4}, {"id": "z2", "type": "line", "x": 194, "y": 120, "x2": 214, "y2": 120, "tone": "gray", "width": 4}, {"id": "z3", "type": "line", "x": 194, "y": 130, "x2": 214, "y2": 130, "tone": "gray", "width": 4}, {"id": "z4", "type": "line", "x": 194, "y": 140, "x2": 214, "y2": 140, "tone": "gray", "width": 4}, {"id": "bank", "type": "box", "x": 196, "y": 30, "w": 76, "h": 56, "label": "bank", "size": 16, "tone": "gray"}, {"id": "cafe", "type": "box", "x": 196, "y": 156, "w": 76, "h": 56, "label": "cafe", "size": 16, "tone": "red"}, {"id": "gym", "type": "box", "x": 282, "y": 156, "w": 76, "h": 56, "label": "gym", "size": 16, "tone": "red"}, {"id": "name", "type": "text", "x": 16, "y": 262, "label": "next to", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 16, "y": 294, "label": "The gym is next to the cafe.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 220, "y": 260, "label": "바로 옆에", "tone": "ink", "size": 18}]}]}
```
:::

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **direction** 방향 (길 안내는 directions) | 디**렉**션 [dəˈrɛkʃən] | Could you give me directions? (길 좀 알려 주실래요?) |
| **straight** 똑바로 | 스트**레**이트 [streɪt] | Go straight for two blocks. (두 블록 직진하세요.) |
| **intersection** 교차로 | 인터**섹**션 [ˌɪntərˈsɛkʃən] | Turn left at the intersection. (교차로에서 왼쪽이에요.) |
| **crosswalk** 횡단보도 | **크로**스워크 [ˈkrɔsˌwɔk] | Use the crosswalk. (횡단보도로 건너세요.) |
| **entrance** 입구 | **엔**트런스 [ˈɛntrəns] | The entrance is around the back. (입구는 뒤쪽이에요.) |
| **opposite** 맞은편 | **아**퍼짓 [ˈɑpəzət] | It's opposite the bank. (은행 맞은편이에요.) |
| **turn left at** …에서 왼쪽으로 | 턴**레**프탯 | Turn left at the bank. (은행에서 왼쪽이에요.) |
| **you can't miss it** 바로 보여요 | 유**캔**미싯 | It's huge. You can't miss it. (아주 커요. 바로 보여요.) |

## 골라 쓰는 표현

### 말을 걸고, 지하철을 알려 줄 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 도와드릴까요? | Do you need any help? / Are you looking for something? | 뒤는 지도를 보며 두리번거리는 사람에게 좋아요 |
| 2호선 시청 방면 타세요 | Take Line 2 toward City Hall. | 노선 다음에 방향을 붙여요 |
| 네 정거장이에요 | It's four stops from here. | from here가 '여기서부터'예요 |
| 중앙역에서 갈아타세요 | Transfer at Central to Line 4. | 어디서가 먼저, 무엇으로가 나중이에요 |
| 반대쪽 승강장이에요 | It's the platform on the other side. | 손으로 함께 가리켜요 |
| 버스가 더 빨라요 | The bus is actually faster. | actually가 '사실은'을 부드럽게 얹어요 |

### 걷는 길을 알려 줄 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 3번 출구로 나가세요 | Take Exit 3. | go out보다 짧고 분명해요 |
| 두 블록 쭉 가세요 | Go straight for two blocks. | keep going이라고 하면 '계속 가세요'예요 |
| 은행에서 왼쪽으로 도세요 | Turn left at the bank. | 꺾는 곳은 at으로 말해요 |
| 오른쪽에 있어요 | It's on your right. | your를 넣어서 상대 쪽에서 본 방향임을 알려요 |
| 편의점 바로 옆이에요 | It's right next to the convenience store. | right는 여기서 '바로'예요 |
| 걸어서 10분쯤이에요 | It's about a ten-minute walk. | minute에 s가 붙지 않아요 |

### 잘 모르거나 같이 갈 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 저도 여기 사람이 아니라서요 | Sorry, I'm not from around here. | 모른다고만 하는 것보다 따뜻해요 |
| 지도로 찾아볼게요 | Let me look it up for you. | 휴대폰을 꺼내면서 말해요 |
| 저도 그쪽으로 가요 | I'm heading that way. I'll walk with you. | 부담을 덜어 주는 말이에요 |

## 네이티브 팁

- **거리보다 시간으로 말해요.** "500 meters"보다 "It's about a five-minute walk"가 바로 와닿아요. 미국에서는 미터가 낯선 사람도 많아요.
- **마지막에 "You can't miss it"을 붙여요.** '못 찾을 수가 없어요', 곧 '금방 보여요'라는 말이에요. 찾기 어려운 곳이라면 거짓말이 되니 빼요.
- **지나쳤을 때를 알려 주면 고수예요.** "If you see the river, you've gone too far." '강이 보이면 지나친 거예요'예요. 원어민이 길을 알려 줄 때 자주 덧붙이는 말이에요.

## 이럴 땐 조심해요

- ***Go to straight*가 아니에요.** straight는 장소가 아니라서 to가 없어요. "Go straight"예요.
- ***right*가 두 번 나오면 헷갈려요.** "Turn right, right at the corner"는 듣는 사람이 멈칫해요. "Turn right just at the corner"처럼 하나를 바꿔요.
- ***You should take Line 2*는 충고처럼 들려요.** 틀린 말은 아니지만, 길 안내에는 "Take Line 2"나 "You can take Line 2"가 편안해요.
- **한 번에 세 단계까지만 말해요.** 더 길면 앞을 잊어요. "And then you can ask again there"로 끊어도 괜찮아요.

::: edge
확실하지 않으면 그렇다고 말해요. "I think it's Exit 3, but please double-check." 틀린 길을 자신 있게 알려 주는 것보다 훨씬 친절해요. 노선도를 함께 보며 손가락으로 짚어 주면 말이 막혀도 전해져요.
:::

## 스스로 확인해 봐요

영어를 가리고, 상황만 보고 소리 내어 말해 보세요.

::: check
"2호선 시청 방면 타시고, 네 정거장 가서 내리세요."

Take Line 2 toward City Hall and get off after four stops. 역 이름을 알면 get off at Central이 더 쉬워요.
:::

::: check
"3번 출구로 나가서 쭉 가시면 왼쪽에 있어요."

Take Exit 3, go straight, and it's on your left. 세 단계가 순서대로 놓였어요.
:::

::: check
누가 길을 묻는데 나도 여행 중이에요.

Sorry, I'm not from around here. 도와주고 싶으면 Let me look it up for you를 이어요.
:::

::: check
안 보고 해 보기: 집이나 회사에서 가장 가까운 역부터 건물 앞까지 영어로 안내해 보세요. 출구, 걷는 길, 눈에 띄는 건물, 어느 쪽인지, 네 가지를 넣어요.

예를 들어 Take Exit 5. Go straight for about five minutes. You'll see a big bookstore. It's right next to it, on your right. You can't miss it. 이런 모양이면 충분해요.
:::
