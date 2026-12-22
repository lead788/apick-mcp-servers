# APICK 상권 월매출 추정

**Estimate average monthly sales for a Seoul alley commercial district from quarterly estimated....**

서울시 골목상권 분기 추정매출로 상권 전체·점포 수 기준 월평균 매출을 추정해 예/아니오 봉투로 답합니다. 출점·임대료 협상 전 상권 규모를 가늠할 때 씁니다. 서울시 추정 모델의 추정치이며 실제 매출이 아닙니다. 분기 추정매출을 읽어 월평균으로 추정했으면(예) 과금됩니다. 해당 분기 자료가 없으면 과금되지 않습니다. 추정치는 서울시 모델 산출물이며 개별 점포의 실제 결제 매출과 차이가 있을 수 있으니 참고용으로 확인하세요.

- Endpoint: `https://apick.app/mcp/biz-monthly-sales-estimate` (Streamable HTTP)
- Registry: `app.apick/biz-monthly-sales-estimate`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-monthly-sales-estimate https://apick.app/mcp/biz-monthly-sales-estimate \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-monthly-sales-estimate": {
      "url": "https://apick.app/mcp/biz-monthly-sales-estimate",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_monthly_sales_estimate` | 상권 월매출 추정 | Estimate average monthly sales for a Seoul alley commercial district from quarterly estimated sales data. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
