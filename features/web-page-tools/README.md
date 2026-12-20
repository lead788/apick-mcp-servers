# APICK Web Page Tools

**Fetch web pages as HTML or Markdown, capture screenshots and compare URL similarity.**

웹페이지를 HTML·Markdown 으로 가져오고, 스크린샷·텍스트 좌표 추출, URL 유사도를 비교합니다.

- Endpoint: `https://apick.app/mcp/web-page-tools` (Streamable HTTP)
- Registry: `app.apick/web-page-tools`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-web-page-tools https://apick.app/mcp/web-page-tools \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-web-page-tools": {
      "url": "https://apick.app/mcp/web-page-tools",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `url_html` | URL HTML 추출 | Fetch a web page and return its rendered HTML source. | read |
| `url_to_markdown` | URL을 Markdown·JSON으로 변환 | Return the main content of a web page as clean Markdown and structured JSON (headings, links, images, plain text). | read |
| `url_screenshot` | URL 화면캡처 | Capture a screenshot of a web page and return it as a JPEG image. | read |
| `web_capture_extract` | 웹페이지 캡처+텍스트 좌표 | Capture a full-page screenshot and return the on-screen text blocks with their x/y/width/height coordinates. | read |
| `url_similarity` | URL 유사도 비교 | Compare two web pages and judge how similar they are. | read |
| `webhook_signature_verify` | 웹훅 서명 확인 | Verify a webhook HMAC-SHA256 signature against a secret, timestamp and body. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
