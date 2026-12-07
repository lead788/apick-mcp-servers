# apick-mcp-vehicle-data

**Korean vehicle specs, catalog, parts, emissions, recalls and tax calculation.** — APICK Vehicle Data

차종 제원·카탈로그, 호환 부품, 배출가스 등급, 리콜, 자동차세 계산을 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/vehicle-data` (7 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-vehicle-data": {
      "command": "npx",
      "args": ["-y", "apick-mcp-vehicle-data"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/vehicle-data` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
