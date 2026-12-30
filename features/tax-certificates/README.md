# APICK Tax Certificates

**Business tax certificate and tax document bundles for individuals and businesses.**

개인·사업자 세무 증빙서류(사업자 증빙 묶음, 세무 서류 묶음)를 발급·조회합니다.

- Endpoint: `https://apick.app/mcp/tax-certificates` (Streamable HTTP)
- Registry: `app.apick/tax-certificates`
- Tools: **34**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-tax-certificates https://apick.app/mcp/tax-certificates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-tax-certificates": {
      "url": "https://apick.app/mcp/tax-certificates",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 34개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_business_cert_bundle` | 사업자 증빙서류 통합발급 인증 요청 | 사업자 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 3종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_business_cert_bundle` | 사업자 증빙서류 통합발급 결과 | req_business_cert_bundle | action |
| `req_hometax_bundle` | 개인 국세 통합조회 인증 요청 | 개인 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_bundle에... | action |
| `get_hometax_bundle` | 개인 국세 통합조회 결과 | req_hometax_bundle | action |
| `req_hometax_biz_bundle` | 사업자 국세 통합조회 인증 요청 | 사업자 국세 통합조회를 위한 본인 간편인증을 요청합니다. products 로 조회할 상품을 고르면 고른 상품만 승인 한 번으로 실행하고, 단가는 고른 상품 단가의 합입니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_hometax_biz_bundle에... | action |
| `get_hometax_biz_bundle` | 사업자 국세 통합조회 결과 | req_hometax_biz_bundle | action |
| `req_income_amount_cert` | 소득금액증명 발급 인증 요청 | 소득금액증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_amount_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_income_amount_cert` | 소득금액증명 발급 결과 | req_income_amount_cert | action |
| `req_pension_credit_cert` | 연금보험료등 소득세액 공제확인서 발급 인증 요청 | 연금보험료등 소득세액 공제확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pension_credit_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_pension_credit_cert` | 연금보험료등 소득세액 공제확인서 발급 결과 | req_pension_credit_cert | action |
| `req_business_registration_cert` | 사업자등록증명 발급 인증 요청 | 사업자등록증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_registration_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_business_registration_cert` | 사업자등록증명 발급 결과 | req_business_registration_cert | action |
| `req_vat_tax_base_cert` | 부가가치세 과세표준증명 발급 인증 요청 | 부가가치세 과세표준증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vat_tax_base_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_vat_tax_base_cert` | 부가가치세 과세표준증명 발급 결과 | req_vat_tax_base_cert | action |
| `req_financial_statement_cert` | 표준재무제표증명 발급 인증 요청 | 표준재무제표증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_financial_statement_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_financial_statement_cert` | 표준재무제표증명 발급 결과 | req_financial_statement_cert | action |
| `req_fact_cert` | 납부내역증명(납세사실증명) 발급 인증 요청 | 납부내역증명(납세사실증명) 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_fact_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_fact_cert` | 납부내역증명(납세사실증명) 발급 결과 | req_fact_cert | action |
| `req_tax_clearance_cert` | 납세증명서 발급 인증 요청 | 납세증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_clearance_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_tax_clearance_cert` | 납세증명서 발급 결과 | req_tax_clearance_cert | action |
| `req_closure_cert` | 폐업사실증명 발급 인증 요청 | 폐업사실증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_closure_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_closure_cert` | 폐업사실증명 발급 결과 | req_closure_cert | action |
| `req_local_tax_clearance_cert` | 지방세 납세증명서 발급 인증 요청 | 지방세 납세증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_local_tax_clearance_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_local_tax_clearance_cert` | 지방세 납세증명서 발급 결과 | req_local_tax_clearance_cert | action |
| `req_local_tax_arrears_check` | 지방세 체납 확인 접수 | 지방세 체납 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_local_tax_arrears_check에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_local_tax_arrears_check` | 지방세 체납 확인 결과 | req_local_tax_arrears_check | action |
| `req_landlord_tax_arrears_check` | 임대인 국세 체납 확인 접수 | 임대인 국세 체납 확인을 접수합니다. 이용자 본인인증 없이 접수하므로 이름·생년월일·휴대전화번호는 받지 않습니다. 접수 과금이 발생하므로 입력값을 사용자에게 확인한 뒤 호출하세요. 응답의 transactionId 를 저장하고 1~2분 뒤 get_landlord_tax_arrears_check에 전달하세요. 같은 대상을 반복 접수하지 마세요. | action |
| `get_landlord_tax_arrears_check` | 임대인 국세 체납 확인 결과 | req_landlord_tax_arrears_check | action |
| `req_local_tax_payment` | 지방세 납부·환급조회 인증 요청 | 지방세 납부·환급조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_local_tax_payment에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_local_tax_payment` | 지방세 납부·환급조회 결과 | req_local_tax_payment | action |
| `req_wetax_history` | 지방세 내역조회 인증 요청 | 지방세 내역조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_wetax_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_wetax_history` | 지방세 내역조회 결과 | req_wetax_history | action |
| `req_nhis_premium_arrears_check` | 건강·연금보험료 체납 확인 인증 요청 | 건강·연금보험료 체납 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nhis_premium_arrears_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nhis_premium_arrears_check` | 건강·연금보험료 체납 확인 결과 | req_nhis_premium_arrears_check | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
