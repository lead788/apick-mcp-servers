# apick-mcp-etax-invoice

**Korean electronic tax invoice lists, summaries, issuance and amendment for business owners.** — APICK E-Tax Invoice

사업자 본인 인증 후 전자세금계산서 매출·매입 내역·합계표·통계·거래처·품목을 조회하고 발급·수정·전송 상태를 확인합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/etax-invoice` (20 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-etax-invoice": {
      "command": "npx",
      "args": ["-y", "apick-mcp-etax-invoice"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/etax-invoice` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
