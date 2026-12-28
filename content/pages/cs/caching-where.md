---
{
  "title": "캐싱, 어디에 둘까",
  "titleEn": "Caching · In-Memory, Shared, Disk",
  "summary": "비싼 결과의 사본을 서버 메모리, 공유 캐시, 디스크 중 어디에 둘지 정하는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cache","redis","performance","backend"],
  "links": [
    {"to":"cs/memory-hierarchy","kind":"builds_on","reason":"작고 빠른 곳에 사본을 두고 없으면 아래층으로 내려가는 규칙이 CPU 캐시와 똑같아요. 여기서는 그 층이 서버 메모리, 공유 캐시, 데이터베이스예요."},
    {"to":"cs/cache-lifetime","kind":"then","reason":"어디에 둘지 정했다면 다음 질문은 언제까지 믿을지예요. 만료 시간, 지우기, 꽉 찼을 때 버리는 규칙을 이어서 봐요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"브라우저와 CDN은 서버까지 오기 전에 답하는 캐시예요. 모두에게 같은 이미지나 공개 페이지라면 서버 안 캐시보다 여기가 먼저예요."},
    {"to":"data-db/cache-consistency","kind":"related","reason":"공유 캐시와 데이터베이스 사이에서 읽기와 쓰기가 엇갈리면 낡은 값이 남아요. 그 경쟁을 막는 순서와 번호표를 자세히 다뤄요."},
    {"to":"algorithms/hash-table","kind":"builds_on","reason":"서버 메모리 캐시는 대개 키로 값을 바로 꺼내는 해시 테이블 하나예요. 키를 무엇으로 만들지가 캐시 설계의 절반이에요."}
  ],
  "sources": [
    {"title":"Caching challenges and strategies (Amazon Builders' Library)","url":"https://aws.amazon.com/builders-library/caching-challenges-and-strategies/","publisher":"Amazon Web Services","kind":"article","accessed":"2026-12-28"},
    {"title":"Database caching best practices","url":"https://aws.amazon.com/caching/best-practices/","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-28"},
    {"title":"Module ngx_http_proxy_module: proxy_cache_path","url":"https://nginx.org/en/docs/http/ngx_http_proxy_module.html","publisher":"nginx","kind":"official","accessed":"2026-12-28"},
    {"title":"Redis persistence","url":"https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/","publisher":"Redis","kind":"official","accessed":"2026-12-28"},
    {"title":"Memory management concepts: Page cache","url":"https://docs.kernel.org/admin-guide/mm/concepts.html","publisher":"The Linux Kernel documentation","kind":"official","accessed":"2026-12-28"},
    {"title":"functools: lru_cache","url":"https://docs.python.org/3/library/functools.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-28"}
  ]
}
---
## 왜 필요해요?

쇼핑몰의 인기 상품 페이지를 1초에 100명이 열어요. 상품 정보는 하루에 한 번 바뀔까 말까인데, 데이터베이스는 똑같은 질문에 100번씩 똑같은 답을 만들어요. 느리고, 비싸고, 사람이 몰리면 쓰러져요.

답을 한 번 만든 뒤 **가까운 곳에 사본**을 두면 이 일이 거의 사라져요. 이게 캐싱이에요. 그런데 막상 하려면 바로 막혀요. 서버 메모리에 둘까요, Redis일까요, 디스크일까요? 장소마다 빠르기, 함께 쓰는 범위, 껐다 켰을 때 남는지가 달라요.

## 이름부터 알고 가요

- **캐시(Cache)**: 원본보다 가까운 곳에 둔 사본이에요. 진짜 값은 원본에 있고, 사본은 언제 사라져도 괜찮아야 해요.
- **적중(Hit)과 부재(Miss)**: 찾는 값이 캐시에 있으면 적중, 없으면 부재예요. 전체 가운데 적중의 비율이 **적중률(Hit Ratio)**이에요.
- **인메모리 캐시(In-Memory Cache)**: 서버 프로그램이 자기 메모리에 두는 사본이에요. 로컬 캐시라고도 해요.
- **공유 캐시(Shared Cache)**: 여러 서버가 네트워크로 함께 쓰는 캐시예요. Redis와 Memcached가 대표예요.
- **디스크 캐시(Disk Cache)**: 파일로 저장해 두는 사본이에요.
- **차가운 시작(Cold Start)**: 캐시가 텅 빈 채로 시작해서 요청이 모두 원본으로 몰리는 때예요.

