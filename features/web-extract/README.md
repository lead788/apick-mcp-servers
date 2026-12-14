# APICK 구조화 데이터 추출

**APICK Korean API: web extract.**

선택자(schema) 또는 프롬프트·스키마 설명으로 페이지에서 원하는 값만 뽑습니다. URLs 여러 개와 웹검색 기반 추출도 요청 안에서 처리합니다. 구조화 추출, 선택자, 프롬프트 추출, JSON-LD, 웹 데이터 API.

- Endpoint: `https://apick.app/mcp/web-extract` (Streamable HTTP)
- Registry: `app.apick/web-extract`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-web-extract https://apick.app/mcp/web-extract \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-web-extract": {
      "url": "https://apick.app/mcp/web-extract",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `web_extract` | 구조화 데이터 추출 | 선택자(schema) 또는 프롬프트·스키마 설명으로 페이지에서 원하는 값만 뽑습니다. URLs 여러 개와 웹검색 기반 추출도 요청 안에서 처리합니다. 구조화 추출, 선택자, 프롬프트 추출, JSON-LD, 웹 데이터 API. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
