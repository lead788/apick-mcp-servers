# apick-mcp-court-auction-batch

**Batch-analyze up to 100 Korean court auction items by address or case numbers...** — APICK 법원 경매 대량 일괄 분석

주소·사건 목록을 한 번에 보내 물건별로 예상 낙찰가 구간과 권리 위험 플래그를 받습니다. CSV 원문을 함께 돌려줍니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-batch` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-batch": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-batch"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-batch` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
