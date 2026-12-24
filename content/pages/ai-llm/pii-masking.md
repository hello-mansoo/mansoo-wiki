---
{
  "title": "개인정보 가리기: 정규식·NER·LLM",
  "titleEn": "Masking personal data: regex, NER and LLMs",
  "summary": "모델에 보내기 전에 전화번호·메일·이름을 자리표시자로 바꾸고, 답에서 되돌리는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["pii","privacy","regex","ner","llm"],
  "asOf": "2026-12-23",
  "reviewAfter": "2027-06-23",
  "links": [
    {"to":"ai-llm/ai-gateway","kind":"builds_on","reason":"AI 게이트웨이 페이지의 예는 기록만 가리고 모델 회사에는 원문을 보냈어요. 그 문에서 '보내기 전에 가리기'까지 하려면 무엇이 찾고 무엇이 되돌리는지를 이 페이지가 이어서 풀어요."},
    {"to":"ai-llm/machine-learning","kind":"builds_on","reason":"개체명 인식 모델은 사람이 라벨을 붙인 예시 문장으로 숫자를 고른 머신러닝 모델이에요. 그래서 정규식과 달리 예시에 없던 모양에서는 놓치거나 잘못 붙일 수 있어요."},
    {"to":"ai-llm/tokenization-bpe","kind":"builds_on","reason":"개체명 인식은 글을 토큰으로 자른 뒤 토큰마다 라벨을 하나씩 붙여요. 이름 하나가 토큰 여러 개로 잘리기 때문에 '시작'과 '안쪽' 라벨이 따로 필요해요."},
    {"to":"cs/hash-encrypt-encode","kind":"contrasts","reason":"해시는 되돌릴 수 없고 암호화는 키가 있어야 되돌려요. 자리표시자와 대응표는 키 대신 표를 가진 쪽만 되돌리는 방식이라, 무엇을 지켜야 하는지가 서로 달라요."},
    {"to":"ai-llm/rag-hybrid-freshness","kind":"applies","reason":"문서를 잘라 검색 색인에 넣을 때 그 안의 전화번호와 이름도 같이 들어가서, 남의 질문에 딸려 나올 수 있어요. 색인에 넣기 전이 가릴 자리 넷 중 하나예요."},
    {"to":"ai-llm/enterprise-agents","kind":"related","reason":"직원마다 에이전트를 주면 고객 정보가 든 프롬프트가 하루에도 수없이 모델로 나가요. 그 공통 바닥에서 개인 정보를 가리는 부품이 실제로 무엇을 하는지가 이 페이지예요."}
  ],
  "sources": [
    {"title":"개인정보 보호법 [시행 2026. 9. 11.] [법률 제21445호] 제2조, 제3조, 제23조, 제24조, 제28조의4, 제58조의2","url":"https://www.law.go.kr/법령/개인정보보호법","publisher":"국가법령정보센터","kind":"official","accessed":"2026-12-23"},
    {"title":"개인정보 보호법 시행령 [시행 2026. 11. 10.] [대통령령 제36804호] 제19조(고유식별정보의 범위)","url":"https://www.law.go.kr/법령/개인정보보호법시행령","publisher":"국가법령정보센터","kind":"official","accessed":"2026-12-23"},
    {"title":"LLM02:2025 Sensitive Information Disclosure","url":"https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/","publisher":"OWASP Gen AI Security Project","kind":"official","accessed":"2026-12-23"},
    {"title":"Presidio documentation — home (main features, no-guarantee warning)","url":"https://presidio.dataprivacystack.org/","publisher":"Data Privacy Stack (Presidio)","kind":"official","accessed":"2026-12-23"},
    {"title":"Presidio Analyzer (recognizers, RecognizerResult)","url":"https://presidio.dataprivacystack.org/analyzer/","publisher":"Data Privacy Stack (Presidio)","kind":"official","accessed":"2026-12-23"},
    {"title":"Presidio — PII entities supported (detection method per entity)","url":"https://presidio.dataprivacystack.org/supported_entities/","publisher":"Data Privacy Stack (Presidio)","kind":"official","accessed":"2026-12-23"},
    {"title":"Presidio — Customizing the NLP models (default spaCy en_core_web_lg)","url":"https://presidio.dataprivacystack.org/analyzer/customizing_nlp_models/","publisher":"Data Privacy Stack (Presidio)","kind":"official","accessed":"2026-12-23"},
    {"title":"Presidio Anonymizer (built-in operators, deanonymize)","url":"https://presidio.dataprivacystack.org/anonymizer/","publisher":"Data Privacy Stack (Presidio)","kind":"official","accessed":"2026-12-23"},
    {"title":"Presidio — Project transition update","url":"https://github.com/data-privacy-stack/presidio/blob/main/docs/project_transition.md","publisher":"Data Privacy Stack (Presidio)","kind":"official","accessed":"2026-12-23"},
    {"title":"Kong AI Sanitizer plugin","url":"https://developer.konghq.com/plugins/ai-sanitizer/","publisher":"Kong","kind":"official","accessed":"2026-12-23"},
    {"title":"LiteLLM — PII, PHI masking guardrail (Presidio)","url":"https://docs.litellm.ai/docs/proxy/guardrails/pii_masking_v2","publisher":"LiteLLM","kind":"official","accessed":"2026-12-23"},
    {"title":"Transformers task guide — Token classification","url":"https://huggingface.co/docs/transformers/tasks/token_classification","publisher":"Hugging Face","kind":"official","accessed":"2026-12-23"},
    {"title":"spaCy usage — Linguistic features: Named entities (IOB scheme)","url":"https://spacy.io/usage/linguistic-features","publisher":"Explosion","kind":"official","accessed":"2026-12-23"},
    {"title":"distilbert-base-uncased model card (model size 67M params)","url":"https://huggingface.co/distilbert/distilbert-base-uncased","publisher":"Hugging Face","kind":"official","accessed":"2026-12-23"},
    {"title":"spaCy model release en_core_web_lg 3.8.0 (model size 382 MB)","url":"https://github.com/explosion/spacy-models/releases/tag/en_core_web_lg-3.8.0","publisher":"Explosion","kind":"official","accessed":"2026-12-23"},
    {"title":"Language Models are Few-Shot Learners (Brown et al., 2020), Abstract","url":"https://arxiv.org/abs/2005.14165","publisher":"arXiv","kind":"paper","accessed":"2026-12-23"},
    {"title":"Classification: Accuracy, recall, precision — Machine Learning Crash Course","url":"https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall","publisher":"Google for Developers","kind":"course","accessed":"2026-12-23"},
    {"title":"re — Regular expression operations — Python documentation","url":"https://docs.python.org/3/library/re.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-23"},
    {"title":"Word boundary assertion: \\b, \\B — JavaScript reference","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Word_boundary_assertion","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"}
  ]
}
---
## 왜 필요해요?

