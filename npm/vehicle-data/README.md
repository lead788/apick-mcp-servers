# apick-mcp-vehicle-data

**Korean vehicle specs, parts fitment, tolls, EV charging and recall data.** — APICK Vehicle Data

차종 제원·카탈로그, 부품 적합성, 차대번호 해석, 배출가스·리콜, 통행료·전기차 충전소를 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/vehicle-data` (15 tools). Zero dependencies.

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
