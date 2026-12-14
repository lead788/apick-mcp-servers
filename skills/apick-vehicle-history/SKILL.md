---
name: apick-vehicle-history
description: "차량 침수·폐차 이력과 하이패스 미납 내역을 조회합니다. Use when the user asks for: 침수차, 폐차이력, 하이패스미납, 차량이력. (APICK MCP: Korean vehicle flood and scrap history and highway toll unpaid checks)"
---

# APICK Vehicle History

차량 침수·폐차 이력과 하이패스 미납 내역을 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-history https://apick.app/mcp/vehicle-history \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `get_car_flooding`, `get_car_scrap`, `hipass_unpaid`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `get_car_flooding` — 차량 침수차 여부 조회
- `get_car_scrap` — 차량 폐차사고처리 여부 조회
- `hipass_unpaid` — 하이패스 미납 여부 조회

## 입력과 호출 예시

### `get_car_flooding` — 차량 침수차 여부 조회

Check whether a Korean vehicle has a flood damage record, by VIN or license plate number. 차대번호(VIN) 또는 차량번호로 자동차의 침수 이력 여부를 조회합니다. 중고차 구매 전 확인 등에 사용합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | string | 필수 | 조회 종류. 1: 차대번호(VIN), 2: 차량번호 |
| `value` | string | 필수 | 차대번호(type=1, 17자리) 또는 차량번호(type=2) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_car_flooding \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"type":"<type>","value":"<value>"}'
```

### `get_car_scrap` — 차량 폐차사고처리 여부 조회

Check whether a Korean vehicle has a scrap/total-loss accident record, by VIN or license plate number. 차대번호(VIN) 또는 차량번호로 폐차사고처리 여부를 조회합니다. 중고차 구매 전 확인 등에 사용합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `type` | string | 필수 | 조회 종류. 1: 차대번호(VIN), 2: 차량번호 |
| `value` | string | 필수 | 차대번호(type=1, 17자리) 또는 차량번호(type=2) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_car_scrap \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"type":"<type>","value":"<value>"}'
```

### `hipass_unpaid` — 하이패스 미납 여부 조회

Check whether a Korean vehicle has unpaid expressway (Hi-pass) tolls by plate number. 차량번호로 고속도로 통행료 미납 대상 여부와 미납 건수를 조회합니다. 미납이 없어도(unpaid_target=false) 정상 조회로 과금됩니다. 미납 금액·통행 내역은 제공하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | string | 필수 | 차량번호. 예: 12가3456, 서울12가3456 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/hipass_unpaid \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"car_no":"<car_no>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
