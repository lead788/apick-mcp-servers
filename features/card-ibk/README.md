# APICK IBK Corporate Cards

**IBK corporate card list, usage history and billing lookups with user consent.**

IBK기업은행 법인카드의 카드목록·이용내역 등 자료를 동의를 받아 조회합니다.

- Endpoint: `https://apick.app/mcp/card-ibk` (Streamable HTTP)
- Registry: `app.apick/card-ibk`
- Tools: **20**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-card-ibk https://apick.app/mcp/card-ibk \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-card-ibk": {
      "url": "https://apick.app/mcp/card-ibk",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 20개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_ibk_biz_card_list` | IBK기업은행 법인카드 목록조회 인증 요청 | IBK | action |
| `get_ibk_biz_card_list` | IBK기업은행 법인카드 목록조회 결과 | req_ibk_biz_card_list | action |
| `req_ibk_biz_card_limit` | IBK기업은행 법인카드 한도조회 인증 요청 | IBK | action |
| `get_ibk_biz_card_limit` | IBK기업은행 법인카드 한도조회 결과 | req_ibk_biz_card_limit | action |
| `req_ibk_biz_card_transaction_history` | IBK기업은행 법인카드 이용내역조회 인증 요청 | IBK | action |
| `get_ibk_biz_card_transaction_history` | IBK기업은행 법인카드 이용내역조회 결과 | req_ibk_biz_card_transaction_history | action |
| `req_ibk_biz_card_transaction_detail` | IBK기업은행 법인카드 이용내역상세조회 인증 요청 | IBK | action |
| `get_ibk_biz_card_transaction_detail` | IBK기업은행 법인카드 이용내역상세조회 결과 | req_ibk_biz_card_transaction_detail | action |
| `req_ibk_biz_monthly_usage` | IBK기업은행 법인카드 월별 결제금액조회 인증 요청 | IBK | action |
| `get_ibk_biz_monthly_usage` | IBK기업은행 법인카드 월별 결제금액조회 결과 | req_ibk_biz_monthly_usage | action |
| `req_ibk_biz_next_payment` | IBK기업은행 법인카드 이번 결제예정금액조회 인증 요청 | IBK | action |
| `get_ibk_biz_next_payment` | IBK기업은행 법인카드 이번 결제예정금액조회 결과 | req_ibk_biz_next_payment | action |
| `req_ibk_biz_statement` | IBK기업은행 법인카드 이용대금명세서조회 인증 요청 | IBK | action |
| `get_ibk_biz_statement` | IBK기업은행 법인카드 이용대금명세서조회 결과 | req_ibk_biz_statement | action |
| `req_ibk_biz_overdue` | IBK기업은행 법인카드 연체현황조회 인증 요청 | IBK | action |
| `get_ibk_biz_overdue` | IBK기업은행 법인카드 연체현황조회 결과 | req_ibk_biz_overdue | action |
| `req_ibk_biz_slip_history` | IBK기업은행 법인카드 매출표매입내역조회 인증 요청 | IBK | action |
| `get_ibk_biz_slip_history` | IBK기업은행 법인카드 매출표매입내역조회 결과 | req_ibk_biz_slip_history | action |
| `req_ibk_biz_transit_history` | IBK기업은행 법인카드 교통·하이패스 이용내역조회 인증 요청 | IBK | action |
| `get_ibk_biz_transit_history` | IBK기업은행 법인카드 교통·하이패스 이용내역조회 결과 | req_ibk_biz_transit_history | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
