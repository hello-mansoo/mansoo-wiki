---
{
  "title": "캐시는 언제까지 유효할까",
  "titleEn": "Cache Lifetime · TTL, Invalidation, Eviction",
  "summary": "사본이 캐시에서 사라지는 세 가지 길, 만료·지우기·밀려나기와 시간을 정하는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cache","ttl","lru","eviction","invalidation"],
  "links": [
    {"to":"cs/caching-where","kind":"builds_on","reason":"사본을 메모리, 공유 캐시, 디스크 중 어디에 둘지 먼저 정해야 그 자리에 맞는 만료 시간과 버리는 규칙을 고를 수 있어요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"브라우저와 CDN에서는 같은 만료 규칙을 Cache-Control 헤더로 적어요. 지난 사본을 ETag로 다시 확인하는 방법도 그쪽에서 다뤄요."},
    {"to":"data-db/cache-consistency","kind":"then","reason":"원본을 고친 뒤 사본을 지우는 사이에 다른 읽기가 끼어들면 옛 값이 되살아나요. 그 경쟁이 생기는 순서와 막는 법을 이어서 봐요."},
    {"to":"algorithms/linked-list","kind":"applies","reason":"가장 오래 안 쓴 것을 버리는 LRU는 해시 테이블과 양방향 연결 리스트를 묶어, 꺼내기와 순서 바꾸기를 모두 한 번에 끝내요."},
    {"to":"algorithms/memoization-tabulation","kind":"contrasts","reason":"메모이제이션은 입력이 같으면 답이 영원히 같아서 만료가 필요 없어요. 캐시는 원본이 바뀌기 때문에 언제까지 믿을지를 정해야 해요."}
  ],
  "sources": [
    {"title":"Caching challenges and strategies (Amazon Builders' Library)","url":"https://aws.amazon.com/builders-library/caching-challenges-and-strategies/","publisher":"Amazon Web Services","kind":"article","accessed":"2026-12-28"},
    {"title":"Database caching best practices: TTL, evictions, the thundering herd","url":"https://aws.amazon.com/caching/best-practices/","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-28"},
    {"title":"Key eviction","url":"https://redis.io/docs/latest/develop/reference/eviction/","publisher":"Redis","kind":"official","accessed":"2026-12-28"},
    {"title":"EXPIRE: How Redis expires keys","url":"https://redis.io/docs/latest/commands/expire/","publisher":"Redis","kind":"official","accessed":"2026-12-28"},
    {"title":"Module ngx_http_proxy_module: proxy_cache_valid, proxy_cache_lock","url":"https://nginx.org/en/docs/http/ngx_http_proxy_module.html","publisher":"nginx","kind":"official","accessed":"2026-12-28"},
    {"title":"HTTP caching (cache busting)","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching","publisher":"Mozilla","kind":"official","accessed":"2026-12-28"},
    {"title":"RFC 5861 HTTP Cache-Control Extensions for Stale Content","url":"https://www.rfc-editor.org/rfc/rfc5861","publisher":"IETF","kind":"official","accessed":"2026-12-28"},
    {"title":"functools: lru_cache","url":"https://docs.python.org/3/library/functools.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-28"}
  ]
}
---
## 왜 필요해요?

세일을 시작해서 가방 값을 3만 원에서 2만 원으로 내렸어요. 그런데 손님 화면에는 아직 3만 원이에요. 사본이 옛 값을 들고 있는 거예요.

그렇다고 사본을 1초마다 버리면 캐시를 둔 보람이 없을까요? 반대로 영원히 두면 메모리가 꽉 차고 틀린 값이 남아요. 캐싱에서 정말 어려운 건 넣는 일이 아니라 **언제 버릴지** 정하는 일이에요.

## 이름부터 알고 가요

- **만료 시간(Time To Live, TTL)**: 사본을 믿어도 되는 기간이에요. 지나면 없는 것으로 쳐요.
- **무효화(Invalidation)**: 원본이 바뀌었을 때 사본을 일부러 지우는 일이에요.
- **내보내기(Eviction)**: 자리가 꽉 차서 아직 쓸 만한 사본을 버리는 일이에요.
- **LRU(Least Recently Used)**: 가장 오래 안 쓴 것부터 내보내는 규칙이에요. 가장 흔히 써요.
- **LFU(Least Frequently Used)**: 가장 적게 쓴 것부터 내보내는 규칙이에요.
- **낡은 값(Stale Value)**: 원본은 바뀌었는데 사본에 남아 있는 옛 값이에요.

