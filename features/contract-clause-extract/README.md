# APICK 계약 핵심 조항 추출

**Extract key contract clauses with quotes and summaries from contract text..**

계약서 텍스트에서 해지·손해배상·지급·기한 등 핵심 조항을 원문 구절과 요약으로 정리합니다. 계약 검토 전 쟁점 파악에 씁니다. 계약 조항을 하나 이상 추출하면 과금됩니다. 입력이 비었거나 조항을 찾지 못하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/contract-clause-extract` (Streamable HTTP)
- Registry: `app.apick/contract-clause-extract`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-contract-clause-extract https://apick.app/mcp/contract-clause-extract \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-contract-clause-extract": {
      "url": "https://apick.app/mcp/contract-clause-extract",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `contract_clause_extract` | 계약 핵심 조항 추출 | Extract key contract clauses with quotes and summaries from contract text. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
