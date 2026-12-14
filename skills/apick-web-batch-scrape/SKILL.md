---
name: apick-web-batch-scrape
description: "최대 50개 URL의 본문을 요청 안에서 한 번에 모읍니다. 배치, 대량 페이지, 웹 데이터 API. Use when the user asks for: 여러 URL 한 번에, web batch scrape. (APICK MCP: APICK Korean API: web batch scrape)"
---

# APICK 여러 URL 한 번에

최대 50개 URL의 본문을 요청 안에서 한 번에 모읍니다. 배치, 대량 페이지, 웹 데이터 API.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-web-batch-scrape https://apick.app/mcp/web-batch-scrape \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `web_batch_scrape`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `web_batch_scrape` — 여러 URL 한 번에

## 입력과 호출 예시

### `web_batch_scrape` — 여러 URL 한 번에

최대 50개 URL의 본문을 요청 안에서 한 번에 모읍니다. 배치, 대량 페이지, 웹 데이터 API.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `urls` | array | 필수 | 가져올 페이지 주소 배열(최대 50개). |
| `formats` | array | 선택 | markdown·text·html·links·metadata·json_ld·tables·images·json·screenshot·chunks·summary·change_tracking·branding 중 선택(기본 markdown). |
| `only_main_content` | boolean | 선택 | false 면 메뉴·광고를 걷어 내지 않고 본문 전체를 돌려줍니다(기본 true). |
| `max_chars` | integer | 선택 | 본문 최대 글자 수(기본 40,000). |
| `max_age_ms` | integer | 선택 | 캐시 허용 시간(ms). 0 이면 항상 새로 가져옵니다. |
| `javascript` | boolean | 선택 | true 면 브라우저로 렌더링합니다. |
| `mobile` | boolean | 선택 | true 면 모바일 화면 크기로 렌더링합니다. |
| `wait_ms` | integer | 선택 | 브라우저 렌더링 뒤 기다릴 시간(ms). |
| `wait_for` | string | 선택 | 기다릴 CSS 선택자. |
| `actions` | array | 선택 | wait·click·write·press·scroll 동작 배열. 예: [{"type":"click","selector":"#more"}]. |
| `remove_base64_images` | boolean | 선택 | true 면 본문의 data: 이미지를 뺍니다. |
| `json_options` | object | 선택 | JSON 추출 스키마·프롬프트({ schema, prompt }). |
| `store_in_cache` | boolean | 선택 | false 면 캐시에 저장하지 않습니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/web_batch_scrape \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"urls":[]}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
