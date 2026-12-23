---
name: apick-court-auction-investment
description: "취득가·임대료·대출 조건으로 LTV, 월 원리금, NOI, Cap Rate, 현금수익률, DSCR, IRR, 손익분기와 금리·임대료 민감도, 출구 시나리오를 계산합니다. Use when the user asks for: 법원 경매 투자 분석, court auction investment. (APICK MCP: Calculate Korean court auction investment LTV, NOI, DSCR, IRR and sensitivity.)"
---

# APICK 법원 경매 수익형 투자 분석

취득가·임대료·대출 조건으로 LTV, 월 원리금, NOI, Cap Rate, 현금수익률, DSCR, IRR, 손익분기와 금리·임대료 민감도, 출구 시나리오를 계산합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-investment https://apick.app/mcp/court-auction-investment \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_investment`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_investment` — 법원 경매 수익형 투자·대출 분석

## 입력과 호출 예시

### `court_auction_investment` — 법원 경매 수익형 투자·대출 분석

Calculate LTV, loan amortization, NOI, cap rate, DSCR, IRR, break-even and sensitivity for a Korean court auction investment. 취득가·임대료·대출 조건으로 수익형 투자 지표와 출구 시나리오를 계산합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `acquisition_price` | integer | 필수 | 취득가·입찰가(원) |
| `monthly_rent` | integer | 선택 | 월 임대료(원). annual_rent와 둘 중 하나 필수 |
| `annual_rent` | integer | 선택 | 연 임대료(원) |
| `acquisition_tax_pct` | number | 선택 | 취득세율 % (기본 4.6) |
| `brokerage_pct` | number | 선택 | 중개보수율 % (기본 0.9) |
| `repair_cost` | integer | 선택 | 수리비(원) |
| `movein_cost` | integer | 선택 | 명도비(원) |
| `financing_cost` | integer | 선택 | 금융비용(원) |
| `ltv_pct` | number | 선택 | LTV % (기본 60) |
| `loan_amount` | integer | 선택 | 대출액(원). 주면 ltv_pct보다 우선 |
| `annual_interest_rate_pct` | number | 선택 | 연 금리 % (기본 4.5) |
| `loan_term_years` | integer | 선택 | 대출 기간(년, 기본 20) |
| `repayment_type` | string | 선택 | 상환 방식 (기본 amortizing) |
| `vacancy_rate_pct` | number | 선택 | 공실률 % (기본 5) |
| `operating_expense_pct` | number | 선택 | 운영비율 % (기본 25) |
| `holding_years` | integer | 선택 | 보유 기간(년, 기본 5) |
| `annual_appreciation_pct` | number | 선택 | 연 상승률 % (기본 0) |
| `exit_cap_rate_pct` | number | 선택 | 출구 Cap Rate % |
| `exit_price` | integer | 선택 | 출구 매도가(원). 주면 우선 적용 |
| `selling_cost_pct` | number | 선택 | 매도 비용률 % (기본 1.5) |
| `include_ai` | boolean | 선택 | AI 요약 포함 여부 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_investment \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"acquisition_price":1,"monthly_rent":1}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