"상담 메시지에 든 전화번호·메일·여권번호를 모델에 보내기 전에 가린다는데, 그걸 LLM이 찾나요, 정규식이 찾나요?"

답부터 말할게요. 전화번호처럼 **모양이 정해진 것은 정규식**이 찾아요. 이름처럼 **모양이 없는 것은 개체명 인식 모델**이 찾아요. LLM에게 시킬 수도 있지만 보통은 맨 뒤 순서예요. 왜 그런지가 이 페이지예요.

LLM 앱에서 개인 정보가 새는 길은 넷이에요.

1. **프롬프트**: 모델 회사의 서버로 나가요.
2. **기록(log)과 추적(trace)**: 고장을 찾으려고 남긴 요청 원문이 저장소에 쌓여요.
3. **검색 색인**: 문서를 잘라 색인에 넣으면 그 안의 번호도 들어가고, 남의 질문에 딸려 나와요.
4. **답**: 모델이 받은 정보를 그대로 말해요.

그래서 가릴 자리도 넷이에요. 모델 앞, 기록 앞, 색인 앞, 답 앞이죠. OWASP의 LLM 애플리케이션 상위 10대 위험(2025)은 이 문제에 LLM02:2025 민감 정보 노출(Sensitive Information Disclosure)이라는 번호를 붙였고, 대책으로 패턴 매칭으로 찾아 가리는 방법을 적어요.

AI 게이트웨이 페이지의 예는 기록만 가리고 모델 회사에는 원문을 보냈어요. 이 페이지는 **보내기 전에 가리고, 답에서 되돌리는 데**까지 가요.

## 이름부터 알고 가요

- **개인 식별 정보(Personally Identifiable Information, PII)**: 사람을 알아볼 수 있는 정보예요. 한국 법의 말은 개인정보이고, 정의는 아래 법 이야기에서 조문 그대로 봐요.
- **가리기**: 이 페이지에서는 찾은 값을 안 보이게 하는 일을 통틀어 이렇게 불러요. 도구마다 말이 달라서 조심해야 해요. Presidio 문서에서 redact는 "글에서 완전히 지우기", mask는 "정해 둔 글자로 덮기", replace는 "원하는 값으로 바꾸기"예요. 그런데 LiteLLM 문서의 MASK는 `<PERSON>` 같은 자리표시자로 바꾸는 일이에요.
- **자리표시자(placeholder)**: 값이 있던 자리에 대신 넣는 표시예요. 여기서는 `{{PHONE_1}}`처럼 써요.
- **대응표(mapping table)**: 어느 자리표시자가 어느 값이었는지 적어 둔 표예요.
- **가명처리(pseudonymization)**: 추가 정보 없이는 누구인지 알 수 없게 바꾸는 일이에요. **익명처리(anonymization)**는 다른 정보를 써도 더는 알 수 없게 하는 일이고요.
- **정규 표현식(regular expression, 줄여서 정규식)**: Python 문서의 말로는 "그 식에 맞는 문자열의 집합"을 적는 식이에요. "010, 숫자 네 개, 숫자 네 개" 같은 모양을 적어요.
- **개체명 인식(Named Entity Recognition, NER)**: 문장에서 사람·장소·조직 이름을 찾아 라벨을 붙이는 일이에요.
- **정밀도(precision)와 재현율(recall)**: 가린 것 중 진짜 가려야 했던 비율, 가려야 했던 것 중 실제로 가린 비율이에요.

방송에서 제보자를 "A 씨"라고 부르는 것과 닮았어요. 시청자는 A 씨의 이야기를 끝까지 따라갈 수 있지만, A 씨가 누구인지는 명단을 가진 제작진만 알아요. 명단이 대응표예요.

## 처음엔 이렇게 생겼어요

손님이 보낸 상담 메시지예요. 사람도 값도 모두 지어냈어요.

> 안녕하세요, 홍길동입니다. 허리 치료로 예약을 미루고 싶어요. 010-1234-5678로 전화 주세요. 안 받으면 gildong@example.com으로요. 여권번호는 M12345678이고, 문자도 010-1234-5678로 주세요.

대응표는 비어 있어요. 정규식 규칙은 다섯 개고, 위에서부터 차례로 돌아요. 모양은 이 페이지가 정한 거예요.

| 꼬리표 | 찾는 모양 |
|---|---|
| `EMAIL` | 글자들, @, 글자들, 점, 영문 두 자 이상 |
| `PHONE` | 010, 011, 016~019로 시작하고 숫자 3~4자, 4자가 이어지는 모양(휴대전화를 겨냥) |
| `PHONE_INTL` | +와 나라 번호로 시작하는 전화 |
| `PASSPORT` | 영문 대문자 1~2자와 숫자 7~8자 |
| `RRN` | 주민등록번호 모양(숫자 6자, 줄표, 1~8로 시작하는 7자) |

## 한 칸씩 따라가 봐요

규칙은 이래요. **찾은 값을 꼬리표와 번호가 붙은 자리표시자로 바꾸고, 대응표에 한 줄 적어요. 이미 표에 있는 값이면 같은 자리표시자를 다시 써요. 가린 글만 내보내고, 돌아온 답의 자리표시자는 대응표로 되돌려요.**

