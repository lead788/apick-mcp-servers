---
name: apick-seoul-subway-crowd-check
description: "호선·역명·조회 기간(최대 31일)을 넣으면 서울 지하철 일별 승하차 인원을 합산해 하루 평균이 5만 명 이상인지 예/아니오로 판정합니다. 매장 입지·광고 집행·출근길 혼잡 검토에 씁니다. 승하차 자료를 읽었으면 과금됩니다. 해당 기간·역 자료가 없으면 과금되지 않습니다. Use when the user asks for: 지하철역 혼잡도 확인, seoul subway crowd check. (APICK MCP: Check whether a Seoul subway station averages at least 50,000 daily boardings and alightings in...)"
---

# APICK 지하철역 혼잡도 확인

호선·역명·조회 기간(최대 31일)을 넣으면 서울 지하철 일별 승하차 인원을 합산해 하루 평균이 5만 명 이상인지 예/아니오로 판정합니다. 매장 입지·광고 집행·출근길 혼잡 검토에 씁니다. 승하차 자료를 읽었으면 과금됩니다. 해당 기간·역 자료가 없으면 과금되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-seoul-subway-crowd-check https://apick.app/mcp/seoul-subway-crowd-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `seoul_subway_crowd_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `seoul_subway_crowd_check` — 지하철역 혼잡도 확인

## 입력과 호출 예시

### `seoul_subway_crowd_check` — 지하철역 혼잡도 확인

Check whether a Seoul subway station averages at least 50,000 daily boardings and alightings in a period. 호선·역명·조회 기간(최대 31일)을 넣으면 서울 지하철 일별 승하차 인원을 합산해 하루 평균이 5만 명 이상인지 예/아니오로 판정합니다. 매장 입지·광고 집행·출근길 혼잡 검토에 씁니다. 승하차 자료를 읽었으면 과금됩니다. 해당 기간·역 자료가 없으면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lineNum` | string | 필수 | 호선 번호. 예: 2 |
| `station` | string | 필수 | 역명. 예: 강남 |
| `startDate` | string | 필수 | 시작일 YYYYMMDD |
| `endDate` | string | 필수 | 종료일 YYYYMMDD (시작일로부터 최대 31일) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/seoul_subway_crowd_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"lineNum":"<lineNum>","station":"<station>","startDate":"<startDate>","endDate":"<endDate>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
