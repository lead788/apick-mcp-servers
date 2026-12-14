---
name: apick-form-ai-fill
description: "상황을 문장으로 적으면 서식 항목에 맞는 값을 골라 채우고, 경위·사유 같은 서술 항목은 적은 사실만으로 문장을 다듬어 돌려줍니다. 글에 없는 이름·번호·금액·날짜는 만들지 않고 빈칸으로 남깁니다. 결과 values 를 form_document 의 data 로 넘기면 문서가 만들어집니다. 요청당 20P, 처리하지 못하면 차감하지 않습니다. Use when the user asks for: 서식 AI 채우기, form ai fill. (APICK MCP: Read a plain-language description of a situation and fill the fields of one Korean form...)"
---

# APICK 서식 AI 채우기

상황을 문장으로 적으면 서식 항목에 맞는 값을 골라 채우고, 경위·사유 같은 서술 항목은 적은 사실만으로 문장을 다듬어 돌려줍니다. 글에 없는 이름·번호·금액·날짜는 만들지 않고 빈칸으로 남깁니다. 결과 values 를 form_document 의 data 로 넘기면 문서가 만들어집니다. 요청당 20P, 처리하지 못하면 차감하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-form-ai-fill https://apick.app/mcp/form-ai-fill \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `form_ai_fill`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `form_ai_fill` — 서식 AI 채우기

## 입력과 호출 예시

### `form_ai_fill` — 서식 AI 채우기

Read a plain-language description of a situation and fill the fields of one Korean form document, returning the values only (no file). 상황을 문장으로 적으면 서식 항목에 맞는 값을 골라 채우고, 경위·사유 같은 서술 항목은 적은 사실만으로 문장을 다듬어 돌려줍니다. 글에 없는 이름·번호·금액·날짜는 만들지 않고 빈칸으로 남깁니다. 결과 values 를 form_document 의 data 로 넘기면 문서가 만들어집니다. 요청당 20P, 처리하지 못하면 차감하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `form` | string | 필수 | 서식 키 (예: hr_written_explanation, labor_contract_standard). 전체 목록은 form_list(무료) |
| `text` | string | 필수 | 상황 설명 문장. 예: (주)에이픽 김철수 대리가 11월 3일 고객 자료를 잘못 보냈다 |
| `data` | object | 선택 | 이미 정한 값. 이 값은 그대로 두고 나머지만 채웁니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_ai_fill \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"form":"<form>","text":"<text>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
