# APICK Corporate Disclosure

**Korean corporate disclosures, company profiles, financial trends and ownership.**

상장·외감 법인의 공시 목록, 공시 대상 기업 개요, 재무제표와 재무 추이, 주주·임원·자사주 현황, 기업 종합 리포트, 법인 개황을 조회합니다.

- Endpoint: `https://apick.app/mcp/corporate-disclosure` (Streamable HTTP)
- Registry: `app.apick/corporate-disclosure`
- Tools: **8**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-corporate-disclosure https://apick.app/mcp/corporate-disclosure \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-corporate-disclosure": {
      "url": "https://apick.app/mcp/corporate-disclosure",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 8개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `dart_disclosure` | 공시 이벤트 분석 | Analyze Korean corporate disclosures into event types, per-company density and high-risk timelines. | read |
| `dart_company` | 기업 스냅샷 | Build a Korean company snapshot: profile with listing status and age, recent 90-day disclosure events and risk flags. | read |
| `dart_financials` | 재무 건전성 분석 | Compute Korean company financial health: margins, debt and current ratios, ROE/ROA, year-over-year growth and distress flags. | read |
| `corp_finance` | 기업 재무정보 | Get a company financial package by corporate registration number and year. | read |
| `dart_financial_trend` | 재무 추이 분석 | Analyze multi-year Korean company financial trends: yearly revenue, profit, assets, debt and equity, ratios, revenue CAGR and consecutive loss signals. | read |
| `dart_ownership` | 주주·임원·자사주 현황 | Summarize Korean company ownership and governance: largest shareholder and related-party stakes, executive composition, share totals and treasury stock movements. | read |
| `dart_company_report` | 기업 종합 리포트 | Build a Korean company due-diligence report: profile, recent 90-day disclosures, multi-year financial trend, ownership and governance, risk signals, checklist and supporting references. | read |
| `corp_outline_lookup` | 기업 개황 조회 | Look up Korean corporation outline information by name, business number, or corporation number. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
