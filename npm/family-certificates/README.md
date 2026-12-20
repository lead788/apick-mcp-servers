# apick-mcp-family-certificates

**Korean family relation certificates issued after the user approves on their phone.** — APICK Family Certificates

본인 간편인증 승인 후 기본증명서·가족관계증명서·혼인관계증명서·입양관계증명서(일반·상세)를 발급합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/family-certificates` (22 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-family-certificates": {
      "command": "npx",
      "args": ["-y", "apick-mcp-family-certificates"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/family-certificates` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
