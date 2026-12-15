# APICK 침수 이력 확인(예/아니오)

**Check whether a Korean vehicle has an insured flood-damage record (yes/no)..**

차량번호 또는 차대번호로 보험 처리된 침수 사고 이력이 있는지 예/아니오로 판정합니다. 중고차 매입·할부·보험 인수 전에 씁니다. 이력이 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 조회 결과를 받지 못하면 과금되지 않습니다. 보험으로 처리하지 않은 침수는 기록에 없으므로 '아니오'가 침수가 없었다는 보증은 아닙니다.

- Endpoint: `https://apick.app/mcp/vehicle-flood-check` (Streamable HTTP)
- Registry: `app.apick/vehicle-flood-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-flood-check https://apick.app/mcp/vehicle-flood-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-flood-check": {
      "url": "https://apick.app/mcp/vehicle-flood-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vehicle_flood_check` | 침수 이력 확인(예/아니오) | Check whether a Korean vehicle has an insured flood-damage record (yes/no). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
