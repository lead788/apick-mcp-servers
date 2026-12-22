# APICK 지하철역 혼잡도 확인

**Check whether a Seoul subway station averages at least 50,000 daily boardings and alightings in....**

호선·역명·조회 기간(최대 31일)을 넣으면 서울 지하철 일별 승하차 인원을 합산해 하루 평균이 5만 명 이상인지 예/아니오로 판정합니다. 매장 입지·광고 집행·출근길 혼잡 검토에 씁니다. 승하차 자료를 읽었으면 과금됩니다. 해당 기간·역 자료가 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/seoul-subway-crowd-check` (Streamable HTTP)
- Registry: `app.apick/seoul-subway-crowd-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-seoul-subway-crowd-check https://apick.app/mcp/seoul-subway-crowd-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-seoul-subway-crowd-check": {
      "url": "https://apick.app/mcp/seoul-subway-crowd-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `seoul_subway_crowd_check` | 지하철역 혼잡도 확인 | Check whether a Seoul subway station averages at least 50,000 daily boardings and alightings in a period. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
