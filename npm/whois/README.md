# apick-mcp-whois

**WHOIS lookup for a domain or IP address, returning registration and ownership information.** — APICK WHOIS 조회

특정 도메인 또는 IP의 WHOIS(등록·소유) 정보를 조회합니다. .kr/.한국 도메인, 국내 IP, AS번호(예: AS9318)도 조회할 수 있습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/whois` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-whois": {
      "command": "npx",
      "args": ["-y", "apick-mcp-whois"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/whois` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
