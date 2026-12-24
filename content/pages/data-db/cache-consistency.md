---
{
  "title": "캐시와 일관성",
  "titleEn": "Cache · Redis · Consistency",
  "summary": "자주 읽는 값을 DB 앞의 빠른 저장소에 복사해 두는 방법과, 그 복사본이 낡는 문제예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cache","redis","consistency"],
  "links": [
    {"to":"cs/cache-cdn","kind":"builds_on","reason":"가까운 곳에 복사본을 두고 만료 시간으로 낡음을 제한하는 원리는 브라우저·CDN 캐시와 DB 앞 캐시가 같고, 다른 건 복사하는 대상뿐이에요."},
    {"to":"data-db/nosql-types","kind":"builds_on","reason":"Redis 같은 키-값 저장소가 DB 앞 캐시로 가장 많이 쓰여요. 키로 바로 꺼내는 구조라 DB 질의보다 훨씬 빨라요."},
    {"to":"data-db/denormalization","kind":"related","reason":"DB 안의 비정규화 복사본 열과 DB 밖의 캐시는 둘 다 원본의 복사본이라, 원본이 바뀐 뒤 맞추는 길이 하나라도 빠지면 어긋나요."},
    {"to":"data-db/isolation-levels","kind":"contrasts","reason":"DB 안의 읽기와 쓰기는 격리 수준이 순서를 지켜 주지만, 캐시와 DB는 한 트랜잭션으로 묶이지 않아서 두 요청의 순서가 뒤바뀌면 낡은 값이 남아요."},
    {"to":"ai-llm/kv-cache","kind":"contrasts","reason":"LLM의 KV 캐시는 지나간 토큰의 계산 결과라 원본이 바뀌지 않아 낡을 일이 없지만, DB 캐시는 원본이 바뀌어서 무효화가 핵심 문제예요."}
  ],
  "sources": [
    {"title":"Scaling Memcache at Facebook (Nishtala et al., NSDI 2013), §2 look-aside cache, §3.2.1 Leases","url":"https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala","publisher":"USENIX","kind":"paper","accessed":"2026-12-21"},
    {"title":"Redis — EXPIRE command","url":"https://redis.io/docs/latest/commands/expire/","publisher":"Redis","kind":"official","accessed":"2026-12-21"},
    {"title":"Designing Data-Intensive Applications, Ch. 5 Replication, Ch. 11 Stream Processing (Martin Kleppmann)","url":"https://dataintensive.net/","publisher":"O'Reilly","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

상품 가격은 1초에 수천 번 읽히지만 하루에 몇 번 바뀌어요. 그걸 매번 DB에서 읽으면 DB는 같은 일을 되풀이하느라 바빠지죠. 메모리에 키-값으로 두는 Redis 같은 저장소에 복사해 두면 훨씬 빨리 꺼낼 수 있어요.

문제는 복사본이 생기는 순간이에요. "원본은 바뀌었는데 복사본은 옛 값"인 상태가 가능해지거든요. 캐시 설계는 결국 **얼마나 빨리**와 **얼마나 낡아도 되는가** 사이에서 고르는 일이에요.

## 이름부터 알고 가요

- **캐시(Cache)**: 원본보다 빠른 곳에 둔 복사본이에요. 원본(Source of Truth)은 DB예요.
- **적중 / 부재(Hit / Miss)**: 캐시에 값이 있으면 적중, 없으면 부재예요.
- **캐시 어사이드(Cache-aside, Look-aside)**: 앱이 먼저 캐시를 보고, 없으면 DB에서 읽어 캐시에 넣는 방식이에요. Facebook의 memcache 논문은 "demand-filled look-aside cache"라고 불러요.
- **무효화(Invalidation)**: 원본이 바뀌면 캐시 값을 지우는 일이에요. 논문은 쓰기 뒤 캐시를 고치지 않고 **지운다**고 적고, 그 까닭으로 지우기는 여러 번 해도 결과가 같다(멱등, Idempotent)는 점을 들어요.
- **TTL(Time To Live)**: 값의 만료 시간이에요. Redis에서는 `EXPIRE` 명령이 키에 TTL을 붙여요. 무효화를 놓쳐도 낡음이 TTL을 넘지 않게 하는 안전망이에요.
- **낡은 쓰기(Stale Set)**: 앱이 캐시에 최신이 아닌 값을 넣는 일이에요. 동시에 온 요청들의 순서가 뒤바뀔 때 생겨요.
- **리스(Lease)**: 캐시 부재 때 받는 번호표예요. 그사이 삭제가 있었으면 번호표가 무효가 되어 낡은 값을 못 넣게 막아요(memcache 논문 §3.2.1).

책상 위 메모지를 떠올려 보세요. 가격표(원본)를 볼 때마다 창고에 가는 대신 메모지(캐시)에 적어 두죠. 가격이 바뀌면 메모지를 버려야 하는데, 누가 옛 가격을 들고 와서 새 메모지에 다시 적으면 곤란해져요.

## 한 칸씩 따라가 봐요

처음엔 DB의 가격이 100이고 캐시는 비어 있어요. 읽기 두 번, 쓰기 한 번으로 캐시 어사이드가 도는 모습을 먼저 보고, 이어서 읽기 하나가 쓰기와 엇갈리는 경쟁을 봐요.

::: sketch
```json
{"caption": "캐시 어사이드: 부재·적중·무효화, 그리고 늦게 도착한 넣기가 낡은 값을 남기는 경쟁과 리스", "kind": "frames", "width": 760, "height": 400, "frames": [{"title": "처음", "add": [{"id": "app", "type": "box", "x": 20, "y": 46, "w": 200, "h": 250}, {"id": "tapp", "type": "text", "x": 20, "y": 24, "label": "앱 서버", "tone": "mute", "size": 18}, {"id": "tcache", "type": "text", "x": 470, "y": 24, "label": "캐시 (Redis)", "tone": "mute", "size": 18}, {"id": "tdb", "type": "text", "x": 470, "y": 178, "label": "DB (원본)", "tone": "mute", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "비어 있음", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 100", "size": 22}, {"id": "foot", "type": "text", "x": 20, "y": 350, "label": "캐시 어사이드 · 쓰기는 DB를 고치고 캐시를 지워요", "size": 18}], "note": "원본 DB의 가격은 100이고 캐시는 비어 있어요. 앱은 캐시 어사이드로 읽어요: 캐시를 먼저 보고, 없으면 DB에서 읽어 캐시에 넣어요.", "guess": {"ask": "첫 읽기 A는 값을 어디서 받을까요?", "choices": ["캐시", "DB"], "answer": ["DB"]}}, {"title": "읽기 A", "add": [{"id": "cget", "type": "arrow", "x": 224, "y": 72, "x2": 466, "y2": 72, "label": "GET → 없음(miss)", "tone": "red", "size": 18}, {"id": "dget", "type": "arrow", "x": 224, "y": 226, "x2": 466, "y2": 226, "label": "SELECT → 100", "tone": "blue", "size": 18}, {"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "SET 100", "tone": "blue", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 100", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 100", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "읽기 A", "tone": "blue", "size": 20}], "note": "캐시에 없어서(부재, miss) DB에서 100을 읽고, 캐시에 100을 넣었어요. 다음 읽기부터는 캐시에서 꺼내요."}, {"title": "읽기 B", "remove": ["cset", "dget"], "add": [{"id": "cget", "type": "arrow", "x": 224, "y": 72, "x2": 466, "y2": 72, "label": "GET → 100", "tone": "blue", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 100", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 100", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "읽기 B", "tone": "blue", "size": 20}], "note": "이번엔 캐시에 있어요(적중, hit). DB는 건드리지 않고 100을 바로 돌려줘요. 캐시가 DB의 일을 덜어 주는 순간이에요.", "guess": {"ask": "쓰기 W1(가격 120) 뒤 캐시에는?", "choices": ["100", "120", "비어 있음"], "answer": ["비어 있음"]}}, {"title": "쓰기 W1", "remove": ["cget"], "add": [{"id": "dset", "type": "arrow", "x": 224, "y": 272, "x2": 466, "y2": 272, "label": "UPDATE 120", "tone": "blue", "size": 18}, {"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "DEL", "tone": "red", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "비어 있음", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 120", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "쓰기 W1", "tone": "blue", "size": 20}], "note": "쓰기는 DB를 120으로 고친 다음 캐시 값을 **지워요**(무효화). 새 값으로 고치지 않고 지우는 건, 지우기는 여러 번 해도 결과가 같기 때문이에요."}, {"title": "R1이 읽고 멈칫", "remove": ["cset", "dset"], "add": [{"id": "cget", "type": "arrow", "x": 224, "y": 72, "x2": 466, "y2": 72, "label": "GET → 없음(miss)", "tone": "red", "size": 18}, {"id": "dget", "type": "arrow", "x": 224, "y": 226, "x2": 466, "y2": 226, "label": "SELECT → 120", "tone": "blue", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "비어 있음", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 120", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "R1", "size": 20}, {"id": "hold", "type": "box", "x": 34, "y": 110, "w": 172, "h": 44, "label": "손에 든 값 120", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "읽기 R1이 캐시에 없어서 DB에서 120을 읽었어요. 그런데 캐시에 넣기 **전에** 잠깐 멈췄어요(네트워크 지연, GC 같은 이유로요)."}, {"title": "쓰기 W2", "remove": ["cget", "dget"], "add": [{"id": "dset", "type": "arrow", "x": 224, "y": 272, "x2": 466, "y2": 272, "label": "UPDATE 150", "tone": "blue", "size": 18}, {"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "DEL", "tone": "red", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "비어 있음", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 150", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "W2 (R1은 대기)", "tone": "blue", "size": 20}], "note": "그사이 쓰기 W2가 DB를 150으로 고치고 캐시를 지웠어요. 캐시는 이미 비어 있어서 아무 문제 없어 보여요.", "guess": {"ask": "R1이 다시 움직여 값을 넣으면 캐시에는?", "choices": ["120", "150", "비어 있음"], "answer": ["120"]}}, {"title": "R1이 늦게 넣음", "remove": ["dset"], "add": [{"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "SET 120", "tone": "red", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 120", "tone": "red", "fill": "hachure", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 150", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "R1", "tone": "red", "size": 20}, {"id": "hold", "type": "box", "x": 34, "y": 110, "w": 172, "h": 44, "label": "손에 든 값 120", "tone": "red", "fill": "hachure", "size": 18}], "note": "R1이 아까 읽어 둔 120을 뒤늦게 넣었어요. 이제 **DB는 150, 캐시는 120**이에요. 삭제보다 늦게 도착한 넣기가 낡은 값을 되살렸어요(낡은 쓰기, stale set)."}, {"title": "읽기 C", "remove": ["cset", "hold"], "add": [{"id": "cget", "type": "arrow", "x": 224, "y": 72, "x2": 466, "y2": 72, "label": "GET → 120", "tone": "red", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 120", "tone": "red", "fill": "hachure", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 150", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "읽기 C", "tone": "red", "size": 20}], "note": "다음 읽기 C는 캐시에서 120을 받아요. DB는 150인데요. 만료 시간(TTL)이 끝나거나 다음 쓰기가 지울 때까지 모두가 낡은 값을 봐요.", "guess": {"ask": "리스를 썼다면 읽기 C가 받는 값은?", "choices": ["120", "150"], "answer": ["150"]}}, {"title": "리스를 썼다면", "remove": ["cget"], "add": [{"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "SET 120 → 거부", "tone": "red", "size": 18}, {"id": "dget", "type": "arrow", "x": 224, "y": 226, "x2": 466, "y2": 226, "label": "SELECT → 150", "tone": "blue", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 150", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 150", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "R1 → C", "tone": "blue", "size": 20}, {"id": "w1", "type": "text", "x": 36, "y": 126, "label": "R1 넣기 거부", "size": 18}, {"id": "w2", "type": "text", "x": 36, "y": 166, "label": "C가 DB에서 150", "size": 18}], "note": "리스(lease)를 쓰면 R1은 캐시 부재 때 번호표를 받아요. W2의 삭제가 그 번호표를 무효로 만들어서 R1의 넣기가 **거부**돼요. 읽기 C는 DB에서 150을 읽어 채워요."}]}
```
:::

왼쪽 상자가 앱, 오른쪽 위가 캐시, 오른쪽 아래가 DB예요. 화살표는 그 단계에서 오간 요청이고, 빨간색은 낡은 값이나 부재, 노란색은 아직 캐시에 넣지 못한 값이에요.

경쟁 부분만 코드로 돌려 봐요. 리스가 없을 때와 있을 때를 나란히 봐요.

```python
def run(use_lease):
    db, cache = {"price": 120}, {}
    lease = {"price": 0}                          # 키마다 리스 번호

    def show(step):
        print(" ", step, "→ DB", db["price"], "· 캐시", cache.get("price", "없음"))

    def delete(key):                              # 지우면 그 키의 리스도 무효가 돼요
        cache.pop(key, None)
        lease[key] += 1

    def fill(key, value, my_lease):               # 읽어 온 값을 캐시에 넣기
        if use_lease and lease[key] != my_lease:
            return "거부(리스 무효)"
        cache[key] = value
        return "성공"

    print("== 리스", "사용" if use_lease else "없음")
    r1_lease, r1_value = lease["price"], db["price"]   # R1: 캐시에 없어서 DB를 읽고 멈칫해요
    show("R1이 DB에서 120을 읽음")
    db["price"] = 150                                  # W2: DB를 바꾸고
    delete("price")                                    #     캐시를 지워요
    show("W2가 DB를 150으로, 캐시 삭제")
    show("R1이 늦게 120 넣기 " + fill("price", r1_value, r1_lease))
    if "price" in cache:
        show("C: 캐시 적중 " + str(cache["price"]))
    else:
        fill("price", db["price"], lease["price"])
        show("C: 캐시에 없어서 DB에서 " + str(db["price"]))

run(False)
run(True)
```

실행 결과

```text
== 리스 없음
  R1이 DB에서 120을 읽음 → DB 120 · 캐시 없음
  W2가 DB를 150으로, 캐시 삭제 → DB 150 · 캐시 없음
  R1이 늦게 120 넣기 성공 → DB 150 · 캐시 120
  C: 캐시 적중 120 → DB 150 · 캐시 120
== 리스 사용
  R1이 DB에서 120을 읽음 → DB 120 · 캐시 없음
  W2가 DB를 150으로, 캐시 삭제 → DB 150 · 캐시 없음
  R1이 늦게 120 넣기 거부(리스 무효) → DB 150 · 캐시 없음
  C: 캐시에 없어서 DB에서 150 → DB 150 · 캐시 150
```

리스가 없으면 셋째 줄에서 DB는 150인데 캐시는 120이 됐어요. 리스가 있으면 W2의 삭제가 R1의 번호표를 무효로 만들어서 넣기가 거부되고, C가 DB에서 150을 읽어 채워요.

## 이럴 땐 조심해요

- **캐시를 먼저 지우고 DB를 고치면** 그 틈에 들어온 읽기가 옛 DB 값을 다시 캐시에 넣을 수 있어요. 보통 "DB 먼저, 그다음 캐시 삭제" 순서예요. 그래도 위 경쟁은 남아서 TTL이나 리스로 막아요.
- **몰려드는 요청(Thundering Herd)**: 인기 키가 지워진 순간 수많은 요청이 한꺼번에 부재를 겪고 모두 DB로 몰려요. memcache 논문은 리스 번호표를 키마다 10초에 한 번만 내주고, 나머지 요청은 잠깐 기다렸다 캐시를 다시 보게 해서 DB로 가는 요청을 줄였다고 설명해요.
- **TTL만으로 부족한 값도 있어요.** 잔액이나 재고처럼 낡으면 안 되는 값은 캐시하지 않거나, 결정을 내리기 직전에 DB에서 다시 읽어요.
- **캐시는 원본이 아니에요.** 캐시가 통째로 날아가도(재시작) DB에서 다시 채울 수 있어야 해요. 논문도 memcache는 권위 있는 원본이 아니라고 적어요.

## 스스로 확인해 봐요

::: check
리스가 없을 때 캐시가 120으로 남은 과정을 R1과 W2의 순서로 설명해 보세요.

R1이 DB에서 120을 읽은 뒤 캐시에 넣기 전에, W2가 DB를 150으로 바꾸고 캐시를 지웠어요. 그 뒤에 R1이 이미 읽어 둔 120을 넣어서, 삭제 이후의 캐시가 옛 값이 됐어요.
:::

::: check
쓰기 때 캐시를 새 값으로 "고치지" 않고 "지우는" 까닭을 논문의 근거로 말해 보세요.

지우기는 멱등이라 여러 번, 어떤 순서로 와도 결과가 "비어 있음"으로 같아요. 고치기는 두 쓰기의 고치기 순서가 뒤바뀌면 옛 값이 마지막에 남을 수 있어요.
:::

::: check
안 보고 다시 해 보기: 그림의 "읽기 C" 다음에 쓰기 W3이 가격을 170으로 바꾸면, 그다음 읽기는 어떤 값을 받을까요? 리스 없이 생각해 보세요.

W3이 DB를 170으로 고치고 캐시의 낡은 120을 지워요. 다음 읽기는 부재를 겪고 DB에서 170을 읽어 채워요. 낡은 값은 다음 쓰기의 무효화로 사라져요.
:::