냉장고로 생각하면, 유통기한이 지나 버리는 게 만료, "그 우유 상했대"라는 연락을 받고 버리는 게 무효화, 자리가 없어서 안 먹는 반찬을 치우는 게 내보내기예요.

## 처음엔 이렇게 생겼어요

- 캐시에는 자리가 **두 칸**뿐이고 지금은 비어 있어요.
- 넣은 사본은 **60초** 동안 믿어요. 넣은 때부터 재고, 다시 읽어도 늘어나지 않아요.
- 자리가 없으면 LRU 규칙으로 한 칸을 비워요.
- 원본의 값은 가방 3만 원, 모자 1만 원, 신발 5만 원이에요.

## 한 칸씩 따라가 봐요

사본이 사라지는 세 가지 길을 한 번씩 만나요.

::: sketch
```json
{"caption": "두 칸짜리 캐시에서 사본이 사라지는 세 가지 길: 내보내기, 지우기, 만료", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "처음", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "시작 전", "tone": "blue", "size": 21}, {"id": "tc", "type": "text", "x": 24, "y": 76, "label": "캐시 (두 칸, 오른쪽이 방금 쓴 것)", "tone": "gray", "size": 17}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "비어 있음", "tone": "gray", "size": 18}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "비어 있음", "tone": "gray", "size": 18}, {"id": "l", "type": "line", "x": 24, "y": 280, "x2": 616, "y2": 280, "tone": "gray"}, {"id": "to", "type": "text", "x": 24, "y": 306, "label": "원본", "tone": "gray", "size": 17}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "가방 3만 원", "size": 18}, {"id": "o1", "type": "box", "x": 226, "y": 324, "w": 188, "h": 50, "label": "모자 1만 원", "size": 18}, {"id": "o2", "type": "box", "x": 428, "y": 324, "w": 188, "h": 50, "label": "신발 5만 원", "size": 18}], "note": "캐시는 두 칸이고 비어 있어요. 넣은 사본은 ==60초== 동안 믿기로 했어요."}, {"title": "가방을 찾아요", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "0초 · 가방 값을 찾아요", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "가방 3만 원", "tone": "red", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "60초까지 믿어요", "tone": "red", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "없어서 원본에 다녀와요", "tone": "red", "size": 21}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "가방 3만 원", "tone": "blue", "size": 18}], "note": "없어서 원본에 다녀와요. 0초에 넣었으니 ==60초까지== 믿어요."}, {"title": "모자를 찾아요", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "10초 · 모자 값을 찾아요", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "가방 3만 원", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "60초까지 믿어요", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "모자 1만 원", "tone": "red", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "70초까지 믿어요", "tone": "red", "size": 17}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "가방 3만 원", "size": 18}, {"id": "o1", "type": "box", "x": 226, "y": 324, "w": 188, "h": 50, "label": "모자 1만 원", "tone": "blue", "size": 18}], "note": "모자도 없어서 원본에서 가져왔어요. 이제 두 칸이 다 찼어요.", "guess": {"ask": "20초에 가방을 찾으면?", "choices": ["적중", "없음"], "answer": ["적중"]}}, {"title": "가방을 또 찾아요", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "20초 · 가방 값을 찾아요", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "모자 1만 원", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "70초까지 믿어요", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "가방 3만 원", "tone": "blue", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "60초까지 믿어요", "tone": "blue", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "적중! 원본에 안 가요", "tone": "blue", "size": 21}, {"id": "o1", "type": "box", "x": 226, "y": 324, "w": 188, "h": 50, "label": "모자 1만 원", "size": 18}], "note": "가방이 캐시에 있어요. ==적중==이에요. 방금 썼으니 오른쪽으로 옮기지만, 믿는 시간은 60초까지 그대로예요.", "guess": {"ask": "신발을 넣을 자리가 없어요. 누가 나갈까요?", "choices": ["가방", "모자"], "answer": ["모자"]}}, {"title": "신발: 자리가 없어요", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "30초 · 신발 값을 찾아요", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "가방 3만 원", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "60초까지 믿어요", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "신발 5만 원", "tone": "red", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "90초까지 믿어요", "tone": "red", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "없어서 원본에 다녀와요", "tone": "red", "size": 21}, {"id": "o", "type": "text", "x": 24, "y": 250, "label": "자리가 없어 모자를 내보내요 (LRU)", "tone": "red", "size": 19}, {"id": "o2", "type": "box", "x": 428, "y": 324, "w": 188, "h": 50, "label": "신발 5만 원", "tone": "blue", "size": 18}], "note": "신발은 없고 자리도 없어요. 가장 오래 안 쓴 모자를 버려요. 이게 ==내보내기==예요. 모자는 아직 70초까지 믿을 수 있었는데도요.", "guess": {"ask": "원본의 가방 값이 바뀌면 사본은?", "choices": ["저절로 바뀌어요", "지워 줘야 해요"], "answer": ["지워 줘야 해요"]}}, {"title": "가방 값이 바뀌어요", "remove": ["e1", "o"], "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "40초 · 가방 값이 바뀜", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "신발 5만 원", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "90초까지 믿어요", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "비어 있음", "tone": "gray", "size": 18}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "원본을 고치고 사본을 지웠어요", "tone": "red", "size": 21}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "가방 2만 원", "tone": "red", "size": 18}, {"id": "o2", "type": "box", "x": 428, "y": 324, "w": 188, "h": 50, "label": "신발 5만 원", "size": 18}], "note": "가방이 세일을 시작해 원본이 2만 원이 됐어요. 바꾼 쪽이 사본을 바로 지워요. 이게 ==무효화==예요."}, {"title": "가방을 다시 찾아요", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "45초 · 가방 값을 찾아요", "tone": "blue", "size": 21}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "가방 2만 원", "tone": "red", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "105초까지 믿어요", "tone": "red", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "없어서 원본에 다녀와요", "tone": "red", "size": 21}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "가방 2만 원", "tone": "blue", "size": 18}], "note": "사본이 없으니 원본에서 새 값 **2만 원**을 받아요. 안 지웠다면 손님은 60초까지 3만 원을 봤을 거예요.", "guess": {"ask": "90초까지인 신발을 95초에 찾으면?", "choices": ["적중", "만료"], "answer": ["만료"]}}, {"title": "신발의 만료", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "95초 · 신발 값을 찾아요", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "가방 2만 원", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "105초까지 믿어요", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "신발 5만 원", "tone": "red", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "155초까지 믿어요", "tone": "red", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "90초가 지나 만료, 다시 받아요", "tone": "red", "size": 21}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "가방 2만 원", "size": 18}, {"id": "o2", "type": "box", "x": 428, "y": 324, "w": 188, "h": 50, "label": "신발 5만 원", "tone": "blue", "size": 18}], "note": "신발 사본은 자리에 있지만 90초까지만 믿기로 했어요. 지금은 95초라 ==만료==예요. 값이 그대로여도 다시 확인하고 155초까지 믿어요."}]}
```
:::

