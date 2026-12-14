---
name: apick-llm-sessions
description: "대화 기록을 서버에 맡기는 세션을 만들고 목록·조회·초기화·삭제합니다. 세션을 만든 뒤 llm_chat 에 session_id 와 새 질문만 보내면 대화가 이어집니다. 세션 관리 자체는 무료입니다. delete 는 되돌릴 수 없습니다. Use when the user asks for: LLM 대화 세션 관리, llm sessions. (APICK MCP: Manage server-side LLM conversation sessions (create, list, get, reset, delete) so llm_chat can...)"
---

# APICK LLM 대화 세션 관리

대화 기록을 서버에 맡기는 세션을 만들고 목록·조회·초기화·삭제합니다. 세션을 만든 뒤 llm_chat 에 session_id 와 새 질문만 보내면 대화가 이어집니다. 세션 관리 자체는 무료입니다. delete 는 되돌릴 수 없습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-llm-sessions https://apick.app/mcp/llm-sessions \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `llm_sessions`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `llm_sessions` — LLM 대화 세션 관리

## 입력과 호출 예시

### `llm_sessions` — LLM 대화 세션 관리

Manage server-side LLM conversation sessions (create, list, get, reset, delete) so llm_chat can continue a conversation with only session_id and the new question. 대화 기록을 서버에 맡기는 세션을 만들고 목록·조회·초기화·삭제합니다. 세션을 만든 뒤 llm_chat 에 session_id 와 새 질문만 보내면 대화가 이어집니다. 세션 관리 자체는 무료입니다. delete 는 되돌릴 수 없습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `action` | string | 필수 | 할 일: create 생성·list 목록·get 조회·reset 대화 비우기·delete 삭제 |
| `session_id` | string | 선택 | get·reset·delete 에 필요한 세션 ID |
| `title` | string | 선택 | create: 세션 제목 |
| `system` | string | 선택 | create·reset: 시스템 지시문 |
| `model` | string | 선택 | create: 기본 모델 (llm_models 로 확인) |
| `limit` | integer | 선택 | list: 가져올 개수 |
| `offset` | integer | 선택 | list: 건너뛸 개수 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/llm/sessions/create \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"action":"<action>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
