---
name: apick-vehicle-vin
description: "Decode a 17-character VIN into manufacturer, country, model year and candidate Korean-market vehicles. 17자리 차대번호(VIN)의 제조사·제조국·연식과 제원의 후보 차량을 로컬 규칙으로 해석합니다. 후보 차량의 model·maker·modelYear 를 vehicle_parts 나 vehicle_maintenance_kit 에 그대로 넣어 이어서 조회할 수 있습니다. 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금). Use when the user asks for: 차대번호(VIN) 해석, vehicle vin. (APICK MCP: APICK Korean API: vehicle vin)"
---

# APICK 차대번호(VIN) 해석

Decode a 17-character VIN into manufacturer, country, model year and candidate Korean-market vehicles. 17자리 차대번호(VIN)의 제조사·제조국·연식과 제원의 후보 차량을 로컬 규칙으로 해석합니다. 후보 차량의 model·maker·modelYear 를 vehicle_parts 나 vehicle_maintenance_kit 에 그대로 넣어 이어서 조회할 수 있습니다. 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-vin https://apick.app/mcp/vehicle-vin \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_vin`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_vin` — 차대번호(VIN) 해석

## 입력과 호출 예시

### `vehicle_vin` — 차대번호(VIN) 해석

Decode a 17-character VIN into manufacturer, country, model year and candidate Korean-market vehicles. 17자리 차대번호(VIN)의 제조사·제조국·연식과 제원의 후보 차량을 로컬 규칙으로 해석합니다. 후보 차량의 model·maker·modelYear 를 vehicle_parts 나 vehicle_maintenance_kit 에 그대로 넣어 이어서 조회할 수 있습니다. 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `vin` | string | 필수 | 17자리 차대번호. 예: KMHDN41DBEU123456 |
| `limit` | integer | 선택 | 후보 차량 최대 건수. 기본 10, 최대 20 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_vin \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"vin":"<vin>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
