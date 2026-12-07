# apick-mcp-identi-card2

**Check Korean driver license number and personal details.** — APICK [Text] 운전면허증 진위 확인

운전면허번호와 인적사항을 조회합니다. birth_y, birth_m, birth_d, name과 licen_no0~licen_no3은 필수입니다. ghost_num(식별번호)은 생략·빈값·임의 문자열 모두 허용하며 전달값을 판정에 사용하지 않습니다. rrn1, rrn2도 선택 입력입니다. 암호일련번호 자체나 실물 면허증의 위·변조 여부는 검증하지 않습...

stdio MCP bridge for the remote server `https://apick.app/mcp/identi-card2` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-identi-card2": {
      "command": "npx",
      "args": ["-y", "apick-mcp-identi-card2"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/identi-card2` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
