# APICK 텍스트 임베딩 벡터

**Create embedding vectors for up to 32 texts for search and similarity..**

텍스트 배열을 받아 의미 비교·검색 색인에 쓰는 숫자 벡터로 변환합니다. 사내 문서 검색·중복 문의 분류·RAG 색인 생성에 씁니다. 벡터를 정상적으로 만들면 과금됩니다. 입력이 비었거나 조회 응답이 불완전하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/text-embedding` (Streamable HTTP)
- Registry: `app.apick/text-embedding`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-text-embedding https://apick.app/mcp/text-embedding \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-text-embedding": {
      "url": "https://apick.app/mcp/text-embedding",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `text_embedding` | 텍스트 임베딩 벡터 | Create embedding vectors for up to 32 texts for search and similarity. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
