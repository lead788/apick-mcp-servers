---
name: apick-vehicle-history
description: "차량 침수·폐차 이력과 하이패스 미납 내역, 자동차등록원부 발급, 차량 소유자 일치·말소·검사유효 여부 판정을 제공합니다. Use when the user asks for: 침수차, 폐차이력, 하이패스미납, 차량이력, 자동차등록원부, 차량소유자확인, 말소여부, 검사유효기간, 차량상태. (APICK MCP: Korean vehicle flood and scrap history and highway toll unpaid checks)"
---

# APICK Vehicle History

차량 침수·폐차 이력과 하이패스 미납 내역, 자동차등록원부 발급, 차량 소유자 일치·말소·검사유효 여부 판정을 제공합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-history https://apick.app/mcp/vehicle-history \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `get_car_flooding`, `get_car_scrap`, `hipass_unpaid`, `vehicle_flood_check`, `pkg_used_car_check`, `pkg_vehicle_total_check` 외 24개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `get_car_flooding` — 차량 침수차 여부 조회
- `get_car_scrap` — 차량 폐차사고처리 여부 조회
- `hipass_unpaid` — 하이패스 미납 여부 조회
- `vehicle_flood_check` — 침수 이력 확인(예/아니오)
- `pkg_used_car_check` — 중고차 매입 점검 묶음(침수·리콜)
- `pkg_vehicle_total_check` — 자동차 종합 조회 패키지
- `req_vehicle_history` — 차량 통합이력조회 인증 요청
- `get_vehicle_history` — 차량 통합이력조회 결과
- `req_vehicle_register_doc` — 자동차등록원부 조회 접수
- `get_vehicle_register_doc` — 자동차등록원부 조회 결과
- `req_vehicle_owner_verify` — 차량 소유자 확인 접수
- `get_vehicle_owner_verify` — 차량 소유자 확인 결과
- `req_vehicle_status_check` — 차량 말소·검사유효 여부 확인 접수
- `get_vehicle_status_check` — 차량 말소·검사유효 여부 확인 결과
- `req_vehicle_commercial_check` — 차량 영업용 여부 확인 접수
- `get_vehicle_commercial_check` — 차량 영업용 여부 확인 결과
- `req_vehicle_vin_match` — 차량 차대번호 일치 확인 접수
- `get_vehicle_vin_match` — 차량 차대번호 일치 확인 결과
- `req_vehicle_inspection_due` — 차량 정기검사 만료 확인 접수
- `get_vehicle_inspection_due` — 차량 정기검사 만료 확인 결과
- `req_vehicle_lien_check` — 차량 압류·저당 여부 확인 인증 요청
- `get_vehicle_lien_check` — 차량 압류·저당 여부 확인 결과
- `req_vehicle_tax_check` — 자동차세 체납 여부 확인 인증 요청
- `get_vehicle_tax_check` — 자동차세 체납 여부 확인 결과
- `req_vehicle_insurance_check` — 의무보험 가입 여부 확인 인증 요청
- `get_vehicle_insurance_check` — 의무보험 가입 여부 확인 결과
- `req_vehicle_tuning_check` — 튜닝 이력 확인 인증 요청
- `get_vehicle_tuning_check` — 튜닝 이력 확인 결과
- `req_vehicle_total_loss_check` — 전손 처리 이력 확인 인증 요청
- `get_vehicle_total_loss_check` — 전손 처리 이력 확인 결과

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

### `vehicle_flood_check` — 침수 이력 확인(예/아니오)

Check whether a Korean vehicle has an insured flood-damage record (yes/no). 차량번호 또는 차대번호로 보험 처리된 침수 사고 이력이 있는지 예/아니오로 판정합니다. 중고차 매입·할부·보험 인수 전에 씁니다. 이력이 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 조회 결과를 받지 못하면 과금되지 않습니다. 보험으로 처리하지 않은 침수는 기록에 없으므로 '아니오'가 침수가 없었다는 보증은 아닙니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | string | 선택 | 차량번호. 예: 12가3456. vin 과 둘 중 하나만 보냅니다. |
| `vin` | string | 선택 | 차대번호 17자리. car_no 와 둘 중 하나만 보냅니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/vehicle_flood_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `pkg_used_car_check` — 중고차 매입 점검 묶음(침수·리콜)

