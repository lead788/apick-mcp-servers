# APICK 공시가격 추이 분석

**APICK Korean API: public price.**

Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU의 공시가격을 여러 연도로 모아 연도별 변동률·연평균 변동률(CAGR)·추세·최고/최저를 분석합니다. 응답은 summary·series·metrics·insights 이며 priceYears 로 조회 연수(1~5, 기본 3)를 정합니다. 공동주택(apart)은 한 PNU 에 세대가 수천 개라 dongNm·hoNm 으로 동·호를 지정해야 합니다.

- Endpoint: `https://apick.app/mcp/public-price` (Streamable HTTP)
- Registry: `app.apick/public-price`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-public-price https://apick.app/mcp/public-price \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-public-price": {
      "url": "https://apick.app/mcp/public-price",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `public_price` | 공시가격 추이 분석 | Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
