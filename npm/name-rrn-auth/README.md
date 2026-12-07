# apick-mcp-name-rrn-auth

**Verify that a Korean name and resident registration number (RRN) match a real registered person.** — APICK 성명/주민등록번호 실명확인

성명과 주민등록번호의 일치 여부(실명 존재 여부)를 확인합니다. name, rrn1(앞 6자리), rrn2(뒤 7자리)를 모두 입력해야 합니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

stdio MCP bridge for the remote server `https://apick.app/mcp/name-rrn-auth` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-name-rrn-auth": {
      "command": "npx",
      "args": ["-y", "apick-mcp-name-rrn-auth"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/name-rrn-auth` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
