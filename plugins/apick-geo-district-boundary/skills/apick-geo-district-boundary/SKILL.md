---
name: apick-geo-district-boundary
description: "시도·시군구·읍면동 경계를 받아 면적·둘레·중심점·경계 상자를 계산하고 단순화한 GeoJSON 을 돌려줍니다. 정점이 3000개를 넘으면 자동으로 단순화합니다. Use when the user asks for: 행정구역 경계·면적 분석, geo district boundary. (APICK MCP: Look up an administrative district boundary and compute its area, perimeter, centroid and...)"
---

# APICK 행정구역 경계·면적 분석

시도·시군구·읍면동 경계를 받아 면적·둘레·중심점·경계 상자를 계산하고 단순화한 GeoJSON 을 돌려줍니다. 정점이 3000개를 넘으면 자동으로 단순화합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-geo-district-boundary https://apick.app/mcp/geo-district-boundary \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `geo_district_boundary`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `geo_district_boundary` — 행정구역 경계·면적 분석

## 입력과 호출 예시

### `geo_district_boundary` — 행정구역 경계·면적 분석

Look up an administrative district boundary and compute its area, perimeter, centroid and bounding box with an optional simplified GeoJSON. 시도·시군구·읍면동 경계를 받아 면적·둘레·중심점·경계 상자를 계산하고 단순화한 GeoJSON 을 돌려줍니다. 정점이 3000개를 넘으면 자동으로 단순화합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 필수 | 행정구역 이름 또는 코드 (예: 강남구, 11680) |
| `level` | string | 선택 | 행정구역 단계. 생략하면 이름으로 추정합니다. |
| `simplify` | number | 선택 | 단순화 허용 오차(m) |
| `includeGeometry` | boolean | 선택 | 단순화한 경계 포함 여부 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_district_boundary \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"query":"<query>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
