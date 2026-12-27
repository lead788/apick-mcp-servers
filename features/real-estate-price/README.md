# APICK Real Estate Price

**Korean real estate trade and rent prices, official land and property price history.**

아파트·주택 실거래가와 전월세, 공시지가·공시가격 추이, 상가 기준시가, 건축물 지방세 시가표준액, 토지 정보를 조회합니다.

- Endpoint: `https://apick.app/mcp/real-estate-price` (Streamable HTTP)
- Registry: `app.apick/real-estate-price`
- Tools: **12**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-real-estate-price https://apick.app/mcp/real-estate-price \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-real-estate-price": {
      "url": "https://apick.app/mcp/real-estate-price",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 12개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `land_rt_price` | 부동산 실거래가 조회 | Look up real estate transaction price records in Korea by region, property type, and year. | read |
| `rtms_trade` | 매매 시장 분석 | Analyze Korean apartment sale transactions into per-complex and per-area price statistics, direct-deal and cancellation shares, and price outliers. | read |
| `rtms_rent` | 전월세 시장 분석 | Analyze Korean rent transactions into jeonse share, deposit and monthly-rent bands, annual-rent-to-deposit ratio, renewal share, and jeonse ratio against same-complex sale prices. | read |
| `public_price` | 공시가격 추이 분석 | Analyze Korean official property price history: yearly change rates, CAGR, trend and range. PNU | read |
| `std_price_commercial` | 상가·오피스텔 기준시가 | Look up the official standard price of a commercial building unit or officetel in Korea by address. | read |
| `building_std_value` | 건축물 시가표준액 조회 | Look up the local-tax standard market price of a building unit (officetel, commercial unit, office) in Korea by address or PNU. | read |
| `house_market_value` | 주택 시가인정액 조회 | Look up the recognized market value of a Korean house unit by address or PNU and base date. | read |
| `land_info` | 토지 종합 분석 | Analyze a Korean parcel: characteristics, land-use plan, official land price history with change rates and CAGR, regulation conflicts. | read |
| `lease_safety_check` | 전세·임대차 안전 점검 | Check lease safety in Korea by combining registry risk with official price, market trades and building register. | read |
| `jeonse_ratio_check` | 전세가율 확인 | Calculate jeonse-to-sale price ratios for an area from rent and trade transactions. | read |
| `apt_price_trend` | 아파트 시세 추이 | Summarize apartment sale price trend over recent months by area or complex. | read |
| `property_trade_cases` | 부동산 거래사례 조회 | Look up Korean real-estate sale cases by address or PNU and property type. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
