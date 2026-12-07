# apick-mcp-customs-code

**Personal customs clearance code request and result lookup.** — APICK Customs Code

개인통관고유부호 조회를 휴대폰 승인 방식으로 접수하고 결과를 받습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/customs-code` (2 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-customs-code": {
      "command": "npx",
      "args": ["-y", "apick-mcp-customs-code"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/customs-code` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
