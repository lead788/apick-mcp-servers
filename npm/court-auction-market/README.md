# apick-mcp-court-auction-market

**Compare a court auction appraisal with recent real transaction medians...** — APICK 법원 경매 시세 비교

같은 시군구·유형의 최근 실거래 중위 금액과 감정가·최저가를 비교합니다. 경매 색인에 면적이 없어 총 거래금액 기준이며 면적 보정은 하지 않습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-market` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-market": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-market"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-market` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
