---
{
  "title": "Reading numbers and versions",
  "summary": "Version 1.26.1, 404, localhost:3000, big numbers, and the names of symbols such as underscore and tilde"
}
---
## Why bother?

In a meeting you want to say that you moved to version 1.26.1. Is it *one point two six point one*, or *one point twenty-six point one*? You type it every day, but you have never said it.

How to read a number depends on **what the number is**. If 1.26 is a decimal, read the digits after the point one at a time. If it is a version, 26 stays in one piece, because it means "the twenty-sixth".

## Names first

- **point**: the dot in a decimal (소수점). People use it for versions as well.
- **dot**: the dot in an address or a file name. It is used for versions, too.
- **major / minor / patch**: the three parts of a version. In 1.26.1 they are 1, 26 and 1.
- **digit**: a single number sign. A six-digit code has six of them (여섯 자리).

## Step by step

Let us read one version number.

::: sketch
```json
{"kind": "frames", "caption": "Saying version 1.26.1 aloud", "width": 480, "height": 216, "frames": [{"title": "three parts", "note": "The dots are not decimal points but **walls**. 1, 26 and 1 are three numbers.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "gray"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "ink", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "version 1.26.1", "tone": "blue", "size": 20}]}, {"title": "the first part", "note": "It goes up with big changes. Simply **one**.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "red"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "red", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "gray"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "ink", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "one ...", "tone": "blue", "size": 20}], "guess": {"ask": "How do you read the 26 in the middle?", "choices": ["two six", "twenty-six", "two point six"], "answer": ["twenty-six"]}}, {"title": "the middle stays whole", "note": "It means the 26th, so **twenty-six**. Do not split it into two six.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "red"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "red", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "one point twenty-six ...", "tone": "blue", "size": 20}]}, {"title": "all the way", "note": "The dots are **point** or **dot**. This is the careful way.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "red"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "red", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "red"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "red", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "red"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "red", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "one point twenty-six point one", "tone": "blue", "size": 20}, {"id": "say2", "type": "text", "x": 40, "y": 196, "label": "one dot twenty-six dot one", "tone": "ink", "size": 17}]}, {"title": "the fast way", "note": "Developers drop the dots, and often the last part as well: **one twenty-six**.", "add": [{"id": "a0", "type": "box", "x": 40, "y": 30, "w": 76, "h": 60, "tone": "red"}, {"id": "at0", "type": "text", "x": 69.0, "y": 71, "label": "1", "tone": "red", "size": 32}, {"id": "ad0", "type": "text", "x": 124, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a1", "type": "box", "x": 144, "y": 30, "w": 110, "h": 60, "tone": "red"}, {"id": "at1", "type": "text", "x": 181.0, "y": 71, "label": "26", "tone": "red", "size": 32}, {"id": "ad1", "type": "text", "x": 262, "y": 86, "label": ".", "tone": "ink", "size": 36}, {"id": "a2", "type": "box", "x": 282, "y": 30, "w": 76, "h": 60, "tone": "gray"}, {"id": "at2", "type": "text", "x": 311.0, "y": 71, "label": "1", "tone": "ink", "size": 32}, {"id": "n0", "type": "text", "x": 48, "y": 114, "label": "major", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 170, "y": 114, "label": "minor", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 292, "y": 114, "label": "patch", "tone": "gray", "size": 16}, {"id": "say", "type": "text", "x": 40, "y": 164, "label": "one twenty-six one", "tone": "blue", "size": 20}, {"id": "say2", "type": "text", "x": 40, "y": 196, "label": "\"We're on one twenty-six.\"", "tone": "ink", "size": 17}], "guess": {"ask": "From 1.9.0, the middle goes up by one. Next?", "choices": ["2.0.0", "1.10.0", "1.91.0"], "answer": ["1.10.0"]}}, {"title": "why it is no decimal", "note": "After 1.9 comes 1.10. As a decimal, 1.10 equals 1.1. As a version it is **the tenth**.", "remove": ["a0", "at0", "ad0", "a1", "at1", "ad1", "a2", "at2", "n0", "n1", "n2", "say2"], "add": [{"id": "b0", "type": "box", "x": 40, "y": 10, "w": 76, "h": 60, "tone": "gray"}, {"id": "bt0", "type": "text", "x": 69.0, "y": 51, "label": "1", "tone": "ink", "size": 32}, {"id": "bd0", "type": "text", "x": 124, "y": 66, "label": ".", "tone": "ink", "size": 36}, {"id": "b1", "type": "box", "x": 144, "y": 10, "w": 76, "h": 60, "tone": "red"}, {"id": "bt1", "type": "text", "x": 173.0, "y": 51, "label": "9", "tone": "red", "size": 32}, {"id": "bd1", "type": "text", "x": 228, "y": 66, "label": ".", "tone": "ink", "size": 36}, {"id": "b2", "type": "box", "x": 248, "y": 10, "w": 76, "h": 60, "tone": "gray"}, {"id": "bt2", "type": "text", "x": 277.0, "y": 51, "label": "0", "tone": "ink", "size": 32}, {"id": "c0", "type": "box", "x": 40, "y": 92, "w": 76, "h": 60, "tone": "gray"}, {"id": "ct0", "type": "text", "x": 69.0, "y": 133, "label": "1", "tone": "ink", "size": 32}, {"id": "cd0", "type": "text", "x": 124, "y": 148, "label": ".", "tone": "ink", "size": 36}, {"id": "c1", "type": "box", "x": 144, "y": 92, "w": 110, "h": 60, "tone": "red"}, {"id": "ct1", "type": "text", "x": 181.0, "y": 133, "label": "10", "tone": "red", "size": 32}, {"id": "cd1", "type": "text", "x": 262, "y": 148, "label": ".", "tone": "ink", "size": 36}, {"id": "c2", "type": "box", "x": 282, "y": 92, "w": 76, "h": 60, "tone": "gray"}, {"id": "ct2", "type": "text", "x": 311.0, "y": 133, "label": "0", "tone": "ink", "size": 32}, {"id": "say", "type": "text", "x": 40, "y": 190, "label": "one point nine, one point ten", "tone": "blue", "size": 20}]}]}
```
:::

