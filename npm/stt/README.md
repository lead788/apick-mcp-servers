# apick-mcp-stt

**Convert a speech audio file to text (STT).** — APICK 오디오 텍스트 변환(STT)

음성 파일을 텍스트로 변환합니다. MP3, WAV, WMV 파일을 지원하며, 변환된 텍스트를 JSON으로 반환합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/stt` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-stt": {
      "command": "npx",
      "args": ["-y", "apick-mcp-stt"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/stt` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
