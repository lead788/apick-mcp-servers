# apick-mcp-corporate-disclosure

**Korean corporate disclosures, company profiles, financial trends and ownership.** — APICK Corporate Disclosure

상장·외감 법인의 공시 목록, 공시 대상 기업 개요, 재무제표와 재무 추이, 주주·임원·자사주 현황, 기업 종합 리포트, 법인 개황을 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/corporate-disclosure` (8 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-corporate-disclosure": {
      "command": "npx",
      "args": ["-y", "apick-mcp-corporate-disclosure"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/corporate-disclosure` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
