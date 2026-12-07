# APICK Korea Geo

**Korean address search, geocoding, standardization, administrative codes and site analysis.**

주소 검색·좌표 변환·표준화·행정코드·경계·입지 분석을 제공합니다.

- Endpoint: `https://apick.app/mcp/korea-geo` (Streamable HTTP)
- Registry: `app.apick/korea-geo`
- Tools: **17**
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

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 17개로 짧아져 에이전트가 더 정확하게 고릅니다.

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

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
