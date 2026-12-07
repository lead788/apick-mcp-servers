# APICK Court Auction

**Korean court auction listings, search and new or changed item feeds.**

법원 경매 물건 상세·목록 검색과 신규·변경 물건 피드를 조회합니다.

- Endpoint: `https://apick.app/mcp/court-auction` (Streamable HTTP)
- Registry: `app.apick/court-auction`
- Tools: **3**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction https://apick.app/mcp/court-auction \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction": {
      "url": "https://apick.app/mcp/court-auction",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 3개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction` | 법원 경매 사건 조회 | Look up a Korean court auction case by case number and court. | read |
| `court_auction_search` | 법원 경매 목록 검색 | Search upcoming Korean court auction items by court, property kind, region, sale date and minimum bid price. | read |
| `court_auction_changes` | 법원 경매 신규·변경 피드 | Get Korean court auction items that are new or changed since a given time, in change order. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
