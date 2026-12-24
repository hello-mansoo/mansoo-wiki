---
{
  "title": "재무제표 3종",
  "titleEn": "Income Statement · Balance Sheet · Cash Flow Statement",
  "summary": "1년 성적(손익), 한 시점의 재산(재무상태), 실제 현금 이동(현금흐름)을 적은 세 장의 표예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["accounting","financial-statements","valuation"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-30",
  "links": [
    {"to":"stocks/eps","kind":"then","reason":"손익계산서 맨 아래 순이익을 주식 수로 나누면 EPS가 돼요. 어느 줄의 이익을 쓰느냐가 EPS의 품질을 정하니, 손익계산서를 읽은 다음에 보면 좋아요."},
    {"to":"stocks/bps","kind":"then","reason":"재무상태표의 자본(자산 − 부채)을 주식 수로 나눈 값이 BPS예요. 재무상태표의 자본 한 줄이 어떻게 한 주의 장부 몫이 되는지 이어서 볼 수 있어요."},
    {"to":"stocks/roe","kind":"then","reason":"ROE는 손익계산서의 순이익(1년 흐름)을 재무상태표의 자본(한 시점 잔액)으로 나눈 값이라, 두 표를 이어야 계산돼요."},
    {"to":"stocks/dcf","kind":"then","reason":"DCF가 할인하는 잉여현금흐름은 현금흐름표의 영업활동현금흐름에서 설비투자를 뺀 값이에요. 이익이 아니라 현금으로 회사 가치를 재는 방법으로 이어져요."},
    {"to":"data-db/keys","kind":"related","reason":"세 재무제표는 같은 거래를 서로 다른 표에 적고 순이익·현금 잔액 같은 공통 값으로 이어져요. 데이터베이스 테이블을 키로 이어 일관성을 확인하는 것과 같은 구조예요."}
  ],
  "sources": [
    {"title":"IFRS 18 Presentation and Disclosure in Financial Statements (2027-01-01 이후 시작 회계연도, IAS 1 대체)","url":"https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/","publisher":"IFRS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"IAS 1 Presentation of Financial Statements","url":"https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/","publisher":"IFRS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"DART 전자공시시스템 (상장사 사업보고서·재무제표 원문)","url":"https://dart.fss.or.kr/","publisher":"금융감독원","kind":"official","accessed":"2026-12-21"},
    {"title":"Financial Statement Analysis and Security Valuation, 5th ed. (Penman)","publisher":"McGraw-Hill","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

올해 이익을 많이 냈다는 회사가 현금이 모자라 돈을 빌린대요. 어떻게 그럴 수 있을까요?

EPS, PER, PBR, ROE 같은 지표는 모두 재무제표의 숫자를 나누거나 곱해서 만들어요. 숫자가 **어느 표의 어느 줄**에서 왔는지 모르면, 같은 이름의 지표가 왜 사이트마다 다른지, 이익은 났는데 왜 현금이 모자란지 설명할 수 없어요. 재무제표는 "한 해 동안 무엇이 일어났고, 그 결과 지금 무엇이 남았나"를 세 방향에서 적어요.

## 이름부터 알고 가요

- **손익계산서(Income Statement)**: 1년 같은 **기간** 동안 번 돈(수익)과 쓴 돈(비용), 그 차이인 이익을 적어요. 한국 회계기준(K-IFRS) 공시에서는 포괄손익계산서라는 이름으로 나와요.
- **재무상태표(Balance Sheet, Statement of Financial Position)**: 기말 같은 **한 시점**에 가진 것(자산), 갚을 것(부채), 그 차이(자본)를 적어요.
- **현금흐름표(Cash Flow Statement)**: 기간 동안 현금이 실제로 들어오고 나간 기록이에요. 영업·투자·재무 세 칸으로 나눠요.
- **회계 등식(Accounting Equation)**: 자산 = 부채 + 자본이에요. 장부는 이 식이 언제나 맞도록 적어요.
- **발생주의(Accrual Basis)**: 현금이 오가지 않아도 거래가 생긴 때 수익·비용을 적는 원칙이에요. 이익과 현금이 달라지는 원인이죠.
- **감가상각비(Depreciation)**: 기계·건물 값을 쓰는 햇수에 나눠 해마다 비용으로 적는 금액이에요. 그해에 현금이 나가지는 않아요.
- **연결재무제표(Consolidated Financial Statements)**: 자회사까지 한 회사처럼 합친 표예요.

비유하면 손익계산서는 **한 달 가계부**, 재무상태표는 **월말에 찍은 통장 잔고와 대출 잔액**, 현금흐름표는 **통장 입출금 내역**이에요.

## 한 칸씩 따라가 봐요

가상의 예시 회사 **가나전자**의 1년을 따라가요(단위 억 원). 처음에는 기초 자본 1,850, 기초 현금 240만 알고 있어요. 한 해 동안 생긴 일이 세 표에 차례로 적혀요.

::: sketch
```json
{"caption": "가나전자(가상)의 1년이 세 재무제표에 차례로 적히는 과정 (단위 억 원)", "kind": "frames", "width": 640, "height": 370, "frames": [{"title": "기초", "add": [{"id": "h0", "type": "text", "x": 20, "y": 32, "label": "손익계산서 (1년)", "size": 19}, {"id": "u0", "type": "line", "x": 20, "y": 52, "x2": 210, "y2": 52, "tone": "gray"}, {"id": "h1", "type": "text", "x": 226, "y": 32, "label": "재무상태표 (기말)", "size": 19}, {"id": "u1", "type": "line", "x": 226, "y": 52, "x2": 416, "y2": 52, "tone": "gray"}, {"id": "h2", "type": "text", "x": 432, "y": 32, "label": "현금흐름표 (1년)", "size": 19}, {"id": "u2", "type": "line", "x": 432, "y": 52, "x2": 622, "y2": 52, "tone": "gray"}, {"id": "bs1", "type": "text", "x": 226, "y": 86, "label": "기초 자본 1,850", "size": 18}, {"id": "cf1", "type": "text", "x": 432, "y": 86, "label": "기초 현금 240", "size": 18}, {"id": "empty", "type": "text", "x": 20, "y": 86, "label": "아직 비어 있어요", "tone": "gray", "size": 18}], "note": "한 해가 시작될 때는 기초 자본 1,850과 기초 현금 240만 있어요. 손익계산서는 1년 동안의 기록이라 아직 비어 있어요.", "guess": {"ask": "매출 2,500에서 원가 1,750, 판관비 450을 빼면 영업이익은?", "choices": ["300", "750", "2,050"], "answer": ["300"]}}, {"title": "매출 → 영업이익", "remove": ["empty"], "add": [{"id": "is1", "type": "text", "x": 20, "y": 86, "label": "매출 2,500", "tone": "red", "size": 18}, {"id": "is2", "type": "text", "x": 20, "y": 117, "label": "매출원가 −1,750", "tone": "red", "size": 18}, {"id": "is3", "type": "text", "x": 20, "y": 148, "label": "판관비 −450", "tone": "red", "size": 18}, {"id": "is4", "type": "text", "x": 20, "y": 179, "label": "영업이익 300", "tone": "red", "size": 18}], "note": "1년 동안 2,500어치를 팔았어요. 만드는 데 든 원가 1,750과 판매·관리에 쓴 450을 빼면 ==영업이익 300==이에요. 본업으로 번 돈이죠."}, {"title": "영업이익 → 순이익", "add": [{"id": "is1", "type": "text", "x": 20, "y": 86, "label": "매출 2,500", "size": 18}, {"id": "is2", "type": "text", "x": 20, "y": 117, "label": "매출원가 −1,750", "size": 18}, {"id": "is3", "type": "text", "x": 20, "y": 148, "label": "판관비 −450", "size": 18}, {"id": "is4", "type": "text", "x": 20, "y": 179, "label": "영업이익 300", "tone": "blue", "size": 18}, {"id": "is5", "type": "text", "x": 20, "y": 210, "label": "이자 −40, +10", "tone": "red", "size": 18}, {"id": "is6", "type": "text", "x": 20, "y": 241, "label": "토지 처분 +50", "tone": "red", "size": 18}, {"id": "is7", "type": "text", "x": 20, "y": 272, "label": "법인세 −70", "tone": "red", "size": 18}, {"id": "is8", "type": "text", "x": 20, "y": 303, "label": "순이익 250", "tone": "red", "size": 18}], "note": "이자를 40 내고 10 받았어요. 땅을 팔아 한 번뿐인 이익 50이 생겼고, 법인세 70을 냈어요. 주주 몫으로 남은 ==순이익은 250==이에요.", "guess": {"ask": "기초 자본 1,850에 순이익 250, 배당 100이면 기말 자본은?", "choices": ["1,850", "2,000", "2,100"], "answer": ["2,000"]}}, {"title": "재무상태표로", "add": [{"id": "is5", "type": "text", "x": 20, "y": 210, "label": "이자 −40, +10", "size": 18}, {"id": "is6", "type": "text", "x": 20, "y": 241, "label": "토지 처분 +50", "size": 18}, {"id": "is7", "type": "text", "x": 20, "y": 272, "label": "법인세 −70", "size": 18}, {"id": "is8", "type": "text", "x": 20, "y": 303, "label": "순이익 250", "tone": "blue", "size": 18}, {"id": "bs2", "type": "text", "x": 226, "y": 117, "label": "+ 순이익 250", "tone": "red", "size": 18}, {"id": "bs3", "type": "text", "x": 226, "y": 148, "label": "− 배당 100", "tone": "red", "size": 18}, {"id": "bs4", "type": "text", "x": 226, "y": 179, "label": "기말 자본 2,000", "tone": "red", "size": 18}, {"id": "bs5", "type": "text", "x": 226, "y": 210, "label": "부채 1,500", "tone": "red", "size": 18}, {"id": "bs6", "type": "text", "x": 226, "y": 241, "label": "자산 3,500", "tone": "red", "size": 18}, {"id": "bs7", "type": "text", "x": 226, "y": 272, "label": "= 부채 + 자본", "tone": "red", "size": 18}], "note": "순이익 250은 자본에 쌓이고 배당 100은 자본에서 나가요. 기말 자본은 **2,000**이에요. 부채 1,500과 더하면 자산 3,500과 딱 맞아요(자산 = 부채 + 자본).", "guess": {"ask": "영업활동 현금은 순이익 250보다 많을까요, 적을까요?", "choices": ["많아요", "같아요", "적어요"], "answer": ["많아요"]}}, {"title": "영업 현금으로", "add": [{"id": "bs2", "type": "text", "x": 226, "y": 117, "label": "+ 순이익 250", "size": 18}, {"id": "bs3", "type": "text", "x": 226, "y": 148, "label": "− 배당 100", "size": 18}, {"id": "bs4", "type": "text", "x": 226, "y": 179, "label": "기말 자본 2,000", "tone": "blue", "size": 18}, {"id": "bs5", "type": "text", "x": 226, "y": 210, "label": "부채 1,500", "size": 18}, {"id": "bs6", "type": "text", "x": 226, "y": 241, "label": "자산 3,500", "size": 18}, {"id": "bs7", "type": "text", "x": 226, "y": 272, "label": "= 부채 + 자본", "size": 18}, {"id": "cf2", "type": "text", "x": 432, "y": 117, "label": "순이익 250", "tone": "red", "size": 18}, {"id": "cf3", "type": "text", "x": 432, "y": 148, "label": "+ 감가상각 100", "tone": "red", "size": 18}, {"id": "cf4", "type": "text", "x": 432, "y": 179, "label": "− 토지 이익 50", "tone": "red", "size": 18}, {"id": "cf5", "type": "text", "x": 432, "y": 210, "label": "− 운전자본 20", "tone": "red", "size": 18}, {"id": "cf6", "type": "text", "x": 432, "y": 241, "label": "= 영업 +280", "tone": "red", "size": 18}], "note": "현금은 순이익과 달라요. 현금이 안 나간 감가상각비 100은 더하고, 투자 칸에서 셀 토지 이익 50은 빼고, 외상·재고로 묶인 20은 빼요. ==영업활동 현금 +280==이에요.", "guess": {"ask": "투자 −70, 재무 −150이면 기말 현금은?", "choices": ["240", "300", "520"], "answer": ["300"]}}, {"title": "기말 현금", "add": [{"id": "cf2", "type": "text", "x": 432, "y": 117, "label": "순이익 250", "size": 18}, {"id": "cf3", "type": "text", "x": 432, "y": 148, "label": "+ 감가상각 100", "size": 18}, {"id": "cf4", "type": "text", "x": 432, "y": 179, "label": "− 토지 이익 50", "size": 18}, {"id": "cf5", "type": "text", "x": 432, "y": 210, "label": "− 운전자본 20", "size": 18}, {"id": "cf6", "type": "text", "x": 432, "y": 241, "label": "= 영업 +280", "tone": "blue", "size": 18}, {"id": "cf7", "type": "text", "x": 432, "y": 272, "label": "투자 −70", "tone": "red", "size": 18}, {"id": "cf8", "type": "text", "x": 432, "y": 303, "label": "재무 −150", "tone": "red", "size": 18}, {"id": "cf9", "type": "text", "x": 432, "y": 334, "label": "기말 현금 300", "tone": "red", "size": 18}], "note": "설비에 150을 쓰고 땅을 80에 팔아 투자 −70, 배당 100과 빚 상환 50으로 재무 −150이에요. 240 + 280 − 70 − 150 = ==기말 현금 300==이에요."}]}
```
:::

빨간색이 이번 단계에서 적힌 줄이에요. 손익계산서의 순이익 250이 재무상태표와 현금흐름표로 그대로 넘어가는 것을 따라가 보세요.

```python
sales, cogs, sga = 2500, 1750, 450                # 가나전자(가상) 1년, 단위: 억 원
op_income = sales - cogs - sga                    # 영업이익
interest_exp, interest_inc, land_gain = 40, 10, 50
pretax = op_income - interest_exp + interest_inc + land_gain
tax = 70
net_income = pretax - tax

equity_begin, dividends = 1850, 100
equity_end = equity_begin + net_income - dividends
assets_end, liabilities_end = 3500, 1500

dep, wc_increase = 100, 20
cfo = net_income + dep - land_gain - wc_increase  # 영업활동
cfi = -150 + 80                                   # 투자활동: 설비 구입, 토지 매각
cff = -dividends - 50                             # 재무활동: 배당, 차입금 상환
cash_begin = 240
cash_end = cash_begin + cfo + cfi + cff

print("영업이익", op_income, "| 세전이익", pretax, "| 순이익", net_income)
print("자본: 기초", equity_begin, "+ 순이익", net_income, "- 배당", dividends, "=", equity_end)
print("자산 = 부채 + 자본 ?", assets_end, "=", liabilities_end, "+", equity_end, "->", assets_end == liabilities_end + equity_end)
print("현금: 기초", cash_begin, "+ 영업", cfo, "+ 투자", cfi, "+ 재무", cff, "=", cash_end)
print("순이익", net_income, "vs 영업활동현금흐름", cfo, "(차이", cfo - net_income, ")")
```

실행 결과

```text
영업이익 300 | 세전이익 320 | 순이익 250
자본: 기초 1850 + 순이익 250 - 배당 100 = 2000
자산 = 부채 + 자본 ? 3500 = 1500 + 2000 -> True
현금: 기초 240 + 영업 280 + 투자 -70 + 재무 -150 = 300
순이익 250 vs 영업활동현금흐름 280 (차이 30 )
```

## 왜 이렇게 돼요?

1. 손익계산서는 기간의 **흐름**, 재무상태표는 시점의 **잔액**이에요. 통장으로 치면 거래 내역과 잔고죠.
2. 흐름이 잔액을 바꿔요. 그래서 순이익이 자본으로, 현금 증감이 현금 잔액으로 이어져요. 이 연결이 깨지면 장부 어딘가가 틀린 거예요.
3. 발생주의 때문에 이익과 현금은 달라요. 기계값은 산 해에 한꺼번에 비용으로 잡지 않고 여러 해에 나눠(감가상각) 잡아요. 외상 매출은 이익이지만 아직 현금이 아니에요. 현금흐름표는 이 차이를 되돌려 "실제 현금"을 보여 줘요.

## 이럴 땐 조심해요

- **일회성 항목**: 토지 처분 이익 50은 내년에 반복되지 않아요. 순이익만 보면 회사가 해마다 낼 수 있는 실력을 부풀려 보게 돼요.
- **회계 선택**: 감가상각 기간, 개발비를 비용으로 볼지 자산으로 볼지에 따라 같은 회사도 이익과 자본이 달라져요.
- **연결과 별도**: 자회사를 합친 연결 숫자와 본사만의 별도 숫자는 달라요. 지표는 보통 연결 기준의 지배주주 몫을 써요.
- **규칙이 바뀌어요**: 국제 기준 IFRS 18이 2027년 1월 1일 이후 시작하는 회계연도부터 IAS 1을 대체하고, 손익계산서에 영업이익(operating profit) 같은 소계를 정해 둬요. 한국 기준의 적용 방식과 시점은 한국회계기준원 자료로 확인이 필요해요.

## 스스로 확인해 봐요

::: check
순이익이 250인데 영업활동현금흐름이 280인 이유를 세 가지 항목으로 설명해 보세요.

감가상각비 100은 현금이 나가지 않은 비용이라 더하고, 토지 처분 이익 50은 투자활동 칸에서 세니까 빼고, 늘어난 매출채권·재고 20은 현금이 묶인 것이라 빼요. 250 + 100 − 50 − 20 = 280이에요.
:::

::: check
안 보고 "기초 자본 → 기말 자본" 식을 다시 써 보세요. 배당을 두 배로 늘리면 기말 자본은 얼마일까요?

기말 자본 = 기초 자본 + 순이익 − 배당이에요. 배당이 200이면 1,850 + 250 − 200 = 1,900이에요.
:::

::: check
"이익이 났는데 현금이 모자란" 회사가 생기는 까닭을 발생주의라는 말을 써서 내 말로 설명해 보세요.

발생주의는 현금이 오가기 전에 거래가 생긴 때 수익과 비용을 적어요. 외상으로 많이 팔면 이익은 크게 잡히지만 돈은 아직 안 들어왔고, 설비를 사면 현금은 한꺼번에 나가도 비용은 여러 해에 나눠 잡혀요. 그래서 이익과 현금이 크게 벌어질 수 있어요.
:::
