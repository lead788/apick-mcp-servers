# APICK 경매 물건 토탈 권리분석 결과(등기 발급 포함)

**Get the result of court_auction_total_ai_request..**

호출할 때마다 다음 등기를 접수하며 진행합니다. 준비 중이면 무과금으로 진행 상태를 알려주니 잠시 뒤 다시 호출하세요. 끝나면 권리분석 보고서(JSON)를 돌려줍니다. 결과는 1회 무료, 2회부터 회당 30P 이므로 받은 결과를 저장하세요.

- Endpoint: `https://apick.app/mcp/court-auction-total-ai-result` (Streamable HTTP)
- Registry: `app.apick/court-auction-total-ai-result`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-total-ai-result https://apick.app/mcp/court-auction-total-ai-result \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-total-ai-result": {
      "url": "https://apick.app/mcp/court-auction-total-ai-result",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_total_ai_result` | 경매 물건 토탈 권리분석 결과(등기 발급 포함) | Get the result of court_auction_total_ai_request. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
