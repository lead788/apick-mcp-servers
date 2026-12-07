# apick-mcp-check-spam-number

**Check whether a phone number has been reported for spam, advertising, or criminal use in Korea.** — APICK 스팸/광고/범죄 전화번호 조회

스팸/광고/범죄에 사용된 전화번호인지 조회합니다. 수신 전화 필터링, 이상 거래 탐지 등에 사용합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/check-spam-number` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-check-spam-number": {
      "command": "npx",
      "args": ["-y", "apick-mcp-check-spam-number"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/check-spam-number` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
