# apick-mcp-vehicle-history

**Korean vehicle flood and scrap history and highway toll unpaid checks.** — APICK Vehicle History

차량 침수·폐차 이력과 하이패스 미납 내역, 자동차등록원부 발급, 차량 소유자 일치·말소·검사유효 여부 판정을 제공합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/vehicle-history` (19 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-vehicle-history": {
      "command": "npx",
      "args": ["-y", "apick-mcp-vehicle-history"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/vehicle-history` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
