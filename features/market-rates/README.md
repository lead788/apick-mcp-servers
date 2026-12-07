# APICK Market Rates

**Crypto market prices, exchange rates and Korean and international interest rates.**

암호화폐 통합 시세·김치프리미엄, 환율, 국내외 대출·기준 금리.

- Endpoint: `https://apick.app/mcp/market-rates` (Streamable HTTP)
- Registry: `app.apick/market-rates`
- Tools: **4**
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

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 4개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `crypto_market` | 암호화폐 통합 시세·김치프리미엄 | Compare Korean-won crypto prices with global USDT prices and return the Korea premium (kimchi premium) per coin. | read |
| `exchange_rate` | 환율 조회(월평균·연평균·일별) | Monthly and yearly average exchange rates, plus daily base rates, against the Korean won (KRW) for about 50 major currencies. | read |
| `loan_interest_rate` | 대출금리 조회 | Daily fixed base rates and yields by loan term for the requested business day. | read |
| `intl_interest_rate` | 국제금리 조회 | Daily international interest rates (overnight RFRs such as SOFR and ESTR, term rates and CIRR) by currency and term. SOFR·ESTR·TONA | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
