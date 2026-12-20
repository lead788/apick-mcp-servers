# apick-mcp-court-auction-compare

**Compare two to five Korean court auction items with estimates, market, bids and rights..** — APICK 법원 경매 물건 비교 분석

2~5건을 예상 낙찰가·시세·입찰가 계산으로 같은 기준에서 비교하고 순위·차이·CSV를 돌려줍니다. 권리관계와 AI 요약도 선택할 수 있습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-compare` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-compare": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-compare"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-compare` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
