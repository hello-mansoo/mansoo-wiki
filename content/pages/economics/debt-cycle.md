---
{
  "title": "부채 사이클",
  "titleEn": "Debt Cycle · Financial Instability",
  "summary": "좋은 시절엔 빚이 자산 값과 지출을 끌어올리고, 못 갚게 되면 거꾸로 함께 끌어내리는 순환이에요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["debt","credit","minsky","financial-crisis"],
  "links": [
    {"to":"economics/money-creation","kind":"builds_on","reason":"대출이 늘면 예금(돈)도 함께 늘어 지출과 자산 값을 밀어 올리고, 갚기 시작하면 돈이 사라져 반대로 작용해요. 부채 사이클은 돈이 만들어지는 이 장부 규칙이 경제 전체에서 한꺼번에 일어나는 거예요."},
    {"to":"economics/real-interest-rate","kind":"builds_on","reason":"물가가 떨어지면 빚의 액수는 그대로인데 실제 무게(실질 부채)가 커져요. 피셔의 부채-디플레이션 설명은 실질 금리와 같은 이 실질 부담 계산에서 출발해요."},
    {"to":"economics/case-2008-crisis","kind":"applies","reason":"집값이 계속 오를 거라는 기대로 주택담보대출이 불어났다가, 집값이 꺾이자 담보 가치가 빚보다 작아지며 금융기관이 연쇄로 흔들렸어요. 2008년 금융위기는 부채 사이클이 내려가는 쪽으로 돈 실제 사례예요."},
    {"to":"fx/case-1997-crisis","kind":"applies","reason":"단기 외화 빚을 계속 만기 연장해야 버티는 구조는 민스키가 말한 투기 금융이에요. 1997년 외환위기에서는 해외 대출자가 연장을 거부하자 갚을 길이 막혔어요."}
  ],
  "sources": [
    {"title":"The Debt-Deflation Theory of Great Depressions (Irving Fisher), Econometrica 1(4), 1933","url":"https://fraser.stlouisfed.org/files/docs/meltzer/fisdeb33.pdf","publisher":"Econometric Society (scan: FRASER, St. Louis Fed)","kind":"paper","accessed":"2026-12-21"},
    {"title":"The Financial Instability Hypothesis (Hyman P. Minsky), Levy Economics Institute Working Paper No. 74, 1992","url":"https://www.levyinstitute.org/pubs/wp74.pdf","publisher":"Levy Economics Institute of Bard College","kind":"paper","accessed":"2026-12-21"},
    {"title":"When Credit Bites Back (Òscar Jordà, Moritz Schularick, Alan M. Taylor), Journal of Money, Credit and Banking 45(s2), 2013","url":"https://doi.org/10.1111/jmcb.12069","publisher":"Wiley","kind":"paper","accessed":"2026-12-21"},
    {"title":"Credit-to-GDP gaps","url":"https://data.bis.org/topics/CREDIT_GAPS","publisher":"Bank for International Settlements","kind":"data","accessed":"2026-12-21"},
    {"title":"Guidance for national authorities operating the countercyclical capital buffer (December 2010)","url":"https://www.bis.org/publications/201012-guidelines-guidance-national-authorities-operating-countercyclical-capital-buffer.pdf","publisher":"Basel Committee on Banking Supervision","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

빚은 나쁜 게 아니에요. 빚 덕분에 집을 사고, 공장을 짓고, 미래의 소득을 앞당겨 써요. 그런데 금융위기는 왜 늘 "갑자기" 오는 것처럼 보일까요?

빚이 늘어나는 과정은 스스로를 부추겨요. 빌린 돈이 자산 값을 올리고, 오른 자산 값이 더 많은 빚의 담보가 되죠. 이 고리가 거꾸로 돌면 자산 값 하락, 대출 회수, 지출 감소가 서로를 키워요. 감독 당국이 왜 호황기에 오히려 은행에 자본을 더 쌓게 하는지도 이 순환을 봐야 이해돼요.

## 이름부터 알고 가요

- **레버리지(Leverage)**: 자기 돈에 빚을 더해 더 큰 자산을 사는 거예요. 이익과 손실이 함께 커져요.
- **디레버리징(Deleveraging)**: 빚을 줄이는 과정이에요. 모두가 동시에 하면 지출이 한꺼번에 줄어요.
- **부채-디플레이션(Debt-Deflation)**: 어빙 피셔(Irving Fisher, 1933)가 대공황을 설명한 이론이에요. 빚이 많은 상태에서 물가가 떨어지면 빚의 실질 부담이 커지고, 빚을 갚으려고 자산을 팔수록 값이 더 떨어지는 악순환이에요.
- **금융 불안정성 가설(Financial Instability Hypothesis)**: 하이먼 민스키(Hyman Minsky)의 설명이에요. 안정된 시기가 길수록 빚을 갚는 방식이 점점 위험해져서, 불안정이 안에서 자라난다는 주장이에요. 그는 빚진 쪽을 세 가지로 나눴어요.
  - **헤지 금융(Hedge Finance)**: 버는 현금으로 이자와 원금을 다 갚을 수 있어요.
  - **투기 금융(Speculative Finance)**: 이자는 내지만 원금은 못 갚아서, 만기마다 빚을 다시 빌려야(차환, Roll over) 해요.
  - **폰지 금융(Ponzi Finance)**: 이자조차 못 내서 빚을 더 늘리거나 자산을 팔아야 해요.
- **신용/GDP 갭(Credit-to-GDP Gap)**: 민간 부채를 국내총생산(GDP)으로 나눈 비율이 장기 추세보다 몇 %포인트 높은지예요. 국제결제은행(BIS)이 위기 조기 경보 지표로 공개해요.

비유하면 **자전거**예요. 헤지는 스스로 페달을 밟아 가는 상태, 투기는 누가 뒤에서 계속 밀어 줘야(차환) 가는 상태, 폰지는 미는 힘이 점점 더 세져야 겨우 안 넘어지는 상태예요.

## 한 칸씩 따라가 봐요

해마다 현금 10억 원을 버는 회사가 있어요. 원금은 20년에 나눠 갚아요. 처음엔 부채 100억 원, 금리 5%예요. 사건이 하나씩 들어와요. 호황에 빚이 늘고, 금리가 오르고, 결국 경제 전체로 번져요.

::: sketch
```json
{"caption": "부채 사이클을 한 칸씩: 한 회사가 헤지 → 투기 → 폰지로 미끄러지고, 경제 전체의 고리가 돌아요(순환 그림은 설명용)", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "처음: 헤지", "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "부채 100억 · 금리 5%", "size": 22}, {"id": "inc", "type": "box", "x": 24, "y": 244, "w": 152, "h": 140, "label": "번 돈 10", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "bi", "type": "box", "x": 186, "y": 314, "w": 152, "h": 70, "label": "이자 5", "fill": "hachure", "size": 19}, {"id": "bp", "type": "box", "x": 186, "y": 244, "w": 152, "h": 70, "label": "원금 5", "size": 19}, {"id": "lim", "type": "line", "x": 10, "y": 244, "x2": 352, "y2": 244, "tone": "gray"}, {"id": "base", "type": "line", "x": 10, "y": 384, "x2": 352, "y2": 384}, {"id": "lad0", "type": "box", "x": 370, "y": 100, "w": 92, "h": 56, "label": "헤지", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sid0", "type": "text", "x": 472, "y": 128, "label": "다 갚아요", "tone": "red", "size": 18}, {"id": "lad1", "type": "box", "x": 370, "y": 192, "w": 92, "h": 56, "label": "투기", "size": 20}, {"id": "sid1", "type": "text", "x": 472, "y": 220, "label": "이자만 내요", "tone": "gray", "size": 18}, {"id": "la1", "type": "arrow", "x": 416, "y": 158, "x2": 416, "y2": 190, "tone": "gray"}, {"id": "lad2", "type": "box", "x": 370, "y": 284, "w": 92, "h": 56, "label": "폰지", "size": 20}, {"id": "sid2", "type": "text", "x": 472, "y": 312, "label": "이자도 못 내요", "tone": "gray", "size": 18}, {"id": "la2", "type": "arrow", "x": 416, "y": 250, "x2": 416, "y2": 282, "tone": "gray"}], "note": "번 돈 **10억 원**으로 이자 5억 + 원금 5억을 딱 맞게 갚아요. 막대가 회색 선을 넘지 않아요. ==헤지 금융==이에요.", "guess": {"ask": "호황에 빚이 150억이 되면(금리 5%) 어느 단계?", "choices": ["헤지", "투기", "폰지"], "answer": ["투기"]}}, {"title": "호황: 빚 150억", "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "부채 150억 · 금리 5%", "tone": "red", "size": 22}, {"id": "bi", "type": "box", "x": 186, "y": 279, "w": 152, "h": 105, "label": "이자 7.5", "fill": "hachure", "size": 19}, {"id": "bp", "type": "box", "x": 186, "y": 174, "w": 152, "h": 105, "label": "원금 7.5", "tone": "red", "size": 19}, {"id": "lad0", "type": "box", "x": 370, "y": 100, "w": 92, "h": 56, "label": "헤지", "size": 20}, {"id": "sid0", "type": "text", "x": 472, "y": 128, "label": "다 갚아요", "tone": "gray", "size": 18}, {"id": "lad1", "type": "box", "x": 370, "y": 192, "w": 92, "h": 56, "label": "투기", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sid1", "type": "text", "x": 472, "y": 220, "label": "이자만 내요", "tone": "red", "size": 18}], "note": "일이 잘되고 은행도 너그러워 빚이 **150억 원**이 돼요. 이자 7.5억은 내지만 원금 7.5억까지는 못 갚아서, 만기마다 ==다시 빌려야(차환)== 해요. 투기 금융이에요. 차환이 되는 동안은 문제없어 보여요.", "guess": {"ask": "같은 150억에 금리가 7%가 되면?", "choices": ["투기 그대로", "폰지", "헤지"], "answer": ["폰지"]}}, {"title": "금리 7%", "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "부채 150억 · 금리 7%", "tone": "red", "size": 22}, {"id": "bi", "type": "box", "x": 186, "y": 237, "w": 152, "h": 147, "label": "이자 10.5", "tone": "red", "fill": "hachure", "size": 19}, {"id": "bp", "type": "box", "x": 186, "y": 132, "w": 152, "h": 105, "label": "원금 7.5", "tone": "red", "size": 19}, {"id": "lad1", "type": "box", "x": 370, "y": 192, "w": 92, "h": 56, "label": "투기", "size": 20}, {"id": "sid1", "type": "text", "x": 472, "y": 220, "label": "이자만 내요", "tone": "gray", "size": 18}, {"id": "lad2", "type": "box", "x": 370, "y": 284, "w": 92, "h": 56, "label": "폰지", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sid2", "type": "text", "x": 472, "y": 312, "label": "이자도 못 내요", "tone": "red", "size": 18}], "note": "같은 150억에 금리가 **7%**로 오르자 이자가 10.5억 원으로 번 돈을 넘어요. 한 번의 금리 인상으로 ==투기가 폰지로== 바뀌었어요.", "guess": {"ask": "이자를 못 내는 만큼 또 빌리면 빚은?", "choices": ["줄어요", "그대로예요", "불어나요"], "answer": ["불어나요"]}}, {"title": "폰지의 길", "remove": ["inc", "bi", "bp", "lim", "base"], "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "부채 250억 · 금리 5%: 이자 12.5 > 번 돈 10", "tone": "red", "size": 20}, {"id": "pd0", "type": "box", "x": 40, "y": 80, "w": 150, "h": 48, "label": "250.00", "tone": "blue", "size": 22}, {"id": "pd1", "type": "box", "x": 40, "y": 156, "w": 150, "h": 48, "label": "252.50", "size": 22}, {"id": "pa1", "type": "arrow", "x": 115, "y": 130, "x2": 115, "y2": 154}, {"id": "pb1", "type": "text", "x": 206, "y": 142, "label": "+2.50 또 빌려요", "tone": "red", "size": 18}, {"id": "pd2", "type": "box", "x": 40, "y": 232, "w": 150, "h": 48, "label": "255.12", "size": 22}, {"id": "pa2", "type": "arrow", "x": 115, "y": 206, "x2": 115, "y2": 230}, {"id": "pb2", "type": "text", "x": 206, "y": 218, "label": "+2.62 또 빌려요", "tone": "red", "size": 18}, {"id": "pd3", "type": "box", "x": 40, "y": 308, "w": 150, "h": 48, "label": "257.88", "tone": "red", "fill": "hachure", "size": 22}, {"id": "pa3", "type": "arrow", "x": 115, "y": 282, "x2": 115, "y2": 306}, {"id": "pb3", "type": "text", "x": 206, "y": 294, "label": "+2.76 또 빌려요", "tone": "red", "size": 18}], "note": "부채 250억, 금리 5%면 이자 12.5억이 번 돈 10억을 넘어요. 모자란 만큼 또 빌리면 빚이 ==252.50 → 255.12 → 257.88==로 **복리로** 불어나요. 새로 빌려주는 사람이 있을 때만 버텨요."}, {"title": "경제 전체: 올라갈 때", "remove": ["pd0", "pd1", "pa1", "pb1", "pd2", "pa2", "pb2", "pd3", "pa3", "pb3", "lad0", "sid0", "lad1", "sid1", "la1", "lad2", "sid2", "la2"], "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "올라갈 때 (설명용)", "tone": "blue", "size": 20}, {"id": "lp0", "type": "box", "x": 170, "y": 82, "w": 300, "h": 52, "label": "대출이 늘어요", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lr0", "type": "arrow", "x": 390, "y": 134, "x2": 470, "y2": 196, "tone": "blue"}, {"id": "lp1", "type": "box", "x": 336, "y": 196, "w": 290, "h": 52, "label": "돈(예금)이 늘어 더 써요", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lr1", "type": "arrow", "x": 470, "y": 248, "x2": 400, "y2": 310, "tone": "blue"}, {"id": "lp2", "type": "box", "x": 170, "y": 310, "w": 300, "h": 52, "label": "자산 값이 올라요", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lr2", "type": "arrow", "x": 240, "y": 310, "x2": 160, "y2": 248, "tone": "blue"}, {"id": "lp3", "type": "box", "x": 14, "y": 196, "w": 290, "h": 52, "label": "담보가 커져 더 빌려줘요", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lr3", "type": "arrow", "x": 160, "y": 196, "x2": 240, "y2": 134, "tone": "blue"}], "note": "경제 전체로 보면(설명용) 대출이 예금을 만들어 지출이 늘고, 자산 값이 오르고, 커진 담보로 ==더 빌려줘요==. 고리가 스스로 힘을 얻어요.", "guess": {"ask": "모두가 한꺼번에 자산을 팔면 자산 값은?", "choices": ["올라요", "그대로예요", "떨어져요"], "answer": ["떨어져요"]}}, {"title": "경제 전체: 내려갈 때", "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "내려갈 때 (설명용)", "tone": "red", "size": 20}, {"id": "lp0", "type": "box", "x": 170, "y": 82, "w": 300, "h": 52, "label": "빚 갚으려 자산을 팔아요", "tone": "red", "fill": "hachure", "size": 19}, {"id": "lr0", "type": "arrow", "x": 390, "y": 134, "x2": 470, "y2": 196, "tone": "red"}, {"id": "lp1", "type": "box", "x": 336, "y": 196, "w": 290, "h": 52, "label": "자산 값이 떨어져요", "tone": "red", "fill": "hachure", "size": 19}, {"id": "lr1", "type": "arrow", "x": 470, "y": 248, "x2": 400, "y2": 310, "tone": "red"}, {"id": "lp2", "type": "box", "x": 170, "y": 310, "w": 300, "h": 52, "label": "담보가 줄어 대출을 거둬요", "tone": "red", "fill": "hachure", "size": 19}, {"id": "lr2", "type": "arrow", "x": 240, "y": 310, "x2": 160, "y2": 248, "tone": "red"}, {"id": "lp3", "type": "box", "x": 14, "y": 196, "w": 290, "h": 52, "label": "돈이 줄어 덜 써요", "tone": "red", "fill": "hachure", "size": 19}, {"id": "lr3", "type": "arrow", "x": 160, "y": 196, "x2": 240, "y2": 134, "tone": "red"}], "note": "많은 회사가 한꺼번에 폰지 쪽으로 밀리면 고리가 거꾸로 돌아요(설명용). 자산을 팔아 갚고, 값이 떨어지고, 은행이 대출을 거두고, 돈이 줄어 덜 써요. 피셔의 ==부채-디플레이션==이에요.", "guess": {"ask": "신용 갭이 6%포인트면 완충 자본은?", "choices": ["0%", "1.25%", "2.5%"], "answer": ["1.25%"]}}, {"title": "감독 당국의 대응", "remove": ["lp0", "lr0", "lp1", "lr1", "lp2", "lr2", "lp3", "lr3"], "add": [{"id": "st", "type": "text", "x": 24, "y": 36, "label": "바젤 III 경기대응 완충 자본 안내", "size": 20}, {"id": "cax", "type": "arrow", "x": 80, "y": 360, "x2": 606, "y2": 360}, {"id": "cay", "type": "arrow", "x": 143.8, "y": 366, "x2": 143.8, "y2": 96}, {"id": "cxl", "type": "text", "x": 450, "y": 338, "label": "신용/GDP 갭(%p)", "size": 18}, {"id": "cyl", "type": "text", "x": 153.8, "y": 94, "label": "완충 자본(%)", "size": 18}, {"id": "c1", "type": "line", "x": 80, "y": 360, "x2": 207.5, "y2": 360, "tone": "blue"}, {"id": "c2", "type": "line", "x": 207.5, "y": 360, "x2": 462.5, "y2": 130, "tone": "blue"}, {"id": "c3", "type": "line", "x": 462.5, "y": 130, "x2": 590, "y2": 130, "tone": "blue"}, {"id": "cxt2", "type": "text", "x": 201.5, "y": 390, "label": "2", "tone": "gray", "size": 18}, {"id": "cxt10", "type": "text", "x": 450.5, "y": 390, "label": "10", "tone": "gray", "size": 18}, {"id": "cyt125", "type": "text", "x": 95.8, "y": 245, "label": "1.25", "tone": "gray", "size": 18}, {"id": "cyt250", "type": "text", "x": 95.8, "y": 130, "label": "2.5", "tone": "gray", "size": 18}, {"id": "cp0", "type": "circle", "x": 175.6, "y": 360, "r": 7, "tone": "red", "fill": "solid"}, {"id": "cpl0", "type": "text", "x": 153.6, "y": 306, "label": "갭 1 → 0%", "tone": "red", "size": 18}, {"id": "cp1", "type": "circle", "x": 335, "y": 245, "r": 7, "tone": "red", "fill": "solid"}, {"id": "cpl1", "type": "text", "x": 349, "y": 259, "label": "갭 6 → 1.25%", "tone": "red", "size": 18}, {"id": "cp2", "type": "circle", "x": 526.2, "y": 130, "r": 7, "tone": "red", "fill": "solid"}, {"id": "cpl2", "type": "text", "x": 466.2, "y": 102, "label": "갭 12 → 2.5%", "tone": "red", "size": 18}], "note": "그래서 바젤 III는 신용/GDP 갭이 **2%포인트 이하면 0%**, 10%포인트 이상이면 최대 2.5%의 완충 자본을 쌓게 안내해요. 갭 6이면 ==1.25%==예요. 호황에 쌓았다가 위기 때 풀어요."}]}
```
:::

왼쪽 막대가 해마다 버는 돈, 오른쪽 막대가 그해 갚아야 할 돈(아래 이자, 위 원금)이에요. 회색 가로선을 넘는 부분은 번 돈으로 못 갚아요. 오른쪽 사다리가 민스키의 세 단계예요. 순환 그림 두 칸은 설명용이에요.

같은 계산을 코드로 해 봐요.

```python
INCOME = 10.0                       # 해마다 버는 현금(억 원)

def classify(debt, rate, years_to_repay=20):
    interest = debt * rate
    principal = debt / years_to_repay
    if interest + principal <= INCOME:
        kind = "헤지"
    elif interest <= INCOME:
        kind = "투기"
    else:
        kind = "폰지"
    return round(interest, 2), round(principal, 2), kind

for debt in (100, 150, 250):
    for rate in (0.05, 0.07):
        i, p, k = classify(debt, rate)
        print(f"부채 {debt}, 금리 {rate:.0%}: 이자 {i} 원금 {p} → {k}")

debt = 250.0                         # 폰지: 이자를 못 내는 만큼 더 빌려요
for year in range(1, 4):
    shortfall = debt * 0.05 - INCOME
    debt += shortfall
    print(f"{year}년 뒤 부채 {debt:.2f} (새로 빌린 부족분 {shortfall:.2f})")

def ccyb(gap):                       # 바젤 III 안내: 갭 2%p 이하 0, 10%p 이상 2.5%, 사이는 직선
    return round(min(max((gap - 2) / 8, 0), 1) * 2.5, 3)
print("신용 갭 1, 6, 12 → 완충 자본:", ccyb(1), ccyb(6), ccyb(12))
```

실행 결과

```text
부채 100, 금리 5%: 이자 5.0 원금 5.0 → 헤지
부채 100, 금리 7%: 이자 7.0 원금 5.0 → 투기
부채 150, 금리 5%: 이자 7.5 원금 7.5 → 투기
부채 150, 금리 7%: 이자 10.5 원금 7.5 → 폰지
부채 250, 금리 5%: 이자 12.5 원금 12.5 → 폰지
부채 250, 금리 7%: 이자 17.5 원금 12.5 → 폰지
1년 뒤 부채 252.50 (새로 빌린 부족분 2.50)
2년 뒤 부채 255.12 (새로 빌린 부족분 2.62)
3년 뒤 부채 257.88 (새로 빌린 부족분 2.76)
신용 갭 1, 6, 12 → 완충 자본: 0.0 1.25 2.5
```

- 금리가 5%에서 7%로 한 번 오르자 부채 150억 회사는 **투기에서 폰지로** 떨어지고, 부채 100억 회사도 헤지에서 투기로 한 칸 내려가요.
- 폰지가 되면 이자를 못 내는 만큼 더 빌려서 빚이 복리로 불어나요. 새로 빌려주는 사람이 있을 때만 버텨요.
- 많은 회사가 한꺼번에 폰지 쪽으로 밀리면 자산을 팔아 갚으려 하고, 자산 값이 떨어져 담보가 줄고, 은행은 대출을 거둬요. 피셔가 말한 부채-디플레이션의 고리예요.
- 그래서 바젤 III는 신용/GDP 갭을 참고 지표로 삼아, 갭이 2%포인트 이하면 경기대응 완충 자본 0%, 10%포인트 이상이면 최대 2.5%(위험가중자산 대비)를 쌓게 하는 기준을 안내해요. 호황에 쌓았다가 위기 때 풀어서 대출이 급히 줄지 않게 하려는 거예요.

## 왜 이렇게 돼요?

1. **올라갈 때 스스로 강해져요**: 대출이 예금을 만들어 지출과 자산 수요가 늘고, 자산 값이 오르면 담보 가치가 커져 더 빌릴 수 있어요. 성공이 이어지면 빌려주는 쪽도 위험을 낮게 봐요.
2. **안정이 불안정을 키워요(민스키)**: 오래 문제가 없으면 사람들은 차환이 언제나 될 거라 믿고 투기·폰지 구조를 받아들여요. 위험은 위기 직전에 가장 크지만, 그때 가장 작아 보여요.
3. **내려갈 때도 스스로 강해져요(피셔)**: 빚을 줄이려고 모두가 동시에 자산을 팔면 값이 떨어지고, 값이 떨어지면 남은 빚의 무게가 커져 더 팔아야 해요. 한 사람에게는 합리적인 디레버리징이 모두가 하면 손실을 키워요.

## 이 설명이 깔고 있는 가정

::: assume
회사 예는 현금 수입이 10억 원으로 고정되고 금리만 움직인다고 단순화했어요. 실제로는 금리가 오를 때 매출도 줄어 두 쪽이 함께 나빠지는 경우가 많아요. 데이터는 이 그림과 대체로 맞아요. Jordà, Schularick, Taylor(2013)는 14개 선진국의 1870~2008년 자료에서, 금융위기를 동반한 침체가 더 큰 비용을 치르고 확장기에 신용이 많이 늘었을수록 뒤따르는 침체가 더 깊고 회복이 느리다고 보고했어요. BIS도 신용/GDP 갭을 은행 위기의 조기 경보 지표로 설명해요(다만 참고점일 뿐, 각국 당국이 판단을 더해 정해요). 다른 설명도 있어요. 부채가 위기의 원인이라기보다 생산성 둔화나 수요 부족 같은 더 깊은 원인의 증상이라는 시각이에요. 또 "부채 사이클"을 일정한 주기로 되풀이되는 법칙처럼 말하는 대중서가 많지만, 학계에서 주기의 길이가 정해져 있다는 합의는 없어요.
:::

## 이럴 땐 조심해요

- **신용/GDP 갭의 약점**: 장기 추세를 통계 필터로 뽑기 때문에, 금융이 깊어지는 정상적인 성장 중이거나 위기 뒤 신용이 오래 줄어든 시기에는 잘못된 신호를 낼 수 있어요.
- **빚의 종류**: 같은 빚이라도 자기 나라 통화로 진 장기 고정금리 빚과, 외화로 진 단기 변동금리 빚은 위험이 달라요. 1997년 아시아 위기가 뒤쪽의 위험을 보여 줬어요.
- **정부 부채와 민간 부채**: 민스키와 피셔의 이야기는 주로 가계·기업·금융기관의 빚이에요. 자기 통화를 발행하는 정부의 빚은 작동 방식이 달라서 따로 봐야 해요.

## 스스로 확인해 봐요

::: check
부채 150억 회사가 금리 5%에서는 투기 금융인데 7%에서는 폰지 금융이 되는 이유를 숫자로 설명해 보세요.

5%에서 이자는 7.5억 원이라 번 돈 10억 원보다 작아서 이자는 내지만, 원금 7.5억 원까지는 못 갚아요(투기). 7%에서는 이자가 10.5억 원으로 번 돈을 넘어서 이자조차 못 내니 폰지예요.
:::

::: check
민스키가 "안정이 불안정을 낳는다"고 한 이유를 내 말로 설명해 보세요.

문제없는 시기가 길면 빌리는 쪽과 빌려주는 쪽 모두 차환이 언제나 될 거라 믿고 투기·폰지 구조를 받아들여요. 그래서 위험은 쌓이는데 겉으로는 가장 안전해 보여요.
:::

::: check
안 보고 계산해 보세요. 신용/GDP 갭이 4%포인트일 때 바젤 III 안내에 따른 완충 자본은 몇 %일까요?

(4 − 2) ÷ 8 × 2.5 = 0.625%예요.
:::
