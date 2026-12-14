---
name: apick-vehicle-tax-calc
description: "승용·승합·화물·특수·3륜 이하의 연간 자동차세와 지방교육세를 계산합니다. 전기·수소 승용은 배기량 없이 정액(비영업 10만원), 영업용은 차령 경감·지방교육세가 없습니다. 연납 공제·감면은 계산하지 않습니다. Use when the user asks for: 자동차세 계산, vehicle tax calc. (APICK MCP: Calculate the annual Korean automobile tax from vehicle type, displacement, age and business use.)"
---

# APICK 자동차세 계산

승용·승합·화물·특수·3륜 이하의 연간 자동차세와 지방교육세를 계산합니다. 전기·수소 승용은 배기량 없이 정액(비영업 10만원), 영업용은 차령 경감·지방교육세가 없습니다. 연납 공제·감면은 계산하지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-vehicle-tax-calc https://apick.app/mcp/vehicle-tax-calc \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `vehicle_tax_calc`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `vehicle_tax_calc` — 자동차세 계산

## 입력과 호출 예시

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
