# apick-mcp-real-estate-price

**Korean real estate trade and rent prices, official land and property price history.** — APICK Real Estate Price

아파트·주택 실거래가와 전월세, 공시지가·공시가격 추이, 상가 기준시가, 건축물 지방세 시가표준액, 토지 정보를 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/real-estate-price` (11 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-real-estate-price": {
      "command": "npx",
      "args": ["-y", "apick-mcp-real-estate-price"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/real-estate-price` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
