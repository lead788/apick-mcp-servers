# apick-mcp-vehicle-part

**Look up a vehicle part and the vehicles it fits by OEM part number.** — APICK 부품 품번 조회

품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾지 못해도 정상 검색으로 과금됩니다(입력 오류만 무과금).

stdio MCP bridge for the remote server `https://apick.app/mcp/vehicle-part` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-vehicle-part": {
      "command": "npx",
      "args": ["-y", "apick-mcp-vehicle-part"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/vehicle-part` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
