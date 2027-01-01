---
name: apick-pension-records
description: "국민연금 가입·경력·납부·수령·공제 증명서와 가입 내역을 접수·조회합니다. Use when the user asks for: 국민연금, 연금가입증명, 연금납부, 연금경력. (APICK MCP: National pension join, career, payment and tax certificates via phone approval)"
---

# APICK Pension Records

국민연금 가입·경력·납부·수령·공제 증명서와 가입 내역을 접수·조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-pension-records https://apick.app/mcp/pension-records \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_nps_join_history`, `get_nps_join_history`, `req_nps_deduction_cert`, `get_nps_deduction_cert`, `req_nps_career_history`, `get_nps_career_history` 외 24개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_nps_join_history` — 국민연금 가입내역 조회 인증 요청
- `get_nps_join_history` — 국민연금 가입내역 조회 결과
- `req_nps_deduction_cert` — 국민연금 소득공제용 납부확인서 인증 요청
- `get_nps_deduction_cert` — 국민연금 소득공제용 납부확인서 결과
- `req_nps_career_history` — 국민연금 경력 이력 조회 인증 요청
- `get_nps_career_history` — 국민연금 경력 이력 조회 결과
- `req_nps_join_cert` — 국민연금 가입자 가입증명 발급 인증 요청
- `get_nps_join_cert` — 국민연금 가입자 가입증명 발급 결과
- `req_nps_career_cert` — 국민연금 연금산정용 가입내역 확인서 발급 인증 요청
- `get_nps_career_cert` — 국민연금 연금산정용 가입내역 확인서 발급 결과
- `req_nps_lump_sum_cert` — 국민연금 일시금 지급내역 발급 인증 요청
- `get_nps_lump_sum_cert` — 국민연금 일시금 지급내역 발급 결과
- `req_nps_rehabilitation_cert` — 국민연금 개인회생 신청용 확인서 발급 인증 요청
- `get_nps_rehabilitation_cert` — 국민연금 개인회생 신청용 확인서 발급 결과
- `req_nps_pension_tax_cert` — 국민연금 연금소득 원천징수영수증 발급 인증 요청
- `get_nps_pension_tax_cert` — 국민연금 연금소득 원천징수영수증 발급 결과
- `req_nps_pension_payment_cert` — 국민연금 수급증명서 재발급 인증 요청
- `get_nps_pension_payment_cert` — 국민연금 수급증명서 재발급 결과
- `req_nps_member_cert` — 국민연금 가입자증명서 발급 인증 요청
- `get_nps_member_cert` — 국민연금 가입자증명서 발급 결과
- `req_nps_paid_cert` — 국민연금보험료 납부확인서 발급 인증 요청
- `get_nps_paid_cert` — 국민연금보험료 납부확인서 발급 결과
- `req_nps_contribution_unpaid_cert` — 국민연금보험료 미납증명 발급 인증 요청
- `get_nps_contribution_unpaid_cert` — 국민연금보험료 미납증명 발급 결과
- `req_nps_bundle` — 국민연금 통합조회 인증 요청
- `get_nps_bundle` — 국민연금 통합조회 결과
- `req_nps_cert_bundle` — 국민연금 증명서 통합발급 인증 요청
- `get_nps_cert_bundle` — 국민연금 증명서 통합발급 결과
- `req_nps_insolvency_bundle` — 개인회생 국민연금 증빙 통합발급 인증 요청
- `get_nps_insolvency_bundle` — 개인회생 국민연금 증빙 통합발급 결과

## 입력과 호출 예시

### `req_nps_join_history` — 국민연금 가입내역 조회 인증 요청

국민연금 가입내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_join_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `from` | string | 선택 | 조회 시작 월 (YYYY-MM, 선택) |
| `to` | string | 선택 | 조회 종료 월 (YYYY-MM, 선택) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_nps_join_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_nps_join_history` — 국민연금 가입내역 조회 결과

req_nps_join_history의 transactionId로 승인 상태와 국민연금 가입내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsJoinHistory에 있으며 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_nps_join_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_nps_join_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_nps_deduction_cert` — 국민연금 소득공제용 납부확인서 인증 요청

국민연금 소득공제용 납부확인서를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_deduction_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `years` | integer | 선택 | 납부확인서 조회 연수 (1~5, 생략 시 1) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_nps_deduction_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_nps_deduction_cert` — 국민연금 소득공제용 납부확인서 결과

req_nps_deduction_cert의 transactionId로 승인 상태와 국민연금 소득공제용 납부확인서 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsDeductionCert에 있으며 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_nps_deduction_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_nps_deduction_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_nps_career_history` — 국민연금 경력 이력 조회 인증 요청

국민연금 경력 이력 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_career_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `from` | string | 선택 | 조회 시작 월 (YYYY-MM, 선택) |
| `to` | string | 선택 | 조회 종료 월 (YYYY-MM, 선택) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_nps_career_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_nps_career_history` — 국민연금 경력 이력 조회 결과

req_nps_career_history의 transactionId로 승인 상태와 국민연금 경력 이력 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsCareerHistory에 있으며 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_nps_career_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_nps_career_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_nps_join_cert` — 국민연금 가입자 가입증명 발급 인증 요청

국민연금 가입자 가입증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_join_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `lang` | string | 선택 | 발급 언어 (K 국문·E 영문, 생략 시 K) |
| `purpose` | string | 선택 | 발급 용도 (01 개인 확인용·02 공공기관 제출용·03 금융기관 제출용·04 기타, 생략 시 01) |
| `pdf` | boolean | 선택 | true 이면 증명서 PDF를 함께 발급 (생략 시 조회값만) |
| `format` | string | 선택 | 응답 형식 (json=조회값만·pdf=PDF base64만·both=둘 다, 생략 시 json). 대화형 사용은 응답이 작은 json 을 권장 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_nps_join_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_nps_join_cert` — 국민연금 가입자 가입증명 발급 결과

req_nps_join_cert의 transactionId로 승인 상태와 국민연금 가입자 가입증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.npsJoinCert에 있으며 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_nps_join_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_nps_join_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
