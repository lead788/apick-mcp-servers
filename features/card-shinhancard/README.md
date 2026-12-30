# APICK Shinhan Card Corporate Cards

**Shinhan Card corporate card list, usage history and billing lookups with user consent.**

신한카드 법인카드의 카드목록·이용내역 등 자료를 동의를 받아 조회합니다.

- Endpoint: `https://apick.app/mcp/card-shinhancard` (Streamable HTTP)
- Registry: `app.apick/card-shinhancard`
- Tools: **18**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-card-shinhancard https://apick.app/mcp/card-shinhancard \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-card-shinhancard": {
      "url": "https://apick.app/mcp/card-shinhancard",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 18개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_shinhancard_biz_statement` | 신한카드 법인카드 이용대금명세서조회 인증 요청 | 신한카드 법인카드 이용대금명세서조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_statement에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_shinhancard_biz_statement` | 신한카드 법인카드 이용대금명세서조회 결과 | req_shinhancard_biz_statement | action |
| `req_shinhancard_biz_next_payment` | 신한카드 법인카드 결제예정내역조회 인증 요청 | 신한카드 법인카드 결제예정내역조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_next_payment에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_shinhancard_biz_next_payment` | 신한카드 법인카드 결제예정내역조회 결과 | req_shinhancard_biz_next_payment | action |
| `req_shinhancard_biz_overdue` | 신한카드 법인카드 연체현황조회 인증 요청 | 신한카드 법인카드 연체현황조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_overdue에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_shinhancard_biz_overdue` | 신한카드 법인카드 연체현황조회 결과 | req_shinhancard_biz_overdue | action |
| `req_shinhancard_biz_monthly_usage` | 신한카드 법인카드 월별사용액조회 인증 요청 | 신한카드 법인카드 월별사용액조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_monthly_usage에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_shinhancard_biz_monthly_usage` | 신한카드 법인카드 월별사용액조회 결과 | req_shinhancard_biz_monthly_usage | action |
| `req_shinhancard_biz_slip_history` | 신한카드 법인카드 매입전표조회 인증 요청 | 신한카드 법인카드 매입전표조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_slip_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_shinhancard_biz_slip_history` | 신한카드 법인카드 매입전표조회 결과 | req_shinhancard_biz_slip_history | action |
| `req_shinhancard_biz_transaction_detail` | 신한카드 법인카드 이용내역상세조회 인증 요청 | 신한카드 법인카드 이용내역상세조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_transaction_detail에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지... | action |
| `get_shinhancard_biz_transaction_detail` | 신한카드 법인카드 이용내역상세조회 결과 | req_shinhancard_biz_transaction_detail | action |
| `req_shinhancard_biz_card_limit` | 신한카드 법인카드 한도조회 인증 요청 | 신한카드 법인카드 한도조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_card_limit에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_shinhancard_biz_card_limit` | 신한카드 법인카드 한도조회 결과 | req_shinhancard_biz_card_limit | action |
| `req_shinhancard_biz_card_list` | 신한카드 법인카드 목록조회 인증 요청 | 신한카드 법인카드 목록조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_card_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_shinhancard_biz_card_list` | 신한카드 법인카드 목록조회 결과 | req_shinhancard_biz_card_list | action |
| `req_shinhancard_biz_transaction_history` | 신한카드 법인카드 이용내역조회 인증 요청 | 신한카드 법인카드 이용내역조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_shinhancard_biz_transaction_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_shinhancard_biz_transaction_history` | 신한카드 법인카드 이용내역조회 결과 | req_shinhancard_biz_transaction_history | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
