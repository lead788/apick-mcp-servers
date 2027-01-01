---
name: apick-cash-receipt-deduction
description: "현금영수증 소득공제 내역을 휴대폰 승인으로 접수하고 결과를 받습니다. Use when the user asks for: 현금영수증, 소득공제, 현금영수증발급, 매출내역, 매입내역. (APICK MCP: Cash receipt deduction statement request and result lookup via phone approval)"
---

# APICK Cash Receipt Deduction

현금영수증 소득공제 내역을 휴대폰 승인으로 접수하고 결과를 받습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-cash-receipt-deduction https://apick.app/mcp/cash-receipt-deduction \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_cash_receipt_deduction`, `get_cash_receipt_deduction`, `req_cash_receipt_issue`, `get_cash_receipt_issue`, `req_cash_receipt_cancel`, `get_cash_receipt_cancel` 외 14개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_cash_receipt_deduction` — 현금영수증 소득공제 내역 인증 요청
- `get_cash_receipt_deduction` — 현금영수증 소득공제 내역 결과
- `req_cash_receipt_issue` — 현금영수증 발급 인증 요청
- `get_cash_receipt_issue` — 현금영수증 발급 결과
- `req_cash_receipt_cancel` — 현금영수증 취소 인증 요청
- `get_cash_receipt_cancel` — 현금영수증 취소 결과
- `req_cash_receipt_amend` — 현금영수증 정정 인증 요청
- `get_cash_receipt_amend` — 현금영수증 정정 결과
- `req_cash_receipt_list` — 현금영수증 발급내역 조회 인증 요청
- `get_cash_receipt_list` — 현금영수증 발급내역 조회 결과
- `req_franchise_sales_total` — 가맹점 매출내역 누계 조회 인증 요청
- `get_franchise_sales_total` — 가맹점 매출내역 누계 조회 결과
- `req_biz_purchase_total` — 사업자 매입내역 누계 조회 인증 요청
- `get_biz_purchase_total` — 사업자 매입내역 누계 조회 결과
- `req_consumer_usage_total` — 소비자 사용내역 누계 조회 인증 요청
- `get_consumer_usage_total` — 소비자 사용내역 누계 조회 결과
- `req_business_sales` — 사업자 매출조회 인증 요청
- `get_business_sales` — 사업자 매출조회 결과
- `req_business_purchase` — 사업자 매입조회 인증 요청
- `get_business_purchase` — 사업자 매입조회 결과

## 입력과 호출 예시

### `req_cash_receipt_deduction` — 현금영수증 소득공제 내역 인증 요청

현금영수증 소득공제 내역을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_deduction에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `incomeYears` | integer | 선택 | 소득공제 조회 연수 (1~3, 생략 시 1) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_cash_receipt_deduction \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_cash_receipt_deduction` — 현금영수증 소득공제 내역 결과

req_cash_receipt_deduction의 transactionId로 승인 상태와 현금영수증 소득공제 내역 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.cashReceiptDeduction에 있으며 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_cash_receipt_deduction 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_cash_receipt_deduction \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_cash_receipt_issue` — 현금영수증 발급 인증 요청

현금영수증 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_issue에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `receipt_no` | string | 필수 | 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | number | 필수 | 총 거래금액(원) |
| `idempotency_key` | string | 필수 | 같은 발급을 두 번 처리하지 않게 하는 요청 키 |
| `purpose` | string | 선택 | 용도구분 0 소득공제 · 1 지출증빙. 기본 0 |
| `transaction_type` | string | 선택 | 거래유형 01 과세 · 02 면세 · 03 간이. 기본 01 |
| `transaction_date` | string | 선택 | 거래일자 8자리. 없으면 오늘 |
| `memo` | string | 선택 | 거래 메모 |
| `tin` | string | 선택 | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_cash_receipt_issue \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","receipt_no":"<receipt_no>","amount":1,"idempotency_key":"<idempotency_key>"}'
```

### `get_cash_receipt_issue` — 현금영수증 발급 결과

req_cash_receipt_issue의 transactionId로 승인 상태와 현금영수증 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_cash_receipt_issue 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_cash_receipt_issue \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_cash_receipt_cancel` — 현금영수증 취소 인증 요청

현금영수증 취소를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_cancel에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `approval_no` | string | 필수 | 당초 발급 승인번호 |
| `cancel_reason` | string | 선택 | 취소사유 1 거래취소 · 2 발급오류 · 3 기타. 기본 1 |
| `origin_transaction_date` | string | 선택 | 당초 거래일자 8자리. 없으면 발급내역에서 찾는다 |
| `receipt_no` | string | 필수 | 당초 발급 때 쓴 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | number | 선택 | 당초 총 거래금액. 없으면 발급내역 값 |
| `purpose` | string | 선택 | 용도구분 0 소득공제 · 1 지출증빙. 없으면 발급내역 값 |
| `lookup_from` | string | 선택 | 당초 거래를 찾을 조회 시작일 8자리. 없으면 최근 31일을 최신부터 찾는다 |
| `lookup_to` | string | 선택 | 당초 거래를 찾을 조회 종료일 8자리. 없으면 조회 시작일까지 |
| `tin` | string | 선택 | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_cash_receipt_cancel \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","approval_no":"<approval_no>","receipt_no":"<receipt_no>"}'
```

### `get_cash_receipt_cancel` — 현금영수증 취소 결과

req_cash_receipt_cancel의 transactionId로 승인 상태와 현금영수증 취소 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_cash_receipt_cancel 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_cash_receipt_cancel \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_cash_receipt_amend` — 현금영수증 정정 인증 요청

현금영수증 정정을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_amend에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `approval_no` | string | 필수 | 당초 발급 승인번호 |
| `receipt_no` | string | 필수 | 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | number | 필수 | 정정할 총 거래금액(원) |
| `purpose` | string | 선택 | 용도구분 0 소득공제 · 1 지출증빙. 기본 0 |
| `transaction_type` | string | 선택 | 거래유형 01 과세 · 02 면세 · 03 간이. 기본 01 |
| `tin` | string | 선택 | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_cash_receipt_amend \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","approval_no":"<approval_no>","receipt_no":"<receipt_no>","amount":1}'
```

### `get_cash_receipt_amend` — 현금영수증 정정 결과

req_cash_receipt_amend의 transactionId로 승인 상태와 현금영수증 정정 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_cash_receipt_amend 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_cash_receipt_amend \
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
