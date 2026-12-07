# apick-mcp-google-search-api

**Google keyword search: return web search results (link, title, snippet) for a keyword.** — APICK 구글 키워드 검색

특정 키워드의 구글 검색 결과(링크·제목·요약)를 조회합니다. page 로 결과 페이지를 넘겨 가며 조회할 수 있습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/google-search-api` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-google-search-api": {
      "command": "npx",
      "args": ["-y", "apick-mcp-google-search-api"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/google-search-api` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
