---
name: apick-form-preview
description: "자유 문장과 정형 필드를 서식에 맞춰 해석한 결과, 비어 있는 필수 항목, 잘못된 형식을 파일 생성 없이 돌려줍니다. 값을 고친 뒤 form_document 로 문서를 만듭니다. Use when the user asks for: 서식 인식 미리보기, form preview. (APICK MCP: Preview how a Korean form would be filled from free-form text or explicit fields without...)"
---

# APICK 서식 인식 미리보기

자유 문장과 정형 필드를 서식에 맞춰 해석한 결과, 비어 있는 필수 항목, 잘못된 형식을 파일 생성 없이 돌려줍니다. 값을 고친 뒤 form_document 로 문서를 만듭니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-form-preview https://apick.app/mcp/form-preview \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `form_preview`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `form_preview` — 서식 인식 미리보기

## 입력과 호출 예시

### `form_preview` — 서식 인식 미리보기

Preview how a Korean form would be filled from free-form text or explicit fields without generating a file (free, no charge). 자유 문장과 정형 필드를 서식에 맞춰 해석한 결과, 비어 있는 필수 항목, 잘못된 형식을 파일 생성 없이 돌려줍니다. 값을 고친 뒤 form_document 로 문서를 만듭니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `form` | string | 필수 | 서식 키 (예: re_lease_housing). 전체 목록은 form_list |
| `text` | string | 선택 | 자유 문장. 라벨 없이도 전화·주소·금액·날짜를 형식으로 인식합니다 |
| `data` | object | 선택 | 정형 필드. 같은 키는 text 보다 우선합니다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_preview \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"form":"<form>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
