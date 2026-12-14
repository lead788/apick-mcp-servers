---
name: apick-court-auction-report
description: "한 물건의 예상 낙찰가·지역 통계·시세 비교·권리관계 요약을 한 번의 호출로 묶습니다. 느린 항목이 제한 시간을 넘기면 partial=true 와 source_status 로 실패 사유를 알려 줍니다. Use when the user asks for: 법원 경매 보고서, court auction report. (APICK MCP: One report combining court auction estimate, stats, market comparison and rights summary..)"
---

# APICK 법원 경매 종합 보고서

한 물건의 예상 낙찰가·지역 통계·시세 비교·권리관계 요약을 한 번의 호출로 묶습니다. 느린 항목이 제한 시간을 넘기면 partial=true 와 source_status 로 실패 사유를 알려 줍니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-report https://apick.app/mcp/court-auction-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_report`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_report` — 법원 경매 종합 보고서

## 입력과 호출 예시

### `court_auction_report` — 법원 경매 종합 보고서

One court auction report combining estimated winning bid, regional stats, market comparison and rights summary. 한 물건의 예상 낙찰가·지역 통계·시세 비교·권리관계 요약을 한 번의 호출로 묶습니다. 느린 항목이 제한 시간을 넘기면 partial=true 와 source_status 로 실패 사유를 알려 줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `court` | string | 선택 | 법원 이름 또는 법원 코드 |
| `case_no` | string | 선택 | 사건번호 |
| `item_no` | integer | 선택 | 물건 번호 |
| `address` | string | 선택 | 주소로 찾을 때 |
| `lawd_cd` | string | 선택 | 법정동코드 앞 5자리 |
| `include` | array | 선택 | 포함할 항목: estimate, stats, market, rights (기본 전부) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_report \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
