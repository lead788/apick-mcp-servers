# apick-mcp-check-phone-valid

**Validate and format a phone number and check the carrier and line type.** — APICK 전화번호 유효성 검사

전화번호 형식 검사와 통신사·회선유형 확인을 함께 제공합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/check-phone-valid` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-check-phone-valid": {
      "command": "npx",
      "args": ["-y", "apick-mcp-check-phone-valid"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/check-phone-valid` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
