# apick-mcp-face-analysis

**Face detection, face similarity, face blur and selfie based identity verification.** — APICK Face Analysis

얼굴 검출·유사도 비교·블러 처리, 신분증+셀프 영상 본인 확인(eKYC).

stdio MCP bridge for the remote server `https://apick.app/mcp/face-analysis` (4 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-face-analysis": {
      "command": "npx",
      "args": ["-y", "apick-mcp-face-analysis"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/face-analysis` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
