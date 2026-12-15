# APICK Vehicle History

**Korean vehicle flood and scrap history and highway toll unpaid checks.**

차량 침수·폐차 이력과 하이패스 미납 내역을 조회합니다.

- Endpoint: `https://apick.app/mcp/vehicle-history` (Streamable HTTP)
- Registry: `app.apick/vehicle-history`
- Tools: **5**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-history https://apick.app/mcp/vehicle-history \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-history": {
      "url": "https://apick.app/mcp/vehicle-history",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 5개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `get_car_flooding` | 차량 침수차 여부 조회 | Check whether a Korean vehicle has a flood damage record, by VIN or license plate number. | read |
| `get_car_scrap` | 차량 폐차사고처리 여부 조회 | Check whether a Korean vehicle has a scrap/total-loss accident record, by VIN or license plate number. | read |
| `hipass_unpaid` | 하이패스 미납 여부 조회 | Check whether a Korean vehicle has unpaid expressway (Hi-pass) tolls by plate number. | read |
| `vehicle_flood_check` | 침수 이력 확인(예/아니오) | Check whether a Korean vehicle has an insured flood-damage record (yes/no). | read |
| `pkg_used_car_check` | 중고차 매입 점검 묶음(침수·리콜) | One-call used-car check for a Korean vehicle: insured flood-damage record and recall/free-inspection notices. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
