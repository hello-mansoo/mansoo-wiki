---
{
  "title": "TTL: 바꾼 주소는 언제부터 보일까",
  "titleEn": "DNS TTL",
  "summary": "TTL은 답을 외워 둬도 되는 시간이에요. 주소를 바꾸면 옛 답이 이 시간만큼 남아서, 옮기기 전에 미리 줄여요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["dns","ttl","cache","migration"],
  "links": [
    {"to":"cs/dns","kind":"builds_on","reason":"TTL은 리졸버의 캐시에 붙는 숫자예요. 리졸버가 답을 캐시에 적는 과정을 먼저 보면 이 숫자가 어디서 줄어드는지 보여요."},
    {"to":"cs/cache-lifetime","kind":"related","reason":"정해 둔 시간이 지나면 사본을 버린다는 만료 규칙이 똑같아요. DNS는 남의 캐시라서 지우기를 시킬 수 없다는 점이 달라요."},
    {"to":"infra/cloudflare","kind":"applies","reason":"Cloudflare에서 프록시를 켠 레코드는 TTL이 300초로 고정돼요. 원본 서버를 옮겨도 밖에 보이는 주소는 그대로라 기다릴 일이 줄어요."}
  ],
  "sources": [
    {"title":"RFC 1034 Domain Names: Concepts and Facilities, §3.6 (TTL)","url":"https://www.rfc-editor.org/rfc/rfc1034","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 2308 Negative Caching of DNS Queries, §5","url":"https://www.rfc-editor.org/rfc/rfc2308","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 9499 DNS Terminology, §5 (TTL)","url":"https://www.rfc-editor.org/rfc/rfc9499","publisher":"IETF","kind":"official","accessed":"2026-12-31"},
    {"title":"Best practices for Amazon Route 53 DNS (TTL 60~172,800초)","url":"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Time to Live (TTL)","url":"https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 791 Internet Protocol, §3.2 Time to Live","url":"https://www.rfc-editor.org/rfc/rfc791","publisher":"IETF","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

서버를 옮기고 DNS의 주소를 바꿨어요. 내 화면에서는 새 사이트가 보이는데 친구는 옛 사이트가 보인대요. 누가 잘못한 걸까요?

아무도 잘못하지 않았어요. DNS 답은 받은 쪽이 한동안 **외워 두고** 다시 묻지 않아요. 얼마나 외워도 되는지를 정하는 숫자가 TTL이에요. 이 숫자를 알면 "언제쯤 다 바뀌나"를 계산할 수 있고, 사이트를 끊김 없이 옮길 수 있어요.

## 이름부터 알고 가요

- **TTL(Time To Live)**: 이 답을 캐시에 둬도 되는 최대 시간이에요. 단위는 초예요. 300은 5분, 3600은 한 시간, 86400은 하루예요.
- **리졸버(resolver)**: 손님 대신 DNS에 물어 주고 답을 외워 두는 서버예요. 통신사나 회사, 공개 DNS가 운영해요.
- **캐시(cache)**: 외워 둔 답을 두는 곳이에요. 리졸버에도, 손님의 컴퓨터와 브라우저에도 있어요.
- **전파(propagation)**: "DNS가 전파되는 중"이라고들 말해요. 새 답이 퍼져 나간다는 말 같지만, 실제로는 **여기저기 외워 둔 옛 답이 하나씩 만료되는 중**이에요.

비유하면 우유의 유통기한이에요. 가게가 새 우유를 들여놔도, 집 냉장고에 있는 우유는 기한까지 그대로 마셔요. 가게가 각 집의 냉장고를 비워 줄 수는 없어요.

## 처음엔 이렇게 생겼어요

가상의 빵집이 서버를 192.0.2.10(옛 주소)에서 203.0.113.9(새 주소)로 옮겨요. A 레코드의 TTL은 3600초, 한 시간이에요.

리졸버 셋이 이 답을 외우고 있어요. 물어본 때가 서로 달라요.

- 리졸버 A: 바꾸기 50분 전에 물었어요. 그래서 10분 뒤에 만료돼요.
- 리졸버 B: 20분 전에 물었어요. 40분 뒤에 만료돼요.
- 리졸버 C: 5분 전에 물었어요. 55분 뒤에 만료돼요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "TTL 3600초면 길게는 한 시간, 미리 300초로 줄여 두면 5분", "width": 480, "height": 332, "frames": [{"title": "바꾸기 직전", "note": "세 리졸버가 서로 다른 때에 물어 옛 주소를 외우고 있어요. 막대의 왼쪽 끝이 물어본 때예요. **TTL은 3600초(한 시간)**예요.", "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "mute", "dash": true}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "분", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "리졸버 A", "size": 15}, {"id": "oA", "type": "box", "x": 127, "y": 62, "w": 152, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "리졸버 B", "size": 15}, {"id": "oB", "type": "box", "x": 220, "y": 128, "w": 59, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "리졸버 C", "size": 15}, {"id": "oC", "type": "box", "x": 266, "y": 194, "w": 13, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "모두 옛 주소(192.0.2.10)를 외우고 있어요", "size": 16, "tone": "ink"}], "guess": {"ask": "지금 주소를 바꾸면, 바로 새 주소를 보는 곳은 몇 곳일까요?", "choices": ["0곳", "1곳", "3곳"], "answer": ["0곳"]}}, {"title": "바꾼 순간", "note": "**아무도 몰라요**. 네임서버는 누가 외우고 있는지 몰라서 알려 줄 수 없어요. 각자 기한이 끝날 때까지 옛 주소를 써요.", "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "red", "dash": true}, {"id": "chgt", "type": "text", "x": 242, "y": 24, "label": "주소를 바꿈", "size": 15, "tone": "red"}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "분", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "리졸버 A", "size": 15}, {"id": "oA", "type": "box", "x": 127, "y": 62, "w": 155, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "리졸버 B", "size": 15}, {"id": "oB", "type": "box", "x": 220, "y": 128, "w": 62, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "리졸버 C", "size": 15}, {"id": "oC", "type": "box", "x": 266, "y": 194, "w": 16, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "새 주소(203.0.113.9)를 아는 리졸버: 0곳", "size": 16, "tone": "ink"}], "guess": {"ask": "30분 뒤, 새 주소를 아는 곳은? (A는 50분 전, B는 20분 전, C는 5분 전에 물었어요)", "choices": ["0곳", "1곳", "2곳"], "answer": ["1곳"]}}, {"title": "30분 뒤", "note": "A만 기한이 끝나 다시 물었어요. ==같은 순간에 누구는 옛 사이트, 누구는 새 사이트==를 봐요. 친구와 내 화면이 다른 이유예요.", "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "red", "dash": true}, {"id": "chgt", "type": "text", "x": 242, "y": 24, "label": "주소를 바꿈", "size": 15, "tone": "red"}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "분", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "리졸버 A", "size": 15}, {"id": "oA", "type": "box", "x": 127, "y": 62, "w": 186, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nA", "type": "box", "x": 313, "y": 62, "w": 62, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wA", "type": "text", "x": 315, "y": 100, "label": "+10분에 다시 물음", "size": 14, "tone": "blue"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "리졸버 B", "size": 15}, {"id": "oB", "type": "box", "x": 220, "y": 128, "w": 155, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "리졸버 C", "size": 15}, {"id": "oC", "type": "box", "x": 266, "y": 194, "w": 109, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "now", "type": "line", "x": 375, "y": 48, "x2": 375, "y2": 262, "tone": "ink"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "새 주소(203.0.113.9)를 아는 리졸버: 1곳", "size": 16, "tone": "blue"}]}, {"title": "60분 뒤", "note": "마지막 C까지 바뀌었어요. 가장 늦어도 **바꾼 때 + TTL**이면 끝나요. 그때까지 옛 서버를 켜 둬야 해요.", "remove": ["now"], "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "red", "dash": true}, {"id": "chgt", "type": "text", "x": 242, "y": 24, "label": "주소를 바꿈", "size": 15, "tone": "red"}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "분", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "리졸버 A", "size": 15}, {"id": "oA", "type": "box", "x": 127, "y": 62, "w": 186, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nA", "type": "box", "x": 313, "y": 62, "w": 153, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wA", "type": "text", "x": 315, "y": 100, "label": "+10분에 다시 물음", "size": 14, "tone": "blue"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "리졸버 B", "size": 15}, {"id": "oB", "type": "box", "x": 220, "y": 128, "w": 186, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nB", "type": "box", "x": 406, "y": 128, "w": 60, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wB", "type": "text", "x": 355, "y": 166, "label": "+40분에 다시 물음", "size": 14, "tone": "blue"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "리졸버 C", "size": 15}, {"id": "oC", "type": "box", "x": 266, "y": 194, "w": 186, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nC", "type": "box", "x": 452, "y": 194, "w": 14, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wC", "type": "text", "x": 355, "y": 232, "label": "+55분에 다시 물음", "size": 14, "tone": "blue"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "새 주소(203.0.113.9)를 아는 리졸버: 3곳", "size": 16, "tone": "blue"}], "guess": {"ask": "하루 전에 TTL을 300초로 줄여 뒀다면, 다 바뀌는 데 얼마나 걸릴까요?", "choices": ["5분쯤", "한 시간", "하루"], "answer": ["5분쯤"]}}, {"title": "미리 줄였다면", "note": "모두 5분마다 다시 묻고 있었으니 **5분 안에** 다 바뀌어요. 줄이는 일은 바꾸기 전에, ==옛 TTL만큼 앞서== 해 둬야 해요.", "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "red", "dash": true}, {"id": "chgt", "type": "text", "x": 242, "y": 24, "label": "주소를 바꿈", "size": 15, "tone": "red"}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "분", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "리졸버 A", "size": 15}, {"id": "oA", "type": "box", "x": 96, "y": 62, "w": 189, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nA", "type": "box", "x": 285, "y": 62, "w": 181, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wA", "type": "text", "x": 287, "y": 100, "label": "+1분에 다시 물음", "size": 14, "tone": "blue"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "리졸버 B", "size": 15}, {"id": "oB", "type": "box", "x": 96, "y": 128, "w": 192, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nB", "type": "box", "x": 288, "y": 128, "w": 178, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wB", "type": "text", "x": 290, "y": 166, "label": "+2분에 다시 물음", "size": 14, "tone": "blue"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "리졸버 C", "size": 15}, {"id": "oC", "type": "box", "x": 96, "y": 194, "w": 198, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nC", "type": "box", "x": 294, "y": 194, "w": 172, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wC", "type": "text", "x": 296, "y": 232, "label": "+4분에 다시 물음", "size": 14, "tone": "blue"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "새 주소(203.0.113.9)를 아는 리졸버: 3곳", "size": 16, "tone": "blue"}]}]}
```
:::

가로가 시간이고, 가운데 세로줄이 주소를 바꾼 순간이에요. 회색 막대는 옛 주소를, 파란 막대는 새 주소를 외우고 있는 시간이에요.

그럼 바꾼 뒤 시간이 지나면 얼마나 많은 리졸버가 아직 옛 답을 갖고 있을까요? 리졸버들이 제각각의 때에 물었고 쉬지 않고 쓴다고 보면, 남은 비율은 이렇게 줄어요.

```python
def still_old(ttl, after):                 # 바꾼 뒤 after초에 옛 답을 가진 리졸버의 비율
    return max(0, 1 - after / ttl)

for ttl in (86400, 3600, 300):
    row = [f"{still_old(ttl, after):6.1%}" for after in (60, 300, 3600, 86400)]
    print(f"TTL {ttl:>5}초 | 1분 뒤 {row[0]} | 5분 뒤 {row[1]} | 1시간 뒤 {row[2]} | 하루 뒤 {row[3]}")
```

실행 결과

```text
TTL 86400초 | 1분 뒤  99.9% | 5분 뒤  99.7% | 1시간 뒤  95.8% | 하루 뒤   0.0%
TTL  3600초 | 1분 뒤  98.3% | 5분 뒤  91.7% | 1시간 뒤   0.0% | 하루 뒤   0.0%
TTL   300초 | 1분 뒤  80.0% | 5분 뒤   0.0% | 1시간 뒤   0.0% | 하루 뒤   0.0%
```

### 끊기지 않게 옮기는 순서

1. 지금 TTL을 봐요. 하루(86400초)라고 할게요.
2. TTL을 300초로 줄여요. 주소는 아직 그대로 둬요.
3. **하루를 기다려요.** 하루짜리로 외운 답이 모두 사라져야 300초가 효과가 있어요.
4. 새 서버를 켜고 제대로 도는지 봐요. 옛 서버도 그대로 켜 둬요.
5. 주소를 바꿔요. 5분쯤이면 거의 다 새 서버로 와요.
6. 옛 서버에 오는 요청이 잠잠해진 걸 본 뒤에 꺼요. TTL도 원래대로 돌려요.

## 왜 이렇게 돼요?

1. **매번 물으면 느리고 부담이 커요.** 페이지를 열 때마다 지구 저편 네임서버에 물을 수는 없어요. 그래서 외워 둬요.
2. **외운 쪽은 원본이 바뀐 걸 몰라요.** 네임서버는 누가 자기 답을 외웠는지 모르니 알려 줄 수도 없어요.
3. **그래서 기한을 붙였어요.** "이만큼 지나면 버리고 다시 물으세요"라는 약속이에요. 아무도 연락하지 않아도 언젠가는 맞아져요.
4. **기한은 저울질이에요.** 길면 질문이 줄고 빠르지만 바꾸기 어려워요. 짧으면 바꾸기 쉽지만 질문이 늘어요. TTL 300초면 리졸버 하나가 하루에 많아야 288번(86400 ÷ 300), 86400초면 한 번 물어요.
5. **바꾸기 전의 TTL이 기다릴 시간을 정해요.** 이미 외운 답에는 그때의 숫자가 붙어 있어요. 바꾸는 순간에 TTL을 줄여 봐야 이미 늦었어요.

## 이럴 땐 조심해요

- **바꾸는 날에 TTL을 줄이면 소용없어요.** 적어도 옛 TTL만큼 먼저 줄여 둬야 해요.
- **없는 이름도 외워요.** 레코드를 만들기 전에 미리 열어 보면 "그런 이름 없음"이라는 답이 외워져요. 만든 뒤에도 한동안 안 보여요. 얼마 동안인지는 그 도메인의 SOA 레코드가 정해요(RFC 2308).
- **TTL보다 오래 외우는 것도 있어요.** 프로그램이나 브라우저, 이미 맺은 연결은 옛 주소를 더 쓸 수 있어요. 옛 서버를 바로 끄지 마요.
- **네임서버를 바꿀 때는 더 길어요.** NS 레코드의 TTL은 보통 이틀이라 이틀은 두 곳 모두 같은 답을 하게 둬요.
- **급할 때 확인하는 법**: `dig example.com`을 치면 답 옆에 남은 초가 나와요. 다시 칠 때마다 줄어드는 걸 볼 수 있어요.

## 비슷한 것과 견줘 봐요

"TTL"은 다른 곳에서도 나와요. 이름은 같지만 세는 것이 달라요.

| 어디의 TTL | 무엇을 세나 | 0이 되면 |
| --- | --- | --- |
| DNS 레코드 | 답을 외워도 되는 초 | 버리고 다시 물어요 |
| CDN·HTTP 캐시 (`max-age`) | 파일 사본을 써도 되는 초 | 원본에 바뀌었는지 물어요 |
| Redis 같은 캐시의 키 | 값을 둘 초 | 키가 지워져요 |
| IP 패킷 | 지나갈 수 있는 라우터 수 | 패킷을 버려요(길을 잃고 도는 걸 막아요) |

::: fold
**JavaScript를 안다면**

`setTimeout`으로 직접 만든 캐시에서 키를 지우는 것과 닮았어요. 다른 점은, DNS에서는 지우는 쪽이 내 코드가 아니라 세상의 수많은 리졸버라는 거예요. 내가 `clear()`를 부를 방법이 없어요.
:::

## 스스로 확인해 봐요

::: check
TTL이 86400초인 A 레코드를 지금 300초로 줄이면서 주소도 함께 바꿨어요. 모두가 새 주소를 보는 데 길게는 얼마나 걸릴까요?

하루예요. 방금 전에 외운 리졸버는 86400초짜리 답을 갖고 있어요. 줄인 TTL은 다음에 새로 묻는 답부터 붙어요.
:::

::: check
"DNS가 전파 중"이라는 말을 정확하게 고쳐 말해 보세요.

퍼지는 게 아니라, 옛 답을 외운 캐시들이 TTL이 끝나는 대로 버리고 다시 묻는 중이라는 뜻이에요.
:::

::: check
TTL을 늘 60초로 두면 좋을까요?

자주 바꾸거나 장애 조치에 쓰는 이름이라면 좋아요. 거의 안 바꾸는 이름이라면 질문만 늘고, 네임서버가 잠깐 멈췄을 때 외워 둔 답으로 버틸 시간도 짧아져요.
:::
