# APICK 웹페이지 본문 추출(Markdown·JSON)

**APICK Korean API: web scrape.**

한 URL의 화면에 보이는 내용 전체를 Markdown·텍스트·링크·메타데이터·표·폼·섹션으로 돌려줍니다. 자바스크립트로 그리는 화면은 브라우저로 2단계 렌더링합니다. 웹페이지, Markdown, 본문 추출, AI 학습, 웹 데이터 API.

- Endpoint: `https://apick.app/mcp/web-scrape` (Streamable HTTP)
- Registry: `app.apick/web-scrape`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-web-scrape https://apick.app/mcp/web-scrape \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-web-scrape": {
      "url": "https://apick.app/mcp/web-scrape",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `web_scrape` | 웹페이지 본문 추출(Markdown·JSON) | 한 URL의 화면에 보이는 내용 전체를 Markdown·텍스트·링크·메타데이터·표·폼·섹션으로 돌려줍니다. 자바스크립트로 그리는 화면은 브라우저로 2단계 렌더링합니다. 웹페이지, Markdown, 본문 추출, AI 학습, 웹 데이터 API. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
