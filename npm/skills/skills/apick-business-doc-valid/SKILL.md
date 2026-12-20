---
name: apick-business-doc-valid
description: "사업자등록증 등 사업자 서류 OCR 텍스트를 판독해 등록번호 형식·검증숫자를 검사하고 예/아니오로 답합니다. 거래처 등록·온보딩 검증에 씁니다. 서류를 판독해 검사했으면 과금됩니다. 종류를 찾지 못하거나 핵심 항목이 없으면 과금되지 않습니다. Use when the user asks for: 사업자 서류 유효 확인, business doc valid. (APICK MCP: Check a business document OCR text parses and passes registration-number checks.)"
---

# APICK 사업자 서류 유효 확인

사업자등록증 등 사업자 서류 OCR 텍스트를 판독해 등록번호 형식·검증숫자를 검사하고 예/아니오로 답합니다. 거래처 등록·온보딩 검증에 씁니다. 서류를 판독해 검사했으면 과금됩니다. 종류를 찾지 못하거나 핵심 항목이 없으면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-business-doc-valid https://apick.app/mcp/business-doc-valid \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `business_doc_valid`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `business_doc_valid` — 사업자 서류 유효 확인

## 입력과 호출 예시

### `business_doc_valid` — 사업자 서류 유효 확인

Check a business document OCR text parses and passes registration-number checks. 사업자등록증 등 사업자 서류 OCR 텍스트를 판독해 등록번호 형식·검증숫자를 검사하고 예/아니오로 답합니다. 거래처 등록·온보딩 검증에 씁니다. 서류를 판독해 검사했으면 과금됩니다. 종류를 찾지 못하거나 핵심 항목이 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 필수 | 사업자 서류 전체 OCR 텍스트. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/business_doc_valid \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"text":"<text>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
