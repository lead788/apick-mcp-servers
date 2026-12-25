---
name: apick-vehicle-maintenance-kit
description: "제조사·차명·연식(또는 차대번호)으로 오일·에어·에어컨·연료 필터, 점화, 브레이크 패드·디스크, 와이퍼, 벨트를 묶어 조회합니다. 세부분류마다 최대 5개, 전체는 limit 범위에서 돌려주며 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금). Use when the user asks for: 정비 소모품 키트 조회, vehicle maintenance kit. (APICK MCP: Look up a maintenance consumable parts kit for a Korean-market vehicle in one call.)"
---

# APICK 정비 소모품 키트 조회

제조사·차명·연식(또는 차대번호)으로 오일·에어·에어컨·연료 필터, 점화, 브레이크 패드·디스크, 와이퍼, 벨트를 묶어 조회합니다. 세부분류마다 최대 5개, 전체는 limit 범위에서 돌려주며 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-maintenance-kit https://apick.app/mcp/vehicle-maintenance-kit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_maintenance_kit`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_maintenance_kit` — 정비 소모품 키트 조회

## 입력과 호출 예시

### `vehicle_maintenance_kit` — 정비 소모품 키트 조회

Look up a maintenance consumable parts kit for a Korean-market vehicle in one call. 제조사·차명·연식(또는 차대번호)으로 오일·에어·에어컨·연료 필터, 점화, 브레이크 패드·디스크, 와이퍼, 벨트를 묶어 조회합니다. 세부분류마다 최대 5개, 전체는 limit 범위에서 돌려주며 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `model` | string | 필수 | 차명. 예: 아반떼, 그랜저, K5 |
| `maker` | string | 선택 | 제조사. 예: 현대, 기아, 제네시스 |
| `modelYear` | integer | 선택 | 연식. 예: 2022 |
| `vin` | string | 선택 | 17자리 차대번호. 비어 있는 제조사·연식을 해석할 때 함께 사용 |
| `engine` | string | 선택 | 엔진 조건. 예: GDI, 디젤, 하이브리드, 2.0L |
| `bodyType` | string | 선택 | 바디 조건. 예: SUV, 세단, 4door |
| `trim` | string | 선택 | 트림 조건. 예: Modern, Premium |
| `limit` | integer | 선택 | 전체 최대 건수. 기본 30, 최대 100 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_maintenance_kit \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"<model>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
