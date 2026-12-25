# APICK 차대번호(VIN) 해석

**APICK Korean API: vehicle vin.**

Decode a 17-character VIN into manufacturer, country, model year and candidate Korean-market vehicles. 17자리 차대번호(VIN)의 제조사·제조국·연식과 제원의 후보 차량을 로컬 규칙으로 해석합니다. 후보 차량의 model·maker·modelYear 를 vehicle_parts 나 vehicle_maintenance_kit 에 그대로 넣어 이어서 조회할 수 있습니다. 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

- Endpoint: `https://apick.app/mcp/vehicle-vin` (Streamable HTTP)
- Registry: `app.apick/vehicle-vin`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-vin https://apick.app/mcp/vehicle-vin \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-vin": {
      "url": "https://apick.app/mcp/vehicle-vin",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vehicle_vin` | 차대번호(VIN) 해석 | Decode a 17-character VIN into manufacturer, country, model year and candidate Korean-market vehicles. 17 | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
