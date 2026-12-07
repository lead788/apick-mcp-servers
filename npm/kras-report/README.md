# apick-mcp-kras-report

**Submit a real estate comprehensive report (.** — APICK 부동산종합보고서 접수

부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. 법정동코드와 지번으로 토지·건물의 대장 정보를 모은 PDF 보고서 접수를 하고 100P를 예약합니다. 처리(보통 1분 이내) 뒤 kras_report_jobs_status 로 JSON 결과...

stdio MCP bridge for the remote server `https://apick.app/mcp/kras-report` (3 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-kras-report": {
      "command": "npx",
      "args": ["-y", "apick-mcp-kras-report"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/kras-report` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
