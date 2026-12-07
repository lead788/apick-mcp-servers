# apick-mcp-real-estate-report

**Comprehensive Korean real estate report generation as PDF.** — APICK Real Estate Report

필지 단위 부동산종합보고서를 작업으로 접수하고 상태 확인·PDF 로 받습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/real-estate-report` (3 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-real-estate-report": {
      "command": "npx",
      "args": ["-y", "apick-mcp-real-estate-report"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/real-estate-report` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
