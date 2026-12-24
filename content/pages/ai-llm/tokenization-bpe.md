---
{
  "title": "토큰화와 BPE",
  "titleEn": "Tokenization · Byte-Pair Encoding (BPE)",
  "summary": "글을 모델이 다루는 조각(토큰)으로 잘라요. BPE는 자주 붙어 나오는 쌍부터 합쳐 어휘를 만들어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["tokenization","bpe","vocabulary"],
  "links": [
    {"to":"ai-llm/embedding","kind":"then","reason":"토큰화가 끝나면 토큰 번호마다 임베딩 행렬의 한 행(벡터)으로 바뀌어 모델에 들어가요."},
    {"to":"ai-llm/next-token-prediction","kind":"then","reason":"모델이 예측하는 '다음 단위'는 글자도 단어도 아닌 BPE 토큰이에요. 어휘 크기가 곧 출력 소프트맥스의 칸 수가 돼요."},
    {"to":"ai-llm/context-window","kind":"then","reason":"컨텍스트 길이와 비용은 글자가 아니라 토큰 수로 재요. 병합을 적게 배운 언어일수록 같은 글이 더 많은 토큰을 차지해요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"쌍마다 등장 횟수를 세는 get_stats 함수는 (기호, 기호) 쌍을 키로 쓰는 해시 테이블 카운터예요. 쌍 하나를 세는 데 평균 O(1)이 들어요."},
    {"to":"cs/hash-encrypt-encode","kind":"related","reason":"인코딩은 정보를 잃지 않고 표현만 바꾸는 변환이에요. BPE도 조각을 이어 붙이면 원문이 그대로 나오는 무손실 변환이고, 바이트 수준 BPE는 UTF-8 바이트에서 출발해요."}
  ],
  "sources": [
    {"title":"Neural Machine Translation of Rare Words with Subword Units, §3.2 Byte Pair Encoding, Algorithm 1 (Sennrich, Haddow, Birch, ACL 2016)","url":"https://arxiv.org/abs/1508.07909","publisher":"arXiv:1508.07909","kind":"paper","accessed":"2026-12-22"},
    {"title":"Byte-Pair Encoding tokenization — Hugging Face LLM Course, Chapter 6.5","url":"https://huggingface.co/learn/llm-course/chapter6/5","publisher":"Hugging Face","kind":"course","accessed":"2026-12-21"},
    {"title":"Attention Is All You Need, §5.1 Training Data and Batching (Vaswani et al., 2017)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv:1706.03762","kind":"paper","accessed":"2026-12-22"},
    {"title":"LLaMA: Open and Efficient Foundation Language Models, §2.1 Pre-training Data (Touvron et al., 2023)","url":"https://arxiv.org/abs/2302.13971","publisher":"arXiv:2302.13971","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

모델은 "lowest"라는 글을 어떻게 읽을까요? 사실 모델은 글자를 못 읽어요. 숫자만 다뤄요. 그래서 글을 먼저 정해진 조각으로 자르고, 조각마다 번호를 붙여야 해요. 문제는 조각을 얼마나 크게 잡느냐예요.

- **단어 단위로 자르면**: "low", "lower", "lowest"가 모두 다른 번호예요. 어휘가 수십만 개로 늘고, 학습 때 못 본 단어("lowish")는 번호가 아예 없어요. 이걸 어휘 밖 단어(Out-Of-Vocabulary, OOV)라고 해요.
- **글자 단위로 자르면**: 어휘는 작지만 문장이 아주 길어져요. 모델이 처리할 칸 수가 늘고, 글자 하나에는 뜻이 거의 없어요.

BPE는 그 사이를 골라요. 자주 나오는 덩어리("est", "low")는 한 조각으로 두고, 드문 단어는 아는 조각으로 쪼개요. 그래서 어휘 크기는 정한 만큼만 쓰면서도, 처음 보는 단어를 아는 조각의 조합으로 나타낼 수 있어요(Sennrich 외, 2016). Transformer 논문의 영어–독일어 실험도 BPE로 원문과 번역문이 함께 쓰는 약 37,000개짜리 어휘를 만들었어요(§5.1).

## 이름부터 알고 가요

- **토큰(Token)**: 모델이 한 칸으로 다루는 글 조각이에요. 토큰마다 정수 번호(token id)가 있어요.
- **토큰화(Tokenization)**: 글을 토큰 목록으로 자르는 일이에요. 이 일을 하는 프로그램을 토크나이저(tokenizer)라고 해요.
- **어휘(Vocabulary)**: 토크나이저가 아는 토큰 전체예요. 그 개수가 어휘 크기(vocabulary size)예요.
- **바이트 페어 인코딩(Byte-Pair Encoding, BPE)**: 가장 자주 붙어 나오는 쌍을 하나로 합치기를 되풀이해 어휘를 만드는 방법이에요. 원래는 데이터 압축 기법이에요(Gage, 1994).
- **기호(Symbol)**: BPE가 합치는 단위예요. 처음에는 글자 하나씩이에요.
- **병합(Merge)**: 이웃한 두 기호를 새 기호 하나로 붙이는 규칙이에요. BPE 학습의 결과물은 "순서가 있는 병합 목록"이에요.
- **단어 끝 표시(End-of-Word Symbol)**: 단어가 끝났다는 특수 기호예요. 여기서는 논문 코드처럼 `</w>` 모양으로 써요. 같은 "est"라도 단어 끝에 올 때와 중간에 올 때를 나눠 줘요.
- **바이트 수준 BPE(Byte-level BPE)**: 글자 대신 UTF-8 바이트 256개에서 출발하는 BPE예요. GPT-2가 이 방식을 써요(Hugging Face 강의 6.5).

비유하면 자주 쓰는 말을 줄여 쓰는 속기사예요. "~했습니다"를 매번 적다 보면 기호 하나로 줄이고 싶어지죠. BPE는 그 줄임말 목록을 "가장 자주 나온 것부터" 정해요.

## 처음엔 이렇게 생겼어요

Sennrich 등의 논문 Algorithm 1에 나오는 예 그대로예요. 말뭉치에서 단어와 등장 횟수를 세어 놓았어요.

| 단어 | 기호로 쪼갠 모양 | 횟수 |
|---|---|---|
| low | `l o w </w>` | 5 |
| lower | `l o w e r </w>` | 2 |
| newest | `n e w e s t </w>` | 6 |
| widest | `w i d e s t </w>` | 3 |

- **기호 사전**: 글자 10개(l, o, w, e, r, n, s, t, i, d)와 `</w>` 기호를 더해 **11개**예요.
- **병합 목록**: 비어 있어요.
- **쌍 세기**: newest에는 (e, s) 쌍이 하나 있고 newest가 6번 나오니까, 여기서만 (e, s)가 6번이에요. widest에서 3번을 더하면 9번이죠.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **이웃한 기호 쌍을 횟수만큼 세고, 가장 많은 쌍을 하나로 합쳐요.** 정한 횟수(여기서는 10번)만큼 되풀이해요.

::: sketch
```json
{"caption": "BPE 학습: 가장 자주 붙어 나오는 쌍을 하나씩 합쳐요 (Sennrich 외 2016, Algorithm 1의 예)", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "처음", "add": [{"id": "lhead", "type": "text", "x": 20, "y": 28, "label": "단어별 기호 (×등장 횟수)", "size": 18, "tone": "mute"}, {"id": "f0", "type": "text", "x": 20, "y": 70, "label": "×5", "size": 18}, {"id": "f1", "type": "text", "x": 20, "y": 122, "label": "×2", "size": 18}, {"id": "f2", "type": "text", "x": 20, "y": 174, "label": "×6", "size": 18}, {"id": "f3", "type": "text", "x": 20, "y": 226, "label": "×3", "size": 18}, {"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 30, "h": 40, "label": "l", "size": 20}, {"id": "r0s1", "type": "box", "x": 100, "y": 50, "w": 30, "h": 40, "label": "o", "size": 20}, {"id": "r0s2", "type": "box", "x": 134, "y": 50, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "r0s3", "type": "box", "x": 168, "y": 50, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r1s0", "type": "box", "x": 66, "y": 102, "w": 30, "h": 40, "label": "l", "size": 20}, {"id": "r1s1", "type": "box", "x": 100, "y": 102, "w": 30, "h": 40, "label": "o", "size": 20}, {"id": "r1s2", "type": "box", "x": 134, "y": 102, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "r1s3", "type": "box", "x": 168, "y": 102, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r1s4", "type": "box", "x": 202, "y": 102, "w": 30, "h": 40, "label": "r", "size": 20}, {"id": "r1s5", "type": "box", "x": 236, "y": 102, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r2s0", "type": "box", "x": 66, "y": 154, "w": 30, "h": 40, "label": "n", "size": 20}, {"id": "r2s1", "type": "box", "x": 100, "y": 154, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r2s2", "type": "box", "x": 134, "y": 154, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "r2s3", "type": "box", "x": 168, "y": 154, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r2s4", "type": "box", "x": 202, "y": 154, "w": 30, "h": 40, "label": "s", "size": 20}, {"id": "r2s5", "type": "box", "x": 236, "y": 154, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "r2s6", "type": "box", "x": 270, "y": 154, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r3s0", "type": "box", "x": 66, "y": 206, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "r3s1", "type": "box", "x": 100, "y": 206, "w": 30, "h": 40, "label": "i", "size": 20}, {"id": "r3s2", "type": "box", "x": 134, "y": 206, "w": 30, "h": 40, "label": "d", "size": 20}, {"id": "r3s3", "type": "box", "x": 168, "y": 206, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r3s4", "type": "box", "x": 202, "y": 206, "w": 30, "h": 40, "label": "s", "size": 20}, {"id": "r3s5", "type": "box", "x": 236, "y": 206, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "r3s6", "type": "box", "x": 270, "y": 206, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "병합 목록 (0개)", "size": 18, "tone": "mute"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "가장 많은 쌍: (e, s) 9 · (s, t) 9 · (t, </w>) 9", "size": 18}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "기호 사전: 처음 11 + 병합 0 = 11개", "size": 18, "tone": "mute"}], "note": "단어마다 글자 하나씩과 단어 끝 표시(</w>)로 나눠 놓고, 이웃한 쌍을 등장 횟수만큼 세요. (e, s), (s, t), (t, </w>)가 ==9번==으로 가장 많아요. 기호 사전은 ==11개==예요.", "guess": {"ask": "첫 병합은 어느 쌍일까요? (동점이면 먼저 센 쌍)", "choices": ["e s", "s t", "w e", "l o"], "answer": ["e s"]}}, {"title": "병합 1", "remove": ["r2s4", "r3s4"], "add": [{"id": "r2s3", "type": "box", "x": 168, "y": 154, "w": 44, "h": 40, "label": "es", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r2s5", "type": "box", "x": 216, "y": 154, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "r2s6", "type": "box", "x": 250, "y": 154, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r3s3", "type": "box", "x": 168, "y": 206, "w": 44, "h": 40, "label": "es", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r3s5", "type": "box", "x": 216, "y": 206, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "r3s6", "type": "box", "x": 250, "y": 206, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "병합 목록 (1개)", "size": 18, "tone": "mute"}, {"id": "m0", "type": "text", "x": 404, "y": 62, "label": "1. e + s  (9)", "size": 18, "tone": "red"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "가장 많은 쌍: (es, t) 9 · (t, </w>) 9 · (l, o) 7", "size": 18}, {"id": "drop", "type": "text", "x": 20, "y": 352, "label": "(w, e)는 8 → 2: e가 es에 묶였어요", "size": 18, "tone": "red"}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "기호 사전: 처음 11 + 병합 1 = 12개", "size": 18, "tone": "mute"}], "note": "**e와 s**를 es 하나로 합쳤어요. 쌍을 다시 세면 (w, e)가 8에서 ==2==로 줄었어요. newest 안의 e가 es에 묶여서 더는 w 옆의 e가 아니거든요. 병합 하나가 다른 쌍의 횟수를 바꿔요.", "guess": {"ask": "다음 두 병합은?", "choices": ["es t, est </w>", "l o, lo w", "n e, ne w"], "answer": ["es t, est </w>"]}}, {"title": "병합 2~3", "remove": ["r2s5", "r2s6", "r3s5", "r3s6", "drop"], "add": [{"id": "r2s3", "type": "box", "x": 168, "y": 154, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r3s3", "type": "box", "x": 168, "y": 206, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "병합 목록 (3개)", "size": 18, "tone": "mute"}, {"id": "m0", "type": "text", "x": 404, "y": 62, "label": "1. e + s  (9)", "size": 18}, {"id": "m1", "type": "text", "x": 404, "y": 86, "label": "2. es + t  (9)", "size": 18, "tone": "red"}, {"id": "m2", "type": "text", "x": 404, "y": 110, "label": "3. est + </w>  (9)", "size": 18, "tone": "red"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "가장 많은 쌍: (l, o) 7 · (o, w) 7 · (n, e) 6", "size": 18}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "기호 사전: 처음 11 + 병합 3 = 14개", "size": 18, "tone": "mute"}], "note": "es와 t, 그다음 est와 </w>를 합쳐 **est</w>**가 됐어요. newest와 widest가 끝 조각을 같이 써요. 남은 쌍 중엔 (l, o)와 (o, w)가 ==7번==으로 가장 많아요.", "guess": {"ask": "그다음 병합은?", "choices": ["l o", "o w", "n e"], "answer": ["l o"]}}, {"title": "병합 4~5", "remove": ["r0s1", "r0s2", "r1s1", "r1s2"], "add": [{"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r0s3", "type": "box", "x": 127, "y": 50, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r1s0", "type": "box", "x": 66, "y": 102, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r1s3", "type": "box", "x": 127, "y": 102, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r1s4", "type": "box", "x": 161, "y": 102, "w": 30, "h": 40, "label": "r", "size": 20}, {"id": "r1s5", "type": "box", "x": 195, "y": 102, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r2s3", "type": "box", "x": 168, "y": 154, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r3s3", "type": "box", "x": 168, "y": 206, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "병합 목록 (5개)", "size": 18, "tone": "mute"}, {"id": "m1", "type": "text", "x": 404, "y": 86, "label": "2. es + t  (9)", "size": 18}, {"id": "m2", "type": "text", "x": 404, "y": 110, "label": "3. est + </w>  (9)", "size": 18}, {"id": "m3", "type": "text", "x": 404, "y": 134, "label": "4. l + o  (7)", "size": 18, "tone": "red"}, {"id": "m4", "type": "text", "x": 404, "y": 158, "label": "5. lo + w  (7)", "size": 18, "tone": "red"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "가장 많은 쌍: (n, e) 6 · (e, w) 6 · (w, est</w>) 6", "size": 18}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "기호 사전: 처음 11 + 병합 5 = 16개", "size": 18, "tone": "mute"}], "note": "l과 o, 그다음 lo와 w를 합쳐 **low**가 됐어요. low와 lower가 ==같은 조각 low==를 나눠 써요.", "guess": {"ask": "병합 세 번 뒤 newest는 몇 조각일까요?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "병합 6~8", "remove": ["r2s1", "r2s2", "r2s3"], "add": [{"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r1s0", "type": "box", "x": 66, "y": 102, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r2s0", "type": "box", "x": 66, "y": 154, "w": 148, "h": 40, "label": "newest</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "병합 목록 (8개)", "size": 18, "tone": "mute"}, {"id": "m3", "type": "text", "x": 404, "y": 134, "label": "4. l + o  (7)", "size": 18}, {"id": "m4", "type": "text", "x": 404, "y": 158, "label": "5. lo + w  (7)", "size": 18}, {"id": "m5", "type": "text", "x": 404, "y": 182, "label": "6. n + e  (6)", "size": 18, "tone": "red"}, {"id": "m6", "type": "text", "x": 404, "y": 206, "label": "7. ne + w  (6)", "size": 18, "tone": "red"}, {"id": "m7", "type": "text", "x": 404, "y": 230, "label": "8. new + est</w>  (6)", "size": 18, "tone": "red"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "가장 많은 쌍: (low, </w>) 5 · (w, i) 3 · (i, d) 3", "size": 18}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "기호 사전: 처음 11 + 병합 8 = 19개", "size": 18, "tone": "mute"}], "note": "n e → ne, ne w → new, new est</w> → **newest</w>**. 여섯 번 나온 newest는 ==통째로 한 기호==가 됐어요.", "guess": {"ask": "남은 두 병합은?", "choices": ["low </w>, w i", "low e, e r", "w i, wi d"], "answer": ["low </w>, w i"]}}, {"title": "병합 9~10", "remove": ["r0s3", "r3s1", "top"], "add": [{"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 106, "h": 40, "label": "low</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r2s0", "type": "box", "x": 66, "y": 154, "w": 148, "h": 40, "label": "newest</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r3s0", "type": "box", "x": 66, "y": 206, "w": 44, "h": 40, "label": "wi", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r3s2", "type": "box", "x": 114, "y": 206, "w": 30, "h": 40, "label": "d", "size": 20}, {"id": "r3s3", "type": "box", "x": 148, "y": 206, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "병합 목록 (10개)", "size": 18, "tone": "mute"}, {"id": "m5", "type": "text", "x": 404, "y": 182, "label": "6. n + e  (6)", "size": 18}, {"id": "m6", "type": "text", "x": 404, "y": 206, "label": "7. ne + w  (6)", "size": 18}, {"id": "m7", "type": "text", "x": 404, "y": 230, "label": "8. new + est</w>  (6)", "size": 18}, {"id": "m8", "type": "text", "x": 404, "y": 254, "label": "9. low + </w>  (5)", "size": 18, "tone": "red"}, {"id": "m9", "type": "text", "x": 404, "y": 278, "label": "10. w + i  (3)", "size": 18, "tone": "red"}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "기호 사전: 처음 11 + 병합 10 = 21개", "size": 18, "tone": "mute"}], "note": "low </w> → **low</w>**, w i → **wi**. 병합 10번이 끝났어요. 두 번만 나온 lower는 low e r </w>로 남았어요. 기호 사전은 11 + 10 = ==21개==예요.", "guess": {"ask": "말뭉치에 없는 lowest는 처음에 어떻게 놓을까요?", "choices": ["글자 하나씩 + </w>", "통째로 한 기호"], "answer": ["글자 하나씩 + </w>"]}}, {"title": "새 단어 lowest", "add": [{"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 106, "h": 40, "label": "low</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r3s0", "type": "box", "x": 66, "y": 206, "w": 44, "h": 40, "label": "wi", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "m8", "type": "text", "x": 404, "y": 254, "label": "9. low + </w>  (5)", "size": 18}, {"id": "m9", "type": "text", "x": 404, "y": 278, "label": "10. w + i  (3)", "size": 18}, {"id": "newhead", "type": "text", "x": 20, "y": 290, "label": "새 단어 lowest (말뭉치에 없음)", "size": 18, "tone": "mute"}, {"id": "ns0", "type": "box", "x": 66, "y": 314, "w": 30, "h": 40, "label": "l", "size": 20}, {"id": "ns1", "type": "box", "x": 100, "y": 314, "w": 30, "h": 40, "label": "o", "size": 20}, {"id": "ns2", "type": "box", "x": 134, "y": 314, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "ns3", "type": "box", "x": 168, "y": 314, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "ns4", "type": "box", "x": 202, "y": 314, "w": 30, "h": 40, "label": "s", "size": 20}, {"id": "ns5", "type": "box", "x": 236, "y": 314, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "ns6", "type": "box", "x": 270, "y": 314, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "vocab", "type": "text", "x": 20, "y": 410, "label": "기호 사전: 처음 11 + 병합 10 = 21개", "size": 18, "tone": "mute"}], "note": "말뭉치에 없던 **lowest**예요. 처음엔 다른 단어처럼 ==글자 하나씩과 </w>==로 나눠요. 어휘 밖 단어라고 버리지 않아요.", "guess": {"ask": "배운 병합을 순서대로 적용하면?", "choices": ["low + est</w>", "lowest</w>", "l o w + est</w>"], "answer": ["low + est</w>"]}}, {"title": "병합을 순서대로 적용", "remove": ["ns1", "ns2", "ns4", "ns5", "ns6"], "add": [{"id": "m0", "type": "text", "x": 404, "y": 62, "label": "1. e + s  (9)", "size": 18, "tone": "red"}, {"id": "m1", "type": "text", "x": 404, "y": 86, "label": "2. es + t  (9)", "size": 18, "tone": "red"}, {"id": "m2", "type": "text", "x": 404, "y": 110, "label": "3. est + </w>  (9)", "size": 18, "tone": "red"}, {"id": "m3", "type": "text", "x": 404, "y": 134, "label": "4. l + o  (7)", "size": 18, "tone": "red"}, {"id": "m4", "type": "text", "x": 404, "y": 158, "label": "5. lo + w  (7)", "size": 18, "tone": "red"}, {"id": "ns0", "type": "box", "x": 66, "y": 314, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "ns3", "type": "box", "x": 127, "y": 314, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "applied", "type": "text", "x": 20, "y": 380, "label": "맞은 병합: 1, 2, 3, 4, 5번", "size": 18, "tone": "red"}], "note": "배운 병합 10개를 **배운 순서대로** 다시 적용해요. 1, 2, 3, 4, 5번 병합이 맞아서 ==low + est</w>==가 됐어요. 처음 보는 단어도 아는 조각 두 개로 나타냈어요."}]}
```
:::

왼쪽은 단어마다 지금 기호로 나뉜 모양, 오른쪽은 지금까지 배운 병합 목록이에요. 빨간 칸과 빨간 줄은 이번에 합쳐진 곳, 파란 칸은 앞에서 합쳐진 기호예요. 아래 줄에서 다음에 합칠 후보와 기호 사전의 크기를 볼 수 있어요.

같은 과정을 코드로 돌려 봐요. `get_stats`, `merge_vocab` 두 함수는 논문 Algorithm 1의 코드 그대로이고, `encode` 함수는 배운 병합을 새 단어에 적용하려고 덧붙였어요.

```python
import re, collections

def get_stats(vocab):                       # 이웃한 기호 쌍마다 등장 횟수
    pairs = collections.defaultdict(int)
    for word, freq in vocab.items():
        symbols = word.split()
        for i in range(len(symbols) - 1):
            pairs[symbols[i], symbols[i + 1]] += freq
    return pairs

def merge_vocab(pair, v_in):                # 그 쌍을 새 기호 하나로 붙인다
    v_out = {}
    bigram = re.escape(' '.join(pair))
    p = re.compile(r'(?<!\S)' + bigram + r'(?!\S)')
    for word in v_in:
        v_out[p.sub(''.join(pair), word)] = v_in[word]
    return v_out

vocab = {'l o w </w>': 5, 'l o w e r </w>': 2,
         'n e w e s t </w>': 6, 'w i d e s t </w>': 3}
top = sorted(get_stats(vocab).items(), key=lambda kv: -kv[1])[:6]
print("처음 상위 쌍:", top)
merges = []
for i in range(10):
    pairs = get_stats(vocab)
    best = max(pairs, key=pairs.get)        # 동점이면 먼저 센 쌍
    merges.append(best)
    vocab = merge_vocab(best, vocab)
    print(i + 1, best, pairs[best], "→", list(vocab))

def encode(word):                           # 배운 순서대로 병합을 다시 적용
    symbols = list(word) + ['</w>']
    for a, b in merges:
        i = 0
        while i < len(symbols) - 1:
            if symbols[i] == a and symbols[i + 1] == b:
                symbols[i:i + 2] = [a + b]
            else:
                i += 1
    return symbols

for w in ['lowest', 'lower', 'wider', 'low']:
    print(w, '→', encode(w))
```

실행 결과

```text
처음 상위 쌍: [(('e', 's'), 9), (('s', 't'), 9), (('t', '</w>'), 9), (('w', 'e'), 8), (('l', 'o'), 7), (('o', 'w'), 7)]
1 ('e', 's') 9 → ['l o w </w>', 'l o w e r </w>', 'n e w es t </w>', 'w i d es t </w>']
2 ('es', 't') 9 → ['l o w </w>', 'l o w e r </w>', 'n e w est </w>', 'w i d est </w>']
3 ('est', '</w>') 9 → ['l o w </w>', 'l o w e r </w>', 'n e w est</w>', 'w i d est</w>']
4 ('l', 'o') 7 → ['lo w </w>', 'lo w e r </w>', 'n e w est</w>', 'w i d est</w>']
5 ('lo', 'w') 7 → ['low </w>', 'low e r </w>', 'n e w est</w>', 'w i d est</w>']
6 ('n', 'e') 6 → ['low </w>', 'low e r </w>', 'ne w est</w>', 'w i d est</w>']
7 ('ne', 'w') 6 → ['low </w>', 'low e r </w>', 'new est</w>', 'w i d est</w>']
8 ('new', 'est</w>') 6 → ['low </w>', 'low e r </w>', 'newest</w>', 'w i d est</w>']
9 ('low', '</w>') 5 → ['low</w>', 'low e r </w>', 'newest</w>', 'w i d est</w>']
10 ('w', 'i') 3 → ['low</w>', 'low e r </w>', 'newest</w>', 'wi d est</w>']
lowest → ['low', 'est</w>']
lower → ['low', 'e', 'r', '</w>']
wider → ['wi', 'd', 'e', 'r', '</w>']
low → ['low</w>']
```

마지막 네 줄을 보세요. 말뭉치에 없던 lowest와 wider도 아는 조각으로 나뉘었어요. 동점(9번짜리 셋)에서 (e, s)가 먼저 뽑힌 건 Python의 `max` 함수가 같은 값이면 먼저 센 쌍을 돌려주기 때문이에요. 동점 처리는 구현이 정하는 규칙이지 BPE의 본질은 아니에요.

## 왜 이렇게 돼요?

1. **압축에서 왔어요**: BPE는 원래 데이터 압축 기법이에요. 가장 자주 나오는 쌍을 기호 하나로 바꾸면 같은 글을 가장 많이 줄일 수 있어요.
2. **그래서 흔한 덩어리가 먼저 토큰이 돼요**: 흔한 단어는 짧게(토큰 1개), 드문 단어는 여러 조각으로 나뉘어요. 위에서 6번 나온 newest는 한 조각, 2번 나온 lower는 네 조각이에요.
3. **어휘 밖 단어가 거의 없어요**: 처음 기호가 모든 글자라서, 어떤 단어든 최악의 경우 글자 단위로는 나타낼 수 있어요. 학습 때 본 적 없는 글자만 빼면요.
4. **조절값은 하나예요**: 최종 어휘 크기 = 처음 기호 수 + 병합 횟수예요. 논문은 병합 횟수가 이 알고리즘의 유일한 조절값(hyperparameter)이라고 적어요(§3.2). 그래서 어휘 크기(곧 모델 출력 칸 수)와 문장 길이 사이의 균형을 직접 고를 수 있어요.
5. **배운 순서대로 적용해요**: 뒤의 병합(new + est`</w>`)은 앞의 병합 결과(est`</w>`)가 있어야만 성립해요. 순서를 바꾸면 맞는 쌍이 안 생겨요.

::: why
"가장 자주 나오는 것부터 한 조각으로"라는 압축의 규칙이, 흔한 말은 짧게 드문 말은 길게 쓰는 어휘를 저절로 만들어요.
:::

## 이럴 땐 조심해요

- **처음 보는 글자**: 글자 단위에서 출발하면 학습에 없던 글자(이모지 등)는 알 수 없는 토큰이 돼요. 바이트 수준 BPE는 바이트 256개에서 출발하니 이런 일이 없어요(Hugging Face 강의 6.5). LLaMA는 숫자를 한 자리씩 쪼개고, 모르는 UTF-8 글자는 바이트로 풀어 써요(LLaMA 논문 §2.1).
- **한국어와 토큰 수**: UTF-8에서 한글 한 글자는 3바이트예요("한국어"는 9바이트). 어휘에 한국어 병합이 적으면 한 글자가 여러 토큰이 될 수 있어요. 같은 뜻의 글이 토큰을 더 많이 쓰면 컨텍스트를 더 빨리 채우고 비용도 늘어요. 실제 비율은 토크나이저마다 다르니 직접 세어 봐야 해요.
- **단어 경계**: 논문은 효율을 위해 단어 경계를 넘는 쌍은 세지 않아요(§3.2). 그래서 토크나이저마다 "먼저 단어로 나누는 규칙(사전 토큰화, pre-tokenization)"이 결과를 크게 바꿔요.
- **동점과 순서**: 같은 말뭉치라도 동점 처리나 병합 순서가 다르면 다른 토크나이저가 돼요. 모델은 학습 때 쓴 토크나이저와 짝으로만 쓸 수 있어요.
- **글자를 못 보는 모델**: "newest"가 토큰 하나면 모델은 번호 하나만 받고 철자 n, e, w…를 직접 보지 않아요. 철자를 묻는 질문은 모델이 토큰 안쪽을 따로 배워 두어야 답할 수 있어요.
- **표기 차이**: 논문 본문은 단어 끝 표시를 가운뎃점(·) 모양으로 적고, Algorithm 1의 코드는 `</w>` 모양을 써요. 뜻은 같아요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**단어 단위**

- 어휘: 수십만 개
- 문장 길이: 짧아요
- 처음 보는 단어: 번호가 없어요
:::
::: col
**글자 단위**

- 어휘: 수십~수백 개
- 문장 길이: 아주 길어요
- 처음 보는 단어: 글자로 다 써요
:::
::: col
**BPE**

- 어휘: 정한 만큼(예: 약 37,000개)
- 문장 길이: 그 사이
- 처음 보는 단어: 아는 조각으로 나눠요
:::
::::

"길이"를 재는 단위도 셋이에요. 글자 수, 바이트 수, 토큰 수가 모두 달라요.

```python
text = "한국어"
print(len(text))                   # 글자 수
print(len(text.encode("utf-8")))   # 바이트 수
print(list(text.encode("utf-8")))  # 바이트 값
```

실행 결과

```text
3
9
[237, 149, 156, 234, 181, 173, 236, 150, 180]
```

바이트 수준 BPE는 맨 아래 줄의 바이트 9개에서 출발해 병합을 쌓아 가요.

::: fold
**JavaScript를 안다면**

문자열의 `length` 속성은 글자 수가 아니라 UTF-16 코드 단위 수예요. 한글은 한 글자가 한 단위라 3이 나오지만, 이모지 같은 글자는 2가 나와요. 바이트 수는 따로 재야 해요.

```js
const text = "한국어";
console.log(text.length);                       // UTF-16 코드 단위 수
console.log(Buffer.byteLength(text, "utf8"));   // 바이트 수
```

실행 결과

```text
3
9
```

쌍 세기를 JavaScript로 옮기면 `Map` 객체에 `"e s"` 같은 문자열 키를 두고 `map.set(k, (map.get(k) ?? 0) + freq)` 호출을 되풀이하는 모양이에요.
:::

## 스스로 확인해 봐요

::: check
첫 병합 뒤에 (w, e)의 횟수가 8에서 2로 줄어든 이유를 설명해 보세요.

newest 안의 `w e s`에서 e와 s가 es로 합쳐져서, w 옆에는 e가 아니라 es가 와요. 남은 (w, e)는 lower의 2번뿐이에요.
:::

::: check
병합을 3번만 했다면 "lowest"는 어떻게 쪼개질까요?

병합 목록이 `e s`, `es t`, `est </w>`뿐이니까 `l o w est</w>`, 즉 토큰 4개예요. 병합이 늘수록 같은 단어가 더 적은 토큰이 돼요.
:::

::: check
안 보고 BPE 학습 반복의 세 단계를 다시 써 보세요.

쌍 세기(`get_stats`) → 가장 많은 쌍 고르기(`max`) → 그 쌍을 모든 단어에서 합치고 병합 목록에 넣기(`merge_vocab`). 이걸 정한 횟수만큼 되풀이해요.
:::
