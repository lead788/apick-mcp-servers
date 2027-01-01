---
name: apick-tax-certificates
description: "개인·사업자 세무 증빙서류(사업자 증빙 묶음, 세무 서류 묶음)를 발급·조회합니다. Use when the user asks for: 세무증빙, 납세증명, 사업자증빙, 세무서류묶음, 소득금액증명, 납세증명서, 사업자등록증명, 폐업사실증명. (APICK MCP: Business tax certificate and tax document bundles for individuals and businesses)"
---

# APICK Tax Certificates

개인·사업자 세무 증빙서류(사업자 증빙 묶음, 세무 서류 묶음)를 발급·조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-tax-certificates https://apick.app/mcp/tax-certificates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_business_cert_bundle`, `get_business_cert_bundle`, `req_hometax_bundle`, `get_hometax_bundle`, `req_hometax_biz_bundle`, `get_hometax_biz_bundle` 외 28개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_business_cert_bundle` — 사업자 증빙서류 통합발급 인증 요청
- `get_business_cert_bundle` — 사업자 증빙서류 통합발급 결과
- `req_hometax_bundle` — 개인 국세 통합조회 인증 요청
- `get_hometax_bundle` — 개인 국세 통합조회 결과
- `req_hometax_biz_bundle` — 사업자 국세 통합조회 인증 요청
- `get_hometax_biz_bundle` — 사업자 국세 통합조회 결과
- `req_income_amount_cert` — 소득금액증명 발급 인증 요청
- `get_income_amount_cert` — 소득금액증명 발급 결과
- `req_pension_credit_cert` — 연금보험료등 소득세액 공제확인서 발급 인증 요청
- `get_pension_credit_cert` — 연금보험료등 소득세액 공제확인서 발급 결과
- `req_business_registration_cert` — 사업자등록증명 발급 인증 요청
- `get_business_registration_cert` — 사업자등록증명 발급 결과
- `req_vat_tax_base_cert` — 부가가치세 과세표준증명 발급 인증 요청
- `get_vat_tax_base_cert` — 부가가치세 과세표준증명 발급 결과
- `req_financial_statement_cert` — 표준재무제표증명 발급 인증 요청
- `get_financial_statement_cert` — 표준재무제표증명 발급 결과
- `req_fact_cert` — 납부내역증명(납세사실증명) 발급 인증 요청
- `get_fact_cert` — 납부내역증명(납세사실증명) 발급 결과
- `req_tax_clearance_cert` — 납세증명서 발급 인증 요청
- `get_tax_clearance_cert` — 납세증명서 발급 결과
- `req_closure_cert` — 폐업사실증명 발급 인증 요청
- `get_closure_cert` — 폐업사실증명 발급 결과
- `req_local_tax_clearance_cert` — 지방세 납세증명서 발급 인증 요청
- `get_local_tax_clearance_cert` — 지방세 납세증명서 발급 결과
- `req_local_tax_arrears_check` — 지방세 체납 확인 접수
- `get_local_tax_arrears_check` — 지방세 체납 확인 결과
- `req_landlord_tax_arrears_check` — 임대인 국세 체납 확인 접수
- `get_landlord_tax_arrears_check` — 임대인 국세 체납 확인 결과
- `req_local_tax_payment` — 지방세 납부·환급조회 인증 요청
- `get_local_tax_payment` — 지방세 납부·환급조회 결과
- `req_wetax_history` — 지방세 내역조회 인증 요청
- `get_wetax_history` — 지방세 내역조회 결과
- `req_nhis_premium_arrears_check` — 건강·연금보험료 체납 확인 인증 요청
- `get_nhis_premium_arrears_check` — 건강·연금보험료 체납 확인 결과

## 입력과 호출 예시

### `req_business_cert_bundle` — 사업자 증빙서류 통합발급 인증 요청

