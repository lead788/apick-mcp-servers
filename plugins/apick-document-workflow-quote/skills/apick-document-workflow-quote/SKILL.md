---
name: apick-document-workflow-quote
description: "문서 분석 한 단계의 총 견적을 확인합니다. 추가 단계와 다운로드는 별도입니다. 무료. Use when the user asks for: 문서 작성 단계 견적, document workflow quote. (APICK MCP: APICK Korean API: document workflow quote)"
---

# APICK 문서 작성 단계 견적

문서 분석 한 단계의 총 견적을 확인합니다. 추가 단계와 다운로드는 별도입니다. 무료.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-document-workflow-quote https://apick.app/mcp/document-workflow-quote \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `document_workflow_quote`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `document_workflow_quote` — 문서 작성 단계 견적

## 입력과 호출 예시

### `document_workflow_quote` — 문서 작성 단계 견적

문서 분석 한 단계의 총 견적을 확인합니다. 추가 단계와 다운로드는 별도입니다. 무료.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `action` | string | 선택 | attachment_review이면 첨부 수에 따른 총 견적 |
| `document_id` | string | 선택 | 첨부 대조 대상 문서 ID |
| `version` | integer | 선택 | 첨부 대조 대상 문서 버전 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_workflow_quote \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
