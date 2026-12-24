---
{
  "title": "네오클라우드",
  "titleEn": "Neoclouds (GPU Clouds)",
  "summary": "AI용 GPU를 빌려주는 일에 집중한 새 클라우드 회사들이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cloud","gpu","infrastructure","market"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-22",
  "links": [
    {"to":"ai-llm/tensor-parallelism","kind":"related","reason":"텐서 병렬화처럼 모델 하나를 GPU 여러 장에 나눠 돌리면 GPU끼리 주고받는 통신이 많아져요. 네오클라우드가 InfiniBand 같은 빠른 연결을 앞세우는 이유예요."},
    {"to":"ai-llm/vllm-pagedattention","kind":"related","reason":"네오클라우드는 GPU 시간을 팔아요. vLLM처럼 같은 GPU로 요청을 더 많이 처리하는 서빙 엔진은 빌린 GPU 한 시간의 값어치를 높여 줘요."},
    {"to":"ai-llm/enterprise-agents","kind":"then","reason":"네오클라우드가 GPU를 빌려주는 맨 아래층이라면, 기업의 1인 1에이전트는 그 위에서 모델을 불러 쓰는 맨 위층이에요. 아래층의 GPU 공급과 값이 위층의 비용에 영향을 줘요."},
    {"to":"stocks/financial-statements","kind":"related","reason":"네오클라우드의 위험인 고객 쏠림, 빚, GPU 감가상각은 모두 연차보고서의 재무제표와 주석에서 숫자로 읽을 수 있어요."},
    {"to":"economics/debt-cycle","kind":"related","reason":"네오클라우드는 고객 계약을 담보로 빚을 내 GPU를 사요. 빚으로 키운 성장이 수입이 줄 때 흔들리는 모습은 부채 사이클에서 보는 논리와 같아요."}
  ],
  "sources": [
    {"title":"The evolution of neoclouds and their next moves (Mazza, Sachdeva, Arutyunyan, Alatovic), 2025-11-19","url":"https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-evolution-of-neoclouds-and-their-next-moves","publisher":"McKinsey & Company","kind":"article","accessed":"2026-12-22"},
    {"title":"CoreWeave, Inc. Form 10-K for the fiscal year ended 2025-12-31 (signed 2026-03-02): Item 1 Business, Item 1A Risk Factors, notes on property and equipment and debt","url":"https://s205.q4cdn.com/133937190/files/doc_financials/2025/q4/CoreWeave-Inc-FY25-10-K-7.pdf","publisher":"CoreWeave, Inc. (SEC filing)","kind":"official","accessed":"2026-12-22"},
    {"title":"Nebius announces multi-billion dollar agreement with Microsoft for AI infrastructure, 2025-09-08 (Form 6-K exhibit 99.1)","url":"https://www.sec.gov/Archives/edgar/data/1513845/000110465925088312/tm2525580d1_ex99-1.htm","publisher":"Nebius Group N.V. (SEC filing)","kind":"official","accessed":"2026-12-22"},
    {"title":"The GPU Cloud ClusterMAX Rating System | How to Rent GPUs, 2025-03-26","url":"https://newsletter.semianalysis.com/p/the-gpu-cloud-clustermax-rating-system-how-to-rent-gpus","publisher":"SemiAnalysis","kind":"article","accessed":"2026-12-22"},
    {"title":"Capacity Blocks for ML — Amazon EC2 User Guide","url":"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-blocks.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"GPU 64장을 한 달만 빌리고 싶어요. 어디로 가야 할까요?"

큰 AI 모델을 학습시키거나 많은 사람에게 서비스하려면 GPU(Graphics Processing Unit, 그래픽 처리 장치)가 수십에서 수천 장 필요해요. 사려면 비싸고, 데이터 센터와 전기, 냉각까지 갖춰야 하죠. 그래서 보통은 빌려요. 흔히 떠올리는 곳은 AWS, Microsoft Azure, Google Cloud 같은 큰 범용 클라우드예요.

McKinsey(2025-11-19)는 생성형 AI 모델이 커지면서 고급 GPU 수요가 치솟았고, 큰 클라우드 회사들이 고급 칩 물량의 가장 큰 몫을 확보했다고 써요. 이 전 세계적인 고급 계산 자원 부족, 그리고 가장 큰 칩 제조사들이 고객을 넓히려 한 전략에서 GPU 빌려주기에 집중한 새 회사들이 생겨났어요. 이들을 **네오클라우드**라고 불러요.

이 문서는 2026-12-22 기준이고, 회사 공시와 공개 분석에 적힌 내용만 옮겨요. 빨리 바뀌는 시장이라 모든 숫자는 날짜와 함께 읽어 주세요.

## 이름부터 알고 가요

- **네오클라우드(neocloud)**: AI 학습과 추론에 쓸 GPU를 빌려주는 데 집중한 클라우드 회사예요. McKinsey는 "독립적인 서비스형 GPU(GPU-as-a-service) 제공자"라고 부르고, 전 세계에 100곳이 넘으며 그중 10~15곳이 미국에서 의미 있는 규모로 운영 중이라고 봐요.
- **하이퍼스케일러(hyperscaler)**: 아주 큰 규모의 범용 클라우드예요. CoreWeave 연차보고서는 Amazon(AWS), Google(Google Cloud Platform), Microsoft(Azure), Oracle을 "넓은 제품군의 일부로 범용 클라우드 컴퓨팅을 파는 경쟁자"로 꼽아요.
- **GPU 클러스터(GPU cluster)**: GPU가 여러 장 든 서버들을 빠른 네트워크로 묶은 묶음이에요.
- **베어메탈(bare metal)**: 가상 머신(Virtual Machine, VM)을 거치지 않고 실제 서버를 통째로 쓰게 하는 방식이에요. CoreWeave는 하이퍼바이저(서버를 VM으로 나누는 소프트웨어 층)가 없어서 성능을 덜 잃는다고 설명해요.
- **InfiniBand, RoCE**: 서버와 서버 사이 GPU를 빠르게 잇는 네트워크 기술이에요. RoCE는 RDMA over Converged Ethernet의 줄임말로, 이더넷 위에서 RDMA(Remote Direct Memory Access, 다른 서버의 메모리를 CPU를 거치지 않고 직접 읽고 쓰기)를 하는 방식이에요.
- **Slurm, 쿠버네티스(Kubernetes)**: 클러스터에 일을 나눠 배치하는 소프트웨어예요. Slurm은 큰 계산 작업을 줄 세워 돌리는 작업 스케줄러이고, 쿠버네티스는 컨테이너로 서비스를 띄우고 관리하는 플랫폼이에요.
- **약정 계약(committed contract)과 온디맨드(on-demand)**: 약정 계약은 정한 용량을 정한 기간 동안 사기로 하고, 쓰든 안 쓰든 값을 내는(take-or-pay) 계약이에요. 온디맨드는 쓴 만큼 내요.
- **감가상각(depreciation)**: 비싼 장비 값을 쓸 수 있는 기간(내용연수)에 나눠 해마다 비용으로 잡는 회계 방법이에요.
- **가동률(utilization)**: 가진 GPU 시간 가운데 실제로 빌려준 시간의 비율이에요.

비유하면 네오클라우드는 **굴착기만 전문으로 빌려주는 중장비 대여점**이에요. 종합 렌털 회사(하이퍼스케일러)는 차, 사무기기, 굴착기까지 다 빌려줘요. 굴착기가 귀해지자 굴착기만 잔뜩 사 둔 전문 대여점이 생긴 거예요. 이 대여점은 굴착기를 빚내서 사 오고, 몇 년짜리 계약으로 빌려줘서 할부를 갚아요. 그래서 큰 손님 하나가 떠나거나, 새 기종이 나와 옛 굴착기 대여료가 떨어지면 흔들려요.

## 처음엔 이렇게 생겼어요

예시 요청이에요. 숫자는 설명하려고 정한 값이에요.

- **나**: AI 스타트업이에요. 모델 학습에 GPU 64장을 4주 동안 쓰고 싶어요.
- **서버**: 서버 한 대에 GPU 8장이 들어간다고 쳐요. 그러면 서버 8대예요.
- **조건**: 64장이 학습하는 동안 계속 결과를 주고받으니, 서버끼리 빠르게 이어져 있어야 해요.

갈 수 있는 곳은 두 종류예요.

| | 하이퍼스케일러 | 네오클라우드 |
|---|---|---|
| 예 | AWS, Microsoft Azure, Google Cloud | CoreWeave, Lambda, Crusoe, Nebius, Together AI |
| 파는 것 | 수많은 클라우드 서비스 중 하나로 GPU | GPU 클러스터가 중심 |
| 계약 | 쓴 만큼 내기, 기간 예약 | 여러 해 약정이 큰 몫, 온디맨드도 있어요 |

네오클라우드 예는 SemiAnalysis가 2025-03-26 GPU 클라우드 평가(ClusterMAX)에서 다룬 회사들 가운데 골랐어요. 같은 평가에서 맨 위 등급(Platinum)은 CoreWeave 한 곳이었어요. 이건 SemiAnalysis의 평가예요.

## 한 칸씩 따라가 봐요

규칙은 이래요. **요청 하나가 두 길로 갔을 때 무엇을 받는지 보고, 이어서 네오클라우드 쪽에서 돈과 GPU가 어떻게 움직이는지 따라가요.**

::: sketch
```json
{"caption": "GPU 64장 요청(예시)이 하이퍼스케일러와 네오클라우드로 갈 때, 그리고 네오클라우드의 돈과 위험", "kind": "frames", "width": 900, "height": 600, "frames": [{"title": "요청", "add": [{"id": "me", "type": "box", "x": 24, "y": 44, "w": 230, "h": 54, "label": "나 (AI 스타트업)", "tone": "red", "fill": "hachure", "size": 20}, {"id": "req", "type": "text", "x": 274, "y": 71, "label": "GPU 64장 · 4주 · 빠른 연결 (예시)", "size": 19}, {"id": "ev", "type": "text", "x": 24, "y": 22, "label": "예시 요청: GPU 64장을 4주 동안", "tone": "red", "size": 18}, {"id": "hyp", "type": "box", "x": 24, "y": 150, "w": 420, "h": 50, "label": "하이퍼스케일러 (범용 클라우드)", "size": 20}, {"id": "neo", "type": "box", "x": 456, "y": 150, "w": 420, "h": 50, "label": "네오클라우드 (GPU 전문)", "size": 20}, {"id": "Ls0", "type": "box", "x": 45, "y": 236, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Ls1", "type": "box", "x": 143, "y": 236, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Ls2", "type": "box", "x": 241, "y": 236, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Ls3", "type": "box", "x": 339, "y": 236, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Ls4", "type": "box", "x": 45, "y": 292, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Ls5", "type": "box", "x": 143, "y": 292, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Ls6", "type": "box", "x": 241, "y": 292, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Ls7", "type": "box", "x": 339, "y": 292, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Rs0", "type": "box", "x": 477, "y": 236, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Rs1", "type": "box", "x": 575, "y": 236, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Rs2", "type": "box", "x": 673, "y": 236, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Rs3", "type": "box", "x": 771, "y": 236, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Rs4", "type": "box", "x": 477, "y": 292, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Rs5", "type": "box", "x": 575, "y": 292, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Rs6", "type": "box", "x": 673, "y": 292, "w": 84, "h": 40, "tone": "gray", "size": 18}, {"id": "Rs7", "type": "box", "x": 771, "y": 292, "w": 84, "h": 40, "tone": "gray", "size": 18}], "note": "예시 요청이에요. GPU **64장**을 4주 동안 쓰고 싶어요. 서버 한 대에 GPU 8장이 든다고 치면 서버 몇 대가 필요할까요?", "guess": {"ask": "서버 한 대에 GPU 8장이면 몇 대가 필요할까요?", "choices": ["4대", "8대", "64대"], "answer": ["8대"]}}, {"title": "하이퍼스케일러 길", "add": [{"id": "me", "type": "box", "x": 24, "y": 44, "w": 230, "h": 54, "label": "나 (AI 스타트업)", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 22, "label": "길 1: 하이퍼스케일러에 가면", "tone": "red", "size": 18}, {"id": "aL", "type": "arrow", "x": 139, "y": 98, "x2": 234, "y2": 150, "tone": "red"}, {"id": "hyp", "type": "box", "x": 24, "y": 150, "w": 420, "h": 50, "label": "하이퍼스케일러 (범용 클라우드)", "tone": "red", "size": 20}, {"id": "Ls0", "type": "box", "x": 45, "y": 236, "w": 84, "h": 40, "label": "VM", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Ls1", "type": "box", "x": 143, "y": 236, "w": 84, "h": 40, "label": "VM", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Ls2", "type": "box", "x": 241, "y": 236, "w": 84, "h": 40, "label": "VM", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Ls3", "type": "box", "x": 339, "y": 236, "w": 84, "h": 40, "label": "VM", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Ls4", "type": "box", "x": 45, "y": 292, "w": 84, "h": 40, "label": "VM", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Ls5", "type": "box", "x": 143, "y": 292, "w": 84, "h": 40, "label": "VM", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Ls6", "type": "box", "x": 241, "y": 292, "w": 84, "h": 40, "label": "VM", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Ls7", "type": "box", "x": 339, "y": 292, "w": 84, "h": 40, "label": "VM", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Lt0", "type": "text", "x": 28, "y": 362, "label": "GPU 인스턴스 8대 (1대 = GPU 8장)", "size": 18}, {"id": "Lt1", "type": "text", "x": 28, "y": 396, "label": "예약 예: AWS Capacity Blocks", "size": 18}, {"id": "Lt2", "type": "text", "x": 28, "y": 430, "label": "  한 블록 최대 64대, 8주 앞까지", "size": 18}, {"id": "Lt3", "type": "text", "x": 28, "y": 464, "label": "  UltraCluster 안에 붙여 배치", "size": 18}, {"id": "Lt4", "type": "text", "x": 28, "y": 498, "label": "DB·저장소 등 다른 서비스도 한곳에", "size": 18}], "note": "하이퍼스케일러에서는 GPU 인스턴스(VM) **8대**를 빌려요. AWS라면 Capacity Blocks로 미리 예약할 수 있어요. 한 블록 최대 64대, 8주 앞까지이고, ==UltraCluster 안에 붙여 빠른 네트워크==로 배치해요. DB나 저장소 같은 다른 서비스도 같은 곳에 있어요."}, {"title": "네오클라우드 길", "add": [{"id": "ev", "type": "text", "x": 24, "y": 22, "label": "길 2: 네오클라우드에 가면", "tone": "red", "size": 18}, {"id": "aL", "type": "arrow", "x": 139, "y": 98, "x2": 234, "y2": 150, "tone": "gray"}, {"id": "aR", "type": "arrow", "x": 254, "y": 86, "x2": 666, "y2": 150, "tone": "red"}, {"id": "hyp", "type": "box", "x": 24, "y": 150, "w": 420, "h": 50, "label": "하이퍼스케일러 (범용 클라우드)", "size": 20}, {"id": "neo", "type": "box", "x": 456, "y": 150, "w": 420, "h": 50, "label": "네오클라우드 (GPU 전문)", "tone": "red", "size": 20}, {"id": "Ls0", "type": "box", "x": 45, "y": 236, "w": 84, "h": 40, "label": "VM", "tone": "gray", "size": 18}, {"id": "Ls1", "type": "box", "x": 143, "y": 236, "w": 84, "h": 40, "label": "VM", "tone": "gray", "size": 18}, {"id": "Ls2", "type": "box", "x": 241, "y": 236, "w": 84, "h": 40, "label": "VM", "tone": "gray", "size": 18}, {"id": "Ls3", "type": "box", "x": 339, "y": 236, "w": 84, "h": 40, "label": "VM", "tone": "gray", "size": 18}, {"id": "Ls4", "type": "box", "x": 45, "y": 292, "w": 84, "h": 40, "label": "VM", "tone": "gray", "size": 18}, {"id": "Ls5", "type": "box", "x": 143, "y": 292, "w": 84, "h": 40, "label": "VM", "tone": "gray", "size": 18}, {"id": "Ls6", "type": "box", "x": 241, "y": 292, "w": 84, "h": 40, "label": "VM", "tone": "gray", "size": 18}, {"id": "Ls7", "type": "box", "x": 339, "y": 292, "w": 84, "h": 40, "label": "VM", "tone": "gray", "size": 18}, {"id": "Rs0", "type": "box", "x": 477, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs1", "type": "box", "x": 575, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs2", "type": "box", "x": 673, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs3", "type": "box", "x": 771, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs4", "type": "box", "x": 477, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs5", "type": "box", "x": 575, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs6", "type": "box", "x": 673, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs7", "type": "box", "x": 771, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "k0h", "type": "line", "x": 561, "y": 256, "x2": 575, "y2": 256, "tone": "blue"}, {"id": "k0v", "type": "line", "x": 519, "y": 276, "x2": 519, "y2": 292, "tone": "blue"}, {"id": "k1h", "type": "line", "x": 659, "y": 256, "x2": 673, "y2": 256, "tone": "blue"}, {"id": "k1v", "type": "line", "x": 617, "y": 276, "x2": 617, "y2": 292, "tone": "blue"}, {"id": "k2h", "type": "line", "x": 757, "y": 256, "x2": 771, "y2": 256, "tone": "blue"}, {"id": "k2v", "type": "line", "x": 715, "y": 276, "x2": 715, "y2": 292, "tone": "blue"}, {"id": "k3v", "type": "line", "x": 813, "y": 276, "x2": 813, "y2": 292, "tone": "blue"}, {"id": "k4h", "type": "line", "x": 561, "y": 312, "x2": 575, "y2": 312, "tone": "blue"}, {"id": "k5h", "type": "line", "x": 659, "y": 312, "x2": 673, "y2": 312, "tone": "blue"}, {"id": "k6h", "type": "line", "x": 757, "y": 312, "x2": 771, "y2": 312, "tone": "blue"}, {"id": "Rt0", "type": "text", "x": 460, "y": 362, "label": "베어메탈 서버 8대 (가상화 층 없음)", "size": 18}, {"id": "Rt1", "type": "text", "x": 460, "y": 396, "label": "InfiniBand · RoCE로 서버끼리 연결", "size": 18}, {"id": "Rt2", "type": "text", "x": 460, "y": 430, "label": "관리형 Slurm · 쿠버네티스", "size": 18}, {"id": "Rt3", "type": "text", "x": 460, "y": 464, "label": "GPU 값 최대 85% 싸다는 분석 (McKinsey)", "size": 18}], "note": "네오클라우드에서는 ==베어메탈 서버 8대==를 InfiniBand나 RoCE로 이은 클러스터를 받아요. Slurm이나 쿠버네티스 관리도 함께 팔아요. McKinsey는 GPU 값을 하이퍼스케일러보다 **최대 85%** 싸게 받는다고 분석해요.", "guess": {"ask": "네오클라우드 매출은 주로 어떤 계약일까요?", "choices": ["쓴 만큼 내는 온디맨드", "여러 해 약정"], "answer": ["여러 해 약정"]}}, {"title": "계약", "remove": ["aL", "Rt0", "Rt1", "Rt2", "Rt3"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 22, "label": "네오클라우드 매출은 주로 약정 계약", "tone": "red", "size": 18}, {"id": "aR", "type": "arrow", "x": 254, "y": 86, "x2": 666, "y2": 150, "tone": "gray"}, {"id": "hyp", "type": "box", "x": 24, "y": 150, "w": 420, "h": 50, "label": "하이퍼스케일러 (범용 클라우드)", "tone": "gray", "size": 20}, {"id": "Lt0", "type": "text", "x": 28, "y": 362, "label": "GPU 인스턴스 8대 (1대 = GPU 8장)", "tone": "gray", "size": 18}, {"id": "Lt1", "type": "text", "x": 28, "y": 396, "label": "예약 예: AWS Capacity Blocks", "tone": "gray", "size": 18}, {"id": "Lt2", "type": "text", "x": 28, "y": 430, "label": "  한 블록 최대 64대, 8주 앞까지", "tone": "gray", "size": 18}, {"id": "Lt3", "type": "text", "x": 28, "y": 464, "label": "  UltraCluster 안에 붙여 배치", "tone": "gray", "size": 18}, {"id": "Lt4", "type": "text", "x": 28, "y": 498, "label": "DB·저장소 등 다른 서비스도 한곳에", "tone": "gray", "size": 18}, {"id": "ctt0", "type": "text", "x": 460, "y": 362, "label": "약정(take-or-pay): 정한 용량을 여러 해,", "size": 18}, {"id": "ctt1", "type": "text", "x": 460, "y": 396, "label": "  안 써도 내요", "size": 18}, {"id": "ctt2", "type": "text", "x": 460, "y": 430, "label": "온디맨드: 쓴 만큼 내요", "size": 18}, {"id": "ctt3", "type": "text", "x": 460, "y": 464, "label": "CoreWeave 2025: 매출 98% 넘게 약정에서", "tone": "red", "size": 18}, {"id": "ctt4", "type": "text", "x": 460, "y": 498, "label": "약정 평균 기간 약 5년", "tone": "red", "size": 18}], "note": "네오클라우드는 돈을 주로 ==여러 해 약정 계약==으로 벌어요. CoreWeave는 2025년 매출 가운데 **98% 넘는 몫**이 약정에서 나왔고, 약정의 가중평균 기간은 약 5년이었어요.", "guess": {"ask": "GPU를 살 큰돈은 주로 어디서 올까요?", "choices": ["계약을 담보로 빚", "광고 수입", "정부 보조금"], "answer": ["계약을 담보로 빚"]}}, {"title": "빚으로 GPU", "remove": ["ctt0", "ctt1", "ctt2", "ctt3", "ctt4"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 22, "label": "그 계약으로 빚을 내 GPU를 사요", "tone": "red", "size": 18}, {"id": "dtt0", "type": "text", "x": 460, "y": 362, "label": "① 고객과 여러 해 약정 계약", "size": 18}, {"id": "dtt1", "type": "text", "x": 460, "y": 396, "label": "② 그 계약을 담보로 빚을 내요", "tone": "red", "size": 18}, {"id": "dtt2", "type": "text", "x": 460, "y": 430, "label": "③ 빌린 돈으로 GPU를 사요", "size": 18}, {"id": "dtt3", "type": "text", "x": 460, "y": 464, "label": "④ 대여료로 이자와 원금을 갚아요", "size": 18}, {"id": "dtt4", "type": "text", "x": 460, "y": 498, "label": "CoreWeave 2025년 말 총부채 216억 달러", "tone": "red", "size": 18}], "note": "약정 계약을 ==담보로 빚을 내== GPU를 사요. CoreWeave는 인프라를 주로 이렇게 마련한다고 밝혔고, 2025년 말 총부채는 **216억 달러**였어요."}, {"title": "위험 ① 쏠림", "remove": ["aR", "dtt0", "dtt1", "dtt2", "dtt3", "dtt4"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 22, "label": "위험 ①: 고객 쏠림", "tone": "red", "size": 18}, {"id": "neo", "type": "box", "x": 456, "y": 150, "w": 420, "h": 50, "label": "네오클라우드 (GPU 전문)", "size": 20}, {"id": "Rs0", "type": "box", "x": 477, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "gray", "size": 18}, {"id": "Rs1", "type": "box", "x": 575, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "gray", "size": 18}, {"id": "Rs2", "type": "box", "x": 673, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "gray", "size": 18}, {"id": "Rs3", "type": "box", "x": 771, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "gray", "size": 18}, {"id": "Rs4", "type": "box", "x": 477, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "gray", "size": 18}, {"id": "Rs5", "type": "box", "x": 575, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "gray", "size": 18}, {"id": "Rs6", "type": "box", "x": 673, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "gray", "size": 18}, {"id": "Rs7", "type": "box", "x": 771, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "gray", "size": 18}, {"id": "k0h", "type": "line", "x": 561, "y": 256, "x2": 575, "y2": 256, "tone": "gray"}, {"id": "k0v", "type": "line", "x": 519, "y": 276, "x2": 519, "y2": 292, "tone": "gray"}, {"id": "k1h", "type": "line", "x": 659, "y": 256, "x2": 673, "y2": 256, "tone": "gray"}, {"id": "k1v", "type": "line", "x": 617, "y": 276, "x2": 617, "y2": 292, "tone": "gray"}, {"id": "k2h", "type": "line", "x": 757, "y": 256, "x2": 771, "y2": 256, "tone": "gray"}, {"id": "k2v", "type": "line", "x": 715, "y": 276, "x2": 715, "y2": 292, "tone": "gray"}, {"id": "k3v", "type": "line", "x": 813, "y": 276, "x2": 813, "y2": 292, "tone": "gray"}, {"id": "k4h", "type": "line", "x": 561, "y": 312, "x2": 575, "y2": 312, "tone": "gray"}, {"id": "k5h", "type": "line", "x": 659, "y": 312, "x2": 673, "y2": 312, "tone": "gray"}, {"id": "k6h", "type": "line", "x": 757, "y": 312, "x2": 771, "y2": 312, "tone": "gray"}, {"id": "ch", "type": "text", "x": 460, "y": 362, "label": "CoreWeave 2025년 매출의 고객 비중", "size": 18}, {"id": "cm", "type": "box", "x": 456, "y": 386, "w": 281, "h": 44, "label": "Microsoft 67%", "tone": "red", "fill": "hachure", "size": 18}, {"id": "cr", "type": "box", "x": 737, "y": 386, "w": 139, "h": 44, "label": "나머지 33%", "tone": "gray", "size": 18}, {"id": "cxt0", "type": "text", "x": 460, "y": 462, "label": "2024 상위 2곳 77% · 2023 상위 3곳 73%", "size": 18}, {"id": "cxt1", "type": "text", "x": 460, "y": 496, "label": "큰 고객 하나가 줄이면 수입이 크게 흔들려요", "size": 18}], "note": "위험 ①: CoreWeave 2025년 매출의 **약 67%**가 Microsoft 한 곳에서 나왔어요. 빚은 그대로인데 큰 고객이 줄이면 수입이 크게 흔들려요.", "guess": {"ask": "새 GPU가 나오면 옛 GPU 대여 값은?", "choices": ["올라요", "그대로예요", "내려요"], "answer": ["내려요"]}}, {"title": "위험 ② 노후화", "remove": ["ch", "cm", "cr", "cxt0", "cxt1"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 22, "label": "위험 ②: GPU가 낡으면 값이 내려요", "tone": "red", "size": 18}, {"id": "ah", "type": "text", "x": 460, "y": 362, "label": "A100 GPU 1시간 대여 값 (McKinsey)", "size": 18}, {"id": "b0", "type": "box", "x": 456, "y": 382, "w": 240, "h": 34, "tone": "gray", "fill": "hachure"}, {"id": "b0t", "type": "text", "x": 704, "y": 399, "label": "2021  3.10달러", "size": 18}, {"id": "b1", "type": "box", "x": 456, "y": 424, "w": 116, "h": 34, "tone": "red", "fill": "hachure"}, {"id": "b1t", "type": "text", "x": 580, "y": 441, "label": "2025  1.50달러", "tone": "red", "size": 18}, {"id": "axt0", "type": "text", "x": 460, "y": 488, "label": "4년 동안 52% 내림", "tone": "red", "size": 18}, {"id": "axt1", "type": "text", "x": 460, "y": 522, "label": "CoreWeave: 장비 값을 6년에 나눠 비용 처리", "size": 18}], "note": "위험 ②: 새 GPU가 나오면 옛 GPU 대여 값이 내려요. McKinsey 그림에서 A100은 **3.10달러 → 1.50달러**(52% 내림)였어요. GPU 한 장으로 6년 동안 벌겠다는 계획이 값이 내리면 흔들려요."}, {"title": "정리", "remove": ["Lt0", "Lt1", "Lt2", "Lt3", "Lt4", "ah", "b0", "b0t", "b1", "b1t", "axt0", "axt1"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 22, "label": "정리: 같은 구조에서 장점과 위험이 함께 나와요", "tone": "blue", "size": 18}, {"id": "aL", "type": "arrow", "x": 139, "y": 98, "x2": 234, "y2": 150, "tone": "gray"}, {"id": "aR", "type": "arrow", "x": 254, "y": 86, "x2": 666, "y2": 150, "tone": "gray"}, {"id": "hyp", "type": "box", "x": 24, "y": 150, "w": 420, "h": 50, "label": "하이퍼스케일러 (범용 클라우드)", "size": 20}, {"id": "neo", "type": "box", "x": 456, "y": 150, "w": 420, "h": 50, "label": "네오클라우드 (GPU 전문)", "tone": "blue", "size": 20}, {"id": "Rs0", "type": "box", "x": 477, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs1", "type": "box", "x": 575, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs2", "type": "box", "x": 673, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs3", "type": "box", "x": 771, "y": 236, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs4", "type": "box", "x": 477, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs5", "type": "box", "x": 575, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs6", "type": "box", "x": 673, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "Rs7", "type": "box", "x": 771, "y": 292, "w": 84, "h": 40, "label": "서버", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "k0h", "type": "line", "x": 561, "y": 256, "x2": 575, "y2": 256, "tone": "blue"}, {"id": "k0v", "type": "line", "x": 519, "y": 276, "x2": 519, "y2": 292, "tone": "blue"}, {"id": "k1h", "type": "line", "x": 659, "y": 256, "x2": 673, "y2": 256, "tone": "blue"}, {"id": "k1v", "type": "line", "x": 617, "y": 276, "x2": 617, "y2": 292, "tone": "blue"}, {"id": "k2h", "type": "line", "x": 757, "y": 256, "x2": 771, "y2": 256, "tone": "blue"}, {"id": "k2v", "type": "line", "x": 715, "y": 276, "x2": 715, "y2": 292, "tone": "blue"}, {"id": "k3v", "type": "line", "x": 813, "y": 276, "x2": 813, "y2": 292, "tone": "blue"}, {"id": "k4h", "type": "line", "x": 561, "y": 312, "x2": 575, "y2": 312, "tone": "blue"}, {"id": "k5h", "type": "line", "x": 659, "y": 312, "x2": 673, "y2": 312, "tone": "blue"}, {"id": "k6h", "type": "line", "x": 757, "y": 312, "x2": 771, "y2": 312, "tone": "blue"}, {"id": "lst0", "type": "text", "x": 28, "y": 362, "label": "수많은 서비스 중 하나로 GPU", "size": 18}, {"id": "lst1", "type": "text", "x": 28, "y": 396, "label": "쓴 만큼 내거나 기간 예약", "size": 18}, {"id": "rst0", "type": "text", "x": 460, "y": 362, "label": "GPU에 집중 · 빠른 연결 · 관리형 스케줄러", "size": 18}, {"id": "rst1", "type": "text", "x": 460, "y": 396, "label": "약정 계약 → 빚 → GPU", "size": 18}, {"id": "rst2", "type": "text", "x": 460, "y": 430, "label": "위험: 고객 쏠림 · 빚 · GPU 값 하락", "size": 18}], "note": "정리하면 네오클라우드는 GPU에 집중해 빠르고 쌀 수 있지만, ==약정 → 빚 → GPU== 구조 때문에 고객 쏠림, 빚, GPU 값 하락에 약해요. 모두 같은 구조에서 나와요."}]}
```
:::

왼쪽은 하이퍼스케일러, 오른쪽은 네오클라우드예요. 작은 상자 하나가 GPU 8장짜리 서버 한 대예요. 빨간 것은 이번 칸에서 생기거나 바뀐 곳이에요. 64장, 4주는 예시이고, 회사 숫자는 각 회사의 공시와 McKinsey 자료에서 왔어요.

## 왜 이렇게 돼요?

1. AI 작업은 GPU만 있다고 되지 않아요. CoreWeave 연차보고서는 "학습과 추론 모두 고밀도 계산, 고급 네트워크, 최적화된 저장소, 복잡한 분산 시스템을 다루는 소프트웨어가 필요하다"고 써요. 그래서 네오클라우드는 서버끼리 잇는 네트워크와 Slurm·쿠버네티스 관리를 함께 팔아요.
2. GPU가 귀할 때는 먼저 확보해서 빨리 내주는 쪽이 손님을 얻어요. McKinsey는 네오클라우드가 유연한 계약, 빠른 제공, 특화된 구성을 내세우고, GPU 값을 하이퍼스케일러보다 최대 85% 싸게 받는다고 분석해요.
3. GPU를 사려면 큰돈이 먼저 나가요. 그래서 여러 해 약정을 먼저 받고, 그 계약을 담보로 빚을 내 GPU를 사요. CoreWeave는 인프라를 주로 "take-or-pay 고객 계약이 뒷받침하는 자산 단위 빚"으로 마련한다고 밝혀요. Nebius도 2025-09-08 Microsoft와의 계약을 발표하며 "계약을 담보로 한 빚"을 곧 내겠다고 했어요.
4. 그러면 수입은 몇몇 계약 고객에게, 비용은 GPU 값과 이자에 묶여요. 고객이 적을수록 한 고객의 결정이 회사 전체를 흔들고, GPU 값이 내리면 같은 빚을 더 적은 수입으로 갚아야 해요.

::: why
GPU를 먼저 사야 돈을 벌 수 있는데 그 돈은 계약을 담보로 빌려요. 그래서 "빠르고 싼 GPU"라는 장점과 "고객 쏠림, 빚, GPU 노후화"라는 위험이 같은 구조에서 함께 나와요.
:::

## 이 설명이 깔고 있는 가정

위 설명은 몇 가지 가정 위에 서 있어요. 자료가 맞다고 하는 것도, 아니라고 하는 것도 있어요.

::: assume
**가정 1: GPU 수요가 공급보다 계속 커요.** CoreWeave 매출은 2023년 2억 2,900만 달러, 2024년 19억 달러, 2025년 51억 달러였고, 2025년 말 아직 이행하지 않은 계약 의무(RPO)가 607억 달러였어요(연차보고서). 수요가 컸다는 근거예요. 반대 근거도 있어요. SemiAnalysis(2025-03-26)는 Hopper급 GPU 대여가 "빌리는 쪽이 유리한 시장(buyers' market)"이 됐다고 봤어요. H100·H200이 여러 GPU 클라우드에 널리 풀려 1~3년 계약을 잘 맺지 않고, 중장기로 값이 계속 내린다고 썼어요.

**가정 2: 고객이 여러 해 약정을 받아들여요.** CoreWeave는 2025년 매출 가운데 98% 넘는 몫이 약정 계약에서 나왔고, 약정의 가중평균 기간은 약 5년이에요. 하지만 같은 보고서가 고객이 앞으로도 take-or-pay를 받아들인다는 보장은 없다고 위험 요인에 적어요.

**가정 3: GPU가 6년 동안 돈을 벌어요.** CoreWeave는 기술 장비를 6년에 나눠 감가상각해요(2023년에 5년에서 6년으로 바꿨어요). 보고서 스스로 이 추정이 맞는다는 보장은 없다고 써요. McKinsey가 실은 그림에서 A100 GPU의 시간당 대여 값은 2021년 3.10달러에서 2025년 1.50달러로 52% 내렸어요.

**다른 설명: 경쟁자이자 고객이에요.** 네오클라우드를 하이퍼스케일러의 경쟁자로만 보면 놓치는 게 있어요. CoreWeave 2025년 매출의 약 67%가 Microsoft에서 나왔고, 연차보고서는 범용 클라우드 경쟁자 여럿이 "현재 고객"이라고 적어요. Nebius도 Microsoft에 GPU 용량을 대는 계약을 발표했어요. 그래서 네오클라우드가 하이퍼스케일러의 모자란 용량을 채워 주는 구조라고 볼 수도 있어요. 이건 공시를 읽고 내린 해석이에요.
:::

## 이럴 땐 조심해요

- **고객 쏠림**: CoreWeave는 2025년 매출의 약 67%를 Microsoft 한 곳에서 얻었어요. 2024년엔 상위 두 고객이 약 77%, 2023년엔 상위 세 고객이 약 73%였어요. 2025년 9월 OpenAI(2031년 5월까지 최대 약 65억 달러)와 Meta(2031년 12월까지 최대 약 142억 달러)가 약정을 맺었지만, 회사도 "소수 고객 쏠림이 이어질 것 같다"고 적어요. McKinsey도 공개 자료상 일부 회사는 매출의 절반 넘게를 한두 고객에게서 얻는다고 짚어요.
- **빚**: CoreWeave의 총부채는 2025년 말 216억 달러였어요. 이자는 GPU가 놀아도 나가요.
- **GPU 노후화**: 새 세대 GPU가 나오면 옛 GPU의 시간당 값이 내려가요. CoreWeave는 낡은 부품을 새 기술로 바꾸려면 부품의 쓸모 기간을 추정해야 하는데, 그 추정이 틀릴 수 있다고 위험 요인에 적어요.
- **쓰는 쪽의 함정**: 약정은 안 써도 내요. 4주만 필요한데 여러 해 약정을 맺으면 남는 시간도 돈이에요. SemiAnalysis는 기업 고객이 대부분 하이퍼스케일러에서 빌린다고 썼어요. 보안을 제대로 갖췄다고 믿기 때문이래요.

가동률과 값이 이익을 얼마나 흔드는지 작은 계산으로 봐요. **숫자는 모두 설명용 예시예요.** GPU 1장(서버 몫 포함) 3만 달러, 6년 감가상각, 전기·건물·인력 비용 GPU 1시간당 0.5달러, 산 값 전부를 연 10%로 빌렸다고 쳤어요.

```python
HOURS = 24 * 365                                   # 1년 = 8,760시간

def one_year(gpus, price, use, gpu_cost=30_000, life=6, run_cost=0.5, rate=0.10):
    """GPU 클러스터 1년 손익. 숫자는 모두 예시예요(단위: 달러)."""
    sales = gpus * HOURS * price * use             # 빌려준 시간만 돈이 돼요
    wear = gpus * gpu_cost / life                  # 산 값을 6년에 나눠 비용으로(감가상각)
    run = gpus * HOURS * run_cost                  # 전기·건물·사람: 놀아도 들어요
    interest = gpus * gpu_cost * rate              # 산 값을 모두 빌렸다고 쳐요
    cost = wear + run + interest
    return sales - cost, cost / (gpus * HOURS * price)   # (이익, 손익분기 가동률)

for price in (2.0, 1.5):
    for use in (0.9, 0.7):
        profit, even = one_year(64, price, use)
        print(f"GPU 1장 1시간 {price:.2f}달러 · 가동률 {use:.0%} → 1년 이익 {profit:+,.0f}달러 · 손익분기 가동률 {even:.0%}")
```

실행 결과

```text
GPU 1장 1시간 2.00달러 · 가동률 90% → 1년 이익 +216,832달러 · 손익분기 가동률 71%
GPU 1장 1시간 2.00달러 · 가동률 70% → 1년 이익 -7,424달러 · 손익분기 가동률 71%
GPU 1장 1시간 1.50달러 · 가동률 90% → 1년 이익 -35,456달러 · 손익분기 가동률 94%
GPU 1장 1시간 1.50달러 · 가동률 70% → 1년 이익 -203,648달러 · 손익분기 가동률 94%
```

비용 대부분(감가상각, 운영비, 이자)은 GPU가 놀아도 나가요. 그래서 시간당 값이 25% 내리면 손익분기 가동률이 71%에서 94%로 뛰어요. McKinsey도 대여 값이 조금 내리거나 가동률이 80% 아래로 내려가면 수익이 멈춘다고 분석해요. 다만 위 숫자는 우리가 정한 예시라서 McKinsey의 계산과 같은 값은 아니에요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**하이퍼스케일러 (Hyperscaler)**

GPU는 수많은 서비스 가운데 하나예요. 데이터베이스, 저장소, 보안 도구를 한 계정에서 함께 써요. GPU도 예약할 수 있어요. 예를 들어 AWS의 Capacity Blocks는 GPU 인스턴스를 최대 8주 앞까지, 한 블록에 최대 64대까지 예약하게 해요.
:::
::: col
**네오클라우드 (Neocloud)**

GPU 클러스터가 중심이에요. 베어메탈 서버, InfiniBand·RoCE 연결, 관리형 Slurm·쿠버네티스를 묶어 팔아요. 여러 해 약정이 매출의 큰 몫이고, 그 계약을 담보로 빚을 내 GPU를 사요.
:::
::::

GPU를 직접 사서 자기 데이터 센터에 두는 길도 있어요. 그러면 대여료는 없지만 GPU 값, 전기, 냉각, 운영 인력을 모두 떠안아요. 네오클라우드는 바로 그 짐을 대신 지고 시간 단위로 나눠 파는 회사예요.

McKinsey는 앞으로의 길로 세 가지를 꼽아요. 주권 컴퓨팅(sovereign compute, 한 나라의 관할 안에 두는 계산 자원)처럼 하이퍼스케일러가 덜 강한 좁은 시장에서 자리 잡기, 큰 기업 대신 AI 스타트업을 핵심 고객으로 삼아 함께 크기, 그리고 하이퍼스케일러·통신사·국가 쪽 매수자에게 합쳐지는 정리예요.

::: fold
**JavaScript를 안다면**

웹 앱을 Vercel이나 Netlify 같은 배포 전문 플랫폼에 올려 봤다면 "범용 클라우드 대신 한 가지 일에 맞춘 곳"이라는 느낌은 비슷해요. 다른 점은 돈의 구조예요. 네오클라우드는 GPU 서버와 데이터 센터를 직접 사서 운영해요. CoreWeave는 2025년 말 데이터 센터 43곳을 운영했어요. 그래서 장비 값과 빚을 회사가 짊어져요.
:::

## 스스로 확인해 봐요

::: check
네오클라우드와 하이퍼스케일러의 차이를 친구에게 세 문장으로 설명해 보세요.

예: "하이퍼스케일러는 수많은 서비스를 파는 큰 클라우드이고 GPU는 그중 하나예요. 네오클라우드는 GPU 클러스터를 빌려주는 데 집중해서 빠른 연결과 학습용 관리 도구를 묶어 팔아요. 대신 여러 해 계약을 담보로 빚을 내 GPU를 사서, 큰 고객이나 GPU 값에 크게 흔들려요."
:::

::: check
위 계산에서 시간당 값이 2.00달러에서 1.75달러로 내리면 손익분기 가동률은 얼마쯤일까요? 먼저 짐작하고, 코드의 값(`price`)을 바꿔 확인해요.

약 81%예요. 고정비가 1년에 792,320달러인데, 가동률 100%일 때 매출이 64 × 8,760 × 1.75 = 981,120달러라서 792,320 ÷ 981,120 ≈ 0.81이에요.
:::

::: check
CoreWeave의 고객 쏠림(Microsoft 약 67%)이 왜 빚과 함께 있을 때 더 위험한지 내 말로 설명해 보세요.

빚은 고객 계약을 담보로 냈고, 이자와 원금은 정해진 날에 나가요. 큰 고객 하나가 계약을 줄이거나 끝내면 수입은 크게 줄지만 빚은 그대로라서, 갚을 돈이 모자랄 수 있어요.
:::
