# apick-mcp-card-nhcard

**NH Nonghyup Card corporate card list, usage history and billing lookups with user consent.** — APICK NH Nonghyup Card Corporate Cards

NH농협카드 법인카드의 카드목록·이용내역 등 자료를 동의를 받아 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/card-nhcard` (18 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-card-nhcard": {
      "command": "npx",
      "args": ["-y", "apick-mcp-card-nhcard"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/card-nhcard` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