::: sketch
```json
{"caption": "상담 메시지를 규칙마다 가리고, 가린 글만 모델에 보낸 뒤, 답의 자리표시자를 대응표로 되돌려요", "kind": "frames", "width": 720, "height": 560, "frames": [{"title": "처음", "add": [{"id": "mh", "type": "text", "x": 24, "y": 26, "label": "손님이 보낸 메시지 (모두 지어낸 값)", "size": 18, "tone": "mute"}, {"id": "m0", "type": "text", "x": 24, "y": 58, "label": "안녕하세요, 홍길동입니다.", "size": 19}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "허리 치료로 예약을 미루고 싶어요.", "size": 19}, {"id": "m2", "type": "text", "x": 24, "y": 118, "label": "010-1234-5678로 전화 주세요.", "size": 19}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "안 받으면 gildong@example.com으로요.", "size": 19}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "여권번호는 M12345678이고, 문자도 010-1234-5678로 주세요.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "정규식 규칙 다섯 개가 차례로 지나가요", "size": 18, "tone": "mute"}, {"id": "sep", "type": "line", "x": 24, "y": 240, "x2": 696, "y2": 240, "tone": "mute"}, {"id": "th", "type": "text", "x": 24, "y": 264, "label": "대응표 (우리 쪽에만 있어요)", "size": 18, "tone": "mute"}, {"id": "t_empty", "type": "text", "x": 24, "y": 294, "label": "(아직 비어 있어요)", "size": 18, "tone": "mute"}, {"id": "sendt", "type": "text", "x": 24, "y": 456, "label": "가린 메시지", "size": 19, "tone": "mute"}, {"id": "go", "type": "arrow", "x": 146, "y": 456, "x2": 512, "y2": 456, "tone": "mute"}, {"id": "model", "type": "box", "x": 512, "y": 430, "w": 184, "h": 52, "label": "바깥 모델", "size": 19, "tone": "mute"}], "note": "손님이 보낸 메시지 다섯 문장이에요. 이름, 전화번호(두 번), 메일 주소, 여권번호 모양의 값, 건강 이야기가 들어 있어요. 모두 지어낸 값이에요. 대응표는 비어 있어요.", "guess": {"ask": "메일 규칙이 찾은 자리에는 무엇이 들어갈까요?", "choices": ["{{EMAIL_1}}", "빈칸", "별표(***)"], "answer": ["{{EMAIL_1}}"]}}, {"title": "메일 규칙", "remove": ["t_empty"], "add": [{"id": "m3", "type": "text", "x": 24, "y": 148, "label": "안 받으면 {{EMAIL_1}}으로요.", "size": 19, "tone": "red"}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "EMAIL 규칙: 1건 찾았어요", "size": 18, "tone": "red"}, {"id": "t0", "type": "text", "x": 24, "y": 294, "label": "{{EMAIL_1}} = gildong@example.com", "size": 19, "tone": "red"}], "note": "첫 규칙(`EMAIL`)이 메일 주소 1건을 찾아 자리표시자(`{{EMAIL_1}}`)로 바꿨어요. 대응표에 ==한 줄==이 생겼어요. 이 표가 있어야 나중에 되돌릴 수 있어요.", "guess": {"ask": "전화번호가 두 번 나와요. 대응표는 몇 줄 늘까요?", "choices": ["1줄", "2줄"], "answer": ["1줄"]}}, {"title": "휴대전화 규칙", "add": [{"id": "m2", "type": "text", "x": 24, "y": 118, "label": "{{PHONE_1}}로 전화 주세요.", "size": 19, "tone": "red"}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "안 받으면 {{EMAIL_1}}으로요.", "size": 19}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "여권번호는 M12345678이고, 문자도 {{PHONE_1}}로 주세요.", "size": 19, "tone": "red"}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "PHONE 규칙: 2건 찾았어요, 값은 1가지", "size": 18, "tone": "red"}, {"id": "t0", "type": "text", "x": 24, "y": 294, "label": "{{EMAIL_1}} = gildong@example.com", "size": 19}, {"id": "t1", "type": "text", "x": 24, "y": 322, "label": "{{PHONE_1}} = 010-1234-5678", "size": 19, "tone": "red"}], "note": "둘째 규칙(`PHONE`)이 전화번호 2건을 찾았어요. 두 곳의 값이 같아서 ==같은 자리표시자==(`{{PHONE_1}}`)를 썼고, 대응표에는 1줄만 늘었어요. 모델은 두 번호가 같다는 것만 알게 돼요."}, {"title": "나머지 규칙 셋", "add": [{"id": "m2", "type": "text", "x": 24, "y": 118, "label": "{{PHONE_1}}로 전화 주세요.", "size": 19}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "여권번호는 {{PASSPORT_1}}이고, 문자도 {{PHONE_1}}로 주세요.", "size": 19, "tone": "red"}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "PHONE_INTL 0건 · PASSPORT 1건 · RRN 0건", "size": 18, "tone": "red"}, {"id": "t1", "type": "text", "x": 24, "y": 322, "label": "{{PHONE_1}} = 010-1234-5678", "size": 19}, {"id": "t2", "type": "text", "x": 24, "y": 350, "label": "{{PASSPORT_1}} = M12345678", "size": 19, "tone": "red"}], "note": "남은 규칙 셋이 돌았어요. `PHONE_INTL` 0건, `PASSPORT` 1건, `RRN` 0건이에요. 여권번호 모양의 값이 자리표시자(`{{PASSPORT_1}}`)가 됐어요. 정규식이 할 일은 여기까지예요.", "guess": {"ask": "정규식 규칙이 다 돌았어요. 아직 남은 것은?", "choices": ["없어요", "이름뿐", "이름과 건강 이야기"], "answer": ["이름과 건강 이야기"]}}, {"title": "정규식이 남긴 것", "add": [{"id": "m0", "type": "text", "x": 24, "y": 58, "label": "안녕하세요, 홍길동입니다.", "size": 19, "tone": "red"}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "허리 치료로 예약을 미루고 싶어요.", "size": 19, "tone": "red"}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "여권번호는 {{PASSPORT_1}}이고, 문자도 {{PHONE_1}}로 주세요.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "모양이 없어서 남은 것: 홍길동 · 허리 치료", "size": 18, "tone": "red"}, {"id": "t2", "type": "text", "x": 24, "y": 350, "label": "{{PASSPORT_1}} = M12345678", "size": 19}], "note": "규칙 다섯 개가 다 지나갔는데 **이름**과 **건강 이야기**가 그대로예요. 둘 다 정해진 모양이 없어서 정규식으로는 적을 수가 없어요."}, {"title": "개체명 인식", "add": [{"id": "m0", "type": "text", "x": 24, "y": 58, "label": "안녕하세요, {{PERSON_1}}입니다.", "size": 19, "tone": "red"}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "허리 치료로 예약을 미루고 싶어요.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "개체명 인식: PERSON 1건 → 홍길동", "size": 18, "tone": "red"}, {"id": "t3", "type": "text", "x": 24, "y": 378, "label": "{{PERSON_1}} = 홍길동", "size": 19, "tone": "red"}, {"id": "nh", "type": "text", "x": 430, "y": 264, "label": "토큰 · 라벨 (손으로 붙임)", "size": 18, "tone": "mute"}, {"id": "k0", "type": "text", "x": 430, "y": 290, "label": "안녕하세요", "size": 18}, {"id": "l0", "type": "text", "x": 560, "y": 290, "label": "O", "size": 18, "tone": "mute"}, {"id": "k1", "type": "text", "x": 430, "y": 311, "label": ",", "size": 18}, {"id": "l1", "type": "text", "x": 560, "y": 311, "label": "O", "size": 18, "tone": "mute"}, {"id": "k2", "type": "text", "x": 430, "y": 332, "label": "홍", "size": 18, "tone": "red"}, {"id": "l2", "type": "text", "x": 560, "y": 332, "label": "B-PERSON", "size": 18, "tone": "red"}, {"id": "k3", "type": "text", "x": 430, "y": 353, "label": "길동", "size": 18, "tone": "red"}, {"id": "l3", "type": "text", "x": 560, "y": 353, "label": "I-PERSON", "size": 18, "tone": "red"}, {"id": "k4", "type": "text", "x": 430, "y": 374, "label": "입니다", "size": 18}, {"id": "l4", "type": "text", "x": 560, "y": 374, "label": "O", "size": 18, "tone": "mute"}, {"id": "k5", "type": "text", "x": 430, "y": 395, "label": ".", "size": 18}, {"id": "l5", "type": "text", "x": 560, "y": 395, "label": "O", "size": 18, "tone": "mute"}], "note": "이름은 개체명 인식이 맡아요. 토큰마다 라벨을 붙이고, 시작(`B-PERSON`)과 안쪽(`I-PERSON`)을 이어 한 덩어리로 묶어요. ==이 라벨은 형식을 보여 주려고 손으로 붙였어요. 모델이 낸 결과가 아니에요.== 묶인 이름이 자리표시자(`{{PERSON_1}}`)가 됐어요.", "guess": {"ask": "바깥 모델로 나가는 것은?", "choices": ["가린 글과 대응표", "가린 글만"], "answer": ["가린 글만"]}}, {"title": "가린 글만 보내요", "remove": ["nh", "k0", "l0", "k1", "l1", "k2", "l2", "k3", "l3", "k4", "l4", "k5", "l5"], "add": [{"id": "mh", "type": "text", "x": 24, "y": 26, "label": "가린 메시지", "size": 18, "tone": "mute"}, {"id": "m0", "type": "text", "x": 24, "y": 58, "label": "안녕하세요, {{PERSON_1}}입니다.", "size": 19, "tone": "blue"}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "허리 치료로 예약을 미루고 싶어요.", "size": 19, "tone": "blue"}, {"id": "m2", "type": "text", "x": 24, "y": 118, "label": "{{PHONE_1}}로 전화 주세요.", "size": 19, "tone": "blue"}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "안 받으면 {{EMAIL_1}}으로요.", "size": 19, "tone": "blue"}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "여권번호는 {{PASSPORT_1}}이고, 문자도 {{PHONE_1}}로 주세요.", "size": 19, "tone": "blue"}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "가려지지 않은 채 나가는 것: 허리 치료", "size": 18, "tone": "red"}, {"id": "th", "type": "text", "x": 24, "y": 264, "label": "대응표 (보내지 않아요)", "size": 18, "tone": "red"}, {"id": "t3", "type": "text", "x": 24, "y": 378, "label": "{{PERSON_1}} = 홍길동", "size": 19}, {"id": "sendt", "type": "text", "x": 24, "y": 456, "label": "가린 메시지", "size": 19, "tone": "blue"}, {"id": "go", "type": "arrow", "x": 146, "y": 456, "x2": 512, "y2": 456, "tone": "blue"}, {"id": "model", "type": "box", "x": 512, "y": 430, "w": 184, "h": 52, "label": "바깥 모델", "size": 19, "tone": "blue"}], "note": "가린 글만 바깥 모델로 나가요. ==대응표는 보내지 않아요.== 그런데 \"허리 치료\"는 가려지지 않은 채로 나가요. 다섯 규칙에도, 사람 이름 라벨에도 안 걸렸으니까요."}, {"title": "모델의 답", "add": [{"id": "m0", "type": "text", "x": 24, "y": 58, "label": "안녕하세요, {{PERSON_1}}입니다.", "size": 19}, {"id": "m1", "type": "text", "x": 24, "y": 88, "label": "허리 치료로 예약을 미루고 싶어요.", "size": 19}, {"id": "m2", "type": "text", "x": 24, "y": 118, "label": "{{PHONE_1}}로 전화 주세요.", "size": 19}, {"id": "m3", "type": "text", "x": 24, "y": 148, "label": "안 받으면 {{EMAIL_1}}으로요.", "size": 19}, {"id": "m4", "type": "text", "x": 24, "y": 178, "label": "여권번호는 {{PASSPORT_1}}이고, 문자도 {{PHONE_1}}로 주세요.", "size": 19}, {"id": "status", "type": "text", "x": 24, "y": 218, "label": "모델은 원래 값을 본 적이 없어요", "size": 18, "tone": "red"}, {"id": "th", "type": "text", "x": 24, "y": 264, "label": "대응표 (우리 쪽에만 있어요)", "size": 18, "tone": "mute"}, {"id": "sendt", "type": "text", "x": 24, "y": 456, "label": "가린 메시지", "size": 19, "tone": "mute"}, {"id": "go", "type": "arrow", "x": 146, "y": 456, "x2": 512, "y2": 456, "tone": "mute"}, {"id": "model", "type": "box", "x": 512, "y": 430, "w": 184, "h": 52, "label": "바깥 모델", "size": 19, "tone": "mute"}, {"id": "rep", "type": "text", "x": 24, "y": 500, "label": "모델의 답: {{PERSON_1}} 님, 내일 {{PHONE_1}}로 전화드릴게요.", "size": 19, "tone": "red"}], "note": "모델의 답이 돌아왔어요(이 답은 지어낸 예예요). 모델은 원래 값을 본 적이 없어서, 답에도 ==자리표시자가 그대로== 들어 있어요.", "guess": {"ask": "답의 자리표시자는 누가 원래 값으로 바꿀까요?", "choices": ["바깥 모델", "대응표를 가진 우리"], "answer": ["대응표를 가진 우리"]}}, {"title": "되돌리기", "add": [{"id": "status", "type": "text", "x": 24, "y": 218, "label": "대응표로 자리표시자 2개를 되돌렸어요", "size": 18, "tone": "blue"}, {"id": "t1", "type": "text", "x": 24, "y": 322, "label": "{{PHONE_1}} = 010-1234-5678", "size": 19, "tone": "blue"}, {"id": "t3", "type": "text", "x": 24, "y": 378, "label": "{{PERSON_1}} = 홍길동", "size": 19, "tone": "blue"}, {"id": "rep", "type": "text", "x": 24, "y": 500, "label": "모델의 답: {{PERSON_1}} 님, 내일 {{PHONE_1}}로 전화드릴게요.", "size": 19}, {"id": "res", "type": "text", "x": 24, "y": 530, "label": "되돌린 답: 홍길동 님, 내일 010-1234-5678로 전화드릴게요.", "size": 19, "tone": "blue"}], "note": "대응표를 가진 우리 쪽에서 자리표시자 2개를 원래 값으로 바꿨어요. 손님은 자기 이름과 번호가 든 답을 받아요. 바깥 모델은 이름과 번호를 끝까지 못 봤어요."}]}
```
:::

