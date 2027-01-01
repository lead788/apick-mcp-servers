---
name: apick-income-tax-records
description: "종합소득세 신고 이력, 근로·사업 소득, 고용 정보, 소득 증빙 묶음을 조회합니다. Use when the user asks for: 소득금액증명, 세금신고, 근로소득, 고용정보, 근로소득지급명세서, 국세납부내역. (APICK MCP: Income and tax return history, employment status and income certificate bundles)"
---

# APICK Income Tax Records

종합소득세 신고 이력, 근로·사업 소득, 고용 정보, 소득 증빙 묶음을 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-income-tax-records https://apick.app/mcp/income-tax-records \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_tax_return_history`, `get_tax_return_history`, `req_employment`, `get_employment`, `req_personal_income`, `get_personal_income` 외 20개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_tax_return_history` — 국세 신고내역 조회 인증 요청
- `get_tax_return_history` — 국세 신고내역 조회 결과
- `req_employment` — 재직·보험료 확인 인증 요청
- `get_employment` — 재직·보험료 확인 결과
- `req_personal_income` — 금융소득(이자·배당) 조회 인증 요청
- `get_personal_income` — 금융소득(이자·배당) 조회 결과
- `req_income_cert_bundle` — 소득 증빙서류 통합발급 인증 요청
- `get_income_cert_bundle` — 소득 증빙서류 통합발급 결과
- `req_income_by_payer` — 일용·간이·용역 소득내역 인증 요청
- `get_income_by_payer` — 일용·간이·용역 소득내역 결과
- `req_income_data_check` — 소득자료 확인 인증 요청
- `get_income_data_check` — 소득자료 확인 결과
- `req_withholding_submit_history` — 지급명세서 제출내역조회 인증 요청
- `get_withholding_submit_history` — 지급명세서 제출내역조회 결과
- `req_wage_income_statement` — 근로소득지급명세서 조회 인증 요청
- `get_wage_income_statement` — 근로소득지급명세서 조회 결과
- `req_tax_payment_history` — 국세 납부·환급·체납조회 인증 요청
- `get_tax_payment_history` — 국세 납부·환급·체납조회 결과
- `req_tax_return_pdf` — 국세 신고서 원본 PDF 인증 요청
- `get_tax_return_pdf` — 국세 신고서 원본 PDF 결과
- `req_income_bundle` — 소득 통합조회 인증 요청
- `get_income_bundle` — 소득 통합조회 결과
- `req_tax_bundle` — 국세 신고·납부 통합조회 인증 요청
- `get_tax_bundle` — 국세 신고·납부 통합조회 결과
- `req_pkg_year_end_tax_check` — 연말정산·종소세 패키지 인증 요청
- `get_pkg_year_end_tax_check` — 연말정산·종소세 패키지 결과

## 입력과 호출 예시

### `req_tax_return_history` — 국세 신고내역 조회 인증 요청

국세 신고내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_return_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `years` | integer | 선택 | 신고내역 조회 연수 (1~10, 생략 시 1) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_tax_return_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_tax_return_history` — 국세 신고내역 조회 결과

req_tax_return_history의 transactionId로 승인 상태와 국세 신고내역 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.taxReturnHistory에 있으며 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_tax_return_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_tax_return_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_employment` — 재직·보험료 확인 인증 요청

재직·보험료 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_employment에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `insuranceYears` | integer | 선택 | 보험료 조회 연수 (1~3, 생략 시 1) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_employment \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_employment` — 재직·보험료 확인 결과

req_employment의 transactionId로 승인 상태와 재직·보험료 확인 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.employment에 있으며 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_employment 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_employment \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_personal_income` — 금융소득(이자·배당) 조회 인증 요청

금융소득(이자·배당) 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_personal_income에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `incomeYears` | integer | 선택 | 소득 조회 연수 (1~5, 생략 시 1) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_personal_income \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_personal_income` — 금융소득(이자·배당) 조회 결과

req_personal_income의 transactionId로 승인 상태와 금융소득(이자·배당) 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.personalIncome에 있으며 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_personal_income 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_personal_income \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_income_cert_bundle` — 소득 증빙서류 통합발급 인증 요청

소득 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 2종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `year` | string | 필수 | 귀속연도 4자리 (최근 5년, 예: 2025) |
| `use_purpose` | string | 필수 | 사용용도 코드 2자리 (예: 99 기타) |
| `submit_to` | string | 필수 | 제출처 코드 2자리 (예: 99 기타) |
| `delivery` | string | 필수 | 교부방법 (06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 |
| `format` | string | 선택 | 응답 형식 (pdf=PDF base64만·json=PDF를 읽은 값만·both=둘 다, 생략 시 both). 대화형 사용은 응답이 작은 json 을 권장 |
| `quantity` | integer | 선택 | 발급 희망 수량 (1~5, 생략 시 1) |
| `email` | string | 선택 | 수령 이메일 (선택, 생략 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호 (delivery=04 일 때 필수) |
| `wallet_address` | string | 선택 | 전자문서지갑 주소 (delivery=12 일 때 필수) |
| `amount_open_yn` | string | 선택 | 소득금액증명 금액 공개 여부 (Y/N) |
| `income_source_open_yn` | string | 선택 | 소득금액증명 소득발생처 공개 여부 (Y/N) |
| `withholding_all_print_yn` | string | 선택 | 소득금액증명 원천징수의무자 전체 표시 (Y/N) |
| `address_open_yn` | string | 선택 | 주소 공개 여부 (Y/N) |
| `resno_open_yn` | string | 선택 | 주민등록번호 공개 여부 (Y/N) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_income_cert_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","year":"<year>","use_purpose":"<use_purpose>","submit_to":"<submit_to>","delivery":"<delivery>"}'
```

### `get_income_cert_bundle` — 소득 증빙서류 통합발급 결과

req_income_cert_bundle의 transactionId로 승인 상태와 소득 증빙서류 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 증명마다 result.incomeAmountCert·result.pensionCreditCert에 따로 있습니다. 일부만 발급되면 status가 PARTIAL_SUCCESS이며 결과 단가는 그대로 청구되고, 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_income_cert_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_income_cert_bundle \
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
