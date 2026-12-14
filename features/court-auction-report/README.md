# APICK 법원 경매 종합 보고서

**One report combining court auction estimate, stats, market comparison and rights summary...**

한 물건의 예상 낙찰가·지역 통계·시세 비교·권리관계 요약을 한 번의 호출로 묶습니다. 느린 항목이 제한 시간을 넘기면 partial=true 와 source_status 로 실패 사유를 알려 줍니다.

- Endpoint: `https://apick.app/mcp/court-auction-report` (Streamable HTTP)
- Registry: `app.apick/court-auction-report`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-report https://apick.app/mcp/court-auction-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-report": {
      "url": "https://apick.app/mcp/court-auction-report",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_report` | 법원 경매 종합 보고서 | One court auction report combining estimated winning bid, regional stats, market comparison and rights summary. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
