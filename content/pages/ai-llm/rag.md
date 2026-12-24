---
{
  "title": "검색 증강 생성",
  "titleEn": "Retrieval-Augmented Generation (RAG)",
  "summary": "질문과 비슷한 문서 조각을 먼저 찾아 프롬프트에 넣고, 그 내용을 근거로 답하게 해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["llm","retrieval","embedding"],
  "links": [
    {"to":"ai-llm/embedding","kind":"builds_on","reason":"질문과 문서를 같은 벡터 공간에 놓아야 '비슷한 문서'를 거리로 찾을 수 있어요. 검색 증강 생성의 검색기는 임베딩끼리의 내적이나 코사인으로 문서를 골라요."},
    {"to":"ai-llm/context-window","kind":"builds_on","reason":"문서 전체를 넣을 수 없으니 관련 조각 몇 개만 골라 넣어요. 검색 증강 생성이 몇 개를 넣을 수 있는지는 컨텍스트 길이가 정해요."},
    {"to":"ai-llm/sft","kind":"contrasts","reason":"지도 미세조정은 지식을 가중치에 넣고, 검색 증강 생성은 가중치를 그대로 둔 채 지식을 바깥 색인에 둬요. 그래서 색인만 바꿔도 최신 정보로 답할 수 있어요."},
    {"to":"data-db/index-btree","kind":"related","reason":"B+트리 인덱스가 키 순서로 행을 빨리 찾듯, 검색 증강 생성의 벡터 색인은 질문 벡터와 가까운 문서 벡터를 전체를 훑지 않고 빨리 찾는 자료구조예요."},
    {"to":"ai-llm/rag-hybrid-freshness","kind":"then","reason":"기본 검색 증강 생성을 실제로 쓰면 뜻만으로는 모델 번호 같은 단어를 놓치고 지난 공지가 섞여요. 하이브리드 검색과 낡은 데이터 거르기가 그 다음 단계예요."},
    {"to":"ai-llm/tool-calling","kind":"related","reason":"검색을 도구로 내주면 모델이 도구 호출로 언제 무엇을 찾을지 직접 정해요. 검색 증강 생성이 매번 먼저 찾는 것과 달리, 필요할 때만 찾게 돼요."}
  ],
  "sources": [
    {"title":"Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., NeurIPS 2020), Abstract, §2, §3, §4.5","url":"https://arxiv.org/abs/2005.11401","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

어제 바뀐 회사 규정을 챗봇에게 물으면 답할 수 있을까요? 모델은 학습한 글에서 익힌 지식을 가중치에 담아요. 학습 뒤에 생긴 일이나 회사 내부 문서처럼 본 적 없는 내용은 아예 몰라요.

Lewis 외(2020)는 이런 "파라미터 기억(parametric memory)"이 지식을 정확히 꺼내 쓰는 데 한계가 있고, 답의 출처를 보여 주거나 세상 지식을 갱신하기 어렵다고 지적해요. **검색 증강 생성(Retrieval-Augmented Generation, RAG)**은 답을 만들기 전에 바깥 문서 모음에서 관련 조각을 찾아 모델에게 함께 줘요. 모델은 외운 것 대신 눈앞의 자료를 보고 답해요.

## 이름부터 알고 가요

- **파라미터 기억 / 비파라미터 기억(non-parametric memory)**: 가중치에 담긴 지식 / 가중치 밖의 문서 색인에 담긴 지식이에요.
- **검색기(retriever)**: 질문을 받아 관련 문서를 고르는 부분이에요. Lewis 외는 DPR(Dense Passage Retriever)을 썼어요.
- **생성기(generator)**: 질문과 찾은 문서를 함께 받아 답을 쓰는 언어 모델이에요. Lewis 외는 BART-large(4억 파라미터)를 썼어요(2.3절).
- **청크(chunk)**: 문서를 검색 단위로 자른 조각이에요. Lewis 외는 위키백과 글을 100단어씩 잘라 2100만 개 문서로 만들었어요(3절).
- **top-k**: 점수가 가장 높은 k개예요. Lewis 외의 학습 때 k는 5 또는 10이었어요(3절).
- **코사인 유사도(cosine similarity)**: 두 벡터 사이 각도의 코사인이에요. 두 벡터의 내적을 두 길이의 곱으로 나눠 구해요. 방향이 같을수록 1에 가까워요.

비유하면 오픈북 시험이에요. 모든 걸 외우는 대신, 문제를 보고 책에서 관련 쪽을 찾아 펼쳐 놓고 답하는 거죠.

## 한 칸씩 따라가 봐요

처음엔 문서 3개와 질문 하나가 있어요. 규칙은 ① 질문과 각 문서를 벡터로 바꾸고 ② 유사도가 높은 k개를 고르고 ③ 그 문서를 질문과 함께 프롬프트로 엮는 거예요. 손으로 확인할 수 있게 단어 개수 벡터를 써요. 실제 RAG는 학습된 임베딩을 써요.

::: sketch
```json
{"caption": "단어 개수 벡터의 코사인 유사도로 문서 2개를 고르고, 질문과 함께 프롬프트로 엮어요", "kind": "frames", "width": 800, "height": 600, "frames": [{"title": "문서와 질문", "add": [{"id": "docd1", "type": "text", "x": 24, "y": 34, "label": "d1: vllm stores the kv cache in fixed size blocks", "size": 18}, {"id": "docd2", "type": "text", "x": 24, "y": 66, "label": "d2: bfs visits nodes in order of distance using a queue", "size": 18}, {"id": "docd3", "type": "text", "x": 24, "y": 98, "label": "d3: a block table maps logical blocks to physical blocks", "size": 18}, {"id": "qry", "type": "text", "x": 24, "y": 136, "label": "질문: how does vllm map kv cache blocks", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "글을 단어 개수 벡터로 바꿔서 비교해요", "size": 19}], "note": "문서 3개와 질문 하나가 있어요. 규칙은 세 단계예요. ① 글을 벡터로 바꾸고 ② 코사인 유사도가 높은 k개(여기선 2개)를 고르고 ③ 그 문서를 질문과 함께 ==프롬프트로 엮어요==."}, {"title": "질문 벡터", "add": [{"id": "hw", "type": "text", "x": 24, "y": 176, "label": "단어", "size": 18}, {"id": "hq", "type": "text", "x": 250, "y": 176, "label": "질문", "size": 18}, {"id": "w0", "type": "text", "x": 24, "y": 204, "label": "how", "size": 18}, {"id": "cq0", "type": "text", "x": 260, "y": 204, "label": "1", "size": 18}, {"id": "w1", "type": "text", "x": 24, "y": 236, "label": "does", "size": 18}, {"id": "cq1", "type": "text", "x": 260, "y": 236, "label": "1", "size": 18}, {"id": "w2", "type": "text", "x": 24, "y": 268, "label": "vllm", "size": 18}, {"id": "cq2", "type": "text", "x": 260, "y": 268, "label": "1", "size": 18}, {"id": "w3", "type": "text", "x": 24, "y": 300, "label": "map", "size": 18}, {"id": "cq3", "type": "text", "x": 260, "y": 300, "label": "1", "size": 18}, {"id": "w4", "type": "text", "x": 24, "y": 332, "label": "kv", "size": 18}, {"id": "cq4", "type": "text", "x": 260, "y": 332, "label": "1", "size": 18}, {"id": "w5", "type": "text", "x": 24, "y": 364, "label": "cache", "size": 18}, {"id": "cq5", "type": "text", "x": 260, "y": 364, "label": "1", "size": 18}, {"id": "w6", "type": "text", "x": 24, "y": 396, "label": "blocks", "size": 18}, {"id": "cq6", "type": "text", "x": 260, "y": 396, "label": "1", "size": 18}, {"id": "rule", "type": "line", "x": 24, "y": 438, "x2": 700, "y2": 438, "tone": "gray"}, {"id": "ln", "type": "text", "x": 24, "y": 464, "label": "길이 |v|", "size": 18}, {"id": "dt", "type": "text", "x": 24, "y": 498, "label": "질문과 내적", "size": 18}, {"id": "cs", "type": "text", "x": 24, "y": 532, "label": "코사인", "size": 18}, {"id": "nq", "type": "text", "x": 242, "y": 464, "label": "2.646", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "질문 단어 7개가 1번씩: |q| = √7", "size": 19}], "note": "손으로 따라가려고 학습된 임베딩 대신 ==단어 개수==를 벡터로 써요. 질문의 단어 7개가 한 번씩 나와서 길이는 **√7 ≈ 2.646**이에요. 표에는 질문 단어만 보여요. 다른 단어는 내적에 안 들어가니까요."}, {"title": "d1", "add": [{"id": "docd1", "type": "text", "x": 24, "y": 34, "label": "d1: vllm stores the kv cache in fixed size blocks", "tone": "red", "size": 18}, {"id": "hd1", "type": "text", "x": 370, "y": 176, "label": "d1", "size": 18}, {"id": "cd10", "type": "text", "x": 380, "y": 204, "label": "0", "tone": "gray", "size": 18}, {"id": "cd11", "type": "text", "x": 380, "y": 236, "label": "0", "tone": "gray", "size": 18}, {"id": "cd12", "type": "text", "x": 380, "y": 268, "label": "1", "tone": "red", "size": 18}, {"id": "cd13", "type": "text", "x": 380, "y": 300, "label": "0", "tone": "gray", "size": 18}, {"id": "cd14", "type": "text", "x": 380, "y": 332, "label": "1", "tone": "red", "size": 18}, {"id": "cd15", "type": "text", "x": 380, "y": 364, "label": "1", "tone": "red", "size": 18}, {"id": "cd16", "type": "text", "x": 380, "y": 396, "label": "1", "tone": "red", "size": 18}, {"id": "nd1", "type": "text", "x": 362, "y": 464, "label": "3.000", "tone": "red", "size": 18}, {"id": "td1", "type": "text", "x": 380, "y": 498, "label": "4", "tone": "red", "size": 18}, {"id": "sd1", "type": "text", "x": 362, "y": 532, "label": "0.504", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "d1: 4 ÷ (2.646 × 3.000) = 0.504", "tone": "red", "size": 19}], "note": "d1은 vllm, kv, cache, blocks 네 단어가 겹쳐서 내적이 **4**예요. d1은 서로 다른 단어 9개라 길이가 3이에요. 코사인은 4 ÷ (2.646 × 3) = **0.504**예요.", "guess": {"ask": "d2는 겹치는 단어가 없어요. 코사인은?", "choices": ["0", "0.228", "1"], "answer": ["0"]}}, {"title": "d2", "add": [{"id": "docd1", "type": "text", "x": 24, "y": 34, "label": "d1: vllm stores the kv cache in fixed size blocks", "size": 18}, {"id": "docd2", "type": "text", "x": 24, "y": 66, "label": "d2: bfs visits nodes in order of distance using a queue", "tone": "red", "size": 18}, {"id": "hd2", "type": "text", "x": 490, "y": 176, "label": "d2", "size": 18}, {"id": "cd20", "type": "text", "x": 500, "y": 204, "label": "0", "tone": "gray", "size": 18}, {"id": "cd21", "type": "text", "x": 500, "y": 236, "label": "0", "tone": "gray", "size": 18}, {"id": "cd12", "type": "text", "x": 380, "y": 268, "label": "1", "tone": "blue", "size": 18}, {"id": "cd22", "type": "text", "x": 500, "y": 268, "label": "0", "tone": "gray", "size": 18}, {"id": "cd23", "type": "text", "x": 500, "y": 300, "label": "0", "tone": "gray", "size": 18}, {"id": "cd14", "type": "text", "x": 380, "y": 332, "label": "1", "tone": "blue", "size": 18}, {"id": "cd24", "type": "text", "x": 500, "y": 332, "label": "0", "tone": "gray", "size": 18}, {"id": "cd15", "type": "text", "x": 380, "y": 364, "label": "1", "tone": "blue", "size": 18}, {"id": "cd25", "type": "text", "x": 500, "y": 364, "label": "0", "tone": "gray", "size": 18}, {"id": "cd16", "type": "text", "x": 380, "y": 396, "label": "1", "tone": "blue", "size": 18}, {"id": "cd26", "type": "text", "x": 500, "y": 396, "label": "0", "tone": "gray", "size": 18}, {"id": "nd1", "type": "text", "x": 362, "y": 464, "label": "3.000", "size": 18}, {"id": "td1", "type": "text", "x": 380, "y": 498, "label": "4", "size": 18}, {"id": "sd1", "type": "text", "x": 362, "y": 532, "label": "0.504", "size": 19}, {"id": "nd2", "type": "text", "x": 482, "y": 464, "label": "3.162", "tone": "red", "size": 18}, {"id": "td2", "type": "text", "x": 500, "y": 498, "label": "0", "tone": "red", "size": 18}, {"id": "sd2", "type": "text", "x": 482, "y": 532, "label": "0.000", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "d2: 겹치는 단어가 없어서 0", "tone": "red", "size": 19}], "note": "d2는 질문과 겹치는 단어가 ==하나도 없어요==. 내적이 0이라 코사인도 **0**이에요.", "guess": {"ask": "d3에는 blocks가 두 번 있어요. 질문과 내적은?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "d3", "add": [{"id": "docd2", "type": "text", "x": 24, "y": 66, "label": "d2: bfs visits nodes in order of distance using a queue", "size": 18}, {"id": "docd3", "type": "text", "x": 24, "y": 98, "label": "d3: a block table maps logical blocks to physical blocks", "tone": "red", "size": 18}, {"id": "hd3", "type": "text", "x": 610, "y": 176, "label": "d3", "size": 18}, {"id": "cd30", "type": "text", "x": 620, "y": 204, "label": "0", "tone": "gray", "size": 18}, {"id": "cd31", "type": "text", "x": 620, "y": 236, "label": "0", "tone": "gray", "size": 18}, {"id": "cd32", "type": "text", "x": 620, "y": 268, "label": "0", "tone": "gray", "size": 18}, {"id": "cd33", "type": "text", "x": 620, "y": 300, "label": "0", "tone": "gray", "size": 18}, {"id": "cd34", "type": "text", "x": 620, "y": 332, "label": "0", "tone": "gray", "size": 18}, {"id": "cd35", "type": "text", "x": 620, "y": 364, "label": "0", "tone": "gray", "size": 18}, {"id": "cd36", "type": "text", "x": 620, "y": 396, "label": "2", "tone": "red", "size": 18}, {"id": "nd2", "type": "text", "x": 482, "y": 464, "label": "3.162", "size": 18}, {"id": "td2", "type": "text", "x": 500, "y": 498, "label": "0", "size": 18}, {"id": "sd2", "type": "text", "x": 482, "y": 532, "label": "0.000", "size": 19}, {"id": "nd3", "type": "text", "x": 602, "y": 464, "label": "3.317", "tone": "red", "size": 18}, {"id": "td3", "type": "text", "x": 620, "y": 498, "label": "2", "tone": "red", "size": 18}, {"id": "sd3", "type": "text", "x": 602, "y": 532, "label": "0.228", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "d3: 2 ÷ (2.646 × 3.317) = 0.228 (maps ≠ map)", "tone": "red", "size": 19}], "note": "d3에는 blocks가 두 번 있어서 내적이 **2**예요. 질문의 map과 d3의 maps는 ==다른 단어로 세어져요==. 길이는 √11 ≈ 3.317이라 코사인은 **0.228**이에요."}, {"title": "순위", "add": [{"id": "docd3", "type": "text", "x": 24, "y": 98, "label": "d3: a block table maps logical blocks to physical blocks", "size": 18}, {"id": "cd36", "type": "text", "x": 620, "y": 396, "label": "2", "tone": "blue", "size": 18}, {"id": "sd1", "type": "text", "x": 362, "y": 532, "label": "0.504", "tone": "red", "size": 19}, {"id": "sd2", "type": "text", "x": 482, "y": 532, "label": "0.000", "tone": "gray", "size": 19}, {"id": "nd3", "type": "text", "x": 602, "y": 464, "label": "3.317", "size": 18}, {"id": "td3", "type": "text", "x": 620, "y": 498, "label": "2", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "순위: d1 > d3 > d2 → 위에서 2개(d1, d3)를 골라요", "tone": "red", "size": 19}], "note": "점수 순서는 d1(0.504) > d3(0.228) > d2(0)예요. 위에서 ==2개==, 곧 d1, d3 두 문서를 골라요.", "guess": {"ask": "프롬프트에 들어갈 두 문서는?", "choices": ["d1, d2", "d1, d3", "d2, d3"], "answer": ["d1, d3"]}}, {"title": "프롬프트", "remove": ["hw", "hq", "hd1", "hd2", "hd3", "w0", "cq0", "cd10", "cd20", "cd30", "w1", "cq1", "cd11", "cd21", "cd31", "w2", "cq2", "cd12", "cd22", "cd32", "w3", "cq3", "cd13", "cd23", "cd33", "w4", "cq4", "cd14", "cd24", "cd34", "w5", "cq5", "cd15", "cd25", "cd35", "w6", "cq6", "cd16", "cd26", "cd36", "rule", "ln", "dt", "cs", "nq", "nd1", "td1", "sd1", "nd2", "td2", "sd2", "nd3", "td3", "sd3"], "add": [{"id": "ph", "type": "text", "x": 24, "y": 200, "label": "모델에 보낼 프롬프트", "size": 20}, {"id": "pbox", "type": "box", "x": 24, "y": 226, "w": 752, "h": 196, "tone": "blue", "fill": "hachure"}, {"id": "pl0", "type": "text", "x": 44, "y": 260, "label": "아래 자료만 보고 답해 주세요.", "size": 18}, {"id": "pl1", "type": "text", "x": 44, "y": 302, "label": "[d1] vllm stores the kv cache in fixed size blocks", "tone": "red", "size": 18}, {"id": "pl2", "type": "text", "x": 44, "y": 344, "label": "[d3] a block table maps logical blocks to physical blocks", "tone": "red", "size": 18}, {"id": "pl3", "type": "text", "x": 44, "y": 386, "label": "질문: how does vllm map kv cache blocks", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "모델은 이 자료를 근거로 답하고, [d1]처럼 출처를 달 수 있어요", "size": 19}], "note": "고른 두 문서를 질문과 함께 프롬프트로 엮어요. 모델은 외운 지식 대신 ==눈앞의 자료==를 보고 답해요. [d1] 같은 표시를 붙여 두면 답의 출처도 보여 줄 수 있어요."}]}
```
:::

표의 칸은 질문의 각 단어가 그 문서에 몇 번 나오는지예요. 파랑은 질문과 겹친 단어, 회색은 0이에요. 빨강이 지금 계산하는 문서예요.

```python
import math
from collections import Counter

DOCS = {
    "d1": "vllm stores the kv cache in fixed size blocks",
    "d2": "bfs visits nodes in order of distance using a queue",
    "d3": "a block table maps logical blocks to physical blocks",
}

def vec(text):                         # 단어마다 몇 번 나왔는지 센 벡터
    return Counter(text.split())

def cosine(a, b):
    dot = sum(a[w] * b[w] for w in a)
    return dot / (math.sqrt(sum(v * v for v in a.values())) * math.sqrt(sum(v * v for v in b.values())))

query = "how does vllm map kv cache blocks"
q = vec(query)
scores = sorted(((cosine(q, vec(t)), d) for d, t in DOCS.items()), reverse=True)
for s, d in scores:
    print(f"{d}: {s:.3f}")

top_k = [d for _, d in scores[:2]]
prompt = "아래 자료만 보고 답해 주세요.\n" + "\n".join(f"[{d}] {DOCS[d]}" for d in top_k) + f"\n질문: {query}"
print(prompt)
```

실행 결과

```text
d1: 0.504
d3: 0.228
d2: 0.000
아래 자료만 보고 답해 주세요.
[d1] vllm stores the kv cache in fixed size blocks
[d3] a block table maps logical blocks to physical blocks
질문: how does vllm map kv cache blocks
```

Lewis 외의 원래 RAG는 검색기와 생성기를 함께 미세조정하고(문서 쪽 인코더와 색인은 고정), 답 전체에 같은 문서들을 쓰는 RAG-Sequence와 토큰마다 다른 문서를 쓸 수 있는 RAG-Token 두 방식을 비교했어요(2절). 또 색인을 다른 시점의 위키백과로 바꾸기만 해도 모델의 세계 지식을 갱신할 수 있음을 보였어요(4.5절).

## 이럴 땐 조심해요

- **검색이 틀리면 답도 틀려요**: 위 예에서 d3의 "maps"는 질문의 "map"과 다른 단어로 세어졌어요. 단어 세기는 활용형과 동의어를 놓쳐서 학습된 임베딩을 써요. 그래도 관련 문서를 못 찾으면 모델은 엉뚱한 근거로 답해요.
- **청크 크기는 줄다리기예요**: 너무 작으면 문맥이 잘리고, 너무 크면 관련 없는 내용이 컨텍스트를 채워요.
- **넣었다고 읽는 건 아니에요**: 긴 컨텍스트의 가운데 정보는 놓치기 쉬워요(컨텍스트 길이 쪽의 "Lost in the Middle").
- **근거를 따른다는 보장은 없어요**: "자료만 보고"라고 적어도 모델이 가중치 속 지식을 섞을 수 있어요. 답과 출처가 맞는지 확인하는 단계가 필요해요.

## 스스로 확인해 봐요

::: check
RAG가 미세조정보다 최신 정보를 반영하기 쉬운 이유를 설명해 보세요.

지식이 가중치가 아니라 바깥 색인에 있기 때문이에요. 모델을 다시 학습하지 않고 색인의 문서만 바꾸면 돼요(Lewis 외 4.5절).
:::

::: check
위 예에서 질문을 "how does vllm maps kv cache blocks"로 바꾸면 d3의 점수는 오를까요, 내릴까요?

올라요(실행하면 0.228 → 0.342). "maps"가 d3 문서와 겹치는 단어가 되어 내적이 2에서 3으로 커지기 때문이에요. 단어 세기 벡터가 철자에 얼마나 민감한지 보여 줘요.
:::

::: check
안 보고 다시 계산해 보기: 질문이 "kv cache"뿐이라면 d1의 코사인은 얼마일까요?

질문 벡터의 길이는 √2, d1의 길이는 3, 내적은 2예요. 2 ÷ (√2 × 3) ≈ 0.471이에요.
:::
