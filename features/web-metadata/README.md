# APICK 페이지 메타데이터

**APICK Korean API: web metadata.**

제목·설명·OG·Twitter·canonical·hreflang·RSS/Atom 피드·JSON-LD 요약·언어·응답 상태를 한 번에 돌려줍니다. 메타데이터, OG, JSON-LD, SEO.

- Endpoint: `https://apick.app/mcp/web-metadata` (Streamable HTTP)
- Registry: `app.apick/web-metadata`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-web-metadata https://apick.app/mcp/web-metadata \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-web-metadata": {
      "url": "https://apick.app/mcp/web-metadata",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `web_metadata` | 페이지 메타데이터 | 제목·설명·OG·Twitter·canonical·hreflang·RSS/Atom 피드·JSON-LD 요약·언어·응답 상태를 한 번에 돌려줍니다. 메타데이터, OG, JSON-LD, SEO. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
