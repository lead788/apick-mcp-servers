---
name: apick-court-auction-stats
description: "기간·지역·용도별 매각·유찰 건수, 낙찰률, 낙찰가율, 평균 유찰 횟수를 집계합니다. 매각·유찰 결과가 있는 물건만 표본으로 씁니다. Use when the user asks for: 법원 경매 통계, court auction stats. (APICK MCP: Aggregate Korean court auction sale rate and bid ratio by region, kind and period..)"
---

# APICK 법원 경매 지역·용도 통계

기간·지역·용도별 매각·유찰 건수, 낙찰률, 낙찰가율, 평균 유찰 횟수를 집계합니다. 매각·유찰 결과가 있는 물건만 표본으로 씁니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-court-auction-stats https://apick.app/mcp/court-auction-stats \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `court_auction_stats`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `court_auction_stats` — 법원 경매 지역·용도 통계

## 입력과 호출 예시

### `court_auction_stats` — 법원 경매 지역·용도 통계

Aggregate Korean court auction sale rate, failed rate and bid ratio by region, property kind and period. 기간·지역·용도별 매각 건수·유찰 건수·낙찰률·낙찰가율·평균 유찰 횟수를 집계합니다. 매각·유찰 결과가 있는 물건만 표본으로 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `sido` | string | 선택 | 시도 (예: 서울특별시, 서울, 경기도) |
| `sigungu` | string | 선택 | 시군구 (예: 강남구, 평택시) |
| `kind` | string | 선택 | 용도: 아파트·오피스텔·다세대·전답·임야·상가 등 |
| `period` | integer | 선택 | 최근 며칠 (기본 30, 7~365) |
| `limit` | integer | 선택 | 용도별 그룹 수 (기본 10, 최대 20) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/court_auction_stats \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
