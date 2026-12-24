---
{
  "title": "윈도 함수",
  "titleEn": "Window Functions (OVER · PARTITION BY · Frame)",
  "summary": "행을 접지 않은 채, 같은 묶음의 다른 행을 보고 계산한 값(순위·누적합·전날 값)을 옆에 붙여요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["sql","window","ranking","running-total"],
  "links": [
    {"to":"data-db/group-by-aggregation","kind":"builds_on","reason":"같은 SUM이라도 GROUP BY는 그룹을 한 줄로 접고, OVER를 붙이면 행을 남긴 채 그룹 계산값을 행마다 붙여요."},
    {"to":"data-db/logical-query-order","kind":"builds_on","reason":"윈도 함수는 HAVING 뒤 SELECT 단계에서 계산돼요. 그래서 WHERE에서 못 쓰고, 결과로 거르려면 한 겹 감싸야 해요."},
    {"to":"algorithms/prefix-sum","kind":"related","reason":"ORDER BY가 있는 SUM() OVER는 '처음부터 지금 행까지의 합'이라서, 누적합 배열을 한 칸씩 채우는 것과 같은 계산이에요."},
    {"to":"algorithms/sliding-window","kind":"related","reason":"ROWS BETWEEN 2 PRECEDING AND CURRENT ROW 같은 틀은 지금 행과 함께 움직이는 고정 길이 창이에요."},
    {"to":"stocks/max-drawdown","kind":"related","reason":"최대 낙폭은 '지금까지의 최고가'라는 누적 MAX와 현재가의 비율이라서 MAX() OVER (ORDER BY 날짜)로 계산할 수 있어요."},
    {"to":"data-db/cte-recursive","kind":"then","reason":"윈도 함수 결과로 거르려면 CTE나 서브쿼리로 감싼 뒤 바깥 WHERE에서 거르는 모양을 써요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — 3.5 Window Functions (tutorial)","url":"https://www.postgresql.org/docs/current/tutorial-window.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — 9.22 Window Functions","url":"https://www.postgresql.org/docs/current/functions-window.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — Window Functions","url":"https://www.sqlite.org/windowfunctions.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Window Functions","url":"https://dev.mysql.com/doc/refman/8.4/en/window-functions.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

날마다 열람 수 옆에 "그날까지의 누적"을 함께 보고 싶어요. 어떻게 하면 될까요? 이런 질문도 있어요.

- 분류마다 **가장 많이 본 날 하나**의 행 전체를 보고 싶어요.
- **전날보다** 얼마나 늘었는지 보고 싶어요.

GROUP BY는 그룹을 한 줄로 접어서 날짜별 행이 사라져요. 표를 자기 자신과 JOIN해도 되지만 질의가 길고 느려져요. 윈도 함수는 **행을 그대로 두고**, 행마다 "같은 묶음의 다른 행들"을 창문 너머로 보듯 계산해서 옆 칸에 붙여요.

## 이름부터 알고 가요

- **윈도 함수(Window Function)**: `함수() OVER (…)` 모양의 함수예요. `OVER`가 붙으면 행을 접지 않아요. MySQL은 8.0부터 지원해요.
- **파티션(Partition)**: `PARTITION BY 열`로 나눈 묶음이에요. 계산은 파티션 안에서만 일어나고, 파티션이 바뀌면 처음부터 다시 세요. 생략하면 전체가 한 파티션이에요.
- **파티션 안 순서**: `OVER (… ORDER BY 열)`로 정해요. "앞 행"과 "지금까지"의 기준이에요. 질의 맨 끝의 `ORDER BY`(결과 정렬)와는 따로예요.
- **틀(Frame)**: 지금 행에서 계산에 넣을 행의 범위예요. 예를 들어 `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW`는 바로 앞 1행과 지금 행이에요.
- **누적합(Running Total)**: 처음부터 지금 행까지의 합이에요.
- **순위 함수**: `ROW_NUMBER`는 동점도 다른 번호를 줘요(1, 2, 3). `RANK`는 동점에 같은 순위를 주고 다음 순위를 건너뛰어요(1, 1, 3). `DENSE_RANK`는 건너뛰지 않아요(1, 1, 2).
- **LAG / LEAD**: 파티션 순서에서 바로 앞 / 뒤 행의 값이에요. 첫 행의 `LAG`는 앞 행이 없어서 NULL이에요.

도서관 열람실을 떠올려 보세요. 칸막이로 나뉜 방이 파티션이고, 내 자리에서 보이는 창문의 폭이 틀이에요. 자리를 옮기지 않고(행을 접지 않고) 창문 너머만 보고 계산해요.

## 처음엔 이렇게 생겼어요

분류별 일일 열람 수 7행이에요. 아래 SQL로 만들 수 있어요.

```sql
CREATE TABLE DAILY (CATEGORY TEXT, DAY INTEGER, VIEWS INTEGER);
INSERT INTO DAILY VALUES ('account', 1, 3), ('account', 2, 5), ('account', 3, 5), ('account', 4, 2),
                         ('billing', 1, 4), ('billing', 2, 1), ('billing', 3, 6);
```

| CATEGORY | DAY | VIEWS |
|---|---|---|
| account | 1 | 3 |
| account | 2 | 5 |
| account | 3 | 5 |
| account | 4 | 2 |
| billing | 1 | 4 |
| billing | 2 | 1 |
| billing | 3 | 6 |

## 한 칸씩 따라가 봐요

규칙은 이래요. **같은 파티션 안에서 틀에 든 행만 보고 계산해서, 지금 행 옆에 적어요. 행은 하나도 지우지 않아요.** 먼저 누적합 하나만 따라가 볼게요. `SUM(VIEWS) OVER (PARTITION BY CATEGORY ORDER BY DAY)`예요.

::: sketch
```json
{"caption": "SUM(VIEWS) OVER (PARTITION BY CATEGORY ORDER BY DAY): 틀이 한 행씩 넓어지다 파티션에서 다시 시작해요", "kind": "frames", "width": 640, "height": 384, "frames": [{"title": "처음", "add": [{"id": "h1", "type": "text", "x": 34, "y": 26, "label": "CATEGORY", "size": 18}, {"id": "h2", "type": "text", "x": 162, "y": 26, "label": "DAY", "size": 18}, {"id": "h3", "type": "text", "x": 240, "y": 26, "label": "VIEWS", "size": 18}, {"id": "h4", "type": "text", "x": 328, "y": 26, "label": "RUNNING", "size": 18}, {"id": "caccount", "type": "box", "x": 34, "y": 52, "w": 120, "h": 152, "label": "account", "size": 20}, {"id": "cbilling", "type": "box", "x": 34, "y": 234, "w": 120, "h": 112, "label": "billing", "size": 20}, {"id": "d0", "type": "box", "x": 162, "y": 52, "w": 70, "h": 32, "label": "1", "size": 20}, {"id": "v0", "type": "box", "x": 240, "y": 52, "w": 80, "h": 32, "label": "3", "size": 20}, {"id": "d1", "type": "box", "x": 162, "y": 92, "w": 70, "h": 32, "label": "2", "size": 20}, {"id": "v1", "type": "box", "x": 240, "y": 92, "w": 80, "h": 32, "label": "5", "size": 20}, {"id": "d2", "type": "box", "x": 162, "y": 132, "w": 70, "h": 32, "label": "3", "size": 20}, {"id": "v2", "type": "box", "x": 240, "y": 132, "w": 80, "h": 32, "label": "5", "size": 20}, {"id": "d3", "type": "box", "x": 162, "y": 172, "w": 70, "h": 32, "label": "4", "size": 20}, {"id": "v3", "type": "box", "x": 240, "y": 172, "w": 80, "h": 32, "label": "2", "size": 20}, {"id": "d4", "type": "box", "x": 162, "y": 234, "w": 70, "h": 32, "label": "1", "size": 20}, {"id": "v4", "type": "box", "x": 240, "y": 234, "w": 80, "h": 32, "label": "4", "size": 20}, {"id": "d5", "type": "box", "x": 162, "y": 274, "w": 70, "h": 32, "label": "2", "size": 20}, {"id": "v5", "type": "box", "x": 240, "y": 274, "w": 80, "h": 32, "label": "1", "size": 20}, {"id": "d6", "type": "box", "x": 162, "y": 314, "w": 70, "h": 32, "label": "3", "size": 20}, {"id": "v6", "type": "box", "x": 240, "y": 314, "w": 80, "h": 32, "label": "6", "size": 20}], "note": "행 7개가 분류별 **파티션 두 개**로 나뉘었어요. 행은 하나도 줄지 않아요. 이제 날짜 순서로 한 행씩 내려가며 누적합을 적어요.", "guess": {"ask": "account DAY 1의 RUNNING은?", "choices": ["3", "5", "8"], "answer": ["3"]}}, {"title": "account DAY 1", "add": [{"id": "fr", "type": "box", "x": 156, "y": 47, "w": 282, "h": 42, "tone": "blue"}, {"id": "s0", "type": "box", "x": 328, "y": 52, "w": 104, "h": 32, "label": "3", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 68, "label": "3 = 3", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 38, "label": "틀: DAY 1", "tone": "blue", "size": 18}], "note": "파티션 account의 첫 행이에요. 기본 틀은 '파티션 처음부터 지금 행까지'라서 이 행 하나뿐이에요. 누적값은 이 행의 값(**3**)과 같아요."}, {"title": "account DAY 2", "add": [{"id": "s0", "type": "box", "x": 328, "y": 52, "w": 104, "h": 32, "label": "3", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 47, "w": 282, "h": 82, "tone": "blue"}, {"id": "s1", "type": "box", "x": 328, "y": 92, "w": 104, "h": 32, "label": "8", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 108, "label": "3 + 5 = 8", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 78, "label": "틀: DAY 1–2", "tone": "blue", "size": 18}], "note": "지금 행이 한 칸 내려가자(DAY 2) 틀이 한 행 넓어졌어요. 틀 안의 값(3 + 5)을 더해 누적값(**8**)을 적어요.", "guess": {"ask": "DAY 3의 RUNNING은?", "choices": ["10", "13", "15"], "answer": ["13"]}}, {"title": "account DAY 3", "add": [{"id": "s1", "type": "box", "x": 328, "y": 92, "w": 104, "h": 32, "label": "8", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 47, "w": 282, "h": 122, "tone": "blue"}, {"id": "s2", "type": "box", "x": 328, "y": 132, "w": 104, "h": 32, "label": "13", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 148, "label": "3 + 5 + 5 = 13", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 118, "label": "틀: DAY 1–3", "tone": "blue", "size": 18}], "note": "지금 행이 한 칸 내려가자(DAY 3) 틀이 한 행 넓어졌어요. 틀 안의 값(3 + 5 + 5)을 더해 누적값(**13**)을 적어요."}, {"title": "account DAY 4", "add": [{"id": "s2", "type": "box", "x": 328, "y": 132, "w": 104, "h": 32, "label": "13", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 47, "w": 282, "h": 162, "tone": "blue"}, {"id": "s3", "type": "box", "x": 328, "y": 172, "w": 104, "h": 32, "label": "15", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 188, "label": "3 + 5 + 5 + 2 = 15", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 158, "label": "틀: DAY 1–4", "tone": "blue", "size": 18}], "note": "지금 행이 한 칸 내려가자(DAY 4) 틀이 한 행 넓어졌어요. 틀 안의 값(3 + 5 + 5 + 2)을 더해 누적값(**15**)을 적어요.", "guess": {"ask": "billing DAY 1의 RUNNING은?", "choices": ["4", "15", "19"], "answer": ["4"]}}, {"title": "billing DAY 1", "add": [{"id": "s3", "type": "box", "x": 328, "y": 172, "w": 104, "h": 32, "label": "15", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 229, "w": 282, "h": 42, "tone": "blue"}, {"id": "s4", "type": "box", "x": 328, "y": 234, "w": 104, "h": 32, "label": "4", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 250, "label": "4 = 4", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 220, "label": "틀: DAY 1", "tone": "blue", "size": 18}], "note": "파티션이 billing으로 바뀌었어요. 틀이 **처음부터 다시** 시작해서 account의 누적값(15)을 이어받지 않아요. 이 행의 값(4)이 곧 누적값이에요."}, {"title": "billing DAY 2", "add": [{"id": "s4", "type": "box", "x": 328, "y": 234, "w": 104, "h": 32, "label": "4", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 229, "w": 282, "h": 82, "tone": "blue"}, {"id": "s5", "type": "box", "x": 328, "y": 274, "w": 104, "h": 32, "label": "5", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 290, "label": "4 + 1 = 5", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 260, "label": "틀: DAY 1–2", "tone": "blue", "size": 18}], "note": "지금 행이 한 칸 내려가자(DAY 2) 틀이 한 행 넓어졌어요. 틀 안의 값(4 + 1)을 더해 누적값(**5**)을 적어요.", "guess": {"ask": "billing DAY 3의 RUNNING은?", "choices": ["6", "11", "26"], "answer": ["11"]}}, {"title": "billing DAY 3", "add": [{"id": "s5", "type": "box", "x": 328, "y": 274, "w": 104, "h": 32, "label": "5", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 229, "w": 282, "h": 122, "tone": "blue"}, {"id": "s6", "type": "box", "x": 328, "y": 314, "w": 104, "h": 32, "label": "11", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 330, "label": "4 + 1 + 6 = 11", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 300, "label": "틀: DAY 1–3", "tone": "blue", "size": 18}], "note": "지금 행이 한 칸 내려가자(DAY 3) 틀이 한 행 넓어졌어요. 틀 안의 값(4 + 1 + 6)을 더해 누적값(**11**)을 적어요."}, {"title": "끝", "remove": ["fr", "fx", "fd"], "add": [{"id": "s6", "type": "box", "x": 328, "y": 314, "w": 104, "h": 32, "label": "11", "size": 20}], "note": "행은 처음처럼 **7개 그대로**이고, 계산한 열 하나만 늘었어요. GROUP BY였다면 분류마다 한 줄로 접혀 2줄이 됐을 거예요."}]}
```
:::

파란 테두리가 지금 행의 틀이고, 빨간 칸이 방금 적은 누적값이에요. 오른쪽 식은 틀 안의 값을 더한 거예요. billing으로 넘어갈 때 틀이 줄어드는 순간을 눈여겨보세요.

같은 방법으로 전날 대비(`LAG`)와 순위 세 가지를 한 질의에 붙여 봤어요.

```sql
SELECT CATEGORY, DAY, VIEWS,
       SUM(VIEWS) OVER (PARTITION BY CATEGORY ORDER BY DAY)          AS RUNNING,
       VIEWS - LAG(VIEWS) OVER (PARTITION BY CATEGORY ORDER BY DAY)  AS DIFF,
       ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC) AS RN,
       RANK()       OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC) AS RNK,
       DENSE_RANK() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC) AS DRNK
FROM DAILY
ORDER BY CATEGORY, DAY;
```

실행 결과 (`sqlite3 -nullvalue NULL`, PostgreSQL 17도 같은 값)

```text
CATEGORY  DAY  VIEWS  RUNNING  DIFF  RN  RNK  DRNK
--------  ---  -----  -------  ----  --  ---  ----
account   1    3      3        NULL  3   3    2
account   2    5      8        2     1   1    1
account   3    5      13       0     2   1    1
account   4    2      15       -3    4   4    3
billing   1    4      4        NULL  2   2    2
billing   2    1      5        -3    3   3    3
billing   3    6      11       5     1   1    1
```

- **DIFF**는 오늘 값에서 앞 행 값을 뺀 거예요. 파티션의 첫 행은 앞 행이 없어서 NULL이에요.
- **순위**는 account를 VIEWS 큰 순서(5, 5, 3, 2)로 세웠어요. 동점인 DAY 2와 DAY 3에서 세 함수가 갈려요. VIEWS가 3인 DAY 1은 앞에 1등이 둘이라 `RANK`로는 3등이고, 건너뛰지 않는 `DENSE_RANK`로는 2등이에요.

## 왜 이렇게 돼요?

1. 윈도 함수는 `SELECT` 단계에서 계산돼요. 그때는 모든 행이 이미 있어서, 각 행이 파티션의 다른 행을 볼 수 있어요.
2. 결과를 행 하나에 값 하나로 붙이니까 행 수가 줄지 않아요. 그래서 "행의 원래 정보"와 "묶음의 정보"를 한 줄에서 함께 볼 수 있어요.
3. 파티션은 계산 범위를 자르고, 파티션 안 순서는 "앞"과 "지금까지"의 뜻을 정하고, 틀은 그중 몇 행을 넣을지 정해요. 세 가지가 따로 움직여서, 조합하면 순위·누적·이동 평균·전날 대비가 다 나와요.

::: why
GROUP BY가 "여러 행 → 한 줄"이라면 윈도 함수는 "여러 행 → 여러 행, 저마다 자기 묶음을 보고"예요.
:::

## 이럴 땐 조심해요

**WHERE에서는 못 써요.** WHERE가 SELECT보다 먼저 일하기 때문이에요. "분류마다 1등 날짜"는 한 겹 감싸서 걸러요. 동점일 때 하나를 정하려고 둘째 기준으로 `DAY`를 넣었어요. 위의 표를 만든 뒤 이어서 실행했어요.

```sql
SELECT CATEGORY, DAY, VIEWS FROM DAILY
WHERE ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC) = 1;
SELECT CATEGORY, DAY, VIEWS
FROM (SELECT D.*, ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC, DAY) AS RN
      FROM DAILY D) T
WHERE RN = 1;
```

실행 결과 (sqlite3)

```text
Parse error near line 4: misuse of window function ROW_NUMBER()
  SELECT CATEGORY, DAY, VIEWS FROM DAILY WHERE ROW_NUMBER() OVER (PARTITION BY C
                                 error here ---^
CATEGORY  DAY  VIEWS
--------  ---  -----
account   2    5
billing   3    6
```

PostgreSQL 17에서는 첫 문장이 `window functions are not allowed in WHERE` 오류였어요.

**동점과 기본 틀(RANGE)을 조심해요.** 파티션 안 `ORDER BY`만 쓰면 기본 틀은 `RANGE … CURRENT ROW`예요. 그래서 정렬 값이 같은 행(동료 행, peer)을 **한꺼번에** 넣어요. 한 행씩 누적하려면 `ROWS`를 직접 적어요.

```sql
SELECT DAY, VIEWS,
       SUM(VIEWS) OVER (ORDER BY VIEWS)                                                  AS RANGE_SUM,
       SUM(VIEWS) OVER (ORDER BY VIEWS ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ROWS_SUM
FROM DAILY WHERE CATEGORY = 'account'
ORDER BY VIEWS, DAY;
```

실행 결과 (sqlite3, PostgreSQL 17도 같은 값)

```text
DAY  VIEWS  RANGE_SUM  ROWS_SUM
---  -----  ---------  --------
4    2      2          2
1    3      5          5
2    5      15         10
3    5      15         15
```

- **동점의 ROW_NUMBER는 약속이 없어요.** 위 결과에서 DAY 2가 1번을 받은 건 이번 실행의 우연이에요. "하나만 고르기"에는 둘째 정렬 기준을 꼭 넣어요. "동점 모두"가 필요하면 `RANK() = 1`로 걸러요.
- **GROUP BY와 함께 쓰면** 윈도 함수는 그룹을 접은 뒤의 줄을 봐요. 그래서 `RANK() OVER (ORDER BY COUNT(*) DESC)`처럼 집계 결과에 순위를 붙일 수 있어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**GROUP BY + SUM**

분류마다 한 줄로 접어요. 7행이 2행(account 15, billing 11)이 돼요. 날짜별 행은 사라져요.
:::
::: col
**SUM() OVER (PARTITION BY …)**

7행을 그대로 두고, 행마다 자기 분류의 합을 옆에 붙여요. `ORDER BY`를 더하면 누적합이 돼요.
:::
::::

은행 통장의 거래 내역을 떠올려 보세요. 거래마다 한 줄이 있고, 맨 오른쪽 "잔액" 칸이 그 거래까지의 누적이에요. 줄은 줄지 않고 누적 값만 옆에 붙죠. 통장이 여러 개라면 통장마다 잔액을 따로 셀 거예요. 그게 파티션이에요.

::: fold
**JavaScript를 안다면**

분류별 누적값을 객체에 들고 한 행씩 더하면 같은 일을 해요. 파티션마다 누적 상태를 따로 들고 다니는 게 핵심이에요. 다른 점은 SQL에서는 순서를 `OVER (ORDER BY …)`로 선언하면 되고, 여기서는 입력이 이미 날짜순이어야 한다는 거예요.

```javascript
const rows = [["account", 1, 3], ["account", 2, 5], ["account", 3, 5], ["account", 4, 2],
  ["billing", 1, 4], ["billing", 2, 1], ["billing", 3, 6]].map(([category, day, views]) => ({ category, day, views }));

const run = {};                                   // 파티션마다 누적값 하나
for (const r of rows) {                           // 이미 DAY 순서예요
  run[r.category] = (run[r.category] ?? 0) + r.views;
  r.running = run[r.category];
}
console.log(rows.map(r => `${r.category} ${r.day} ${r.views} ${r.running}`).join("\n"));
```

실행 결과

```text
account 1 3 3
account 2 5 8
account 3 5 13
account 4 2 15
billing 1 4 4
billing 2 1 5
billing 3 6 11
```
:::

## 스스로 확인해 봐요

::: check
`SUM(VIEWS) OVER (PARTITION BY CATEGORY)`처럼 파티션 안 `ORDER BY`를 빼면 RUNNING 열은 어떻게 될까요? 그림의 틀이 어떻게 바뀔지 먼저 떠올려 보세요.

틀이 늘 파티션 전체가 돼요. 그래서 같은 분류의 모든 행에 그 분류의 총합이 붙어요. account는 네 행 모두 15, billing은 세 행 모두 11이에요.
:::

::: check
VIEWS가 5, 5, 5, 1인 파티션에서 `ROW_NUMBER`, `RANK`, `DENSE_RANK`를 손으로 매겨 보세요.

`ROW_NUMBER`는 1, 2, 3, 4. `RANK`는 1, 1, 1, 4. `DENSE_RANK`는 1, 1, 1, 2예요.
:::

::: check
"분류마다 열람 수 1등 날짜 하나"를 안 보고 써 보세요. 왜 바로 WHERE에 쓸 수 없는지도 내 말로 설명해 보세요.

서브쿼리 안에서 `ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC, DAY) AS RN`을 붙이고, 바깥에서 `WHERE RN = 1`로 걸러요. 윈도 함수는 SELECT 단계에서 계산되는데 WHERE는 그보다 먼저 일하기 때문이에요.
:::
