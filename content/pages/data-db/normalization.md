---
{
  "title": "정규화",
  "titleEn": "Normalization (1NF · 2NF · 3NF · BCNF)",
  "summary": "한 사실을 한 곳에만 적도록 표를 나눠서, 고칠 때 어긋나는 일을 없애요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["normalization","schema","design"],
  "links": [
    {"to":"data-db/keys","kind":"builds_on","reason":"정규형은 '어떤 열이 키에 의해 정해지는가'로 정의돼요. 그래서 후보 키와 기본 키를 먼저 알아야 정규화가 읽혀요."},
    {"to":"data-db/joins","kind":"then","reason":"정규화로 나눈 표를 한 화면에 다시 보이려면 JOIN으로 이어 붙여야 해요. 정규화의 비용은 읽을 때의 JOIN이에요."},
    {"to":"data-db/denormalization","kind":"contrasts","reason":"정규화는 같은 사실을 한 곳에만 두고, 비정규화는 읽기 속도를 위해 일부러 여러 곳에 둬요. 같은 축의 반대 방향이라 함께 보면 언제 무엇을 고를지 보여요."},
    {"to":"data-db/oltp-olap","kind":"related","reason":"작은 쓰기가 많은 OLTP는 고칠 곳이 하나인 정규화된 표가 유리하고, 큰 집계가 많은 OLAP는 덜 나눈 표를 써요."}
  ],
  "sources": [
    {"title":"Database System Concepts, 7th ed., Ch. 7 Relational Database Design","publisher":"McGraw-Hill (Silberschatz, Korth, Sudarshan)","kind":"book","accessed":"2026-12-21"},
    {"title":"A Relational Model of Data for Large Shared Data Banks (E. F. Codd), §1.4 Normal form","url":"https://doi.org/10.1145/362384.362685","publisher":"ACM","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

고객이 전화번호를 바꿨어요. 몇 줄을 고쳐야 할까요? 주문 한 건마다 고객 전화번호를 같이 적어 뒀다면, 그 고객의 주문 줄을 **전부** 고쳐야 해요. 한 줄이라도 빠뜨리면 같은 고객이 번호 두 개를 가진 것처럼 보이죠.

정규화(Normalization)는 "한 사실은 한 곳에만" 적히도록 표를 나누는 규칙이에요. 고칠 때 생기는 어긋남을 설계 단계에서 없애는 게 목적이에요.

## 이름부터 알고 가요

- **함수 종속(Functional Dependency)**: X 값이 같으면 Y 값도 늘 같을 때 "X가 Y를 결정한다"고 해요. 화살표로 X → Y라고 적어요. 예를 들면 고객 → 전화번호예요.
- **이상 현상(Anomaly)**: 중복 때문에 생기는 문제예요.
  - **갱신 이상(Update Anomaly)**: 고칠 때 일부만 고쳐져 어긋나요.
  - **삽입 이상(Insertion Anomaly)**: 다른 사실 없이는 못 넣어요.
  - **삭제 이상(Deletion Anomaly)**: 지울 때 다른 사실까지 사라져요.
- **제1정규형(First Normal Form, 1NF)**: 칸 하나에 값 하나예요. "키보드,마우스"처럼 목록을 한 칸에 넣지 않아요.
- **제2정규형(2NF)**: 1NF이고, 키가 여러 열일 때 키의 **일부**만으로 정해지는 열이 없어요.
- **제3정규형(3NF)**: 2NF이고, 키가 아닌 열이 **키가 아닌 다른 열을 거쳐** 정해지지 않아요. 이렇게 거쳐 가는 걸 이행 종속(Transitive Dependency)이라고 해요.
- **보이스-코드 정규형(Boyce-Codd Normal Form, BCNF)**: 무언가를 결정하는 열 묶음은 모두 후보 키예요. 3NF보다 조금 더 엄격해요.

친구 전화번호를 약속 메모마다 적어 두면, 번호가 바뀐 날 메모를 다 찾아 고쳐야 하죠. 주소록 한 곳에만 적고 메모에는 이름만 쓰면 고칠 곳이 하나예요. 정규화가 바로 그 습관이에요.

## 한 칸씩 따라가 봐요

주문 하나가 한 줄인 넓은 표 `ORDERS_RAW`에서 시작해요. 기본 키는 `ORDER_ID`예요.

| ORDER_ID | CUSTOMER | PHONE | PRODUCT | PRICE |
|---|---|---|---|---|
| 1 | Aira | 010-1111 | 키보드 | 50000 |
| 2 | Aira | 010-1111 | 마우스 | 20000 |
| 3 | Jun | 010-2222 | 키보드 | 50000 |

종속은 ORDER_ID → CUSTOMER → PHONE, ORDER_ID → PRODUCT → PRICE예요. 전화번호와 가격이 키가 아닌 열을 거쳐 정해지니까 3NF가 아니에요.

::: sketch
```json
{"caption": "넓은 표가 갱신 이상을 겪고, 종속을 따라 세 표로 나뉘는 모습", "kind": "frames", "width": 680, "height": 372, "frames": [{"title": "처음", "add": [{"id": "t0", "type": "text", "x": 20, "y": 30, "label": "ORDERS_RAW", "size": 20}, {"id": "wh0", "type": "box", "x": 20, "y": 104, "w": 122, "h": 32, "label": "ORDER_ID", "tone": "mute", "size": 18}, {"id": "wh1", "type": "box", "x": 150, "y": 104, "w": 122, "h": 32, "label": "CUSTOMER", "tone": "mute", "size": 18}, {"id": "wh2", "type": "box", "x": 280, "y": 104, "w": 136, "h": 32, "label": "PHONE", "tone": "mute", "size": 18}, {"id": "wh3", "type": "box", "x": 424, "y": 104, "w": 120, "h": 32, "label": "PRODUCT", "tone": "mute", "size": 18}, {"id": "wh4", "type": "box", "x": 552, "y": 104, "w": 104, "h": 32, "label": "PRICE", "tone": "mute", "size": 18}, {"id": "w0_0", "type": "box", "x": 20, "y": 148, "w": 122, "h": 32, "label": "1", "size": 18}, {"id": "w0_1", "type": "box", "x": 150, "y": 148, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "w0_2", "type": "box", "x": 280, "y": 148, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "w0_3", "type": "box", "x": 424, "y": 148, "w": 120, "h": 32, "label": "키보드", "size": 18}, {"id": "w0_4", "type": "box", "x": 552, "y": 148, "w": 104, "h": 32, "label": "50000", "size": 18}, {"id": "w1_0", "type": "box", "x": 20, "y": 188, "w": 122, "h": 32, "label": "2", "size": 18}, {"id": "w1_1", "type": "box", "x": 150, "y": 188, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "w1_2", "type": "box", "x": 280, "y": 188, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "w1_3", "type": "box", "x": 424, "y": 188, "w": 120, "h": 32, "label": "마우스", "size": 18}, {"id": "w1_4", "type": "box", "x": 552, "y": 188, "w": 104, "h": 32, "label": "20000", "size": 18}, {"id": "w2_0", "type": "box", "x": 20, "y": 228, "w": 122, "h": 32, "label": "3", "size": 18}, {"id": "w2_1", "type": "box", "x": 150, "y": 228, "w": 122, "h": 32, "label": "Jun", "size": 18}, {"id": "w2_2", "type": "box", "x": 280, "y": 228, "w": 136, "h": 32, "label": "010-2222", "size": 18}, {"id": "w2_3", "type": "box", "x": 424, "y": 228, "w": 120, "h": 32, "label": "키보드", "size": 18}, {"id": "w2_4", "type": "box", "x": 552, "y": 228, "w": 104, "h": 32, "label": "50000", "size": 18}], "note": "주문 한 줄에 고객 번호와 상품 가격이 같이 적혀 있어요. Aira의 번호(010-1111)는 **두 줄**에, 키보드 가격은 두 줄에 있어요.", "guess": {"ask": "1번 주문 줄의 PHONE만 고치면 Aira의 번호는 몇 개?", "choices": ["1개", "2개", "3개"], "answer": ["2개"]}}, {"title": "갱신 이상", "add": [{"id": "w0_2", "type": "box", "x": 280, "y": 148, "w": 136, "h": 32, "label": "010-9999", "tone": "red", "size": 18}, {"id": "w1_2", "type": "box", "x": 280, "y": 188, "w": 136, "h": 32, "label": "010-1111", "tone": "red", "size": 18}, {"id": "msg", "type": "text", "x": 20, "y": 286, "label": "Aira의 번호: 010-9999? 010-1111?", "tone": "red", "size": 20}], "note": "1번 줄만 고쳤더니 Aira의 번호가 **두 개**가 됐어요. 같은 사실이 두 곳에 있어서 생긴 갱신 이상이에요."}, {"title": "종속 찾기", "add": [{"id": "w0_2", "type": "box", "x": 280, "y": 148, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "w1_2", "type": "box", "x": 280, "y": 188, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "d1", "type": "arrow", "x": 211, "y": 92, "x2": 348, "y2": 92, "label": "결정", "tone": "blue", "size": 18}, {"id": "d2", "type": "arrow", "x": 484, "y": 92, "x2": 604, "y2": 92, "label": "결정", "tone": "blue", "size": 18}, {"id": "msg", "type": "text", "x": 20, "y": 286, "label": "CUSTOMER → PHONE,  PRODUCT → PRICE", "tone": "blue", "size": 20}], "note": "번호를 되돌리고 **무엇이 무엇을 결정하는지** 봐요. 고객이 번호를, 상품이 가격을 정해요. 키가 아닌 열이 다른 열을 정하니 3NF가 아니에요.", "guess": {"ask": "이 표를 몇 개로 나누면 될까요?", "choices": ["2개", "3개", "5개"], "answer": ["3개"]}}, {"title": "나누기", "remove": ["t0", "msg", "d1", "d2", "wh0", "wh1", "wh2", "wh3", "wh4", "w0_0", "w0_1", "w0_2", "w0_3", "w0_4", "w1_0", "w1_1", "w1_2", "w1_3", "w1_4", "w2_0", "w2_1", "w2_2", "w2_3", "w2_4"], "add": [{"id": "tc", "type": "text", "x": 20, "y": 24, "label": "CUSTOMERS", "size": 20}, {"id": "tp", "type": "text", "x": 360, "y": 24, "label": "PRODUCTS", "size": 20}, {"id": "to", "type": "text", "x": 20, "y": 186, "label": "ORDERS", "size": 20}, {"id": "ch0", "type": "box", "x": 20, "y": 44, "w": 122, "h": 32, "label": "CUSTOMER", "tone": "mute", "size": 18}, {"id": "ch1", "type": "box", "x": 150, "y": 44, "w": 136, "h": 32, "label": "PHONE", "tone": "mute", "size": 18}, {"id": "c0_0", "type": "box", "x": 20, "y": 84, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "c0_1", "type": "box", "x": 150, "y": 84, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "c1_0", "type": "box", "x": 20, "y": 124, "w": 122, "h": 32, "label": "Jun", "size": 18}, {"id": "c1_1", "type": "box", "x": 150, "y": 124, "w": 136, "h": 32, "label": "010-2222", "size": 18}, {"id": "ph0", "type": "box", "x": 360, "y": 44, "w": 120, "h": 32, "label": "PRODUCT", "tone": "mute", "size": 18}, {"id": "ph1", "type": "box", "x": 488, "y": 44, "w": 104, "h": 32, "label": "PRICE", "tone": "mute", "size": 18}, {"id": "p0_0", "type": "box", "x": 360, "y": 84, "w": 120, "h": 32, "label": "키보드", "size": 18}, {"id": "p0_1", "type": "box", "x": 488, "y": 84, "w": 104, "h": 32, "label": "50000", "size": 18}, {"id": "p1_0", "type": "box", "x": 360, "y": 124, "w": 120, "h": 32, "label": "마우스", "size": 18}, {"id": "p1_1", "type": "box", "x": 488, "y": 124, "w": 104, "h": 32, "label": "20000", "size": 18}, {"id": "oh0", "type": "box", "x": 20, "y": 206, "w": 122, "h": 32, "label": "ORDER_ID", "tone": "mute", "size": 18}, {"id": "oh1", "type": "box", "x": 150, "y": 206, "w": 122, "h": 32, "label": "CUSTOMER", "tone": "mute", "size": 18}, {"id": "oh2", "type": "box", "x": 280, "y": 206, "w": 120, "h": 32, "label": "PRODUCT", "tone": "mute", "size": 18}, {"id": "o0_0", "type": "box", "x": 20, "y": 246, "w": 122, "h": 32, "label": "1", "size": 18}, {"id": "o0_1", "type": "box", "x": 150, "y": 246, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "o0_2", "type": "box", "x": 280, "y": 246, "w": 120, "h": 32, "label": "키보드", "size": 18}, {"id": "o1_0", "type": "box", "x": 20, "y": 286, "w": 122, "h": 32, "label": "2", "size": 18}, {"id": "o1_1", "type": "box", "x": 150, "y": 286, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "o1_2", "type": "box", "x": 280, "y": 286, "w": 120, "h": 32, "label": "마우스", "size": 18}, {"id": "o2_0", "type": "box", "x": 20, "y": 326, "w": 122, "h": 32, "label": "3", "size": 18}, {"id": "o2_1", "type": "box", "x": 150, "y": 326, "w": 122, "h": 32, "label": "Jun", "size": 18}, {"id": "o2_2", "type": "box", "x": 280, "y": 326, "w": 120, "h": 32, "label": "키보드", "size": 18}], "note": "결정하는 열마다 표를 하나씩 만들었어요. 번호는 CUSTOMERS에 고객당 **한 줄**, 가격은 PRODUCTS에 상품당 한 줄이에요. ORDERS는 이름만 들고 있어요.", "guess": {"ask": "이제 Aira 번호를 바꾸려면 몇 줄을 고칠까요?", "choices": ["1줄", "2줄", "3줄"], "answer": ["1줄"]}}, {"title": "한 곳 고치기", "add": [{"id": "c0_1", "type": "box", "x": 150, "y": 84, "w": 136, "h": 32, "label": "010-9999", "tone": "blue", "size": 18}], "note": "CUSTOMERS의 Aira 줄 **하나만** 고쳐요. 번호가 이 한 곳에만 있으니 어긋날 곳이 없어요.", "guess": {"ask": "JOIN으로 다시 붙이면 2번 주문의 PHONE은?", "choices": ["010-1111", "010-9999", "NULL"], "answer": ["010-9999"]}}, {"title": "JOIN으로 다시 보기", "remove": ["to", "oh0", "oh1", "oh2", "o0_0", "o0_1", "o0_2", "o1_0", "o1_1", "o1_2", "o2_0", "o2_1", "o2_2"], "add": [{"id": "tj", "type": "text", "x": 20, "y": 186, "label": "ORDERS ⋈ CUSTOMERS ⋈ PRODUCTS", "size": 20}, {"id": "jh0", "type": "box", "x": 20, "y": 206, "w": 122, "h": 32, "label": "ORDER_ID", "tone": "mute", "size": 18}, {"id": "jh1", "type": "box", "x": 150, "y": 206, "w": 122, "h": 32, "label": "CUSTOMER", "tone": "mute", "size": 18}, {"id": "jh2", "type": "box", "x": 280, "y": 206, "w": 136, "h": 32, "label": "PHONE", "tone": "mute", "size": 18}, {"id": "jh3", "type": "box", "x": 424, "y": 206, "w": 120, "h": 32, "label": "PRODUCT", "tone": "mute", "size": 18}, {"id": "jh4", "type": "box", "x": 552, "y": 206, "w": 104, "h": 32, "label": "PRICE", "tone": "mute", "size": 18}, {"id": "j0_0", "type": "box", "x": 20, "y": 246, "w": 122, "h": 32, "label": "1", "size": 18}, {"id": "j0_1", "type": "box", "x": 150, "y": 246, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "j0_2", "type": "box", "x": 280, "y": 246, "w": 136, "h": 32, "label": "010-9999", "tone": "blue", "size": 18}, {"id": "j0_3", "type": "box", "x": 424, "y": 246, "w": 120, "h": 32, "label": "키보드", "size": 18}, {"id": "j0_4", "type": "box", "x": 552, "y": 246, "w": 104, "h": 32, "label": "50000", "size": 18}, {"id": "j1_0", "type": "box", "x": 20, "y": 286, "w": 122, "h": 32, "label": "2", "size": 18}, {"id": "j1_1", "type": "box", "x": 150, "y": 286, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "j1_2", "type": "box", "x": 280, "y": 286, "w": 136, "h": 32, "label": "010-9999", "tone": "blue", "size": 18}, {"id": "j1_3", "type": "box", "x": 424, "y": 286, "w": 120, "h": 32, "label": "마우스", "size": 18}, {"id": "j1_4", "type": "box", "x": 552, "y": 286, "w": 104, "h": 32, "label": "20000", "size": 18}, {"id": "j2_0", "type": "box", "x": 20, "y": 326, "w": 122, "h": 32, "label": "3", "size": 18}, {"id": "j2_1", "type": "box", "x": 150, "y": 326, "w": 122, "h": 32, "label": "Jun", "size": 18}, {"id": "j2_2", "type": "box", "x": 280, "y": 326, "w": 136, "h": 32, "label": "010-2222", "size": 18}, {"id": "j2_3", "type": "box", "x": 424, "y": 326, "w": 120, "h": 32, "label": "키보드", "size": 18}, {"id": "j2_4", "type": "box", "x": 552, "y": 326, "w": 104, "h": 32, "label": "50000", "size": 18}], "note": "JOIN 두 번으로 처음의 넓은 모양을 다시 만들었어요. Aira의 두 주문 모두 **010-9999**예요. 정규화의 비용은 이렇게 읽을 때 드는 JOIN이에요."}]}
```
:::

빨간 칸은 어긋난 사실, 파란 칸은 방금 고친 한 곳이에요. 넓은 표가 "무엇이 무엇을 결정하나"를 따라 세 표로 나뉘어요.

**사건 1, Aira가 번호를 바꿨어요.** 그런데 1번 주문 줄만 고쳤어요.

```sql
UPDATE ORDERS_RAW SET PHONE = '010-9999' WHERE ORDER_ID = 1;   -- 1번 주문 줄만 고쳤어요
SELECT DISTINCT CUSTOMER, PHONE FROM ORDERS_RAW ORDER BY CUSTOMER, PHONE;
```

실행 결과 (sqlite3)

```text
CUSTOMER  PHONE
--------  --------
Aira      010-1111
Aira      010-9999
Jun       010-2222
```

Aira의 번호가 두 개가 됐어요(갱신 이상). 주문이 없는 고객은 넣을 수도 없고(삽입 이상), Jun의 하나뿐인 주문을 지우면 Jun의 번호도 사라져요(삭제 이상).

**사건 2, 종속마다 표를 나눴어요.** 결정하는 열마다 표 하나를 둬요.

```sql
CREATE TABLE CUSTOMERS (CUSTOMER TEXT PRIMARY KEY, PHONE TEXT);
CREATE TABLE PRODUCTS  (PRODUCT TEXT PRIMARY KEY, PRICE INTEGER);
CREATE TABLE ORDERS    (ORDER_ID INTEGER PRIMARY KEY,
                        CUSTOMER TEXT REFERENCES CUSTOMERS, PRODUCT TEXT REFERENCES PRODUCTS);
INSERT INTO CUSTOMERS VALUES ('Aira','010-1111'),('Jun','010-2222');
INSERT INTO PRODUCTS  VALUES ('키보드',50000),('마우스',20000);
INSERT INTO ORDERS    VALUES (1,'Aira','키보드'),(2,'Aira','마우스'),(3,'Jun','키보드');
UPDATE CUSTOMERS SET PHONE = '010-9999' WHERE CUSTOMER = 'Aira';  -- 한 곳만 고치면 끝이에요
SELECT O.ORDER_ID, O.CUSTOMER, C.PHONE, O.PRODUCT, P.PRICE
FROM ORDERS O
JOIN CUSTOMERS C ON C.CUSTOMER = O.CUSTOMER
JOIN PRODUCTS  P ON P.PRODUCT  = O.PRODUCT
ORDER BY O.ORDER_ID;
```

실행 결과 (sqlite3)

```text
ORDER_ID  CUSTOMER  PHONE     PRODUCT  PRICE
--------  --------  --------  -------  -----
1         Aira      010-9999  키보드   50000
2         Aira      010-9999  마우스   20000
3         Jun       010-2222  키보드   50000
```

번호는 `CUSTOMERS` 표의 한 줄에만 있어서 어긋날 수가 없어요. 대신 원래 모양을 보려면 JOIN이 두 번 필요해요.

## 왜 이렇게 돼요?

1. 같은 사실이 n곳에 있으면, 고칠 때 n곳을 모두 맞게 고쳐야 해요.
2. 사람이든 코드든 n곳 중 하나를 놓칠 수 있어요.
3. 사실을 한 곳에만 두면 놓칠 곳이 없어요. 정규형은 "한 사실"을 함수 종속으로 정확히 정해서, 어디서 나눌지 기계적으로 고르게 해 줘요.

## 이럴 땐 조심해요

- **반복처럼 보여도 다른 사실일 수 있어요.** 주문 당시 가격은 상품의 지금 가격과 다른 사실이에요. 가격이 오른 뒤에도 옛 주문 금액이 남아야 하면 `ORDERS`에 주문 가격을 따로 적는 게 맞아요.
- **너무 잘게 나누면** 읽을 때마다 JOIN이 늘어 느려지고 질의가 길어져요. 실무에서는 보통 3NF까지 나눈 뒤, 느린 곳만 골라 비정규화해요.
- 위 예처럼 이름을 키로 쓴 건 설명용이에요. 이름은 겹치거나 바뀌니까 실제로는 `CUSTOMER_ID` 같은 대리 키를 둬요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**나누기 전 (넓은 표)**

읽기는 표 하나로 끝나요. 같은 사실이 여러 줄에 있어서 고칠 때 어긋날 수 있어요.
:::
::: col
**나눈 뒤 (3NF)**

고칠 곳이 늘 한 곳이에요. 대신 원래 모양을 보려면 JOIN이 필요해요.
:::
::::

## 스스로 확인해 봐요

::: check
처음 표에서 3NF를 깨는 종속 두 개를 화살표로 적어 보세요.

ORDER_ID → CUSTOMER → PHONE, ORDER_ID → PRODUCT → PRICE예요. 키가 아닌 CUSTOMER와 PRODUCT를 거쳐 다른 열이 정해지는 이행 종속이에요.
:::

::: check
정규화한 뒤에도 "주문 금액"을 주문 표에 저장해야 하는 상황을 설명해 보세요.

상품 가격이 바뀌어도 과거 주문 금액은 그대로 남아야 할 때예요. 이때 주문 금액은 상품 가격의 복사본이 아니라 "그 주문에서 낸 돈"이라는 별개의 사실이에요.
:::

::: check
안 보고 다시 해 보기: 나눈 뒤에 새 고객 Mina(010-3333)를 주문 없이 넣을 수 있을까요? 처음 표에서는 어땠을까요?

나눈 뒤에는 `CUSTOMERS`에 한 줄만 넣으면 돼요. 처음 표는 한 줄이 주문 하나라서, 고객만 넣으려면 상품 없는 가짜 주문 줄을 만들어야 해요. 이게 삽입 이상이에요.
:::
