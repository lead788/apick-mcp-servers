# apick-mcp-social-insurance

**Korean health and social insurance payment records and certificates, plus verification bundles.** — APICK Social Insurance

본인 인증 후 건강보험료 납부확인서·4대 사회보험료·고용·산재보험 부과내역·기준보수이력과 경력·대출·폐업·개인회생 증빙 묶음을 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/social-insurance` (28 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-social-insurance": {
      "command": "npx",
      "args": ["-y", "apick-mcp-social-insurance"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/social-insurance` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
