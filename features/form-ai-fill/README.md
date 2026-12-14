# APICK 서식 AI 채우기

**Read a plain-language description of a situation and fill the fields of one Korean form....**

상황을 문장으로 적으면 서식 항목에 맞는 값을 골라 채우고, 경위·사유 같은 서술 항목은 적은 사실만으로 문장을 다듬어 돌려줍니다. 글에 없는 이름·번호·금액·날짜는 만들지 않고 빈칸으로 남깁니다. 결과 values 를 form_document 의 data 로 넘기면 문서가 만들어집니다. 요청당 20P, 처리하지 못하면 차감하지 않습니다.

- Endpoint: `https://apick.app/mcp/form-ai-fill` (Streamable HTTP)
- Registry: `app.apick/form-ai-fill`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-form-ai-fill https://apick.app/mcp/form-ai-fill \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-form-ai-fill": {
      "url": "https://apick.app/mcp/form-ai-fill",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `form_ai_fill` | 서식 AI 채우기 | Read a plain-language description of a situation and fill the fields of one Korean form document, returning the values only (no file). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
