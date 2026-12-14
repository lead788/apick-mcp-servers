# APICK 법원 경매 권리관계 요약

**Summarize Korean court auction distribution claims, interested persons and risk signals...**

배당요구·이해관계인·관련사건·기일을 실시간으로 읽어 공유자·지분, 배당요구, 3회 이상 유찰, 임박한 매각기일을 위험 신호로 요약합니다. 이름·상세주소는 돌려주지 않습니다.

- Endpoint: `https://apick.app/mcp/court-auction-rights` (Streamable HTTP)
- Registry: `app.apick/court-auction-rights`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-rights https://apick.app/mcp/court-auction-rights \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-rights": {
      "url": "https://apick.app/mcp/court-auction-rights",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_rights` | 법원 경매 권리관계 요약 | Summarize Korean court auction distribution claims, interested persons, related cases and risk signals. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
