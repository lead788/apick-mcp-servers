# APICK 전세자금대출 고객 특성별 금리

**Look up jeonse loan rates by month, credit grade, job, housing type, age, income and debt..**

대출연월·CB등급·직업·주택유형·연령·소득·부채 구간별 전세자금대출 금리를 조회합니다.

- Endpoint: `https://apick.app/mcp/rent-loan-rate-by-segment` (Streamable HTTP)
- Registry: `app.apick/rent-loan-rate-by-segment`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-rent-loan-rate-by-segment https://apick.app/mcp/rent-loan-rate-by-segment \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-rent-loan-rate-by-segment": {
      "url": "https://apick.app/mcp/rent-loan-rate-by-segment",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `rent_loan_rate_by_segment` | 전세자금대출 고객 특성별 금리 | Look up jeonse loan rates by month, credit grade, job, housing type, age, income and debt. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
