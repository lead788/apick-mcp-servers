---
name: apick-charging-station
description: "주소 또는 위도·경도와 반경(최대 5km)을 넣으면 가까운 전기차 충전소의 위치·충전기 수·급속/완속·상태를 정리합니다. 급속·완속만 골라 볼 수 있습니다. 충전요금·회원권은 충전사업자마다 달라 응답에 포함하지 않습니다. 주차 무료 여부는 parking_free로 확인하세요. 반경 내 충전소를 찾으면 과금됩니다. 위치를 찾지 못하거나 반경 내 충전소가 없으면 과금되지 않습니다. 충전기 상태는 조회 시점 기준이며 실제 충전 가능 여부는 현장·사업자 안내를 확인하세요. Use when the user asks for: 전기차 충전소 조회, charging station. (APICK MCP: Find nearby electric vehicle charging stations by address or coordinates with radius, speed...)"
---

# APICK 전기차 충전소 조회

주소 또는 위도·경도와 반경(최대 5km)을 넣으면 가까운 전기차 충전소의 위치·충전기 수·급속/완속·상태를 정리합니다. 급속·완속만 골라 볼 수 있습니다. 충전요금·회원권은 충전사업자마다 달라 응답에 포함하지 않습니다. 주차 무료 여부는 parking_free로 확인하세요. 반경 내 충전소를 찾으면 과금됩니다. 위치를 찾지 못하거나 반경 내 충전소가 없으면 과금되지 않습니다. 충전기 상태는 조회 시점 기준이며 실제 충전 가능 여부는 현장·사업자 안내를 확인하세요.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-charging-station https://apick.app/mcp/charging-station \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `charging_station`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `charging_station` — 전기차 충전소 조회

## 입력과 호출 예시

### `charging_station` — 전기차 충전소 조회

Find nearby electric vehicle charging stations by address or coordinates with radius, speed filter, charger counts and status. 주소 또는 위도·경도와 반경(최대 5km)을 넣으면 가까운 전기차 충전소의 위치·충전기 수·급속/완속·상태를 정리합니다. 급속·완속만 골라 볼 수 있습니다. 충전요금·회원권은 충전사업자마다 달라 응답에 포함하지 않습니다. 주차 무료 여부는 parking_free로 확인하세요. 반경 내 충전소를 찾으면 과금됩니다. 위치를 찾지 못하거나 반경 내 충전소가 없으면 과금되지 않습니다. 충전기 상태는 조회 시점 기준이며 실제 충전 가능 여부는 현장·사업자 안내를 확인하세요.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 기준 주소(도로명·지번)입니다. 예: 서울특별시 강남구 테헤란로 152 |
| `lat` | number | 선택 | 기준 위도입니다. address 대신 lng와 함께 넣습니다. |
| `lng` | number | 선택 | 기준 경도입니다. address 대신 lat와 함께 넣습니다. |
| `radius_m` | integer | 선택 | 검색 반경(미터, 100~5000, 기본 1000)입니다. |
| `speed` | string | 선택 | 충전 속도 필터입니다. all(전체, 기본)·fast(급속)·slow(완속) |
| `limit` | integer | 선택 | 최대 결과 수(1~50, 기본 20)입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/charging_station \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
