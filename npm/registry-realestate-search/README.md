# apick-mcp-registry-realestate-search

**Find real estate registry targets in Korea by road/lot address or 14-digit property number.** — APICK 부동산 등기 검색

주소 또는 부동산고유번호로 등기부등본 열람·발급 대상을 찾습니다. 특정 대상을 발급하려면 결과 targets의 pin(부동산고유번호)을 registry_realestate_jobs_create에 전달하세요. 결과가 없어도 검색이 정상으로 끝나면 40P가 차감되고, 실패하면 0P입니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/registry-realestate-search` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-registry-realestate-search": {
      "command": "npx",
      "args": ["-y", "apick-mcp-registry-realestate-search"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/registry-realestate-search` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
