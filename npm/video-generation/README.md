# apick-mcp-video-generation

**Asynchronous AI video generation jobs with multiple video model families.** — APICK Video Generation

AI 영상 생성 작업(접수·상태 조회)을 여러 영상 모델로 제공합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/video-generation` (22 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-video-generation": {
      "command": "npx",
      "args": ["-y", "apick-mcp-video-generation"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/video-generation` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
