---
name: apick-korea-geo
description: "주소 검색·좌표 변환·표준화·행정코드·경계·입지 분석을 제공합니다. Use when the user asks for: 주소검색, 지오코딩, 행정동코드, 주소표준화, 입지분석. (APICK MCP: Korean address search, geocoding, standardization, administrative codes and site analysis)"
---

# APICK Korea Geo

주소 검색·좌표 변환·표준화·행정코드·경계·입지 분석을 제공합니다.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-korea-geo https://apick.app/mcp/korea-geo \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `search_juso`, `geocode`, `geo_standardize`, `geo_batch_geocode`, `geo_reverse`, `geo_address_search` 외 11개.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `search_juso` — 도로명주소 조회
- `geocode` — 주소·필지 입지 분석
- `geo_standardize` — 주소 표준화·코드 변환
- `geo_batch_geocode` — 대량 주소 좌표 변환
- `geo_reverse` — 좌표→주소·행정구역
- `geo_address_search` — 주소 검색·정규화
- `geo_place_search` — 장소 검색·거리 정렬
- `geo_admin_code` — 행정구역 코드 조회
- `geo_compare_address` — 주소 동일성 판정
- `geo_measure` — 좌표 거리·면적 측량
- `geo_geojson_analyze` — GeoJSON 면적·포함 분석
- `geo_address_quality` — 주소 품질 진단
- `geo_address_autocomplete` — 주소 자동완성
- `geo_district_boundary` — 행정구역 경계·면적 분석
- `geo_neighborhood` — 주변 생활시설 분석
- `geo_site_score` — 입지 종합 점수
- `geo_address_cleanup` — 주소록 중복·권역 정비

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
