# apick-mcp-identi-card1

**Verify the authenticity of a Korean resident registration card (jumin-deungnokjeung) using text...** — APICK [Text] 주민등록증 진위 확인

주민등록증의 기재 정보를 입력해 진위 여부를 확인합니다. name, rrn1, rrn2, date 네 항목을 모두 입력해야 하며, date는 숫자만 허용됩니다(예: 20230101). 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

stdio MCP bridge for the remote server `https://apick.app/mcp/identi-card1` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-identi-card1": {
      "command": "npx",
      "args": ["-y", "apick-mcp-identi-card1"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/identi-card1` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
