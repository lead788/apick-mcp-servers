# apick-mcp-business-lookup

**Korean business registration lookup, venture and e-commerce status, tax certificate checks.** — APICK Business Lookup

사업자등록번호로 사업자 상태·상세를 조회하고, 벤처·통신판매 신고, 세금 증빙 진위, 입찰 제재 업체를 확인합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/business-lookup` (15 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-business-lookup": {
      "command": "npx",
      "args": ["-y", "apick-mcp-business-lookup"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/business-lookup` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
