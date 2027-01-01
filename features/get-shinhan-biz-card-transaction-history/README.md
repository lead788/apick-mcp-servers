# APICK 신한은행 기업 법인카드 이용내역조회 결과

**APICK Korean API: get shinhan biz card transaction history.**

req_shinhan_biz_card_transaction_history의 transactionId로 승인 상태와 신한은행 기업 법인카드 이용내역조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

- Endpoint: `https://apick.app/mcp/get-shinhan-biz-card-transaction-history` (Streamable HTTP)
- Registry: `app.apick/get-shinhan-biz-card-transaction-history`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-get-shinhan-biz-card-transaction-history https://apick.app/mcp/get-shinhan-biz-card-transaction-history \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-get-shinhan-biz-card-transaction-history": {
      "url": "https://apick.app/mcp/get-shinhan-biz-card-transaction-history",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `get_shinhan_biz_card_transaction_history` | 신한은행 기업 법인카드 이용내역조회 결과 | req_shinhan_biz_card_transaction_history | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
