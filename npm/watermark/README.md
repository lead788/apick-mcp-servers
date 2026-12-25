# apick-mcp-watermark

**Add, read and remove your own watermarks on PDF, image and video files.** — APICK Watermark

PDF·이미지에 워터마크를 넣고 읽으며, 내 파일의 이미지·PDF·동영상 워터마크를 지웁니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/watermark` (7 tools). Zero dependencies.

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
