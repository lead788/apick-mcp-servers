# apick-mcp-korean-forms

**Korean official form catalog, preview, AI auto-fill and PDF generation.** — APICK Korean Forms

한국 서식(계약서·신청서 등) 목록·항목·미리보기, AI 자동 채우기, 문서 생성.

stdio MCP bridge for the remote server `https://apick.app/mcp/korean-forms` (6 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-korean-forms": {
      "command": "npx",
      "args": ["-y", "apick-mcp-korean-forms"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/korean-forms` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
