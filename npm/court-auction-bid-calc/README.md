# apick-mcp-court-auction-bid-calc

**Calculate break-even bid price and expected gain for a Korean court auction from cost assumptions...** — APICK 법원 경매 입찰가 계산

희망 수익률과 취득·보유 비용 가정을 넣어 시나리오별 손익분기 입찰가와 예상 차익을 계산합니다. 물건을 찾지 못해도 입력 금액으로 바로 계산합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-bid-calc` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-bid-calc": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-bid-calc"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-bid-calc` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
