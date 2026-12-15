# APICK 차종별 시세 추이

**APICK Korean API: car market trend.**

차종별 매물 가격을 가격대 구간으로 나눠 분포와 최저·최고·평균을 계산합니다. 중고차, 추이, 시세.

- Endpoint: `https://apick.app/mcp/car-market-trend` (Streamable HTTP)
- Registry: `app.apick/car-market-trend`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-car-market-trend https://apick.app/mcp/car-market-trend \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-car-market-trend": {
      "url": "https://apick.app/mcp/car-market-trend",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `car_market_trend` | 차종별 시세 추이 | 차종별 매물 가격을 가격대 구간으로 나눠 분포와 최저·최고·평균을 계산합니다. 중고차, 추이, 시세. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
