# APICK 법원 경매 예상 낙찰가

**Estimate the likely winning bid range of a Korean court auction item...**

감정가·최저가·유찰 횟수가 같은 용도·지역의 과거 매각 표본으로 예상 낙찰가 범위와 낙찰 확률을 계산합니다. 표본이 10건 미만이면 값을 만들지 않고 무과금 오류로 응답합니다.

- Endpoint: `https://apick.app/mcp/court-auction-estimate` (Streamable HTTP)
- Registry: `app.apick/court-auction-estimate`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-estimate https://apick.app/mcp/court-auction-estimate \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-estimate": {
      "url": "https://apick.app/mcp/court-auction-estimate",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_estimate` | 법원 경매 예상 낙찰가 | Estimate the likely winning bid range from appraisal price, failed count and comparable court auction sales. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
