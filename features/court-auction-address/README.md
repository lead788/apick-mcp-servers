# APICK 법원 경매 주소 역조회

**Find Korean court auction items by address...**

주소(도로명·지번)로 전국 법원 경매 물건을 찾습니다. 사건번호를 몰라도 사건·물건·매각기일·감정가·최저가를 확인하며, 정확 일치가 없으면 일부가 겹치는 후보를 점수순으로 돌려줍니다.

- Endpoint: `https://apick.app/mcp/court-auction-address` (Streamable HTTP)
- Registry: `app.apick/court-auction-address`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction-address https://apick.app/mcp/court-auction-address \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction-address": {
      "url": "https://apick.app/mcp/court-auction-address",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction_address` | 법원 경매 주소 역조회 | Find Korean court auction items by address. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
