---
name: apick-card-ibk
description: "IBK기업은행 법인카드의 카드목록·이용내역 등 자료를 동의를 받아 조회합니다. Use when the user asks for: IBK기업은행, 법인카드, 카드이용내역, 카드한도. (APICK MCP: IBK corporate card list, usage history and billing lookups with user consent)"
---

# APICK IBK Corporate Cards

IBK기업은행 법인카드의 카드목록·이용내역 등 자료를 동의를 받아 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-card-ibk https://apick.app/mcp/card-ibk \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_ibk_biz_card_list`, `get_ibk_biz_card_list`, `req_ibk_biz_card_limit`, `get_ibk_biz_card_limit`, `req_ibk_biz_card_transaction_history`, `get_ibk_biz_card_transaction_history` 외 14개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_ibk_biz_card_list` — IBK기업은행 법인카드 목록조회 인증 요청
- `get_ibk_biz_card_list` — IBK기업은행 법인카드 목록조회 결과
- `req_ibk_biz_card_limit` — IBK기업은행 법인카드 한도조회 인증 요청
- `get_ibk_biz_card_limit` — IBK기업은행 법인카드 한도조회 결과
- `req_ibk_biz_card_transaction_history` — IBK기업은행 법인카드 이용내역조회 인증 요청
- `get_ibk_biz_card_transaction_history` — IBK기업은행 법인카드 이용내역조회 결과
- `req_ibk_biz_card_transaction_detail` — IBK기업은행 법인카드 이용내역상세조회 인증 요청
- `get_ibk_biz_card_transaction_detail` — IBK기업은행 법인카드 이용내역상세조회 결과
- `req_ibk_biz_monthly_usage` — IBK기업은행 법인카드 월별 결제금액조회 인증 요청
- `get_ibk_biz_monthly_usage` — IBK기업은행 법인카드 월별 결제금액조회 결과
- `req_ibk_biz_next_payment` — IBK기업은행 법인카드 이번 결제예정금액조회 인증 요청
- `get_ibk_biz_next_payment` — IBK기업은행 법인카드 이번 결제예정금액조회 결과
- `req_ibk_biz_statement` — IBK기업은행 법인카드 이용대금명세서조회 인증 요청
- `get_ibk_biz_statement` — IBK기업은행 법인카드 이용대금명세서조회 결과
- `req_ibk_biz_overdue` — IBK기업은행 법인카드 연체현황조회 인증 요청
- `get_ibk_biz_overdue` — IBK기업은행 법인카드 연체현황조회 결과
- `req_ibk_biz_slip_history` — IBK기업은행 법인카드 매출표매입내역조회 인증 요청
- `get_ibk_biz_slip_history` — IBK기업은행 법인카드 매출표매입내역조회 결과
- `req_ibk_biz_transit_history` — IBK기업은행 법인카드 교통·하이패스 이용내역조회 인증 요청
- `get_ibk_biz_transit_history` — IBK기업은행 법인카드 교통·하이패스 이용내역조회 결과

## 입력과 호출 예시

### `req_ibk_biz_card_list` — IBK기업은행 법인카드 목록조회 인증 요청

IBK기업은행 법인카드 목록조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_ibk_biz_card_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_ibk_biz_card_list \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_ibk_biz_card_list` — IBK기업은행 법인카드 목록조회 결과

req_ibk_biz_card_list의 transactionId로 승인 상태와 IBK기업은행 법인카드 목록조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_ibk_biz_card_list 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_ibk_biz_card_list \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_ibk_biz_card_limit` — IBK기업은행 법인카드 한도조회 인증 요청

IBK기업은행 법인카드 한도조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_ibk_biz_card_limit에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `cardNumber` | string | 선택 | 조회할 카드번호(하이픈 유무 무관). 없으면 첫 번째 카드 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_ibk_biz_card_limit \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_ibk_biz_card_limit` — IBK기업은행 법인카드 한도조회 결과

req_ibk_biz_card_limit의 transactionId로 승인 상태와 IBK기업은행 법인카드 한도조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_ibk_biz_card_limit 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_ibk_biz_card_limit \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_ibk_biz_card_transaction_history` — IBK기업은행 법인카드 이용내역조회 인증 요청

IBK기업은행 법인카드 이용내역조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_ibk_biz_card_transaction_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `cardNumber` | string | 필수 | 조회할 카드번호(하이픈 유무 무관) |
| `startDate` | string | 선택 | 조회 시작일 YYYYMMDD 또는 YYYY-MM-DD. 없으면 종료일 3개월 전 |
| `endDate` | string | 선택 | 조회 종료일 YYYYMMDD 또는 YYYY-MM-DD. 없으면 오늘 |
| `page` | string | 선택 | 결과 페이지 번호(1부터 시작, 기본 1) |
| `pageSize` | string | 선택 | 페이지당 건수(기본 50, 최대 500) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_ibk_biz_card_transaction_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","cardNumber":"<cardNumber>"}'
```

### `get_ibk_biz_card_transaction_history` — IBK기업은행 법인카드 이용내역조회 결과

req_ibk_biz_card_transaction_history의 transactionId로 승인 상태와 IBK기업은행 법인카드 이용내역조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_ibk_biz_card_transaction_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_ibk_biz_card_transaction_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_ibk_biz_card_transaction_detail` — IBK기업은행 법인카드 이용내역상세조회 인증 요청

IBK기업은행 법인카드 이용내역상세조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_ibk_biz_card_transaction_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `cardNumber` | string | 필수 | 조회할 카드번호(하이픈 유무 무관) |
| `approvalNo` | string | 필수 | 조회할 승인번호 |
| `startDate` | string | 선택 | 조회 시작일 YYYYMMDD 또는 YYYY-MM-DD. 없으면 종료일 3개월 전 |
| `endDate` | string | 선택 | 조회 종료일 YYYYMMDD 또는 YYYY-MM-DD. 없으면 오늘 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_ibk_biz_card_transaction_detail \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","cardNumber":"<cardNumber>","approvalNo":"<approvalNo>"}'
```

### `get_ibk_biz_card_transaction_detail` — IBK기업은행 법인카드 이용내역상세조회 결과

req_ibk_biz_card_transaction_detail의 transactionId로 승인 상태와 IBK기업은행 법인카드 이용내역상세조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_ibk_biz_card_transaction_detail 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_ibk_biz_card_transaction_detail \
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
