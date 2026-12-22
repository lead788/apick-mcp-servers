# APICK LLM Text

**LLM chat, text summarization and Korean text polishing.**

LLM 대화, 텍스트 요약, 문장 다듬기와 사용 가능한 모델 목록.

- Endpoint: `https://apick.app/mcp/llm-text` (Streamable HTTP)
- Registry: `app.apick/llm-text`
- Tools: **10**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-llm-text https://apick.app/mcp/llm-text \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-llm-text": {
      "url": "https://apick.app/mcp/llm-text",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 10개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `llm_models` | LLM 모델 카탈로그 | List available text-generation LLM models with per-token pricing and max context. | read |
| `llm_chat` | LLM 채팅 | Send a chat request to a selected LLM model and receive the assistant reply. | read |
| `llm_sessions` | LLM 대화 세션 관리 | Manage server-side LLM conversation sessions (create, list, get, reset, delete) so llm_chat can continue a conversation with only session_id and the new question. | action |
| `text_summary` | 텍스트 요약 AI | Summarize a long text (up to 100,000 characters) into a concise Korean summary. | read |
| `text_polish` | 텍스트 다듬기 AI | Polish a text (up to 100,000 characters) by fixing grammar, spelling, and awkward phrasing. | read |
| `text_pronunciation` | 한글 표기 정규화 | Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5 | read |
| `doc_schema_extract` | 문서 스키마 값 추출 | Extract specified fields from document text as JSON. | read |
| `contract_clause_extract` | 계약 핵심 조항 추출 | Extract key contract clauses with quotes and summaries from contract text. | read |
| `text_translate` | 텍스트 번역 | Translate text between Korean, English, Japanese, Chinese, and Vietnamese. | read |
| `text_embedding` | 텍스트 임베딩 벡터 | Create embedding vectors for up to 32 texts for search and similarity. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
