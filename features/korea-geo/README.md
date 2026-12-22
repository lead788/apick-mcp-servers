# APICK Korea Geo

**Korean address search, geocoding, standardization, administrative codes and site analysis.**

주소 검색·좌표 변환·표준화·행정코드·경계·입지 분석을 제공합니다.

- Endpoint: `https://apick.app/mcp/korea-geo` (Streamable HTTP)
- Registry: `app.apick/korea-geo`
- Tools: **53**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-korea-geo https://apick.app/mcp/korea-geo \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-korea-geo": {
      "url": "https://apick.app/mcp/korea-geo",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 53개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `search_juso` | 도로명주소 조회 | Search Korean road-name addresses by keyword. | read |
| `geocode` | 주소·필지 입지 분석 | Resolve a Korean address into a parcel and analyze its location: PNU breakdown, administrative codes, official land price per square meter and coordinate. | read |
| `geo_standardize` | 주소 표준화·코드 변환 | Normalize a Korean address into standard jibun/road text, administrative codes, coordinates and postal code in one response. | read |
| `geo_batch_geocode` | 대량 주소 좌표 변환 | Geocode a list of Korean addresses at once, deduplicating repeats and summarizing successes and failures. | read |
| `geo_reverse` | 좌표→주소·행정구역 | Convert coordinates into jibun and road addresses, postal code and administrative codes. | read |
| `geo_address_search` | 주소 검색·정규화 | Search Korean road-name and jibun addresses and return standardized text, parcel number, region code and coordinates. | read |
| `geo_place_search` | 장소 검색·거리 정렬 | Search places by name and enrich each result with category hierarchy, addresses, distance and bearing from an origin. | read |
| `geo_admin_code` | 행정구역 코드 조회 | Extract administrative names and codes (sido, sigungu, eupmyeondong, admin dong, lawd code) from an address or coordinates. | read |
| `geo_compare_address` | 주소 동일성 판정 | Decide whether two Korean addresses refer to the same parcel or building, with distance and text similarity. | read |
| `geo_measure` | 좌표 거리·면적 측량 | Measure segment distances, bearings, total length, polygon area, perimeter, centroid and bounding box from a coordinate list. | read |
| `geo_geojson_analyze` | GeoJSON 면적·포함 분석 | Compute area, perimeter, centroid and bounding box of GeoJSON, check whether a point is inside, and return a simplified boundary. GeoJSON | read |
| `geo_address_quality` | 주소 품질 진단 | Score a list of Korean addresses for validity and completeness, grade them, and suggest alternatives for addresses that fail. | read |
| `geo_address_autocomplete` | 주소 자동완성 | Return ranked Korean address candidates for a partial input, merging road-name and jibun results. | read |
| `geo_district_boundary` | 행정구역 경계·면적 분석 | Look up an administrative district boundary and compute its area, perimeter, centroid and bounding box with an optional simplified GeoJSON. | read |
| `geo_neighborhood` | 주변 생활시설 분석 | Analyze daily-life facilities around an address or coordinate by category, with nearest lists and average distance within a radius. | read |
| `geo_site_score` | 입지 종합 점수 | Score an address or coordinate for site selection by combining daily-infrastructure accessibility, category diversity and address confidence into a 0-100 score with components and grade. | read |
| `geo_address_cleanup` | 주소록 중복·권역 정비 | Group an address list into real sites and report duplicate rate, district distribution and unmatched addresses with alternatives. | read |
| `geo_intel_population` | 행정동 인구 통계 | Fetch Korean administrative dong population statistics: total population, households, average age, aging index, businesses and workers. | read |
| `geo_intel_household` | 행정동 가구 통계 | Fetch Korean administrative dong household statistics: household count, household population and average household size. | read |
| `geo_intel_company` | 행정동 사업체 통계 | Fetch Korean administrative dong business statistics: business count and worker count, optionally by industry theme code. | read |
| `geo_intel_boundary` | 행정동 경계 GeoJSON | Fetch the administrative dong boundary as GeoJSON for a given year and dong code. | read |
| `geo_intel_transcoord` | 좌표계 변환 (WGS84·UTM-K) | Convert coordinates between WGS84 (EPSG:4326) and UTM-K (EPSG:5179). | read |
| `geo_intel_reverse` | 좌표 → 행정동·도로명 주소 | Reverse geocode a WGS84 coordinate to the nearest Korean administrative dong code and road address. | read |
| `geo_intel_living_pop` | 서울 생활인구 (행정동) | Fetch Seoul living population by administrative dong and hour: total, male/female and age composition. | read |
| `geo_intel_living_pop_district` | 서울 생활인구 (자치구 일별) | Fetch Seoul living population daily summary by autonomous district (gu). | read |
| `geo_intel_est_sales` | 서울 골목상권 추정매출 | Fetch Seoul commercial district estimated sales rows for a quarter. | read |
| `biz_monthly_sales_estimate` | 상권 월매출 추정 | Estimate average monthly sales for a Seoul alley commercial district from quarterly estimated sales data. | read |
| `geo_intel_subway_flow` | 지하철역 승하차 유동 | Fetch daily subway boarding/alighting counts for a station and up to one month. | read |
| `seoul_poptime_report` | 골목상권 피크타임 리포트 | Report peak-hour living population for a Seoul administrative district. | read |
| `seoul_pop_compare` | 입지 A/B 비교 | Compare living population between two Seoul administrative districts. | read |
| `seoul_pop_trend` | 유동인구 시계열 | Summarize a short daily living-population trend for a Seoul administrative district. | read |
| `geo_age_structure` | 연령구조·고령화 | Assess aging structure of a district from public population statistics. | read |
| `geo_extinction_index` | 소멸위험 진단 | Estimate a local extinction-risk proxy grade from public population statistics. | read |
| `seoul_subway_crowd_check` | 지하철역 혼잡도 확인 | Check whether a Seoul subway station averages at least 50,000 daily boardings and alightings in a period. | read |
| `seoul_pop_evening_check` | 저녁 유동인구 확인 | Determine whether an administrative district has higher evening (18-22h) than daytime (9-17h) living population from Seoul public data. | read |
| `biz_density` | 상권 사업체 밀도 | Count businesses within a radius of an address or coordinate using Korea licensing data, with active/closed counts and top industries. | read |
| `biz_density_check` | 상권 밀도 확인 | Check business density near an address or coordinate within a radius. | read |
| `biz_industry_mix` | 상권 업종 구성비 | Return business counts and percentage mix by industry within a radius of an address or coordinate. | read |
| `biz_open_close` | 상권 개폐업 추이 | Summarize cumulative business openings and closures within a radius over recent years. | read |
| `biz_competitors` | 상권 경쟁 사업체 목록 | List competitor businesses of a given industry near an address or coordinate sorted by distance. | read |
| `biz_vacancy_scan` | 상권 빈 점포·폐업 스캔 | Scan recently closed businesses within a radius and return closure rate and industry mix as vacancy candidates. | read |
| `biz_status_lookup` | 사업체 영업상태 조회 | Look up business status, opening and closing dates around an address or coordinate, optionally filtered by name and industry. | read |
| `biz_survival_stats` | 업종 생존 통계 | Estimate business survival indicators (active rate, openings and closures) for an industry near an address or coordinate. | read |
| `biz_new_stores` | 최근 신규 점포 스캔 | List recently opened businesses within a radius of an address or coordinate. | read |
| `biz_compare` | 두 상권 비교 | Compare two locations side by side: business density, industry mix and recent closures within a radius. | read |
| `biz_heat_grid` | 상권 밀도 격자 | Return a 9-cell density grid (lat, lon, count) around an address or coordinate for heatmap visualization. | read |
| `auction_location_brief` | 경매 입지 브리핑 | Build a location brief for a court auction property: administrative dong population, Seoul living population (Seoul only), nearby business density and recent closures. | read |
| `biz_open_close_check` | 개폐업 추이 확인 | Judge whether closures outnumber openings in a radius over the past years from business registration data. | read |
| `biz_survival_check` | 업종 생존율 확인 | Judge whether at least half of businesses in an industry around a location are still active. | read |
| `biz_vacancy_check` | 공실 위험 확인 | Judge whether recent business closures around a location exceed 10% of registered businesses. | read |
| `biz_status_check` | 가게 영업상태 확인 | Look up whether a named business near an address or point is still marked active. | read |
| `biz_area_compare` | 상권 A/B 비교 | Compare registered business counts of two areas at the same radius and judge whether A has more than B. | read |
| `biz_new_stores_check` | 신규 개업 확인 | Judge whether any business opened recently within a radius from business registration data. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
