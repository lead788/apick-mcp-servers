---
name: apick-social-insurance
description: "본인 인증 후 건강보험료 납부확인서·4대 사회보험료·고용·산재보험 부과내역·기준보수이력과 경력·대출·폐업·개인회생 증빙 묶음을 조회합니다. Use when the user asks for: 건강보험료납부확인서, 4대보험, 고용보험, 산재보험, 개인회생서류. (APICK MCP: Korean health and social insurance payment records and certificates, plus verification bundles)"
---

# APICK Social Insurance

본인 인증 후 건강보험료 납부확인서·4대 사회보험료·고용·산재보험 부과내역·기준보수이력과 경력·대출·폐업·개인회생 증빙 묶음을 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-social-insurance https://apick.app/mcp/social-insurance \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `req_nhis_payment_certificate`, `get_nhis_payment_certificate`, `req_social_insurance_workplace`, `get_social_insurance_workplace`, `req_nhis_premium_status`, `get_nhis_premium_status` 외 36개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `req_nhis_payment_certificate` — 건강보험료 납부확인서 발급 인증 요청
- `get_nhis_payment_certificate` — 건강보험료 납부확인서 발급 결과
- `req_social_insurance_workplace` — 사업장 4대 사회보험료 조회 인증 요청
- `get_social_insurance_workplace` — 사업장 4대 사회보험료 조회 결과
- `req_nhis_premium_status` — 건강·연금보험료 납부 현황 조회 인증 요청
- `get_nhis_premium_status` — 건강·연금보험료 납부 현황 조회 결과
- `req_nhis_bundle` — 건강보험 통합조회·발급 인증 요청
- `get_nhis_bundle` — 건강보험 통합조회·발급 결과
- `req_employment_insurance_burden` — 고용·산재보험 사업장 부과내역 조회 인증 요청
- `get_employment_insurance_burden` — 고용·산재보험 사업장 부과내역 조회 결과
- `req_standard_pay_history` — 중소기업사업주 기준보수이력 조회 인증 요청
- `get_standard_pay_history` — 중소기업사업주 기준보수이력 조회 결과
- `req_pkg_career_verification` — 경력 검증 패키지 인증 요청
- `get_pkg_career_verification` — 경력 검증 패키지 결과
- `req_pkg_business_loan_check` — 사업자 대출·정책자금 패키지 인증 요청
- `get_pkg_business_loan_check` — 사업자 대출·정책자금 패키지 결과
- `req_pkg_business_closure_check` — 폐업 정리 패키지 인증 요청
- `get_pkg_business_closure_check` — 폐업 정리 패키지 결과
- `req_pkg_personal_rehabilitation_check` — 개인회생·파산 신청 패키지 인증 요청
- `get_pkg_personal_rehabilitation_check` — 개인회생·파산 신청 패키지 결과
- `req_pkg_healthcare_check` — 헬스케어 조회 패키지 인증 요청
- `get_pkg_healthcare_check` — 헬스케어 조회 패키지 결과
- `req_pkg_vat_filing_check` — 부가가치세 통합 조회 패키지 인증 요청
- `get_pkg_vat_filing_check` — 부가가치세 통합 조회 패키지 결과
- `req_pkg_franchise_sales_check` — 가맹점 매출 정산 패키지 인증 요청
- `get_pkg_franchise_sales_check` — 가맹점 매출 정산 패키지 결과
- `req_pkg_counterparty_docs_check` — 거래처 검증 서류 패키지 인증 요청
- `get_pkg_counterparty_docs_check` — 거래처 검증 서류 패키지 결과
- `req_pkg_phone_sale_check` — 휴대폰 판매 고객확인 패키지 인증 요청
- `get_pkg_phone_sale_check` — 휴대폰 판매 고객확인 패키지 결과
- `req_pkg_phone_recycle_check` — 중고폰 매입·거래 검증 패키지 인증 요청
- `get_pkg_phone_recycle_check` — 중고폰 매입·거래 검증 패키지 결과
- `req_pkg_rental_customer_check` — 렌탈 고객 확인 패키지 인증 요청
- `get_pkg_rental_customer_check` — 렌탈 고객 확인 패키지 결과
- `req_pkg_rental_install_check` — 렌탈 설치지·계약지 확인 패키지 인증 요청
- `get_pkg_rental_install_check` — 렌탈 설치지·계약지 확인 패키지 결과
- `req_pkg_seller_onboarding_check` — 온라인 판매업자 온보딩 패키지 인증 요청
- `get_pkg_seller_onboarding_check` — 온라인 판매업자 온보딩 패키지 결과
- `req_pkg_rental_biz_check` — 렌탈 법인·사업자 계약 검증 패키지 인증 요청
- `get_pkg_rental_biz_check` — 렌탈 법인·사업자 계약 검증 패키지 결과
- `req_pkg_corporate_loan_check` — 법인 대출·정책자금 패키지 인증 요청
- `get_pkg_corporate_loan_check` — 법인 대출·정책자금 패키지 결과

