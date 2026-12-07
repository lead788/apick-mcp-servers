# apick-mcp-youtube-search

**Search YouTube by keyword and list videos, shorts, channels or playlists with title, channel,...** — APICK 유튜브 검색

키워드로 유튜브 영상·쇼츠·채널·재생목록을 검색합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/youtube-search` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-youtube-search": {
      "command": "npx",
      "args": ["-y", "apick-mcp-youtube-search"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/youtube-search` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
