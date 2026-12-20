# apick-mcp-tax-certificates

**Business tax certificate and tax document bundles for individuals and businesses.** — APICK Tax Certificates

개인·사업자 세무 증빙서류(사업자 증빙 묶음, 세무 서류 묶음)를 발급·조회합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/tax-certificates` (30 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-tax-certificates": {
      "command": "npx",
      "args": ["-y", "apick-mcp-tax-certificates"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/tax-certificates` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