## 입력과 호출 예시

### `req_nhis_payment_certificate` — 건강보험료 납부확인서 발급 인증 요청

건강보험료 납부확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_payment_certificate에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `business_no` | string | 선택 | 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) |
| `year` | string | 선택 | 조회 연도 4자리. 없으면 올해 |
| `yearFrom` | string | 선택 | 조회 시작 연도 4자리 |
| `yearTo` | string | 선택 | 조회 종료 연도 4자리 |
| `monthFrom` | string | 선택 | 조회 시작 월 1~12. 없으면 1 |
| `monthTo` | string | 선택 | 조회 종료 월 1~12. 없으면 12 |
| `purpose` | string | 선택 | 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)·school(학교제출용)·income_tax(종합소득세신고용) |
| `language` | string | 선택 | 국문(ko, 기본) 또는 영문(en) |
| `insurance` | string | 선택 | all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) |
| `workplace` | string | 선택 | 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 |
| `format` | string | 선택 | pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_nhis_payment_certificate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_nhis_payment_certificate` — 건강보험료 납부확인서 발급 결과

req_nhis_payment_certificate의 transactionId로 승인 상태와 건강보험료 납부확인서 발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_nhis_payment_certificate 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_nhis_payment_certificate \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_social_insurance_workplace` — 사업장 4대 사회보험료 조회 인증 요청

사업장 4대 사회보험료 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_social_insurance_workplace에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `unifiedNo` | string | 필수 | 통합납부번호 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_social_insurance_workplace \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>","unifiedNo":"<unifiedNo>"}'
```

### `get_social_insurance_workplace` — 사업장 4대 사회보험료 조회 결과

req_social_insurance_workplace의 transactionId로 승인 상태와 사업장 4대 사회보험료 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_social_insurance_workplace 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_social_insurance_workplace \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_nhis_premium_status` — 건강·연금보험료 납부 현황 조회 인증 요청

건강·연금보험료 납부 현황 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_premium_status에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |
| `se` | string | 선택 | 구분 코드. 기본 01. 실측에서 확정한다. |
| `fromYm` | string | 선택 | 조회시작년월 YYYYMM. 기본 올해 1월 |
| `toYm` | string | 선택 | 조회종료년월 YYYYMM. 기본 이번 달 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_nhis_premium_status \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_nhis_premium_status` — 건강·연금보험료 납부 현황 조회 결과

req_nhis_premium_status의 transactionId로 승인 상태와 건강·연금보험료 납부 현황 조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_nhis_premium_status 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_nhis_premium_status \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

### `req_nhis_bundle` — 건강보험 통합조회·발급 인증 요청

건강보험 통합조회·발급을 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 간편인증이면 필수 | 본인 이름 |
| `birthDate` | string | 간편인증이면 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 간편인증이면 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 간편인증이면 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `products` | array | 선택 | 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. |
| `insuranceYears` | number | 선택 | 보험료 조회 연수(1~3). 기본 1 |
| `business_no` | string | 선택 | 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) |
| `year` | string | 선택 | 조회 연도 4자리. 없으면 올해 |
| `yearFrom` | string | 선택 | 조회 시작 연도 4자리 |
| `yearTo` | string | 선택 | 조회 종료 연도 4자리 |
| `monthFrom` | string | 선택 | 조회 시작 월 1~12. 없으면 1 |
| `monthTo` | string | 선택 | 조회 종료 월 1~12. 없으면 12 |
| `purpose` | string | 선택 | 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)·school(학교제출용)·income_tax(종합소득세신고용) |
| `language` | string | 선택 | 국문(ko, 기본) 또는 영문(en) |
| `insurance` | string | 선택 | all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) |
| `workplace` | string | 선택 | 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 |
| `format` | string | 선택 | pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal |
| `certificate_id` | string | 선택 | 등록한 공동인증서 ID. 없으면 기본 인증서를 쓴다 |
| `auth_type` | string | 선택 | 인증 방식. certificate(공동인증서) 또는 simple(간편인증). 없으면 business_type·certificate_id 로 정한다 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_nhis_bundle \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_nhis_bundle` — 건강보험 통합조회·발급 결과

req_nhis_bundle의 transactionId로 승인 상태와 건강보험 통합조회·발급 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_nhis_bundle 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_nhis_bundle \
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
