# APICK Court Auction

**Korean court auction listings, search and new or changed item feeds.**

법원 경매 물건 상세·목록 검색, 주소 역조회, 예상 낙찰가·통계·시세·권리관계 요약, AI 분석·입찰가 계산·대량 분석·고객 브리핑·맞춤 추천·물건 비교·수익형 투자 분석·시장 리포트와 신규·변경 피드를 조회합니다.

- Endpoint: `https://apick.app/mcp/court-auction` (Streamable HTTP)
- Registry: `app.apick/court-auction`
- Tools: **23**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-court-auction https://apick.app/mcp/court-auction \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-court-auction": {
      "url": "https://apick.app/mcp/court-auction",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 23개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `court_auction` | 법원 경매 사건 조회 | Look up a Korean court auction case by case number and court. | read |
| `court_auction_search` | 법원 경매 목록 검색 | Search upcoming and past Korean court auction items by case number, court, property kind, region, sale date and minimum bid price. | read |
| `court_auction_changes` | 법원 경매 신규·변경 피드 | Get Korean court auction items that are new or changed since a given time, in change order. | read |
| `court_auction_address` | 법원 경매 주소 역조회 | Find Korean court auction items by address. | read |
| `court_auction_estimate` | 법원 경매 예상 낙찰가 | Estimate the likely winning bid range from appraisal price, failed count and comparable court auction sales. | read |
| `court_auction_stats` | 법원 경매 지역·용도 통계 | Aggregate Korean court auction sale rate, failed rate and bid ratio by region, property kind and period. | read |
| `court_auction_market` | 법원 경매 시세 비교 | Compare a court auction appraisal and minimum price with recent real transaction medians in the same district and property type. | read |
| `court_auction_rights` | 법원 경매 권리관계 요약 | Summarize Korean court auction distribution claims, interested persons, related cases and risk signals. | read |
| `court_auction_report` | 법원 경매 종합 보고서 | One court auction report combining estimated winning bid, regional stats, market comparison and rights summary. | read |
| `court_auction_ai` | 법원 경매 AI 분석 | AI analysis of one court auction item: summary, points to note, risk factors and things to check, built from the item data and rights summary. | read |
| `court_auction_bid_calc` | 법원 경매 입찰가 계산 | Calculate break-even bid price and expected gain for a Korean court auction item from your cost assumptions. | read |
| `court_auction_batch` | 법원 경매 대량 일괄 분석 | Batch-analyze up to 100 Korean court auction items by address or case numbers. | read |
| `court_auction_brief` | 법원 경매 고객 브리핑 | Build a one-page client brief from a Korean court auction report in JSON, text or HTML. | read |
| `court_auction_recommend` | 법원 경매 조건 맞춤 추천 | Score Korean court auction items by strategy and refine the top five with expected price and bid calculation. | read |
| `court_auction_compare` | 법원 경매 물건 비교 분석 | Compare two to five Korean court auction items side by side with estimates, market references, bid calculations and optional rights. | read |
| `court_auction_investment` | 법원 경매 수익형 투자·대출 분석 | Calculate LTV, loan amortization, NOI, cap rate, DSCR, IRR, break-even and sensitivity for a Korean court auction investment. | read |
| `court_auction_market_report` | 법원 경매 시장 리포트 | Build a Korean court auction market report by region, property kind and period with period-over-period change, monthly trend and highlights. | read |
| `court_auction_photos` | 법원 경매 물건 사진 | Get all original-resolution photos of a Korean court auction item. | action |
| `court_auction_jobs_status` | 법원 경매 사진 작업 상태 | Check a Korean court auction photo job. court_auction_photos | read |
| `court_auction_docs` | 법원 경매 문서 | Get Korean court auction documents: the sale item specification (page images, image PDF and structured JSON) and the site survey report (structured JSON). | action |
| `court_auction_docs_status` | 법원 경매 문서 작업 상태 | Check a Korean court auction documents job. court_auction_docs | read |
| `court_auction_appraisal` | 법원 경매 감정평가서 | Get the Korean court auction appraisal report (original PDF) and the appraisal breakdown (land, building and extra-building amounts, ratios, price date, appraisal points). | action |
| `court_auction_appraisal_status` | 법원 경매 감정평가서 작업 상태 | Check a Korean court auction appraisal job. court_auction_appraisal | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
