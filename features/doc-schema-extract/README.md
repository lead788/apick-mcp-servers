# APICK 문서 스키마 값 추출

**Extract specified fields from document text as JSON..**

문서 텍스트와 추출할 필드 목록을 보내면 각 필드의 값을 JSON으로 뽑아 줍니다. 계약서·신청서·영수증 자동화의 입력 정리에 씁니다. 제출된 문서 텍스트로 필드를 하나 이상 추출하면 과금됩니다. 입력이 비었거나 추출 결과가 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/doc-schema-extract` (Streamable HTTP)
- Registry: `app.apick/doc-schema-extract`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-doc-schema-extract https://apick.app/mcp/doc-schema-extract \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-doc-schema-extract": {
      "url": "https://apick.app/mcp/doc-schema-extract",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `doc_schema_extract` | 문서 스키마 값 추출 | Extract specified fields from document text as JSON. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
