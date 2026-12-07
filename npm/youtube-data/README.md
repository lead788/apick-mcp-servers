# apick-mcp-youtube-data

**YouTube search, channels, playlists, comments, subtitles, metadata and thumbnails.** — APICK YouTube Data

유튜브 검색·채널·재생목록·해시태그·댓글·자막·영상 정보·썸네일.

stdio MCP bridge for the remote server `https://apick.app/mcp/youtube-data` (10 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-youtube-data": {
      "command": "npx",
      "args": ["-y", "apick-mcp-youtube-data"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/youtube-data` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
