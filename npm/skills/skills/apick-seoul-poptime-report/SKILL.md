---
name: apick-seoul-poptime-report
description: "서울 행정동의 하루 24시간 생활인구를 집계해 피크 시간대와 상위 3개 구간을 예/아니오 봉투로 답합니다. 출근·점심·퇴근·심야 상권 운영 판단에 씁니다. 시간대별 생활인구를 집계했으면 과금됩니다. 해당 날짜 자료가 없으면 과금되지 않습니다. Use when the user asks for: 골목상권 피크타임 리포트, seoul poptime report. (APICK MCP: Report peak-hour living population for a Seoul administrative district.)"
---

# APICK 골목상권 피크타임 리포트

서울 행정동의 하루 24시간 생활인구를 집계해 피크 시간대와 상위 3개 구간을 예/아니오 봉투로 답합니다. 출근·점심·퇴근·심야 상권 운영 판단에 씁니다. 시간대별 생활인구를 집계했으면 과금됩니다. 해당 날짜 자료가 없으면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-seoul-poptime-report https://apick.app/mcp/seoul-poptime-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `seoul_poptime_report`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `seoul_poptime_report` — 골목상권 피크타임 리포트

## 입력과 호출 예시

### `seoul_poptime_report` — 골목상권 피크타임 리포트

Report peak-hour living population for a Seoul administrative district. 서울 행정동의 하루 24시간 생활인구를 집계해 피크 시간대와 상위 3개 구간을 예/아니오 봉투로 답합니다. 출근·점심·퇴근·심야 상권 운영 판단에 씁니다. 시간대별 생활인구를 집계했으면 과금됩니다. 해당 날짜 자료가 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `admCd` | string | 필수 | 서울 행정동 코드 8자리. 예: 11110515 |
| `date` | string | 선택 | 조회 날짜 YYYYMMDD. 생략하면 최근 제공일 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/seoul_poptime_report \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"admCd":"<admCd>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
