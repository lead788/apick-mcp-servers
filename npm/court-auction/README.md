# apick-mcp-court-auction

**Korean court auction listings, search and new or changed item feeds.** — APICK Court Auction

법원 경매 물건 상세·목록 검색, 주소 역조회, 예상 낙찰가·통계·시세·권리관계 요약과 신규·변경 피드를 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction` (13 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
