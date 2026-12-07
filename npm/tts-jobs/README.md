# apick-mcp-tts-jobs

**합성·정규화 예상 요금과 최대 예약금을 조회합니다.** — APICK TTS 예상 요금

TTS 예상 요금

stdio MCP bridge for the remote server `https://apick.app/mcp/tts-jobs` (6 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-tts-jobs": {
      "command": "npx",
      "args": ["-y", "apick-mcp-tts-jobs"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/tts-jobs` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
