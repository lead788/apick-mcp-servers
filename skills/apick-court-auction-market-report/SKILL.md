---
name: apick-court-auction-market-report
description: "지역·용도·기간별 매각률·낙찰가율·유찰 추이를 직전 동일 기간과 비교해 JSON·텍스트·HTML 리포트로 만듭니다. 상위 지역·용도와 AI 요약을 포함합니다. Use when the user asks for: 법원 경매 시장 리포트, court auction market report. (APICK MCP: Build a Korean court auction market report by region, kind and period.)"
---

# APICK 법원 경매 시장 리포트

지역·용도·기간별 매각률·낙찰가율·유찰 추이를 직전 동일 기간과 비교해 JSON·텍스트·HTML 리포트로 만듭니다. 상위 지역·용도와 AI 요약을 포함합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-market-report https://apick.app/mcp/court-auction-market-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_market_report`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_market_report` — 법원 경매 시장 리포트

## 입력과 호출 예시

### `court_auction_market_report` — 법원 경매 시장 리포트

Build a Korean court auction market report by region, property kind and period with period-over-period change, monthly trend and highlights. 지역·용도·기간별 매각률·낙찰가율·유찰 추이를 JSON·텍스트·HTML 리포트로 만듭니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `sido` | string | 선택 | 시도. 예: 서울특별시, 서울, 경기도 |
| `sigungu` | string | 선택 | 시군구. 예: 강남구 |
| `kind` | string | 선택 | 용도. 예: 아파트, 오피스텔, 상가 |
| `period` | integer | 선택 | 최근 며칠 (기본 90, 7~365) |
| `limit` | integer | 선택 | 상위 시군구·용도 개수 (기본 10, 1~20) |
| `format` | string | 선택 | 출력 형식 (기본 text) |
| `title` | string | 선택 | 리포트 제목 (최대 80자) |
| `compare_previous` | boolean | 선택 | 직전 동일 기간 비교 포함 여부 (기본 true) |
| `include_ai` | boolean | 선택 | AI 요약 포함 여부 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_market_report \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
