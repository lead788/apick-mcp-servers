# apick-mcp-web-data

**Firecrawl and Jina compatible page collection: markdown, site maps, batch jobs and change detection.** — APICK Web Data

한국형 Firecrawl·Jina 대체. 페이지를 Markdown·JSON 으로 정리하고, 사이트맵·여러 URL 일괄 처리·변경 감지·가격 추적을 제공합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/web-data` (27 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-web-data": {
      "command": "npx",
      "args": ["-y", "apick-mcp-web-data"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/web-data` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
