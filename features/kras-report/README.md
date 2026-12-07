# APICK 부동산종합보고서 접수

**Submit a real estate comprehensive report (.**

부동산종합보고서) request for a land/building lot by legal district code (bjd_code) and lot number. 법정동코드와 지번으로 토지·건물의 대장 정보를 모은 PDF 보고서 접수를 하고 100P를 예약합니다. 처리(보통 1분 이내) 뒤 kras_report_jobs_status 로 JSON 결과...

- Endpoint: `https://apick.app/mcp/kras-report` (Streamable HTTP)
- Registry: `app.apick/kras-report`
- Tools: **3**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-kras-report https://apick.app/mcp/kras-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-kras-report": {
      "url": "https://apick.app/mcp/kras-report",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 3개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `kras_report_jobs_create` | 부동산종합보고서 접수 | Submit a real estate comprehensive report ( | action |
| `kras_report_jobs_status` | 부동산종합보고서 결과 조회 | Get the result of a real estate comprehensive report ( | read |
| `kras_report_jobs_pdf` | 부동산종합보고서 PDF 다운로드 | Download the PDF of a completed real estate comprehensive report ( | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
