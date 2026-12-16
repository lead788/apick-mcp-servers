---
name: apick-korea-utilities
description: "공휴일·대체공휴일, iOS 앱 정보와 리뷰, 내 에이픽 계정 잔액 확인. Use when the user asks for: 공휴일, 앱리뷰, 잔액조회. (APICK MCP: Korean public holidays, iOS app reviews and APICK account balance check)"
---

# APICK Korea Utilities

공휴일·대체공휴일, iOS 앱 정보와 리뷰, 내 에이픽 계정 잔액 확인.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-korea-utilities https://apick.app/mcp/korea-utilities \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `holiday_info`, `app_reviews`, `info`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `holiday_info` — 공휴일 조회
- `app_reviews` — 앱 리뷰 조회
- `info` — 계정 정보 조회

## 입력과 호출 예시

### `holiday_info` — 공휴일 조회

Look up Korean public holidays for a given year and month. 해당 년월의 대한민국 공휴일 정보를 조회합니다. 영업일 계산, 일정 관리 등에 사용합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `year` | string | 필수 | 조회 년도 (1900 ~ 2200, 예: 2024) |
| `month` | string | 필수 | 조회 월 (1 ~ 12, 예: 02) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/holiday_info \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"year":"<year>","month":"<month>"}'
```

### `app_reviews` — 앱 리뷰 조회

Get iOS app metadata and customer reviews by numeric app id. iOS 앱 정보(평점·가격·장르)와 고객 리뷰를 함께 돌려줍니다. country 기본 kr, page 로 리뷰 페이지를 넘깁니다(최대 10).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `appId` | string | 필수 | iOS 앱 ID (숫자) |
| `country` | string | 선택 | 국가 코드 (기본 kr) |
| `page` | integer | 선택 | 리뷰 페이지 (기본 1, 최대 10) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/app_reviews \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"appId":"<appId>"}'
```

### `info` — 계정 정보 조회

Check your APICK account balance and status. 현재 인증 키에 연결된 APICK 계정의 잔여 포인트와 계정 상태 정보를 조회합니다. 무료입니다. 유료 도구는 에이픽 사이트에서 충전한 포인트로만 실행됩니다. 잔여가 부족하면 https://apick.app/charge 에서 충전하세요. 카드 자동결제를 등록하면 잔여가 기준 포인트 아래로 내려갈 때 자동 충전됩니다.

입력 값이 없습니다.

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/info \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
