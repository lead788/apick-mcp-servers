# apick-mcp-watermark

**Apply, read and draw watermarks on PDF and image files.** — APICK Watermark

PDF·이미지에 워터마크를 넣고 읽고 그립니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/watermark` (4 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-watermark": {
      "command": "npx",
      "args": ["-y", "apick-mcp-watermark"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/watermark` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
