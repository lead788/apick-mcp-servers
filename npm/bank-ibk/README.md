# apick-mcp-bank-ibk

**IBK account list, transactions and passbook lookups with user consent.** — APICK IBK Accounts

기업은행 계좌목록·거래내역 등 본인 계좌 자료를 간편인증 동의를 받아 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/bank-ibk` (24 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-bank-ibk": {
      "command": "npx",
      "args": ["-y", "apick-mcp-bank-ibk"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/bank-ibk` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
