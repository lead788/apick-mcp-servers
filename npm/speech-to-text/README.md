# apick-mcp-speech-to-text

**Korean speech to text transcription for audio files.** — APICK Speech to Text

음성 파일을 한국어 텍스트로 변환합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/speech-to-text` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-speech-to-text": {
      "command": "npx",
      "args": ["-y", "apick-mcp-speech-to-text"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/speech-to-text` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
