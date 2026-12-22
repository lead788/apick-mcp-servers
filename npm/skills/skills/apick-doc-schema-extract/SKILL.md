---
name: apick-doc-schema-extract
description: "문서 텍스트와 추출할 필드 목록을 보내면 각 필드의 값을 JSON으로 뽑아 줍니다. 계약서·신청서·영수증 자동화의 입력 정리에 씁니다. 제출된 문서 텍스트로 필드를 하나 이상 추출하면 과금됩니다. 입력이 비었거나 추출 결과가 없으면 과금되지 않습니다. Use when the user asks for: 문서 스키마 값 추출, doc schema extract. (APICK MCP: Extract specified fields from document text as JSON.)"
---

# APICK 문서 스키마 값 추출

문서 텍스트와 추출할 필드 목록을 보내면 각 필드의 값을 JSON으로 뽑아 줍니다. 계약서·신청서·영수증 자동화의 입력 정리에 씁니다. 제출된 문서 텍스트로 필드를 하나 이상 추출하면 과금됩니다. 입력이 비었거나 추출 결과가 없으면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-doc-schema-extract https://apick.app/mcp/doc-schema-extract \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `doc_schema_extract`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `doc_schema_extract` — 문서 스키마 값 추출

## 입력과 호출 예시

### `doc_schema_extract` — 문서 스키마 값 추출

Extract specified fields from document text as JSON. 문서 텍스트와 추출할 필드 목록을 보내면 각 필드의 값을 JSON으로 뽑아 줍니다. 계약서·신청서·영수증 자동화의 입력 정리에 씁니다. 제출된 문서 텍스트로 필드를 하나 이상 추출하면 과금됩니다. 입력이 비었거나 추출 결과가 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 추출할 문서 텍스트(최대 12000자). |
| `fields` | array | 필수 | 추출할 필드 이름 목록(최대 40개). schema.properties 로 대신할 수 있습니다. |
| `schema` | object | 선택 | JSON 스키마 객체. properties 키를 필드 이름으로 사용합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/doc_schema_extract \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>","fields":[]}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
