# APICK Pension Records

**National pension join, career, payment and tax certificates via phone approval.**

국민연금 가입·경력·납부·수령·공제 증명서와 가입 내역을 접수·조회합니다.

- Endpoint: `https://apick.app/mcp/pension-records` (Streamable HTTP)
- Registry: `app.apick/pension-records`
- Tools: **30**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-pension-records https://apick.app/mcp/pension-records \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-pension-records": {
      "url": "https://apick.app/mcp/pension-records",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 30개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_nps_join_history` | 국민연금 가입내역 조회 인증 요청 | 국민연금 가입내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_join_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_join_history` | 국민연금 가입내역 조회 결과 | req_nps_join_history | action |
| `req_nps_deduction_cert` | 국민연금 소득공제용 납부확인서 인증 요청 | 국민연금 소득공제용 납부확인서를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_deduction_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_deduction_cert` | 국민연금 소득공제용 납부확인서 결과 | req_nps_deduction_cert | action |
| `req_nps_career_history` | 국민연금 경력 이력 조회 인증 요청 | 국민연금 경력 이력 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_career_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_career_history` | 국민연금 경력 이력 조회 결과 | req_nps_career_history | action |
| `req_nps_join_cert` | 국민연금 가입자 가입증명 발급 인증 요청 | 국민연금 가입자 가입증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_join_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_join_cert` | 국민연금 가입자 가입증명 발급 결과 | req_nps_join_cert | action |
| `req_nps_career_cert` | 국민연금 연금산정용 가입내역 확인서 발급 인증 요청 | 국민연금 연금산정용 가입내역 확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_career_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_career_cert` | 국민연금 연금산정용 가입내역 확인서 발급 결과 | req_nps_career_cert | action |
| `req_nps_lump_sum_cert` | 국민연금 일시금 지급내역 발급 인증 요청 | 국민연금 일시금 지급내역 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_lump_sum_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_lump_sum_cert` | 국민연금 일시금 지급내역 발급 결과 | req_nps_lump_sum_cert | action |
| `req_nps_rehabilitation_cert` | 국민연금 개인회생 신청용 확인서 발급 인증 요청 | 국민연금 개인회생 신청용 확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_rehabilitation_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_rehabilitation_cert` | 국민연금 개인회생 신청용 확인서 발급 결과 | req_nps_rehabilitation_cert | action |
| `req_nps_pension_tax_cert` | 국민연금 연금소득 원천징수영수증 발급 인증 요청 | 국민연금 연금소득 원천징수영수증 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_pension_tax_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_pension_tax_cert` | 국민연금 연금소득 원천징수영수증 발급 결과 | req_nps_pension_tax_cert | action |
| `req_nps_pension_payment_cert` | 국민연금 수급증명서 재발급 인증 요청 | 국민연금 수급증명서 재발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_pension_payment_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_pension_payment_cert` | 국민연금 수급증명서 재발급 결과 | req_nps_pension_payment_cert | action |
| `req_nps_member_cert` | 국민연금 가입자증명서 발급 인증 요청 | 국민연금 가입자증명서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_member_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_member_cert` | 국민연금 가입자증명서 발급 결과 | req_nps_member_cert | action |
| `req_nps_paid_cert` | 국민연금보험료 납부확인서 발급 인증 요청 | 국민연금보험료 납부확인서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_paid_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_paid_cert` | 국민연금보험료 납부확인서 발급 결과 | req_nps_paid_cert | action |
| `req_nps_contribution_unpaid_cert` | 국민연금보험료 미납증명 발급 인증 요청 | 국민연금보험료 미납증명 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_contribution_unpaid_cert에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_contribution_unpaid_cert` | 국민연금보험료 미납증명 발급 결과 | req_nps_contribution_unpaid_cert | action |
| `req_nps_bundle` | 국민연금 통합조회 인증 요청 | 국민연금 통합조회를 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 증명 3종을 차례로 발급합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_nps_bundle` | 국민연금 통합조회 결과 | req_nps_bundle | action |
| `req_nps_cert_bundle` | 국민연금 증명서 통합발급 인증 요청 | 국민연금 증명서 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_cert_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동... | action |
| `get_nps_cert_bundle` | 국민연금 증명서 통합발급 결과 | req_nps_cert_bundle | action |
| `req_nps_insolvency_bundle` | 개인회생 국민연금 증빙 통합발급 인증 요청 | 개인회생 국민연금 증빙 통합발급을 위한 본인 간편인증을 요청합니다. 승인 한 번으로 담긴 조회를 함께 실행합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_nps_insolvency_bundle에 transactionId를 전달하세요. 승인 대기 중 인증 요청을... | action |
| `get_nps_insolvency_bundle` | 개인회생 국민연금 증빙 통합발급 결과 | req_nps_insolvency_bundle | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
