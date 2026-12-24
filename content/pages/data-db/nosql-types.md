---
{
  "title": "NoSQL 종류",
  "titleEn": "Key-Value · Document · Wide-Column · Graph",
  "summary": "표와 JOIN 대신 키-값, 문서, 와이드 컬럼, 그래프 모양으로 담아 한 가지 접근에 맞춘 DB예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["nosql","key-value","document","graph"],
  "links": [
    {"to":"data-db/relational-model","kind":"contrasts","reason":"관계형 모델은 정규화한 표를 질의 때 JOIN으로 잇고, NoSQL은 자주 읽는 모양대로 미리 묶어 저장해서 JOIN을 피해요."},
    {"to":"algorithms/hash-table","kind":"builds_on","reason":"키-값 저장소는 키를 해시해 값의 자리를 찾는 해시 표를 여러 서버로 나눠 놓은 거예요."},
    {"to":"algorithms/graph-representation","kind":"related","reason":"그래프 DB는 노드마다 이어진 관계 목록을 들고 있어서, 인접 리스트처럼 이웃을 바로 따라가요."},
    {"to":"data-db/denormalization","kind":"related","reason":"문서 DB에서 글 안에 댓글을 넣어 두는 건 함께 읽는 데이터를 한곳에 모으는 비정규화예요."},
    {"to":"data-db/cache-consistency","kind":"then","reason":"키-값 저장소가 가장 흔히 쓰이는 곳이 DB 앞의 캐시라서, 원본과 캐시 복사본이 어긋나는 문제를 이어서 알아 두면 좋아요."}
  ],
  "sources": [
    {"title":"Dynamo: Amazon's Highly Available Key-value Store (DeCandia et al., SOSP 2007)","url":"https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf","publisher":"ACM SOSP","kind":"paper","accessed":"2026-12-21"},
    {"title":"Bigtable: A Distributed Storage System for Structured Data (Chang et al., OSDI 2006)","url":"https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/","publisher":"USENIX OSDI","kind":"paper","accessed":"2026-12-21"},
    {"title":"MongoDB Manual — Documents","url":"https://www.mongodb.com/docs/manual/core/document/","publisher":"MongoDB","kind":"official","accessed":"2026-12-21"},
    {"title":"Apache Cassandra Documentation — Architecture Overview","url":"https://cassandra.apache.org/doc/latest/cassandra/architecture/overview.html","publisher":"Apache Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Neo4j — Graph database concepts","url":"https://neo4j.com/docs/getting-started/appendix/graphdb-concepts/","publisher":"Neo4j","kind":"official","accessed":"2026-12-21"},
    {"title":"Designing Data-Intensive Applications, Ch. 2 Data Models and Query Languages (Martin Kleppmann)","url":"https://dataintensive.net/","publisher":"O'Reilly","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

관계형 DB는 거의 모든 질문에 답할 수 있어요. 대신 데이터를 정규화해 여러 표로 나누고, 읽을 때 JOIN으로 다시 붙여요. 그런데 어떤 서비스는 질문이 몇 가지로 정해져 있고 양이 엄청나요. "세션 키로 세션 꺼내기"를 1초에 수십만 번, "글 하나와 댓글 전부를 한 번에", "친구의 친구의 친구" 같은 것들이요.

이럴 땐 그 접근 하나에 맞춰 저장 모양을 정하고 여러 서버로 쉽게 나누는 편이 나아요. 그렇게 나온 DB들을 묶어 NoSQL이라고 불러요. 공통점은 "표 + JOIN"을 기본으로 삼지 않는다는 것뿐이고, 모양은 크게 네 가지로 갈려요.

## 이름부터 알고 가요

- **키-값 저장소(Key-Value Store)**: 키 하나로 값 하나를 넣고 꺼내요. 값 속은 DB가 들여다보지 않아요. 예: Redis, Amazon Dynamo 계열.
- **문서 DB(Document Database)**: JSON 같은 문서를 통째로 저장해요. 문서 안에 배열과 다른 문서를 넣을 수 있어요. MongoDB는 BSON(이진 JSON)으로 저장하고, 공식 문서에 따르면 문서 하나의 최대 크기는 16 MiB예요.
- **와이드 컬럼 저장소(Wide-Column Store)**: 파티션 키로 데이터를 묶고, 파티션 안의 행들을 정렬해 둬요. 행마다 열이 많고 듬성듬성해도 돼요. 예: Bigtable, Cassandra. Cassandra 문서는 Dynamo의 분산·복제 방식과 Bigtable의 데이터 모델을 합쳐 시작했다고 적어요.
- **그래프 DB(Graph Database)**: 노드(Node, 사람이나 글 같은 실체)와 방향·종류가 있는 관계(Relationship)로 저장하고, 관계를 따라가며(Traversal) 물어요. 예: Neo4j와 질의 언어 Cypher.
- **파티션 키(Partition Key)**: 데이터를 어느 서버에 둘지 정하는 키예요. 질의에 이 키가 있어야 빨리 찾아요.

수납으로 비유하면, 키-값은 번호표 붙은 사물함, 문서는 한 사람 물건을 통째로 담은 이삿짐 상자, 와이드 컬럼은 이름순으로 꽂힌 서류철 캐비닛, 그래프는 사람과 사람을 실로 이은 인맥 지도예요.

## 한 칸씩 따라가 봐요

처음엔 사용자 Aira와 Jun이 있고, Jun이 Aira를 팔로해요. 사건은 하나예요. **Aira가 글 1을 쓰고, Jun이 댓글을 달아요.** 이 사건 뒤 다섯 가지 DB가 무엇을 어떤 모양으로 들고 있는지 차례로 봐요.

::: sketch
```json
{"caption": "같은 사건(글 1 쓰기, 댓글 달기)을 관계형·키-값·문서·와이드 컬럼·그래프가 담는 모양", "kind": "frames", "width": 760, "height": 380, "frames": [{"title": "관계형", "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "관계형 · 표 두 개를 읽을 때 JOIN", "tone": "mute", "size": 18}, {"id": "tp", "type": "text", "x": 20, "y": 56, "label": "POSTS", "tone": "mute", "size": 18}, {"id": "tc", "type": "text", "x": 400, "y": 56, "label": "COMMENTS", "tone": "mute", "size": 18}, {"id": "ph0", "type": "box", "x": 20, "y": 76, "w": 104, "h": 34, "label": "POST_ID", "tone": "mute", "size": 18}, {"id": "pr0", "type": "box", "x": 20, "y": 116, "w": 104, "h": 34, "label": "1", "size": 18}, {"id": "ph1", "type": "box", "x": 128, "y": 76, "w": 104, "h": 34, "label": "AUTHOR", "tone": "mute", "size": 18}, {"id": "pr1", "type": "box", "x": 128, "y": 116, "w": 104, "h": 34, "label": "Aira", "size": 18}, {"id": "ph2", "type": "box", "x": 236, "y": 76, "w": 104, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "pr2", "type": "box", "x": 236, "y": 116, "w": 104, "h": 34, "label": "Hello", "size": 18}, {"id": "ch0", "type": "box", "x": 400, "y": 76, "w": 74, "h": 34, "label": "C_ID", "tone": "mute", "size": 18}, {"id": "cr0", "type": "box", "x": 400, "y": 116, "w": 74, "h": 34, "label": "c1", "size": 18}, {"id": "ch1", "type": "box", "x": 478, "y": 76, "w": 108, "h": 34, "label": "POST_ID", "tone": "mute", "size": 18}, {"id": "cr1", "type": "box", "x": 478, "y": 116, "w": 108, "h": 34, "label": "1", "size": 18}, {"id": "ch2", "type": "box", "x": 590, "y": 76, "w": 74, "h": 34, "label": "BY", "tone": "mute", "size": 18}, {"id": "cr2", "type": "box", "x": 590, "y": 116, "w": 74, "h": 34, "label": "Jun", "size": 18}, {"id": "ch3", "type": "box", "x": 668, "y": 76, "w": 84, "h": 34, "label": "TEXT", "tone": "mute", "size": 18}, {"id": "cr3", "type": "box", "x": 668, "y": 116, "w": 84, "h": 34, "label": "Nice", "size": 18}, {"id": "j1", "type": "line", "x": 532, "y": 150, "x2": 532, "y2": 196, "tone": "blue"}, {"id": "j2", "type": "line", "x": 532, "y": 196, "x2": 72, "y2": 196, "label": "JOIN ON POST_ID", "tone": "blue", "size": 18}, {"id": "j3", "type": "arrow", "x": 72, "y": 196, "x2": 72, "y2": 152, "tone": "blue"}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "글 화면 = POSTS와 COMMENTS를 읽을 때 붙여요", "size": 18}], "note": "관계형 DB는 글과 댓글을 다른 표에 나눠 두고, 읽을 때 `POST_ID` 열로 붙여요(JOIN). 어떤 질문이든 받을 수 있는 대신 읽을 때 일을 해요.", "guess": {"ask": "키-값 저장소에선 글 화면에 키를 몇 번 꺼낼까요?", "choices": ["1번", "2번", "JOIN 한 번"], "answer": ["2번"]}}, {"title": "키-값", "remove": ["tp", "tc", "ph0", "pr0", "ph1", "pr1", "ph2", "pr2", "ch0", "cr0", "ch1", "cr1", "ch2", "cr2", "ch3", "cr3", "j1", "j2", "j3"], "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "키-값 · 키 하나 → 값 하나", "tone": "mute", "size": 18}, {"id": "k0", "type": "box", "x": 20, "y": 80, "w": 150, "h": 50, "label": "post:1", "tone": "blue", "size": 18}, {"id": "ka0", "type": "arrow", "x": 172, "y": 105, "x2": 222, "y2": 105}, {"id": "v0", "type": "box", "x": 224, "y": 80, "w": 516, "h": 50, "label": "{\"author\":\"Aira\",\"title\":\"Hello\"}", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "k1", "type": "box", "x": 20, "y": 170, "w": 150, "h": 50, "label": "comments:1", "tone": "blue", "size": 18}, {"id": "ka1", "type": "arrow", "x": 172, "y": 195, "x2": 222, "y2": 195}, {"id": "v1", "type": "box", "x": 224, "y": 170, "w": 516, "h": 50, "label": "[{\"by\":\"Jun\",\"text\":\"Nice\"}]", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "글 화면 = GET 2번 · 값 속은 DB가 안 봐요", "size": 18}], "note": "키-값 저장소는 키로만 값을 넣고 꺼내요. 값은 DB에게 그냥 글자 덩어리예요. 글과 댓글을 다른 키에 두면 글 화면에 **2번** 꺼내요.", "guess": {"ask": "문서 DB는 글 화면에 몇 번 읽을까요?", "choices": ["1번", "2번", "댓글 수만큼"], "answer": ["1번"]}}, {"title": "문서", "remove": ["k0", "ka0", "v0", "k1", "ka1", "v1"], "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "문서 · 함께 읽는 것을 한 문서에", "tone": "mute", "size": 18}, {"id": "dbox", "type": "box", "x": 20, "y": 64, "w": 720, "h": 196, "tone": "blue", "fill": "hachure"}, {"id": "dl0", "type": "text", "x": 44, "y": 100, "label": "{ \"_id\": 1, \"author\": \"Aira\", \"title\": \"Hello\",", "size": 18}, {"id": "dl1", "type": "text", "x": 44, "y": 142, "label": "  \"comments\": [", "size": 18}, {"id": "dl2", "type": "text", "x": 44, "y": 184, "label": "      { \"by\": \"Jun\", \"text\": \"Nice\" }", "size": 18}, {"id": "dl3", "type": "text", "x": 44, "y": 226, "label": "  ] }", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "글 화면 = 문서 1개 읽기", "size": 18}], "note": "문서 DB는 댓글을 글 문서 **안에** 넣었어요. 글 화면은 문서 하나만 읽으면 돼요. 대신 \"Jun이 단 모든 댓글\"처럼 글을 가로지르는 질문은 모든 문서를 뒤져야 해요."}, {"title": "와이드 컬럼", "remove": ["dbox", "dl0", "dl1", "dl2", "dl3"], "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "와이드 컬럼 · 파티션 키 = 작성자", "tone": "mute", "size": 18}, {"id": "pa", "type": "box", "x": 20, "y": 64, "w": 720, "h": 120, "tone": "blue", "fill": "hachure"}, {"id": "pal", "type": "text", "x": 40, "y": 90, "label": "파티션 Aira", "tone": "blue", "size": 18}, {"id": "w0", "type": "box", "x": 40, "y": 116, "w": 150, "h": 44, "label": "post:1", "size": 18}, {"id": "w1", "type": "box", "x": 200, "y": 116, "w": 220, "h": 44, "label": "title = Hello", "size": 18}, {"id": "w2", "type": "box", "x": 430, "y": 116, "w": 290, "h": 44, "label": "c1 = Jun: Nice", "size": 18}, {"id": "pj", "type": "box", "x": 20, "y": 204, "w": 720, "h": 60, "label": "파티션 Jun · 아직 글 없음", "tone": "gray", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "Aira의 최근 글 = 한 파티션 안에서 정렬된 범위 읽기", "size": 18}], "note": "와이드 컬럼 저장소는 파티션 키(작성자)로 데이터를 나눠 서버에 흩어 둬요. 같은 파티션의 행은 정렬돼 붙어 있어서 \"Aira의 최근 글\"이 빨라요.", "guess": {"ask": "그래프에선 관계가 몇 개 생길까요?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "그래프", "remove": ["pa", "pal", "w0", "w1", "w2", "pj"], "add": [{"id": "ttl", "type": "text", "x": 20, "y": 24, "label": "그래프 · 노드와 관계", "tone": "mute", "size": 18}, {"id": "n_Jun", "type": "circle", "x": 150, "y": 230, "r": 46, "label": "Jun", "size": 18}, {"id": "n_Aira", "type": "circle", "x": 380, "y": 110, "r": 46, "label": "Aira", "size": 18}, {"id": "n_post1", "type": "circle", "x": 610, "y": 230, "r": 46, "label": "글 1", "size": 18}, {"id": "e_Jun_Aira", "type": "arrow", "x": 191, "y": 209, "x2": 339, "y2": 131}, {"id": "le_Jun_Aira", "type": "text", "x": 150, "y": 150, "label": "FOLLOWS", "size": 18}, {"id": "e_Jun_post1", "type": "arrow", "x": 196, "y": 230, "x2": 564, "y2": 230}, {"id": "le_Jun_post1", "type": "text", "x": 326, "y": 210, "label": "COMMENTED", "size": 18}, {"id": "e_Aira_post1", "type": "arrow", "x": 421, "y": 131, "x2": 569, "y2": 209}, {"id": "le_Aira_post1", "type": "text", "x": 510, "y": 150, "label": "WROTE", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "관계를 따라가며 물어요", "size": 18}], "note": "그래프 DB는 사람과 글을 노드로, 팔로·작성·댓글을 방향 있는 관계로 저장해요. 관계는 모두 **3개**예요.", "guess": {"ask": "Jun이 팔로하는 사람의 글까지 관계를 몇 번 따라갈까요?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "따라가기", "add": [{"id": "n_Jun", "type": "circle", "x": 150, "y": 230, "r": 46, "label": "Jun", "tone": "red", "fill": "hachure", "size": 18}, {"id": "n_Aira", "type": "circle", "x": 380, "y": 110, "r": 46, "label": "Aira", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "n_post1", "type": "circle", "x": 610, "y": 230, "r": 46, "label": "글 1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "e_Jun_Aira", "type": "arrow", "x": 191, "y": 209, "x2": 339, "y2": 131, "tone": "blue"}, {"id": "le_Jun_Aira", "type": "text", "x": 150, "y": 150, "label": "FOLLOWS", "tone": "blue", "size": 18}, {"id": "e_Jun_post1", "type": "arrow", "x": 196, "y": 230, "x2": 564, "y2": 230}, {"id": "le_Jun_post1", "type": "text", "x": 326, "y": 210, "label": "COMMENTED", "size": 18}, {"id": "e_Aira_post1", "type": "arrow", "x": 421, "y": 131, "x2": 569, "y2": 209, "tone": "blue"}, {"id": "le_Aira_post1", "type": "text", "x": 510, "y": 150, "label": "WROTE", "tone": "blue", "size": 18}, {"id": "foot", "type": "text", "x": 20, "y": 330, "label": "Jun → FOLLOWS → Aira → WROTE → 글 1", "tone": "blue", "size": 18}], "note": "Jun에서 팔로 관계(FOLLOWS)를 따라 Aira로, 다시 작성 관계(WROTE)를 따라 글 1로 가요. 관계 **2번**이면 닿아요. 표였다면 JOIN을 두 번 해야 하는 질문이에요."}]}
```
:::

파란색은 그 DB가 빨리 답하는 길, 회색은 DB가 속을 안 보는 값이에요. 마지막 그림의 빨간 노드가 출발점이에요.

같은 모양을 Python 자료구조로 만들고 질문을 던져 봐요.

```python
import json

# 사건: Aira가 글 1을 쓰고, Jun이 댓글을 달아요. Jun은 Aira를 팔로해요.
kv = {"post:1": json.dumps({"author": "Aira", "title": "Hello"}),        # 값은 DB가 안 들여다보는 글자 덩어리
      "comments:1": json.dumps([{"by": "Jun", "text": "Nice"}])}
doc = {"_id": 1, "author": "Aira", "title": "Hello",
       "comments": [{"by": "Jun", "text": "Nice"}]}                      # 댓글을 글 안에 넣어요
wide = {"Aira": {"post:1": {"title": "Hello", "c1": "Jun: Nice"}}}       # 파티션 키 = 작성자
graph = {"Jun": [("FOLLOWS", "Aira"), ("COMMENTED", "post:1")],
         "Aira": [("WROTE", "post:1")]}                                  # 노드 → (관계, 노드)

print("키-값  · 글 화면 =", [kv["post:1"], kv["comments:1"]])
print("문서   · 글 화면 =", doc["title"], [c["by"] for c in doc["comments"]])
print("와이드 · Aira 파티션 =", list(wide["Aira"]))
follows = [n for rel, n in graph["Jun"] if rel == "FOLLOWS"]
print("그래프 · Jun이 팔로하는 사람의 글 =", [p for f in follows for rel, p in graph.get(f, []) if rel == "WROTE"])

# 정해 둔 접근 밖의 질문: 키-값에서 'Jun이 단 댓글'은 키가 없어서 전부 열어 봐야 해요
opened = 0
found = []
for key, value in kv.items():
    opened += 1
    if key.startswith("comments:"):
        found += [c for c in json.loads(value) if c["by"] == "Jun"]
print("키-값  · Jun의 댓글 =", found, f"(키 {opened}개를 모두 열어 봤어요)")
```

실행 결과

```text
키-값  · 글 화면 = ['{"author": "Aira", "title": "Hello"}', '[{"by": "Jun", "text": "Nice"}]']
문서   · 글 화면 = Hello ['Jun']
와이드 · Aira 파티션 = ['post:1']
그래프 · Jun이 팔로하는 사람의 글 = ['post:1']
키-값  · Jun의 댓글 = [{'by': 'Jun', 'text': 'Nice'}] (키 2개를 모두 열어 봤어요)
```

마지막 줄이 중요해요. 키-값 저장소엔 "댓글 쓴 사람"으로 찾는 키가 없어서, 키를 전부 열어 봤어요. 지금은 2개지만 실제로는 수억 개예요.

| 저장소 | 사건 뒤 모양 | 빨리 답하는 질문 |
|---|---|---|
| 관계형 | `POSTS` 표에 (1, Aira), `COMMENTS` 표에 (c1, 1, Jun) | 무엇이든. 대신 읽을 때 JOIN |
| 키-값 | `post:1`, `comments:1` → 글자 덩어리 | 키를 알 때 꺼내기 |
| 문서 | 글 문서 하나 안에 댓글 배열 | 글과 댓글을 한 번에 |
| 와이드 컬럼 | 파티션 `Aira` 안에 정렬된 행 `post:1` | 한 파티션 안의 범위 |
| 그래프 | 노드 3개, 관계 3개 | 관계를 여러 번 따라가기 |

## 이럴 땐 조심해요

- **정해 둔 접근 밖의 질문은 비싸요.** 위 코드의 마지막 줄처럼, 키를 모르면 전부 훑어야 해요. 그래서 NoSQL은 설계할 때 **질문 목록을 먼저** 정해요.
- **중복은 직접 관리해요.** 문서마다 작성자 이름을 복사해 넣으면, 이름이 바뀔 때 모든 문서를 고쳐야 해요. 비정규화의 대가예요.
- **트랜잭션과 일관성 보장은 제품마다 달라요.** 여러 문서나 여러 파티션에 걸친 변경을 한 번에 할 수 있는지, 복제본이 언제 같아지는지는 각 제품 문서로 확인해요. "NoSQL이라 트랜잭션이 없다"도 "있다"도 한마디로 말할 수 없어요.
- **관계형 DB도 문서를 담아요.** PostgreSQL의 JSON 타입처럼, 한 DB 안에서 표와 문서를 섞어 쓰는 길도 있어요.

## 스스로 확인해 봐요

::: check
글 화면이 "글 + 댓글 전부"를 한 번에 보여 줘요. 문서 DB가 관계형보다 유리한 점과, 대신 생기는 문제를 하나씩 말해 보세요.

댓글이 글 문서 안에 있어서 문서 하나만 읽으면 되고 JOIN이 없어요. 대신 댓글이 아주 많아지면 문서가 커지고(MongoDB는 16 MiB 한도), "Jun이 단 모든 댓글"처럼 글을 가로지르는 질문은 모든 문서를 뒤져야 해요.
:::

::: check
와이드 컬럼 저장소에서 파티션 키를 '작성자'로 정했어요. 빠른 질문과 느린 질문을 하나씩 들어 보세요.

빠른 질문은 한 작성자의 최근 글 목록이에요(한 파티션 안의 정렬된 범위). 느린 질문은 특정 날짜에 쓰인 모든 글이에요(모든 파티션을 뒤져야 해요).
:::

::: check
안 보고 다시 해 보기: Jun이 글 2를 쓰고 Aira가 거기에 댓글을 달면, 그래프의 노드와 관계는 각각 몇 개가 될까요?

노드는 Jun, Aira, 글 1, 글 2로 4개예요. 관계는 원래 3개에 Jun-WROTE→글 2, Aira-COMMENTED→글 2가 더해져 5개예요.
:::
