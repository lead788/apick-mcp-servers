# APICK Market Rates

**Exchange rates, Korean and international interest rates, and financial indicators..**

환율, 국내외 대출·기준 금리, 금융지표(펀드·대출·퇴직연금·보험·공시·통계·기업 재무제표).

- Endpoint: `https://apick.app/mcp/market-rates` (Streamable HTTP)
- Registry: `app.apick/market-rates`
- Tools: **19**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-market-rates https://apick.app/mcp/market-rates \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-market-rates": {
      "url": "https://apick.app/mcp/market-rates",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 19개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `exchange_rate` | 환율 조회(월평균·연평균·일별) | Monthly and yearly average exchange rates, plus daily base rates, against the Korean won (KRW) for about 50 major currencies. | read |
| `loan_interest_rate` | 대출금리 조회 | Daily fixed base rates and yields by loan term for the requested business day. | read |
| `intl_interest_rate` | 국제금리 조회 | Daily international interest rates (overnight RFRs such as SOFR and ESTR, term rates and CIRR) by currency and term. SOFR·ESTR·TONA | read |
| `seomin_loan_products` | 서민금융상품 목록 | List loan products for low-income borrowers with limits, interest rates and terms. | read |
| `fund_products` | 펀드상품 목록 | List Korean fund products with codes, categories and inception dates. | read |
| `disclosure_info` | 배당·증자 공시 | Look up corporate dividend and capital increase disclosures. | read |
| `stock_issuance` | 주식발행 공시 | Look up corporate stock issuance disclosures. | read |
| `governance_disclosure` | 기업지배구조 공시 | Look up corporate governance disclosures such as executive pay, shareholder meetings and unregistered executives. | read |
| `market_other_disclosure` | 기타 공시 | Look up other financial market disclosures such as foreign securities investment and midterm repayment rates. | read |
| `retirement_pension_products` | 퇴직연금 상품 목록 | List retirement pension products with names and composition. | read |
| `variable_insurance_products` | 변액보험 상품 목록 | List variable insurance products with names and composition. | read |
| `market_statistics` | 금융투자 통계 | Look up Korean financial investment statistics: trusts, funds, CMA, credit balance, market cap, ELS/DLS and derivatives. | read |
| `derivative_statistics` | 파생상품 통계 | Look up derivatives financial statistics tables and counts. | read |
| `trade_fx_rate` | 관세환율 | Look up weekly customs exchange rates by effective date. | read |
| `rent_loan_rate` | 전세자금대출 금리 | Look up jeonse loan interest rates by institution and call center. | read |
| `rent_loan_rate_by_segment` | 전세자금대출 고객 특성별 금리 | Look up jeonse loan rates by month, credit grade, job, housing type, age, income and debt. | read |
| `u_loan_rate` | u-보금자리론 금리 | Look up u-Bogeumjari mortgage loan interest rates. u- | read |
| `mortgage_sales_by_region` | 보금자리론 지역별 판매실적 | Look up Bogeumjari mortgage sales by region for a given month. | read |
| `corp_financial_statements` | 기업 재무제표 | Look up corporate financial statements: summary, income statement and balance sheet. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
