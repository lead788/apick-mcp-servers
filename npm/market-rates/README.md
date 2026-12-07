# apick-mcp-market-rates

**Crypto market prices, exchange rates and Korean and international interest rates.** — APICK Market Rates

암호화폐 통합 시세·김치프리미엄, 환율, 국내외 대출·기준 금리.

stdio MCP bridge for the remote server `https://apick.app/mcp/market-rates` (4 tools). Zero dependencies.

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
