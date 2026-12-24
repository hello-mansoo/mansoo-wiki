---
{
  "title": "OLTP와 OLAP",
  "titleEn": "OLTP vs OLAP (Row Store vs Column Store)",
  "summary": "한 건씩 빠르게 읽고 쓰는 거래용 DB와, 많은 행의 몇 열만 훑어 집계하는 분석용 DB예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["oltp","olap","column-store","warehouse"],
  "links": [
    {"to":"data-db/index-btree","kind":"contrasts","reason":"OLTP는 B+트리 인덱스로 페이지 몇 개만 읽어 한 건을 찾고, OLAP는 인덱스 대신 필요한 열만 통째로 훑어요."},
    {"to":"data-db/group-by-aggregation","kind":"related","reason":"분석 질의는 대부분 큰 표를 묶어 세고 더하는 GROUP BY라서, 열 저장이 읽을 열을 줄여 주는 효과가 커요."},
    {"to":"data-db/denormalization","kind":"related","reason":"분석용 데이터 웨어하우스의 스타 스키마는 JOIN을 줄이려고 차원 정보를 넓은 표로 펼친 비정규화 설계예요."},
    {"to":"cs/memory-hierarchy","kind":"builds_on","reason":"디스크와 메모리는 페이지나 캐시 줄 단위로 읽어서, 필요한 값이 한곳에 모여 있을수록 행 저장이든 열 저장이든 읽는 양이 줄어요."}
  ],
  "sources": [
    {"title":"C-Store: A Column-oriented DBMS (Stonebraker et al., VLDB 2005)","url":"https://www.vldb.org/conf/2005/papers/p553-stonebraker.pdf","publisher":"VLDB Endowment","kind":"paper","accessed":"2026-12-21"},
    {"title":"The Data Warehouse Toolkit, 3rd ed. (R. Kimball, M. Ross)","publisher":"Wiley","kind":"book","accessed":"2026-12-21"},
    {"title":"Designing Data-Intensive Applications, Ch. 3 Storage and Retrieval (Martin Kleppmann)","url":"https://dataintensive.net/","publisher":"O'Reilly","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

쇼핑몰 DB에 오는 질문은 크게 두 종류예요. "주문 537번 보여 줘, 결제됐다고 바꿔 줘"는 1초에 수천 번 오고 한 건만 건드려요. "지난 1년 분류별 매출 합계"는 하루 몇 번 오지만 수억 행을 읽어요.

한 DB가 둘 다 맡으면 어떻게 될까요? 분석 질의가 디스크와 CPU를 오래 붙잡아 주문이 느려져요. 게다가 거래에 맞춘 저장 방식은 분석에 비효율적이에요. 그래서 둘을 나누고, 데이터를 저장하는 모양도 다르게 해요.

## 이름부터 알고 가요

- **OLTP(Online Transaction Processing, 온라인 거래 처리)**: 짧은 거래를 많이 처리하는 일이에요. 한 건 조회와 수정, 많은 동시 사용자, 정확한 트랜잭션이 중요해요.
- **OLAP(Online Analytical Processing, 온라인 분석 처리)**: 많은 행을 묶어 집계하는 분석이에요. 거의 읽기만 하고, 질의 하나가 커요.
- **페이지(Page)**: 디스크에서 한 번에 읽고 쓰는 덩어리예요. 읽는 비용은 값 개수보다 건드린 페이지 수를 따라가요.
- **행 저장(Row-oriented Storage)**: 한 행의 열 값들을 붙여 저장해요. PostgreSQL, MySQL InnoDB, SQLite의 기본 방식이에요.
- **열 저장(Column-oriented Storage)**: 한 열의 값들을 붙여 저장해요. 같은 타입끼리 모여 압축도 잘 돼요. C-Store 논문은 이것을 쓰기에 맞춘 기존 시스템과 달리 읽기에 맞춘(read-optimized) 설계로 소개해요.
- **데이터 웨어하우스(Data Warehouse)**: 여러 거래 DB의 데이터를 모아 분석용으로 쌓아 둔 저장소예요. 옮겨 담는 작업을 ETL(Extract, Transform, Load: 뽑고, 바꾸고, 싣기)이라고 해요.
- **스타 스키마(Star Schema)**: 사건 하나가 한 행인 큰 사실 표(Fact Table)를 가운데 두고, 날짜·상품·고객 같은 차원 표(Dimension Table)가 별처럼 둘러싼 설계예요.

가게 장부로 비유하면, 행 저장은 손님 한 명의 영수증을 한 장에 다 적어 묶은 것이고, 열 저장은 "금액"만 세로로 쭉 적은 장부예요. 하루 매출 합계엔 금액 장부가, 영수증 한 장 찾기엔 영수증 묶음이 빠르죠.

## 한 칸씩 따라가 봐요

주문 6건(ORDER_ID, STATUS, AMOUNT)을 두 방식으로 저장해요. 페이지 하나에는 값 6개가 들어가요. 두 질의가 페이지를 몇 개 건드리는지 세어 봐요.

::: sketch
```json
{"caption": "같은 주문 6건을 행 저장과 열 저장으로 두고, 두 질의가 몇 페이지를 읽는지 세기", "kind": "frames", "width": 780, "height": 420, "frames": [{"title": "같은 주문 6건", "add": [{"id": "t_row", "type": "text", "x": 20, "y": 24, "label": "행 저장 · 한 페이지 = 행 2개", "tone": "mute", "size": 18}, {"id": "t_col", "type": "text", "x": 410, "y": 24, "label": "열 저장 · 한 페이지 = 열 하나", "tone": "mute", "size": 18}, {"id": "rp0", "type": "box", "x": 60, "y": 50, "w": 250, "h": 84}, {"id": "rpl0", "type": "text", "x": 20, "y": 92, "label": "P1", "tone": "mute", "size": 18}, {"id": "rp1", "type": "box", "x": 60, "y": 145, "w": 250, "h": 84}, {"id": "rpl1", "type": "text", "x": 20, "y": 187, "label": "P2", "tone": "mute", "size": 18}, {"id": "rp2", "type": "box", "x": 60, "y": 240, "w": 250, "h": 84}, {"id": "rpl2", "type": "text", "x": 20, "y": 282, "label": "P3", "tone": "mute", "size": 18}, {"id": "cp0", "type": "box", "x": 410, "y": 50, "w": 100, "h": 232}, {"id": "cpl0", "type": "text", "x": 414, "y": 304, "label": "ORDER_ID", "tone": "mute", "size": 18}, {"id": "cp1", "type": "box", "x": 530, "y": 50, "w": 100, "h": 232}, {"id": "cpl1", "type": "text", "x": 534, "y": 304, "label": "STATUS", "tone": "mute", "size": 18}, {"id": "cp2", "type": "box", "x": 650, "y": 50, "w": 100, "h": 232}, {"id": "cpl2", "type": "text", "x": 654, "y": 304, "label": "AMOUNT", "tone": "mute", "size": 18}, {"id": "r0_0", "type": "box", "x": 68, "y": 58, "w": 74, "h": 32, "label": "1", "size": 18}, {"id": "k0_0", "type": "box", "x": 418, "y": 58, "w": 84, "h": 32, "label": "1", "size": 18}, {"id": "r0_1", "type": "box", "x": 146, "y": 58, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k0_1", "type": "box", "x": 538, "y": 58, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r0_2", "type": "box", "x": 224, "y": 58, "w": 74, "h": 32, "label": "300", "size": 18}, {"id": "k0_2", "type": "box", "x": 658, "y": 58, "w": 84, "h": 32, "label": "300", "size": 18}, {"id": "r1_0", "type": "box", "x": 68, "y": 96, "w": 74, "h": 32, "label": "2", "size": 18}, {"id": "k1_0", "type": "box", "x": 418, "y": 94, "w": 84, "h": 32, "label": "2", "size": 18}, {"id": "r1_1", "type": "box", "x": 146, "y": 96, "w": 74, "h": 32, "label": "NEW", "size": 18}, {"id": "k1_1", "type": "box", "x": 538, "y": 94, "w": 84, "h": 32, "label": "NEW", "size": 18}, {"id": "r1_2", "type": "box", "x": 224, "y": 96, "w": 74, "h": 32, "label": "120", "size": 18}, {"id": "k1_2", "type": "box", "x": 658, "y": 94, "w": 84, "h": 32, "label": "120", "size": 18}, {"id": "r2_0", "type": "box", "x": 68, "y": 153, "w": 74, "h": 32, "label": "3", "size": 18}, {"id": "k2_0", "type": "box", "x": 418, "y": 130, "w": 84, "h": 32, "label": "3", "size": 18}, {"id": "r2_1", "type": "box", "x": 146, "y": 153, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k2_1", "type": "box", "x": 538, "y": 130, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r2_2", "type": "box", "x": 224, "y": 153, "w": 74, "h": 32, "label": "450", "size": 18}, {"id": "k2_2", "type": "box", "x": 658, "y": 130, "w": 84, "h": 32, "label": "450", "size": 18}, {"id": "r3_0", "type": "box", "x": 68, "y": 191, "w": 74, "h": 32, "label": "4", "size": 18}, {"id": "k3_0", "type": "box", "x": 418, "y": 166, "w": 84, "h": 32, "label": "4", "size": 18}, {"id": "r3_1", "type": "box", "x": 146, "y": 191, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k3_1", "type": "box", "x": 538, "y": 166, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r3_2", "type": "box", "x": 224, "y": 191, "w": 74, "h": 32, "label": "80", "size": 18}, {"id": "k3_2", "type": "box", "x": 658, "y": 166, "w": 84, "h": 32, "label": "80", "size": 18}, {"id": "r4_0", "type": "box", "x": 68, "y": 248, "w": 74, "h": 32, "label": "5", "size": 18}, {"id": "k4_0", "type": "box", "x": 418, "y": 202, "w": 84, "h": 32, "label": "5", "size": 18}, {"id": "r4_1", "type": "box", "x": 146, "y": 248, "w": 74, "h": 32, "label": "NEW", "size": 18}, {"id": "k4_1", "type": "box", "x": 538, "y": 202, "w": 84, "h": 32, "label": "NEW", "size": 18}, {"id": "r4_2", "type": "box", "x": 224, "y": 248, "w": 74, "h": 32, "label": "210", "size": 18}, {"id": "k4_2", "type": "box", "x": 658, "y": 202, "w": 84, "h": 32, "label": "210", "size": 18}, {"id": "r5_0", "type": "box", "x": 68, "y": 286, "w": 74, "h": 32, "label": "6", "size": 18}, {"id": "k5_0", "type": "box", "x": 418, "y": 238, "w": 84, "h": 32, "label": "6", "size": 18}, {"id": "r5_1", "type": "box", "x": 146, "y": 286, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k5_1", "type": "box", "x": 538, "y": 238, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r5_2", "type": "box", "x": 224, "y": 286, "w": 74, "h": 32, "label": "99", "size": 18}, {"id": "k5_2", "type": "box", "x": 658, "y": 238, "w": 84, "h": 32, "label": "99", "size": 18}], "note": "같은 주문 6건을 두 가지로 저장했어요. 한 페이지에 값 6개가 들어가요. 행 저장은 한 주문의 값 3개를 붙여 쓰고, 열 저장은 한 열의 값 6개를 붙여 써요.", "guess": {"ask": "AMOUNT 합계를 낼 때 행 저장은 몇 페이지를 읽을까요?", "choices": ["1", "2", "3"], "answer": ["3"]}}, {"title": "합계 · 행 저장", "add": [{"id": "rp0", "type": "box", "x": 60, "y": 50, "w": 250, "h": 84, "tone": "yellow", "fill": "hachure"}, {"id": "rp1", "type": "box", "x": 60, "y": 145, "w": 250, "h": 84, "tone": "yellow", "fill": "hachure"}, {"id": "rp2", "type": "box", "x": 60, "y": 240, "w": 250, "h": 84, "tone": "yellow", "fill": "hachure"}, {"id": "cp0", "type": "box", "x": 410, "y": 50, "w": 100, "h": 232}, {"id": "cp1", "type": "box", "x": 530, "y": 50, "w": 100, "h": 232}, {"id": "cp2", "type": "box", "x": 650, "y": 50, "w": 100, "h": 232}, {"id": "r0_0", "type": "box", "x": 68, "y": 58, "w": 74, "h": 32, "label": "1", "size": 18}, {"id": "k0_0", "type": "box", "x": 418, "y": 58, "w": 84, "h": 32, "label": "1", "size": 18}, {"id": "r0_1", "type": "box", "x": 146, "y": 58, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k0_1", "type": "box", "x": 538, "y": 58, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r0_2", "type": "box", "x": 224, "y": 58, "w": 74, "h": 32, "label": "300", "tone": "blue", "size": 18}, {"id": "k0_2", "type": "box", "x": 658, "y": 58, "w": 84, "h": 32, "label": "300", "tone": "blue", "size": 18}, {"id": "r1_0", "type": "box", "x": 68, "y": 96, "w": 74, "h": 32, "label": "2", "size": 18}, {"id": "k1_0", "type": "box", "x": 418, "y": 94, "w": 84, "h": 32, "label": "2", "size": 18}, {"id": "r1_1", "type": "box", "x": 146, "y": 96, "w": 74, "h": 32, "label": "NEW", "size": 18}, {"id": "k1_1", "type": "box", "x": 538, "y": 94, "w": 84, "h": 32, "label": "NEW", "size": 18}, {"id": "r1_2", "type": "box", "x": 224, "y": 96, "w": 74, "h": 32, "label": "120", "tone": "blue", "size": 18}, {"id": "k1_2", "type": "box", "x": 658, "y": 94, "w": 84, "h": 32, "label": "120", "tone": "blue", "size": 18}, {"id": "r2_0", "type": "box", "x": 68, "y": 153, "w": 74, "h": 32, "label": "3", "size": 18}, {"id": "k2_0", "type": "box", "x": 418, "y": 130, "w": 84, "h": 32, "label": "3", "size": 18}, {"id": "r2_1", "type": "box", "x": 146, "y": 153, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k2_1", "type": "box", "x": 538, "y": 130, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r2_2", "type": "box", "x": 224, "y": 153, "w": 74, "h": 32, "label": "450", "tone": "blue", "size": 18}, {"id": "k2_2", "type": "box", "x": 658, "y": 130, "w": 84, "h": 32, "label": "450", "tone": "blue", "size": 18}, {"id": "r3_0", "type": "box", "x": 68, "y": 191, "w": 74, "h": 32, "label": "4", "size": 18}, {"id": "k3_0", "type": "box", "x": 418, "y": 166, "w": 84, "h": 32, "label": "4", "size": 18}, {"id": "r3_1", "type": "box", "x": 146, "y": 191, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k3_1", "type": "box", "x": 538, "y": 166, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r3_2", "type": "box", "x": 224, "y": 191, "w": 74, "h": 32, "label": "80", "tone": "blue", "size": 18}, {"id": "k3_2", "type": "box", "x": 658, "y": 166, "w": 84, "h": 32, "label": "80", "tone": "blue", "size": 18}, {"id": "r4_0", "type": "box", "x": 68, "y": 248, "w": 74, "h": 32, "label": "5", "size": 18}, {"id": "k4_0", "type": "box", "x": 418, "y": 202, "w": 84, "h": 32, "label": "5", "size": 18}, {"id": "r4_1", "type": "box", "x": 146, "y": 248, "w": 74, "h": 32, "label": "NEW", "size": 18}, {"id": "k4_1", "type": "box", "x": 538, "y": 202, "w": 84, "h": 32, "label": "NEW", "size": 18}, {"id": "r4_2", "type": "box", "x": 224, "y": 248, "w": 74, "h": 32, "label": "210", "tone": "blue", "size": 18}, {"id": "k4_2", "type": "box", "x": 658, "y": 202, "w": 84, "h": 32, "label": "210", "tone": "blue", "size": 18}, {"id": "r5_0", "type": "box", "x": 68, "y": 286, "w": 74, "h": 32, "label": "6", "size": 18}, {"id": "k5_0", "type": "box", "x": 418, "y": 238, "w": 84, "h": 32, "label": "6", "size": 18}, {"id": "r5_1", "type": "box", "x": 146, "y": 286, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k5_1", "type": "box", "x": 538, "y": 238, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r5_2", "type": "box", "x": 224, "y": 286, "w": 74, "h": 32, "label": "99", "tone": "blue", "size": 18}, {"id": "k5_2", "type": "box", "x": 658, "y": 238, "w": 84, "h": 32, "label": "99", "tone": "blue", "size": 18}, {"id": "q", "type": "text", "x": 20, "y": 354, "label": "SELECT SUM(AMOUNT) FROM ORDERS", "tone": "blue", "size": 18}, {"id": "n", "type": "text", "x": 20, "y": 392, "label": "행 저장 3페이지", "size": 18}], "note": "`SUM(AMOUNT)` 질의에 필요한 값은 6개뿐인데, 행 저장에선 페이지마다 다른 열이 섞여 있어요. 그래서 **3페이지**를 전부 읽어요.", "guess": {"ask": "열 저장은 몇 페이지를 읽을까요?", "choices": ["1", "3", "6"], "answer": ["1"]}}, {"title": "합계 · 열 저장", "add": [{"id": "rp0", "type": "box", "x": 60, "y": 50, "w": 250, "h": 84, "tone": "yellow", "fill": "hachure"}, {"id": "rp1", "type": "box", "x": 60, "y": 145, "w": 250, "h": 84, "tone": "yellow", "fill": "hachure"}, {"id": "rp2", "type": "box", "x": 60, "y": 240, "w": 250, "h": 84, "tone": "yellow", "fill": "hachure"}, {"id": "cp0", "type": "box", "x": 410, "y": 50, "w": 100, "h": 232}, {"id": "cp1", "type": "box", "x": 530, "y": 50, "w": 100, "h": 232}, {"id": "cp2", "type": "box", "x": 650, "y": 50, "w": 100, "h": 232, "tone": "yellow", "fill": "hachure"}, {"id": "n", "type": "text", "x": 20, "y": 392, "label": "행 저장 3페이지 · 열 저장 1페이지", "size": 18}], "note": "열 저장은 AMOUNT 페이지 **1개**만 읽어요. ORDER_ID 열과 STATUS 열은 건드리지 않아요. 합계는 1259이에요."}, {"title": "주문 4 · 행 저장", "add": [{"id": "rp0", "type": "box", "x": 60, "y": 50, "w": 250, "h": 84}, {"id": "rp1", "type": "box", "x": 60, "y": 145, "w": 250, "h": 84, "tone": "yellow", "fill": "hachure"}, {"id": "rp2", "type": "box", "x": 60, "y": 240, "w": 250, "h": 84}, {"id": "cp0", "type": "box", "x": 410, "y": 50, "w": 100, "h": 232}, {"id": "cp1", "type": "box", "x": 530, "y": 50, "w": 100, "h": 232}, {"id": "cp2", "type": "box", "x": 650, "y": 50, "w": 100, "h": 232}, {"id": "r0_0", "type": "box", "x": 68, "y": 58, "w": 74, "h": 32, "label": "1", "size": 18}, {"id": "k0_0", "type": "box", "x": 418, "y": 58, "w": 84, "h": 32, "label": "1", "size": 18}, {"id": "r0_1", "type": "box", "x": 146, "y": 58, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k0_1", "type": "box", "x": 538, "y": 58, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r0_2", "type": "box", "x": 224, "y": 58, "w": 74, "h": 32, "label": "300", "size": 18}, {"id": "k0_2", "type": "box", "x": 658, "y": 58, "w": 84, "h": 32, "label": "300", "size": 18}, {"id": "r1_0", "type": "box", "x": 68, "y": 96, "w": 74, "h": 32, "label": "2", "size": 18}, {"id": "k1_0", "type": "box", "x": 418, "y": 94, "w": 84, "h": 32, "label": "2", "size": 18}, {"id": "r1_1", "type": "box", "x": 146, "y": 96, "w": 74, "h": 32, "label": "NEW", "size": 18}, {"id": "k1_1", "type": "box", "x": 538, "y": 94, "w": 84, "h": 32, "label": "NEW", "size": 18}, {"id": "r1_2", "type": "box", "x": 224, "y": 96, "w": 74, "h": 32, "label": "120", "size": 18}, {"id": "k1_2", "type": "box", "x": 658, "y": 94, "w": 84, "h": 32, "label": "120", "size": 18}, {"id": "r2_0", "type": "box", "x": 68, "y": 153, "w": 74, "h": 32, "label": "3", "size": 18}, {"id": "k2_0", "type": "box", "x": 418, "y": 130, "w": 84, "h": 32, "label": "3", "size": 18}, {"id": "r2_1", "type": "box", "x": 146, "y": 153, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k2_1", "type": "box", "x": 538, "y": 130, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r2_2", "type": "box", "x": 224, "y": 153, "w": 74, "h": 32, "label": "450", "size": 18}, {"id": "k2_2", "type": "box", "x": 658, "y": 130, "w": 84, "h": 32, "label": "450", "size": 18}, {"id": "r3_0", "type": "box", "x": 68, "y": 191, "w": 74, "h": 32, "label": "4", "tone": "blue", "size": 18}, {"id": "k3_0", "type": "box", "x": 418, "y": 166, "w": 84, "h": 32, "label": "4", "tone": "blue", "size": 18}, {"id": "r3_1", "type": "box", "x": 146, "y": 191, "w": 74, "h": 32, "label": "PAID", "tone": "blue", "size": 18}, {"id": "k3_1", "type": "box", "x": 538, "y": 166, "w": 84, "h": 32, "label": "PAID", "tone": "blue", "size": 18}, {"id": "r3_2", "type": "box", "x": 224, "y": 191, "w": 74, "h": 32, "label": "80", "tone": "blue", "size": 18}, {"id": "k3_2", "type": "box", "x": 658, "y": 166, "w": 84, "h": 32, "label": "80", "tone": "blue", "size": 18}, {"id": "r4_0", "type": "box", "x": 68, "y": 248, "w": 74, "h": 32, "label": "5", "size": 18}, {"id": "k4_0", "type": "box", "x": 418, "y": 202, "w": 84, "h": 32, "label": "5", "size": 18}, {"id": "r4_1", "type": "box", "x": 146, "y": 248, "w": 74, "h": 32, "label": "NEW", "size": 18}, {"id": "k4_1", "type": "box", "x": 538, "y": 202, "w": 84, "h": 32, "label": "NEW", "size": 18}, {"id": "r4_2", "type": "box", "x": 224, "y": 248, "w": 74, "h": 32, "label": "210", "size": 18}, {"id": "k4_2", "type": "box", "x": 658, "y": 202, "w": 84, "h": 32, "label": "210", "size": 18}, {"id": "r5_0", "type": "box", "x": 68, "y": 286, "w": 74, "h": 32, "label": "6", "size": 18}, {"id": "k5_0", "type": "box", "x": 418, "y": 238, "w": 84, "h": 32, "label": "6", "size": 18}, {"id": "r5_1", "type": "box", "x": 146, "y": 286, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k5_1", "type": "box", "x": 538, "y": 238, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r5_2", "type": "box", "x": 224, "y": 286, "w": 74, "h": 32, "label": "99", "size": 18}, {"id": "k5_2", "type": "box", "x": 658, "y": 238, "w": 84, "h": 32, "label": "99", "size": 18}, {"id": "q", "type": "text", "x": 20, "y": 354, "label": "SELECT * FROM ORDERS WHERE ORDER_ID = 4", "tone": "blue", "size": 18}, {"id": "n", "type": "text", "x": 20, "y": 392, "label": "행 저장 1페이지", "size": 18}], "note": "이번엔 주문 4 한 건의 모든 열이에요. 행 저장에선 주문 4의 값 3개가 P2 한곳에 붙어 있어서 **1페이지**면 돼요.", "guess": {"ask": "열 저장은 몇 페이지를 읽을까요?", "choices": ["1", "3", "6"], "answer": ["3"]}}, {"title": "주문 4 · 열 저장", "add": [{"id": "rp0", "type": "box", "x": 60, "y": 50, "w": 250, "h": 84}, {"id": "rp1", "type": "box", "x": 60, "y": 145, "w": 250, "h": 84, "tone": "yellow", "fill": "hachure"}, {"id": "rp2", "type": "box", "x": 60, "y": 240, "w": 250, "h": 84}, {"id": "cp0", "type": "box", "x": 410, "y": 50, "w": 100, "h": 232, "tone": "yellow", "fill": "hachure"}, {"id": "cp1", "type": "box", "x": 530, "y": 50, "w": 100, "h": 232, "tone": "yellow", "fill": "hachure"}, {"id": "cp2", "type": "box", "x": 650, "y": 50, "w": 100, "h": 232, "tone": "yellow", "fill": "hachure"}, {"id": "n", "type": "text", "x": 20, "y": 392, "label": "행 저장 1페이지 · 열 저장 3페이지", "size": 18}], "note": "열 저장에선 주문 4의 값이 열 페이지 3개에 하나씩 흩어져 있어요. 그래서 **3페이지**를 열어야 해요. 이번엔 행 저장이 유리해요."}, {"title": "정리", "remove": ["q"], "add": [{"id": "rp0", "type": "box", "x": 60, "y": 50, "w": 250, "h": 84}, {"id": "rp1", "type": "box", "x": 60, "y": 145, "w": 250, "h": 84}, {"id": "rp2", "type": "box", "x": 60, "y": 240, "w": 250, "h": 84}, {"id": "cp0", "type": "box", "x": 410, "y": 50, "w": 100, "h": 232}, {"id": "cp1", "type": "box", "x": 530, "y": 50, "w": 100, "h": 232}, {"id": "cp2", "type": "box", "x": 650, "y": 50, "w": 100, "h": 232}, {"id": "r0_0", "type": "box", "x": 68, "y": 58, "w": 74, "h": 32, "label": "1", "size": 18}, {"id": "k0_0", "type": "box", "x": 418, "y": 58, "w": 84, "h": 32, "label": "1", "size": 18}, {"id": "r0_1", "type": "box", "x": 146, "y": 58, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k0_1", "type": "box", "x": 538, "y": 58, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r0_2", "type": "box", "x": 224, "y": 58, "w": 74, "h": 32, "label": "300", "size": 18}, {"id": "k0_2", "type": "box", "x": 658, "y": 58, "w": 84, "h": 32, "label": "300", "size": 18}, {"id": "r1_0", "type": "box", "x": 68, "y": 96, "w": 74, "h": 32, "label": "2", "size": 18}, {"id": "k1_0", "type": "box", "x": 418, "y": 94, "w": 84, "h": 32, "label": "2", "size": 18}, {"id": "r1_1", "type": "box", "x": 146, "y": 96, "w": 74, "h": 32, "label": "NEW", "size": 18}, {"id": "k1_1", "type": "box", "x": 538, "y": 94, "w": 84, "h": 32, "label": "NEW", "size": 18}, {"id": "r1_2", "type": "box", "x": 224, "y": 96, "w": 74, "h": 32, "label": "120", "size": 18}, {"id": "k1_2", "type": "box", "x": 658, "y": 94, "w": 84, "h": 32, "label": "120", "size": 18}, {"id": "r2_0", "type": "box", "x": 68, "y": 153, "w": 74, "h": 32, "label": "3", "size": 18}, {"id": "k2_0", "type": "box", "x": 418, "y": 130, "w": 84, "h": 32, "label": "3", "size": 18}, {"id": "r2_1", "type": "box", "x": 146, "y": 153, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k2_1", "type": "box", "x": 538, "y": 130, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r2_2", "type": "box", "x": 224, "y": 153, "w": 74, "h": 32, "label": "450", "size": 18}, {"id": "k2_2", "type": "box", "x": 658, "y": 130, "w": 84, "h": 32, "label": "450", "size": 18}, {"id": "r3_0", "type": "box", "x": 68, "y": 191, "w": 74, "h": 32, "label": "4", "size": 18}, {"id": "k3_0", "type": "box", "x": 418, "y": 166, "w": 84, "h": 32, "label": "4", "size": 18}, {"id": "r3_1", "type": "box", "x": 146, "y": 191, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k3_1", "type": "box", "x": 538, "y": 166, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r3_2", "type": "box", "x": 224, "y": 191, "w": 74, "h": 32, "label": "80", "size": 18}, {"id": "k3_2", "type": "box", "x": 658, "y": 166, "w": 84, "h": 32, "label": "80", "size": 18}, {"id": "r4_0", "type": "box", "x": 68, "y": 248, "w": 74, "h": 32, "label": "5", "size": 18}, {"id": "k4_0", "type": "box", "x": 418, "y": 202, "w": 84, "h": 32, "label": "5", "size": 18}, {"id": "r4_1", "type": "box", "x": 146, "y": 248, "w": 74, "h": 32, "label": "NEW", "size": 18}, {"id": "k4_1", "type": "box", "x": 538, "y": 202, "w": 84, "h": 32, "label": "NEW", "size": 18}, {"id": "r4_2", "type": "box", "x": 224, "y": 248, "w": 74, "h": 32, "label": "210", "size": 18}, {"id": "k4_2", "type": "box", "x": 658, "y": 202, "w": 84, "h": 32, "label": "210", "size": 18}, {"id": "r5_0", "type": "box", "x": 68, "y": 286, "w": 74, "h": 32, "label": "6", "size": 18}, {"id": "k5_0", "type": "box", "x": 418, "y": 238, "w": 84, "h": 32, "label": "6", "size": 18}, {"id": "r5_1", "type": "box", "x": 146, "y": 286, "w": 74, "h": 32, "label": "PAID", "size": 18}, {"id": "k5_1", "type": "box", "x": 538, "y": 238, "w": 84, "h": 32, "label": "PAID", "size": 18}, {"id": "r5_2", "type": "box", "x": 224, "y": 286, "w": 74, "h": 32, "label": "99", "size": 18}, {"id": "k5_2", "type": "box", "x": 658, "y": 238, "w": 84, "h": 32, "label": "99", "size": 18}, {"id": "n", "type": "text", "x": 20, "y": 392, "label": "합계 3 대 1 · 한 건 1 대 3", "tone": "red", "size": 18}], "note": "같은 데이터인데 질문에 따라 이기는 쪽이 뒤집혀요. 몇 열을 많은 행에서 읽는 분석은 열 저장, 한 행의 모든 열을 읽고 쓰는 거래는 행 저장이 유리해요."}]}
```
:::

노랗게 칠한 페이지는 읽은 페이지, 파란 칸은 질의에 필요한 값이에요.

크기를 키워 같은 계산을 해 봐요. 행 1,000개, 열 10개, 페이지 하나에 값 100개예요.

```python
ROWS, COLS, PER_PAGE = 1000, 10, 100        # 행 1000개, 열 10개, 페이지 하나에 값 100개

# 행 저장: 한 행의 값 10개를 붙여 차례로 적어요 → 값 번호 = 행 × 10 + 열
def row_page(r, c):
    return (r * COLS + c) // PER_PAGE

# 열 저장: 열마다 따로 1000개를 붙여 적어요 → 열 c의 파일 안에서 값 번호 = 행
def col_page(r, c):
    return (c, r // PER_PAGE)

def pages(layout, cells):                   # 건드린 페이지 수(중복 없이)
    return len({layout(r, c) for r, c in cells})

sum_one_col = [(r, 3) for r in range(ROWS)]          # 분석: 한 열의 합계
one_row = [(537, c) for c in range(COLS)]            # 거래: 537번 주문 한 건 전체

print("한 열 합계 → 행 저장", pages(row_page, sum_one_col), "페이지, 열 저장", pages(col_page, sum_one_col), "페이지")
print("한 행 전체 → 행 저장", pages(row_page, one_row), "페이지, 열 저장", pages(col_page, one_row), "페이지")
```

실행 결과

```text
한 열 합계 → 행 저장 100 페이지, 열 저장 10 페이지
한 행 전체 → 행 저장 1 페이지, 열 저장 10 페이지
```

| 질의 | 행 저장 | 열 저장 | 까닭 |
|---|---|---|---|
| 한 열 합계(분석) | 100페이지 | **10페이지** | 행 저장은 필요 없는 열 9개가 같은 페이지에 섞여 있어 전부 읽어요 |
| 한 행 전체(거래) | **1페이지** | 10페이지 | 열 저장은 한 행의 값이 열 파일 10개에 흩어져 있어요 |

## 왜 이렇게 돼요?

1. 읽는 비용은 값 개수가 아니라 **건드린 페이지 수**를 따라가요.
2. 분석은 "열은 조금, 행은 많이" 읽어요. 필요한 열만 모아 둔 열 저장이 페이지를 덜 건드려요.
3. 거래는 "행은 조금, 열은 많이" 읽고 써요. 한 행이 한곳에 모인 행 저장과 B+트리 인덱스가 유리해요. 열 저장에서 행 하나를 넣으려면 열 파일 10개를 모두 고쳐야 하거든요.

## 이럴 땐 조심해요

- 위 숫자는 압축, 캐시, 인덱스를 뺀 단순한 모델이에요. 실제 열 저장 DB는 같은 값이 반복되는 열을 압축해서 차이가 더 벌어지기도 해요.
- 작은 서비스라면 거래 DB의 읽기 전용 복제본에서 분석을 돌려도 충분해요. 분석 질의가 실제로 거래를 느리게 할 때 분리를 고민해요.
- 웨어하우스는 거래 DB보다 늦게 갱신돼요(ETL 주기만큼). "지금 이 순간의 재고"는 웨어하우스가 아니라 거래 DB에 물어야 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**OLTP · 행 저장**

한 건을 찾아 모든 열을 읽고 바꿔요. 동시에 많은 사람이 써도 각자 짧게 끝나요. 주문, 결제, 회원 정보처럼 "지금 이 값"이 중요한 곳에 써요.
:::
::: col
**OLAP · 열 저장**

많은 행에서 몇 열만 읽어 묶고 더해요. 질의 하나가 크고 쓰기는 드물게 몰아서 해요. 매출 분석, 대시보드, 리포트에 써요.
:::
::::

## 스스로 확인해 봐요

::: check
"주문 한 건 조회"가 열 저장에서 10페이지가 된 까닭을 저장 모양으로 설명해 보세요.

열 저장은 열마다 따로 파일(페이지 묶음)에 값을 모아 둬요. 한 행의 값 10개가 열 파일 10개에 하나씩 흩어져 있어서 페이지 10개를 열어야 해요.
:::

::: check
열이 10개가 아니라 100개라면, 한 열 합계에서 두 방식의 차이는 어떻게 바뀔까요?

행 저장은 한 페이지에 행이 하나만 들어가서 1,000행을 읽으려면 1,000페이지가 필요해요. 열 저장은 여전히 그 열의 10페이지만 읽어요. 열이 많을수록 열 저장의 이득이 커져요.
:::

::: check
안 보고 다시 해 보기: 그림처럼 페이지 하나에 값 6개, 열 3개인데 주문이 9건이면 `SUM(AMOUNT)` 질의는 각 방식에서 몇 페이지를 읽을까요?

행 저장은 주문 2건씩 한 페이지라 9건이 5페이지에 걸쳐 있고, 5페이지를 다 읽어요. 열 저장은 AMOUNT 값 9개가 2페이지(6개 + 3개)에 있어서 2페이지만 읽어요.
:::
