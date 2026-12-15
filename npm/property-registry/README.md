# apick-mcp-property-registry

**Korean real estate and corporate registry search, issuance jobs and document verification.** — APICK Property Registry

부동산·법인 등기부등본을 검색·열람·발급하고 발급 문서의 진위를 확인합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/property-registry` (16 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-property-registry": {
      "command": "npx",
      "args": ["-y", "apick-mcp-property-registry"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/property-registry` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