There is no official reading. You will hear *point*, *dot*, and the parts simply run together. Follow your team. What is rare is **splitting 26 into two six**.

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **version** (버전) | **VER**-zhuhn [ˈvɝʒən] | Which version are you on? |
| **cache** (캐시) | **KASH** [kæʃ] | Try clearing the cache. |
| **queue** (줄, 큐) | **KYOO** [kju] | The job is in the queue. |
| **height** (높이) | **HYT** [haɪt] | Set the height to 200. |
| **parameter** (매개변수) | puh-**RAM**-uh-der [pəˈræmətər] | It takes one parameter. |
| **schema** (스키마) | **SKEE**-muh [ˈskimə] | The schema has changed. |
| **JSON** (데이터 형식) | **JAY**-sun | It returns JSON. |
| **nginx** (웹 서버) | en-jin-**EKS** | Nginx sits in front. |
| **sudo** (관리자 권한으로 실행) | **SOO**-doo | Run it with sudo. |
| **SQL** (데이터베이스 언어) | **SEE**-kwul / es-kyoo-**EL** | Write it in SQL. |

## Lines to choose from

### Versions and other tech numbers

| Written | Read | Good to know |
|---|---|---|
| version 1.26.1 | one point twenty-six point one / one twenty-six one | Carefully, or fast between developers |
| 1.26 (a decimal) | one point two six | Decimals go digit by digit |
| Python 3.14 | Python three fourteen / three point fourteen | The number pi, 3.14, is *three point one four* |
| v2.0.0-rc.1 | version two, release candidate one | Some just say *R C one* |
| 404, 500 | four oh four / five hundred | HTTP status codes |
| localhost:3000 | localhost three thousand | The colon is silent, or *colon* |
| port 8080 | port eighty eighty | In pairs |
| 192.168.0.1 | one ninety-two dot one sixty-eight dot zero dot one | In IP addresses it is *dot* |
| 200 ms, 512 MB | two hundred milliseconds / five hundred twelve megabytes | Short: *megs* |
| 99.9% | ninety-nine point nine percent | People who run servers say *three nines* |
| 2x faster | two times faster / twice as fast | *Double* works, too |

### Symbols

| Symbol | Read | Where |
|---|---|---|
| @ . | at / dot | Email: hana at example dot com |
| - _ | dash (hyphen) / underscore | In speech *dash* is more common |
| / \ | slash / backslash | Addresses and paths |
| # * | hash (pound) / star (asterisk) | On American phones # is *pound* |
| ( ) [ ] { } | parentheses / brackets / curly braces | One at a time: *open paren, close paren* |
| ~ ` ^ | tilde / backtick / caret | Shells and code |
| & \| ! | ampersand (and) / pipe / exclamation mark | Developers also say *bang* for ! |
| : ; | colon / semicolon | |

### Numbers in daily life

| Written | Read | Good to know |
|---|---|---|
| $3.50 | three fifty / three dollars and fifty cents | In shops, the first |
| 010-1234-5678 | oh one oh, one two three four, five six seven eight | One by one, with breaks |
| Room 1204 | room twelve oh four | In pairs |
| 10,000 and 100,000 (만, 10만) | ten thousand / a hundred thousand | The name changes every three digits |
| 1,000,000 and 100,000,000 (100만, 1억) | a million / a hundred million | That is one unit in Korean (억) |
| 1,000,000,000 (10억) | a billion | A thousand billions is a *trillion* (조) |
| 2/3, 1/4 | two thirds / a quarter | An *s* if the top is more than one |
| 3:0 in a game | three nothing / three zero | In Britain, *three nil* |

## How people really do it

- **The shorter, the more natural.** Inside a team it is "We're on one twenty-six", with no last part and no *version*. The full reading is for releases, where it has to be exact.
- **Letters that must be right get a word.** "B as in boy, D as in dog." Numbers are said twice: "one-five, fifteen".
- **Short forms differ from person to person.** For SQL some say *sequel*, others *S-Q-L*. Follow the person you are talking to.

## Where it breaks

- **After 1.9 may come 1.10, not 2.0.** Each part of a version counts by itself: 1.9.0 → 1.10.0 → 1.11.0. So 1.10 is *one point ten*. Say *one point one*, and people hear 1.1.
- **Not *ten thousands dollars*.** After an exact number, *thousand* and *million* take no *s*. Only a vague amount does: "thousands of people".
- **Do not count in units of ten thousand (만).** Read by the commas. In 10,000 the part before the comma is ten, so it is ten thousand.

::: edge
Do not read a long address or token aloud on a call. One wrong letter, and you start again. "I'll paste it in the chat" is fastest. Passwords and secret keys go neither by voice nor by chat.
:::

## Check yourself

Look only at the numbers and read them aloud.

::: check
You moved to version 1.26.1. Tell the team.

We upgraded to one point twenty-six point one. Shorter: We're on one twenty-six now.
:::

::: check
hana_kim@example.com

hana underscore kim at example dot com.
:::

::: check
12,000,000 users, and sales of 300,000,000 won (1,200만 명, 3억 원)

twelve million users / three hundred million won. With the commas in place, you can see it at once.
:::

::: check
Without looking: find the versions of three tools you use and read them aloud. Then make each as short as you can.

Node 26.3.0, for example, is *Node twenty-six point three point zero*, and in short *Node twenty-six*.
:::
