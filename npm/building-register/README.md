# apick-mcp-building-register

**Korean building register lookup by address or parcel.** — APICK Building Register

주소·지번으로 건축물대장(표제부·층별·전유부 등)을 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/building-register` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-building-register": {
      "command": "npx",
      "args": ["-y", "apick-mcp-building-register"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/building-register` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
