# APICK 문서 작성 보조

**APICK Korean API: document assist.**

입력 근거에 따른 항목 채우기·선택 문장 수정·서식 추천을 제안받습니다. 성공한 요청당 20P.

- Endpoint: `https://apick.app/mcp/document-assist` (Streamable HTTP)
- Registry: `app.apick/document-assist`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-document-assist https://apick.app/mcp/document-assist \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-document-assist": {
      "url": "https://apick.app/mcp/document-assist",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `document_assist` | 문서 작성 보조 | 입력 근거에 따른 항목 채우기·선택 문장 수정·서식 추천을 제안받습니다. 성공한 요청당 20P. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
