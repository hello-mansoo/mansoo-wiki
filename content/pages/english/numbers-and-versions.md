---
{
  "title": "숫자, 버전, 기호 읽기",
  "titleEn": "Reading Numbers and Versions",
  "summary": "version 1.26.1, 404, localhost:3000, 1억, 밑줄과 물결표까지 소리 내어 읽는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["numbers","versions","symbols","tech"],
  "links": [
    {"to":"english/telling-time","kind":"builds_on","reason":"0을 oh로 읽고 두 자리씩 끊는 습관을 시계에서 먼저 익혔어요. 방 번호와 404에서도 같은 방법이 나와요."},
    {"to":"english/explaining-tech","kind":"applies","reason":"기술 이야기를 말로 하려면 버전과 주소를 막힘 없이 읽어야 해요. 읽는 법을 익히면 설명의 순서에만 집중할 수 있어요."}
  ],
  "sources": [
    {"title":"Semantic Versioning 2.0.0","url":"https://semver.org/","publisher":"semver.org","kind":"official","accessed":"2026-12-30"},
    {"title":"Number","url":"https://dictionary.cambridge.org/grammar/british-grammar/number","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"underscore","url":"https://dictionary.cambridge.org/dictionary/english/underscore","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"billion","url":"https://dictionary.cambridge.org/dictionary/english/billion","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

회의에서 "버전 1.26.1로 올렸어요"라고 말해야 해요. *one point two six point one*일까요, *one point twenty-six point one*일까요? 글로는 매일 쓰는데 소리 내어 읽은 적은 없어서 멈춰요.

읽는 법은 **그 숫자가 무엇인지**를 따라가요. 1.26이 소수면 소수점 뒤를 하나씩 읽고, 버전이면 26을 한 덩어리로 읽어요. 버전의 26은 '스물여섯 번째'라는 뜻이니까요.

## 이름부터 알고 가요

- **point**: 소수점이에요. 버전의 점도 이렇게 읽어요.
- **dot**: 주소와 파일 이름의 점이에요. 버전에서도 써요.
- **major / minor / patch**: 버전의 세 칸이에요. 1.26.1이면 1, 26, 1이에요.
- **digit**: 숫자 한 자리예요. a six-digit code는 여섯 자리 코드예요.

## 한 칸씩 따라가 봐요

버전 번호 하나를 읽어 볼게요.

::: sketch
```json
{"kind": "frames", "caption": "version 1.26.1을 소리 내어 읽기", "width": 480, "height": 216, "frames": [{"title": "칸이 셋이에요", "note": "점은 소수점이 아니라 **칸막이**예요. 1, 26, 1이 저마다 숫자예요.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "gray"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "ink", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "version 1.26.1", "tone": "blue", "size": 20}]}, {"title": "첫 칸", "note": "큰 변화가 있을 때 오르는 칸이에요. 그대로 **one**이에요.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "red"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "red", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "gray"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "ink", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "one ...", "tone": "blue", "size": 20}], "guess": {"ask": "가운데 칸 26은 어떻게 읽을까요?", "choices": ["two six", "twenty-six", "two point six"], "answer": ["twenty-six"]}}, {"title": "가운데 칸은 한 덩어리", "note": "스물여섯 번째라는 뜻이라 **twenty-six**예요. two six로 쪼개지 않아요.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "red"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "red", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "one point twenty-six ...", "tone": "blue", "size": 20}]}, {"title": "끝까지 또박또박", "note": "점은 **point**나 **dot**이에요. 정확해야 할 때 이렇게 읽어요.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "red"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "red", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "red"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "red", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "red"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "red", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "one point twenty-six point one", "tone": "blue", "size": 20}, {"id": "say2", "type": "text", "x": 40, "y": 196, "label": "one dot twenty-six dot one", "tone": "ink", "size": 17}]}, {"title": "빨리 말하면", "note": "개발자끼리는 점을 빼요. 마지막 칸까지 빼고 **one twenty-six**만 하기도 해요.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "red"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "red", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "red"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "red", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "one twenty-six one", "tone": "blue", "size": 20}, {"id": "say2", "type": "text", "x": 40, "y": 196, "label": "\"We're on one twenty-six.\"", "tone": "ink", "size": 17}], "guess": {"ask": "1.9.0에서 가운데 칸이 하나 오르면?", "choices": ["2.0.0", "1.10.0", "1.91.0"], "answer": ["1.10.0"]}}, {"title": "소수와 다른 까닭", "note": "1.9 다음이 1.10이에요. 소수라면 1.10은 1.1과 같지만, 버전에서는 **열 번째**예요.", "remove": ["a0", "at0", "ad0", "a1", "at1", "ad1", "a2", "at2", "n0", "n1", "n2", "say2"], "add": [{"id": "b0", "type": "box", "x": 40, "y": 10, "w": 76, "h": 60, "tone": "gray"}, {"id": "bt0", "type": "text", "x": 69.0, "y": 51, "label": "1", "tone": "ink", "size": 32}, {"id": "bd0", "type": "text", "x": 124, "y": 66, "label": ".", "tone": "ink", "size": 36}, {"id": "b1", "type": "box", "x": 144, "y": 10, "w": 76, "h": 60, "tone": "red"}, {"id": "bt1", "type": "text", "x": 173.0, "y": 51, "label": "9", "tone": "red", "size": 32}, {"id": "bd1", "type": "text", "x": 228, "y": 66, "label": ".", "tone": "ink", "size": 36}, {"id": "b2", "type": "box", "x": 248, "y": 10, "w": 76, "h": 60, "tone": "gray"}, {"id": "bt2", "type": "text", "x": 277.0, "y": 51, "label": "0", "tone": "ink", "size": 32}, {"id": "c0", "type": "box", "x": 40, "y": 92, "w": 76, "h": 60, "tone": "gray"}, {"id": "ct0", "type": "text", "x": 69.0, "y": 133, "label": "1", "tone": "ink", "size": 32}, {"id": "cd0", "type": "text", "x": 124, "y": 148, "label": ".", "tone": "ink", "size": 36}, {"id": "c1", "type": "box", "x": 144, "y": 92, "w": 110, "h": 60, "tone": "red"}, {"id": "ct1", "type": "text", "x": 181.0, "y": 133, "label": "10", "tone": "red", "size": 32}, {"id": "cd1", "type": "text", "x": 262, "y": 148, "label": ".", "tone": "ink", "size": 36}, {"id": "c2", "type": "box", "x": 282, "y": 92, "w": 76, "h": 60, "tone": "gray"}, {"id": "ct2", "type": "text", "x": 311.0, "y": 133, "label": "0", "tone": "ink", "size": 32}, {"id": "say", "type": "text", "x": 40, "y": 190, "label": "one point nine, one point ten", "tone": "blue", "size": 20}]}]}
```
:::

정해진 공식 읽기는 없어요. point, dot, 그냥 붙여 읽기를 모두 들을 수 있어요. 팀에서 쓰는 말을 따라가면 돼요. 다만 **26을 two six로 쪼개는 일**은 드물어요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **version** 버전 | **버**전 [ˈvɝʒən] | Which version are you on? (어느 버전을 써요?) |
| **cache** 캐시 (cash와 같은 소리) | **캐**시 [kæʃ] | Try clearing the cache. (캐시를 지워 봐요.) |
| **queue** 줄, 큐 | **큐** [kju] | The job is in the queue. (작업이 큐에 있어요.) |
| **height** 높이 (헤이트가 아니에요) | **하**이트 [haɪt] | Set the height to 200. (높이를 200으로 해요.) |
| **parameter** 매개변수 | 퍼**래**미터 [pəˈræmətər] | It takes one parameter. (매개변수를 하나 받아요.) |
| **schema** 스키마 | 스**키**마 [ˈskimə] | The schema has changed. (스키마가 바뀌었어요.) |
| **JSON** 데이터 형식 | **제**이슨 | It returns JSON. (JSON을 돌려줘요.) |
| **nginx** 웹 서버 | 엔진**엑**스 | Nginx sits in front. (nginx가 앞에 있어요.) |
| **sudo** 관리자 권한으로 실행 | **수**두 | Run it with sudo. (sudo로 실행해요.) |
| **SQL** 데이터베이스 언어 | **시**퀄, 에스큐**엘** | Write it in SQL. (SQL로 써요.) |

## 골라 쓰는 표현

### 버전과 개발 숫자

| 이렇게 쓰고 | 이렇게 읽어요 | 알아 둘 점 |
|---|---|---|
| version 1.26.1 | one point twenty-six point one / one twenty-six one | 앞은 또박또박, 뒤는 개발자끼리 빠르게 |
| 1.26 (소수) | one point two six | 소수는 뒤를 하나씩 읽어요 |
| Python 3.14 | Python three fourteen / three point fourteen | 원주율 3.14는 three point one four예요 |
| v2.0.0-rc.1 | version two, release candidate one | rc는 R C라고도 읽어요 |
| 404, 500 | four oh four / five hundred | HTTP 상태 코드예요 |
| localhost:3000 | localhost three thousand | 쌍점은 안 읽거나 colon이에요 |
| port 8080 | port eighty eighty | 두 자리씩 끊어요 |
| 192.168.0.1 | one ninety-two dot one sixty-eight dot zero dot one | IP 주소는 dot이에요 |
| 200 ms, 512 MB | two hundred milliseconds / five hundred twelve megabytes | megs라고 줄여 말하기도 해요 |
| 99.9% | ninety-nine point nine percent | 운영 쪽에서는 three nines라고도 해요 |
| 2x faster | two times faster / twice as fast | '두 배'는 double도 좋아요 |

### 기호

| 기호 | 이렇게 읽어요 | 어디서 만나요? |
|---|---|---|
| @ . | at / dot | 메일 주소. hana at example dot com |
| - _ | dash (hyphen) / underscore | 앞은 말할 때 dash가 더 흔해요 |
| / \ | slash / backslash | 주소와 경로 |
| # * | hash (pound) / star (asterisk) | 미국 전화에서는 #이 pound예요 |
| ( ) [ ] { } | parentheses / brackets / curly braces | 하나씩은 open paren, close paren |
| ~ ` ^ | tilde / backtick / caret | 셸과 코드에서 나와요 |
| & \| ! | ampersand (and) / pipe / exclamation mark | !는 개발자끼리 bang이라고도 해요 |
| : ; | colon / semicolon | |

### 생활 속 숫자

| 이렇게 쓰고 | 이렇게 읽어요 | 알아 둘 점 |
|---|---|---|
| $3.50 | three fifty / three dollars and fifty cents | 가게에서는 앞의 말이에요 |
| 010-1234-5678 | oh one oh, one two three four, five six seven eight | 하나씩 읽고 끊어요 |
| Room 1204 | room twelve oh four | 두 자리씩이에요 |
| 1만, 10만 | ten thousand / a hundred thousand | 영어는 세 자리마다 이름이 바뀌어요 |
| 100만, 1억 | a million / a hundred million | 1억은 백 개의 백만이에요 |
| 10억, 1조 | a billion / a trillion | 1 billion = 10억이에요 |
| 2/3, 1/4 | two thirds / a quarter | 위가 둘 이상이면 s가 붙어요 |
| 3:0 (경기) | three nothing / three zero | 영국에서는 three nil이에요 |

## 네이티브 팁

- **짧아질수록 자연스러워요.** 팀 안에서는 "We're on one twenty-six"처럼 마지막 칸도, version이라는 말도 빼요. 정확해야 하는 배포 이야기에서만 끝까지 읽어요.
- **틀리면 안 되는 문자는 낱말로 확인해요.** "B as in boy, D as in dog." 숫자는 "one-five, fifteen"처럼 두 번 말해요.
- **약어는 사람마다 달라요.** SQL은 sequel이라고도, S-Q-L이라고도 해요. 상대가 하는 대로 따라가면 돼요.

## 이럴 땐 조심해요

- **1.9 다음은 2.0이 아니라 1.10일 수 있어요.** 버전 규칙에서는 칸마다 따로 세요. 1.9.0 → 1.10.0 → 1.11.0이에요. 그래서 1.10은 one point ten이에요. *one point one*이라고 읽으면 1.1로 들려요.
- ***ten thousands dollars*가 아니에요.** 정확한 수 뒤의 thousand, million에는 s가 없어요. "thousands of people"처럼 막연할 때만 붙어요.
- **1만 달러를 *one man dollars*라고 하면 못 알아들어요.** 쉼표를 보고 읽어요. 10,000의 쉼표 앞이 ten이니 ten thousand예요.

::: edge
영상 회의로 긴 주소나 토큰을 불러 주지 않아요. 한 글자만 틀려도 다시 해야 해요. "I'll paste it in the chat"이 가장 빨라요. 비밀번호나 비밀 키는 소리로도, 채팅으로도 보내지 않아요.
:::

## 스스로 확인해 봐요

숫자만 보고 소리 내어 읽어 보세요.

::: check
"버전 1.26.1로 올렸어요."

We upgraded to one point twenty-six point one. 짧게는 We're on one twenty-six now.
:::

::: check
hana_kim@example.com

hana underscore kim at example dot com. _는 underscore, @는 at이에요.
:::

::: check
사용자 1,200만 명, 매출 3억 원

twelve million users / three hundred million won. 쉼표를 찍어 보면 12,000,000과 300,000,000이라 바로 보여요.
:::

::: check
안 보고 해 보기: 지금 쓰는 도구 세 개의 버전을 찾아 소리 내어 읽어 보세요. 그다음 가장 짧게 줄여 말해 보세요.

예를 들어 Node 26.3.0은 Node twenty-six point three point zero, 짧게는 Node twenty-six예요.
:::
