# apick-mcp-bundle-lookup

**One-call bundles for vendor, vehicle, address, real estate and disclosure checks in Korea.** — APICK Bundle Lookup

사업자·입찰·차량·주소·실거래가·증빙 진위·공시를 묶음 한 번 호출로 확인합니다. 구성원마다 성공·실패가 나뉘어 돌아옵니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/bundle-lookup` (8 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-bundle-lookup": {
      "command": "npx",
      "args": ["-y", "apick-mcp-bundle-lookup"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/bundle-lookup` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
