# apick-mcp-court-auction-stats

**Aggregate Korean court auction sale rate and bid ratio by region, kind and period...** — APICK 법원 경매 지역·용도 통계

기간·지역·용도별 매각·유찰 건수, 낙찰률, 낙찰가율, 평균 유찰 횟수를 집계합니다. 매각·유찰 결과가 있는 물건만 표본으로 씁니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-stats` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-stats": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-stats"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-stats` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
