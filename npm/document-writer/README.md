# apick-mcp-document-writer

**Create, edit, review and download documents with AI writing assistance and workflows.** — APICK Document Writer

문서 작성·수정·AI 작성·검토·첨부·PDF 다운로드와 단계형 작성 워크플로.

stdio MCP bridge for the remote server `https://apick.app/mcp/document-writer` (26 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-document-writer": {
      "command": "npx",
      "args": ["-y", "apick-mcp-document-writer"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/document-writer` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
