# apick-mcp-contact-validation

**Email validity and risk checks, phone number validity and spam number lookup.** — APICK Contact Validation

이메일 유효성·위험도(일괄 포함), 전화번호 유효성, 스팸 번호 여부를 검사합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/contact-validation` (4 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-contact-validation": {
      "command": "npx",
      "args": ["-y", "apick-mcp-contact-validation"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/contact-validation` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