요리에 빗대면 손에 든 양념(인메모리), 식구가 함께 쓰는 냉장고(공유 캐시), 창고(디스크), 시장(원본)이에요. 가까울수록 빠르지만 조금밖에 못 둬요.

## 처음엔 이렇게 생겼어요

서버 두 대가 같은 쇼핑몰을 맡고 있고, 요청은 둘 중 아무 데나 가요. 캐시는 모두 비어 있어요. 걸리는 시간은 설명을 위해 이렇게 정할게요.

| 어디를 보나 | 한 번 보는 데 |
|---|---|
| 서버 자기 메모리 | 1ms |
| 공유 캐시(네트워크 너머) | 5ms |
| 데이터베이스에서 만들기 | 100ms |

## 한 칸씩 따라가 봐요

규칙은 하나예요. **가까운 곳부터 찾고, 없으면 한 층 내려가고, 돌아오는 길에 지나온 층마다 사본을 남겨요.**

::: sketch
```json
{"caption": "서버 두 대와 공유 캐시: 같은 상품을 네 번 찾는 동안 (설명용 시간)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "처음", "add": [{"id": "tA", "type": "text", "x": 24, "y": 66, "label": "서버 A의 메모리 · 1ms", "tone": "gray", "size": 17}, {"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "비어 있음", "tone": "gray", "size": 18}, {"id": "tB", "type": "text", "x": 336, "y": 66, "label": "서버 B의 메모리 · 1ms", "tone": "gray", "size": 17}, {"id": "mB", "type": "box", "x": 336, "y": 84, "w": 280, "h": 46, "label": "비어 있음", "tone": "gray", "size": 18}, {"id": "tS", "type": "text", "x": 24, "y": 178, "label": "공유 캐시 · 5ms", "tone": "gray", "size": 17}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "비어 있음", "tone": "gray", "size": 18}, {"id": "tD", "type": "text", "x": 24, "y": 290, "label": "데이터베이스 · 100ms", "tone": "gray", "size": 17}, {"id": "mD", "type": "box", "x": 24, "y": 308, "w": 592, "h": 46, "label": "운동화 원본", "size": 18}], "note": "모든 캐시가 비어 있고 진짜 값은 데이터베이스에만 있어요."}, {"title": "첫 요청, 서버 A", "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "운동화 사본", "tone": "red", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "운동화 사본", "tone": "red", "size": 18}, {"id": "mD", "type": "box", "x": 24, "y": 308, "w": 592, "h": 46, "label": "운동화 원본", "tone": "blue", "size": 18}, {"id": "r0", "type": "arrow", "x": 270, "y": 22, "x2": 270, "y2": 80, "tone": "red"}, {"id": "rt", "type": "text", "x": 160, "y": 28, "label": "손님 요청", "tone": "gray", "size": 17}, {"id": "r1", "type": "arrow", "x": 270, "y": 134, "x2": 270, "y2": 192, "tone": "red"}, {"id": "r2", "type": "arrow", "x": 270, "y": 246, "x2": 270, "y2": 304, "tone": "blue"}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "1 + 5 + 100 = 106ms", "tone": "red", "size": 23}], "note": "내 메모리에도, 공유 캐시에도 없어서 데이터베이스까지 내려가요. 1 + 5 + 100 = **106ms**가 걸렸고, 돌아오면서 ==두 곳에 사본==을 남겼어요.", "guess": {"ask": "같은 서버 A에 또 물으면 얼마나 걸릴까요?", "choices": ["1ms", "6ms", "106ms"], "answer": ["1ms"]}}, {"title": "두 번째, 서버 A", "remove": ["r1", "r2"], "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "운동화 사본", "tone": "blue", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "운동화 사본", "size": 18}, {"id": "mD", "type": "box", "x": 24, "y": 308, "w": 592, "h": 46, "label": "운동화 원본", "size": 18}, {"id": "r0", "type": "arrow", "x": 270, "y": 22, "x2": 270, "y2": 80, "tone": "blue"}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "1ms", "tone": "blue", "size": 23}], "note": "이번엔 서버 A의 메모리에 바로 있어요. ==1ms==면 끝이에요.", "guess": {"ask": "이번엔 서버 B예요. 얼마나 걸릴까요?", "choices": ["1ms", "6ms", "106ms"], "answer": ["6ms"]}}, {"title": "세 번째, 서버 B", "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "운동화 사본", "size": 18}, {"id": "mB", "type": "box", "x": 336, "y": 84, "w": 280, "h": 46, "label": "운동화 사본", "tone": "red", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "운동화 사본", "tone": "blue", "size": 18}, {"id": "r0", "type": "arrow", "x": 582, "y": 22, "x2": 582, "y2": 80, "tone": "red"}, {"id": "rt", "type": "text", "x": 472, "y": 28, "label": "손님 요청", "tone": "gray", "size": 17}, {"id": "r1", "type": "arrow", "x": 582, "y": 134, "x2": 582, "y2": 192, "tone": "blue"}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "1 + 5 = 6ms", "tone": "blue", "size": 23}], "note": "서버 B의 메모리는 비어 있지만 A가 공유 캐시에 남긴 사본이 있어요. 1 + 5 = **6ms**이고, ==데이터베이스는 가지 않아요==.", "guess": {"ask": "서버 A를 다시 켜면 어느 사본이 사라질까요?", "choices": ["A의 메모리", "공유 캐시", "둘 다"], "answer": ["A의 메모리"]}}, {"title": "서버 A 재시작", "remove": ["r0", "rt", "r1"], "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "비어 있음", "tone": "red", "size": 18}, {"id": "mB", "type": "box", "x": 336, "y": 84, "w": 280, "h": 46, "label": "운동화 사본", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "운동화 사본", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "서버 A를 다시 켰어요", "tone": "red", "size": 21}], "note": "새 버전을 배포하느라 서버 A를 다시 켰어요. 자기 메모리의 사본은 ==사라졌지만== 공유 캐시는 그대로예요.", "guess": {"ask": "다시 켠 서버 A에 물으면?", "choices": ["1ms", "6ms", "106ms"], "answer": ["6ms"]}}, {"title": "네 번째, 서버 A", "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "운동화 사본", "tone": "red", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "운동화 사본", "tone": "blue", "size": 18}, {"id": "r0", "type": "arrow", "x": 270, "y": 22, "x2": 270, "y2": 80, "tone": "red"}, {"id": "rt", "type": "text", "x": 160, "y": 28, "label": "손님 요청", "tone": "gray", "size": 17}, {"id": "r1", "type": "arrow", "x": 270, "y": 134, "x2": 270, "y2": 192, "tone": "blue"}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "1 + 5 = 6ms", "tone": "blue", "size": 23}], "note": "공유 캐시가 받아 줘서 **6ms**예요. 네 번 요청에 모두 119ms, 데이터베이스는 ==한 번==만 일했어요. 캐시가 없었다면 400ms에 네 번이에요."}]}
```
:::

