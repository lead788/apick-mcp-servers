# APICK Social Insurance

**Korean health and social insurance payment records and certificates, plus verification bundles.**

본인 인증 후 건강보험료 납부확인서·4대 사회보험료·고용·산재보험 부과내역·기준보수이력과 경력·대출·폐업·개인회생 증빙 묶음을 조회합니다.

- Endpoint: `https://apick.app/mcp/social-insurance` (Streamable HTTP)
- Registry: `app.apick/social-insurance`
- Tools: **42**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-social-insurance https://apick.app/mcp/social-insurance \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-social-insurance": {
      "url": "https://apick.app/mcp/social-insurance",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 42개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_nhis_payment_certificate` | 건강보험료 납부확인서 발급 인증 요청 | 건강보험료 납부확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_payment_certificate에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nhis_payment_certificate` | 건강보험료 납부확인서 발급 결과 | req_nhis_payment_certificate | action |
| `req_social_insurance_workplace` | 사업장 4대 사회보험료 조회 인증 요청 | 사업장 4대 사회보험료 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_social_insurance_workplace에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_social_insurance_workplace` | 사업장 4대 사회보험료 조회 결과 | req_social_insurance_workplace | action |
| `req_nhis_premium_status` | 건강·연금보험료 납부 현황 조회 인증 요청 | 건강·연금보험료 납부 현황 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_premium_status에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nhis_premium_status` | 건강·연금보험료 납부 현황 조회 결과 | req_nhis_premium_status | action |
| `req_nhis_bundle` | 건강보험 통합조회·발급 인증 요청 | 건강보험 통합조회·발급을 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_bundle에 transactionId를... | action |
| `get_nhis_bundle` | 건강보험 통합조회·발급 결과 | req_nhis_bundle | action |
| `req_employment_insurance_burden` | 고용·산재보험 사업장 부과내역 조회 인증 요청 | 고용·산재보험 사업장 부과내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_employment_insurance_burden에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_employment_insurance_burden` | 고용·산재보험 사업장 부과내역 조회 결과 | req_employment_insurance_burden | action |
| `req_standard_pay_history` | 중소기업사업주 기준보수이력 조회 인증 요청 | 중소기업사업주 기준보수이력 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_standard_pay_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_standard_pay_history` | 중소기업사업주 기준보수이력 조회 결과 | req_standard_pay_history | action |
| `req_pkg_career_verification` | 경력 검증 패키지 인증 요청 | 경력 검증 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_career_verification에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나... | action |
| `get_pkg_career_verification` | 경력 검증 패키지 결과 | req_pkg_career_verification | action |
| `req_pkg_business_loan_check` | 사업자 대출·정책자금 패키지 인증 요청 | 사업자 대출·정책자금 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_business_loan_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_business_loan_check` | 사업자 대출·정책자금 패키지 결과 | req_pkg_business_loan_check | action |
| `req_pkg_business_closure_check` | 폐업 정리 패키지 인증 요청 | 폐업 정리 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_business_closure_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_business_closure_check` | 폐업 정리 패키지 결과 | req_pkg_business_closure_check | action |
| `req_pkg_personal_rehabilitation_check` | 개인회생·파산 신청 패키지 인증 요청 | 개인회생·파산 신청 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_personal_rehabilitation_check에 transactionId를 전달하세요. 승인 대기 중... | action |
| `get_pkg_personal_rehabilitation_check` | 개인회생·파산 신청 패키지 결과 | req_pkg_personal_rehabilitation_check | action |
| `req_pkg_healthcare_check` | 헬스케어 조회 패키지 인증 요청 | 헬스케어 조회 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_healthcare_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동... | action |
| `get_pkg_healthcare_check` | 헬스케어 조회 패키지 결과 | req_pkg_healthcare_check | action |
| `req_pkg_vat_filing_check` | 부가가치세 통합 조회 패키지 인증 요청 | 부가가치세 통합 조회 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_vat_filing_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_vat_filing_check` | 부가가치세 통합 조회 패키지 결과 | req_pkg_vat_filing_check | action |
| `req_pkg_franchise_sales_check` | 가맹점 매출 정산 패키지 인증 요청 | 가맹점 매출 정산 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_franchise_sales_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_franchise_sales_check` | 가맹점 매출 정산 패키지 결과 | req_pkg_franchise_sales_check | action |
| `req_pkg_counterparty_docs_check` | 거래처 검증 서류 패키지 인증 요청 | 거래처 검증 서류 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_counterparty_docs_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_counterparty_docs_check` | 거래처 검증 서류 패키지 결과 | req_pkg_counterparty_docs_check | action |
| `req_pkg_phone_sale_check` | 휴대폰 판매 고객확인 패키지 인증 요청 | 휴대폰 판매 고객확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_phone_sale_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_phone_sale_check` | 휴대폰 판매 고객확인 패키지 결과 | req_pkg_phone_sale_check | action |
| `req_pkg_phone_recycle_check` | 중고폰 매입·거래 검증 패키지 인증 요청 | 중고폰 매입·거래 검증 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_phone_recycle_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_phone_recycle_check` | 중고폰 매입·거래 검증 패키지 결과 | req_pkg_phone_recycle_check | action |
| `req_pkg_rental_customer_check` | 렌탈 고객 확인 패키지 인증 요청 | 렌탈 고객 확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_rental_customer_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_rental_customer_check` | 렌탈 고객 확인 패키지 결과 | req_pkg_rental_customer_check | action |
| `req_pkg_rental_install_check` | 렌탈 설치지·계약지 확인 패키지 인증 요청 | 렌탈 설치지·계약지 확인 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_rental_install_check에 transactionId를 전달하세요. 승인 대기 중 인증... | action |
| `get_pkg_rental_install_check` | 렌탈 설치지·계약지 확인 패키지 결과 | req_pkg_rental_install_check | action |
| `req_pkg_seller_onboarding_check` | 온라인 판매업자 온보딩 패키지 인증 요청 | 온라인 판매업자 온보딩 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_seller_onboarding_check에 transactionId를 전달하세요. 승인 대기 중 인증... | action |
| `get_pkg_seller_onboarding_check` | 온라인 판매업자 온보딩 패키지 결과 | req_pkg_seller_onboarding_check | action |
| `req_pkg_rental_biz_check` | 렌탈 법인·사업자 계약 검증 패키지 인증 요청 | 렌탈 법인·사업자 계약 검증 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_rental_biz_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_rental_biz_check` | 렌탈 법인·사업자 계약 검증 패키지 결과 | req_pkg_rental_biz_check | action |
| `req_pkg_corporate_loan_check` | 법인 대출·정책자금 패키지 인증 요청 | 법인 대출·정책자금 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_corporate_loan_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_pkg_corporate_loan_check` | 법인 대출·정책자금 패키지 결과 | req_pkg_corporate_loan_check | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
