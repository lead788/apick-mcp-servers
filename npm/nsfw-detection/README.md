# apick-mcp-nsfw-detection

**Detect whether an image contains NSFW (violent or sexually explicit) content and return an...** — APICK 선정적인 컨텐츠(NSFW) 탐지

이미지가 NSFW(폭력적·선정적) 콘텐츠인지 탐지해 nsfw_score 를 반환합니다. detail=1 입력 시 세부 판정 결과를 함께 반환합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/nsfw-detection` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-nsfw-detection": {
      "command": "npx",
      "args": ["-y", "apick-mcp-nsfw-detection"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/nsfw-detection` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
