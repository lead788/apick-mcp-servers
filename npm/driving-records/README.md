# apick-mcp-driving-records

**Driver license records and traffic fine bundles via phone approval.** — APICK Driving Records

운전면허 정보와 교통 범칙금·과태료 통합 내역을 접수·조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/driving-records` (44 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-driving-records": {
      "command": "npx",
      "args": ["-y", "apick-mcp-driving-records"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/driving-records` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
