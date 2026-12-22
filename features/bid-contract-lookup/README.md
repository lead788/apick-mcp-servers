# APICK 조달청 계약 현황 조회

**Look up Korean public procurement contracts (goods, services, construction, foreign) by agency....**

계약기관명 또는 품명과 조회 기간(최대 7일)으로 물품·용역·공사·외자 계약 현황을 조회해 계약건명·체결일·금액·계약방법·계약상대를 정리합니다. 조건에 맞는 계약이 없으면 과금되지 않습니다. 계약기관명과 품명 중 하나 이상을 넣어야 하며 조회 기간은 시작일·종료일을 포함해 최대 7일입니다. 계약 구분을 생략하면 용역 계약을 조회합니다. 물품·공사·외자 계약은 kind 로 고릅니다. 조건에 맞는 계약이 100건을 넘으면 일부 안에서 최신순으로 정리합니다. 기관명·품명·기간을 좁혀 주세요. 조건에 맞는 계약이 없거나 조회에 실패하면 포인트가 차감되지 않습니다.

- Endpoint: `https://apick.app/mcp/bid-contract-lookup` (Streamable HTTP)
- Registry: `app.apick/bid-contract-lookup`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-bid-contract-lookup https://apick.app/mcp/bid-contract-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-bid-contract-lookup": {
      "url": "https://apick.app/mcp/bid-contract-lookup",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `bid_contract_lookup` | 조달청 계약 현황 조회 | Look up Korean public procurement contracts (goods, services, construction, foreign) by agency name or item and a date range of up to 7 days. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
