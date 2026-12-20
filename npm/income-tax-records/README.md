# apick-mcp-income-tax-records

**Income and tax return history, employment status and income certificate bundles.** — APICK Income Tax Records

종합소득세 신고 이력, 근로·사업 소득, 고용 정보, 소득 증빙 묶음을 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/income-tax-records` (26 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-income-tax-records": {
      "command": "npx",
      "args": ["-y", "apick-mcp-income-tax-records"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/income-tax-records` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
