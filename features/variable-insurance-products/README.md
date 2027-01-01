# APICK 변액보험 상품 목록

**List variable insurance products with names and composition..**

변액보험 상품의 기준일·상품명·구성 정보를 조회합니다.

- Endpoint: `https://apick.app/mcp/variable-insurance-products` (Streamable HTTP)
- Registry: `app.apick/variable-insurance-products`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-variable-insurance-products https://apick.app/mcp/variable-insurance-products \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-variable-insurance-products": {
      "url": "https://apick.app/mcp/variable-insurance-products",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `variable_insurance_products` | 변액보험 상품 목록 | List variable insurance products with names and composition. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
