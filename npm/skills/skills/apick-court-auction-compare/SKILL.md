---
name: apick-court-auction-compare
description: "2~5건을 예상 낙찰가·시세·입찰가 계산으로 같은 기준에서 비교하고 순위·차이·CSV를 돌려줍니다. 권리관계와 AI 요약도 선택할 수 있습니다. Use when the user asks for: 법원 경매 비교, court auction compare. (APICK MCP: Compare two to five Korean court auction items with estimates, market, bids and rights.)"
---

# APICK 법원 경매 물건 비교 분석

2~5건을 예상 낙찰가·시세·입찰가 계산으로 같은 기준에서 비교하고 순위·차이·CSV를 돌려줍니다. 권리관계와 AI 요약도 선택할 수 있습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-compare https://apick.app/mcp/court-auction-compare \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_compare`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_compare` — 법원 경매 물건 비교 분석

## 입력과 호출 예시

### `court_auction_compare` — 법원 경매 물건 비교 분석

Compare two to five Korean court auction items side by side with estimates, market references, bid calculations and optional rights. 예상 낙찰가·시세·입찰가 수익성·권리관계를 같은 기준으로 비교해 순위·차이·CSV를 돌려줍니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `items` | array | 필수 | 주소 문자열, {court, case_no, item_no, address} 객체, 또는 줄바꿈 텍스트 2~5건 |
| `include` | array | 선택 | estimate, market, calc, rights 중 선택 (기본 estimate, market, calc) |
| `include_rights` | boolean | 선택 | 권리관계 비교 포함 여부 |
| `include_ai` | boolean | 선택 | AI 요약 포함 여부 (기본 true) |
| `target_return_pct` | number | 선택 | 목표 수익률 % (기본 10) |
| `repair_cost` | integer | 선택 | 수리비(원, 기본 0) |
| `movein_cost` | integer | 선택 | 명도비(원, 기본 0) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_compare \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"items":[]}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
