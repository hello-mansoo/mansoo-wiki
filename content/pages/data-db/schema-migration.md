---
{
  "title": "스키마 마이그레이션",
  "titleEn": "Schema Migration",
  "summary": "표 구조 바꾸기를 번호 붙은 파일로 남겨, 모든 DB에 같은 순서로 한 번씩 적용해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["migration","schema","ddl","deploy"],
  "links": [
    {"to":"data-db/transactions-acid","kind":"builds_on","reason":"마이그레이션 파일 하나를 트랜잭션 하나로 적용해야, 중간에 실패해도 반쯤 바뀐 스키마가 남지 않아요."},
    {"to":"data-db/locks-mvcc","kind":"related","reason":"ALTER TABLE 문은 대개 표 전체에 가장 센 락을 잡아 읽기까지 막아서, 큰 표의 스키마 마이그레이션은 락 시간을 먼저 따져야 해요."},
    {"to":"cs/hash-encrypt-encode","kind":"related","reason":"적용한 마이그레이션 파일의 해시(체크섬)를 적어 두면, 나중에 누가 그 파일을 고쳤는지 내용을 견주지 않고도 알아챌 수 있어요."},
    {"to":"data-db/keys","kind":"related","reason":"외래 키나 NOT NULL 같은 제약을 이미 데이터가 있는 표에 더하는 마이그레이션은, 어긋난 행을 먼저 고쳐 두지 않으면 실패해요."}
  ],
  "sources": [
    {"title":"PostgreSQL Documentation — ALTER TABLE (lock levels)","url":"https://www.postgresql.org/docs/current/sql-altertable.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — CREATE INDEX (CONCURRENTLY cannot run inside a transaction block)","url":"https://www.postgresql.org/docs/current/sql-createindex.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-22"},
    {"title":"MySQL 8.4 Reference Manual — Statements That Cause an Implicit Commit","url":"https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — ALTER TABLE (DROP COLUMN since 3.35.0)","url":"https://www.sqlite.org/lang_altertable.html","publisher":"SQLite","kind":"official","accessed":"2026-12-22"},
    {"title":"Refactoring Databases: Evolutionary Database Design (S. Ambler, P. Sadalage)","publisher":"Addison-Wesley","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

앱 코드는 Git이 버전을 기억해 주죠. 그럼 DB의 표 구조는 누가 기억할까요? 내 노트북, 테스트 서버, 운영 서버에 "열 하나 추가"를 손으로 하다 보면, 어느 서버에 무엇이 들어갔는지 금방 아무도 모르게 돼요. 두 번 실행하면 오류가 나고, 빠뜨리면 새 코드가 없는 열을 찾다 멈춰요.

스키마 마이그레이션(Schema Migration)은 구조 변경을 **번호 붙은 파일**로 남기고, DB 안의 **적용 기록 표**에 무엇을 했는지 적어요. 그래서 어느 서버든 같은 순서로, 정확히 한 번씩 적용돼요. 흔히 `NNNN_name.sql`처럼 번호 붙인 파일들을 이름 순서로 적용하고, PostgreSQL이라면 권고 락(advisory lock)으로 두 프로세스가 동시에 돌리지 못하게 막고, 이미 적용한 파일이 바뀌지 않았는지 체크섬으로 확인해요.

## 이름부터 알고 가요

- **스키마(Schema)**: 표, 열, 제약의 모양이에요. 데이터를 담는 그릇의 설계도죠.
- **DDL(Data Definition Language)**: `CREATE`, `ALTER`, `DROP`처럼 스키마를 바꾸는 SQL 문장이에요.
- **마이그레이션 파일(Migration File)**: 스키마를 한 단계 바꾸는 SQL 파일이에요. 이름 앞 번호가 순서예요.
- **적용 기록 표(Migration History Table)**: 어떤 파일을 어떤 내용으로 적용했는지 적어 두는 표예요. 아래 예에서는 `schema_migrations`예요.
- **체크섬(Checksum)**: 파일 내용으로 계산한 짧은 지문(해시)이에요. 글자 하나만 바뀌어도 값이 달라져요.
- **확장-축소(Expand/Contract)**: 새 구조를 먼저 더하고(확장), 옛 구조는 아무도 안 쓸 때 치우는(축소) 순서예요. 서비스를 멈추지 않고 구조를 바꿀 때 써요.
- **백필(Backfill)**: 새 열을 만든 뒤 기존 행에 값을 채워 넣는 작업이에요.

이사를 떠올려 보세요. 새 집에 짐을 옮기고(확장, 백필) 주소 변경까지 끝낸 다음에야(새 열만 쓰기) 옛 집을 비우죠(축소). 거꾸로 하면 우편물이 길을 잃어요.

## 한 칸씩 따라가 봐요

글 표(`ARTICLES`)에 제목 열(`TITLE`)이 있고 글이 두 개 들어 있어요. 적용 기록엔 `0001` 하나뿐이에요. 이제 이 열의 이름을 바꿔 `SUBJECT` 열로 만들려는데, 배포하는 동안 옛 앱과 새 앱이 잠깐 같이 돌 수 있어요. 그래서 이름을 한 번에 바꾸지 않고 다섯 걸음으로 나눠요.

::: sketch
```json
{"caption": "서비스를 멈추지 않고 TITLE 열을 SUBJECT로 바꾸기: 확장 → 두 열에 쓰기 → 백필 → 새 열만 → 축소", "kind": "frames", "width": 720, "height": 380, "frames": [{"title": "처음", "add": [{"id": "t_tab", "type": "text", "x": 20, "y": 22, "label": "ARTICLES", "tone": "mute", "size": 18}, {"id": "t_hist", "type": "text", "x": 450, "y": 22, "label": "schema_migrations", "tone": "mute", "size": 18}, {"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "앱 v1 · TITLE 열만 써요", "size": 18}], "note": "글 표에는 제목 열(`TITLE`)이 있고, 적용 기록엔 `0001` 파일 하나예요. 이 열의 이름을 바꿔 `SUBJECT` 열로 만들고 싶은데, 서비스는 멈추면 안 돼요.", "guess": {"ask": "SUBJECT 열을 더하면 기존 두 행의 값은?", "choices": ["NULL", "TITLE과 같은 값", "오류가 나요"], "answer": ["NULL"]}}, {"title": "0002 확장", "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 290, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "blue", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 290, "y": 90, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 290, "y": 130, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "tone": "blue", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "ALTER TABLE ARTICLES ADD COLUMN SUBJECT TEXT", "tone": "blue", "size": 18}], "note": "확장(expand)은 열을 **더하기만** 해요. 기존 행의 새 열은 비어 있어요(NULL). 앱 v1은 `SUBJECT` 열을 모르니까 그대로 잘 돌아가요."}, {"title": "앱 v2: 두 열에 쓰기", "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 290, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 290, "y": 90, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 290, "y": 130, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "c3_ARTICLE_ID", "type": "box", "x": 20, "y": 170, "w": 124, "h": 32, "label": "3", "size": 18}, {"id": "c3_TITLE", "type": "box", "x": 152, "y": 170, "w": 130, "h": 32, "label": "Tips", "tone": "blue", "size": 18}, {"id": "c3_SUBJECT", "type": "box", "x": 290, "y": 170, "w": 130, "h": 32, "label": "Tips", "tone": "blue", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "앱 v2 · 두 열에 다 써요", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "INSERT … VALUES (3, 'Tips', 'Tips')", "tone": "blue", "size": 18}], "note": "앱 v2를 배포했어요. 새 글 3은 두 열(`TITLE`, `SUBJECT`)에 같은 값이 들어가요. 옛 행 1, 2의 `SUBJECT` 칸은 아직 비어 있어요.", "guess": {"ask": "0003 백필이 값을 채우는 행은 몇 개?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "0003 백필", "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 290, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 290, "y": 90, "w": 130, "h": 32, "label": "Hello", "tone": "blue", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 290, "y": 130, "w": 130, "h": 32, "label": "Intro", "tone": "blue", "size": 18}, {"id": "c3_ARTICLE_ID", "type": "box", "x": 20, "y": 170, "w": 124, "h": 32, "label": "3", "size": 18}, {"id": "c3_TITLE", "type": "box", "x": 152, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "c3_SUBJECT", "type": "box", "x": 290, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "size": 18}, {"id": "m_0003_backfill", "type": "box", "x": 450, "y": 126, "w": 262, "h": 32, "label": "0003_backfill", "tone": "blue", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "앱 v2 · 두 열에 다 써요", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "UPDATE … SET SUBJECT = TITLE WHERE SUBJECT IS NULL", "tone": "blue", "size": 18}], "note": "백필(backfill)이 비어 있는 `SUBJECT` 칸을 `TITLE` 값으로 채웠어요. 바뀐 행은 **2개**예요. 이제 모든 행에서 두 열이 같아요."}, {"title": "앱 v3: 새 열만", "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 290, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 290, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 290, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c3_ARTICLE_ID", "type": "box", "x": 20, "y": 170, "w": 124, "h": 32, "label": "3", "size": 18}, {"id": "c3_TITLE", "type": "box", "x": 152, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "c3_SUBJECT", "type": "box", "x": 290, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "c4_ARTICLE_ID", "type": "box", "x": 20, "y": 210, "w": 124, "h": 32, "label": "4", "size": 18}, {"id": "c4_TITLE", "type": "box", "x": 152, "y": 210, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "c4_SUBJECT", "type": "box", "x": 290, "y": 210, "w": 130, "h": 32, "label": "FAQ", "tone": "blue", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "size": 18}, {"id": "m_0003_backfill", "type": "box", "x": 450, "y": 126, "w": 262, "h": 32, "label": "0003_backfill", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "앱 v3 · SUBJECT 열만 써요", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "INSERT … (ARTICLE_ID, SUBJECT) VALUES (4, 'FAQ')", "tone": "blue", "size": 18}], "note": "앱 v3은 `SUBJECT` 열만 읽고 써요. 새 글 4의 `TITLE` 칸은 비어 있어요. 이제 `TITLE` 열을 쓰는 코드는 어디에도 없어요.", "guess": {"ask": "0004로 TITLE 열을 지우면 멈추는 앱은?", "choices": ["v1", "v2", "없어요"], "answer": ["없어요"]}}, {"title": "0004 축소", "remove": ["c1_TITLE", "c2_TITLE", "c3_TITLE", "c4_TITLE", "h_TITLE"], "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c3_ARTICLE_ID", "type": "box", "x": 20, "y": 170, "w": 124, "h": 32, "label": "3", "size": 18}, {"id": "c3_SUBJECT", "type": "box", "x": 152, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "c4_ARTICLE_ID", "type": "box", "x": 20, "y": 210, "w": 124, "h": 32, "label": "4", "size": 18}, {"id": "c4_SUBJECT", "type": "box", "x": 152, "y": 210, "w": 130, "h": 32, "label": "FAQ", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "size": 18}, {"id": "m_0003_backfill", "type": "box", "x": 450, "y": 126, "w": 262, "h": 32, "label": "0003_backfill", "size": 18}, {"id": "m_0004_drop_title", "type": "box", "x": 450, "y": 166, "w": 262, "h": 32, "label": "0004_drop_title", "tone": "blue", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "앱 v3 · SUBJECT 열만 써요", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "ALTER TABLE ARTICLES DROP COLUMN TITLE", "tone": "blue", "size": 18}], "note": "축소(contract)는 아무도 안 쓰는 옛 열을 **마지막에** 치워요. 앱 v3만 돌고 있어서 멈추는 곳이 없어요. 기록엔 0001~0004 파일이 순서대로 남아요."}]}
```
:::

왼쪽은 글 표, 오른쪽 위는 적용 기록, 오른쪽 아래는 지금 돌고 있는 앱이에요. 파란색은 방금 바뀐 곳, 흐린 NULL은 비어 있는 칸이에요.

파일을 순서대로 한 번씩만 적용하는 실행기도 만들어 봐요. 규칙은 넷이에요. ① 파일 이름 순서로 봐요. ② 기록에 있으면 건너뛰되, 내용이 바뀌었으면 멈춰요. ③ 없으면 파일 하나를 트랜잭션 하나로 적용하고 기록해요. ④ 실패하면 그 파일 전체를 되돌리고 멈춰요.

```python
import hashlib, sqlite3

def checksum(sql):
    return hashlib.sha256(sql.encode()).hexdigest()[:8]

def migrate(db, files):
    db.execute("CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, checksum TEXT)")
    done = dict(db.execute("SELECT name, checksum FROM schema_migrations"))
    applied = 0
    for name in sorted(files):                       # 파일 이름 순서 = 적용 순서
        sql = files[name]
        if name in done:                             # 이미 적용한 파일은 건너뛰어요
            if done[name] != checksum(sql):          # 그런데 내용이 바뀌었으면 멈춰요
                print("  멈춤:", name, "- 적용한 뒤 내용이 바뀌었어요")
                return
            continue
        try:
            db.execute("BEGIN")                      # 파일 하나 = 트랜잭션 하나
            for stmt in sql.split(";"):
                db.execute(stmt)
            db.execute("INSERT INTO schema_migrations VALUES (?, ?)", (name, checksum(sql)))
            db.execute("COMMIT")
            print("  적용:", name)
            applied += 1
        except sqlite3.Error as e:
            db.execute("ROLLBACK")                   # 파일 전체를 되돌려요
            print("  취소:", name, "-", e)
            return
    if applied == 0:
        print("  할 일 없음")

db = sqlite3.connect(":memory:", isolation_level=None)   # BEGIN·COMMIT을 직접 불러요
files = {
    "0001_create.sql": "CREATE TABLE ARTICLES (ARTICLE_ID INTEGER PRIMARY KEY, TITLE TEXT)",
    "0002_add_subject.sql": "ALTER TABLE ARTICLES ADD COLUMN SUBJECT TEXT",
}
print("사건 1 · 처음 실행"); migrate(db, files)
print("사건 2 · 다시 실행"); migrate(db, files)
files["0003_bad.sql"] = "ALTER TABLE ARTICLES ADD COLUMN VIEWS INTEGER; ALTER TABLE ARTICLES ADD COLUMN TITLE TEXT"
print("사건 3 · 실패하는 파일"); migrate(db, files)
print("  ARTICLES 열:", [r[1] for r in db.execute("PRAGMA table_info(ARTICLES)")])
files["0001_create.sql"] += " -- 고침"
print("사건 4 · 적용한 파일을 고침"); migrate(db, files)
```

실행 결과 (Python 3.9, SQLite 3.51.0)

```text
사건 1 · 처음 실행
  적용: 0001_create.sql
  적용: 0002_add_subject.sql
사건 2 · 다시 실행
  할 일 없음
사건 3 · 실패하는 파일
  취소: 0003_bad.sql - duplicate column name: TITLE
  ARTICLES 열: ['ARTICLE_ID', 'TITLE', 'SUBJECT']
사건 4 · 적용한 파일을 고침
  멈춤: 0001_create.sql - 적용한 뒤 내용이 바뀌었어요
```

사건 2에서는 할 일이 없어요. 몇 번을 돌려도 결과가 같다는 뜻에서 멱등(Idempotent)이라고 해요. 사건 3에서는 첫 문장(`VIEWS` 열 추가)이 성공했는데 둘째 문장이 실패해서, **`VIEWS` 열까지 함께 되돌려졌어요**. 열 목록에 `VIEWS` 열이 없죠. 사건 4에서는 이미 적용한 파일을 고치자 실행기가 멈췄어요. 고친 내용은 이미 적용한 서버에 영영 닿지 않거든요. 그래서 **적용한 파일은 고치지 말고 새 번호 파일을 더해요.**

## 이럴 땐 조심해요

- **MySQL은 DDL이 트랜잭션을 끝내요.** MySQL 문서는 `ALTER TABLE`, `CREATE TABLE` 같은 DDL이 그 전에 열린 트랜잭션을 암묵적으로 커밋한다고 적어요. 그래서 사건 3처럼 파일 전체를 되돌릴 수 없고, 앞 문장만 적용된 채 남을 수 있어요. SQLite와 PostgreSQL은 DDL도 트랜잭션 안에서 되돌려요. 다만 PostgreSQL에도 `CREATE INDEX CONCURRENTLY`처럼 트랜잭션 안에서 아예 못 쓰는 문장이 있어요.
- **락 시간을 봐요.** PostgreSQL 문서는 `ALTER TABLE` 문이 따로 적지 않은 한 ACCESS EXCLUSIVE 락을 잡는다고 적어요. 큰 표를 통째로 다시 쓰는 변경은 그동안 읽기까지 막아요.
- **백필을 너무 일찍 하면 빈칸이 남아요.** 앱 v2(두 열에 쓰기)를 배포하기 전에 백필하면, 그사이 앱 v1이 넣은 글의 `SUBJECT` 칸은 비어 있어요. 두 열에 쓰기 시작한 **다음에** 백필해요.
- **옛 열은 마지막에 지워요.** 앱 v1이나 v2가 한 대라도 남아 있을 때 `TITLE` 열을 지우면, 그 서버가 없는 열을 찾다 멈춰요.
- **되돌리기 파일(down migration)은 지운 데이터를 못 살려요.** 열을 지운 변경을 되돌리면 빈 열만 생겨요. 그래서 많은 팀이 앞으로만 가는(forward-only) 방식을 쓰고, 되돌릴 때도 새 파일을 더해요.

## 스스로 확인해 봐요

::: check
사건 3에서 `VIEWS` 열이 남지 않은 까닭을 말해 보세요. 같은 파일을 MySQL에서 돌리면 어떻게 될 수 있나요?

파일 전체를 트랜잭션 하나로 돌렸고, 둘째 문장이 실패하자 ROLLBACK이 첫 문장까지 되돌렸어요. MySQL에서는 DDL이 암묵적 커밋을 일으켜서 `VIEWS` 열 추가가 이미 확정된 채 남을 수 있어요.
:::

::: check
그림의 "앱 v2 배포"와 "0003 백필" 순서를 바꾸면 무엇이 잘못될 수 있을까요?

백필이 끝난 뒤 앱 v2가 배포되기 전까지 앱 v1이 새 글을 넣으면, 그 글의 `SUBJECT` 칸은 비어 있어요. 앱 v3이 `SUBJECT` 열만 읽기 시작하면 그 글의 제목이 사라진 것처럼 보여요.
:::

::: check
안 보고 다시 해 보기: `WRITER` 열을 `AUTHOR` 열로 바꾸는 마이그레이션 파일 세 개(0005~0007)와 그 사이 앱 배포 두 번을 순서대로 적어 보세요.

0005 `ADD COLUMN AUTHOR` → 앱이 두 열에 쓰도록 배포 → 0006 `UPDATE … SET AUTHOR = WRITER WHERE AUTHOR IS NULL` → 앱이 `AUTHOR` 열만 쓰도록 배포 → 0007 `DROP COLUMN WRITER`.
:::
