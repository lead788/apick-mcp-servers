# apick-mcp-tax-invoice-third-party-check

**Verify the issuance of a Korean electronic tax invoice or e-statement (.** — APICK 전자세금계산서 발급사실 확인

제3자 발급사실 조회). 공급자 사업자등록번호·공급받는자 등록번호·승인번호·작성일자·공급가액으로 전자세금계산서·전자계산서 발급 사실을 확인합니다. 확인 결과는 verified(true 발급 사실 확인, false 발급 이력 없음)로 응답하며 원문은 돌려주지 않습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/tax-invoice-third-party-check` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-tax-invoice-third-party-check": {
      "command": "npx",
      "args": ["-y", "apick-mcp-tax-invoice-third-party-check"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/tax-invoice-third-party-check` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
