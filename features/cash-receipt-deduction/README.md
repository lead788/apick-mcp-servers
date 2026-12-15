# APICK Cash Receipt Deduction

**Cash receipt deduction statement request and result lookup via phone approval.**

현금영수증 소득공제 내역을 휴대폰 승인으로 접수하고 결과를 받습니다.

- Endpoint: `https://apick.app/mcp/cash-receipt-deduction` (Streamable HTTP)
- Registry: `app.apick/cash-receipt-deduction`
- Tools: **20**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-cash-receipt-deduction https://apick.app/mcp/cash-receipt-deduction \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-cash-receipt-deduction": {
      "url": "https://apick.app/mcp/cash-receipt-deduction",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 20개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_cash_receipt_deduction` | 현금영수증 소득공제 내역 인증 요청 | 현금영수증 소득공제 내역을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_deduction에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_cash_receipt_deduction` | 현금영수증 소득공제 내역 결과 | req_cash_receipt_deduction | action |
| `req_cash_receipt_issue` | 현금영수증 발급 인증 요청 | 현금영수증 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_issue에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_cash_receipt_issue` | 현금영수증 발급 결과 | req_cash_receipt_issue | action |
| `req_cash_receipt_cancel` | 현금영수증 취소 인증 요청 | 현금영수증 취소를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_cancel에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_cash_receipt_cancel` | 현금영수증 취소 결과 | req_cash_receipt_cancel | action |
| `req_cash_receipt_amend` | 현금영수증 정정 인증 요청 | 현금영수증 정정을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_amend에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_cash_receipt_amend` | 현금영수증 정정 결과 | req_cash_receipt_amend | action |
| `req_cash_receipt_list` | 현금영수증 발급내역 조회 인증 요청 | 현금영수증 발급내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_cash_receipt_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_cash_receipt_list` | 현금영수증 발급내역 조회 결과 | req_cash_receipt_list | action |
| `req_franchise_sales_total` | 가맹점 매출내역 누계 조회 인증 요청 | 가맹점 매출내역 누계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_franchise_sales_total에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_franchise_sales_total` | 가맹점 매출내역 누계 조회 결과 | req_franchise_sales_total | action |
| `req_biz_purchase_total` | 사업자 매입내역 누계 조회 인증 요청 | 사업자 매입내역 누계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_biz_purchase_total에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_biz_purchase_total` | 사업자 매입내역 누계 조회 결과 | req_biz_purchase_total | action |
| `req_consumer_usage_total` | 소비자 사용내역 누계 조회 인증 요청 | 소비자 사용내역 누계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_consumer_usage_total에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_consumer_usage_total` | 소비자 사용내역 누계 조회 결과 | req_consumer_usage_total | action |
| `req_business_sales` | 사업자 매출조회 인증 요청 | 사업자 매출조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_sales에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_business_sales` | 사업자 매출조회 결과 | req_business_sales | action |
| `req_business_purchase` | 사업자 매입조회 인증 요청 | 사업자 매입조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_business_purchase에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_business_purchase` | 사업자 매입조회 결과 | req_business_purchase | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
