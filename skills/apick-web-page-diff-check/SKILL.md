---
name: apick-web-page-diff-check
description: "이전 본문과 현재 본문을 비교해 페이지 변경 여부를 예/아니오로 판정합니다. 가격·공지·약관 변경 감지에 씁니다. 변경된 행 목록은 원천 웹 비교 상품에서 확인하세요. 이전·현재 본문을 비교했으면 과금됩니다. 본문이 전혀 없으면 판정하지 않고 과금되지 않습니다. Use when the user asks for: 웹 페이지 변경 확인, web page diff check. (APICK MCP: Check whether a web page changed compared with a previously seen text snapshot.)"
---

# APICK 웹 페이지 변경 확인

이전 본문과 현재 본문을 비교해 페이지 변경 여부를 예/아니오로 판정합니다. 가격·공지·약관 변경 감지에 씁니다. 변경된 행 목록은 원천 웹 비교 상품에서 확인하세요. 이전·현재 본문을 비교했으면 과금됩니다. 본문이 전혀 없으면 판정하지 않고 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-web-page-diff-check https://apick.app/mcp/web-page-diff-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `web_page_diff_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `web_page_diff_check` — 웹 페이지 변경 확인

## 입력과 호출 예시

### `web_page_diff_check` — 웹 페이지 변경 확인

Check whether a web page changed compared with a previously seen text snapshot. 이전 본문과 현재 본문을 비교해 페이지 변경 여부를 예/아니오로 판정합니다. 가격·공지·약관 변경 감지에 씁니다. 변경된 행 목록은 원천 웹 비교 상품에서 확인하세요. 이전·현재 본문을 비교했으면 과금됩니다. 본문이 전혀 없으면 판정하지 않고 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `previous_text` | string | 필수 | 이전에 확인한 페이지 본문 텍스트. |
| `current_text` | string | 선택 | 현재 본문 텍스트. 없으면 url 을 가져옵니다. |
| `url` | string | 선택 | current_text 가 없을 때 가져올 현재 페이지 주소. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/web_page_diff_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"previous_text":"<previous_text>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
