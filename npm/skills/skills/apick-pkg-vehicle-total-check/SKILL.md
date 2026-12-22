---
name: apick-pkg-vehicle-total-check
description: "차량번호 하나로 침수 이력, 폐차 사고 처리 이력, 리콜·무상점검 대상, 하이패스 미납을 한 번에 조회합니다. 본인 인증 없이 바로 결과를 받고, 조회하지 못한 항목은 과금하지 않습니다. 네 항목이 모두 조회되면 180P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 이력이나 미납이 없어도 조회가 정상으로 끝난 항목은 과금됩니다. summary.flagged 에 확인이 필요한 항목 키가 들어 있습니다. Use when the user asks for: 자동차 종합 조회 패키지, pkg vehicle total check. (APICK MCP: One-call Korean vehicle check by plate number: flood record, scrap record, recall notices and...)"
---

# APICK 자동차 종합 조회 패키지

차량번호 하나로 침수 이력, 폐차 사고 처리 이력, 리콜·무상점검 대상, 하이패스 미납을 한 번에 조회합니다. 본인 인증 없이 바로 결과를 받고, 조회하지 못한 항목은 과금하지 않습니다. 네 항목이 모두 조회되면 180P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 이력이나 미납이 없어도 조회가 정상으로 끝난 항목은 과금됩니다. summary.flagged 에 확인이 필요한 항목 키가 들어 있습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-pkg-vehicle-total-check https://apick.app/mcp/pkg-vehicle-total-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `pkg_vehicle_total_check`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `pkg_vehicle_total_check` — 자동차 종합 조회 패키지

## 입력과 호출 예시

### `pkg_vehicle_total_check` — 자동차 종합 조회 패키지

One-call Korean vehicle check by plate number: flood record, scrap record, recall notices and unpaid expressway tolls. 차량번호 하나로 침수 이력, 폐차 사고 처리 이력, 리콜·무상점검 대상, 하이패스 미납을 한 번에 조회합니다. 본인 인증 없이 바로 결과를 받고, 조회하지 못한 항목은 과금하지 않습니다. 네 항목이 모두 조회되면 180P, 일부만 조회되면 조회된 항목만큼만 과금됩니다. 모두 실패하면 과금되지 않습니다. 이력이나 미납이 없어도 조회가 정상으로 끝난 항목은 과금됩니다. summary.flagged 에 확인이 필요한 항목 키가 들어 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | string | 필수 | 차량번호. 예: 12가3456 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pkg_vehicle_total_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"car_no":"<car_no>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
