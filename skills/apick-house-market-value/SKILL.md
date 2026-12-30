---
name: apick-house-market-value
description: "주소 또는 PNU(19자리)와 기준일자(취득일자)로 시가인정액을 조회합니다. 취득물건(소재지·전용면적·공동주택가격·고시일자)과 평가기간 내 당해·유사물건, 평가기간 외 내역을 구분해 돌려주며, 공동주택은 시가인정액 대신 유사 요건에 맞는 매매 거래를 참고 자료로 돌려줄 수 있고 이때 basis=trade_cases 이며, 자료가 없으면 오류 대신 found=false와 \"자료 없음\"을 돌려주고 과금하지 않습니다. Use when the user asks for: 주택 시가인정액 조회, house market value. (APICK MCP: Look up the recognized market value of a Korean house unit by address or PNU and base date.)"
---

# APICK 주택 시가인정액 조회

주소 또는 PNU(19자리)와 기준일자(취득일자)로 시가인정액을 조회합니다. 취득물건(소재지·전용면적·공동주택가격·고시일자)과 평가기간 내 당해·유사물건, 평가기간 외 내역을 구분해 돌려주며, 공동주택은 시가인정액 대신 유사 요건에 맞는 매매 거래를 참고 자료로 돌려줄 수 있고 이때 basis=trade_cases 이며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 과금하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-house-market-value https://apick.app/mcp/house-market-value \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `house_market_value`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `house_market_value` — 주택 시가인정액 조회

## 입력과 호출 예시

### `house_market_value` — 주택 시가인정액 조회

Look up the recognized market value of a Korean house unit by address or PNU and base date. 주소 또는 PNU(19자리)와 기준일자(취득일자)로 시가인정액을 조회합니다. 취득물건(소재지·전용면적·공동주택가격·고시일자)과 평가기간 내 당해·유사물건, 평가기간 외 내역을 구분해 돌려주며, 공동주택은 시가인정액 대신 유사 요건에 맞는 매매 거래를 참고 자료로 돌려줄 수 있고 이때 basis=trade_cases 이며, 자료가 없으면 오류 대신 found=false와 "자료 없음"을 돌려주고 과금하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 도로명 또는 지번 주소 (pnu를 주지 않으면 필수). 끝에 동·호를 붙여 보낼 수 있습니다. |
| `pnu` | string | 선택 | 필지번호 19자리 (address 대신 사용) |
| `dong` | string | 선택 | 건물 동 (예: 101동 또는 101) |
| `ho` | string | 선택 | 호수 (예: 101호 또는 101) |
| `base_date` | string | 필수 | 기준일자(취득일자) YYYY-MM-DD |
| `area_within_5pct` | string | 선택 | 전용면적 5% 이내만 검색 (기본 true) |
| `price_within_5pct` | string | 선택 | 공동주택가격 5% 이내만 검색 (기본 true) |
| `outside_period` | string | 선택 | 평가기간 외 개별 조회 (기본 false) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/house_market_value \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"base_date":"<base_date>","address":"<address>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
