# APICK 등기부등본 PDF 분석

**Extract structured JSON from a Korean real estate or corporate registry certificate PDF..**

부동산·법인 등기부등본 PDF의 기재 사항을 항목별 JSON으로 돌려줍니다. 스캔본은 지원하지 않으며 실패는 과금하지 않습니다.

- Endpoint: `https://apick.app/mcp/registry-pdf-parse` (Streamable HTTP)
- Registry: `app.apick/registry-pdf-parse`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-pdf-parse https://apick.app/mcp/registry-pdf-parse \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-pdf-parse": {
      "url": "https://apick.app/mcp/registry-pdf-parse",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_pdf_parse` | 등기부등본 PDF 분석 | Extract structured JSON from a Korean real estate or corporate registry certificate PDF. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
