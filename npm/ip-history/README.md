# apick-mcp-ip-history

**Look up the historical IP address changes of a domain.** — APICK IP 변경 이력 조회

도메인에 대한 IP 주소 변경 이력 정보를 조회합니다. 최상위 도메인 기준으로 조회되며 하위 도메인은 추적되지 않습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/ip-history` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-ip-history": {
      "command": "npx",
      "args": ["-y", "apick-mcp-ip-history"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/ip-history` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