왼쪽 칸이 더 오래 안 쓴 사본, 오른쪽 칸이 방금 쓴 사본이에요. 칸 아래에 언제까지 믿는지 적었어요.

```python
from collections import OrderedDict

TTL, ROOM = 60, 2
origin = {"가방": 3, "모자": 1, "신발": 5}             # 만 원
cache = OrderedDict()                                # 앞쪽이 가장 오래 안 쓴 것

def read(t, name):
    if name in cache and t < cache[name][1]:
        cache.move_to_end(name)                      # 방금 썼으니 맨 뒤로
        return f"적중 {cache[name][0]}만 원 (남은 {cache[name][1] - t}초)"
    why = "만료" if name in cache else "없음"
    cache.pop(name, None)
    out = ""
    if len(cache) == ROOM:
        out = f", 자리가 없어 {cache.popitem(last=False)[0]} 내보냄"
    cache[name] = (origin[name], t + TTL)
    return f"{why} → 원본에서 {origin[name]}만 원{out}, {t + TTL}초까지"

def change(t, name, price):
    origin[name] = price
    cache.pop(name, None)                            # 원본을 고친 다음 사본을 지워요
    return f"원본을 {price}만 원으로, 사본 지움"

for t, name, price in [(0, "가방", 0), (10, "모자", 0), (20, "가방", 0), (30, "신발", 0),
                       (40, "가방", 2), (45, "가방", 0), (95, "신발", 0)]:
    print(f"{t}초 {name}:", change(t, name, price) if price else read(t, name))
```

