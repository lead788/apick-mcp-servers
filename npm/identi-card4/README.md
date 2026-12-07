# apick-mcp-identi-card4

**Verify the authenticity of a Korean resident registration certificate (jumin-deungnok-deungbon)...** — APICK [Text] 주민등록등본 진위 확인

주민등록등본·초본의 문서확인번호로 진위 여부를 확인합니다. 문서확인번호를 네 구획으로 나눈 doc_num1~doc_num4(마지막 구획은 4~5자리)와 발급 종류 type(1: 온라인 발급, 2: 기타 발급)을 보냅니다. 정보주체의 동의 등 적법한 처리 근거를 확보한 경우에만 사용하십시오.

stdio MCP bridge for the remote server `https://apick.app/mcp/identi-card4` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-identi-card4": {
      "command": "npx",
      "args": ["-y", "apick-mcp-identi-card4"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/identi-card4` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
