# apick-mcp-bank-kb

**KB Kookmin Bank account list, transactions and passbook lookups with user consent.** — APICK KB Kookmin Bank Accounts

국민은행 계좌목록·거래내역 등 본인 계좌 자료를 간편인증 동의를 받아 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/bank-kb` (24 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-bank-kb": {
      "command": "npx",
      "args": ["-y", "apick-mcp-bank-kb"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/bank-kb` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
