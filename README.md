# Mansoo Wiki

한 칸씩 따라가며 이해하는 공개 위키예요. Next.js로 만들고 Vercel에 올려요. 로그인과 DB가 없고, 문서는 이 저장소의 `content/`에 있어요.

"이해했어요" 기록과 한 줄 남기기, 메모, 최근 본 문서, 화면 설정은 읽는 사람의 브라우저(localStorage)에만 저장돼요. 서버로 보내지 않아요.

## 실행

```bash
npm install
npm run dev       # http://localhost:3000
npm run verify    # 린트, 타입, 단위 테스트, 빌드
npm run test:e2e  # 실제 브라우저 테스트 (시험용 분석 ID로 따로 빌드해요)
```

## 구조

| 자리 | 내용 |
|---|---|
| `content/` | 문서 원본. `catalog.json`(차례·연결·출처)과 토픽·문서별 Markdown(`.md` 한국어, `.en.md` 영어) |
| `scripts/build-content.mjs` | `content/`를 검사하고 화면·검색·오프라인용 JSON으로 바꿔요. 깨진 링크나 블록이 있으면 멈춰요 |
| `src/app/` | 주소. 모든 문서는 빌드할 때 HTML로 만들어요 |
| `src/wiki/` | 위키 화면, 그림, 검색, 기록, 오프라인 사본, PDF |
| `src/alpaca/draw.ts` | 알파카 그림. 고친 뒤 `npm run images`를 돌리면 파비콘, 앱 아이콘, 공유 이미지가 다시 나와요 |
| `src/analytics/` | GA4와 JENNIFER Front |
| `public/sw.js` | 네트워크가 없을 때 저장된 문서를 여는 서비스 워커 |

서버에서 도는 것은 두 개뿐이에요. `/api/search`(검색)와 `/api/pdf/...`(A4 PDF)이고, 둘 다 CDN에 캐시돼요.

## 문서 고치기

문서 한 장만 고칠 때는 `content/pages/<토픽>/<문서>.md`를 고치고 배포하면 돼요. 다만 아래의 가져오기를 다시 돌리면 `content/` 전체가 새로 써져서, 여기에서만 고친 내용은 사라져요.

## 문서 가져오기

원본 위키의 DB를 읽기 전용으로 읽어 `content/`를 새로 만들어요.

```bash
npm run content:pull
```

`.env.local`에 두 값이 필요해요. 이 파일은 커밋하지 않아요.

- `WIKI_DB_COMMAND`: 표준 입력으로 받은 SQL을 psql로 돌리는 명령
- `PRIVATE_WORDS`: 공개본에 남으면 안 되는 말 (쉼표로 구분)

무엇을 공개하지 않는지, 어떤 문장을 바꾸는지는 `content.config.mjs`에 있어요. 목록에서 한 줄을 지우고 다시 가져오면 그 문서가 공개돼요. 막아 둔 말이 하나라도 남으면 아무것도 쓰지 않고 멈춰요.

## 배포와 환경 변수

```bash
npx vercel --prod
```

값은 Vercel 프로젝트의 환경 변수에 넣어요. 없으면 그 기능만 꺼져요. 바꾼 뒤에는 다시 배포해야 해요.

| 이름 | 내용 |
|---|---|
| `NEXT_PUBLIC_GA_ID` | GA4 측정 ID (`G-`로 시작) |
| `NEXT_PUBLIC_JENNIFER_FRONT_ID` | JENNIFER Front 앱 ID (8자리) |
| `NEXT_PUBLIC_SITE_URL` | 직접 연결한 도메인이 있을 때만 |

방문 기록에는 문서 주소만 들어가요. 검색어와 메모는 들어가지 않아요.

## 글꼴

Pretendard(`public/fonts/pretendard/`), 나눔명조, 나눔펜 글씨체를 SIL Open Font License로 써요. PDF의 기호와 코드에는 DejaVu(`public/fonts/dejavu/`)를 써요. PDF를 만드는 서버에는 글꼴이 거의 없어서, 인쇄용 화면의 글자는 모두 이 파일들에서 나와야 해요.
