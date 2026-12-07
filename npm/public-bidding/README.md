# apick-mcp-public-bidding

**Korean public procurement bid notices and award results.** — APICK Public Bidding

공공 입찰 공고와 낙찰 결과를 검색합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/public-bidding` (2 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-public-bidding": {
      "command": "npx",
      "args": ["-y", "apick-mcp-public-bidding"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/public-bidding` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
