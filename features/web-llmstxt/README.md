# APICK llms.txt 생성

**APICK Korean API: web llmstxt.**

사이트의 주요 페이지를 읽어 AI 에이전트용 llms.txt(목록)와 llms-full.txt(본문 전체)를 만들어 줍니다. llms.txt, AI 검색 최적화, 사이트 요약, 웹 데이터 API.

- Endpoint: `https://apick.app/mcp/web-llmstxt` (Streamable HTTP)
- Registry: `app.apick/web-llmstxt`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-web-llmstxt https://apick.app/mcp/web-llmstxt \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-web-llmstxt": {
      "url": "https://apick.app/mcp/web-llmstxt",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `web_llmstxt` | llms.txt 생성 | 사이트의 주요 페이지를 읽어 AI 에이전트용 llms.txt(목록)와 llms-full.txt(본문 전체)를 만들어 줍니다. llms.txt, AI 검색 최적화, 사이트 요약, 웹 데이터 API. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
