---
name: apick-req-immigration-fact-cert
description: "출입국에 관한 사실증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_immigration_fact_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. Use when the user asks for: 출입국에 관한 사실증명 발급 인증 요청, req immigration fact cert. (APICK MCP: APICK Korean API: req immigration fact cert)"
---

# APICK 출입국에 관한 사실증명 발급 인증 요청

출입국에 관한 사실증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_immigration_fact_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-req-immigration-fact-cert https://apick.app/mcp/req-immigration-fact-cert \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_immigration_fact_cert`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_immigration_fact_cert` — 출입국에 관한 사실증명 발급 인증 요청

## 입력과 호출 예시

### `req_immigration_fact_cert` — 출입국에 관한 사실증명 발급 인증 요청

출입국에 관한 사실증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_immigration_fact_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `period_start` | string | 필수 | 기록 대조 시작일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2020-10-10 |
| `period_end` | string | 필수 | 기록 대조 종료일. YYYYMMDD 또는 YYYY-MM-DD. 예: 2023-01-01 |
| `english_name` | string | 선택 | 영문명 병기 여부 Y/N. 기본 N |
| `show_rrno_back` | string | 선택 | 주민등록번호 뒷자리 표시 여부 Y/N. 기본 Y |
| `sailor_record` | string | 선택 | 선원기록 포함 여부 Y/N. 기본 N |
| `north_korea_visit` | string | 선택 | 남북왕래 기록 포함 여부 Y/N. 기본 N |
| `immigration_record` | string | 선택 | 출입국 기록 포함 여부 Y/N. 기본 Y |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_immigration_fact_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","period_start":"<period_start>","period_end":"<period_end>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
