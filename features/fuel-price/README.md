# APICK 유가 조회

**Look up Opinet average fuel prices in Korea by fuel type, nationwide or by region..**

유종과 지역을 주면 해당 평균 유가를 바로 알려 주고, 전국 평균과 17개 시도별 평균도 함께 정리합니다. 유종·지역이 맞지 않거나 조회에 실패하면 과금되지 않습니다. 평균 유가는 집계값이며 실제 거래 가격과 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다.

- Endpoint: `https://apick.app/mcp/fuel-price` (Streamable HTTP)
- Registry: `app.apick/fuel-price`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-fuel-price https://apick.app/mcp/fuel-price \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-fuel-price": {
      "url": "https://apick.app/mcp/fuel-price",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `fuel_price` | 유가 조회 | Look up Opinet average fuel prices in Korea by fuel type, nationwide or by region. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
