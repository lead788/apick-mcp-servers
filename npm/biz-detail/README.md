# apick-mcp-biz-detail

**Look up general status information of a Korean business by its 10-digit business registration...** — APICK 사업자 정보 조회

사업자등록번호로 해당 사업자의 일반 현황 정보(대표자, 주소, 직원수, 설립일, 업종, 업태, 종목, 연락처, 사업자상태, 과세유형 등)를 조회합니다. 법인은 financial_info=Y 로 기업재무정보(요약재무제표·재무상태표·손익계산서)를 추가 요금 없이 함께 받을 수 있습니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/biz-detail` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-biz-detail": {
      "command": "npx",
      "args": ["-y", "apick-mcp-biz-detail"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/biz-detail` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
