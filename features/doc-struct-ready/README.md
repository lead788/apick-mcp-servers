# APICK 문서 구조화 준비 확인

**Check whether a document text can be structured into a JSON schema..**

문서 텍스트를 구조화 엔진으로 돌려 확정 필드가 생겼는지 예/아니오로 답합니다. 문서 자동화·RAG 전처리 가능 여부 확인에 씁니다. 구조화를 시도해 확정 필드를 만들었으면 과금됩니다. 본문을 읽지 못하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/doc-struct-ready` (Streamable HTTP)
- Registry: `app.apick/doc-struct-ready`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-doc-struct-ready https://apick.app/mcp/doc-struct-ready \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-doc-struct-ready": {
      "url": "https://apick.app/mcp/doc-struct-ready",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `doc_struct_ready` | 문서 구조화 준비 확인 | Check whether a document text can be structured into a JSON schema. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
