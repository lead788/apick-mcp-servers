---
name: apick-fuel-price
description: "유종과 지역을 주면 해당 평균 유가를 바로 알려 주고, 전국 평균과 17개 시도별 평균도 함께 정리합니다. 유종·지역이 맞지 않거나 조회에 실패하면 과금되지 않습니다. 평균 유가는 집계값이며 실제 거래 가격과 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다. Use when the user asks for: 유가 조회, fuel price. (APICK MCP: Look up Opinet average fuel prices in Korea by fuel type, nationwide or by region.)"
---

# APICK 유가 조회

유종과 지역을 주면 해당 평균 유가를 바로 알려 주고, 전국 평균과 17개 시도별 평균도 함께 정리합니다. 유종·지역이 맞지 않거나 조회에 실패하면 과금되지 않습니다. 평균 유가는 집계값이며 실제 거래 가격과 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-fuel-price https://apick.app/mcp/fuel-price \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `fuel_price`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `fuel_price` — 유가 조회

## 입력과 호출 예시

### `fuel_price` — 유가 조회

Look up Opinet average fuel prices in Korea by fuel type, nationwide or by region. 유종과 지역을 주면 해당 평균 유가를 바로 알려 주고, 전국 평균과 17개 시도별 평균도 함께 정리합니다. 유종·지역이 맞지 않거나 조회에 실패하면 과금되지 않습니다. 평균 유가는 집계값이며 실제 거래 가격과 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `prodcd` | string | 선택 | 유종 코드(B034 고급휘발유·B027 휘발유·D047 경유·C004 실내등유·K015 부탄) 또는 유종명입니다. 생략하면 휘발유입니다. |
| `scope` | string | 선택 | 조회 범위입니다. all은 전국 평균, sido는 시도별 평균입니다. 기본값은 sido입니다. |
| `area` | string | 선택 | 평균 유가를 바로 확인할 지역명입니다. 예: 서울, 경기, 부산, 전국. area를 입력하면 scope는 무시되고 전국은 all, 그 밖의 지역은 sido로 조회합니다. 생략하면 selected가 null입니다. |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/fuel_price \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
