# apick-mcp-health-checkup

**National health checkup results request and lookup via phone approval.** — APICK Health Checkup

건강검진 결과 내역을 휴대폰 승인으로 접수하고 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/health-checkup` (2 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-health-checkup": {
      "command": "npx",
      "args": ["-y", "apick-mcp-health-checkup"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/health-checkup` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