빨간 길은 없어서 더 내려간 길이고, 파란 길은 거기서 찾아 멈춘 길이에요. 마지막 줄이 이번 요청에 걸린 시간이에요.

```python
COST = {"메모리": 1, "공유": 5, "DB": 100}            # ms, 설명용 숫자
memory = {"A": {}, "B": {}}                          # 서버마다 따로
shared = {}                                          # 서버들이 함께
db = {"상품7": "운동화 59,000원"}
db_visits = 0

def get(server, key):
    global db_visits
    ms = COST["메모리"]
    if key in memory[server]:
        return ms, "내 메모리에서 찾음"
    ms += COST["공유"]
    if key in shared:
        memory[server][key] = shared[key]            # 돌아오는 길에 사본 남기기
        return ms, "공유 캐시에서 찾음"
    ms += COST["DB"]
    db_visits += 1
    shared[key] = memory[server][key] = db[key]
    return ms, "DB에서 만듦"

total = 0
for step in ["A", "A", "B", "A 재시작", "A"]:
    if step == "A 재시작":
        memory["A"].clear()
        print("서버 A 재시작: 메모리가 비었어요")
        continue
    ms, where = get(step, "상품7")
    total += ms
    print(f"서버 {step}: {where}, {ms}ms")
print(f"모두 {total}ms, DB는 {db_visits}번 (캐시가 없으면 400ms, 4번)")

for hit in (0.5, 0.9, 0.99):
    print(f"공유 캐시 적중률 {hit:.0%} → 평균 {hit * 5 + (1 - hit) * 105:.0f}ms")
```

