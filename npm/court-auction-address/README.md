# apick-mcp-court-auction-address

**Find Korean court auction items by address...** — APICK 법원 경매 주소 역조회

주소(도로명·지번)로 전국 법원 경매 물건을 찾습니다. 사건번호를 몰라도 사건·물건·매각기일·감정가·최저가를 확인하며, 정확 일치가 없으면 일부가 겹치는 후보를 점수순으로 돌려줍니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/court-auction-address` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-court-auction-address": {
      "command": "npx",
      "args": ["-y", "apick-mcp-court-auction-address"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/court-auction-address` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
