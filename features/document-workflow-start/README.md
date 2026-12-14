# APICK 대화 문서 작성 시작

**APICK Korean API: document workflow start.**

최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. 작업 ID로 결과를 조회합니다. 견적 승인 후 작성 20P · 첨부 대조 파일당 20P.

- Endpoint: `https://apick.app/mcp/document-workflow-start` (Streamable HTTP)
- Registry: `app.apick/document-workflow-start`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-document-workflow-start https://apick.app/mcp/document-workflow-start \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-document-workflow-start": {
      "url": "https://apick.app/mcp/document-workflow-start",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `document_workflow_start` | 대화 문서 작성 시작 | 최대 포인트 한도 내에서 문서 분석 작업을 접수합니다. 작업 ID로 결과를 조회합니다. 견적 승인 후 작성 20P · 첨부 대조 파일당 20P. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
