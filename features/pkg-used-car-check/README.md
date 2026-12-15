# APICK 중고차 매입 점검 묶음(침수·리콜)

**One-call used-car check for a Korean vehicle: insured flood-damage record and....**

차량번호 또는 차대번호 하나로 침수 이력과 리콜·무상점검 대상 여부를 한 번에 판정합니다. 단품으로 따로 부르는 것보다 저렴하고, 판정하지 못한 항목은 과금하지 않습니다. 두 항목이 모두 판정되면 90P, 한 항목만 판정되면 그 항목만큼만 과금됩니다. 둘 다 실패하면 과금되지 않습니다. summary.flagged 에 '예'(위험)로 나온 항목 키가 들어 있습니다.

- Endpoint: `https://apick.app/mcp/pkg-used-car-check` (Streamable HTTP)
- Registry: `app.apick/pkg-used-car-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-pkg-used-car-check https://apick.app/mcp/pkg-used-car-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-pkg-used-car-check": {
      "url": "https://apick.app/mcp/pkg-used-car-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `pkg_used_car_check` | 중고차 매입 점검 묶음(침수·리콜) | One-call used-car check for a Korean vehicle: insured flood-damage record and recall/free-inspection notices. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
