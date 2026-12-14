---
name: apick-document-update
description: "편집한 문서를 저장합니다. 다른 곳에서 수정되었다면 충돌을 알려 줍니다. 무료. Use when the user asks for: 문서 수정, document update. (APICK MCP: APICK Korean API: document update)"
---

# APICK 문서 수정

편집한 문서를 저장합니다. 다른 곳에서 수정되었다면 충돌을 알려 줍니다. 무료.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-document-update https://apick.app/mcp/document-update \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `document_update`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `document_update` — 문서 수정

## 입력과 호출 예시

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

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