실행 결과

```text
서버 A: DB에서 만듦, 106ms
서버 A: 내 메모리에서 찾음, 1ms
서버 B: 공유 캐시에서 찾음, 6ms
서버 A 재시작: 메모리가 비었어요
서버 A: 공유 캐시에서 찾음, 6ms
모두 119ms, DB는 1번 (캐시가 없으면 400ms, 4번)
공유 캐시 적중률 50% → 평균 55ms
공유 캐시 적중률 90% → 평균 15ms
공유 캐시 적중률 99% → 평균 6ms
```

### 어디에 둘지 고르는 표

| 어디 | 누가 함께 쓰나 | 껐다 켜면 | 잘 맞는 것 | 약한 점 |
|---|---|---|---|---|
| 브라우저·CDN | 한 사람, 또는 그 지역 모두 | 대체로 남아요 | 이미지, 글꼴, 누구에게나 같은 페이지 | 이미 나눠 준 사본을 거둬들이기 어려워요 |
| 서버 메모리 | 그 서버 프로그램만 | 사라져요 | 작고 아주 자주 읽는 값: 설정, 분류 목록 | 서버마다 값이 다를 수 있어요 |
| 공유 캐시(Redis 등) | 모든 서버 | 서버를 다시 켜도 남아요 | DB 조회 결과, 인기 상품 | 돌볼 기계가 하나 더 늘어요 |
| 디스크 | 그 컴퓨터 | 남아요 | 크고 다시 만들기 비싼 것: 줄인 이미지, PDF, 빌드 결과 | 메모리보다 느려요 |

**인메모리일까요, 디스크일까요?** 웹 서비스에서 값 하나를 자주 꺼내는 일이라면 메모리 쪽(서버 메모리나 Redis)이 먼저예요. 덩치가 크거나 다시 만드는 데 오래 걸리면 디스크가 나아요. 둘을 섞기도 해요. Nginx는 응답 본문을 디스크의 파일로 두고, 찾는 데 쓰는 키 목록은 메모리에 둬요.

### 처음 해 본다면 이 순서로

1. **재요.** 어떤 요청이 느리고, 같은 답을 몇 번이나 만들고 있나요?
2. 모두에게 같은 파일이면 브라우저와 CDN에 맡겨요. 서버까지 오지도 않아요.
3. 서버가 한 대거나, 잠깐 서로 달라도 되는 작은 값이면 서버 메모리에 둬요. 코드 몇 줄이면 돼요.
4. 서버가 여러 대고 원본이 힘들어하면 공유 캐시를 둬요.
5. 모든 사본에 만료 시간을 붙여요.

## 왜 이렇게 돼요?

