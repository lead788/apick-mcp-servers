# apick-mcp-court-auction-brief

**Build a one-page client brief from a Korean court auction report in JSON, text or HTML...** — APICK 법원 경매 고객 브리핑

종합 보고서를 고객에게 그대로 전달할 1장 요약으로 만듭니다. 원문 서류·사진 본문은 넣지 않습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-brief` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-brief": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-brief"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-brief` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
