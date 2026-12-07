# apick-mcp-google-search

**Google web, image, news, shopping and maps search, rank checks and reverse image search.** — APICK Google Search

구글 웹·이미지·뉴스·쇼핑·지도 검색, 순위 확인, 이미지 역검색.

stdio MCP bridge for the remote server `https://apick.app/mcp/google-search` (7 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-google-search": {
      "command": "npx",
      "args": ["-y", "apick-mcp-google-search"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/google-search` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
