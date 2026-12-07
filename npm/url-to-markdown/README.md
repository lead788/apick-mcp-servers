# apick-mcp-url-to-markdown

**Return the main content of a web page as clean Markdown and structured JSON (headings, links,...** — APICK URL을 Markdown·JSON으로 변환

임의의 웹페이지에서 메뉴·광고·각주를 걷어 낸 본문을 Markdown 또는 JSON 으로 정리합니다. 문서 정리·RAG 입력 만들기에 사용합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/url-to-markdown` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-url-to-markdown": {
      "command": "npx",
      "args": ["-y", "apick-mcp-url-to-markdown"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/url-to-markdown` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
