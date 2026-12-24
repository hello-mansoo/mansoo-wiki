---
{
  "title": "비동기 작업과 진행 조회",
  "titleEn": "Background Jobs and Progress Polling",
  "summary": "오래 걸리는 일은 작업 번호만 먼저 주고, 뒤에서 워커가 하는 동안 진행을 물어봐요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["async","task-queue","polling","http","security"],
  "links": [
    {"to":"cs/http","kind":"builds_on","reason":"HTTP 상태 코드 202 Accepted와 Location·Retry-After 헤더가 '접수했어요, 여기서 진행을 물어보세요'라는 약속이라서, HTTP 요청과 응답을 알아야 비동기 작업의 접수와 진행 조회가 읽혀요."},
    {"to":"algorithms/queue-deque","kind":"builds_on","reason":"작업 큐도 먼저 들어온 메시지를 먼저 꺼내는 줄이라서, 큐가 어떻게 넣고 꺼내는지 알면 브로커와 워커 사이에서 작업이 어떤 순서로 처리되는지 보여요."},
    {"to":"cs/process-thread","kind":"builds_on","reason":"워커는 API 서버와 따로 도는 프로세스라서, 프로세스와 스레드를 알면 오래 걸리는 작업을 요청 처리에서 떼어 내 다른 프로세스에 맡기는 이유가 보여요."},
    {"to":"cs/idempotency-webhook","kind":"related","reason":"작업 큐는 워커가 죽거나 재시도할 때 같은 작업을 다시 보내고 웹훅은 진행 조회 대신 완료를 알려 주는 방법이라서, 멱등성·재시도·웹훅을 알면 비동기 작업을 두 번 돌아도 안전하게 만들 수 있어요."},
    {"to":"cs/access-refresh-token","kind":"related","reason":"액세스 토큰은 짧게 살다 만료되는 비밀이라서, 토큰을 작업 인자로 넣으면 브로커에 저장될 뿐 아니라 작업이 실제로 돌 때 이미 만료돼 있을 수도 있어요."},
    {"to":"cs/gateway-proxy-bff-sdk","kind":"related","reason":"테스트 작업을 받아 돌리는 API 서버를 게이트웨이와 구분하는 예시가 같은 서버의 비동기 작업 설계로 이어져서, 두 페이지를 함께 보면 서버 하나를 역할별로 설명할 수 있어요."}
  ],
  "sources": [
    {"title":"RFC 9110 HTTP Semantics — §10.2.2 Location, §10.2.3 Retry-After, §15.3.3 202 Accepted","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"Asynchronous Request-Reply pattern (updated 2026-11-19)","url":"https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply","publisher":"Microsoft Learn","kind":"official","accessed":"2026-12-22"},
    {"title":"Introduction to Celery — What's a Task Queue? (Celery 5.7)","url":"https://docs.celeryq.dev/en/stable/getting-started/introduction.html","publisher":"Celery Project","kind":"official","accessed":"2026-12-22"},
    {"title":"Celery user guide: Tasks — acks_late, Hiding sensitive information in arguments, Retrying, States, Result Backends, Database transactions (Celery 5.7)","url":"https://docs.celeryq.dev/en/stable/userguide/tasks.html","publisher":"Celery Project","kind":"official","accessed":"2026-12-22"},
    {"title":"Celery configuration: task_serializer, result_expires, result_extended, task_acks_late (Celery 5.7)","url":"https://docs.celeryq.dev/en/stable/userguide/configuration.html","publisher":"Celery Project","kind":"official","accessed":"2026-12-22"},
    {"title":"Celery user guide: Security — Broker, Serializers (Celery 5.7)","url":"https://docs.celeryq.dev/en/stable/userguide/security.html","publisher":"Celery Project","kind":"official","accessed":"2026-12-22"},
    {"title":"RQ documentation: Jobs (statuses, Job.fetch, result_ttl, failure_ttl)","url":"https://python-rq.org/docs/jobs/","publisher":"RQ","kind":"official","accessed":"2026-12-22"},
    {"title":"BullMQ guide: Architecture (job states), Workers (progress), Retrying failing jobs","url":"https://docs.bullmq.io/guide/architecture","publisher":"BullMQ","kind":"official","accessed":"2026-12-22"},
    {"title":"Module ngx_http_proxy_module — proxy_read_timeout","url":"https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_read_timeout","publisher":"nginx.org","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

테스트 300개를 돌리는 데 10분이 걸려요. 버튼을 누른 사람에게 10분 동안 "잠깐만요"를 띄워 두고 연결을 붙들고 있어도 될까요?

잘 안 돼요. 요청과 서버 사이에 선 중간 서버가 조용한 연결을 끊거든요. 예를 들어 NGINX는 뒤 서버에서 응답을 읽을 때 기본 60초(`proxy_read_timeout`) 동안 아무것도 오지 않으면 연결을 닫아요. 클라이언트에도 저마다 시간 초과가 있고, 사용자는 탭을 닫기도 해요. 끊긴 뒤 다시 보내면 10분짜리 일이 두 번 시작될 수도 있어요.

그래서 일을 둘로 나눠요. **접수는 바로 하고 작업 번호를 돌려줘요. 일은 다른 곳에서 하고, 클라이언트는 그 번호로 진행을 물어봐요.** 이 페이지는 그 흐름과 함께, 작업에 무엇을 실어 보내면 안 되는지도 다뤄요.

## 이름부터 알고 가요

- **동기 처리(synchronous processing)**: 요청이 들어온 연결 안에서 일을 끝내고 답하는 방식이에요.
- **비동기 작업(asynchronous job, background job)**: 요청은 접수만 하고, 일은 나중에 다른 곳에서 하는 방식이에요.
- **작업 큐(task queue)**: 일을 여러 스레드나 기계에 나눠 주는 장치예요. Celery 문서에 따르면 큐에 들어가는 일 단위를 작업(task)이라 하고, 전담 워커 프로세스가 큐를 계속 지켜보다 새 일을 가져가요.
- **브로커(broker)**: 보내는 쪽과 워커 사이에서 메시지를 맡아 두고 전해 주는 서버예요. RabbitMQ, Redis가 대표적이에요. 작업을 시작하려면 클라이언트가 큐에 메시지를 넣고, 브로커가 그 메시지를 워커에게 전해요.
- **워커(worker)**: 큐에서 작업을 꺼내 실제로 돌리는 프로세스예요.
- **결과 저장소(result backend)**: 작업의 상태와 결과를 적어 두는 곳이에요. 상태를 추적하거나 반환값이 필요하면 어딘가에 저장해야 나중에 꺼내 볼 수 있어요.
- **작업 번호(job ID)**: 작업마다 붙는 이름표예요. 진행을 물을 때 이 번호를 대요.
- **202 Accepted**: "처리하려고 받았지만 아직 끝나지 않았다"는 HTTP 상태 코드예요(RFC 9110 §15.3.3). 규격은 이 응답을 일부러 "확답하지 않는(noncommittal)" 응답이라고 부르고, 연결을 끝까지 붙들지 않고도 일을 맡길 수 있게 하려는 것이라고 설명해요. 응답 본문은 지금 상태를 알려 주고, 상태를 볼 곳(status monitor)을 가리키거나 담아야 한다고 해요.
- **진행 조회(polling)와 상태 엔드포인트(status endpoint)**: 클라이언트가 정해진 간격으로 "다 됐어요?"를 묻는 것이 폴링이고, 그 질문을 받는 주소가 상태 엔드포인트예요.
- **`Location` 헤더와 `Retry-After` 헤더**: RFC 9110은 앞의 것을 201 응답과 3xx 응답에서, 뒤의 것을 503 응답과 3xx 응답에서 쓰는 뜻으로 정해요. 202 응답에 상태 주소와 다음 조회까지 기다릴 초를 실어 보내는 건 Azure 패턴 문서 같은 곳이 권하는 관례예요.
- **웹훅(webhook)과 SSE(Server-Sent Events)**: 클라이언트가 묻는 대신 서버가 먼저 알려 주는 방법이에요. 웹훅은 끝났을 때 상대 서버의 주소로 요청을 보내고, SSE는 서버에서 브라우저로 한 방향 소식을 계속 흘려보내요.

대표 도구로는 Python의 Celery와 RQ(Redis Queue), Node.js의 BullMQ가 있어요. 셋 다 브로커(주로 Redis)에 작업을 넣고 워커가 꺼내 돌리는 같은 모양이에요.

비유하면 **세탁소**예요. 옷을 맡기면 번호표(작업 번호)를 받고 바로 나와요. 맡긴 바구니는 선반(브로커)에 줄지어 놓이고, 뒤쪽 작업실의 직원(워커)이 하나씩 꺼내 빨아요. 카운터 장부(작업 기록)에는 번호마다 "세탁 중", "다림질 중"이 적혀요. 손님은 전화로 "다 됐어요?"를 물을 수도 있고(폴링), 문자로 연락을 받을 수도 있어요(웹훅). 그런데 주머니에 집 열쇠를 넣은 채 맡기면, 열쇠도 바구니째 선반에 올라가요. 이 마지막 문장이 이 페이지의 보안 포인트예요.

## 처음엔 이렇게 생겼어요

테스트 서비스가 있어요. 클라이언트(테스트 도구)가 사용자(**mina**)를 대신해 `POST /runs` 요청을 보내면 테스트 세 개를 돌려요.

| 무엇 | 처음 값 |
|---|---|
| 브로커 속 줄 | 비어 있어요 |
| 작업 기록 | 아무것도 없어요 |
| 워커 | 쉬고 있어요 |
| 금고(자격 증명 저장소) | 사용자(mina)의 토큰 `tok-mina-123` (가짜 값) |
| 할 일 | 테스트 t1, t2, t3. 그중 두 번째(t2)는 처음 한 번 일시 오류가 나도록 정해 뒀어요 |
| 클라이언트 | 응답의 `Retry-After` 헤더대로 1초마다 진행을 물어요 |

진짜 스레드 대신, 1초마다 워커가 한 걸음 일하고 클라이언트가 한 번 묻는 것으로 흉내 내요. 그래서 매번 같은 결과가 나와요.

## 한 칸씩 따라가 봐요

규칙은 이래요.

1. API 서버는 작업 기록을 만들고, 메시지를 줄에 세우고, **바로** 202 응답으로 답해요. 메시지에는 작업 번호와 사용자 이름만 넣어요.
2. 워커는 손이 비면 줄 맨 앞 메시지를 꺼내고, **그때** 금고에서 자격 증명을 꺼내요.
3. 워커는 1초에 테스트 하나를 해요. 일시 오류가 나면 같은 메시지를 다시 줄에 세우고, 다시 꺼냈을 때는 끝난 테스트를 건너뛰어요.

::: sketch
```json
{"caption": "202로 접수하고, 워커가 한 칸씩 일하는 동안 1초마다 진행을 물어요. 토큰을 인자로 넣으면 브로커에 남아요", "kind": "frames", "width": 900, "height": 510, "frames": [{"title": "처음", "add": [{"id": "client", "type": "box", "x": 20, "y": 30, "w": 180, "h": 56, "label": "클라이언트", "size": 19}, {"id": "api", "type": "box", "x": 340, "y": 30, "w": 200, "h": 56, "label": "API 서버", "size": 19}, {"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "워커: 쉬어요", "size": 19}, {"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "금고: mina의 토큰", "size": 19}, {"id": "record", "type": "box", "x": 330, "y": 100, "w": 264, "h": 190}, {"id": "rec_t", "type": "text", "x": 344, "y": 124, "label": "작업 기록", "size": 19}, {"id": "log_t", "type": "text", "x": 20, "y": 116, "label": "클라이언트가 받은 답", "size": 18}, {"id": "q_t", "type": "text", "x": 20, "y": 336, "label": "브로커 속 줄 (큐)", "size": 18}, {"id": "queue", "type": "box", "x": 20, "y": 352, "w": 860, "h": 56}, {"id": "rec0", "type": "text", "x": 344, "y": 164, "label": "(아직 없음)", "size": 18}, {"id": "q0", "type": "text", "x": 34, "y": 380, "label": "(비어 있음)", "size": 18}], "note": "클라이언트가 사용자(mina)를 대신해 테스트 3개(t1, t2, t3)를 맡기려고 해요. 줄은 비어 있고, 워커는 쉬고 있고, mina의 토큰은 ==금고==에만 있어요.", "guess": {"ask": "API 서버는 언제 답할까요?", "choices": ["테스트가 다 끝난 뒤", "바로, 작업 번호만"], "answer": ["바로, 작업 번호만"]}}, {"title": "t=0 접수", "add": [{"id": "api", "type": "box", "x": 340, "y": 30, "w": 200, "h": 56, "label": "API 서버", "size": 19, "tone": "red"}, {"id": "call", "type": "arrow", "x": 200, "y": 58, "x2": 340, "y2": 58, "label": "POST /runs", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 상태: queued", "size": 18, "tone": "red"}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "진행: 0/3", "size": 18, "tone": "red"}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "끝난 테스트: 없음", "size": 18, "tone": "red"}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "시도 횟수: 0", "size": 18, "tone": "red"}, {"id": "p0", "type": "text", "x": 20, "y": 146, "label": "t=0 → 202 /runs/job-1", "size": 18, "tone": "red"}, {"id": "q0", "type": "box", "x": 32, "y": 360, "w": 412, "h": 40, "label": "{\"job\": \"job-1\", \"user\": \"mina\"}", "size": 18, "tone": "red", "fill": "hachure"}], "note": "API 서버가 작업 기록(**job-1**, queued)을 만들고 메시지(`{\"job\": \"job-1\", \"user\": \"mina\"}`)를 줄에 세운 뒤 ==바로== **202** 응답으로 답해요. Location 헤더는 진행을 물을 주소, Retry-After 헤더는 1초예요. 메시지에는 토큰 대신 사용자 이름만 들어 있어요.", "guess": {"ask": "1초 뒤 진행을 물으면 응답 코드는?", "choices": ["200", "202", "404"], "answer": ["200"]}}, {"title": "t=1 꺼냄", "add": [{"id": "api", "type": "box", "x": 340, "y": 30, "w": 200, "h": 56, "label": "API 서버", "size": 19}, {"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "워커: job-1 쥠", "size": 19, "tone": "red"}, {"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "금고: mina의 토큰", "size": 19, "tone": "red"}, {"id": "call", "type": "arrow", "x": 200, "y": 58, "x2": 340, "y2": 58, "label": "GET 조회", "size": 18, "tone": "red"}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "1번째 시도", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 상태: started", "size": 18, "tone": "red"}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "진행: 0/3", "size": 18}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "끝난 테스트: 없음", "size": 18}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "시도 횟수: 1", "size": 18, "tone": "red"}, {"id": "p0", "type": "text", "x": 20, "y": 146, "label": "t=0 → 202 /runs/job-1", "size": 18}, {"id": "p1", "type": "text", "x": 20, "y": 172, "label": "t=1 → 200 started 0/3", "size": 18, "tone": "red"}, {"id": "q0", "type": "text", "x": 34, "y": 380, "label": "(비어 있음)", "size": 18}], "note": "워커가 줄에서 메시지를 꺼내요(**1번째 시도**). 토큰은 ==지금 금고에서== 꺼내요. 클라이언트가 물으니 **200** 응답과 함께 `started 0/3` 상태를 돌려줘요. 일이 안 끝났어도 조회 자체는 성공이라 상태 코드는 200 그대로예요."}, {"title": "t=2 t1", "add": [{"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "금고: mina의 토큰", "size": 19}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "t1 통과", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 상태: started", "size": 18}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "진행: 1/3", "size": 18, "tone": "red"}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "끝난 테스트: t1", "size": 18, "tone": "red"}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "시도 횟수: 1", "size": 18}, {"id": "p1", "type": "text", "x": 20, "y": 172, "label": "t=1 → 200 started 0/3", "size": 18}, {"id": "p2", "type": "text", "x": 20, "y": 198, "label": "t=2 → 200 started 1/3", "size": 18, "tone": "red"}], "note": "워커가 첫 테스트(t1)를 끝냈어요. 진행은 **1/3** 상태예요."}, {"title": "t=3 일시 오류", "add": [{"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "워커: 쉬어요", "size": 19, "tone": "red"}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "t2 일시 오류 → 다시 줄 섬", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 상태: retry", "size": 18, "tone": "red"}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "진행: 1/3", "size": 18}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "끝난 테스트: t1", "size": 18}, {"id": "p2", "type": "text", "x": 20, "y": 198, "label": "t=2 → 200 started 1/3", "size": 18}, {"id": "p3", "type": "text", "x": 20, "y": 224, "label": "t=3 → 200 retry 1/3", "size": 18, "tone": "red"}, {"id": "q0", "type": "box", "x": 32, "y": 360, "w": 412, "h": 40, "label": "{\"job\": \"job-1\", \"user\": \"mina\"}", "size": 18, "tone": "red", "fill": "hachure"}], "note": "두 번째 테스트(t2)에서 일시 오류가 났어요. 워커는 ==같은 메시지==를 같은 작업 번호로 다시 줄에 세우고 손을 비워요. 상태는 **retry** 값이에요.", "guess": {"ask": "다시 꺼낸 워커는 첫 테스트(t1)를 또 돌릴까요?", "choices": ["또 돌려요", "건너뛰어요"], "answer": ["건너뛰어요"]}}, {"title": "t=4 다시 꺼냄", "add": [{"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "워커: job-1 쥠", "size": 19, "tone": "red"}, {"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "금고: mina의 토큰", "size": 19, "tone": "red"}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "2번째 시도, t1 건너뜀", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 상태: started", "size": 18, "tone": "red"}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "시도 횟수: 2", "size": 18, "tone": "red"}, {"id": "p3", "type": "text", "x": 20, "y": 224, "label": "t=3 → 200 retry 1/3", "size": 18}, {"id": "p4", "type": "text", "x": 20, "y": 250, "label": "t=4 → 200 started 1/3", "size": 18, "tone": "red"}, {"id": "q0", "type": "text", "x": 34, "y": 380, "label": "(비어 있음)", "size": 18}], "note": "워커가 같은 메시지를 다시 꺼내요(**2번째 시도**). 작업 기록에 첫 테스트(t1)가 끝났다고 적혀 있으니 ==건너뛰어요==. 토큰도 다시 금고에서 꺼내요."}, {"title": "t=5 t2", "add": [{"id": "vault", "type": "box", "x": 604, "y": 136, "w": 276, "h": 44, "label": "금고: mina의 토큰", "size": 19}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "t2 통과", "size": 18, "tone": "red"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 상태: started", "size": 18}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "진행: 2/3", "size": 18, "tone": "red"}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "끝난 테스트: t1·t2", "size": 18, "tone": "red"}, {"id": "rec3", "type": "text", "x": 344, "y": 256, "label": "시도 횟수: 2", "size": 18}, {"id": "p4", "type": "text", "x": 20, "y": 250, "label": "t=4 → 200 started 1/3", "size": 18}, {"id": "p5", "type": "text", "x": 20, "y": 276, "label": "t=5 → 200 started 2/3", "size": 18, "tone": "red"}], "note": "두 번째 테스트(t2)가 통과했어요. 진행은 **2/3** 상태예요."}, {"title": "t=6 끝", "add": [{"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "워커: 쉬어요", "size": 19, "tone": "red"}, {"id": "call", "type": "arrow", "x": 200, "y": 58, "x2": 340, "y2": 58, "label": "GET 조회", "size": 18, "tone": "blue"}, {"id": "did", "type": "text", "x": 604, "y": 112, "label": "t3 통과", "size": 18, "tone": "blue"}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 상태: success", "size": 18, "tone": "blue"}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "진행: 3/3", "size": 18, "tone": "blue"}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "끝난 테스트: t1·t2·t3", "size": 18, "tone": "blue"}, {"id": "p5", "type": "text", "x": 20, "y": 276, "label": "t=5 → 200 started 2/3", "size": 18}, {"id": "p6", "type": "text", "x": 20, "y": 302, "label": "t=6 → 200 success 3/3", "size": 18, "tone": "blue"}], "note": "마지막 테스트(t3)까지 통과해서 상태가 ==success 3/3== 값이 됐어요. 클라이언트는 끝난 걸 보고 묻기를 멈춰요. 시도는 2번이었지만 테스트는 한 번씩만 돌았어요.", "guess": {"ask": "토큰을 작업 인자로 넣고 로그에서만 가리면, 브로커 속 메시지는?", "choices": ["같이 가려져요", "그대로 남아요"], "answer": ["그대로 남아요"]}}, {"title": "하면 안 되는 것", "remove": ["call", "did"], "add": [{"id": "worker", "type": "box", "x": 604, "y": 30, "w": 276, "h": 56, "label": "워커: 쉬어요", "size": 19}, {"id": "rec0", "type": "text", "x": 344, "y": 160, "label": "job-1 상태: success", "size": 18}, {"id": "rec1", "type": "text", "x": 344, "y": 192, "label": "진행: 3/3", "size": 18}, {"id": "rec2", "type": "text", "x": 344, "y": 224, "label": "끝난 테스트: t1·t2·t3", "size": 18}, {"id": "p6", "type": "text", "x": 20, "y": 302, "label": "t=6 → 200 success 3/3", "size": 18}, {"id": "q0", "type": "box", "x": 32, "y": 360, "w": 712, "h": 40, "label": "{\"job\": \"job-2\", \"user\": \"mina\", \"token\": \"tok-mina-123\"}", "size": 18, "tone": "red", "fill": "hachure"}, {"id": "s_log", "type": "text", "x": 20, "y": 448, "label": "로그(가림): {\"job\": \"job-2\", \"user\": \"mina\", \"token\": \"***\"}", "size": 18}, {"id": "s_q", "type": "text", "x": 20, "y": 480, "label": "브로커 속 메시지에는 토큰이 그대로예요", "size": 18, "tone": "red"}], "note": "이번엔 일부러 잘못해 봐요. 토큰을 인자로 넣으면 메시지째 브로커에 저장돼요. 로그는 `***`로 가렸지만 ==브로커 속 메시지에는 토큰이 그대로== 있어요. Celery 문서도 브로커에서 메시지를 읽을 수 있는 사람은 민감한 정보에 접근할 수 있다고 경고해요."}]}
```
:::

위 줄은 클라이언트, API 서버, 워커예요. 왼쪽 글은 클라이언트가 받은 답, 가운데 상자는 작업 기록, 아래 띠는 브로커 속 줄이에요. 빨간색이 이번 칸에 바뀐 곳이에요.

그림과 같은 일을 코드로 돌려요.

```python
import json
from collections import deque

