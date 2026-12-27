# APICK 부동산 거래사례 조회

**Look up Korean real-estate sale cases by address or PNU and property type..**

주소 또는 PNU와 부동산 유형(아파트·연립다세대·단독다가구·오피스텔·분양권·상업업무·토지·공장·지식산업센터)으로 기준일자 주변의 매매 거래를 같은 필지와 같은 법정동으로 나눠 돌려줍니다. 거래가 없으면 found=false 이고 과금하지 않습니다.

- Endpoint: `https://apick.app/mcp/property-trade-cases` (Streamable HTTP)
- Registry: `app.apick/property-trade-cases`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-property-trade-cases https://apick.app/mcp/property-trade-cases \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-property-trade-cases": {
      "url": "https://apick.app/mcp/property-trade-cases",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `property_trade_cases` | 부동산 거래사례 조회 | Look up Korean real-estate sale cases by address or PNU and property type. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
