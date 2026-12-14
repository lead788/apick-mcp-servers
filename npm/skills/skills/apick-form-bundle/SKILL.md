---
name: apick-form-bundle
description: "서식 여러 건을 한 번에 만들어 ZIP 하나로 받습니다. forms 배열의 각 항목은 form_document 와 같은 입력(form·text·data·format·signature_image·stamp_image)을 쓰며, 성공한 건만 합계 과금하고 실패 사유는 ZIP 안 _index.txt 에 남깁니다. Use when the user asks for: 서식 묶음 ZIP, form bundle. (APICK MCP: Generate up to 10 Korean forms in one call and return a single ZIP with the documents and an...)"
---

# APICK 서식 묶음 ZIP

서식 여러 건을 한 번에 만들어 ZIP 하나로 받습니다. forms 배열의 각 항목은 form_document 와 같은 입력(form·text·data·format·signature_image·stamp_image)을 쓰며, 성공한 건만 합계 과금하고 실패 사유는 ZIP 안 _index.txt 에 남깁니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-form-bundle https://apick.app/mcp/form-bundle \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `form_bundle`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `form_bundle` — 서식 묶음 ZIP

## 입력과 호출 예시

### `form_bundle` — 서식 묶음 ZIP

Generate up to 10 Korean forms in one call and return a single ZIP with the documents and an index file. 서식 여러 건을 한 번에 만들어 ZIP 하나로 받습니다. forms 배열의 각 항목은 form_document 와 같은 입력(form·text·data·format·signature_image·stamp_image)을 쓰며, 성공한 건만 합계 과금하고 실패 사유는 ZIP 안 _index.txt 에 남깁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `forms` | array | 필수 | 최대 10건. 각 항목은 {form, text, data, format, signature_image, stamp_image} |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_document_batch \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"forms":[]}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
