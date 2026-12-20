---
name: apick-doc-struct-ready
description: "문서 텍스트를 구조화 엔진으로 돌려 확정 필드가 생겼는지 예/아니오로 답합니다. 문서 자동화·RAG 전처리 가능 여부 확인에 씁니다. 구조화를 시도해 확정 필드를 만들었으면 과금됩니다. 본문을 읽지 못하면 과금되지 않습니다. Use when the user asks for: 문서 구조화 준비 확인, doc struct ready. (APICK MCP: Check whether a document text can be structured into a JSON schema.)"
---

# APICK 문서 구조화 준비 확인

문서 텍스트를 구조화 엔진으로 돌려 확정 필드가 생겼는지 예/아니오로 답합니다. 문서 자동화·RAG 전처리 가능 여부 확인에 씁니다. 구조화를 시도해 확정 필드를 만들었으면 과금됩니다. 본문을 읽지 못하면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-doc-struct-ready https://apick.app/mcp/doc-struct-ready \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `doc_struct_ready`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `doc_struct_ready` — 문서 구조화 준비 확인

## 입력과 호출 예시

### `doc_struct_ready` — 문서 구조화 준비 확인

Check whether a document text can be structured into a JSON schema. 문서 텍스트를 구조화 엔진으로 돌려 확정 필드가 생겼는지 예/아니오로 답합니다. 문서 자동화·RAG 전처리 가능 여부 확인에 씁니다. 구조화를 시도해 확정 필드를 만들었으면 과금됩니다. 본문을 읽지 못하면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 구조화할 문서 전체 텍스트. |
| `filename` | string | 선택 | 문서 파일명(확장에 따라 해석 방식이 정해집니다). |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/doc_struct_ready \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
