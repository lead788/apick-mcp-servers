# apick-mcp-vehicle-parts

**Look up vehicle parts that fit a Korean-market vehicle by brand, model name and model year.** — APICK 차량 적용부품 조회

제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류(휠·전조등·후미등·브레이크·필터·엔진·구동·현가·조향·차체·외장)로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part 에 넣으면 같은 부품의 적용 차량을 확인할 수 있습니다. 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

stdio MCP bridge for the remote server `https://apick.app/mcp/vehicle-parts` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-vehicle-parts": {
      "command": "npx",
      "args": ["-y", "apick-mcp-vehicle-parts"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/vehicle-parts` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