1. 원본이 비싼 까닭은 거리와 계산이에요. 사본을 가까이 두면 둘 다 건너뛰어요.
2. 가까운 곳은 좁아요. 서버 메모리는 프로그램과 나눠 쓰니까요. 그래서 자주 찾는 것만 올려 둬요.
3. 서버 메모리는 서버마다 따로라서, 서버가 10대면 같은 값을 원본에 10번 물어요. 공유 캐시는 한 번이면 돼요.
4. 평균 시간은 적중률이 정해요. 위 결과에서 90%와 99%는 비슷해 보이지만, 원본으로 가는 요청은 10%에서 1%로 **10분의 1**이 돼요. 캐시가 원본을 지켜 준다는 말이 이 뜻이에요.

## 이럴 땐 조심해요

- **캐시가 없으면 못 버티는 서비스.** 캐시 덕에 원본을 줄여 놓으면, 캐시가 꺼진 날 요청이 한꺼번에 몰려 원본까지 쓰러져요. 아마존은 캐시를 끈 채로도 시험해 본다고 해요.
- **개인 정보가 섞이는 사고.** 키를 `내정보`로만 만들면 앞사람의 정보가 다음 사람에게 보여요. 사람마다 다른 값은 키에 사용자 번호를 넣고, 공유되는 곳에는 되도록 두지 않아요.
- **거의 안 겹치는 요청.** 사람마다 검색어가 다 다르면 적중률이 바닥이에요. 메모리만 쓰고 얻는 게 없어요.
- **서버마다 다른 답.** 서버 A의 메모리는 새 값, B의 메모리는 옛 값이면 새로고침할 때마다 화면이 왔다 갔다 해요. 눈에 띄면 안 되는 값은 공유 캐시로 옮기거나 만료를 짧게 해요.
- **Redis도 사라질 수 있어요.** Redis는 메모리에 두는 저장소예요. 디스크에 남기는 설정(RDB, AOF)이 따로 있고, 캐시로만 쓸 땐 끄기도 해요. 잃으면 안 되는 값의 유일한 자리가 되면 안 돼요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**앱이 직접 챙겨요 (Cache-Aside)**

- 앱이 캐시를 보고, 없으면 원본을 읽고, 캐시에 넣어요
- 가장 흔한 방식이에요
- 캐시가 꺼져도 앱이 원본으로 돌아갈 수 있어요
:::
::: col
**캐시가 대신 챙겨요 (Read-Through)**

- 앱은 캐시에만 물어요. 원본에는 캐시가 다녀와요
- CDN과 Nginx가 이 모양이에요
- 앱 코드는 간단하지만 캐시가 꺼지면 길이 막혀요
:::
::::

"디스크는 무조건 느리다"도 꼭 맞지는 않아요. 리눅스는 읽은 파일을 **페이지 캐시(Page Cache)**라는 메모리에 남겨 둬서, 방금 읽은 파일은 다시 읽을 때 디스크까지 가지 않아요.

## 스스로 확인해 봐요

::: check
서버 메모리에만 캐시를 뒀는데 서버를 2대에서 20대로 늘렸어요. 원본으로 가는 요청은 어떻게 될까요?

늘어요. 메모리가 서버마다 따로라서, 같은 값을 서버 20대가 저마다 한 번씩 원본에 물어요. 공유 캐시를 두면 한 번으로 줄어요.
:::

::: check
사용자가 올린 사진을 작게 줄이는 데 2초가 걸려요. 줄인 사진은 어디에 두는 게 좋을까요?

크고 다시 만들기 비싼 결과라 디스크(또는 파일 저장소)에 두고, 앞에서 CDN이 나눠 주게 하면 좋아요. 메모리에 두면 금방 꽉 차요.
:::

::: check
적중률이 95%에서 90%로 떨어졌어요. 별일 아닐까요?

원본으로 가는 요청이 5%에서 10%로 **두 배**가 된 거예요. 원본이 아슬아슬했다면 큰일이에요. 적중률은 부재 쪽에서 읽어야 해요.
:::

::: check
안 보고 해 보기: 위의 `get` 함수를 종이에 다시 써 보세요. 사본을 남기는 줄은 몇 군데인가요?

두 군데예요. 공유 캐시에서 찾았을 때 내 메모리에, DB에서 만들었을 때 공유 캐시와 내 메모리에 남겨요.
:::
