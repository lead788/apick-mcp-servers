# apick-mcp-korea-utilities

**Korean public holidays, iOS app reviews and APICK account balance check.** — APICK Korea Utilities

공휴일·대체공휴일, iOS 앱 정보와 리뷰, 내 에이픽 계정 잔액 확인.

stdio MCP bridge for the remote server `https://apick.app/mcp/korea-utilities` (3 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-korea-utilities": {
      "command": "npx",
      "args": ["-y", "apick-mcp-korea-utilities"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/korea-utilities` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
