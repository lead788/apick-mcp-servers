# apick-mcp-registry-realestate

**View and issue a real estate registry certificate in one call.** — APICK 부동산 등기 열람·발급

검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P,...

stdio MCP bridge for the remote server `https://apick.app/mcp/registry-realestate` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-registry-realestate": {
      "command": "npx",
      "args": ["-y", "apick-mcp-registry-realestate"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/registry-realestate` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
