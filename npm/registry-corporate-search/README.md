# apick-mcp-registry-corporate-search

**Find corporate registry targets in Korea by 13-digit corporate registration number or 10-digit...** — APICK 법인 등기 검색

법인등록번호 또는 사업자등록번호로 법인 등기 대상을 찾습니다. 개인사업자·미등록이면 결과가 없으며, 검색이 정상으로 끝났으면 결과가 없어도 40P가 차감됩니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/registry-corporate-search` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-registry-corporate-search": {
      "command": "npx",
      "args": ["-y", "apick-mcp-registry-corporate-search"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/registry-corporate-search` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
