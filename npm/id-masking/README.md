# apick-mcp-id-masking

**Mask resident registration numbers and personal data on Korean ID document images.** — APICK ID Masking

신분증 이미지의 주민등록번호 뒷자리와 개인정보를 가려 주고 실명 대조(name_rrn_auth)를 제공합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/id-masking` (6 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-id-masking": {
      "command": "npx",
      "args": ["-y", "apick-mcp-id-masking"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/id-masking` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
