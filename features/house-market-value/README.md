# APICK 주택 시가인정액 조회

**Look up the recognized market value of a Korean house unit by address or PNU and base date..**

주소 또는 PNU(19자리)와 기준일자(취득일자)로 시가인정액을 조회합니다. 취득물건(소재지·전용면적·공동주택가격·고시일자)과 평가기간 내 당해·유사물건, 평가기간 외 내역을 구분해 돌려주며, 공동주택은 시가인정액 대신 유사 요건에 맞는 매매 거래를 참고 자료로 돌려줄 수 있고 이때 basis=trade_cases 이며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 과금하지 않습니다.

- Endpoint: `https://apick.app/mcp/house-market-value` (Streamable HTTP)
- Registry: `app.apick/house-market-value`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-house-market-value https://apick.app/mcp/house-market-value \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-house-market-value": {
      "url": "https://apick.app/mcp/house-market-value",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `house_market_value` | 주택 시가인정액 조회 | Look up the recognized market value of a Korean house unit by address or PNU and base date. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
