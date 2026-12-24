---
{
  "title": "문자열·날짜 함수",
  "titleEn": "String · Date Functions (MySQL vs PostgreSQL vs SQLite)",
  "summary": "경로에서 분류를 잘라 내고 시각을 월·시 단위로 바꾸는 함수예요. 이름과 서식 기호가 DB마다 달라요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sql","string","date","mysql","postgresql"],
  "links": [
    {"to":"data-db/group-by-aggregation","kind":"then","reason":"문자열 함수로 잘라 낸 분류나 '2026-11' 같은 월 문자열을 GROUP BY 키로 쓰면 분류별·월별 집계가 돼요."},
    {"to":"python/slicing","kind":"contrasts","reason":"Python 슬라이스는 0번째 글자부터 세고 끝 위치를 받지만, SQL의 SUBSTRING은 1번째부터 세고 길이를 받아서 숫자가 하나씩 어긋나요."},
    {"to":"data-db/null-three-valued-logic","kind":"related","reason":"문자열·날짜 함수는 인자가 NULL이면 대개 NULL을 돌려줘서, 그 뒤의 비교와 GROUP BY에도 NULL의 3값 논리가 그대로 이어져요."}
  ],
  "sources": [
    {"title":"MySQL 8.4 Reference Manual — String Functions and Operators","url":"https://dev.mysql.com/doc/refman/8.4/en/string-functions.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Date and Time Functions","url":"https://dev.mysql.com/doc/refman/8.4/en/date-and-time-functions.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — String Functions (split_part)","url":"https://www.postgresql.org/docs/current/functions-string.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Data Type Formatting Functions (to_char)","url":"https://www.postgresql.org/docs/current/functions-formatting.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — Date And Time Functions","url":"https://www.sqlite.org/lang_datefunc.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"분류별로 열람 수를 세어 줘요." 그런데 표에는 분류 열이 없고 `/account/reset-password` 같은 경로만 있다면요? 경로에서 `account` 부분을 잘라 내야 묶을 수 있어요. 시각 `2026-11-03 14:05:09`도 그대로는 못 묶어요. `2026-11`(월)이나 `14`(시)로 바꿔야 하죠.

이 일을 하는 함수는 **DB마다 이름과 서식 기호가 달라요.** 코딩 테스트는 대개 MySQL이고, 실무는 PostgreSQL이나 SQLite일 수 있어서 차이를 알아 두면 덜 헤매요.

## 이름부터 알고 가요

- **SUBSTRING(s, 시작, 길이)**: 문자열 s의 일부를 잘라요. 시작 위치는 **1부터** 세요. 길이를 빼면 끝까지 잘라요. SQLite에서는 함수 이름이 짧아요(`substr`).
- **SUBSTRING_INDEX(s, 구분자, n)** (MySQL 전용): n이 양수면 왼쪽에서 n번째 구분자 **앞까지**, 음수면 오른쪽에서 n번째 구분자 **뒤부터** 돌려줘요. 문서 예: `SUBSTRING_INDEX('www.mysql.com', '.', 2)` → `'www.mysql'`, `-2`면 `'mysql.com'`.
- **split_part(s, 구분자, n)** (PostgreSQL): 구분자로 나눈 n번째 조각이에요(1부터). n이 음수면 뒤에서 세요.
- **CHAR_LENGTH / LENGTH**: MySQL에서 `CHAR_LENGTH` 함수는 글자 수, `LENGTH` 함수는 **바이트 수**를 세요. 낱말 '계정'은 2글자지만 UTF-8로는 6바이트예요(PostgreSQL 17의 `char_length`·`octet_length` 함수로 2와 6을 확인했어요).
- **서식 지정자(Format Specifier)**: 날짜를 문자열로 바꿀 때 쓰는 기호예요. MySQL `DATE_FORMAT`, PostgreSQL `to_char`, SQLite `strftime` 함수가 서로 다른 기호를 써요.

가위로 종이띠를 자른다고 생각해 보세요. "두 번째 칸부터 일곱 칸"처럼 칸 번호와 길이로 자를 수도 있고, "첫 번째 접힌 선까지"처럼 표시를 기준으로 자를 수도 있어요. 앞쪽이 SUBSTRING, 뒤쪽이 SUBSTRING_INDEX와 split_part예요.

## 한 칸씩 따라가 봐요

경로 `/account/reset-password`에서 분류(`account`)를 꺼내 볼게요. 글자마다 위에 붙은 숫자가 SQL이 세는 위치예요.

::: sketch
```json
{"caption": "경로에서 분류를 잘라 내는 두 가지 방법: 위치와 길이로 자르기, 구분자로 조각 내기", "kind": "frames", "width": 680, "height": 340, "frames": [{"title": "처음", "add": [{"id": "n1", "type": "text", "x": 28, "y": 34, "label": "1", "tone": "mute", "size": 18}, {"id": "n2", "type": "text", "x": 55, "y": 34, "label": "2", "tone": "mute", "size": 18}, {"id": "n3", "type": "text", "x": 82, "y": 34, "label": "3", "tone": "mute", "size": 18}, {"id": "n4", "type": "text", "x": 109, "y": 34, "label": "4", "tone": "mute", "size": 18}, {"id": "n5", "type": "text", "x": 136, "y": 34, "label": "5", "tone": "mute", "size": 18}, {"id": "n6", "type": "text", "x": 163, "y": 34, "label": "6", "tone": "mute", "size": 18}, {"id": "n7", "type": "text", "x": 190, "y": 34, "label": "7", "tone": "mute", "size": 18}, {"id": "n8", "type": "text", "x": 217, "y": 34, "label": "8", "tone": "mute", "size": 18}, {"id": "n9", "type": "text", "x": 244, "y": 34, "label": "9", "tone": "mute", "size": 18}, {"id": "n10", "type": "text", "x": 266, "y": 34, "label": "10", "tone": "mute", "size": 18}, {"id": "n11", "type": "text", "x": 293, "y": 34, "label": "11", "tone": "mute", "size": 18}, {"id": "n12", "type": "text", "x": 320, "y": 34, "label": "12", "tone": "mute", "size": 18}, {"id": "n13", "type": "text", "x": 347, "y": 34, "label": "13", "tone": "mute", "size": 18}, {"id": "n14", "type": "text", "x": 374, "y": 34, "label": "14", "tone": "mute", "size": 18}, {"id": "n15", "type": "text", "x": 401, "y": 34, "label": "15", "tone": "mute", "size": 18}, {"id": "n16", "type": "text", "x": 428, "y": 34, "label": "16", "tone": "mute", "size": 18}, {"id": "n17", "type": "text", "x": 455, "y": 34, "label": "17", "tone": "mute", "size": 18}, {"id": "n18", "type": "text", "x": 482, "y": 34, "label": "18", "tone": "mute", "size": 18}, {"id": "n19", "type": "text", "x": 509, "y": 34, "label": "19", "tone": "mute", "size": 18}, {"id": "n20", "type": "text", "x": 536, "y": 34, "label": "20", "tone": "mute", "size": 18}, {"id": "n21", "type": "text", "x": 563, "y": 34, "label": "21", "tone": "mute", "size": 18}, {"id": "n22", "type": "text", "x": 590, "y": 34, "label": "22", "tone": "mute", "size": 18}, {"id": "n23", "type": "text", "x": 617, "y": 34, "label": "23", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 20, "y": 50, "w": 27, "h": 40, "label": "/", "size": 20}, {"id": "c2", "type": "box", "x": 47, "y": 50, "w": 27, "h": 40, "label": "a", "size": 20}, {"id": "c3", "type": "box", "x": 74, "y": 50, "w": 27, "h": 40, "label": "c", "size": 20}, {"id": "c4", "type": "box", "x": 101, "y": 50, "w": 27, "h": 40, "label": "c", "size": 20}, {"id": "c5", "type": "box", "x": 128, "y": 50, "w": 27, "h": 40, "label": "o", "size": 20}, {"id": "c6", "type": "box", "x": 155, "y": 50, "w": 27, "h": 40, "label": "u", "size": 20}, {"id": "c7", "type": "box", "x": 182, "y": 50, "w": 27, "h": 40, "label": "n", "size": 20}, {"id": "c8", "type": "box", "x": 209, "y": 50, "w": 27, "h": 40, "label": "t", "size": 20}, {"id": "c9", "type": "box", "x": 236, "y": 50, "w": 27, "h": 40, "label": "/", "size": 20}, {"id": "c10", "type": "box", "x": 263, "y": 50, "w": 27, "h": 40, "label": "r", "size": 20}, {"id": "c11", "type": "box", "x": 290, "y": 50, "w": 27, "h": 40, "label": "e", "size": 20}, {"id": "c12", "type": "box", "x": 317, "y": 50, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "c13", "type": "box", "x": 344, "y": 50, "w": 27, "h": 40, "label": "e", "size": 20}, {"id": "c14", "type": "box", "x": 371, "y": 50, "w": 27, "h": 40, "label": "t", "size": 20}, {"id": "c15", "type": "box", "x": 398, "y": 50, "w": 27, "h": 40, "label": "-", "size": 20}, {"id": "c16", "type": "box", "x": 425, "y": 50, "w": 27, "h": 40, "label": "p", "size": 20}, {"id": "c17", "type": "box", "x": 452, "y": 50, "w": 27, "h": 40, "label": "a", "size": 20}, {"id": "c18", "type": "box", "x": 479, "y": 50, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "c19", "type": "box", "x": 506, "y": 50, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "c20", "type": "box", "x": 533, "y": 50, "w": 27, "h": 40, "label": "w", "size": 20}, {"id": "c21", "type": "box", "x": 560, "y": 50, "w": 27, "h": 40, "label": "o", "size": 20}, {"id": "c22", "type": "box", "x": 587, "y": 50, "w": 27, "h": 40, "label": "r", "size": 20}, {"id": "c23", "type": "box", "x": 614, "y": 50, "w": 27, "h": 40, "label": "d", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "경로 = '/account/reset-password'", "size": 20}], "note": "SQL은 글자 위치를 **1부터** 세요. 맨 앞 글자(`/`)가 1번, 그다음 글자(`a`)가 2번이에요.", "guess": {"ask": "SUBSTRING(경로, 2)의 첫 글자는?", "choices": ["/", "a", "c"], "answer": ["a"]}}, {"title": "2번부터", "add": [{"id": "c1", "type": "box", "x": 20, "y": 50, "w": 27, "h": 40, "label": "/", "tone": "gray", "size": 20}, {"id": "m1", "type": "text", "x": 55, "y": 134, "label": "1", "tone": "mute", "size": 18}, {"id": "m2", "type": "text", "x": 82, "y": 134, "label": "2", "tone": "mute", "size": 18}, {"id": "m3", "type": "text", "x": 109, "y": 134, "label": "3", "tone": "mute", "size": 18}, {"id": "m4", "type": "text", "x": 136, "y": 134, "label": "4", "tone": "mute", "size": 18}, {"id": "m5", "type": "text", "x": 163, "y": 134, "label": "5", "tone": "mute", "size": 18}, {"id": "m6", "type": "text", "x": 190, "y": 134, "label": "6", "tone": "mute", "size": 18}, {"id": "m7", "type": "text", "x": 217, "y": 134, "label": "7", "tone": "mute", "size": 18}, {"id": "m8", "type": "text", "x": 244, "y": 134, "label": "8", "tone": "mute", "size": 18}, {"id": "m9", "type": "text", "x": 271, "y": 134, "label": "9", "tone": "mute", "size": 18}, {"id": "m10", "type": "text", "x": 293, "y": 134, "label": "10", "tone": "mute", "size": 18}, {"id": "m11", "type": "text", "x": 320, "y": 134, "label": "11", "tone": "mute", "size": 18}, {"id": "m12", "type": "text", "x": 347, "y": 134, "label": "12", "tone": "mute", "size": 18}, {"id": "m13", "type": "text", "x": 374, "y": 134, "label": "13", "tone": "mute", "size": 18}, {"id": "m14", "type": "text", "x": 401, "y": 134, "label": "14", "tone": "mute", "size": 18}, {"id": "m15", "type": "text", "x": 428, "y": 134, "label": "15", "tone": "mute", "size": 18}, {"id": "m16", "type": "text", "x": 455, "y": 134, "label": "16", "tone": "mute", "size": 18}, {"id": "m17", "type": "text", "x": 482, "y": 134, "label": "17", "tone": "mute", "size": 18}, {"id": "m18", "type": "text", "x": 509, "y": 134, "label": "18", "tone": "mute", "size": 18}, {"id": "m19", "type": "text", "x": 536, "y": 134, "label": "19", "tone": "mute", "size": 18}, {"id": "m20", "type": "text", "x": 563, "y": 134, "label": "20", "tone": "mute", "size": 18}, {"id": "m21", "type": "text", "x": 590, "y": 134, "label": "21", "tone": "mute", "size": 18}, {"id": "m22", "type": "text", "x": 617, "y": 134, "label": "22", "tone": "mute", "size": 18}, {"id": "d1", "type": "box", "x": 47, "y": 150, "w": 27, "h": 40, "label": "a", "size": 20}, {"id": "d2", "type": "box", "x": 74, "y": 150, "w": 27, "h": 40, "label": "c", "size": 20}, {"id": "d3", "type": "box", "x": 101, "y": 150, "w": 27, "h": 40, "label": "c", "size": 20}, {"id": "d4", "type": "box", "x": 128, "y": 150, "w": 27, "h": 40, "label": "o", "size": 20}, {"id": "d5", "type": "box", "x": 155, "y": 150, "w": 27, "h": 40, "label": "u", "size": 20}, {"id": "d6", "type": "box", "x": 182, "y": 150, "w": 27, "h": 40, "label": "n", "size": 20}, {"id": "d7", "type": "box", "x": 209, "y": 150, "w": 27, "h": 40, "label": "t", "size": 20}, {"id": "d8", "type": "box", "x": 236, "y": 150, "w": 27, "h": 40, "label": "/", "size": 20}, {"id": "d9", "type": "box", "x": 263, "y": 150, "w": 27, "h": 40, "label": "r", "size": 20}, {"id": "d10", "type": "box", "x": 290, "y": 150, "w": 27, "h": 40, "label": "e", "size": 20}, {"id": "d11", "type": "box", "x": 317, "y": 150, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "d12", "type": "box", "x": 344, "y": 150, "w": 27, "h": 40, "label": "e", "size": 20}, {"id": "d13", "type": "box", "x": 371, "y": 150, "w": 27, "h": 40, "label": "t", "size": 20}, {"id": "d14", "type": "box", "x": 398, "y": 150, "w": 27, "h": 40, "label": "-", "size": 20}, {"id": "d15", "type": "box", "x": 425, "y": 150, "w": 27, "h": 40, "label": "p", "size": 20}, {"id": "d16", "type": "box", "x": 452, "y": 150, "w": 27, "h": 40, "label": "a", "size": 20}, {"id": "d17", "type": "box", "x": 479, "y": 150, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "d18", "type": "box", "x": 506, "y": 150, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "d19", "type": "box", "x": 533, "y": 150, "w": 27, "h": 40, "label": "w", "size": 20}, {"id": "d20", "type": "box", "x": 560, "y": 150, "w": 27, "h": 40, "label": "o", "size": 20}, {"id": "d21", "type": "box", "x": 587, "y": 150, "w": 27, "h": 40, "label": "r", "size": 20}, {"id": "d22", "type": "box", "x": 614, "y": 150, "w": 27, "h": 40, "label": "d", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "SUBSTRING(경로, 2)", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 'account/reset-password'", "tone": "blue", "size": 22}], "note": "2번부터 끝까지 잘라 맨 앞 글자(`/`)를 버렸어요. 새 문자열은 위치를 **다시 1부터** 세요.", "guess": {"ask": "새 문자열에서 첫 /는 몇 번째일까요?", "choices": ["7", "8", "9"], "answer": ["8"]}}, {"title": "/ 찾기", "add": [{"id": "d8", "type": "box", "x": 236, "y": 150, "w": 27, "h": 40, "label": "/", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "INSTR(새 문자열, '/')", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 8", "tone": "red", "size": 22}], "note": "INSTR 함수가 첫 구분자(`/`)의 위치를 찾아요. **8번**이에요.", "guess": {"ask": "그 앞까지 자르려면 길이를 얼마로 줘야 할까요?", "choices": ["7", "8"], "answer": ["7"]}}, {"title": "앞까지 자르기", "add": [{"id": "d1", "type": "box", "x": 47, "y": 150, "w": 27, "h": 40, "label": "a", "tone": "blue", "size": 20}, {"id": "d2", "type": "box", "x": 74, "y": 150, "w": 27, "h": 40, "label": "c", "tone": "blue", "size": 20}, {"id": "d3", "type": "box", "x": 101, "y": 150, "w": 27, "h": 40, "label": "c", "tone": "blue", "size": 20}, {"id": "d4", "type": "box", "x": 128, "y": 150, "w": 27, "h": 40, "label": "o", "tone": "blue", "size": 20}, {"id": "d5", "type": "box", "x": 155, "y": 150, "w": 27, "h": 40, "label": "u", "tone": "blue", "size": 20}, {"id": "d6", "type": "box", "x": 182, "y": 150, "w": 27, "h": 40, "label": "n", "tone": "blue", "size": 20}, {"id": "d7", "type": "box", "x": 209, "y": 150, "w": 27, "h": 40, "label": "t", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "SUBSTR(새 문자열, 1, 8 − 1)", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 'account'", "tone": "blue", "size": 22}], "note": "1번부터 **7글자**를 자르면 분류(`account`)가 나와요. MySQL에서는 `SUBSTRING_INDEX(…, '/', 1)` 한 번으로 이 두 단계를 해요.", "guess": {"ask": "PostgreSQL split_part(경로, '/', 2)는?", "choices": ["''", "account", "reset-password"], "answer": ["account"]}}, {"title": "split_part", "remove": ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "m12", "m13", "m14", "m15", "m16", "m17", "m18", "m19", "m20", "m21", "m22", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "d10", "d11", "d12", "d13", "d14", "d15", "d16", "d17", "d18", "d19", "d20", "d21", "d22"], "add": [{"id": "c1", "type": "box", "x": 20, "y": 50, "w": 27, "h": 40, "label": "/", "tone": "red", "size": 20}, {"id": "c9", "type": "box", "x": 236, "y": 50, "w": 27, "h": 40, "label": "/", "tone": "red", "size": 20}, {"id": "pt0", "type": "text", "x": 24, "y": 134, "label": "1", "tone": "mute", "size": 18}, {"id": "p0", "type": "box", "x": 20, "y": 150, "w": 23, "h": 40, "label": "''", "size": 20}, {"id": "pt1", "type": "text", "x": 55, "y": 134, "label": "2", "tone": "mute", "size": 18}, {"id": "p1", "type": "box", "x": 51, "y": 150, "w": 185, "h": 40, "label": "account", "tone": "blue", "size": 20}, {"id": "pt2", "type": "text", "x": 267, "y": 134, "label": "3 (−1)", "tone": "mute", "size": 18}, {"id": "p2", "type": "box", "x": 263, "y": 150, "w": 378, "h": 40, "label": "reset-password", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "split_part(경로, '/', 2)", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 'account'", "tone": "blue", "size": 22}], "note": "PostgreSQL은 구분자(`/`)마다 잘라 조각 세 개를 만들어요. 맨 앞 구분자 앞의 **빈 문자열**이 1번 조각이라, 분류는 **2번** 조각이에요.", "guess": {"ask": "split_part(경로, '/', -1)은?", "choices": ["''", "account", "reset-password"], "answer": ["reset-password"]}}, {"title": "뒤에서 1번", "add": [{"id": "p1", "type": "box", "x": 51, "y": 150, "w": 185, "h": 40, "label": "account", "size": 20}, {"id": "p2", "type": "box", "x": 263, "y": 150, "w": 378, "h": 40, "label": "reset-password", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "split_part(경로, '/', -1)", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 'reset-password'", "tone": "blue", "size": 22}], "note": "음수는 **뒤에서** 세요. −1은 마지막 조각, 곧 문서명이에요. MySQL에서는 `SUBSTRING_INDEX(경로, '/', -1)` 식이 같은 값을 내요."}]}
```
:::

빨강은 지금 찾은 표시, 파랑은 잘라 낸 결과예요. 그림 속 값은 sqlite3에서 같은 함수를 돌려 얻었어요.

sqlite3에서는 `substr` 함수와 `instr` 함수(첫 위치 찾기)로 두 번 잘라요. 날짜는 `strftime` 함수로 바꿔요.

```sql
SELECT substr('/account/reset-password', 2)                     AS STEP1,
       instr(substr('/account/reset-password', 2), '/')         AS SLASH_AT,
       substr('/account/reset-password', 2, instr(substr('/account/reset-password', 2), '/') - 1) AS CATEGORY;
SELECT strftime('%Y-%m', '2026-11-03 14:05:09')             AS YM,
       strftime('%H:%M', '2026-11-03 14:05:09')             AS HM,
       strftime('%w', '2026-11-03 14:05:09')                AS DOW,
       julianday('2026-11-10') - julianday('2026-11-03')    AS DAYS;
```

실행 결과 (sqlite3)

```text
STEP1                   SLASH_AT  CATEGORY
----------------------  --------  --------
account/reset-password  8         account
YM       HM     DOW  DAYS
-------  -----  ---  ----
2026-11  14:05  2    7.0
```

PostgreSQL에서는 `split_part` 한 번이면 돼요.

```sql
SELECT split_part('/account/reset-password', '/', 2)          AS category,
       split_part('/account/reset-password', '/', -1)         AS doc_name,
       to_char(TIMESTAMP '2026-11-03 14:05:09', 'YYYY-MM')    AS ym,
       to_char(TIMESTAMP '2026-11-03 14:05:09', 'HH24:MI')    AS hm,
       EXTRACT(DOW FROM TIMESTAMP '2026-11-03 14:05:09')      AS dow,
       DATE '2026-11-10' - DATE '2026-11-03'                   AS days;
```

실행 결과 (PostgreSQL 17)

```text
 category |    doc_name    |   ym    |  hm   | dow | days
----------+----------------+---------+-------+-----+------
 account  | reset-password | 2026-11 | 14:05 |   2 |    7
(1 row)
```

MySQL이라면 `SUBSTRING_INDEX(SUBSTRING(경로, 2), '/', 1)` 식으로 써요. 이 환경에는 MySQL이 없어서, MySQL 식은 공식 문서의 정의를 따라간 거예요.

**서식 기호 비교.** 가장 흔한 실수는 "분"과 "월"을 바꿔 쓰는 거예요.

| 뜻 | MySQL `DATE_FORMAT` | PostgreSQL `to_char` | SQLite `strftime` |
|---|---|---|---|
| 월(01–12) | `%m` | `MM` | `%m` |
| 분(00–59) | `%i` | `MI` | **`%M`** |
| 월 이름 | `%M` | `Month` | 없음 |
| 요일 번호 | `DAYOFWEEK`: 일요일=1 | `EXTRACT(DOW)`: 일요일=0 | `%w`: 일요일=0 |
| 날짜 차이(일) | `DATEDIFF(a, b)` | `a::date - b::date` | `julianday(a) - julianday(b)` |

같은 기호(`%M`)가 MySQL에서는 월 이름, SQLite에서는 분이에요. 2026-11-03은 화요일이라 MySQL의 `DAYOFWEEK` 함수는 문서 규칙대로 3, 위 두 DB는 2예요.

## 이럴 땐 조심해요

**기간 끝을 BETWEEN으로 쓰면 마지막 날이 빠져요.** 끝 값(`'2026-11-30'`)은 그날 0시라서, 30일 오후 기록이 빠지거든요.

```sql
CREATE TABLE L (VIEWED_AT TEXT);
INSERT INTO L VALUES ('2026-10-31 23:59:59'), ('2026-11-01 00:00:00'), ('2026-11-15 12:00:00'), ('2026-11-30 14:22:05');
SELECT (SELECT COUNT(*) FROM L WHERE VIEWED_AT BETWEEN '2026-11-01' AND '2026-11-30')        AS WITH_BETWEEN,
       (SELECT COUNT(*) FROM L WHERE VIEWED_AT >= '2026-11-01' AND VIEWED_AT < '2026-12-01') AS WITH_NEXT_DAY;
```

실행 결과 (sqlite3, PostgreSQL 17에서 열을 TIMESTAMP로 바꿔도 2와 3)

```text
WITH_BETWEEN  WITH_NEXT_DAY
------------  -------------
2             3
```

- 기간은 `>= 시작 AND < 다음 날` 모양으로 써요.
- **SQLite에는 날짜 타입이 없어요.** 문자열을 글자 순서로 비교하니까, `'YYYY-MM-DD HH:MM:SS'` 모양일 때만 시간 순서와 같아요.
- **월만 뽑아 묶으면** 2025년 11월과 2026년 11월이 한 그룹이 돼요. 여러 해에 걸치면 연도와 월을 함께(`'%Y-%m'`) 묶어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**SQL (1부터, 길이)**

```sql
SUBSTRING('abcdef', 2, 3)  -- 'bcd'
```
:::
::: col
**Python (0부터, 끝 위치)**

```python
"abcdef"[1:4]              # 'bcd'
"/account/x".split("/")[1] # 'account'
```
:::
::::

같은 `'bcd'`인데 숫자가 달라요. SQL은 1부터 세고 **길이**를 받고(PostgreSQL 17에서 `bcd` 확인), Python은 0부터 세고 **끝 위치**를 받아요. `split("/")[1]` 조각은 `split_part(…, '/', 2)` 조각과 같아요.

::: fold
**JavaScript를 안다면**

JavaScript도 Python처럼 0부터 세요. `split`의 0번 조각이 빈 문자열인 것도 `split_part` 함수와 같아요. `getDay()` 메서드는 일요일을 0으로 세요.

```javascript
const path = "/account/reset-password";
console.log(path.split("/"));            // 0번 조각은 빈 문자열
console.log(path.split("/")[1], path.slice(1, 8), path.substring(1, 8));
console.log(new Date("2026-11-03T14:05:09").getDay());   // 일요일 = 0
```

실행 결과

```text
[ '', 'account', 'reset-password' ]
account account account
2
```
:::

## 스스로 확인해 봐요

::: check
`/billing/refund-policy`에서 분류와 문서명을 MySQL 함수로 꺼내 보세요.

분류는 `SUBSTRING_INDEX(SUBSTRING(경로, 2), '/', 1)` 식으로 `'billing'` 값을, 문서명은 `SUBSTRING_INDEX(경로, '/', -1)` 식으로 `'refund-policy'` 값을 꺼내요.
:::

::: check
MySQL에서 `DATE_FORMAT(VIEWED_AT, '%Y-%i')` 식으로 월별 집계를 했더니 그룹이 수십 개 나왔어요. 왜일까요?

기호 `%i`의 뜻은 분이에요. 연도와 분(00–59)으로 묶여서 월과 상관없는 그룹이 생겼어요. 월은 `%m` 기호로 써요.
:::

::: check
안 보고 써 보기: 11월 기록만 고르는 조건을 어느 DB에서나 맞게 써 보세요.

`VIEWED_AT >= '2026-11-01' AND VIEWED_AT < '2026-12-01'`. 끝을 다음 달 첫날 미만으로 두면 30일 오후 기록도 들어가요.
:::
