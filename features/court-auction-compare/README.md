# APICK 법원 경매 물건 비교 분석

**Compare two to five Korean court auction items with estimates, market, bids and rights..**

2~5건을 예상 낙찰가·시세·입찰가 계산으로 같은 기준에서 비교하고 순위·차이·CSV를 돌려줍니다. 권리관계와 AI 요약도 선택할 수 있습니다.

- Endpoint: `https://apick.app/mcp/court-auction-compare` (Streamable HTTP)
- Registry: `app.apick/court-auction-compare`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-compare https://apick.app/mcp/court-auction-compare \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-compare": {
      "url": "https://apick.app/mcp/court-auction-compare",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_compare` | 법원 경매 물건 비교 분석 | Compare two to five Korean court auction items side by side with estimates, market references, bid calculations and optional rights. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
