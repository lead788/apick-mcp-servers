# apick-mcp-id-card-verify

**Verify Korean resident ID, driver license, passport and alien registration authenticity.** — APICK ID Card Verify

주민등록증·운전면허증·여권·외국인등록증 진위를 정보 입력 또는 신분증 이미지로 확인합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/id-card-verify` (10 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-id-card-verify": {
      "command": "npx",
      "args": ["-y", "apick-mcp-id-card-verify"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/id-card-verify` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
