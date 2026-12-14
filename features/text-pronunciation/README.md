# APICK 한글 표기 정규화

**APICK Korean API: text pronunciation.**

Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5마리 → 다섯 마리, 400km → 사백 킬로미터). 숫자·단위·기호·영문이 섞인 한국어 문장을 음성 합성기가 정확히 읽을 수 있는 한글 문장으로 바꿉니다. TTS 원고 전처리에 씁니다.

- Endpoint: `https://apick.app/mcp/text-pronunciation` (Streamable HTTP)
- Registry: `app.apick/text-pronunciation`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-text-pronunciation https://apick.app/mcp/text-pronunciation \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-text-pronunciation": {
      "url": "https://apick.app/mcp/text-pronunciation",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `text_pronunciation` | 한글 표기 정규화 | Rewrite Korean text that mixes digits, units, symbols and English into plain Hangul a speech synthesizer reads correctly (e.g. 5 | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
