# apick-mcp-youtube-subtitle-list

**List the manual and auto-generated subtitle languages available for a public YouTube video.** — APICK 유튜브 자막 목록 조회

유튜브 공개 영상에서 제공하는 수동 자막과 자동 생성 자막의 언어 목록을 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/youtube-subtitle-list` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-youtube-subtitle-list": {
      "command": "npx",
      "args": ["-y", "apick-mcp-youtube-subtitle-list"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/youtube-subtitle-list` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
