# apick-mcp-pension-records

**National pension join, career, payment and tax certificates via phone approval.** — APICK Pension Records

국민연금 가입·경력·납부·수령·공제 증명서와 가입 내역을 접수·조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/pension-records` (26 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-pension-records": {
      "command": "npx",
      "args": ["-y", "apick-mcp-pension-records"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/pension-records` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
