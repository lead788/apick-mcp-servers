# APICK CRM Toolkit

**CRM and sales ops tools: company search, profiles, news, hiring signals, contact checks.**

CRM·영업관리 개발 도구. 조건별 기업 검색, 고객사 상세 보강, 소식·채용 신호, 연락처 유효성 검사와 지도 표시를 연결합니다.

- Endpoint: `https://apick.app/mcp/crm-toolkit` (Streamable HTTP)
- Registry: `app.apick/crm-toolkit`
- Tools: **18**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-crm-toolkit https://apick.app/mcp/crm-toolkit \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-crm-toolkit": {
      "url": "https://apick.app/mcp/crm-toolkit",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 18개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_search` | 사업자 통합 검색 | Search Korean businesses by name, CEO, address, industry, phone, email, status, founding date, size and contact type. | read |
| `biz_search_region` | 지역별 사업자 검색 | Search Korean businesses inside an administrative region (province, city/district). | read |
| `biz_search_nearby` | 위치 반경 기반 사업자 검색 | Search Korean businesses within a radius (km) of a latitude/longitude point. | read |
| `biz_search_scale` | 근로자수·기업 규모별 검색 | Search Korean businesses by number of employees (1-4, 5-9, 10-49, 50-299, 300+). | read |
| `biz_package_lead` | B2B 영업 리드 패키지 | B2B sales lead package: matching Korean businesses with mobile, landline, email, fax, website and full road address in one call. | read |
| `biz_detail` | 사업자 정보 조회 | Look up general status information of a Korean business by its 10-digit business registration number. | read |
| `biz_package_company` | 기업 종합 분석 패키지 | Company analysis package: business status, summary financials, employee count, certifications, listing and public procurement history for one company. | read |
| `company_bid_bundle` | 기업·입찰 확인 묶음 | Company and public bid check in one call. | read |
| `corporate_disclosure_bundle` | 공시·재무 묶음 | Corporate disclosures, company profile and financial statements in one call. | read |
| `company_news` | 기업 뉴스 조회 | 기업명으로 최근 뉴스를 모아 제목·날짜·언론사·링크를 돌려줍니다. 뉴스, 기업, 모니터링. | read |
| `hiring_signal` | 채용 증가 신호 | 기업별 채용공고 수와 직무 분포로 성장 신호를 계산합니다. 채용, 성장 신호, 리드. | read |
| `check_email_valid` | 이메일 유효성 검사 | Validate email syntax, MX availability, and free or disposable domain status. | read |
| `email_risk_batch` | 이메일 위험도 일괄 검사 | Check up to 100 emails at once and return syntax, disposable, free, role-account flags and a risk level for each. | read |
| `check_phone_valid` | 전화번호 유효성 검사 | Validate and format a phone number and check the carrier and line type. | read |
| `check_spam_number` | 스팸/광고/범죄 전화번호 조회 | Check whether a phone number has been reported for spam, advertising, or criminal use in Korea. | read |
| `geo_address_cleanup` | 주소록 중복·권역 정비 | Group an address list into real sites and report duplicate rate, district distribution and unmatched addresses with alternatives. | read |
| `geocode` | 주소·필지 입지 분석 | Resolve a Korean address into a parcel and analyze its location: PNU breakdown, administrative codes, official land price per square meter and coordinate. | read |
| `address_geo_bundle` | 주소·좌표 정리 묶음 | Address standardisation, reverse geocoding and address comparison in one call. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
