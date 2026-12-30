# APICK Business Search

**Search Korean businesses by industry, region, radius, size, finance and contact channels.**

업종·지역·반경·규모·재무·연락처 조건으로 사업자를 찾고, 영업 리드·기업 분석·상권 분석 패키지와 통계를 받습니다.

- Endpoint: `https://apick.app/mcp/business-search` (Streamable HTTP)
- Registry: `app.apick/business-search`
- Tools: **32**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-business-search https://apick.app/mcp/business-search \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-business-search": {
      "url": "https://apick.app/mcp/business-search",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 32개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_search` | 사업자 통합 검색 | Search Korean businesses by name, CEO, address, industry, phone, email, status, founding date, size and contact type. | read |
| `biz_search_marketing` | 마케팅 채널 사업자 검색 | Search Korean businesses that have at least one marketing contact channel (mobile, email, landline or website). | read |
| `biz_search_mobile` | 휴대폰 번호 보유 사업자 검색 | Search Korean businesses whose owner or contact person has a mobile (010) number. | read |
| `biz_search_email` | 이메일 보유 사업자 검색 | Search Korean businesses with a verified business email address. | read |
| `biz_search_seller` | 온라인 셀러·쇼핑몰 사업자 검색 | Search Korean online sellers and e-commerce (mail-order) businesses. | read |
| `biz_search_fresh` | 신설 사업자·법인 검색 | Search newly founded Korean businesses and corporations (today, 7, 30, 90 days or 1 year). | read |
| `biz_search_closed` | 휴·폐업 변동 사업자 검색 | Search Korean businesses that recently changed to suspended or closed status. | read |
| `biz_search_food` | 외식·요식업 사업자 검색 | Search Korean restaurant and food-service businesses. | read |
| `biz_search_cafe` | 카페·디저트 사업자 검색 | Search Korean cafes, bakeries and dessert shops. | read |
| `biz_search_medical` | 병원·약국·의료기관 검색 | Search Korean clinics, hospitals, dental and oriental medicine clinics and pharmacies. | read |
| `biz_search_beauty` | 뷰티·미용·헬스 사업자 검색 | Search Korean beauty, hair, nail, skin care and fitness businesses. | read |
| `biz_search_academy` | 교육·학원·교습소 검색 | Search Korean private academies, language schools and tutoring centers. | read |
| `biz_search_factory` | 전국 등록공장·제조업 검색 | Search registered Korean factories and manufacturers with their products. | read |
| `biz_search_it` | IT·소프트웨어·스타트업 검색 | Search Korean IT, software, system integration, app and SaaS companies. | read |
| `biz_search_construction` | 건설·건축·인테리어 사업자 검색 | Search Korean general and specialty construction, architecture and interior businesses. | read |
| `biz_search_realty` | 부동산·공인중개사 검색 | Search Korean real estate agencies, brokerage firms and property businesses. | read |
| `biz_search_region` | 지역별 사업자 검색 | Search Korean businesses inside an administrative region (province, city/district). | read |
| `biz_search_nearby` | 위치 반경 기반 사업자 검색 | Search Korean businesses within a radius (km) of a latitude/longitude point. | read |
| `biz_search_scale` | 근로자수·기업 규모별 검색 | Search Korean businesses by number of employees (1-4, 5-9, 10-49, 50-299, 300+). | read |
| `biz_search_finance` | 기업 재무·상장사 검색 | Search Korean companies by revenue, operating income, capital and listing market. | read |
| `biz_search_venture` | 벤처기업·투자유치 기업 검색 | Search certified Korean venture companies and companies with investment history. | read |
| `biz_search_procurement` | 공공 입찰 참여 기업 검색 | Search Korean companies with public procurement bidding and award history. | read |
| `biz_search_stats` | 사업자 통계·시장 분석 | Aggregate Korean business statistics by region, industry, size, status and contact-channel coverage. | read |
| `biz_package_lead` | B2B 영업 리드 패키지 | B2B sales lead package: matching Korean businesses with mobile, landline, email, fax, website and full road address in one call. | read |
| `biz_package_company` | 기업 종합 분석 패키지 | Company analysis package: business status, summary financials, employee count, certifications, listing and public procurement history for one company. | read |
| `biz_package_region` | 상권·지역 분석 패키지 | Commercial area package: store counts by industry, new openings and closures, average business age and representative stores for a region or radius. | read |
| `biz_bulk_match` | 거래처 목록 일괄 정제 | Enrich up to 100 Korean companies with status, industry, opening date and address. | read |
| `biz_address_history` | 주소 영업 이력 | Current and past businesses at a Korean street address. | read |
| `biz_workforce` | 사업장 인원 지표 | Headcount of a Korean company. | read |
| `biz_bid_profile` | 조달 실적 프로필 | Public procurement bidding and award record of a Korean company. | read |
| `biz_change_feed` | 개업·폐업 업체 조회 | Korean businesses opened or closed since a date; already delivered ones are excluded. | read |
| `biz_data_file` | 사업자 데이터 파일 | CSV list of Korean businesses by region and industry, 1,000 rows or more. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
