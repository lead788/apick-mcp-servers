---
name: apick-form-list
description: "서식 자동작성에서 만들 수 있는 200종 서식의 키·이름·분류·필드 수와 제공 상태(status: 서비스·준비중, available)를 돌려줍니다. available=false 인 준비중 서식은 form_document 가 FORM_PREPARING 으로 거절하고(무과금), form_bundle 은 ZIP 의 _index.txt 에 실패로 적습니다. 문서를 만들기 전에 form 키를 고를 때 씁니다. category 로 분류를, keyword 로 이름·용도를 좁힐 수 있습니다. Use when the user asks for: 서식 목록, form list. (APICK MCP: List the Korean form documents that form_document can generate, with category, purpose, field...)"
---

# APICK 서식 목록

서식 자동작성에서 만들 수 있는 200종 서식의 키·이름·분류·필드 수와 제공 상태(status: 서비스·준비중, available)를 돌려줍니다. available=false 인 준비중 서식은 form_document 가 FORM_PREPARING 으로 거절하고(무과금), form_bundle 은 ZIP 의 _index.txt 에 실패로 적습니다. 문서를 만들기 전에 form 키를 고를 때 씁니다. category 로 분류를, keyword 로 이름·용도를 좁힐 수 있습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-form-list https://apick.app/mcp/form-list \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `form_list`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `form_list` — 서식 목록

## 입력과 호출 예시

### `form_list` — 서식 목록

List the Korean form documents that form_document can generate, with category, purpose, field counts, and availability status (free, no charge). 서식 자동작성에서 만들 수 있는 200종 서식의 키·이름·분류·필드 수와 제공 상태(status: 서비스·준비중, available)를 돌려줍니다. available=false 인 준비중 서식은 form_document 가 FORM_PREPARING 으로 거절하고(무과금), form_bundle 은 ZIP 의 _index.txt 에 실패로 적습니다. 문서를 만들기 전에 form 키를 고를 때 씁니다. category 로 분류를, keyword 로 이름·용도를 좁힐 수 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `category` | string | 선택 | 분류 이름 (예: 노무, 부동산, 사업). 생략하면 전체 |
| `keyword` | string | 선택 | 서식 이름·키·용도 검색어 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/form_list \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
