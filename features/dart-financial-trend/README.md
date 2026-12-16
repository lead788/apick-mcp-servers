# APICK 재무 추이 분석

**Analyze multi-year Korean company financial trends: yearly revenue, profit, assets, debt and....**

최근 3~5년 재무제표를 읽어 연도별 주요 계정과 비율, 매출 연평균성장률, 연속 적자·매출 감소 신호를 정리합니다. 응답은 corp·summary·years·trend·flags·insights·warnings 이며 계정 원문 목록은 제공하지 않습니다.

- Endpoint: `https://apick.app/mcp/dart-financial-trend` (Streamable HTTP)
- Registry: `app.apick/dart-financial-trend`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-dart-financial-trend https://apick.app/mcp/dart-financial-trend \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-dart-financial-trend": {
      "url": "https://apick.app/mcp/dart-financial-trend",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `dart_financial_trend` | 재무 추이 분석 | Analyze multi-year Korean company financial trends: yearly revenue, profit, assets, debt and equity, ratios, revenue CAGR and consecutive loss signals. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
