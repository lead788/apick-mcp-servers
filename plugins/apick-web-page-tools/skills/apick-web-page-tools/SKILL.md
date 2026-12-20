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

3. 사용자의 요청에 맞는 도구를 고릅니다: `url_html`, `url_to_markdown`, `url_screenshot`, `web_capture_extract`, `url_similarity`, `webhook_signature_verify`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `url_html` — URL HTML 추출
- `url_to_markdown` — URL을 Markdown·JSON으로 변환
- `url_screenshot` — URL 화면캡처
- `web_capture_extract` — 웹페이지 캡처+텍스트 좌표
- `url_similarity` — URL 유사도 비교
- `webhook_signature_verify` — 웹훅 서명 확인

## 입력과 호출 예시

### `url_html` — URL HTML 추출

Fetch a web page and return its rendered HTML source. 입력한 URL의 페이지를 열어 HTML을 추출해 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 페이지 URL (예: https://apick.app) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/url_html \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `url_to_markdown` — URL을 Markdown·JSON으로 변환

Return the main content of a web page as clean Markdown and structured JSON (headings, links, images, plain text). 임의의 웹페이지에서 메뉴·광고·각주를 걷어 낸 본문을 Markdown 또는 JSON 으로 정리합니다. 문서 정리·RAG 입력 만들기에 사용합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 변환할 페이지 주소 (http·https) |
| `format` | string | 선택 | markdown · json · both(기본) |
| `max_chars` | integer | 선택 | 본문 최대 글자 수 (기본 100000) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/url_to_markdown \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `url_screenshot` — URL 화면캡처

Capture a screenshot of a web page and return it as a JPEG image. 입력한 URL의 화면을 캡처해 JPEG 이미지로 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 페이지 URL (예: https://www.naver.com/) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/url_screenshot \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `web_capture_extract` — 웹페이지 캡처+텍스트 좌표

Capture a full-page screenshot and return the on-screen text blocks with their x/y/width/height coordinates. 웹페이지 전체 화면 이미지와 화면에 보이는 제목·문단·목록·표의 글자와 위치를 함께 반환합니다. 이미지 위에 글자 위치를 표시하거나 화면 구성을 분석할 때 사용합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url` | string | 필수 | 캡처할 페이지 주소 (http·https) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/web_capture_extract \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"<url>"}'
```

### `url_similarity` — URL 유사도 비교

Compare two web pages and judge how similar they are. 입력한 두 사이트 페이지의 유사 여부를 분석해 유사도 결과를 반환합니다. 피싱·복제 사이트 판별 등에 활용할 수 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `url1` | string | 필수 | 비교할 첫 번째 페이지 URL |
| `url2` | string | 필수 | 비교할 두 번째 페이지 URL |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/url_similarity \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url1":"<url1>","url2":"<url2>"}'
```

### `webhook_signature_verify` — 웹훅 서명 확인

Verify a webhook HMAC-SHA256 signature against a secret, timestamp and body. 비밀값·타임스탬프·본문을 받아 웹훅 서명이 맞는지 예/아니오로 검증합니다. 웹훅 수신 서버 개발·장애 점검에 씁니다. 비밀값은 응답에 남기지 않습니다. 서명을 계산해 대조했으면 과금됩니다. 비밀값·서명이 없으면 판정하지 않고 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `secret` | string | 필수 | 웹훅 비밀값(응답에 남기지 않습니다). |
| `timestamp` | string | 필수 | 서명 시점의 Unix 초 타임스탬프. |
| `body` | string | 필수 | 서명 대상 본문 문자열(원문 그대로). |
| `signature` | string | 필수 | 받은 서명(HMAC-SHA256 hex). sha256= 접두사는 빼고 계산합니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/webhook_signature_verify \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"secret":"<secret>","timestamp":"<timestamp>","body":"<body>","signature":"<signature>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