broker = deque()                    # 브로커 속 줄: 메시지가 JSON 글자로 저장돼요
jobs = {}                           # 작업 기록: 작업 번호 → 상태와 진행
VAULT = {"mina": "tok-mina-123"}    # 자격 증명 금고 (가짜 토큰)
TESTS = ["t1", "t2", "t3"]
FLAKY = {"t2"}                      # t2는 처음 한 번 일시 오류가 나요
hand = {"job": None, "msg": None}   # 워커가 지금 쥔 작업

def post_runs(user):                # API 서버: 접수만 하고 바로 답해요
    job_id = f"job-{len(jobs) + 1}"
    jobs[job_id] = {"state": "queued", "done": [], "tries": 0}
    broker.append(json.dumps({"job": job_id, "user": user}))   # 토큰 말고 사용자 이름만
    return 202, {"Location": f"/runs/{job_id}", "Retry-After": "1"}

def get_run(job_id):                # 진행 조회 엔드포인트
    job = jobs.get(job_id)
    if job is None:
        return 404, "그런 작업이 없어요"
    return 200, f"{job['state']} {len(job['done'])}/{len(TESTS)}"

def worker_step():                  # 워커가 한 칸만 일해요
    if hand["job"] is None:         # 손이 비었으면 줄에서 하나 꺼내요
        if not broker:
            return "쉬어요"
        hand["msg"] = broker.popleft()
        msg = json.loads(hand["msg"])
        job = jobs[msg["job"]]
        job["state"], job["tries"] = "started", job["tries"] + 1
        hand["job"], hand["token"] = msg["job"], VAULT[msg["user"]]   # 토큰은 지금 꺼내요
        skip = f", {'·'.join(job['done'])} 건너뜀" if job["done"] else ""
        return f"{msg['job']} 꺼냄({job['tries']}번째 시도){skip}, 금고에서 토큰 꺼냄"
    job = jobs[hand["job"]]
    test = next(t for t in TESTS if t not in job["done"])      # 아직 안 한 테스트만
    if test in FLAKY:
        FLAKY.discard(test)
        job["state"] = "retry"
        broker.append(hand["msg"])                  # 같은 메시지, 같은 작업 번호로 다시 줄 서요
        hand["job"] = None
        return f"{test} 일시 오류 → 다시 줄 섬"
    job["done"].append(test)
    if len(job["done"]) == len(TESTS):
        job["state"], hand["job"] = "success", None
    return f"{test} 통과"

