# apick-mcp-court-auction-market-report

**Build a Korean court auction market report by region, kind and period..** — APICK 법원 경매 시장 리포트

지역·용도·기간별 매각률·낙찰가율·유찰 추이를 직전 동일 기간과 비교해 JSON·텍스트·HTML 리포트로 만듭니다. 상위 지역·용도와 AI 요약을 포함합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-market-report` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-market-report": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-market-report"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-market-report` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
