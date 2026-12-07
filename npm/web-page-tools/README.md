# apick-mcp-web-page-tools

**Fetch web pages as HTML or Markdown, capture screenshots and compare URL similarity.** — APICK Web Page Tools

웹페이지를 HTML·Markdown 으로 가져오고, 스크린샷·텍스트 좌표 추출, URL 유사도를 비교합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/web-page-tools` (5 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-web-page-tools": {
      "command": "npx",
      "args": ["-y", "apick-mcp-web-page-tools"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/web-page-tools` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
