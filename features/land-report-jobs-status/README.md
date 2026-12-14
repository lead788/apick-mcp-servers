# APICK 부동산종합보고서 결과 조회

**APICK Korean API: land report jobs status.**

Get the result of a real estate comprehensive report (부동산종합보고서) job. 접수 응답의 job_id 로 상태·JSON 결과를 조회합니다. waiting·processing 이면 HTTP 202 와 estimate_seconds 를 돌려주고, completed 면 result(무손실 JSON)와 pdf_available 을 돌려줍니다. failed 면 오류와 사유가 오며 접수 때 예약한 포인트는 환불됩니다.

- Endpoint: `https://apick.app/mcp/land-report-jobs-status` (Streamable HTTP)
- Registry: `app.apick/land-report-jobs-status`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-land-report-jobs-status https://apick.app/mcp/land-report-jobs-status \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-land-report-jobs-status": {
      "url": "https://apick.app/mcp/land-report-jobs-status",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `kras_report_jobs_status` | 부동산종합보고서 결과 조회 | Get the result of a real estate comprehensive report ( | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