빨간 줄은 방금 바뀐 곳, 파란 줄은 밖으로 나간 글과 되돌린 답이에요. 가운데 표가 대응표고, 끝까지 우리 쪽에만 있어요. 여섯째 칸의 토큰 라벨은 형식을 보여 주려고 제가 손으로 붙였어요. 모델이 낸 결과가 아니에요.

그림의 글과 표는 아래 코드가 실제로 낸 값이에요. 표준 라이브러리만 써요.

```python
import re

# 모양이 정해진 것만 찾는 규칙이에요. 위에서부터 차례로 돌려요.
RULES = [
    ("EMAIL", re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")),
    ("PHONE", re.compile(r"(?<!\d)01[016789][- ]?\d{3,4}[- ]?\d{4}(?!\d)")),
    ("PHONE_INTL", re.compile(r"\+\d{1,3}[- ]?\d{1,4}(?:[- ]?\d{2,4}){2,3}")),
    ("PASSPORT", re.compile(r"(?<![A-Za-z0-9])[A-Z]{1,2}\d{7,8}(?![A-Za-z0-9])")),
    ("RRN", re.compile(r"(?<!\d)\d{6}-?[1-8]\d{6}(?!\d)")),
]

def placeholder(tag, value, table):
    for ph, (t, v) in table.items():
        if (t, v) == (tag, value):          # 같은 값이면 같은 자리표시자
            return ph
    n = sum(1 for t, _ in table.values() if t == tag) + 1
    ph = "{{%s_%d}}" % (tag, n)
    table[ph] = (tag, value)
    return ph

def mask(text, table):
    for tag, rule in RULES:
        text = rule.sub(lambda m: placeholder(tag, m.group(), table), text)
    return text

def spans_from_bio(text, tokens, labels):   # 토큰 라벨 → (꼬리표, 시작, 끝)
    spans, pos, cur = [], 0, None
    for tok, lab in zip(tokens, labels):
        start = text.index(tok, pos)
        pos = start + len(tok)
        if lab.startswith("B-"):
            cur = [lab[2:], start, pos]
            spans.append(cur)
        elif lab.startswith("I-") and cur:
            cur[2] = pos
        else:
            cur = None
    return spans

def mask_spans(text, spans, table):
    for tag, start, end in sorted(spans, key=lambda s: -s[1]):   # 뒤에서부터 바꿔요
        text = text[:start] + placeholder(tag, text[start:end], table) + text[end:]
    return text

def restore(text, table):
    for ph, (_, value) in table.items():
        text = text.replace(ph, value)
    return text

message = ("안녕하세요, 홍길동입니다. 허리 치료로 예약을 미루고 싶어요. "
           "010-1234-5678로 전화 주세요. 안 받으면 gildong@example.com으로요. "
           "여권번호는 M12345678이고, 문자도 010-1234-5678로 주세요.")
table = {}
step1 = mask(message, table)
print("1)", step1)

# 사람이 손으로 붙인 라벨이에요. 개체명 인식 모델이 낸 결과가 아니에요.
tokens = ["안녕하세요", ",", "홍", "길동", "입니다", "."]
labels = ["O", "O", "B-PERSON", "I-PERSON", "O", "O"]
spans = spans_from_bio(step1, tokens, labels)
print("2)", spans)
step2 = mask_spans(step1, spans, table)
print("3)", step2)
for ph, (tag, value) in table.items():
    print("  ", ph, "=", value)

reply = "{{PERSON_1}} 님, 내일 {{PHONE_1}}로 전화드릴게요."   # 지어낸 모델의 답
print("4)", restore(reply, table))
```

