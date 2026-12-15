# APICK 법원 경매 조건 맞춤 추천

**Score Korean court auction items by strategy and refine the top five with bid calculation..**

지역·용도·가격대·매각기일 조건과 투자 성향을 넣으면 후보를 점수화해 추천하고, 상위 5건의 예상 낙찰가와 입찰가 수익성을 함께 계산합니다. AI 요약을 붙입니다.

- Endpoint: `https://apick.app/mcp/court-auction-recommend` (Streamable HTTP)
- Registry: `app.apick/court-auction-recommend`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-recommend https://apick.app/mcp/court-auction-recommend \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-recommend": {
      "url": "https://apick.app/mcp/court-auction-recommend",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_recommend` | 법원 경매 조건 맞춤 추천 | Score Korean court auction items by strategy and refine the top five with expected price and bid calculation. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
