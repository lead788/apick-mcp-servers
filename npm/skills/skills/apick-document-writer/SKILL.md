---
name: apick-document-writer
description: "문서 작성·수정·AI 작성·검토·첨부·PDF 다운로드와 단계형 작성 워크플로. Use when the user asks for: 문서작성, AI문서, 문서검토, 문서워크플로. (APICK MCP: Create, edit, review and download documents with AI writing assistance and workflows)"
---

# APICK Document Writer

문서 작성·수정·AI 작성·검토·첨부·PDF 다운로드와 단계형 작성 워크플로.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-document-writer https://apick.app/mcp/document-writer \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `document_create`, `document_list`, `document_get`, `document_update`, `document_delete`, `document_ai_write` 외 20개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `document_create` — 문서 만들기
- `document_list` — 내 문서 목록
- `document_get` — 내 문서 열기
- `document_update` — 문서 수정
- `document_delete` — 문서 삭제
- `document_ai_write` — AI 문서 작성
- `document_quote` — 문서 다운로드 견적
- `document_download` — 문서 DOCX 다운로드
- `document_quota` — 문서 AI 이용 기준
- `document_template` — 서식·판본 불러오기
- `document_templates` — 핵심 문서 작성 기준
- `document_assist` — 문서 작성 보조
- `document_review` — 문서 검토
- `document_attachment_list` — 문서 첨부 목록
- `document_attachment_add` — 문서 첨부 추가
- `document_attachment_remove` — 문서 첨부 삭제
- `document_download_bundle` — 문서·첨부 ZIP 다운로드
- `document_download_pdf` — 문서 PDF 다운로드
- `document_workflow_quote` — 문서 작성 단계 견적
- `document_workflow_start` — 대화 문서 작성 시작
- `document_workflow_get` — 문서 작성 상태
- `document_workflow_answer` — 문서 작성 추가 답변
- `document_workflow_apply` — 문서 초안 저장
- `document_workflow_cancel` — 문서 작성 취소
- `document_verify` — 문서 자료·규칙 검증
- `document_finalize` — 문서 완성본 확정

## 입력과 호출 예시

### `document_create` — 문서 만들기

빈 문서 또는 양식으로 새 문서를 만들고 문서함에 저장합니다. 무료.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `title` | string | 선택 | 문서에 표시할 제목, 최대 120자 |
| `form` | string | 선택 | 서식 키. 자유 문서는 빈 문자열 |
| `content` | object | 선택 | 문서 JSON. type=doc, content에 문단·표·텍스트·서명·도장 이미지(inlineImage)를 넣습니다. 스키마 버전 1 |
| `request_id` | string | 필수 | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_create \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"request_id":"<request_id>"}'
```

### `document_list` — 내 문서 목록

보관 중인 내 문서 목록과 보관기한을 확인합니다. 무료.

입력 값이 없습니다.

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_list \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `document_get` — 내 문서 열기

저장한 문서의 제목·본문·버전을 확인합니다. 무료.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `document_id` | string | 필수 | 내 문서 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_get \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"document_id":"<document_id>"}'
```

### `document_update` — 문서 수정

편집한 문서를 저장합니다. 다른 곳에서 수정되었다면 충돌을 알려 줍니다. 무료.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `document_id` | string | 필수 | 내 문서 ID |
| `version` | integer | 필수 | 마지막으로 읽은 문서 버전 |
| `title` | string | 선택 | 문서에 표시할 제목, 최대 120자 |
| `form` | string | 선택 | 서식 키. 자유 문서는 빈 문자열 |
| `content` | object | 선택 | 문서 JSON. type=doc, content에 문단·표·텍스트·서명·도장 이미지(inlineImage)를 넣습니다. 스키마 버전 1 |
| `request_id` | string | 필수 | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_update \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"document_id":"<document_id>","version":1,"request_id":"<request_id>"}'
```

### `document_delete` — 문서 삭제

내 문서와 다운로드 파일을 삭제합니다. 삭제한 문서는 복구할 수 없습니다. 무료.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `document_id` | string | 필수 | 내 문서 ID |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_delete \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"document_id":"<document_id>"}'
```

### `document_ai_write` — AI 문서 작성

에이픽에이전트로 문서 초안·양식 채우기·선택 문장 수정을 제안받습니다. 성공한 요청당 20P.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `action` | string | 선택 | draft·fill·polish·summarize·expand 중 하나. 기본 draft |
| `text` | string | 필수 | 작성할 내용 또는 수정 지시, 최대 3,000자 |
| `document` | object | 선택 | title·form·content를 포함한 현재 문서 |
| `selection` | string | 선택 | 다듬기·요약·확장할 선택 문장 |
| `request_id` | string | 필수 | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_ai_write \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>","request_id":"<request_id>"}'
```

### `document_quote` — 문서 다운로드 견적

현재 내용의 DOCX 다운로드 가격과 무료 재다운로드 여부를 확인합니다. 무료.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `document_id` | string | 필수 | 내 문서 ID |
| `version` | integer | 필수 | 마지막으로 읽은 문서 버전 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_quote \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"document_id":"<document_id>","version":1}'
```

### `document_download` — 문서 DOCX 다운로드

편집한 문서를 DOCX로 받습니다. 같은 문서의 구매한 내용은 보관기간 내 재다운로드가 무료입니다. 최초 100P, 같은 내용 재다운로드 무료.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `document_id` | string | 필수 | 내 문서 ID |
| `version` | integer | 필수 | 마지막으로 읽은 문서 버전 |
| `content_hash` | string | 필수 | 견적 응답의 내용 해시 |
| `request_id` | string | 필수 | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_download \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"document_id":"<document_id>","version":1,"content_hash":"<content_hash>","request_id":"<request_id>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
