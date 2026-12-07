# apick-mcp-youtube-thumbnail

**Download the largest thumbnail of a public YouTube video as a JPG image.** — APICK 유튜브 썸네일 다운로드

유튜브 공개 영상의 가장 큰 썸네일 이미지를 JPG 파일로 내려받습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/youtube-thumbnail` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-youtube-thumbnail": {
      "command": "npx",
      "args": ["-y", "apick-mcp-youtube-thumbnail"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/youtube-thumbnail` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
