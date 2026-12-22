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

3. 사용자의 요청에 맞는 도구를 고릅니다: `search_juso`, `geocode`, `geo_standardize`, `geo_batch_geocode`, `geo_reverse`, `geo_address_search` 외 47개.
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
- `geo_intel_population` — 행정동 인구 통계
- `geo_intel_household` — 행정동 가구 통계
- `geo_intel_company` — 행정동 사업체 통계
- `geo_intel_boundary` — 행정동 경계 GeoJSON
- `geo_intel_transcoord` — 좌표계 변환 (WGS84·UTM-K)
- `geo_intel_reverse` — 좌표 → 행정동·도로명 주소
- `geo_intel_living_pop` — 서울 생활인구 (행정동)
- `geo_intel_living_pop_district` — 서울 생활인구 (자치구 일별)
- `geo_intel_est_sales` — 서울 골목상권 추정매출
- `biz_monthly_sales_estimate` — 상권 월매출 추정
- `geo_intel_subway_flow` — 지하철역 승하차 유동
- `seoul_poptime_report` — 골목상권 피크타임 리포트
- `seoul_pop_compare` — 입지 A/B 비교
- `seoul_pop_trend` — 유동인구 시계열
- `geo_age_structure` — 연령구조·고령화
- `geo_extinction_index` — 소멸위험 진단
- `seoul_subway_crowd_check` — 지하철역 혼잡도 확인
- `seoul_pop_evening_check` — 저녁 유동인구 확인
- `biz_density` — 상권 사업체 밀도
- `biz_density_check` — 상권 밀도 확인
- `biz_industry_mix` — 상권 업종 구성비
- `biz_open_close` — 상권 개폐업 추이
- `biz_competitors` — 상권 경쟁 사업체 목록
- `biz_vacancy_scan` — 상권 빈 점포·폐업 스캔
- `biz_status_lookup` — 사업체 영업상태 조회
- `biz_survival_stats` — 업종 생존 통계
- `biz_new_stores` — 최근 신규 점포 스캔
- `biz_compare` — 두 상권 비교
- `biz_heat_grid` — 상권 밀도 격자
- `auction_location_brief` — 경매 입지 브리핑
- `biz_open_close_check` — 개폐업 추이 확인
- `biz_survival_check` — 업종 생존율 확인
- `biz_vacancy_check` — 공실 위험 확인
- `biz_status_check` — 가게 영업상태 확인
- `biz_area_compare` — 상권 A/B 비교
- `biz_new_stores_check` — 신규 개업 확인

## 입력과 호출 예시

### `search_juso` — 도로명주소 조회

Search Korean road-name addresses by keyword. 지번 또는 도로명 키워드로 도로명 주소를 검색합니다. 페이지당 10건씩 반환되며 total_count 필드로 전체 검색결과 개수를 확인할 수 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `juso` | string | 필수 | 검색할 주소 키워드 (지번, 도로명. 예: 디지털로) |
| `page` | string | 선택 | 검색 결과 조회 페이지 (기본값 1, 페이지당 10건) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/search_juso \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"juso":"<juso>"}'
```

### `geocode` — 주소·필지 입지 분석

Resolve a Korean address into a parcel and analyze its location: PNU breakdown, administrative codes, official land price per square meter and coordinate. 주소를 필지로 확정하고 PNU를 행정구역·지번 구조로 분해해 법정동·지역코드·공시지가 단가·좌표·주소 정규화 여부를 함께 돌려줍니다. addrType: parcel 지번, road 도로명, auto 자동(기본).

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 지번 또는 도로명 주소 (예: 서울특별시 강남구 역삼동 808) |
| `pnu` | string | 선택 | PNU(19자리). 주면 좌표 조회 없이 바로 조회합니다. |
| `addrType` | string | 선택 | 주소 유형 (기본 auto) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geocode \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `geo_standardize` — 주소 표준화·코드 변환

Normalize a Korean address into standard jibun/road text, administrative codes, coordinates and postal code in one response. 지번·도로명 주소를 표준 표기, 법정동·행정동·지역 코드, 좌표, 우편번호로 한 번에 분해합니다. 주소 대신 19자리 필지번호를 주면 좌표 조회 없이 코드만 만듭니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 지번 또는 도로명 주소. pnu 와 둘 중 하나는 필요합니다. |
| `pnu` | string | 선택 | 필지번호 19자리. 주면 좌표 조회 없이 코드와 지번만 만듭니다. |
| `addrType` | string | 선택 | 주소 유형 (기본 auto) |
| `includeZipcode` | boolean | 선택 | 우편번호 포함 여부 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_standardize \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `geo_batch_geocode` — 대량 주소 좌표 변환

Geocode a list of Korean addresses at once, deduplicating repeats and summarizing successes and failures. 주소 목록을 중복 제거해 최대 50건까지 한 번에 좌표·필지번호·행정코드로 바꾸고 성공·실패를 요약합니다. 엑셀·DB에 쌓인 주소를 한 번에 정리할 때 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `addresses` | array | 필수 | 주소 목록. 최대 50건 |
| `addrType` | string | 선택 | 주소 유형 (기본 auto) |
| `dedupe` | boolean | 선택 | 중복 주소를 한 번만 조회 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_batch_geocode \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"addresses":[]}'
```

### `geo_reverse` — 좌표→주소·행정구역

Convert coordinates into jibun and road addresses, postal code and administrative codes. 경위도 좌표를 지번·도로명 주소, 우편번호, 법정동·행정동 코드로 바꿉니다. 지도에서 고른 지점의 주소와 행정구역을 바로 확인할 때 씁니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `x` | number | 선택 | 경도 (-180~180). point 를 쓰지 않을 때 필요합니다. |
| `y` | number | 선택 | 위도 (-90~90). point 를 쓰지 않을 때 필요합니다. |
| `point` | string | 선택 | 좌표 문자열 "경도,위도" (예: 127.025,37.504) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_reverse \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

### `geo_address_search` — 주소 검색·정규화

Search Korean road-name and jibun addresses and return standardized text, parcel number, region code and coordinates. 도로명·지번 주소를 검색해 표준 주소, 필지번호, 지역코드, 좌표로 정리합니다. 도로명과 지번 결과를 합쳐 중복을 제거합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 필수 | 검색어 (예: 테헤란로 152) |
| `category` | string | 선택 | 검색 범위 (기본 auto) |
| `page` | integer | 선택 | 페이지 번호 (기본 1) |
| `size` | integer | 선택 | 페이지당 결과 수 (기본 10, 최대 20) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_address_search \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"query":"<query>"}'
```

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

### `geo_admin_code` — 행정구역 코드 조회

Extract administrative names and codes (sido, sigungu, eupmyeondong, admin dong, lawd code) from an address or coordinates. 주소나 좌표에서 시도·시군구·읍면동·행정동 이름과 법정동코드·지역코드를 뽑습니다. lawdCd 는 실거래가 조회에 쓰는 지역코드입니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 선택 | 주소. 좌표와 둘 중 하나는 필요합니다. |
| `x` | number | 선택 | 경도 |
| `y` | number | 선택 | 위도 |
| `point` | string | 선택 | 좌표 문자열 "경도,위도" |
| `addrType` | string | 선택 | 주소 유형 (기본 auto) |
| `includeZipcode` | boolean | 선택 | 우편번호 포함 여부 (기본 true) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/geo_admin_code \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{}'
```

나머지 도구의 입력은 `tools/list` 와 연동 가이드를 참고하세요.

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
