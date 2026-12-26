---
name: apick-used-car-price
description: "차종 이름으로 중고차 매물의 판매 희망가·연식·등급·주행거리와 평균·중앙값을 돌려줍니다. 국산차·수입차·승합차·화물차를 연식·등급·주행거리·가격·연료·지역으로 좁혀 볼 수 있습니다. 중고차, 시세, 매물, 화물차, 수입차. Use when the user asks for: 중고차 시세, used car price. (APICK MCP: APICK Korean API: used car price)"
---

# APICK 중고차 시세

차종 이름으로 중고차 매물의 판매 희망가·연식·등급·주행거리와 평균·중앙값을 돌려줍니다. 국산차·수입차·승합차·화물차를 연식·등급·주행거리·가격·연료·지역으로 좁혀 볼 수 있습니다. 중고차, 시세, 매물, 화물차, 수입차.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-used-car-price https://apick.app/mcp/used-car-price \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `used_car_price`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `used_car_price` — 중고차 시세

## 입력과 호출 예시

### `used_car_price` — 중고차 시세

차종 이름으로 중고차 매물의 판매 희망가·연식·등급·주행거리와 평균·중앙값을 돌려줍니다. 국산차·수입차·승합차·화물차를 연식·등급·주행거리·가격·연료·지역으로 좁혀 볼 수 있습니다. 중고차, 시세, 매물, 화물차, 수입차.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `keyword` | string | 필수 | 차종 이름(1~100자). 예: 그랜저, 아반떼 CN7, BMW 520d, 포터2. 연식은 year_from·year_to 로 보냅니다. |
| `year_from` | string | 선택 | 연식 시작. 2020 또는 2020-05. |
| `year_to` | string | 선택 | 연식 끝. 2022 또는 2022-12. |
| `grade` | string | 선택 | 등급·트림에 들어 있는 낱말. 예: 캘리그래피, 2.5, 킹캡. |
| `mileage_min` | integer | 선택 | 최소 주행거리(km). |
| `mileage_max` | integer | 선택 | 최대 주행거리(km). |
| `price_min` | integer | 선택 | 최저 가격(만원). |
| `price_max` | integer | 선택 | 최고 가격(만원). |
| `fuel` | string | 선택 | 가솔린·디젤·LPG·하이브리드·전기·수소 중 하나. |
| `region` | string | 선택 | 시도 이름. 예: 서울, 경기. 광주와 전남은 함께 조회됩니다. |
| `vehicle_type` | string | 선택 | all(기본)·passenger(승용·승합)·truck(화물·버스·특장). |
| `sort` | string | 선택 | recent(기본, 최근 갱신순)·price_asc·price_desc·mileage_asc·year_desc. |
| `limit` | integer | 선택 | 매물 목록 수(1~100, 기본 20). 평균·중앙값 계산에는 영향이 없습니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/used_car_price \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"keyword":"<keyword>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