실행 결과

```text
1) 안녕하세요, 홍길동입니다. 허리 치료로 예약을 미루고 싶어요. {{PHONE_1}}로 전화 주세요. 안 받으면 {{EMAIL_1}}으로요. 여권번호는 {{PASSPORT_1}}이고, 문자도 {{PHONE_1}}로 주세요.
2) [['PERSON', 7, 10]]
3) 안녕하세요, {{PERSON_1}}입니다. 허리 치료로 예약을 미루고 싶어요. {{PHONE_1}}로 전화 주세요. 안 받으면 {{EMAIL_1}}으로요. 여권번호는 {{PASSPORT_1}}이고, 문자도 {{PHONE_1}}로 주세요.
   {{EMAIL_1}} = gildong@example.com
   {{PHONE_1}} = 010-1234-5678
   {{PASSPORT_1}} = M12345678
   {{PERSON_1}} = 홍길동
4) 홍길동 님, 내일 010-1234-5678로 전화드릴게요.
```

"허리 치료"는 끝까지 남았어요. 건강 이야기에는 모양도 없고, 사람 이름 라벨에도 안 걸려요.

## 누가 찾나요? 정규식, 개체명 인식, LLM

**정규식**은 모양만 봐요. 빠르고, 같은 글에는 늘 같은 답을 내요. 대신 모양이 없는 것(이름, 풀어 쓴 주소)과 모양을 다르게 쓴 것("공일공…")은 못 봐요.

**개체명 인식 모델**은 두 번째 질문의 답이에요. "LLM인가요, 작은 NLP 모델인가요?" 보통은 **이 일만 하는 훨씬 작은 모델**이에요.

