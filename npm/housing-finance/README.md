# apick-mcp-housing-finance

**Korean housing loan, mortgage application and housing pension balance lookups.** — APICK Housing Finance

본인 인증 후 주택담보대출·주택자금 보증료 미환급금·주택연금 보증잔액·대출 진행단계·모기지론 신청결과를 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/housing-finance` (12 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-housing-finance": {
      "command": "npx",
      "args": ["-y", "apick-mcp-housing-finance"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/housing-finance` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
