# APICK Public Bidding

**Korean public procurement bid notices and award results.**

공공 입찰 공고와 낙찰 결과를 검색합니다.

- Endpoint: `https://apick.app/mcp/public-bidding` (Streamable HTTP)
- Registry: `app.apick/public-bidding`
- Tools: **3**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-public-bidding https://apick.app/mcp/public-bidding \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-public-bidding": {
      "url": "https://apick.app/mcp/public-bidding",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 3개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `bid_notice` | 입찰 기회 분석 | Analyze Korean public-sector bid notices: budget bands, agencies, industries, closing urgency and largest opportunities. | read |
| `bid_award` | 낙찰 경쟁 분석 | Analyze Korean public-sector award results: success-rate distribution and averages, winner concentration, low-rate notices. | read |
| `bid_contract_lookup` | 조달청 계약 현황 조회 | Look up Korean public procurement contracts (goods, services, construction, foreign) by agency name or item and a date range of up to 7 days. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
