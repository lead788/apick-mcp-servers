# APICK 법원 경매 입찰가 계산

**Calculate break-even bid price and expected gain for a Korean court auction from cost assumptions...**

희망 수익률과 취득·보유 비용 가정을 넣어 시나리오별 손익분기 입찰가와 예상 차익을 계산합니다. 물건을 찾지 못해도 입력 금액으로 바로 계산합니다.

- Endpoint: `https://apick.app/mcp/court-auction-bid-calc` (Streamable HTTP)
- Registry: `app.apick/court-auction-bid-calc`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-bid-calc https://apick.app/mcp/court-auction-bid-calc \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-bid-calc": {
      "url": "https://apick.app/mcp/court-auction-bid-calc",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_bid_calc` | 법원 경매 입찰가 계산 | Calculate break-even bid price and expected gain for a Korean court auction item from your cost assumptions. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
