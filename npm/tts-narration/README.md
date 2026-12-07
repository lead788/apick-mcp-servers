# apick-mcp-tts-narration

**Korean text to speech narration jobs with subtitles, voice options and voice conversion.** — APICK TTS Narration

한국어 TTS 내레이션 작업(견적·생성·상태·결과·자막), 목소리 목록, 음성 변환.

stdio MCP bridge for the remote server `https://apick.app/mcp/tts-narration` (12 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-tts-narration": {
      "command": "npx",
      "args": ["-y", "apick-mcp-tts-narration"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/tts-narration` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
