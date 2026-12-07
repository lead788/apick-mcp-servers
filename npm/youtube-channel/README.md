# apick-mcp-youtube-channel

**Look up a YouTube channel (name, handle, subscribers, description) and list items of its videos,...** — APICK 유튜브 채널 조회

유튜브 채널의 이름·핸들·구독자 수·소개와 영상·쇼츠·라이브·재생목록 탭의 목록을 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/youtube-channel` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-youtube-channel": {
      "command": "npx",
      "args": ["-y", "apick-mcp-youtube-channel"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/youtube-channel` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
