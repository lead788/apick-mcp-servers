---
name: apick-court-auction-bid-calc
description: "희망 수익률과 취득·보유 비용 가정을 넣어 시나리오별 손익분기 입찰가와 예상 차익을 계산합니다. 물건을 찾지 못해도 입력 금액으로 바로 계산합니다. Use when the user asks for: 법원 경매 입찰가 계산, court auction bid calc. (APICK MCP: Calculate break-even bid price and expected gain for a Korean court auction from cost assumptions..)"
---

# APICK 법원 경매 입찰가 계산

희망 수익률과 취득·보유 비용 가정을 넣어 시나리오별 손익분기 입찰가와 예상 차익을 계산합니다. 물건을 찾지 못해도 입력 금액으로 바로 계산합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-bid-calc https://apick.app/mcp/court-auction-bid-calc \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_bid_calc`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_bid_calc` — 법원 경매 입찰가 계산

## 입력과 호출 예시

### `court_auction_bid_calc` — 법원 경매 입찰가 계산

Calculate break-even bid price and expected gain for a Korean court auction item from your cost assumptions. 희망 수익률과 취득·보유 비용 가정을 넣어 시나리오별 손익분기 입찰가와 예상 차익을 계산합니다. 물건을 찾지 못해도 입력 금액으로 바로 계산합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `acquisition_price` | integer | 필수 | 입찰가·취득가 (원). 별칭 bid_price |
| `expected_price` | integer | 선택 | 예상 낙찰가(원). 주면 목표 수익률을 만족하는 최대 입찰가를 계산합니다 |
| `market_price` | integer | 선택 | 시세 중위금액(원). 주면 as_market 손익을 함께 돌려줍니다 |
| `target_return_pct` | number | 선택 | 목표 수익률 % (기본 10) |
| `acquisition_tax_pct` | number | 선택 | 취득세율 % (기본 4.6) |
| `repair_cost` | integer | 선택 | 수리비(원, 기본 0) |
| `movein_cost` | integer | 선택 | 명도비(원, 기본 0) |
| `financing_cost` | integer | 선택 | 금융비용(원, 기본 0) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_bid_calc \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"acquisition_price":1}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
