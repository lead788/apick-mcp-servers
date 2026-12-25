---
name: apick-vehicle-data
description: "차종 제원·카탈로그, 부품 적합성, 차대번호 해석, 배출가스·리콜, 통행료·충전소·유가를 조회합니다. Use when the user asks for: 차량제원, 차종, 자동차부품, 부품적합성, 차대번호, 정비키트, 배출가스, 리콜, 자동차세, 고속도로통행료, 전기차충전소, 유가, 휘발유평균. (APICK MCP: Korean vehicle specs, tolls, EV charging, and fuel prices)"
---

# APICK Vehicle Data

차종 제원·카탈로그, 부품 적합성, 차대번호 해석, 배출가스·리콜, 통행료·충전소·유가를 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-data https://apick.app/mcp/vehicle-data \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_model_info`, `vehicle_catalog`, `vehicle_parts`, `vehicle_part`, `vehicle_part_fit`, `vehicle_vin` 외 10개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_model_info` — 차종별 차량정보 조회
- `vehicle_catalog` — 차량목록 조회
- `vehicle_parts` — 차량 적용부품 조회
- `vehicle_part` — 부품 품번 조회
- `vehicle_part_fit` — 차량 부품 적용성 확인
- `vehicle_vin` — 차대번호(VIN) 해석
- `vehicle_maintenance_kit` — 정비 소모품 키트 조회
- `vehicle_emission` — 배출가스 인증정보 조회
- `vehicle_recall` — 자동차 리콜 대상 조회
- `vehicle_recall_check` — 리콜·무상점검 대상 확인(예/아니오)
- `vehicle_tax_calc` — 자동차세 계산
- `toll_fare` — 고속도로 통행료 조회
- `charging_station` — 전기차 충전소 조회
- `fuel_price` — 유가 조회
- `vin_decode_check` — 차대번호 해독 확인
- `tire_size_match` — 타이어 규격 일치 확인

## 입력과 호출 예시

### `vehicle_model_info` — 차종별 차량정보 조회

Look up specifications of a Korean-market vehicle model (passenger cars and motorcycles/scooters) by brand, model name, model year and trim. 브랜드·차명·연식·등급으로 해당 차종(승용차와 오토바이·스쿠터 같은 이륜차)의 제원(배기량·연비·치수·타이어·소모품 규격 등), 사양, 등급 후보를 조회합니다. 차명 없이 부르면 브랜드·차종 목록을 돌려줍니다. 차명·등급 표기가 달라도 가장 비슷한 차종을 찾아 주며, 확신이 높으면 그 차종의 제원과 함께 추천(추천.자동선택, 추천.대안)을 알려주고 확신이 낮으면 제원 없이 후보만 알려줍니다. 제원 값은 표준 표기로만 내려갑니다(연료: 가솔린·디젤·LPG·전기·수소·하이브리드, 차체형상: 세단·SUV·MPV·스쿠터·네이키드 등, 구동방식: 전륜·후륜·2WD·AWD, 변속기: 자동 8단·DCT 7단·CVT, 에너지효율등급: 1~5등급, 여러 값은 "+"로 연결).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `maker` | string | 선택 | 브랜드. 예: 현대, 기아, BMW, 렉서스 |
| `model` | string | 선택 | 차명 또는 자유문 검색어. 예: 파나메라 gts 4인승 19년식, PANAMERA GTS 19년, 더 뉴 K5. 차명·연식·등급·승차인원을 비교합니다. 정상 조회는 적합한 제원이 없어도 과금(입력·시스템 오류만 미과금). 비우면 무료 차종 목록(연식별등급 포함) |
| `modelYear` | string | 선택 | 연식. 예: 2024, 24년식. model에 포함 가능하며 별도 값과 다르면 입력 오류 |
| `trim` | string | 선택 | 등급·트림. 예: 프레스티지 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_model_info \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `vehicle_catalog` — 차량목록 조회

List Korean-market vehicles as flat rows of brand, model, model year and trim, with tire sizes when known. 차량을 제조사·차명·연식·등급 목록으로 조회합니다. 타이어 규격이 있으면 전륜·후륜 타이어와 휠 크기를 함께 돌려줍니다. 모든 조건을 비우면 전체 차량 목록을, maker만 넣으면 그 브랜드의 모든 차량을 돌려줍니다. 한 번에 최대 10,000건이며 다음오프셋으로 이어 조회합니다. 무료 상품이라 포인트가 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `maker` | string | 선택 | 브랜드. 예: 현대, 테슬라, BMW. 모르는 브랜드는 입력 오류(미과금) |
| `model` | string | 선택 | 차명. 예: 그랜저, 모델 Y. 정확히 맞는 차명이 없으면 그 글자가 들어간 차명으로 찾음 |
| `modelYear` | string | 선택 | 연식. 예: 2026, 26년식 |
| `trim` | string | 선택 | 등급. 예: 프리미엄 rwd |
| `tireOnly` | boolean | 선택 | true 면 타이어 규격이 있는 차량만 |
| `limit` | integer | 선택 | 최대 건수. 기본 1000, 최대 10000 |
| `offset` | integer | 선택 | 건너뛸 건수. 응답의 다음오프셋을 그대로 넣음 |
| `specId` | integer | 선택 | 제원관리번호. 넣으면 그 한 건만 차량(목록 한 행과 같은 모양)으로 돌려줌(다른 조건 무시, 없는 번호는 안내) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_catalog \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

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

### `vehicle_part` — 부품 품번 조회

Look up a vehicle part and the vehicles it fits by OEM part number. OEM 품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건), 구조화된 적용성(연식 범위·엔진·바디·트림)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾지 못해도 정상 검색으로 과금됩니다(입력 오류만 무과금).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `partNo` | string | 필수 | OEM 품번. 예: 52910-H5000, 58101J3000 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_part \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"partNo":"<partNo>"}'
```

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

### `vehicle_emission` — 배출가스 인증정보 조회

Look up Korean vehicle emission certification details by emission certification number. 배출가스인증번호로 인증일·차명·제조사·제작국가·연료·배출가스차종·배기량·엔진출력·변속기·공차중량·총중량과 인증 이력을 조회합니다. 입력은 차량번호가 아니라 배출가스인증번호이며, 배출가스 등급은 제공하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `cert_no` | string | 필수 | 배출가스인증번호. 예: KMY-SY-13-24 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_emission \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"cert_no":"<cert_no>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
