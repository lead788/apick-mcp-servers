# APICK 법원 경매 수익형 투자 분석

**Calculate Korean court auction investment LTV, NOI, DSCR, IRR and sensitivity..**

취득가·임대료·대출 조건으로 LTV, 월 원리금, NOI, Cap Rate, 현금수익률, DSCR, IRR, 손익분기와 금리·임대료 민감도, 출구 시나리오를 계산합니다.

- Endpoint: `https://apick.app/mcp/court-auction-investment` (Streamable HTTP)
- Registry: `app.apick/court-auction-investment`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-investment https://apick.app/mcp/court-auction-investment \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-investment": {
      "url": "https://apick.app/mcp/court-auction-investment",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_investment` | 법원 경매 수익형 투자·대출 분석 | Calculate LTV, loan amortization, NOI, cap rate, DSCR, IRR, break-even and sensitivity for a Korean court auction investment. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