One-call used-car check for a Korean vehicle: insured flood-damage record and recall/free-inspection notices. 차량번호 또는 차대번호 하나로 침수 이력과 리콜·무상점검 대상 여부를 한 번에 판정합니다. 단품으로 따로 부르는 것보다 저렴하고, 판정하지 못한 항목은 과금하지 않습니다. 두 항목이 모두 판정되면 90P, 한 항목만 판정되면 그 항목만큼만 과금됩니다. 둘 다 실패하면 과금되지 않습니다. summary.flagged 에 '예'(위험)로 나온 항목 키가 들어 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `car_no` | string | 선택 | 차량번호. 예: 12가3456. vin 과 둘 중 하나만 보냅니다. |
| `vin` | string | 선택 | 차대번호 17자리. car_no 와 둘 중 하나만 보냅니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/pkg_used_car_check \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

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

### `req_vehicle_history` — 차량 통합이력조회 인증 요청

차량 통합이력조회를 위한 본인 간편인증을 요청합니다. products 로 받을 항목을 고르면 고른 항목만 승인 한 번으로 실행하고, 고른 항목 단가의 합으로 과금합니다. 휴대폰 알림 발송과 접수 과금이 발생하므로 사용자 확인 후 호출하세요. transactionId와 status를 반환하면 휴대폰 승인을 안내하고, 승인 후 get_vehicle_history에 transactionId를 전달하세요. 승인 대기 중 인증 요청을 반복하거나 자동 승인하지 마세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 본인 이름 |
| `birthDate` | string | 필수 | 생년월일 8자리 (YYYYMMDD) |
| `phone` | string | 필수 | 본인 명의 휴대전화 번호 (숫자만) |
| `authProvider` | string | 필수 | 휴대폰에서 승인할 간편인증 방식 |
| `telco` | string | 선택 | 통신사 코드. authProvider=pass(통신사 PASS)일 때 필수. S SKT·K KT·L LGU+·SA SKT알뜰폰·KA KT알뜰폰·LA LGU+알뜰폰 |
| `products` | array | 선택 | 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. |
| `carNumber` | string | 선택 | 자동차등록번호 ('차량 통합이력조회'를 고를 때 필요) |
| `rrn` | string | 선택 | 조회자 본인의 주민등록번호 뒤 7자리 또는 전체 13자리. 타인차량을 조회할 때도 조회자 본인의 값을 입력합니다. ('차량 통합이력조회'를 고를 때 필요) |
| `ownerName` | string | 선택 | 차량 소유자명. 법인차는 법인명(예: 주식회사 에이픽)을 씁니다. (주)·주식회사·띄어쓰기 표기가 달라도 자동으로 변형해 대조합니다. 소유자 주민(법인)등록번호는 입력하지 않습니다. ('gov24_vehicle_register_doc'를 고를 때 필요) |
| `part` | string | 선택 | 발급 부분. gap=갑부(등본, 기본)·eul=을부(초본). 을부는 근저당이 설정된 차량에만 발급됩니다. 부분마다 건당 단가로 따로 과금됩니다. |
| `format` | string | 선택 | 응답 형식. json=등록원부를 파싱한 차량정보(기본)·pdf=원본 PDF(base64)·both=둘 다 |
| `privacy` | string | 선택 | 소유자 주민등록번호 공개 여부. 공개·비공개·비공개(주민번호)·비공개(사용본거지). 기본 비공개(주민번호) |
| `scope` | string | 선택 | 자동차 등록내역 표시. 전체 내역 또는 최종 내역. 기본 전체 내역 |
| `admdstCd` | string | 선택 | 사용본거지 법정동코드. 생략 가능 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/req_vehicle_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"name":"<name>","birthDate":"<birthDate>","phone":"<phone>","authProvider":"<authProvider>"}'
```

### `get_vehicle_history` — 차량 통합이력조회 결과

req_vehicle_history의 transactionId로 승인 상태와 차량 통합이력조회 결과를 조회합니다. AUTH_WAITING이면 휴대폰 승인을 기다리고 COLLECTING이면 잠시 후(5초→10초→20초→30초) 같은 ID로 다시 조회하세요. 요금은 접수 때 결제되었고 결과는 1회만 전달하고 바로 삭제해 재다운로드할 수 없으므로 받은 결과를 바로 저장하고 반복 호출하지 마세요. resultAvailable과 status, errorCode를 확인하세요. 결과는 result 아래 상품별 섹션에 있습니다. 결과를 받은 뒤 다시 조회하면 RESULT_EXPIRED가 반환되며 새로 접수해야 합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 동일 상품의 req_vehicle_history 응답에서 받은 transactionId (소문자 16진수 32자리) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/get_vehicle_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"transactionId":"<transactionId>"}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
