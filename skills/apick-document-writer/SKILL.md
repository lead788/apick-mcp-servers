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

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
