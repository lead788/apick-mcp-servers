---
name: apick-lease-safety-check
description: "등기부등본 텍스트와 보증금으로 안전 등급을 냅니다. pnu(19자리)를 넣으면 공시가격·건축물대장, lawd_cd(5자리)를 넣으면 최근 3개월 실거래가도 함께 조회합니다. Use when the user asks for: 전세·임대차 안전 점검, lease safety check. (APICK MCP: Check lease safety in Korea by combining registry risk with official price, market trades and...)"
---

# APICK 전세·임대차 안전 점검

등기부등본 텍스트와 보증금으로 안전 등급을 냅니다. pnu(19자리)를 넣으면 공시가격·건축물대장, lawd_cd(5자리)를 넣으면 최근 3개월 실거래가도 함께 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-lease-safety-check https://apick.app/mcp/lease-safety-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `lease_safety_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `lease_safety_check` — 전세·임대차 안전 점검

## 입력과 호출 예시

### `lease_safety_check` — 전세·임대차 안전 점검

Check lease safety in Korea by combining registry risk with official price, market trades and building register. 등기부등본 텍스트와 보증금으로 안전 등급을 냅니다. pnu(19자리)를 넣으면 공시가격·건축물대장, lawd_cd(5자리)를 넣으면 최근 3개월 실거래가도 함께 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `text` | string | 선택 | 등기부등본 텍스트 |
| `deposit` | integer | 선택 | 임차보증금(원) |
| `estimated_value` | integer | 선택 | 추정 시세(원). 담보비율 계산에 사용 |
| `pnu` | string | 선택 | 토지·건물 고유번호 19자리 |
| `price_type` | string | 선택 | 공시가격 유형. 기본 indvdLand(개별공시지가). 공동주택은 apart와 dong·ho 필요 |
| `dong` | string | 선택 | 공동주택 동(예: 101) |
| `ho` | string | 선택 | 공동주택 호(예: 201) |
| `year` | string | 선택 | 공시가격 기준연도 4자리 |
| `lawd_cd` | string | 선택 | 법정동코드 앞 5자리 |
| `property_type` | string | 선택 | 실거래 부동산 유형, 기본 apt |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/lease_safety_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
