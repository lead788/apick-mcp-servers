---
name: apick-vehicle-data
description: "차종 제원·카탈로그, 호환 부품, 배출가스 등급, 리콜, 자동차세 계산을 조회합니다. Use when the user asks for: 차량제원, 차종, 자동차부품, 배출가스, 리콜, 자동차세. (APICK MCP: Korean vehicle specs, catalog, parts, emissions, recalls and tax calculation)"
---

# APICK Vehicle Data

차종 제원·카탈로그, 호환 부품, 배출가스 등급, 리콜, 자동차세 계산을 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-data https://apick.app/mcp/vehicle-data \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_model_info`, `vehicle_catalog`, `vehicle_parts`, `vehicle_part`, `vehicle_emission`, `vehicle_recall` 외 2개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_model_info` — 차종별 차량정보 조회
- `vehicle_catalog` — 차량목록 조회
- `vehicle_parts` — 차량 적용부품 조회
- `vehicle_part` — 부품 품번 조회
- `vehicle_emission` — 배출가스 인증정보 조회
- `vehicle_recall` — 자동차 리콜 대상 조회
- `vehicle_recall_check` — 리콜·무상점검 대상 확인(예/아니오)
- `vehicle_tax_calc` — 자동차세 계산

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

Look up vehicle parts that fit a Korean-market vehicle by brand, model name and model year. 제조사·차명·연식(선택)으로 그 차량에 적용되는 부품 목록을 조회합니다. 부품 분류(휠·전조등·후미등·브레이크·필터·엔진·구동·현가·조향·차체·외장)로 좁힐 수 있고, 응답에 품번·부품명·제조사와 기준 시점 참고가(최소·최대·판매처 수)가 담깁니다. 품번을 vehicle_part 에 넣으면 같은 부품의 적용 차량을 확인할 수 있습니다. 결과가 0건이면 과금되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `model` | string | 필수 | 차명. 예: 그랜저, 코나, K5 |
| `maker` | string | 선택 | 제조사. 예: 현대, 기아, 제네시스 |
| `modelYear` | integer | 선택 | 연식. 예: 2022 |
| `partKind` | string | 선택 | 부품 분류. wheel·headlamp·taillamp·brake·filter·engine·suspension·body·other 또는 한글 이름(전조등) |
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

Look up a vehicle part and the vehicles it fits by OEM part number. OEM 품번으로 부품정보(분류·부품명·제조사·참고가·판매처)와 그 부품이 맞는 적용 차량 목록(최대 200건)을 조회합니다. 하이픈·공백 표기는 자동으로 정리하고, 정확히 같은 품번이 없으면 비슷한 품번 후보를 안내합니다. 찾지 못하면 과금되지 않습니다.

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

### `vehicle_recall` — 자동차 리콜 대상 조회

Check whether a Korean vehicle is subject to recalls or free repair campaigns by plate number or VIN. 차량번호 또는 차대번호(VIN) 중 하나로 리콜·무상점검수리 대상 여부와 건수, 리콜별 내용·시정 기간을 조회합니다. 리콜 대상이 아니어도(recall_target=false) 정상 조회로 과금됩니다. car_no 와 vin 은 둘 중 하나만 보냅니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | string | 선택 | 차량번호. 예: 12가3456, 서울12가3456 (vin 과 함께 보내지 않는다) |
| `vin` | string | 선택 | 차대번호 17자리. 예: KMHXX00XXXX000000 (car_no 와 함께 보내지 않는다) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_recall \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `vehicle_recall_check` — 리콜·무상점검 대상 확인(예/아니오)

Check whether a Korean vehicle is subject to any recall or free-inspection notice (yes/no with counts). 차량번호 또는 차대번호로 이 차량이 리콜·무상점검 공지 대상인지 예/아니오로 판정하고 건수와 공지 제목을 알려 줍니다. 중고차 매입·정비 안내에 씁니다. 대상이 아니어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 차량을 찾지 못했거나 조회에 실패하면 과금되지 않습니다. 수리(시정) 완료 여부는 알 수 없습니다. 대상이면 제작사 서비스센터에서 조치 여부를 확인하세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | string | 선택 | 차량번호. 예: 12가3456. vin 과 둘 중 하나만 보냅니다. |
| `vin` | string | 선택 | 차대번호 17자리. car_no 와 둘 중 하나만 보냅니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_recall_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `vehicle_tax_calc` — 자동차세 계산

Calculate the annual Korean automobile tax from vehicle type, displacement, age and business use. 승용·승합·화물·특수·3륜 이하의 연간 자동차세와 지방교육세를 계산합니다. 전기·수소 승용은 배기량 없이 정액(비영업 10만원), 영업용은 차령 경감·지방교육세가 없습니다. 연납 공제·감면은 계산하지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `vehicle_type` | string | 선택 | 승용(기본)·승합·화물·특수·3륜이하 |
| `cc` | integer | 선택 | 승용 배기량(cc), 50~10000. 전기·수소는 생략하고 fuel 사용 |
| `fuel` | string | 선택 | 전기·수소면 배기량 없이 정액 계산 |
| `car_age_years` | integer | 선택 | 차령(년), 0~40. 생략하면 0 |
| `business_use` | boolean | 선택 | 영업용이면 true. 기본 비영업용 |
| `bus_type` | string | 선택 | 승합 구분(고속버스·대형전세버스·소형전세버스·대형일반버스·소형일반버스) |
| `load_kg` | integer | 선택 | 화물 적재정량(kg). 1만kg 초과분은 1만kg마다 가산 |
| `special_size` | string | 선택 | 특수 구분(small·large 또는 소형·대형) |
| `year` | integer | 선택 | 과세연도(YYYY), 2011년부터 올해까지. 생략하면 올해 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_tax_calc \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
