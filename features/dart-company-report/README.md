# APICK 기업 종합 리포트

**Build a Korean company due-diligence report: profile, recent 90-day disclosures, multi-year....**

기업 개황, 최근 90일 공시, 재무 추이, 주주·임원·자사주를 한 번에 조회해 위험 신호·확인 항목·근거 자료로 정리합니다. 재무·지배구조 조회가 실패하면 warnings 와 함께 부분 결과를 돌려주며, 조회 시점 공시 기재 기준 참고 자료입니다.

- Endpoint: `https://apick.app/mcp/dart-company-report` (Streamable HTTP)
- Registry: `app.apick/dart-company-report`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-dart-company-report https://apick.app/mcp/dart-company-report \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-dart-company-report": {
      "url": "https://apick.app/mcp/dart-company-report",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `dart_company_report` | 기업 종합 리포트 | Build a Korean company due-diligence report: profile, recent 90-day disclosures, multi-year financial trend, ownership and governance, risk signals, checklist and supporting references. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
