# APICK 아파트 시세 추이

**Summarize apartment sale price trend over recent months by area or complex..**

법정동과 기준월을 넣으면 최근 최대 3개월 매매 실거래의 중위가·㎡당 가격·거래량 변화를 정리합니다. 단지명을 넣으면 해당 단지만 추려 줍니다. 최근 거래가 확인되면 과금됩니다. 조회한 모든 달에 거래가 없거나 입력이 잘못되면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/apt-price-trend` (Streamable HTTP)
- Registry: `app.apick/apt-price-trend`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-apt-price-trend https://apick.app/mcp/apt-price-trend \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-apt-price-trend": {
      "url": "https://apick.app/mcp/apt-price-trend",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `apt_price_trend` | 아파트 시세 추이 | Summarize apartment sale price trend over recent months by area or complex. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
