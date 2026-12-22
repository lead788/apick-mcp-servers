# APICK 전기차 충전소 조회

**Find nearby electric vehicle charging stations by address or coordinates with radius, speed....**

주소 또는 위도·경도와 반경(최대 5km)을 넣으면 가까운 전기차 충전소의 위치·충전기 수·급속/완속·상태를 정리합니다. 급속·완속만 골라 볼 수 있습니다. 충전요금·회원권은 충전사업자마다 달라 응답에 포함하지 않습니다. 주차 무료 여부는 parking_free로 확인하세요. 반경 내 충전소를 찾으면 과금됩니다. 위치를 찾지 못하거나 반경 내 충전소가 없으면 과금되지 않습니다. 충전기 상태는 조회 시점 기준이며 실제 충전 가능 여부는 현장·사업자 안내를 확인하세요.

- Endpoint: `https://apick.app/mcp/charging-station` (Streamable HTTP)
- Registry: `app.apick/charging-station`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-charging-station https://apick.app/mcp/charging-station \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-charging-station": {
      "url": "https://apick.app/mcp/charging-station",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `charging_station` | 전기차 충전소 조회 | Find nearby electric vehicle charging stations by address or coordinates with radius, speed filter, charger counts and status. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
