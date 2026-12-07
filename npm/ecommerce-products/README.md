# apick-mcp-ecommerce-products

**Amazon and Coupang product detail lookup.** — APICK Ecommerce Products

아마존·쿠팡 상품 상세(가격·옵션·평점)를 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/ecommerce-products` (2 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-ecommerce-products": {
      "command": "npx",
      "args": ["-y", "apick-mcp-ecommerce-products"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/ecommerce-products` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
