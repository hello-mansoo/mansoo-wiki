## 무엇을 배우나

챗봇에 질문을 넣으면 답이 한 조각씩 흘러나와요. 그 사이에 무슨 일이 일어날까요? 이 토픽은 대형 언어 모델(Large Language Model, LLM)이 문장을 받아 다음 토큰을 하나씩 만들기까지를 숫자와 행렬 모양으로 따라가요. 신경망 학습의 기초에서 Transformer와 'Attention Is All You Need' 논문, 답을 만드는 과정과 서빙을 지나, 모델이 도구를 부르며 일하는 에이전트까지 이어져요.

## 추천 순서

1. **기초**: [손실 함수와 경사 하강법](/wiki/ai-llm/gradient-descent) → 역전파 → 행렬 곱과 텐서 → 소프트맥스.
2. **언어를 숫자로**: [토큰화와 BPE](/wiki/ai-llm/tokenization-bpe) → 임베딩 → 다음 토큰 예측.
3. **Transformer**: [셀프 어텐션](/wiki/ai-llm/self-attention) → [스케일드 닷프로덕트 어텐션](/wiki/ai-llm/scaled-dot-product-attention) → [멀티헤드 어텐션](/wiki/ai-llm/multi-head-attention), 그다음 위치 인코딩과 인과 마스크.
4. **논문: Attention Is All You Need**: 왜 나왔는지 본 뒤 [논문 구조 따라 읽기](/wiki/ai-llm/paper-walkthrough)로 절 순서대로 읽어요.
5. **LLM이 답을 만드는 과정**: [자기회귀 생성](/wiki/ai-llm/autoregressive-decoding) → 샘플링 → 이미 읽은 토큰의 키와 값을 저장해 두는 [KV 캐시](/wiki/ai-llm/kv-cache).
6. **학습과 정렬**: 사전 학습 → 지도 미세조정 → 사람 선호로 학습하기, 그리고 프롬프트와 검색 증강 생성.
7. **서빙**: [프리필과 디코드](/wiki/ai-llm/prefill-decode) → [vLLM과 PagedAttention](/wiki/ai-llm/vllm-pagedattention) → [연속 배칭](/wiki/ai-llm/continuous-batching).
8. **에이전트와 연동**: [네오클라우드](/wiki/ai-llm/neocloud)는 AI용 그래픽 처리 장치(GPU)를 빌려주는 회사 이야기라 따로 읽어도 돼요. 나머지는 [AI 에이전트란](/wiki/ai-llm/ai-agent) → [도구 호출](/wiki/ai-llm/tool-calling) → [MCP(Model Context Protocol)](/wiki/ai-llm/mcp) → [MCP 서버 만들기·인증·보안](/wiki/ai-llm/mcp-auth-security) → [사내 시스템 앞에 MCP 서버 세우기](/wiki/ai-llm/mcp-server-build) → [MCP 말고 에이전트를 잇는 방법](/wiki/ai-llm/agent-integration-patterns) → [기업의 1인 1에이전트](/wiki/ai-llm/enterprise-agents) → [AI·MCP 게이트웨이](/wiki/ai-llm/ai-gateway) → [개인정보 가리기](/wiki/ai-llm/pii-masking) 순서예요.

**AI 에이전트와 도구 호출은 MCP보다 먼저** 읽어요. MCP는 앱과 바깥 도구를 한 가지 약속으로 잇는 공개 프로토콜이라, 도구 호출이 어떻게 도는지 모르면 그 약속이 무엇을 정하는지 보이지 않아요. 에이전트만 급하다면 [다음 토큰 예측](/wiki/ai-llm/next-token-prediction)과 [프롬프트와 인컨텍스트 학습](/wiki/ai-llm/in-context-learning)만 읽고 8로 건너와도 돼요.

## 문서마다 던질 질문

- 이 단계의 입력과 출력 행렬은 몇 행 몇 열일까요?
- 어텐션 점수를 왜 키 벡터 차원 수(d_k)의 제곱근으로 나눌까요?
- 키·값 캐시가 없으면 토큰마다 무엇을 다시 계산하게 될까요?
- 모델은 도구를 부르는 요청서만 써요. 실제로 실행하고 검사하는 쪽은 누구일까요?

목차의 순서가 곧 추천 순서예요. 아래 지도와 '다른 토픽과 이어지는 곳'에서는 문서끼리 왜 이어지는지를 이유와 함께 볼 수 있어요.