실행 결과

```text
0초 가방: 없음 → 원본에서 3만 원, 60초까지
10초 모자: 없음 → 원본에서 1만 원, 70초까지
20초 가방: 적중 3만 원 (남은 40초)
30초 신발: 없음 → 원본에서 5만 원, 자리가 없어 모자 내보냄, 90초까지
40초 가방: 원본을 2만 원으로, 사본 지움
45초 가방: 없음 → 원본에서 2만 원, 105초까지
95초 신발: 만료 → 원본에서 5만 원, 155초까지
```

40초에 사본을 지우지 않았다면 어땠을까요? 45초의 손님은 3만 원을 봤을 거고, 60초가 되어야 바른 값이 보였을 거예요. **만료 시간은 지우기를 깜빡했을 때 낡은 값이 살아남는 최대 시간**이기도 해요.

### 만료 시간은 어떻게 정할까요?

질문을 바꾸면 쉬워요. "몇 초로 할까?"가 아니라 **"이 값이 얼마나 낡아도 괜찮을까?"**예요.

| 무엇 | 출발점 | 까닭 |
|---|---|---|
| 이름에 버전이 든 이미지·코드 파일 | 1년 | 내용이 바뀌면 주소도 바뀌니 낡을 수가 없어요 |
| 상품 설명, 글 본문 | 몇 분에서 몇 시간 + 고칠 때 지우기 | 가끔 바뀌고, 바꾼 때를 우리가 알아요 |
| 인기 순위, 댓글 수 | 몇 초 | 늘 바뀌지만 몇 초 늦어도 아무도 몰라요 |
| "그런 상품 없음" 같은 실패 | 성공보다 짧게, 따로 | 곧 생길 수 있어요. 그래도 잠깐은 막아 줘야 원본이 덜 힘들어요 |
| 결제 직전의 잔액·재고 | 캐시하지 않기 | 낡은 값으로 결정하면 돈이 틀려요 |

표의 시간은 정답이 아니라 출발점이에요. 적중률과 낡은 값 때문에 생긴 문의를 보면서 고쳐요. 짧은 만료도 생각보다 힘이 세요.

```python
import math

def hit_ratio(per_second, ttl):
    reads = max(1, math.ceil(per_second * ttl))      # 만료까지 들어오는 요청 수, 첫 번째만 원본으로
    return 1 - 1 / reads

for ttl in (1, 10, 60, 600):
    print(f"1초에 100번 찾는 값, 만료 {ttl}초: 적중률 {hit_ratio(100, ttl):.3%}")
print(f"1시간에 1번 찾는 값, 만료 60초: 적중률 {hit_ratio(1 / 3600, 60):.0%}")
```

실행 결과

```text
1초에 100번 찾는 값, 만료 1초: 적중률 99.000%
1초에 100번 찾는 값, 만료 10초: 적중률 99.900%
1초에 100번 찾는 값, 만료 60초: 적중률 99.983%
1초에 100번 찾는 값, 만료 600초: 적중률 99.998%
1시간에 1번 찾는 값, 만료 60초: 적중률 0%
```

인기 있는 값은 **1초만 캐시해도** 원본으로 가는 요청이 100분의 1이 돼요. 반대로 거의 찾지 않는 값은 60초를 둬도 얻는 게 없어요.

## 왜 이렇게 돼요?

1. 캐시는 원본이 바뀐 걸 스스로 알지 못해요. 그래서 "이만큼만 믿자"는 약속(만료)이 있어야 해요.
2. 바꾼 사람이 우리라면 바로 알려 줄 수 있어요. 그래서 무효화가 더 정확해요. 하지만 지우는 길을 하나라도 빠뜨리면 낡은 값이 남으니, 만료를 **안전망**으로 함께 걸어요.
3. 방금 쓴 것은 곧 다시 쓰일 때가 많아요. 그래서 자리가 없을 땐 가장 오래 안 쓴 것을 내보내면 손해가 작아요.

## 이럴 땐 조심해요

