---
{
  "title": "DB와 DBMS",
  "titleEn": "Database · Database Management System (DBMS)",
  "summary": "여러 프로그램이 같은 데이터를 동시에, 안전하게, 빨리 쓰도록 맡아 주는 프로그램이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["database","dbms","sql"],
  "links": [
    {"to":"data-db/relational-model","kind":"then","reason":"대부분의 DBMS는 데이터를 표(관계)로 저장하고, 질의를 그 표에 대한 연산으로 정해요. DBMS가 무엇을 맡는지 봤다면 다음은 무엇을 어떤 모양으로 저장하느냐예요."},
    {"to":"data-db/transactions-acid","kind":"then","reason":"파일에서 깨진 '읽고-더하고-쓰기'를 DBMS는 트랜잭션으로 묶어서, 전부 반영되거나 전부 취소되게 해요."},
    {"to":"data-db/explain","kind":"then","reason":"DBMS 안의 플래너가 같은 질의를 어떤 순서와 방법으로 실행할지 고르고, 그 선택을 보여 주는 게 실행 계획이에요."},
    {"to":"cs/race-condition-lock","kind":"related","reason":"두 프로그램이 같은 값을 읽은 뒤 각자 써서 하나가 사라지는 건 스레드의 경쟁 조건과 같은 모양이에요. DBMS도 결국 락이나 버전 관리로 그 틈을 막아요."},
    {"to":"data-db/nosql-types","kind":"contrasts","reason":"관계형 DBMS는 표·SQL·트랜잭션을 기본으로 주고, NoSQL은 그중 일부를 덜어 내는 대신 분산과 유연한 구조를 얻어요."}
  ],
  "sources": [
    {"title":"Database System Concepts, 7th ed., Ch. 1 Introduction","publisher":"McGraw-Hill (Silberschatz, Korth, Sudarshan)","kind":"book","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — The Path of a Query","url":"https://www.postgresql.org/docs/current/query-path.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"Appropriate Uses For SQLite","url":"https://www.sqlite.org/whentouse.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — File Locking And Concurrency In SQLite Version 3","url":"https://www.sqlite.org/lockingv3.html","publisher":"SQLite","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

조회수를 두 번 올렸는데 왜 1일까요? 데이터를 그냥 파일에 적어도 처음엔 잘 돼요. 문제는 세 가지 일이 겹칠 때 생겨요.

1. **여러 프로그램이 동시에 써요.** 두 요청이 같은 숫자를 읽고 각자 1을 더해 쓰면 하나가 사라져요.
2. **중간에 꺼져요.** 계좌 A에서 돈을 뺀 직후 전원이 나가면, B에는 안 들어간 채로 남아요.
3. **원하는 것만 빨리 찾아야 해요.** 기록이 1억 줄이면 매번 처음부터 읽을 수 없어요.

이걸 프로그램마다 직접 만들면 매번 어딘가 틀려요. 그래서 이 일을 한곳에 맡기는 프로그램을 따로 둬요. 그게 DBMS예요.

## 이름부터 알고 가요

- **데이터베이스(Database, DB)**: 한 목적을 위해 모아 둔, 서로 이어진 데이터의 모음이에요.
- **DBMS(Database Management System, 데이터베이스 관리 시스템)**: 데이터베이스를 저장·조회·변경하고, 동시 접근과 장애 복구를 맡는 프로그램이에요. PostgreSQL, MySQL, SQLite가 예예요. 일상에서는 DBMS도 그냥 "DB"라고 불러요.
- **스키마(Schema)**: 어떤 표에 어떤 열이 어떤 타입으로 있는지 적은 설계도예요.
- **질의(Query)**: DBMS에 보내는 요청이에요. 관계형 DBMS에서는 SQL(Structured Query Language)로 써요.
- **트랜잭션(Transaction)**: 여러 변경을 "전부 되거나 전부 안 되는" 한 단위로 묶은 거예요.
- **서버형과 내장형(Embedded)**: PostgreSQL·MySQL은 따로 떠 있는 서버 프로세스에 네트워크로 접속해요. SQLite는 서버 없이 프로그램 안에 라이브러리로 들어가 파일 하나를 직접 다뤄요.

도서관 사서를 떠올려 보세요. 사람들이 서가에 직접 들어가 책을 꽂고 빼면 금방 엉망이 되죠. 사서 한 명이 요청을 받아 차례를 정하고, 대출 장부를 먼저 적고, 색인으로 책을 찾아 주면 질서가 생겨요. DBMS가 그 사서예요.

## 한 칸씩 따라가 봐요

조회수 하나만 저장해요. 파일 `count.json`에는 `{"views": 0}`이 있고, DB 표 `counter`에는 `views = 0`인 행 하나가 있어요. 요청 A와 B가 거의 동시에 들어와 각각 조회수를 1 올리려 해요. 기대하는 최종 값은 2예요.

::: sketch
```json
{"caption": "조회수 +1 두 번: 파일은 1을 잃고, DB는 B를 기다리게 해 2를 지켜요", "kind": "frames", "width": 680, "height": 360, "frames": [{"title": "파일, 처음", "add": [{"id": "hA", "type": "text", "x": 20, "y": 24, "label": "요청 A", "tone": "mute", "size": 18}, {"id": "hS", "type": "text", "x": 250, "y": 24, "label": "저장된 값", "tone": "mute", "size": 18}, {"id": "hB", "type": "text", "x": 460, "y": 24, "label": "요청 B", "tone": "mute", "size": 18}, {"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "파일: 0", "size": 22}], "note": "파일 count.json에 조회수 0이 있어요. 요청 A와 B가 거의 동시에 들어와 각자 1을 올리려 해요. 기대하는 값은 2예요."}, {"title": "둘 다 읽기", "add": [{"id": "a0", "type": "box", "x": 20, "y": 136, "w": 200, "h": 38, "label": "읽기 → 0", "size": 19}, {"id": "b0", "type": "box", "x": 460, "y": 136, "w": 200, "h": 38, "label": "읽기 → 0", "size": 19}, {"id": "ra", "type": "arrow", "x": 250, "y": 108, "x2": 220, "y2": 155, "tone": "gray"}, {"id": "rb", "type": "arrow", "x": 430, "y": 108, "x2": 460, "y2": 155, "tone": "gray"}], "note": "A도 B도 파일을 읽어서 **0**을 손에 들었어요. 아직 아무도 쓰지 않았어요.", "guess": {"ask": "A가 1을 쓰고 B도 1을 쓰면 파일 값은?", "choices": ["1", "2"], "answer": ["1"]}}, {"title": "A가 쓰기", "remove": ["ra", "rb"], "add": [{"id": "a1", "type": "box", "x": 20, "y": 186, "w": 200, "h": 38, "label": "0 + 1 = 1 쓰기", "tone": "blue", "size": 19}, {"id": "wa", "type": "arrow", "x": 220, "y": 205, "x2": 250, "y2": 100, "tone": "blue"}, {"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "파일: 1", "tone": "blue", "size": 22}], "note": "A가 0에 1을 더한 **1**을 써요. 여기까진 괜찮아요."}, {"title": "B가 쓰기", "remove": ["wa"], "add": [{"id": "a1", "type": "box", "x": 20, "y": 186, "w": 200, "h": 38, "label": "0 + 1 = 1 쓰기", "size": 19}, {"id": "b1", "type": "box", "x": 460, "y": 236, "w": 200, "h": 38, "label": "0 + 1 = 1 쓰기", "tone": "red", "size": 19}, {"id": "wb", "type": "arrow", "x": 460, "y": 255, "x2": 430, "y2": 100, "tone": "red"}, {"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "파일: 1", "tone": "red", "size": 22}, {"id": "msg", "type": "text", "x": 20, "y": 334, "label": "A의 +1이 사라졌어요", "tone": "red", "size": 20}], "note": "B는 예전에 읽은 0에 1을 더해 **1**을 써요. A가 쓴 1을 덮어서, 두 번 올렸는데 1이에요.", "guess": {"ask": "DB에서 A가 쓰기 자물쇠를 잡은 동안 B의 UPDATE는?", "choices": ["바로 실행돼요", "기다려요", "오류예요"], "answer": ["기다려요"]}}, {"title": "DB, A가 자물쇠", "remove": ["a0", "b0", "a1", "b1", "wb", "msg"], "add": [{"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "DB: 1", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "a0", "type": "box", "x": 20, "y": 136, "w": 200, "h": 38, "label": "BEGIN · UPDATE +1", "tone": "blue", "size": 19}, {"id": "b0", "type": "box", "x": 460, "y": 186, "w": 200, "h": 38, "label": "UPDATE … 기다림", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "msg", "type": "text", "x": 20, "y": 334, "label": "커밋 전이라 다른 연결엔 아직 0으로 보여요", "tone": "mute", "size": 18}], "note": "이번엔 DB예요. A가 쓰기 자물쇠를 잡고 조회수에 1을 더해서, A 안에서는 **1**이에요. 그사이 온 B의 UPDATE는 **기다려요.**", "guess": {"ask": "A가 COMMIT하고 B가 이어서 하면 마지막 값은?", "choices": ["1", "2"], "answer": ["2"]}}, {"title": "A 커밋", "add": [{"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "DB: 1", "size": 22}, {"id": "a0", "type": "box", "x": 20, "y": 136, "w": 200, "h": 38, "label": "BEGIN · UPDATE +1", "size": 19}, {"id": "a1", "type": "box", "x": 20, "y": 236, "w": 200, "h": 38, "label": "COMMIT", "tone": "blue", "size": 19}, {"id": "msg", "type": "text", "x": 20, "y": 334, "label": "A의 1이 확정됐어요", "tone": "blue", "size": 18}], "note": "A가 커밋해서 1이 확정되고 자물쇠가 풀려요. 이제 B 차례예요."}, {"title": "B 실행", "add": [{"id": "a1", "type": "box", "x": 20, "y": 236, "w": 200, "h": 38, "label": "COMMIT", "size": 19}, {"id": "b0", "type": "box", "x": 460, "y": 186, "w": 200, "h": 38, "label": "UPDATE … 기다림", "size": 19}, {"id": "b1", "type": "box", "x": 460, "y": 286, "w": 200, "h": 38, "label": "1 + 1 = 2 쓰기", "tone": "blue", "size": 19}, {"id": "st", "type": "box", "x": 250, "y": 52, "w": 180, "h": 56, "label": "DB: 2", "tone": "blue", "size": 22}, {"id": "msg", "type": "text", "x": 20, "y": 334, "label": "B는 0.3초 넘게 기다렸어요", "tone": "mute", "size": 18}], "note": "B의 UPDATE는 읽기와 쓰기가 한 문장이라, **확정된 1**을 읽어 2를 써요. 두 번 올려서 **2**이에요."}]}
```
:::

가운데가 저장된 값, 양옆이 두 요청이 한 일이에요. 노란색은 기다리는 중이거나 아직 확정 전인 값이에요.

파일 쪽은 프로그램이 "읽기 → 1 더하기 → 쓰기"를 직접 해요. DB 쪽은 A가 쓰기 자물쇠를 잡은 동안 B가 `UPDATE`를 보내게 해서, B가 정말 기다리는지 재 봤어요.

```python
import json, os, sqlite3, tempfile, threading, time

folder = tempfile.mkdtemp()
path = os.path.join(folder, "count.json")
def read():
    with open(path) as f:
        return json.load(f)
def write(d):
    with open(path, "w") as f:
        json.dump(d, f)

write({"views": 0})
a = read()                     # A가 읽어요: 0
b = read()                     # B도 읽어요: 0
a["views"] += 1; write(a)      # A가 1을 써요
b["views"] += 1; write(b)      # B도 1을 써요 → A의 1이 덮여요
print("파일:", read())

dbfile = os.path.join(folder, "count.db")
setup = sqlite3.connect(dbfile)
setup.execute("CREATE TABLE counter (views INTEGER)")
setup.execute("INSERT INTO counter VALUES (0)")
setup.commit()

def request_b():
    con = sqlite3.connect(dbfile, timeout=5, isolation_level=None)
    start = time.time()
    con.execute("UPDATE counter SET views = views + 1")   # A가 끝날 때까지 기다려요
    print("B가 0.3초 넘게 기다렸나요?", time.time() - start > 0.3)

con_a = sqlite3.connect(dbfile, isolation_level=None)
con_a.execute("BEGIN IMMEDIATE")                           # A가 쓰기 자물쇠를 잡아요
con_a.execute("UPDATE counter SET views = views + 1")
t = threading.Thread(target=request_b)
t.start()
time.sleep(0.5)
con_a.execute("COMMIT")                                    # 이제 B 차례예요
t.join()
print("DB:", setup.execute("SELECT views FROM counter").fetchone())
```

실행 결과

```text
파일: {'views': 1}
B가 0.3초 넘게 기다렸나요? True
DB: (2,)
```

요점은 `views = views + 1`이 읽기와 쓰기를 **한 문장 안**에 담는다는 거예요. DBMS는 한 요청이 그 값을 바꾸는 동안 다른 쓰기가 끼어들지 못하게 해서, 두 요청이 동시에 와도 2가 돼요.

## 왜 이렇게 돼요?

1. **동시성**: 읽기와 쓰기 사이에 다른 요청이 끼면 값이 사라져요. DBMS는 자물쇠(락)나 행 버전으로 그 틈을 막아요.
2. **장애**: 변경 내용을 먼저 로그(WAL, Write-Ahead Log)에 적고 나서 실제 파일을 바꿔요. 그래서 중간에 꺼져도 로그를 보고 마저 끝내거나 되돌릴 수 있어요.
3. **속도**: SQL로 "무엇을 원하는지"만 받고, "어떻게 찾을지"는 플래너가 인덱스 등을 보고 정해요. 앱 코드를 안 바꾸고 인덱스만 더해도 빨라질 수 있는 이유예요.

## 이럴 땐 조심해요

- 혼자 쓰는 작은 설정 파일이라면 DBMS가 오히려 짐이에요. 동시 쓰기와 복구가 필요 없으니까요.
- SQLite도 DBMS예요. 서버가 없을 뿐 트랜잭션과 SQL을 그대로 줘요. 다만 쓰기 자물쇠를 데이터베이스 파일 전체에 걸어서, 위에서 B는 A가 커밋할 때까지 통째로 기다렸어요. 공식 문서는 많은 클라이언트가 네트워크로 동시에 쓰는 용도에는 서버형을 권해요.
- DBMS를 써도 앱이 "SELECT로 읽고 → 앱에서 1 더하고 → UPDATE로 쓰기"를 두 문장으로 나누면 파일과 같은 문제가 다시 생겨요. 이때는 트랜잭션과 격리 수준을 알아야 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**파일에 직접 저장**

읽기와 쓰기 사이의 틈을 프로그램이 알아서 막아야 해요. 꺼짐과 검색도 직접 챙겨야 해요.
:::
::: col
**DBMS에 맡기기**

`UPDATE … SET views = views + 1` 한 문장이면 차례, 복구, 검색을 DBMS가 맡아요. 커밋된 값은 꺼져도 남아요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript 객체는 한 프로세스의 메모리에만 있고, 그 프로세스가 끝나면 사라져요. Node.js는 코드를 스레드 하나에서 돌려서 `+= 1` 중간에 다른 코드가 끼지 않지만, 서버 여러 대가 같은 값을 나눠 쓰는 순간 그 보장도 없어요. DBMS는 여러 프로세스와 여러 서버가 함께 쓰는 한 곳의 상태를 지켜 줘요.

```javascript
const store = { views: 0 };   // 이 프로세스의 메모리에만 있어요
store.views += 1;
console.log(store);           // 프로세스가 끝나면 사라져요
```

실행 결과

```text
{ views: 1 }
```
:::

## 스스로 확인해 봐요

::: check
파일 예시에서 최종 값이 1이 된 이유를 "읽기·쓰기 순서"로 설명해 보세요.

A와 B가 둘 다 0을 읽은 뒤 각자 1을 썼어요. B가 쓴 1이 A가 쓴 1을 덮어서 A의 증가분이 사라졌어요.
:::

::: check
DBMS를 쓰는데도 같은 문제가 생기는 코드 모양은 무엇일까요?

`SELECT views`로 읽어 앱에서 1을 더한 뒤 `UPDATE … SET views = 계산한 값`으로 쓰는 두 문장짜리 코드예요. 두 요청이 같은 값을 읽으면 다시 하나가 사라져요.
:::

::: check
PostgreSQL과 SQLite의 가장 큰 구조 차이를 한 문장으로 말해 보세요.

PostgreSQL은 따로 떠 있는 서버에 접속해서 쓰고, SQLite는 서버 없이 프로그램 안에서 파일 하나를 직접 다뤄요.
:::