사업자 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 3종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `business_no` | string | 필수 | 사업자등록번호 10자리 (숫자만) |
| `year` | string | 필수 | 귀속연도 4자리 (최근 5년, 예: 2025) |
| `use_purpose` | string | 필수 | 사용용도 코드 2자리 (예: 99 기타) |
| `submit_to` | string | 필수 | 제출처 코드 2자리 (예: 99 기타) |
| `delivery` | string | 필수 | 교부방법 (06 프린터·10 화면·04 팩스·12 전자문서지갑). 문서는 응답으로 받으므로 보통 06 |
| `format` | string | 선택 | 응답 형식 (pdf=PDF base64만·json=PDF를 읽은 값만·both=둘 다, 생략 시 both). 대화형 사용은 응답이 작은 json 을 권장 |
| `quantity` | integer | 선택 | 발급 희망 수량 (1~5, 생략 시 1) |
| `email` | string | 선택 | 수령 이메일 (선택, 생략 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호 (delivery=04 일 때 필수) |
| `wallet_address` | string | 선택 | 전자문서지갑 주소 (delivery=12 일 때 필수) |
| `period` | string | 선택 | 부가가치세 과세표준증명 과세기간 (1=1기·2=2기·all=연간) |
| `engl_yn` | string | 선택 | 영문 증명 여부 (Y/N, 생략 시 N) |
| `agreed` | boolean | 선택 | 대표자 본인 확인 동의. bind_id 가 없으면 true 여야 접수되며, 빠지면 인증을 보내지 않고 무과금으로 거절 |
| `bind_id` | string | 선택 | 이전 사업자 조회 결과의 bind_id (같은 계정·같은 사업자등록번호, 90일 이내면 agreed 없이 접수) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_business_cert_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","business_no":"<business_no>","year":"<year>","use_purpose":"<use_purpose>","submit_to":"<submit_to>","delivery":"<delivery>"}'
```

### `get_business_cert_bundle` — 사업자 증빙서류 통합발급 결과

req_business_cert_bundle의 transactionId로 승인 상태와 사업자 증빙서류 통합발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 증명마다 result.businessRegistrationCert·result.vatTaxBaseCert·result.financialStatementCert에 따로 있습니다. 일부만 발급되면 status가 PARTIAL_SUCCESS이며 결과 단가는 그대로 청구되고, 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_business_cert_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_business_cert_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_hometax_bundle` — 개인 국세 통합조회 인증 요청

개인 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `products` | array | 필수 | 조회할 상품 키 (1개 이상). personal_income·cash_receipt_deduction·income_by_payer·income_data_check·tax_return_history·tax_payment_history·income_amount_cert·pension_credit_cert·fact_cert |
| `incomeYears` | integer | 선택 | 소득·현금영수증 조회 연수 (1~5, 생략 시 1) |
| `years` | integer | 선택 | 신고·납부내역 조회 연수 (1~10, 생략 시 1) |
| `year` | string | 선택 | 증명 귀속연도 4자리 (증명을 고를 때 사용) |
| `use_purpose` | string | 선택 | 사용용도 코드 2자리 (증명을 고를 때 사용) |
| `submit_to` | string | 선택 | 제출처 코드 2자리 (증명을 고를 때 사용) |
| `delivery` | string | 선택 | 교부방법 (06 프린터·10 화면·04 팩스·12 전자문서지갑) |
| `format` | string | 선택 | 증명 응답 형식 (생략 시 both) |
| `amount_open_yn` | string | 선택 | 소득금액증명 금액 공개 여부 (Y/N) |
| `income_source_open_yn` | string | 선택 | 소득금액증명 소득발생처 공개 여부 (Y/N) |
| `withholding_all_print_yn` | string | 선택 | 소득금액증명 원천징수의무자 전체 표시 (Y/N) |
| `address_open_yn` | string | 선택 | 주소 공개 여부 (Y/N) |
| `resno_open_yn` | string | 선택 | 주민등록번호 공개 여부 (Y/N) |
| `quantity` | integer | 선택 | 발급 희망 수량 (1~5, 생략 시 1) |
| `start_month` | string | 선택 | 증명 조회 시작 월 (01~12) |
| `end_month` | string | 선택 | 증명 조회 종료 월 (01~12) |
| `itrf_cd` | string | 선택 | 증명 발급 사유 코드 (서버 공통코드) |
| `issuance` | string | 선택 | 증명 발급 구분 (서버 공통코드) |
| `engl_yn` | string | 선택 | 영문 증명 여부 (Y/N, 생략 시 N) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_hometax_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","products":[]}'
```

### `get_hometax_bundle` — 개인 국세 통합조회 결과

req_hometax_bundle의 transactionId로 승인 상태와 개인 국세 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.personalIncome·result.cashReceiptDeduction·result.incomeByPayer·result.incomeDataCheck·result.taxReturnHistory·result.taxPaymentHistory·result.incomeAmountCert·result.pensionCreditCert·result.taxPaymentHistoryCert 중 접수 때 products 로 고른 상품의 섹션만 옵니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_hometax_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_hometax_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_hometax_biz_bundle` — 사업자 국세 통합조회 인증 요청

사업자 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_biz_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수이며, 빠지거나 허용값이 아니면 인증 요청 없이 400으로 거절합니다. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `products` | array | 필수 | 조회할 상품 키 (1개 이상). business_sales·business_purchase·business_registration_cert·vat_tax_base_cert·financial_statement_cert·closure_cert·tax_clearance_cert·etax_sales_list·etax_purchase_list·etax_sales_summary·etax_purchase_summary·etax_stats·etax_client_list·etax_item_list·etax_status |
| `business_no` | string | 필수 | 사업자등록번호 10자리 (숫자만) |
| `businessYear` | string | 선택 | 사업자 매출·매입 조회 연도 4자리 (생략 시 최근) |
| `year` | string | 선택 | 증명·전자세금계산서 귀속연도 4자리 |
| `period` | string | 선택 | 부가가치세 과세기간 (1=1기·2=2기·all=연간) |
| `cert_type` | string | 선택 | 납세증명서 종류 (서버 공통코드) |
| `use_purpose` | string | 선택 | 사용용도 코드 2자리 |
| `submit_to` | string | 선택 | 제출처 코드 2자리 |
| `delivery` | string | 선택 | 교부방법 (06 프린터·10 화면·04 팩스·12 전자문서지갑) |
| `format` | string | 선택 | 증명 응답 형식 (생략 시 both) |
| `quantity` | integer | 선택 | 발급 희망 수량 (1~5, 생략 시 1) |
| `start_month` | string | 선택 | 조회 시작 월 (01~12) |
| `end_month` | string | 선택 | 조회 종료 월 (01~12) |
| `itrf_cd` | string | 선택 | 증명 발급 사유 코드 (서버 공통코드) |
| `issuance` | string | 선택 | 증명 발급 구분 (서버 공통코드) |
| `engl_yn` | string | 선택 | 영문 증명 여부 (Y/N, 생략 시 N) |
| `from` | string | 선택 | 전자세금계산서 조회 시작일 (YYYY-MM-DD) |
| `to` | string | 선택 | 전자세금계산서 조회 종료일 (YYYY-MM-DD) |
| `keyword` | string | 선택 | 거래처·품목 검색어 (선택) |
| `agreed` | boolean | 선택 | 대표자 본인 확인 동의. bind_id 가 없으면 true 여야 접수되며, 빠지면 인증을 보내지 않고 무과금으로 거절 |
| `bind_id` | string | 선택 | 이전 사업자 조회 결과의 bind_id (같은 계정·같은 사업자등록번호, 90일 이내면 agreed 없이 접수) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_hometax_biz_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","products":[],"business_no":"<business_no>"}'
```

### `get_hometax_biz_bundle` — 사업자 국세 통합조회 결과

req_hometax_biz_bundle의 transactionId로 승인 상태와 사업자 국세 통합조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후 같은 ID로 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result.businessSales·result.businessPurchase·result.businessRegistrationCert·result.vatTaxBaseCert·result.financialStatementCert·result.closureCert·result.taxClearanceCert·result.etaxSalesList·result.etaxPurchaseList·result.etaxSalesSummary·result.etaxPurchaseSummary·result.etaxStats·result.etaxClientList·result.etaxItemList·result.etaxStatus 중 접수 때 products 로 고른 상품의 섹션만 옵니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새 인증 접수가 필요합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_hometax_biz_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_hometax_biz_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_income_amount_cert` — 소득금액증명 발급 인증 요청

소득금액증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_amount_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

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
| `year` | string | 필수 | 귀속연도 4자리(최근 5년) |
| `use_purpose` | string | 선택 | 사용용도 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `submit_to` | string | 선택 | 제출처 코드 2자리(선택). 보내지 않으면 99(기타)로 신청합니다. |
| `delivery` | string | 선택 | 교부방법(선택·06 프린터·10 화면·04 팩스·12 전자문서지갑). 보내지 않으면 06 입니다. 문서는 응답으로 받습니다. |
| `amount_open_yn` | string | 선택 | 금액 공개 여부 Y/N(생략 시 N) |
| `income_source_open_yn` | string | 선택 | 소득발생처 공개 여부 Y/N(생략 시 Y) |
| `withholding_all_print_yn` | string | 선택 | 원천징수의무자 전체 표시 Y/N(생략 시 N) |
| `address_open_yn` | string | 선택 | 주소 공개 여부 Y/N(생략 시 N) |
| `resno_open_yn` | string | 선택 | 주민등록번호 공개 여부 Y/N(생략 시 N) |
| `quantity` | string | 선택 | 발급희망수량 1~5(생략 시 1) |
| `email` | string | 선택 | 이메일(미입력 시 회원정보) |
| `fax_no` | string | 선택 | 팩스번호(팩스 발송 시 필수) |
| `wallet_address` | string | 선택 | 전자문서지갑 주소(지갑 발급 시 필수) |
| `format` | string | 선택 | 응답 형식(pdf=PDF만·json=PDF를 JSON으로 파싱·both=둘 다, 기본 both) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_income_amount_cert \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","year":"<year>"}'
```

### `get_income_amount_cert` — 소득금액증명 발급 결과

req_income_amount_cert의 transactionId로 승인 상태와 소득금액증명 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_income_amount_cert 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_income_amount_cert \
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
