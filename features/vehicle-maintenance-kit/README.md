# APICK 정비 소모품 키트 조회

**Look up a maintenance consumable parts kit for a Korean-market vehicle in one call..**

제조사·차명·연식(또는 차대번호)으로 오일·에어·에어컨·연료 필터, 점화, 브레이크 패드·디스크, 와이퍼, 벨트를 묶어 조회합니다. 세부분류마다 최대 5개, 전체는 limit 범위에서 돌려주며 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

- Endpoint: `https://apick.app/mcp/vehicle-maintenance-kit` (Streamable HTTP)
- Registry: `app.apick/vehicle-maintenance-kit`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-maintenance-kit https://apick.app/mcp/vehicle-maintenance-kit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-maintenance-kit": {
      "url": "https://apick.app/mcp/vehicle-maintenance-kit",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vehicle_maintenance_kit` | 정비 소모품 키트 조회 | Look up a maintenance consumable parts kit for a Korean-market vehicle in one call. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
