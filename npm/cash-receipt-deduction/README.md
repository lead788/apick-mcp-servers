# apick-mcp-cash-receipt-deduction

**Cash receipt deduction statement request and result lookup via phone approval.** — APICK Cash Receipt Deduction

현금영수증 소득공제 내역을 휴대폰 승인으로 접수하고 결과를 받습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/cash-receipt-deduction` (20 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-cash-receipt-deduction": {
      "command": "npx",
      "args": ["-y", "apick-mcp-cash-receipt-deduction"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/cash-receipt-deduction` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
