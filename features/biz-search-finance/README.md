# APICK 기업 재무·상장사 검색

**Search Korean companies by revenue, operating income, capital and listing market..**

매출액·영업이익·자본금 규모와 상장시장 조건으로 기업을 검색합니다. 조건을 하나 이상 보내야 하며, 여러 조건은 모두 만족하는 사업자만 찾습니다(AND). 결과는 page·per_page·total·total_pages·items[] 로 오고, 상세 정보는 items[].biz_no 로 biz_detail 을 호출합니다.

- Endpoint: `https://apick.app/mcp/biz-search-finance` (Streamable HTTP)
- Registry: `app.apick/biz-search-finance`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-search-finance https://apick.app/mcp/biz-search-finance \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-search-finance": {
      "url": "https://apick.app/mcp/biz-search-finance",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_search_finance` | 기업 재무·상장사 검색 | Search Korean companies by revenue, operating income, capital and listing market. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
