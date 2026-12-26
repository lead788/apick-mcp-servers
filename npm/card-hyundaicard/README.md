# apick-mcp-card-hyundaicard

**Hyundai Card corporate card list, usage history and billing lookups with user consent.** — APICK Hyundai Card Corporate Cards

현대카드 법인카드의 카드목록·이용내역 등 자료를 동의를 받아 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/card-hyundaicard` (6 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-card-hyundaicard": {
      "command": "npx",
      "args": ["-y", "apick-mcp-card-hyundaicard"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/card-hyundaicard` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
