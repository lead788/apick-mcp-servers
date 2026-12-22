# APICK 경매 물건 토탈 권리분석 요청(등기 발급 포함)

**Start a full AI rights analysis of a Korean court auction item, including registry retrieval..**

경매 사건(court·case_no·item_no)만 넣으면 목적물 부동산 고유번호로 등기부를 차례로 열람·발급하고 job_id 를 돌려줍니다(부동산등기부등본 옵션). 접수할 때 등기 장수 × 열람 1300P(발급 1700P)와 분석료 150~250P 가 모두 결제되므로 반드시 사용자에게 장수와 금액을 확인한 뒤 호출하세요. include_registry=false 로 이미 가진 등기(registry_job_ids·documents)를 넣으면 등기 비용은 0P입니다. 결과는 court_auction_total_ai_result 로 받습니다.

- Endpoint: `https://apick.app/mcp/court-auction-total-ai-request` (Streamable HTTP)
- Registry: `app.apick/court-auction-total-ai-request`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-total-ai-request https://apick.app/mcp/court-auction-total-ai-request \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-total-ai-request": {
      "url": "https://apick.app/mcp/court-auction-total-ai-request",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_total_ai_request` | 경매 물건 토탈 권리분석 요청(등기 발급 포함) | Start a full AI rights analysis of a Korean court auction item, including registry retrieval. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
