# APICK 부동산종합보고서 접수

**APICK Korean API: land report jobs create.**

Submit a real estate comprehensive report (부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. 법정동코드와 지번으로 토지·건물의 대장 정보를 모은 PDF 보고서 접수를 하고 100P를 예약합니다. 처리(보통 1분 이내) 뒤 kras_report_jobs_status 로 JSON 결과를, kras_report_jobs_pdf 로 PDF 를 받습니다. 지원 지역은 서울·부산·대구·인천·대전·세종·울산·경기·강원·충북·경북·경남·광주(5개 구)입니다. 충남·전북·제주·전남은 준비 뒤 열립니다. 실패하거나 접수 후 24시간 안에 처리되지 않으면 전액 환불됩니다....

- Endpoint: `https://apick.app/mcp/land-report-jobs-create` (Streamable HTTP)
- Registry: `app.apick/land-report-jobs-create`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-land-report-jobs-create https://apick.app/mcp/land-report-jobs-create \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-land-report-jobs-create": {
      "url": "https://apick.app/mcp/land-report-jobs-create",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `kras_report_jobs_create` | 부동산종합보고서 접수 | Submit a real estate comprehensive report ( | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
