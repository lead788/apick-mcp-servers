# apick-mcp-llm-text

**LLM chat, text summarization and Korean text polishing.** — APICK LLM Text

LLM 대화, 텍스트 요약, 문장 다듬기와 사용 가능한 모델 목록.

stdio MCP bridge for the remote server `https://apick.app/mcp/llm-text` (10 tools). Zero dependencies.

## Use

```json
{
  "mcpServers": {
    "apick-llm-text": {
      "command": "npx",
      "args": ["-y", "apick-mcp-llm-text"],
      "env": { "APICK_API_KEY": "<your key>" }
    }
  }
}
```

- Key: https://apick.app (1,000 free points on sign-up; `tools/list` works without a key)
- Remote (no install): `https://apick.app/mcp/llm-text` with `Authorization: Bearer <key>`
- All servers: https://github.com/lead788/apick-mcp-servers
- Guide: https://apick.app/dev_guide/mcp · Privacy: https://apick.app/personal_policy

MIT
