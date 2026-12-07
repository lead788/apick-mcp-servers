# apick-mcp-image-generation

**AI image generation, editing and batch image jobs.** — APICK Image Generation

AI 이미지 생성·편집과 대량 이미지 작업.

stdio MCP bridge for the remote server `https://apick.app/mcp/image-generation` (5 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-image-generation": {
      "command": "npx",
      "args": ["-y", "apick-mcp-image-generation"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/image-generation` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
