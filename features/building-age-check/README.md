# APICK 건물 노후 여부 확인(사용승인 경과 연수)

**Check from the Korean building register whether a building is older than a given number of years....**

건축물대장의 사용승인일로 건물이 기준 연수(기본 30년, years 로 바꿀 수 있음) 이상 지났는지 판정하고 경과 연수와 구조를 알려 줍니다. 매수·담보·보험 심사와 노후 건물 선별에 씁니다. 기준 연수 미만이어도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 대장을 찾지 못했거나 사용승인일이 비어 있으면 과금되지 않습니다. 동이 여러 개인데 동마다 결과가 다르면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다.

- Endpoint: `https://apick.app/mcp/building-age-check` (Streamable HTTP)
- Registry: `app.apick/building-age-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-building-age-check https://apick.app/mcp/building-age-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-building-age-check": {
      "url": "https://apick.app/mcp/building-age-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `building_age_check` | 건물 노후 여부 확인(사용승인 경과 연수) | Check from the Korean building register whether a building is older than a given number of years since use approval (default 30). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
