# apick-mcp-image-analysis

**Unsafe image detection, image similarity and word cloud generation.** — APICK Image Analysis

유해 이미지 판별, 이미지 유사도, 워드클라우드 생성.

stdio MCP bridge for the remote server `https://apick.app/mcp/image-analysis` (3 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-image-analysis": {
      "command": "npx",
      "args": ["-y", "apick-mcp-image-analysis"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/image-analysis` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
