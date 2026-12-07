# apick-mcp-venture-biz-info

**Look up venture company information of a Korean business, including financial statements and...** — APICK 벤처기업 정보조회

벤처기업을 대상으로 사업자 정보, 대차대조표, 손익계산서, 투자정보, 벤처기업확인정보를 조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/venture-biz-info` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-venture-biz-info": {
      "command": "npx",
      "args": ["-y", "apick-mcp-venture-biz-info"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/venture-biz-info` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
