---
name: apick-vehicle-parts
description: "제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류(휠·전조등·후미등·브레이크·필터·엔진·구동·현가·조향·차체·외장)로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part 에 넣으면 같은 부품의 적용 차량을 확인할 수 있습니다. 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금). Use when the user asks for: 차량 적용부품 조회, vehicle parts. (APICK MCP: Look up vehicle parts that fit a Korean-market vehicle by brand, model name and model year)"
---

# APICK 차량 적용부품 조회

제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류(휠·전조등·후미등·브레이크·필터·엔진·구동·현가·조향·차체·외장)로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part 에 넣으면 같은 부품의 적용 차량을 확인할 수 있습니다. 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-parts https://apick.app/mcp/vehicle-parts \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_parts`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_parts` — 차량 적용부품 조회

## 입력과 호출 예시

### `vehicle_parts` — 차량 적용부품 조회

Look up vehicle parts that fit a Korean-market vehicle by brand, model name and model year. 제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류·세부분류와 엔진(engine)·바디(bodyType)·트림(trim) 조건으로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part·vehicle_part_fit 에 넣으면 적용 차량과 적합성을 확인할 수 있습니다. 결과가 0건이어도 정상 검색으로 과금됩니다(입력 오류만 무과금).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `model` | string | 필수 | 차명. 예: 그랜저, 코나, K5 |
| `maker` | string | 선택 | 제조사. 예: 현대, 기아, 제네시스 |
| `modelYear` | integer | 선택 | 연식. 예: 2022 |
| `partKind` | string | 선택 | 부품 분류. wheel·headlamp·taillamp·brake·filter·engine·suspension·body·other 또는 한글 이름(전조등) |
| `subKind` | string | 선택 | 세부분류. 예: brake_pad, oil_filter, wiper, belt 또는 한글 이름 |
| `engine` | string | 선택 | 엔진 조건. 예: GDI, 디젤, 하이브리드, 2.0L |
| `bodyType` | string | 선택 | 바디 조건. 예: SUV, 세단, 4door |
| `trim` | string | 선택 | 트림 조건. 예: Modern, Premium |
| `limit` | integer | 선택 | 최대 건수. 기본 50, 최대 500 |
| `offset` | integer | 선택 | 건너뛸 건수. 응답의 다음오프셋을 그대로 넣음 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_parts \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"<model>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
