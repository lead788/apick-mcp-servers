# apick-mcp-domain-ip

**DNS lookup, WHOIS, IP geolocation, IP reputation, IP risk and reverse IP.** — APICK Domain and IP

도메인 DNS·WHOIS, IP 위치·평판·위험도(Tor·VPN 여부), 역방향 IP·IP 이력.

stdio MCP bridge for the remote server `https://apick.app/mcp/domain-ip` (28 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-domain-ip": {
      "command": "npx",
      "args": ["-y", "apick-mcp-domain-ip"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/domain-ip` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
