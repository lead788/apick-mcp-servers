# apick-mcp-market-rates

**Exchange rates, Korean and international interest rates, and financial indicators..** — APICK Market Rates

환율, 국내외 대출·기준 금리, 금융지표(펀드·대출·퇴직연금·보험·공시·통계·기업 재무제표).

stdio MCP bridge for the remote server `https://apick.app/mcp/market-rates` (19 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-market-rates": {
      "command": "npx",
      "args": ["-y", "apick-mcp-market-rates"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/market-rates` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
