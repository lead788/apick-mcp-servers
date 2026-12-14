# APICK 차량목록 조회

**List Korean-market vehicles as flat rows of brand, model, model year and trim, with tire sizes....**

차량을 제조사·차명·연식·등급 목록으로 조회합니다. 타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기를 함께 돌려줍니다. 모든 조건을 비우면 전체 차량 목록을, maker만 넣으면 그 브랜드의 모든 차량을 돌려줍니다. 한 번에 최대 10,000건이며 다음오프셋으로 이어 조회합니다. 무료 상품이라 포인트가 차감되지 않습니다.

- Endpoint: `https://apick.app/mcp/vehicle-catalog` (Streamable HTTP)
- Registry: `app.apick/vehicle-catalog`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-vehicle-catalog https://apick.app/mcp/vehicle-catalog \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-vehicle-catalog": {
      "url": "https://apick.app/mcp/vehicle-catalog",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `vehicle_catalog` | 차량목록 조회 | List Korean-market vehicles as flat rows of brand, model, model year and trim, with tire sizes when known. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
