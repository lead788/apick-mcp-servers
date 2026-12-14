# apick-mcp-court-auction-rights

**Summarize Korean court auction distribution claims, interested persons and risk signals...** — APICK 법원 경매 권리관계 요약

배당요구·이해관계인·관련사건·기일을 실시간으로 읽어 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일을 위험 신호로 요약합니다. 이름·상세주소는 돌려주지 않습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-rights` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-rights": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-rights"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-rights` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
