# apick-mcp-bank-account

**Korean bank account holder name check, 1-won transfer verification and bank codes.** — APICK Bank Account

계좌 예금주 실명 조회, 1원 인증, 은행 코드 조회.

stdio MCP bridge for the remote server `https://apick.app/mcp/bank-account` (3 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-bank-account": {
      "command": "npx",
      "args": ["-y", "apick-mcp-bank-account"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/bank-account` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
