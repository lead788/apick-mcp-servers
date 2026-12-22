# APICK 저녁 유동인구 확인

**Determine whether an administrative district has higher evening (18-22h) than daytime (9-17h)....**

행정동 코드와 날짜를 넣으면 서울 생활인구를 시간대별로 나눠 낮(9~17시)과 저녁(18~22시) 평균을 비교하고 저녁이 더 많은지 예/아니오로 판정합니다. 야간 영업·저녁 배달·늦은 시간 매장 검토에 씁니다. 시간대별 생활인구를 읽었으면 과금됩니다. 해당 날짜 자료가 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/seoul-pop-evening-check` (Streamable HTTP)
- Registry: `app.apick/seoul-pop-evening-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-seoul-pop-evening-check https://apick.app/mcp/seoul-pop-evening-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-seoul-pop-evening-check": {
      "url": "https://apick.app/mcp/seoul-pop-evening-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `seoul_pop_evening_check` | 저녁 유동인구 확인 | Determine whether an administrative district has higher evening (18-22h) than daytime (9-17h) living population from Seoul public data. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
