# apick-mcp-civil-documents

**Korean resident registration copies and other civil documents issued after user approval.** — APICK Civil Documents

본인 인증 후 주민등록표 등본·초본, 병적증명서, 출입국 사실증명, 여권 발급 상태, 주정차 과태료 대상, 자격·확인서 진위, 전기·상수도 요금 등 민원서류를 발급·조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/civil-documents` (24 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-civil-documents": {
      "command": "npx",
      "args": ["-y", "apick-mcp-civil-documents"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/civil-documents` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
