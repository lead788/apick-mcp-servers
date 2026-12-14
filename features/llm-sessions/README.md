# APICK LLM 대화 세션 관리

**Manage server-side LLM conversation sessions (create, list, get, reset, delete) so llm_chat can....**

대화 기록을 서버에 맡기는 세션을 만들고 목록·조회·초기화·삭제합니다. 세션을 만든 뒤 llm_chat 에 session_id 와 새 질문만 보내면 대화가 이어집니다. 세션 관리 자체는 무료입니다. delete 는 되돌릴 수 없습니다.

- Endpoint: `https://apick.app/mcp/llm-sessions` (Streamable HTTP)
- Registry: `app.apick/llm-sessions`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-llm-sessions https://apick.app/mcp/llm-sessions \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-llm-sessions": {
      "url": "https://apick.app/mcp/llm-sessions",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `llm_sessions` | LLM 대화 세션 관리 | Manage server-side LLM conversation sessions (create, list, get, reset, delete) so llm_chat can continue a conversation with only session_id and the new question. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
