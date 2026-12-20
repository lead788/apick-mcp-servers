# apick-mcp-court-auction-recommend

**Score Korean court auction items by strategy and refine the top five with bid calculation..** — APICK 법원 경매 조건 맞춤 추천

지역·용도·가격대·매각기일 조건과 투자 성향을 넣으면 후보를 점수화해 추천하고, 상위 5건의 예상 낙찰가와 입찰가 수익성을 함께 계산합니다. AI 요약을 붙입니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-recommend` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-recommend": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-recommend"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-recommend` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
