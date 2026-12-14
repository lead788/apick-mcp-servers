---
name: apick-document-workflow-start
description: "최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. 작업 ID로 결과를 조회합니다. 견적 승인 후 작성 20P · 첨부 대조 파일당 20P. Use when the user asks for: 대화 문서 작성 시작, document workflow start. (APICK MCP: APICK Korean API: document workflow start)"
---

# APICK 대화 문서 작성 시작

최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. 작업 ID로 결과를 조회합니다. 견적 승인 후 작성 20P · 첨부 대조 파일당 20P.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-document-workflow-start https://apick.app/mcp/document-workflow-start \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `document_workflow_start`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `document_workflow_start` — 대화 문서 작성 시작

## 입력과 호출 예시

### `document_workflow_start` — 대화 문서 작성 시작

최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. 작업 ID로 결과를 조회합니다. 견적 승인 후 작성 20P · 첨부 대조 파일당 20P.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `action` | string | 선택 | 기본 작성, attachment_review는 저장 문서의 첨부 전체 대조 |
| `document_id` | string | 선택 | 첨부 대조할 내 문서 ID |
| `version` | integer | 선택 | 첨부 대조할 문서 버전 |
| `text` | string | 선택 | 작성 요청 또는 추가 답변에는 필수, 최대 20,000자 |
| `form` | string | 선택 | 선택한 핵심 서식 키 |
| `edition` | string | 선택 | 선택한 판본 ID |
| `max_points` | integer | 필수 | 이 단계의 최대 허용 포인트 |
| `total_max_points` | integer | 선택 | 최초 접수에서 정하는 전체 작성 흐름의 최대 포인트. 생략하면 이 단계 한도와 같으며 후속 단계가 상속합니다. |
| `request_id` | string | 필수 | 중복 방지 요청 ID. UUID 권장, 같은 요청의 재시도는 같은 값 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/document_workflow_start \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"max_points":1,"request_id":"<request_id>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
