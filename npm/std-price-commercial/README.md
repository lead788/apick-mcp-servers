# apick-mcp-std-price-commercial

**Look up the official standard price of a commercial building unit or officetel in Korea by address.** — APICK 상가·오피스텔 기준시가

주소(지번·도로명) 또는 법정동코드+번지로 기준시가(㎡당 고시가격)·전용면적·호별 기준시가·고시일자를 조회합니다. unit_no(호실 번호)를 함께 보내면 해당 호실만, 없으면 최대 50건 목록을 돌려주며, 고시되지 않은 지역은 count 0으로 응답합니다.

stdio MCP bridge for the remote server `https://apick.app/mcp/std-price-commercial` (1 tool). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-std-price-commercial": {
      "command": "npx",
      "args": ["-y", "apick-mcp-std-price-commercial"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/std-price-commercial` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
