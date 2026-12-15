# APICK Income Tax Records

**Income and tax return history, employment status and income certificate bundles.**

종합소득세 신고 이력, 근로·사업 소득, 고용 정보, 소득 증빙 묶음을 조회합니다.

- Endpoint: `https://apick.app/mcp/income-tax-records` (Streamable HTTP)
- Registry: `app.apick/income-tax-records`
- Tools: **26**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-income-tax-records https://apick.app/mcp/income-tax-records \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-income-tax-records": {
      "url": "https://apick.app/mcp/income-tax-records",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 26개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_tax_return_history` | 국세 신고내역 조회 인증 요청 | 국세 신고내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_return_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_tax_return_history` | 국세 신고내역 조회 결과 | req_tax_return_history | action |
| `req_employment` | 재직·보험료 확인 인증 요청 | 재직·보험료 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_employment에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_employment` | 재직·보험료 확인 결과 | req_employment | action |
| `req_personal_income` | 금융소득(이자·배당) 조회 인증 요청 | 금융소득(이자·배당) 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_personal_income에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_personal_income` | 금융소득(이자·배당) 조회 결과 | req_personal_income | action |
| `req_income_cert_bundle` | 소득 증빙서류 통합발급 인증 요청 | 소득 증빙서류 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 2종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나... | action |
| `get_income_cert_bundle` | 소득 증빙서류 통합발급 결과 | req_income_cert_bundle | action |
| `req_income_by_payer` | 일용·간이·용역 소득내역 인증 요청 | 일용·간이·용역 소득내역을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_by_payer에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_income_by_payer` | 일용·간이·용역 소득내역 결과 | req_income_by_payer | action |
| `req_income_data_check` | 소득자료 확인 인증 요청 | 소득자료 확인을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_data_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_income_data_check` | 소득자료 확인 결과 | req_income_data_check | action |
| `req_withholding_submit_history` | 지급명세서 제출내역조회 인증 요청 | 지급명세서 제출내역조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_withholding_submit_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_withholding_submit_history` | 지급명세서 제출내역조회 결과 | req_withholding_submit_history | action |
| `req_wage_income_statement` | 근로소득지급명세서 조회 인증 요청 | 근로소득지급명세서 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_wage_income_statement에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_wage_income_statement` | 근로소득지급명세서 조회 결과 | req_wage_income_statement | action |
| `req_tax_payment_history` | 국세 납부·환급·체납조회 인증 요청 | 국세 납부·환급·체납조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_payment_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_tax_payment_history` | 국세 납부·환급·체납조회 결과 | req_tax_payment_history | action |
| `req_tax_return_pdf` | 국세 신고서 원본 PDF 인증 요청 | 국세 신고서 원본 PDF를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_return_pdf에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_tax_return_pdf` | 국세 신고서 원본 PDF 결과 | req_tax_return_pdf | action |
| `req_income_bundle` | 소득 통합조회 인증 요청 | 소득 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_income_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_income_bundle` | 소득 통합조회 결과 | req_income_bundle | action |
| `req_tax_bundle` | 국세 신고·납부 통합조회 인증 요청 | 국세 신고·납부 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_tax_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_tax_bundle` | 국세 신고·납부 통합조회 결과 | req_tax_bundle | action |
| `req_pkg_year_end_tax_check` | 연말정산·종소세 패키지 인증 요청 | 연말정산·종소세 패키지를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_pkg_year_end_tax_check에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나... | action |
| `get_pkg_year_end_tax_check` | 연말정산·종소세 패키지 결과 | req_pkg_year_end_tax_check | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
