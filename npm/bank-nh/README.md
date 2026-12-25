# apick-mcp-bank-nh

**NH Nonghyup Bank account list, transactions and passbook lookups with user consent.** — APICK NH Nonghyup Bank Accounts

농협은행 계좌목록·거래내역 등 본인 계좌 자료를 간편인증 동의를 받아 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/bank-nh` (12 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-bank-nh": {
      "command": "npx",
      "args": ["-y", "apick-mcp-bank-nh"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/bank-nh` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
