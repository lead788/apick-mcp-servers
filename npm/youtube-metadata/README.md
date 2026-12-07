# apick-mcp-youtube-metadata

**Look up metadata of a public YouTube video: title, channel, duration, views, likes, upload date,...** — APICK 유튜브 영상 정보 조회

유튜브 공개 영상의 제목·채널·길이·조회수·좋아요·업로드일·설명·태그·챕터·썸네일 목록을 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/youtube-metadata` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-youtube-metadata": {
      "command": "npx",
      "args": ["-y", "apick-mcp-youtube-metadata"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/youtube-metadata` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
