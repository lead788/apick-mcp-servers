# apick-mcp-bank-shinhan

**Shinhan Bank account list, transactions and passbook lookups with user consent.** — APICK Shinhan Bank Accounts

신한은행 계좌목록·거래내역 등 본인 계좌 자료를 간편인증 동의를 받아 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/bank-shinhan` (10 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-bank-shinhan": {
      "command": "npx",
      "args": ["-y", "apick-mcp-bank-shinhan"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/bank-shinhan` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
