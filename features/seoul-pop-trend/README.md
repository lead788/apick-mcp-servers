# APICK 유동인구 시계열

**Summarize a short daily living-population trend for a Seoul administrative district..**

서울 행정동의 최근 최대 5일 생활인구 합계를 시계열로 모아 첫날과 마지막 날을 비교합니다. 단기 추이 확인에 씁니다. 2일 이상의 생활인구 추이를 계산했으면 과금됩니다. 기간이 5일을 넘거나 자료가 부족하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/seoul-pop-trend` (Streamable HTTP)
- Registry: `app.apick/seoul-pop-trend`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-seoul-pop-trend https://apick.app/mcp/seoul-pop-trend \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-seoul-pop-trend": {
      "url": "https://apick.app/mcp/seoul-pop-trend",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `seoul_pop_trend` | 유동인구 시계열 | Summarize a short daily living-population trend for a Seoul administrative district. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
