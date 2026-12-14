# apick-mcp-business-search

**Search Korean businesses by industry, region, radius, size, finance and contact channels.** — APICK Business Search

업종·지역·반경·규모·재무·연락처 조건으로 사업자를 찾고, 영업 리드·기업 분석·상권 분석 패키지와 통계를 받습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/business-search` (27 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-business-search": {
      "command": "npx",
      "args": ["-y", "apick-mcp-business-search"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/business-search` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
