---
name: apick-seoul-pop-evening-check
description: "행정동 코드와 날짜를 넣으면 서울 생활인구를 시간대별로 나눠 낮(9~17시)과 저녁(18~22시) 평균을 비교하고 저녁이 더 많은지 예/아니오로 판정합니다. 야간 영업·저녁 배달·늦은 시간 매장 검토에 씁니다. 시간대별 생활인구를 읽었으면 과금됩니다. 해당 날짜 자료가 없으면 과금되지 않습니다. Use when the user asks for: 저녁 유동인구 확인, seoul pop evening check. (APICK MCP: Determine whether an administrative district has higher evening (18-22h) than daytime (9-17h)...)"
---

# APICK 저녁 유동인구 확인

행정동 코드와 날짜를 넣으면 서울 생활인구를 시간대별로 나눠 낮(9~17시)과 저녁(18~22시) 평균을 비교하고 저녁이 더 많은지 예/아니오로 판정합니다. 야간 영업·저녁 배달·늦은 시간 매장 검토에 씁니다. 시간대별 생활인구를 읽었으면 과금됩니다. 해당 날짜 자료가 없으면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-seoul-pop-evening-check https://apick.app/mcp/seoul-pop-evening-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `seoul_pop_evening_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `seoul_pop_evening_check` — 저녁 유동인구 확인

## 입력과 호출 예시

### `seoul_pop_evening_check` — 저녁 유동인구 확인

Determine whether an administrative district has higher evening (18-22h) than daytime (9-17h) living population from Seoul public data. 행정동 코드와 날짜를 넣으면 서울 생활인구를 시간대별로 나눠 낮(9~17시)과 저녁(18~22시) 평균을 비교하고 저녁이 더 많은지 예/아니오로 판정합니다. 야간 영업·저녁 배달·늦은 시간 매장 검토에 씁니다. 시간대별 생활인구를 읽었으면 과금됩니다. 해당 날짜 자료가 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `admCd` | string | 필수 | 행정동 코드 8·10자리. 예: 11110515 |
| `date` | string | 선택 | 조회 날짜 YYYYMMDD. 생략하면 최근 제공일 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/seoul_pop_evening_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"admCd":"<admCd>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
