---
name: apick-court-auction-rights-ai-result
description: "준비 중이면 무과금으로 상태를 알려주니 잠시 뒤 다시 호출하세요. 끝나면 권리분석 보고서(JSON)를 돌려주고 분석료(기본 190P, 명세서·감정가 안분 중 하나 270P, 둘 다 360P, 토지·건축물대장 첨부 +100P·최대 460P)를 차감합니다. Use when the user asks for: 경매 물건 권리분석 결과(등기 직접 입력), court auction rights ai result. (APICK MCP: Get the result of court_auction_rights_ai_request.)"
---

# APICK 경매 물건 권리분석 결과(등기 직접 입력)

준비 중이면 무과금으로 상태를 알려주니 잠시 뒤 다시 호출하세요. 끝나면 권리분석 보고서(JSON)를 돌려주고 분석료(기본 190P, 명세서·감정가 안분 중 하나 270P, 둘 다 360P, 토지·건축물대장 첨부 +100P·최대 460P)를 차감합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-rights-ai-result https://apick.app/mcp/court-auction-rights-ai-result \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_rights_ai_result`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_rights_ai_result` — 경매 물건 권리분석 결과(등기 직접 입력)

## 입력과 호출 예시

### `court_auction_rights_ai_result` — 경매 물건 권리분석 결과(등기 직접 입력)

Get the result of court_auction_rights_ai_request. 준비 중이면 무과금으로 상태를 알려주니 잠시 뒤 다시 호출하세요. 끝나면 권리분석 보고서(JSON)를 돌려주고 분석료(기본 190P, 명세서·감정가 안분 중 하나 270P, 둘 다 360P, 토지·건축물대장 첨부 +100P·최대 460P)를 차감합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 요청 Tool 응답의 job_id |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_rights_ai/result \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"job_id":"<job_id>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
