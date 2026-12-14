# APICK 가격 변동 감지

**APICK Korean API: price watch.**

상품 페이지에서 가격을 뽑아 이전 값과 비교합니다. 셀렉터를 주면 그 값을, 없으면 JSON-LD·본문 패턴을 씁니다. 가격 추적, 경쟁사, 셀러.

- Endpoint: `https://apick.app/mcp/price-watch` (Streamable HTTP)
- Registry: `app.apick/price-watch`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-price-watch https://apick.app/mcp/price-watch \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-price-watch": {
      "url": "https://apick.app/mcp/price-watch",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `price_watch` | 가격 변동 감지 | 상품 페이지에서 가격을 뽑아 이전 값과 비교합니다. 셀렉터를 주면 그 값을, 없으면 JSON-LD·본문 패턴을 씁니다. 가격 추적, 경쟁사, 셀러. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