code, head = post_runs("mina")
print(f"t=0 POST /runs → {code} {head}")
job_id = head["Location"].split("/")[-1]
t = 0
while True:                         # 클라이언트는 Retry-After(1)만큼 쉬고 다시 물어요
    t += 1
    did = worker_step()
    code, body = get_run(job_id)
    print(f"t={t} 워커: {did} | 조회 → {code} {body}")
    if body.startswith(("success", "failure")):
        break
print("모르는 번호 조회 →", *get_run("job-9"))

# 하면 안 되는 방법: 토큰을 작업 인자로 넣으면 메시지째 브로커에 저장돼요
bad = json.dumps({"job": "job-2", "user": "mina", "token": VAULT["mina"]})
broker.append(bad)
print("로그(가림):", bad.replace(VAULT["mina"], "***"))
print("브로커 안 :", broker[-1])
```

실행 결과

```text
t=0 POST /runs → 202 {'Location': '/runs/job-1', 'Retry-After': '1'}
t=1 워커: job-1 꺼냄(1번째 시도), 금고에서 토큰 꺼냄 | 조회 → 200 started 0/3
t=2 워커: t1 통과 | 조회 → 200 started 1/3
t=3 워커: t2 일시 오류 → 다시 줄 섬 | 조회 → 200 retry 1/3
t=4 워커: job-1 꺼냄(2번째 시도), t1 건너뜀, 금고에서 토큰 꺼냄 | 조회 → 200 started 1/3
t=5 워커: t2 통과 | 조회 → 200 started 2/3
t=6 워커: t3 통과 | 조회 → 200 success 3/3
모르는 번호 조회 → 404 그런 작업이 없어요
로그(가림): {"job": "job-2", "user": "mina", "token": "***"}
브로커 안 : {"job": "job-2", "user": "mina", "token": "tok-mina-123"}
```

접수(t=0)는 테스트를 하나도 돌리기 전에 끝났어요. 진행 조회는 일이 끝나지 않았어도 매번 200 응답으로 답하고, 본문에 상태와 진행을 담아요. Azure의 비동기 요청-응답 패턴(Asynchronous Request-Reply)이 권하는 모양이에요. 4초(t=4)에 다시 꺼낸 워커는 첫 테스트(t1)를 건너뛰어서, 같은 작업이 두 번 돌아도 테스트는 한 번씩만 돌았어요. 마지막 두 줄은 로그를 가려도 브로커 속 메시지는 그대로라는 걸 보여 줘요.

## 왜 이렇게 돼요?

1. **연결은 오래 붙들수록 끊기기 쉬워요.** 중간 서버와 클라이언트마다 시간 초과가 있어요. 그래서 오래 걸리는 일은 요청 한 번 안에 넣지 않아요.
2. **그래서 접수와 처리를 나눠요.** RFC 9110의 202 응답이 바로 이 쓰임을 위한 것이에요. 하루 한 번 도는 일괄 처리처럼, 연결을 붙들지 않고 다른 과정에 일을 맡길 수 있게요.
3. **사이에 브로커가 있으면 양쪽이 따로 움직여요.** API 서버는 접수만 하니 빨리 답하고, 워커 수는 일의 양에 맞춰 따로 늘리거나 줄여요. Celery 문서에 따르면 메시지는 워커가 확인(acknowledge)할 때까지 줄에서 지워지지 않고, 워커가 죽으면 다른 워커에게 다시 전해져요.
4. **다시 전해질 수 있으니 두 번 돌아도 괜찮아야 해요.** Celery 문서는 작업 함수가 멱등(idempotent)이면 좋다고 해요. 같은 인자로 여러 번 불려도 뜻밖의 효과가 없는 성질이에요. 위 워커가 끝난 테스트를 건너뛴 게 그 예예요.
5. **메시지는 저장된 데이터예요.** 작업을 부를 때 넣은 인자는 메시지에 담겨 브로커에 저장되고 워커에게 전해져요. 그러니 비밀은 넣지 않고, 이름표(사용자 이름, 연결 번호)만 넣어요. 진짜 자격 증명은 워커가 일을 시작할 때 금고에서 꺼내요.
6. **묻는 쪽은 간격을 지켜요.** 폴링은 단순하지만 헛걸음이 많아요. 그래서 서버가 `Retry-After` 헤더로 간격을 알려 주고, 받을 주소가 있으면 웹훅이나 SSE로 알려 주기도 해요.

::: why
"바로 접수, 나중에 처리"가 시간 초과를 피하고, "같은 메시지를 다시 보내도 괜찮게"가 워커 장애를 견디게 해요. 그 대가로 메시지가 저장되니, 메시지에는 비밀이 아니라 이름표만 넣어요.
:::

## 이럴 땐 조심해요

- **비밀을 작업 인자로 넣지 마세요.** 사용자의 액세스 토큰을 인자로 넘기면 메시지째 브로커에 저장돼요. Celery는 `argsrepr`, `kwargsrepr` 인자로 로그와 모니터링에 보이는 모양만 바꿀 수 있게 해 주면서 이렇게 경고해요. "브로커에서 작업 메시지를 읽거나 가로챌 수 있는 사람은 누구나 민감한 정보에 여전히 접근할 수 있어요." 그래서 메시지를 암호화하거나, 진짜 값은 안전한 저장소에 두고 작업 안에서 꺼내라고 해요. **로그를 가려도 큐에서는 사라지지 않아요.**
- **저장되는 곳은 브로커만이 아니에요.** RQ는 작업 정보를 모두 Redis에 저장하고 `job.args` 속성으로 인자를 다시 읽을 수 있어요. 실패한 작업은 기본으로 1년 동안 보관해요. Celery는 `result_extended` 설정(기본 꺼짐)을 켜면 인자까지 결과 저장소에 적어요. 재시도할 때마다 같은 메시지가 다시 줄을 서는 것도 잊지 마세요.
- **토큰은 기다리는 동안 만료될 수 있어요.** 줄이 길면 작업이 몇 분, 몇 시간 뒤에 돌아요. 접수 때 받은 토큰보다, 돌 때 금고에서 꺼낸 자격 증명이 맞는 값이에요.
- **pickle 직렬화는 피해요.** Celery는 4.0부터 기본 직렬화가 JSON이에요. 문서는 pickle 방식이 본질적으로 안전하지 않으니 클라이언트를 믿을 수 없을 때는 쓰지 말라고 해요.
- **모르는 번호도 "대기 중"으로 보일 수 있어요.** Celery는 모르는 작업 번호를 PENDING 상태로 봐요. 번호를 잘못 적어도 영원히 기다리는 셈이에요. 위 코드처럼 자기 작업 기록을 두면 404 응답으로 답할 수 있어요.
- **언제 확인(ack)하는지 정해요.** Celery 기본값은 실행 직전에 확인해요. 그래서 실행 중 워커가 죽으면 그 작업은 다시 돌지 않아요. `acks_late` 옵션은 끝난 뒤에 확인해서 다시 돌 수 있게 하지만, 그만큼 작업이 멱등이어야 해요.
- **결과에는 수명이 있어요.** Celery 결과의 기본 만료 시간은 하루(`result_expires`)이고, RQ 결과는 기본 500초(`result_ttl`) 뒤에 지워져요. 늦게 물으면 아무것도 없을 수 있으니, 보관 기간을 정해 알려 줘요.
- **같은 접수가 두 번 올 수 있어요.** 접수 응답이 사라지면 클라이언트는 다시 보내요. Azure 패턴은 `Idempotency-Key` 헤더로 같은 요청을 알아보고, 새 작업 대신 있던 상태 주소를 돌려주라고 해요.
- **데이터베이스에 적기 전에 줄에 세우지 마세요.** Celery 문서의 예처럼, 트랜잭션이 커밋되기 전에 워커가 먼저 돌면 아직 없는 기록을 찾게 돼요.
- **끝난 뒤 결과로 보낼 때는 303 응답을 써요.** Azure 패턴은 302 응답이 메서드를 바꾼다는 보장이 없어서 POST 요청이 되풀이될 수 있다고 해요. 취소는 상태 주소에 DELETE 요청을 보내게 하라고 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**진행 조회 (폴링)**

클라이언트가 간격을 두고 상태 주소를 물어요. 방화벽 안 브라우저처럼 받을 주소가 없을 때도 쓸 수 있어요. 대신 헛걸음이 많고 결과를 늦게 알아요.
:::
::: col
**알려 주기 (웹훅·SSE)**

서버가 끝났을 때 먼저 알려요. 빠르고 헛걸음이 없어요. 대신 웹훅은 받을 주소와 서명 확인이, SSE는 열린 연결이 필요해요.
:::
::::

도구마다 상태 이름이 조금씩 달라요. 각 문서의 상태 목록에 적힌 이름만 모았어요. 빈칸(—)은 그 목록에 해당 이름이 없다는 뜻이에요.

| 뜻 | Celery | RQ | BullMQ | Azure 패턴 예시 |
|---|---|---|---|---|
| 줄 서 있음 | PENDING | queued | wait | Pending |
| 하는 중 | STARTED (기본으로는 안 알려요) | started | active | Running |
| 끝, 성공 | SUCCESS | finished | completed | Succeeded |
| 끝, 실패 | FAILURE | failed | failed | Failed |
| 취소됨 | REVOKED | canceled | — | Canceled |

Celery에는 재시도를 기다리는 RETRY 상태도 있어요. 진행률은 BullMQ에서는 워커가 `job.updateProgress` 함수로 알리고, 다른 쪽은 `progress` 이벤트로 받아요. 재시도 간격도 도구가 계산해 줘요. BullMQ의 지수 백오프는 `2 ^ (시도 횟수 - 1) × delay` 밀리초를 기다려요.

정해진 시각에 몰아서 도는 일괄 작업(크론, cron)과도 견줘 볼 만해요. 크론은 시계가 일을 시작하고, 작업 큐는 요청이 일을 시작해요. 둘 다 연결을 붙들지 않는다는 점은 같아요.

::: fold
**JavaScript를 안다면**

이벤트 루프의 태스크 큐(task queue)와 이름이 같지만 달라요. 이벤트 루프의 큐는 한 프로세스 메모리 안에 있어서 프로세스가 끝나면 함께 사라져요. 작업 큐는 브로커에 저장되고, 다른 프로세스나 다른 기계의 워커가 꺼내요. Node.js에서는 BullMQ가 Redis 위에서 이 일을 해요. 브라우저 쪽 진행 조회는 보통 이렇게 짜요. 아래 `getRun` 함수는 부를 때마다 진행이 한 칸씩 나아가는 가짜예요.

```javascript
const answers = ["started 0/3", "started 1/3", "retry 1/3", "started 1/3", "started 2/3", "success 3/3"];
let calls = 0;
const getRun = async () => ({ status: 200, body: answers[Math.min(calls++, answers.length - 1)] });