- 하는 일: Hugging Face 문서는 문장의 토큰마다 라벨을 하나씩 붙이는 일을 토큰 분류(token classification)라 하고, 개체명 인식을 그 가운데 가장 흔한 과제의 하나로 꼽아요. 글을 이어 쓰지 않고, 정해진 라벨 중 하나를 골라요.
- 라벨: 같은 문서의 표기로 개체의 시작(`B-`), 같은 개체의 안쪽(`I-`), 개체가 아닌 토큰(`O`) 세 가지예요. spaCy 문서는 이 표기를 IOB 방식(IOB scheme)이라고 불러요. 글자 순서를 바꾼 BIO라는 이름도 쓰이는데, 그 이름은 오늘 연 문서에서는 확인하지 못했어요. 위 예에서 토큰 "홍"의 라벨은 `B-PERSON`, "길동"의 라벨은 `I-PERSON`, 나머지는 모두 `O`예요. 이름 하나가 토큰 여러 개로 잘려도 한 덩어리로 묶으려고 시작과 안쪽을 나눠요.
- 크기: 그 문서가 예제로 쓰는 DistilBERT는 모델 카드에 6,700만(67M) 파라미터로 적혀 있어요. Presidio가 기본으로 쓰는 것은 spaCy 모델(`en_core_web_lg`)이고, 이 모델의 3.8.0판은 382 MB예요. GPT-3 논문의 모델은 1,750억 파라미터라서 DistilBERT의 약 2,600배예요.
- 한계: 라벨이 붙은 예시로 배운 모델이라 놓치거나 잘못 붙여요. 그 문서의 예제 출력도 "San Francisco"의 두 토큰에 모두 시작 라벨(`B-location`)을 붙였고, 점수는 0.66과 0.47이에요. 두 번만 훑어 학습한 예제 모델이긴 해요.

**LLM**에게 "개인 정보를 찾아 줘"라고 시킬 수도 있어요. 앞뒤 문맥을 읽어서 "허리 치료" 같은 것도 짚을 수 있죠. 하지만 호출마다 시간과 돈이 들고, 같은 글에 다른 답을 낼 수 있어요. 무엇보다 **찾으려고 원문을 모델에 보내야 해요.** 바깥 모델에 안 보내려고 가리는 건데 순서가 거꾸로죠. 그래서 쓴다면 우리 경계 안에서 도는 모델이어야 해요. 이 문단은 문서에서 확인한 사실이 아니라 구조에서 나오는 제 판단이에요.

## 왜 이렇게 돼요?

1. **나가기 전에 가려요.** 한번 나간 글은 되찾을 수 없어요. 그래서 우리 경계의 마지막 문에서 가려요.
2. **지우지 않고 자리표시자를 넣어요.** 번호를 지우면 "로 전화 주세요"만 남아요. 자리표시자(`{{PHONE_1}}`)는 "여기 전화번호가 있다"는 뜻을 남겨서 모델이 문장을 이해해요.
3. **같은 값에는 같은 번호를 줘요.** 두 번 나온 전화번호가 같은 번호라는 사실이 남아요. Kong의 AI Sanitizer 문서도 같은 원래 값은 같은 자리표시자를 받는다고 적어요.
4. **대응표는 우리 쪽에만 둬요.** 그래서 되돌릴 수 있는 건 우리뿐이에요. LiteLLM 문서는 모델 호출 뒤 자리표시자를 원래 값으로 되돌리는 설정(`output_parse_pii`)을, Kong 문서는 응답에서 원래 요청 값을 되살리는 기능을 적어요.
5. **탐지기를 겹쳐요.** 서로 놓치는 것이 달라서요. Presidio 문서는 분석기(Analyzer)가 개체명 인식, 정규식, 규칙 기반 로직, 체크섬을 주변 문맥 단어와 함께 쓴다고 적어요. 같은 문서의 표에서 신용카드 번호는 "패턴과 체크섬", 메일 주소는 "패턴, 문맥, RFC-822 검증"으로 찾아요. 찾은 결과는 종류, 시작, 끝, 점수로 나오고, 익명화기(Anonymizer)가 그 자리를 바꿔요.

Presidio는 Microsoft 소유였다가 지금은 커뮤니티가 맡는 오픈 소스예요. 그 문서의 경고가 이 주제의 핵심이에요. 자동 탐지라서 "Presidio가 모든 민감 정보를 찾는다는 보장은 없다(there is no guarantee that Presidio will find all sensitive information)"고, 그래서 다른 보호 수단도 함께 쓰라고 해요.

::: why
가리기는 "찾기"와 "바꾸기" 두 일이에요. 바꾸기는 틀릴 일이 없어요. 어려운 건 찾기예요. 그래서 탐지기를 겹치고, 그래도 놓친다고 보고 그다음 방어(계약된 모델 회사, 기록 열람 권한, 보관 기간)를 따로 둬요.
:::

## 이럴 땐 조심해요

먼저 위 규칙을 일부러 어려운 글에 돌려 볼게요. 결과는 손대지 않고 그대로 실었어요.

```python
cases = [   # (이름, 글, 가려야 할 값들)
    ("숫자를 말로", "공일공 일이삼사 오육칠팔로 전화 주세요", ["공일공 일이삼사 오육칠팔"]),
    ("점으로 끊음", "번호는 010.1234.5678이에요", ["010.1234.5678"]),
    ("유선 전화", "사무실은 02-123-4567이에요", ["02-123-4567"]),
    ("메일을 말로", "gildong 골뱅이 example 점 com", ["gildong 골뱅이 example 점 com"]),
    ("숫자 9자리 여권", "여권번호 123456789", ["123456789"]),
    ("같은 번호 두 표기", "010-1234-5678, 010 1234 5678", ["010-1234-5678", "010 1234 5678"]),
    ("+로 시작하는 번호", "+82 10-1234-5678로 주세요", ["+82 10-1234-5678"]),
    ("주문 번호", "주문 번호 AB1234567 배송 문의", []),
    ("운송장 번호", "운송장 6010123456789 조회", []),
]
hit = wrong = missed = 0
for name, text, want in cases:
    t = {}
    out = mask(text, t)
    got = [value for _, value in t.values()]
    hit += sum(v in want for v in got)
    wrong += sum(v not in want for v in got)
    missed += sum(v not in got for v in want)
    print(f"{name}: {out}")
print(f"맞게 가림 {hit}, 헛짚음 {wrong}, 놓침 {missed}")
print(f"정밀도 {hit}/{hit + wrong}, 재현율 {hit}/{hit + missed}")

old = re.compile(r"\b[A-Z]{1,2}\d{7,8}\b")      # 경계를 \b로 쓴 여권 규칙
print(old.findall("여권번호는 M12345678이고"), old.findall("여권번호는 M12345678 이고"))
print(restore("{PHONE_1}로 전화드릴게요.", {"{{PHONE_1}}": ("PHONE", "010-1234-5678")}))
```

