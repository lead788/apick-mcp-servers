# APICK 경매 물건 권리분석 요청(등기 직접 입력)

**Start an AI rights analysis of a Korean court auction item using registries the user already has..**

경매 사건(court·case_no·item_no)과 이미 발급한 등기부(registry_job_ids 또는 documents)를 넣으면 분석료 전액을 결제해 접수하고 job_id 를 돌려줍니다. 매각물건명세서(공개 기간이면)·사건 진행 정보·감정가 안분을 기본으로 붙이고, 대장 옵션(include_building·include_land)을 고르면 함께 결제하며 보고서에 붙지 않으면 환급합니다. 결과는 court_auction_rights_ai_result 로 받습니다.

- Endpoint: `https://apick.app/mcp/court-auction-rights-ai-request` (Streamable HTTP)
- Registry: `app.apick/court-auction-rights-ai-request`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-rights-ai-request https://apick.app/mcp/court-auction-rights-ai-request \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-rights-ai-request": {
      "url": "https://apick.app/mcp/court-auction-rights-ai-request",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_rights_ai_request` | 경매 물건 권리분석 요청(등기 직접 입력) | Start an AI rights analysis of a Korean court auction item using registries the user already has. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
