---
{
  "title": "대학교 이야기: 입학, 전과, 휴학, 졸업",
  "titleEn": "Talking About College",
  "summary": "몇 년에 입학했고, 전과했고, 휴학했고, 졸업했어요. 학교 이력을 시간 순서대로 말해요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["school","self-introduction","past"],
  "links": [
    {"to":"english/did-or-have-done","kind":"applies","reason":"입학, 전과, 졸업은 모두 몇 년이라는 때가 붙는 일이라 과거형이에요. 때를 말하면 did라는 규칙을 바로 써 볼 수 있어요."},
    {"to":"english/small-talk","kind":"related","reason":"처음 만난 사람과의 대화에서 전공과 학교는 흔한 화제예요. What did you study?에 답할 말을 여기서 준비해요."},
    {"to":"english/joining-and-leaving","kind":"then","reason":"졸업 다음은 직장 이야기예요. 같은 방식으로 입사부터 이직까지를 해를 붙여 말하면 자기소개 하나가 완성돼요."}
  ],
  "sources": [
    {"title":"major in something","url":"https://dictionary.cambridge.org/dictionary/english/major","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"switch: Jeff decided to switch his major","url":"https://dictionary.cambridge.org/dictionary/english/switch","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"transfer: to move to a different college","url":"https://dictionary.cambridge.org/dictionary/english/transfer","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"graduate","url":"https://dictionary.cambridge.org/dictionary/english/graduate","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"leave of absence","url":"https://dictionary.cambridge.org/dictionary/english/leave-of-absence","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"Class year","url":"https://brand.ncsu.edu/editorial-style/class-year/","publisher":"NC State University","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

"저는 18학번이고, 2학년 때 전과했어요." 자기소개에서 늘 하는 말인데 영어로는 막혀요. *I'm class of 2018*이라고 하면 미국 사람은 **2018년에 졸업**한 줄 알아요. *I transferred*라고 하면 **다른 학교에서 온** 줄 알고요.

한국 학교에만 있는 말을 그대로 옮기면 엉뚱한 이력이 돼요. 대신 **몇 년에 무엇을 했는지**를 과거형으로 하나씩 말하면 돼요.

## 이름부터 알고 가요

- **college / university**: 미국에서는 대학에 다니는 일을 보통 college라고 해요. 학교 이름에는 University가 붙어도요.
- **major**: 전공이에요. 동사로도 써요. "I **majored in** design."
- **switch majors / change my major**: 전과하다예요. **같은 학교** 안에서 전공을 바꿔요.
- **transfer**: 편입하다예요. **다른 학교**로 옮겨요.
- **take a year off**: 1년 쉬다, 휴학하다예요. 서류에서는 a leave of absence예요.

## 한 칸씩 따라가 봐요

하나(지어낸 사람이에요)의 학교 이력을 시간 순서대로 따라가요.

::: sketch
```json
{"kind": "frames", "caption": "하나의 학교 이력", "width": 480, "height": 278, "frames": [{"title": "입학", "note": "해를 말하면 끝이에요. **학번**이라는 말은 없어요.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 300, "y": 54, "x2": 300, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 285, "y": 44, "label": "지금", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "지난 일", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "앞일", "tone": "gray", "size": 15}, {"id": "d1", "type": "circle", "x": 44, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u2", "type": "text", "x": 28.1, "y": 154, "label": "2019", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "started", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I started college in 2019.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "2019년에 입학했어요.", "tone": "ink", "size": 17}], "guess": {"ask": "같은 학교 안에서 전공을 바꿨어요. I ___ majors.", "choices": ["transferred", "switched", "moved"], "answer": ["switched"]}}, {"title": "전과", "note": "**같은 학교** 안이면 switch예요. 학교를 옮겼다면 transfer예요.", "remove": ["d1", "u2"], "add": [{"id": "d3", "type": "circle", "x": 44, "y": 126, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "u4", "type": "text", "x": 28.1, "y": 154, "label": "2019", "tone": "gray", "size": 15}, {"id": "d5", "type": "circle", "x": 104, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u6", "type": "text", "x": 88.1, "y": 154, "label": "2020", "tone": "ink", "size": 15}, {"id": "o7", "type": "text", "x": 58.025, "y": 88, "label": "경영 → 디자인", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "switched", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I switched majors in my second year.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "2학년 때 전과했어요.", "tone": "ink", "size": 17}], "guess": {"ask": "1년 쉬었어요. I ___ a year off.", "choices": ["took", "made", "rested"], "answer": ["took"]}}, {"title": "휴학", "note": "쉰 길이를 **take**와 **off** 사이에 넣어요. a semester도 돼요.", "remove": ["d3", "u4", "d5", "u6", "o7"], "add": [{"id": "d8", "type": "circle", "x": 44, "y": 126, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "u9", "type": "text", "x": 28.1, "y": 154, "label": "2019", "tone": "gray", "size": 15}, {"id": "d10", "type": "circle", "x": 104, "y": 126, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "u11", "type": "text", "x": 88.1, "y": 154, "label": "2020", "tone": "gray", "size": 15}, {"id": "b12", "type": "line", "x": 160, "y": 104, "x2": 212, "y2": 104, "tone": "red", "width": 6}, {"id": "u13", "type": "text", "x": 170.1, "y": 154, "label": "2022", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "took a year off", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I took a year off to travel.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "1년 휴학하고 여행했어요.", "tone": "ink", "size": 17}], "guess": {"ask": "졸업했어요. I graduated ___ college in 2024.", "choices": ["at", "from", "of"], "answer": ["from"]}}, {"title": "졸업", "note": "학교 앞에는 **from**이에요. 그래서 하나는 class of **2024**예요.", "remove": ["d8", "u9", "d10", "u11", "b12", "u13"], "add": [{"id": "d14", "type": "circle", "x": 44, "y": 126, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "u15", "type": "text", "x": 28.1, "y": 154, "label": "2019", "tone": "gray", "size": 15}, {"id": "d16", "type": "circle", "x": 104, "y": 126, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "u17", "type": "text", "x": 88.1, "y": 154, "label": "2020", "tone": "gray", "size": 15}, {"id": "b18", "type": "line", "x": 160, "y": 104, "x2": 212, "y2": 104, "tone": "gray", "width": 6}, {"id": "u19", "type": "text", "x": 170.1, "y": 154, "label": "2022", "tone": "gray", "size": 15}, {"id": "d20", "type": "circle", "x": 262, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u21", "type": "text", "x": 246.1, "y": 154, "label": "2024", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "graduated from", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I graduated from college in 2024.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "2024년에 졸업했어요.", "tone": "ink", "size": 17}], "guess": {"ask": "졸업한 뒤로 지금까지예요. I've ___ a designer since then.", "choices": ["was", "been", "be"], "answer": ["been"]}}, {"title": "그리고 지금", "note": "지금에 닿는 이야기만 **have been**이에요. 앞의 넷은 모두 과거형이에요.", "remove": ["d14", "u15", "d16", "u17", "b18", "u19", "d20", "u21"], "add": [{"id": "d22", "type": "circle", "x": 44, "y": 126, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "u23", "type": "text", "x": 28.1, "y": 154, "label": "2019", "tone": "gray", "size": 15}, {"id": "d24", "type": "circle", "x": 104, "y": 126, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "u25", "type": "text", "x": 88.1, "y": 154, "label": "2020", "tone": "gray", "size": 15}, {"id": "b26", "type": "line", "x": 160, "y": 104, "x2": 212, "y2": 104, "tone": "gray", "width": 6}, {"id": "u27", "type": "text", "x": 170.1, "y": 154, "label": "2022", "tone": "gray", "size": 15}, {"id": "d28", "type": "circle", "x": 262, "y": 126, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "u29", "type": "text", "x": 246.1, "y": 154, "label": "2024", "tone": "gray", "size": 15}, {"id": "a30", "type": "arrow", "x": 262, "y": 92, "x2": 298, "y2": 92, "tone": "red"}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have been", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've been a designer since then.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "그 뒤로 쭉 디자이너예요.", "tone": "ink", "size": 17}]}]}
```
:::

모두 **때가 있는 지난 일**이라 과거형이에요. in 2018, in my second year처럼 때를 붙이면 듣기 쉬워요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **college** 대학 | **칼**리지 [ˈkɑlɪdʒ] | I started college in 2018. (2018년에 입학했어요.) |
| **university** 대학교(학교 이름) | 유너**버**서티 [ˌjunəˈvɝsəti] | I went to a university in Seoul. (서울에 있는 대학교에 다녔어요.) |
| **major** 전공 | **메**이저 [ˈmeɪdʒər] | What was your major? (전공이 뭐였어요?) |
| **switch** 바꾸다 | 스**위**치 [swɪtʃ] | I switched majors. (전과했어요.) |
| **transfer** 편입하다 | 트**랜**스퍼 [ˈtrænsfər] | I transferred from another school. (다른 학교에서 편입했어요.) |
| **semester** 학기 | 서**메**스터 [səˈmɛstər] | I took a semester off. (한 학기 휴학했어요.) |
| **graduate** 졸업하다 | 그**래**주에이트 [ˈɡrædʒəˌweɪt] | When did you graduate? (언제 졸업했어요?) |
| **sophomore** 2학년 | **사**프모어 [ˈsɑfˌmɔr] | I was a sophomore then. (그때 2학년이었어요.) |

## 골라 쓰는 표현

### 들어가고 나오기

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 2018년에 입학했어요 | I started college in 2018. | 가장 편한 말이에요. *entered*는 서류의 말이에요 |
| 저 18학번이에요 | I started in 2018. | 학번이라는 말은 없어요. 해를 말해요 |
| 그 학교에 붙었어요 | I got into my first choice! | 합격의 기쁨이 담겨요 |
| 재수했어요 | I took the entrance exam again the next year. | 제도를 풀어서 말해요 |
| 작년에 졸업했어요 | I graduated from college last year. | from을 빼지 않아요 |
| 2월에 졸업해요 | I'm graduating in February. | 정해진 앞일이에요 |
| 중퇴했어요 | I dropped out. / I left school early. | 뒤가 더 부드러워요 |

### 전공 이야기

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 전공이 뭐예요? | What's your major? / What did you study? | 졸업한 사람에게는 뒤가 좋아요 |
| 컴퓨터공학을 전공했어요 | I majored in computer science. | in을 꼭 넣어요 |
| 경영에서 디자인으로 전과했어요 | I switched my major from business to design. | from 앞의 것 to 뒤의 것 |
| 복수전공했어요 | I double-majored in math and economics. | 부전공은 I minored in … |
| 다른 학교에서 편입했어요 | I transferred from another university. | 전과가 아니에요 |

### 다니는 동안

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 지금 3학년이에요 | I'm a junior. / I'm in my third year. | 뒤는 어느 나라에서나 통해요 |
| 1년 휴학했어요 | I took a year off. | 왜 쉬었는지 한마디 붙이면 좋아요 |
| 복학했어요 | I went back to school. | 나이와 상관없이 써요 |
| 교환학생으로 다녀왔어요 | I studied abroad for a semester. | 한 학기 외국에서 공부했어요 |

## 네이티브 팁

- **학교 이름보다 무엇을 공부했는지를 먼저 물어요.** "Where did you go to school?"과 "What did you study?"가 한 쌍이에요. 어른에게 school은 대학을 뜻할 때가 많아요.
- **1학년부터 4학년까지 이름이 따로 있어요.** 미국에서는 freshman(first-year), sophomore, junior, senior예요. 헷갈리면 "my second year"라고 하면 돼요.
- **전과한 까닭을 한 줄 붙이면 이야기가 돼요.** "I switched to design because I loved drawing."

## 이럴 땐 조심해요

- ***class of 2018*은 졸업한 해예요.** 2018년에 입학해 4년을 다닌다면 class of 2022예요.
- ***I graduated college*보다 *graduated from college*가 안전해요.** 앞도 말할 때 들리지만, 이력서와 메일에는 from을 써요.
- ***My major was changed*가 아니에요.** 내가 바꿨으니 "I changed my major"예요.
- **지금 다닌다면 과거형이 아니에요.** "I'm studying design" 또는 "I'm a design major"예요.

::: edge
같은 대학 안에서도 **단과대를 옮기는 일**을 transfer라고 부르는 학교가 있어요. 그래서 이력서처럼 정확해야 하는 곳에는 "Changed major from Business to Design"처럼 앞뒤 전공을 다 적어요.
:::

## 스스로 확인해 봐요

영어를 가리고, 때부터 정한 다음 말해 보세요.

::: check
"2020년에 입학했고 심리학을 전공했어요."

I started college in 2020 and majored in psychology.
:::

::: check
"2학년 때 전과했어요. 다른 학교에서 온 건 아니에요."

I switched majors in my second year. I didn't transfer from another school.
:::

::: check
"1년 휴학하고 여행했어요. 그다음 해에 복학했어요."

I took a year off and traveled. I went back to school the next year.
:::

::: check
안 보고 해 보기: 내 학교 이야기를 해를 넣어 네 문장으로 말해 보세요. 입학, 전공, 바뀐 일 하나, 졸업이에요.

예를 들어 I started college in 2019. I majored in history. I took a semester off in 2021. I graduated in 2024.
:::