실행 결과

```text
숫자를 말로: 공일공 일이삼사 오육칠팔로 전화 주세요
점으로 끊음: 번호는 010.1234.5678이에요
유선 전화: 사무실은 02-123-4567이에요
메일을 말로: gildong 골뱅이 example 점 com
숫자 9자리 여권: 여권번호 123456789
같은 번호 두 표기: {{PHONE_1}}, {{PHONE_2}}
+로 시작하는 번호: {{PHONE_INTL_1}}로 주세요
주문 번호: 주문 번호 {{PASSPORT_1}} 배송 문의
운송장 번호: 운송장 {{RRN_1}} 조회
맞게 가림 3, 헛짚음 2, 놓침 5
정밀도 3/5, 재현율 3/8
[] ['M12345678']
{PHONE_1}로 전화드릴게요.
```

- **다르게 쓴 모양은 놓쳐요.** 말로 쓴 숫자, 점으로 끊은 번호, 유선 전화, 말로 쓴 메일이 그대로 지나갔어요. 숫자 9자리 여권번호도요. Presidio 문서는 미국 여권번호를 숫자 9자리로 적는데, 이 규칙은 영문자로 시작하는 모양만 알아요.
- **닮은 모양은 헛짚어요.** 주문 번호가 여권번호로, 13자리 운송장 번호가 주민등록번호로 가려졌어요. 헛짚으면 모델이 주문을 못 찾아요.
- **정밀도 3/5, 재현율 3/8은 성능이 아니에요.** 어려운 줄만 아홉 개 골랐으니까요. 놓침을 줄이려고 규칙을 넓히면 헛짚음이 늘고, 좁히면 그 반대가 되기 쉬워요.
- **같은 번호도 다르게 쓰면 다른 자리표시자가 돼요.** 줄표로 끊은 번호와 띄어 쓴 번호가 `{{PHONE_1}}`, `{{PHONE_2}}`로 갈렸어요. 표는 글자를 그대로 견줘요. 먼저 한 가지 표기로 맞추는 단계가 필요해요.
- **한국어 조사가 단어 경계(`\b`)를 깨요.** Python 문서에 따르면 단어 경계는 단어 글자와 아닌 글자 사이인데, 유니코드 글에서는 한글도 단어 글자예요. 그래서 "M12345678이고"에는 경계가 없어요. 위 규칙은 앞뒤가 영문·숫자가 아닌지만 봐요.
- **모델이 자리표시자를 고쳐 쓰면 못 되돌려요.** 중괄호 하나만 빠져도 마지막 줄처럼 그대로 남아요.
- **가려도 누구인지 알 수 있어요.** 이름과 번호를 가려도 "허리 치료", 예약 날짜, 지점이 모이면 한 사람으로 좁혀질 수 있어요. 재식별(re-identification)이라고 해요.
- **자리표시자가 필요한 뜻까지 지워요.** 국제 전화를 통째로 가리면 모델은 어느 나라 번호인지 몰라요. 일에 필요한 조각은 꼬리표에 남겨요(예: `{{PHONE_KR_1}}`).
- **대응표가 가장 민감해요.** 원문 전부가 거기 있어요. 요청 하나가 끝나면 버리고, 남겨야 하면 암호화하고 볼 사람을 줄여요.
- **되돌릴 필요가 없으면 표를 만들지 않아요.** 기록과 색인에는 되돌릴 일이 거의 없어요. 표가 없으면 샐 것도 없어요.
- **가리기 전에 찍힌 기록.** 요청을 받자마자 본문을 기록하는 코드가 앞에 있으면 뒤에서 가려도 소용없어요. 가리기가 맨 앞이어야 해요.

## 법은 뭐라고 하나요?

2026-12-23에 국가법령정보센터에서 읽은 조문이에요(개인정보 보호법 법률 제21445호, 시행령 대통령령 제36804호). 정의만 옮기고, 어떤 처리가 허용되는지는 이 페이지가 다루지 않아요.

| 말 | 조문 | 법이 적은 뜻 |
|---|---|---|
| 개인정보 | 법 제2조 제1호 | 살아 있는 개인에 관한 정보로서 (가목) 성명, 주민등록번호 및 영상 등을 통하여 개인을 알아볼 수 있는 정보 (나목) 해당 정보만으로는 특정 개인을 알아볼 수 없더라도 다른 정보와 쉽게 결합하여 알아볼 수 있는 정보 (다목) 가명정보 |
| 가명처리 | 법 제2조 제1호의2 | 개인정보의 일부를 삭제하거나 일부 또는 전부를 대체하는 등의 방법으로 추가 정보가 없이는 특정 개인을 알아볼 수 없도록 처리하는 것 |
| 가명정보 | 법 제2조 제1호 다목 | 가명처리해서, 원래의 상태로 복원하기 위한 추가 정보의 사용ㆍ결합 없이는 특정 개인을 알아볼 수 없는 정보 |
| 민감정보 | 법 제23조 제1항 | 사상ㆍ신념, 노동조합ㆍ정당의 가입ㆍ탈퇴, 정치적 견해, 건강, 성생활 등에 관한 정보, 그 밖에 사생활을 현저히 침해할 우려가 있는 개인정보로서 대통령령으로 정하는 정보 |
| 고유식별정보 | 법 제24조 제1항, 시행령 제19조 | 주민등록번호, 여권번호, 운전면허의 면허번호, 외국인등록번호 |
| 법을 적용하지 않는 정보 | 법 제58조의2 | 시간ㆍ비용ㆍ기술 등을 합리적으로 고려할 때 다른 정보를 사용하여도 더 이상 개인을 알아볼 수 없는 정보 |

조문에서 바로 읽히는 것은 셋이에요.

