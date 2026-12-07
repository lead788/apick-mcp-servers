# apick-mcp-youtube-subtitle

**Download the subtitles of a public YouTube video in one language as VTT, SRT or plain text.** — APICK 유튜브 자막 다운로드

유튜브 공개 영상의 자막을 언어별로 VTT·SRT·텍스트 파일로 내려받습니다. 제공 언어는 youtube_subtitle_list로 확인합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/youtube-subtitle` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-youtube-subtitle": {
      "command": "npx",
      "args": ["-y", "apick-mcp-youtube-subtitle"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/youtube-subtitle` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
