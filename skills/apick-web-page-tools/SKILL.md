---
name: apick-web-page-tools
description: "웹페이지를 HTML·Markdown 으로 가져오고, 스크린샷·텍스트 좌표 추출, URL 유사도를 비교합니다. Use when the user asks for: 웹페이지수집, URL마크다운, 스크린샷, 웹캡처. (APICK MCP: Fetch web pages as HTML or Markdown, capture screenshots and compare URL similarity)"
---

# APICK Web Page Tools

웹페이지를 HTML·Markdown 으로 가져오고, 스크린샷·텍스트 좌표 추출, URL 유사도를 비교합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-web-page-tools https://apick.app/mcp/web-page-tools \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `url_html`, `url_to_markdown`, `url_screenshot`, `web_capture_extract`, `url_similarity`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `url_html` — URL HTML 추출
- `url_to_markdown` — URL을 Markdown·JSON으로 변환
- `url_screenshot` — URL 화면캡처
- `web_capture_extract` — 웹페이지 캡처+텍스트 좌표
- `url_similarity` — URL 유사도 비교

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