- **가명정보도 개인정보예요.** 제2조 제1호가 가명정보를 개인정보의 한 갈래(다목)로 적어요. 자리표시자로 바꿨다고 법 밖으로 나가는 게 아니에요.
- **건강은 민감정보예요.** 예시의 "허리 치료"는 제23조 제1항이 이름을 들어 적은 종류예요. 하필 세 탐지기가 가장 못 찾는 종류죠.
- **여권번호와 주민등록번호는 고유식별정보예요.** 시행령 제19조에 이름이 있어요.

우리 예의 대응표는 조문이 말하는 "추가 정보"와 같은 구실을 해요. 이건 제 해석이에요. 제3조 제7항은 익명처리가 가능하면 익명으로, 그걸로 목적을 못 이루면 가명으로 처리하라고 하고, 제28조의4 제1항은 가명정보 특례(제28조의2, 제28조의3)로 처리할 때 추가 정보를 따로 떼어 보관하라고 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**되돌릴 수 있는 가리기**

자리표시자와 대응표예요. 표를 가진 쪽은 원래 값을 되살려요. 모델의 답을 손님에게 그대로 전해야 할 때 써요. 대신 표를 지켜야 해요.
:::
::: col
**한 방향 가리기**

지우기, 별표로 덮기, 표 없이 바꾸기예요. 아무도 되돌리지 못해요. 기록과 색인처럼 다시 볼 일이 없는 곳에 써요.
:::
::::

| 방법 | 남는 것 | 되돌리려면 |
|---|---|---|
| 지우기(redact) | 아무것도 | 못 되돌려요 |
| 글자로 덮기(mask) | `010-****-5678` 같은 일부 | 못 되돌려요 |
| 자리표시자로 바꾸기 | 종류와 "같은 값"이라는 사실 | 대응표 |
| 익명처리 | 누구인지 알 수 없는 정보 | 못 되돌려요 |
| 암호화 | 암호문 | 키 |
| 해시 | 고정 길이 요약 | 못 되돌려요 |

자리표시자로 바꾸기는 가명처리에 쓰는 방법이에요. 다만 조문의 정의가 "알아볼 수 없도록"이라서, 바꾸고 남은 글만으로 누구인지 알 수 있으면 가명처리가 된 게 아니에요. 암호화와 해시는 해시·암호화·인코딩 페이지에서 자세히 봐요. Presidio의 익명화기에도 `encrypt`와 `hash`가 있고, 되돌리기(deanonymize)는 `decrypt` 하나예요. 해시는 조심해요. 010 뒤 여덟 자리는 1억(10의 8제곱) 가지뿐이라, 전부 해시해 견주면 원래 번호를 찾을 수 있어요.

| | 정규식 | 개체명 인식 모델 | LLM |
|---|---|---|---|
| 보는 것 | 글자의 모양 | 토큰과 주변 문맥 | 글 전체의 뜻 |
| 잘 찾는 것 | 전화, 메일, 번호류 | 사람·장소·조직 이름 | 문맥에 숨은 것 |
| 같은 글에 같은 답 | 늘 | 같은 모델이면 보통 그래요 | 아닐 수 있어요 |
| 흔한 실수 | 다르게 쓴 모양을 놓침, 닮은 모양을 헛짚음 | 낯선 이름을 놓침, 라벨을 잘못 붙임 | 빠뜨림, 없는 것을 지어냄 |
| 원문이 가는 곳 | 우리 코드 안 | 우리가 돌리는 작은 모델 | 그 LLM이 도는 곳 |

이 표의 개체명 인식과 LLM 칸은 문서의 수치가 아니라 제 정리예요. 탐지기별 정확도 숫자는 확인한 것이 없어서 적지 않았어요.

::: fold
**JavaScript를 안다면**

같은 `\b` 규칙이 JavaScript에서는 맞아요. MDN 문서에 따르면 JavaScript의 단어 글자는 영문자, 숫자, 밑줄뿐이라서 한글 "이"는 단어 글자가 아니고, "8"과 "이" 사이가 경계가 돼요. JavaScript로 짠 규칙을 Python으로 옮기면 조용히 안 맞게 되는 자리예요.

```javascript
const rule = /\b[A-Z]{1,2}\d{7,8}\b/g;
console.log("여권번호는 M12345678이고".match(rule));
```

실행 결과

```text
[ 'M12345678' ]
```
:::

## 스스로 확인해 봐요

::: check
처음 질문에 내 말로 답해 보세요. 전화번호·메일·여권번호는 누가 찾고, 이름은 누가 찾나요? LLM은 왜 맨 뒤인가요?

모양이 정해진 전화번호·메일·여권번호는 정규식이 찾아요. 모양이 없는 이름은 개체명 인식 모델이 찾아요. LLM은 느리고 비싸고 답이 달라질 수 있는 데다, 찾으려면 원문을 그 모델에 보내야 해서 맨 뒤예요.
:::

::: check
"개체명 인식 모델은 LLM인가요?"에 답해 보세요. 그리고 "홍 / 길동 / 입니다"의 라벨 셋을 적어 보세요.

보통은 아니에요. 글을 이어 쓰는 대신 토큰마다 정해진 라벨 하나를 고르는, 훨씬 작은 전용 모델이에요. 라벨은 `B-PERSON`, `I-PERSON`, `O`예요.
:::

::: check
메시지에 "010-1234-5678"과 "010 1234 5678"이 함께 있으면 대응표는 몇 줄이 될까요? 먼저 맞혀 보고, 한 줄로 만들려면 무엇을 고쳐야 할지 말해 보세요.

두 줄이에요(`{{PHONE_1}}`, `{{PHONE_2}}`). 표는 글자를 그대로 견주니까요. 찾은 값에서 숫자만 남긴 뒤에 표에서 찾으면 한 줄이 돼요.
:::

::: check
안 보고 다시 만들어 보기: 예시 메시지가 모델에 갔다가 답이 손님에게 닿을 때까지의 단계를 순서대로 적고, 끝까지 안 가려진 것을 하나 짚어 보세요.

① 정규식 규칙이 메일, 전화, 여권번호를 자리표시자로 바꾸고 대응표에 적어요. ② 개체명 인식이 이름을 찾아 같은 식으로 바꿔요. ③ 가린 글만 모델에 보내요. ④ 답이 자리표시자를 단 채 돌아와요. ⑤ 대응표로 되돌려 손님에게 보여 줘요. 끝까지 남은 건 "허리 치료"예요.
:::
