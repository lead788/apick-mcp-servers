---
name: apick-geo-neighborhood
description: "기준 주소·좌표 반경 안의 편의점·지하철역·학교·병원·약국 등을 분류별로 찾아 가까운 순서와 평균 거리로 요약합니다. 상권·입지 분석에 씁니다. Use when the user asks for: 주변 생활시설 분석, geo neighborhood. (APICK MCP: Analyze daily-life facilities around an address or coordinate by category, with nearest lists...)"
---

# APICK 주변 생활시설 분석

기준 주소·좌표 반경 안의 편의점·지하철역·학교·병원·약국 등을 분류별로 찾아 가까운 순서와 평균 거리로 요약합니다. 상권·입지 분석에 씁니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-geo-neighborhood https://apick.app/mcp/geo-neighborhood \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `geo_neighborhood`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `geo_neighborhood` — 주변 생활시설 분석

## 입력과 호출 예시

### `geo_neighborhood` — 주변 생활시설 분석

Analyze daily-life facilities around an address or coordinate by category, with nearest lists and average distance within a radius. 기준 주소·좌표 반경 안의 편의점·지하철역·학교·병원·약국 등을 분류별로 찾아 가까운 순서와 평균 거리로 요약합니다. 상권·입지 분석에 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 기준 주소. 좌표와 둘 중 하나는 필요합니다. |
| `x` | number | 선택 | 기준점 경도 |
| `y` | number | 선택 | 기준점 위도 |
| `point` | string | 선택 | 기준점 "경도,위도" |
| `radius` | number | 선택 | 반경(m). 기본 500 |
| `categories` | array | 선택 | 분류 이름 목록 (최대 6개). 생략하면 편의점·지하철역·학교·병원·약국 |
| `limit` | integer | 선택 | 분류별 가까운 시설 수 (기본 5, 최대 10) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_neighborhood \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