async function pollUntilDone(retryAfterMs) {
  for (let i = 1; ; i++) {
    const { body } = await getRun();
    console.log(`조회 ${i}: ${body}`);
    if (body.startsWith("success") || body.startsWith("failure")) return body;
    await new Promise((r) => setTimeout(r, retryAfterMs)); // Retry-After만큼 쉬어요
  }
}

await pollUntilDone(10);
```

실행 결과

```text
조회 1: started 0/3
조회 2: started 1/3
조회 3: retry 1/3
조회 4: started 1/3
조회 5: started 2/3
조회 6: success 3/3
```
:::

## 스스로 확인해 봐요

::: check
오래 걸리는 작업을 받은 API 서버가 왜 200 응답이 아니라 202 응답으로 답할까요? 내 말로 설명해 보세요.

200 응답은 요청한 일이 끝났다는 뜻이에요. 202 응답은 "받았지만 아직 처리 중"이라는 뜻이라서, 연결을 붙들지 않고 작업 번호와 상태를 볼 곳만 먼저 알려 줄 수 있어요. 일은 그 뒤에 워커가 해요.
:::

::: check
작업을 만들 때 사용자의 액세스 토큰을 인자로 넣고, 로그에서는 토큰을 `***` 기호로 가렸어요. 무엇이 문제이고, 대신 무엇을 넣어야 할까요?

인자는 메시지째 브로커에 저장되고, 재시도나 실패 보관으로 더 오래 남을 수도 있어요. 로그를 가려도 브로커 속 메시지는 그대로예요. 토큰이 작업이 돌기 전에 만료될 수도 있어요. 인자에는 사용자 이름이나 연결 번호 같은 이름표만 넣고, 워커가 일을 시작할 때 금고에서 자격 증명을 꺼내요.
:::

::: check
안 보고 다시 만들어 보기: 테스트 두 개(t1, t2) 중 첫 테스트(t1)가 처음 한 번 일시 오류가 나는 작업을, 위 규칙대로 1초씩 따라가 보세요. 매 초 작업 기록의 상태와 진행은 어떻게 바뀔까요?

t=0 queued 0/2 → t=1 꺼냄 started 0/2 → t=2 t1 일시 오류 retry 0/2(메시지가 다시 줄 섬) → t=3 다시 꺼냄 started 0/2 → t=4 t1 통과 started 1/2 → t=5 t2 통과 success 2/2.
:::

::: check
Celery 기본 설정에서 워커가 작업 도중 전원이 꺼졌어요. 그 작업은 다시 돌까요? `acks_late` 옵션을 켜면 어떻게 달라지고, 그때 무엇을 챙겨야 할까요?

기본은 실행 직전에 확인하므로 이미 시작한 작업은 다시 돌지 않아요. `acks_late` 옵션을 켜면 끝난 뒤에 확인하므로 다른 워커가 다시 돌릴 수 있어요. 그래서 작업이 두 번 돌아도 결과가 같도록 멱등하게 만들어야 해요.
:::
