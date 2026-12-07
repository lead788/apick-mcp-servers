# APICK Real Estate Report

**Comprehensive Korean real estate report generation as PDF.**

필지 단위 부동산종합보고서를 작업으로 접수하고 상태 확인·PDF 로 받습니다.

- Endpoint: `https://apick.app/mcp/real-estate-report` (Streamable HTTP)
- Registry: `app.apick/real-estate-report`
- Tools: **3**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-real-estate-report https://apick.app/mcp/real-estate-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-real-estate-report": {
      "url": "https://apick.app/mcp/real-estate-report",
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
