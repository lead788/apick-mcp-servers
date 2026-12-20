# apick-mcp-court-auction-investment

**Calculate Korean court auction investment LTV, NOI, DSCR, IRR and sensitivity..** — APICK 법원 경매 수익형 투자 분석

취득가·임대료·대출 조건으로 LTV, 월 원리금, NOI, Cap Rate, 현금수익률, DSCR, IRR, 손익분기와 금리·임대료 민감도, 출구 시나리오를 계산합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-investment` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-investment": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-investment"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-investment` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
