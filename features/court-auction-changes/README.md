# APICK 법원 경매 신규·변경 피드

**Get Korean court auction items that are new or changed since a given time, in change order..**

지정한 시각(since) 이후 새로 올라오거나 매각기일·최저매각가격·매각결과가 바뀐 법원 경매 물건을 변경 기록 순서로 받습니다. 다음 호출은 응답의 next_cursor 를 보내면 중복·누락이 없습니다. 한 번에 최대 500건(limit)이며 변경이 없으면 빈 목록으로 응답하고 정상 조회로 과금됩니다. 매각·유찰 결과는 매각기일 다음날부터 최대 7일 동안만 제공됩니다. 정보 제공: 대한민국법원 법원경매정보.

- Endpoint: `https://apick.app/mcp/court-auction-changes` (Streamable HTTP)
- Registry: `app.apick/court-auction-changes`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-changes https://apick.app/mcp/court-auction-changes \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-changes": {
      "url": "https://apick.app/mcp/court-auction-changes",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_changes` | 법원 경매 신규·변경 피드 | Get Korean court auction items that are new or changed since a given time, in change order. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
