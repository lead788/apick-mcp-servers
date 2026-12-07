# apick-mcp-video-tools

**Extract MP3 audio and thumbnails from video files.** — APICK Video Tools

영상에서 MP3 음성과 대표 썸네일을 추출합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/video-tools` (2 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-video-tools": {
      "command": "npx",
      "args": ["-y", "apick-mcp-video-tools"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/video-tools` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
