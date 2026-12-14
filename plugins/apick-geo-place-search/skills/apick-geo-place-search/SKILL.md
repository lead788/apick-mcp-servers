---
name: apick-geo-place-search
description: "장소명으로 검색해 분류·주소·좌표를 정리하고, 기준점이 있으면 각 결과의 거리와 방위를 계산해 가까운 순으로 정렬합니다. radius 로 반경 밖 결과를 제외합니다. Use when the user asks for: 장소 검색·거리 정렬, geo place search. (APICK MCP: Search places by name and enrich each result with category hierarchy, addresses, distance and...)"
---

# APICK 장소 검색·거리 정렬

장소명으로 검색해 분류·주소·좌표를 정리하고, 기준점이 있으면 각 결과의 거리와 방위를 계산해 가까운 순으로 정렬합니다. radius 로 반경 밖 결과를 제외합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-geo-place-search https://apick.app/mcp/geo-place-search \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `geo_place_search`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `geo_place_search` — 장소 검색·거리 정렬

## 입력과 호출 예시

### `geo_place_search` — 장소 검색·거리 정렬

Search places by name and enrich each result with category hierarchy, addresses, distance and bearing from an origin. 장소명으로 검색해 분류·주소·좌표를 정리하고, 기준점이 있으면 각 결과의 거리와 방위를 계산해 가까운 순으로 정렬합니다. radius 로 반경 밖 결과를 제외합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 필수 | 장소 검색어 |
| `origin` | string | 선택 | 기준점 "경도,위도" (예: 127.025,37.504) |
| `x` | number | 선택 | 기준점 경도. origin 대신 사용합니다. |
| `y` | number | 선택 | 기준점 위도. origin 대신 사용합니다. |
| `radius` | number | 선택 | 반경(m), 1~5000. 주면 반경 밖 결과를 제외합니다. |
| `sort` | string | 선택 | 정렬 (기본 distance, 기준점이 있을 때만 적용) |
| `page` | integer | 선택 | 페이지 번호 (기본 1) |
| `size` | integer | 선택 | 페이지당 결과 수 (기본 10, 최대 20) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_place_search \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"query":"<query>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
