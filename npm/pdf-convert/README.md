# apick-mcp-pdf-convert

**Convert PDF, DOCX, HTML, JSON to Excel and images, merge PDFs.** — APICK PDF Convert

HWP→PDF, 문서·이미지 형식 변환, 파일→Markdown, PDF↔DOCX, PDF→이미지, HTML→PDF, JSON→엑셀, PDF 병합, Base64→이미지 변환.

stdio MCP bridge for the remote server `https://apick.app/mcp/pdf-convert` (10 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-pdf-convert": {
      "command": "npx",
      "args": ["-y", "apick-mcp-pdf-convert"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/pdf-convert` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
