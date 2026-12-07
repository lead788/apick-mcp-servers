# apick-mcp-vehicle-model-info

**Look up specifications of a Korean-market vehicle model (passenger cars and...** — APICK 차종별 차량정보 조회

브랜드·차명·연식·등급으로 해당 차종(승용차와 오토바이·스쿠터 같은 이륜차)의 제원(배기량·연비·치수·타이어·소모품 규격 등), 사양, 등급 후보를 조회합니다. 차명 없이 부르면 브랜드·차종 목록을 돌려줍니다. 차명·등급 표기가 달라도 가장 비슷한 차종을 찾아 주며, 확신이 높으면 그 차종의 제원과 함께 추천(추천.자동선택, 추천.대안)을 알려주고 확...

stdio MCP bridge for the remote server `https://apick.app/mcp/vehicle-model-info` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-vehicle-model-info": {
      "command": "npx",
      "args": ["-y", "apick-mcp-vehicle-model-info"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/vehicle-model-info` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