- **한꺼번에 만료돼요.** 같은 때 넣은 사본 만 개에 똑같이 1시간을 주면 1시간 뒤 모두 함께 사라져서 원본으로 몰려요. 만료에 조금씩 무작위 시간을 더해 흩어요(예: 1시간 + 0~2분).
- **인기 있는 하나가 만료돼요.** 그 순간 100명이 동시에 원본을 찾아가요. 한 명만 다녀오고 나머지는 기다리게 해요(요청 합치기). Nginx의 `proxy_cache_lock` 설정이 이 일을 해요.
- **원본이 아플 때.** 만료를 두 개 두는 방법이 있어요. 짧은 시간이 지나면 새로 받아 보되, 실패하면 긴 시간까지는 옛 사본을 써요. HTTP에도 옛 사본을 먼저 주고 뒤에서 새로 받는 `stale-while-revalidate` 지시가 있어요.
- **Python의 `lru_cache`에는 만료가 없어요.** 개수(기본 128개)만 세요. 바뀌는 값을 넣으면 밀려나거나 프로그램이 꺼질 때까지 옛 값을 돌려줘요.
- **Redis의 규칙도 확인해요.** 메모리 한도에 닿았을 때 무엇을 할지는 설정으로 정해요. `noeviction` 설정이면 내보내는 대신 새로 쓰기를 거절해요. LRU도 정확히 재지 않고 몇 개를 뽑아 그중 오래된 것을 고르는 어림이에요.

## 비슷한 것과 견줘 봐요

| | 만료(TTL) | 무효화 | 내보내기 |
|---|---|---|---|
| 언제 | 정한 시간이 지나면 | 원본이 바뀌면 | 자리가 없으면 |
| 막아 주는 것 | 끝없이 낡는 일 | 낡은 값이 보이는 일 | 메모리가 넘치는 일 |
| 잘못되면 | 너무 길면 낡고, 너무 짧으면 헛일 | 한 곳만 빠뜨려도 낡은 값 | 곧 쓸 것을 버리면 느려져요 |

::: fold
**JavaScript를 안다면**

`Map`은 넣은 순서를 기억해요. 읽을 때 지웠다가 다시 넣으면 맨 뒤로 가니, 맨 앞이 가장 오래 안 쓴 것이 돼요. 몇 줄로 LRU가 만들어져요.

```js
const ROOM = 2;
const cache = new Map();
function read(name, load) {
  const value = cache.has(name) ? cache.get(name) : load(name);
  cache.delete(name);                       // 순서를 맨 뒤로 옮기려고 지웠다가
  cache.set(name, value);                   // 다시 넣어요
  if (cache.size > ROOM) cache.delete(cache.keys().next().value);
  return value;
}
for (const name of ["가방", "모자", "가방", "신발"]) read(name, (n) => n + " 값");
console.log([...cache.keys()].join(", "));
```

실행 결과

```text
가방, 신발
```
:::

## 스스로 확인해 봐요

::: check
그림에서 30초에 가방이 아니라 모자가 밀려난 까닭은 무엇일까요? 모자가 더 늦게 들어왔는데요.

가방은 20초에 한 번 더 읽혀서 '방금 쓴 것'이 됐어요. LRU는 들어온 때가 아니라 마지막으로 쓴 때를 봐요.
:::

::: check
환율을 보여 주는 화면이 있어요. 원본은 1분마다 바뀌고, 1초에 200번 조회돼요. 만료를 5초로 하면 원본에는 1분에 몇 번쯤 갈까요?

60 ÷ 5 = 12번쯤이에요. 캐시가 없으면 200 × 60 = 12,000번이에요. 화면의 환율은 길어야 5초 더 낡을 뿐이에요.
:::

::: check
값을 고칠 때마다 사본을 꼼꼼히 지우고 있어요. 그래도 만료 시간을 붙여야 할까요?

붙이는 게 좋아요. 새로 만든 관리 화면이나 손으로 고친 데이터처럼 지우기를 빠뜨리는 길이 언젠가 생겨요. 만료가 있으면 그 실수가 스스로 나아요.
:::

::: check
안 보고 해 보기: 자리를 세 칸으로 늘리면 위 이야기에서 무엇이 달라질까요? 손으로 따라간 다음 코드의 `ROOM` 값을 바꿔 확인해 보세요.

30초에 모자가 밀려나지 않아요. 대신 모자는 70초에 만료돼요. 다른 줄은 그대로예요. 자리를 늘리면 내보내기는 줄지만 만료는 줄지 않아요.
:::
