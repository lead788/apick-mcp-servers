---
name: apick-seoul-pop-compare
description: "두 서울 행정동의 같은 날짜·시간대 생활인구를 조회해 어느 쪽이 더 많은지 예/아니오 봉투로 답합니다. 후보지 비교와 창업 입지 검토에 씁니다. 두 지역의 생활인구를 비교했으면 과금됩니다. 한쪽이라도 자료가 없으면 과금되지 않습니다. Use when the user asks for: 입지 A/B 비교, seoul pop compare. (APICK MCP: Compare living population between two Seoul administrative districts.)"
---

# APICK 입지 A/B 비교

두 서울 행정동의 같은 날짜·시간대 생활인구를 조회해 어느 쪽이 더 많은지 예/아니오 봉투로 답합니다. 후보지 비교와 창업 입지 검토에 씁니다. 두 지역의 생활인구를 비교했으면 과금됩니다. 한쪽이라도 자료가 없으면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-seoul-pop-compare https://apick.app/mcp/seoul-pop-compare \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `seoul_pop_compare`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `seoul_pop_compare` — 입지 A/B 비교

## 입력과 호출 예시

### `seoul_pop_compare` — 입지 A/B 비교

Compare living population between two Seoul administrative districts. 두 서울 행정동의 같은 날짜·시간대 생활인구를 조회해 어느 쪽이 더 많은지 예/아니오 봉투로 답합니다. 후보지 비교와 창업 입지 검토에 씁니다. 두 지역의 생활인구를 비교했으면 과금됩니다. 한쪽이라도 자료가 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `admCdA` | string | 필수 | 비교할 서울 행정동 코드 A 8자리. 예: 11110515 |
| `admCdB` | string | 필수 | 비교할 서울 행정동 코드 B 8자리. 예: 11110530 |
| `date` | string | 선택 | 조회 날짜 YYYYMMDD. 생략하면 최근 제공일 |
| `hour` | number | 선택 | 시간대 0~23. 생략하면 하루 전체 합계로 비교 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/seoul_pop_compare \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"admCdA":"<admCdA>","admCdB":"<admCdB>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
