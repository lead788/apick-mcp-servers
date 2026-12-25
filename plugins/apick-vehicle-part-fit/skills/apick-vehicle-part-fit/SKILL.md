---
name: apick-vehicle-part-fit
description: "품번과 차량(차명·연식, 선택 제조사·엔진·바디·트림)을 넣으면 적합·부적합·확인불가로 판정하고 근거가 된 적용성 원문(연식 범위·엔진·바디·트림)을 돌려줍니다. 판정 결과가 나오면(적합·부적합·확인불가) 정상 검색으로 과금됩니다(입력 오류만 무과금). Use when the user asks for: 차량 부품 적용성 확인, vehicle part fit. (APICK MCP: Check whether an OEM part number fits a specific vehicle using structured fitment data.)"
---

# APICK 차량 부품 적용성 확인

품번과 차량(차명·연식, 선택 제조사·엔진·바디·트림)을 넣으면 적합·부적합·확인불가로 판정하고 근거가 된 적용성 원문(연식 범위·엔진·바디·트림)을 돌려줍니다. 판정 결과가 나오면(적합·부적합·확인불가) 정상 검색으로 과금됩니다(입력 오류만 무과금).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-part-fit https://apick.app/mcp/vehicle-part-fit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_part_fit`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_part_fit` — 차량 부품 적용성 확인

## 입력과 호출 예시

### `vehicle_part_fit` — 차량 부품 적용성 확인

Check whether an OEM part number fits a specific vehicle using structured fitment data. 품번과 차량(차명·연식, 선택 제조사·엔진·바디·트림)을 넣으면 적합·부적합·확인불가로 판정하고 근거가 된 적용성 원문(연식 범위·엔진·바디·트림)을 돌려줍니다. 판정 결과가 나오면(적합·부적합·확인불가) 정상 검색으로 과금됩니다(입력 오류만 무과금).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `partNo` | string | 필수 | OEM 품번. 예: 58101J3000 |
| `model` | string | 필수 | 차명. 예: 코나, 그랜저 |
| `maker` | string | 선택 | 제조사. 예: 현대, 기아 |
| `modelYear` | integer | 선택 | 연식. 예: 2022 |
| `engine` | string | 선택 | 엔진 조건. 예: GDI, 디젤, 하이브리드, 2.0L |
| `bodyType` | string | 선택 | 바디 조건. 예: SUV, 세단, 4door |
| `trim` | string | 선택 | 트림 조건. 예: Modern, Premium |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_part_fit \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"partNo":"<partNo>","model":"<model>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
