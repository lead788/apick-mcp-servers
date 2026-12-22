---
name: apick-req-landlord-tax-arrears-check
description: "임대인 국세 체납 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_landlord_tax_arrears_check에 전달하세요. 같은 대상을 반복 접수하지 마세요. Use when the user asks for: 임대인 국세 체납 확인 접수, req landlord tax arrears check. (APICK MCP: APICK Korean API: req landlord tax arrears check)"
---

# APICK 임대인 국세 체납 확인 접수

임대인 국세 체납 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_landlord_tax_arrears_check에 전달하세요. 같은 대상을 반복 접수하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-landlord-tax-arrears-check https://apick.app/mcp/req-landlord-tax-arrears-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_landlord_tax_arrears_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_landlord_tax_arrears_check` — 임대인 국세 체납 확인 접수

## 입력과 호출 예시

### `req_landlord_tax_arrears_check` — 임대인 국세 체납 확인 접수

임대인 국세 체납 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_landlord_tax_arrears_check에 전달하세요. 같은 대상을 반복 접수하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `business_no` | string | 필수 | 사업자등록번호 10자리 |
| `year` | string | 필수 | 수납기간 연도 4자리(최근 5년) |
| `start_month` | string | 선택 | 수납기간 시작월 2자리(01~12, 생략 시 01) |
| `end_month` | string | 선택 | 수납기간 종료월 2자리(01~12, 생략 시 12) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_landlord_tax_arrears_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"business_no":"<business_no>","year":"<year>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
