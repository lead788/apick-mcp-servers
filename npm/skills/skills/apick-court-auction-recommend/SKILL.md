---
name: apick-court-auction-recommend
description: "지역·용도·가격대·매각기일 조건과 투자 성향을 넣으면 후보를 점수화해 추천하고, 상위 5건의 예상 낙찰가와 입찰가 수익성을 함께 계산합니다. AI 요약을 붙입니다. Use when the user asks for: 법원 경매 추천, court auction recommend. (APICK MCP: Score Korean court auction items by strategy and refine the top five with bid calculation.)"
---

# APICK 법원 경매 조건 맞춤 추천

지역·용도·가격대·매각기일 조건과 투자 성향을 넣으면 후보를 점수화해 추천하고, 상위 5건의 예상 낙찰가와 입찰가 수익성을 함께 계산합니다. AI 요약을 붙입니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-recommend https://apick.app/mcp/court-auction-recommend \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_recommend`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_recommend` — 법원 경매 조건 맞춤 추천

## 입력과 호출 예시

### `court_auction_recommend` — 법원 경매 조건 맞춤 추천

Score Korean court auction items by strategy and refine the top five with expected price and bid calculation. 지역·용도·가격대·기일 조건과 투자 성향(안정·균형·공격)을 넣으면 후보를 점수화해 추천하고, 상위 5건의 예상 낙찰가와 입찰가 수익성을 함께 계산합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `sido` | string | 선택 | 시도. 예: 서울특별시, 서울, 경기도 |
| `sigungu` | string | 선택 | 시군구. 예: 강남구 |
| `kind` | string | 선택 | 용도. 예: 아파트, 오피스텔, 상가 |
| `strategy` | string | 선택 | 투자 성향 (기본 balanced) |
| `min_price` | integer | 선택 | 최저매각가격 하한(원) |
| `max_price` | integer | 선택 | 최저매각가격 상한(원) |
| `max_days_to_sale` | integer | 선택 | 매각기일까지 최대 일수 (기본 60, 1~365) |
| `limit` | integer | 선택 | 추천 개수 (기본 10, 1~20) |
| `target_return_pct` | number | 선택 | 목표 수익률 % (기본 10) |
| `repair_cost` | integer | 선택 | 수리비(원, 기본 0) |
| `movein_cost` | integer | 선택 | 명도비(원, 기본 0) |
| `include_ai` | boolean | 선택 | AI 요약 포함 여부 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_recommend \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
