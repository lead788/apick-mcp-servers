# apick-mcp-location

**Look up the geographic location of a domain or IP address.** — APICK 도메인/IP 위치 조회

도메인 또는 IP의 위치(지리 정보)를 조회합니다. 도메인을 입력하면 해당 도메인의 IP를 찾아 위치를 반환합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/location` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-location": {
      "command": "npx",
      "args": ["-y", "apick-mcp-location"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/location` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
