---
name: apick-geo-intel-population
description: "행정동 상권·입지 분석의 기본 인구 지표를 조회합니다. Use when the user asks for: 행정동 인구 통계, geo intel population. (APICK MCP: Fetch Korean administrative dong population statistics: total population, households, average...)"
---

# APICK 행정동 인구 통계

행정동 상권·입지 분석의 기본 인구 지표를 조회합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-geo-intel-population https://apick.app/mcp/geo-intel-population \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `geo_intel_population`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `geo_intel_population` — 행정동 인구 통계

## 입력과 호출 예시

### `geo_intel_population` — 행정동 인구 통계

Fetch Korean administrative dong population statistics: total population, households, average age, aging index, businesses and workers. 행정동 상권·입지 분석의 기본 인구 지표를 조회합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `admCd` | string | 필수 | 행정동 코드(5·8·10자리). 예: 11010530 |
| `year` | integer | 선택 | 기준 연도(2023~2024). 생략 시 최신 가용 연도 |
| `low_search` | boolean | 선택 | 하위 행정동 포함 여부 |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_intel_population \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"admCd":"<admCd>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
