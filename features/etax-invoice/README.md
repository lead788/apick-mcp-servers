# APICK E-Tax Invoice

**Korean electronic tax invoice lists, summaries, issuance and amendment for business owners.**

사업자 본인 인증 후 전자세금계산서 매출·매입 내역·합계표·통계·거래처·품목을 조회하고 발급·수정·전송 상태를 확인합니다.

- Endpoint: `https://apick.app/mcp/etax-invoice` (Streamable HTTP)
- Registry: `app.apick/etax-invoice`
- Tools: **20**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-etax-invoice https://apick.app/mcp/etax-invoice \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-etax-invoice": {
      "url": "https://apick.app/mcp/etax-invoice",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 20개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_etax_sales_list` | 전자세금계산서 매출내역 조회 인증 요청 | 전자세금계산서 매출내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_sales_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_sales_list` | 전자세금계산서 매출내역 조회 결과 | req_etax_sales_list | action |
| `req_etax_purchase_list` | 전자세금계산서 매입내역 조회 인증 요청 | 전자세금계산서 매입내역 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_purchase_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_purchase_list` | 전자세금계산서 매입내역 조회 결과 | req_etax_purchase_list | action |
| `req_etax_sales_summary` | 전자세금계산서 매출 합계표 조회 인증 요청 | 전자세금계산서 매출 합계표 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_sales_summary에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_sales_summary` | 전자세금계산서 매출 합계표 조회 결과 | req_etax_sales_summary | action |
| `req_etax_purchase_summary` | 전자세금계산서 매입 합계표 조회 인증 요청 | 전자세금계산서 매입 합계표 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_purchase_summary에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_purchase_summary` | 전자세금계산서 매입 합계표 조회 결과 | req_etax_purchase_summary | action |
| `req_etax_stats` | 전자세금계산서 매입·매출 통계 조회 인증 요청 | 전자세금계산서 매입·매출 통계 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_stats에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_stats` | 전자세금계산서 매입·매출 통계 조회 결과 | req_etax_stats | action |
| `req_etax_client_list` | 전자세금계산서 거래처 목록 조회 인증 요청 | 전자세금계산서 거래처 목록 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_client_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_client_list` | 전자세금계산서 거래처 목록 조회 결과 | req_etax_client_list | action |
| `req_etax_item_list` | 전자세금계산서 내품목 목록 조회 인증 요청 | 전자세금계산서 내품목 목록 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_item_list에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_item_list` | 전자세금계산서 내품목 목록 조회 결과 | req_etax_item_list | action |
| `req_etax_issue` | 전자세금계산서 발급 인증 요청 | 전자세금계산서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_issue에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_issue` | 전자세금계산서 발급 결과 | req_etax_issue | action |
| `req_etax_amend` | 수정세금계산서 발급 인증 요청 | 수정세금계산서 발급을 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_amend에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_amend` | 수정세금계산서 발급 결과 | req_etax_amend | action |
| `req_etax_status` | 전자세금계산서 전송 상태 조회 인증 요청 | 전자세금계산서 전송 상태 조회를 위한 본인 간편인증을 요청합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_etax_status에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요. | action |
| `get_etax_status` | 전자세금계산서 전송 상태 조회 결과 | req_etax_status | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
