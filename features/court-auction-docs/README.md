# APICK 법원 경매 문서

**Get Korean court auction documents: the sale item specification (page images, image PDF and....**

법원 경매 물건의 매각물건명세서(쪽 이미지·이미지 PDF·판독 JSON)와 현황조사서(정형 JSON)를 받습니다. 준비된 문서가 있으면 바로 docs[]·images[]·json·bundle_url 을, 아직 없으면 202 와 job_id 를 돌려주며 court_auction_docs_status 로 완료를 확인합니다. 문서 묶음 ZIP 내려받기는 합계 10MB 이하는 30P, 초과분은 10MB 단위마다 10P가 추가됩니다. 공개 기간 밖이거나 사건이 없으면 접수하지 않아 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/court-auction-docs` (Streamable HTTP)
- Registry: `app.apick/court-auction-docs`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-docs https://apick.app/mcp/court-auction-docs \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-docs": {
      "url": "https://apick.app/mcp/court-auction-docs",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_docs` | 법원 경매 문서 | Get Korean court auction documents: the sale item specification (page images, image PDF and structured JSON) and the site survey report (structured JSON). | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
