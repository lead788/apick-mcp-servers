# APICK 자동차 종합 조회 패키지

**One-call Korean vehicle check by plate number: flood record, scrap record, recall notices and....**

차량번호 하나로 침수 이력, 폐차 사고 처리 이력, 리콜·무상점검 대상, 하이패스 미납을 한 번에 조회합니다. 본인 인증 없이 바로 결과를 받고, 조회하지 못한 항목은 과금하지 않습니다. 네 항목이 모두 조회되면 180P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 이력이나 미납이 없어도 조회가 정상으로 끝난 항목은 과금됩니다. summary.flagged 에 확인이 필요한 항목 키가 들어 있습니다.

- Endpoint: `https://apick.app/mcp/pkg-vehicle-total-check` (Streamable HTTP)
- Registry: `app.apick/pkg-vehicle-total-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-pkg-vehicle-total-check https://apick.app/mcp/pkg-vehicle-total-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-pkg-vehicle-total-check": {
      "url": "https://apick.app/mcp/pkg-vehicle-total-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `pkg_vehicle_total_check` | 자동차 종합 조회 패키지 | One-call Korean vehicle check by plate number: flood record, scrap record, recall notices and unpaid expressway tolls. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
