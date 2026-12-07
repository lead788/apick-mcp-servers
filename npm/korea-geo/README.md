# apick-mcp-korea-geo

**Korean address search, geocoding, standardization, administrative codes and site analysis.** — APICK Korea Geo

주소 검색·좌표 변환·표준화·행정코드·경계·입지 분석을 제공합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/korea-geo` (17 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-korea-geo": {
      "command": "npx",
      "args": ["-y", "apick-mcp-korea-geo"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/korea-geo` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
