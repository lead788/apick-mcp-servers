# APICK 서식 목록

**List the Korean form documents that form_document can generate, with category, purpose, field....**

서식 자동작성에서 만들 수 있는 200종 서식의 키·이름·분류·필드 수와 제공 상태(status: 서비스·준비중, available)를 돌려줍니다. available=false 인 준비중 서식은 form_document 가 FORM_PREPARING 으로 거절하고(무과금), form_bundle 은 ZIP 의 _index.txt 에 실패로 적습니다. 문서를 만들기 전에 form 키를 고를 때 씁니다. category 로 분류를, keyword 로 이름·용도를 좁힐 수 있습니다.

- Endpoint: `https://apick.app/mcp/form-list` (Streamable HTTP)
- Registry: `app.apick/form-list`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-form-list https://apick.app/mcp/form-list \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-form-list": {
      "url": "https://apick.app/mcp/form-list",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `form_list` | 서식 목록 | List the Korean form documents that form_document can generate, with category, purpose, field counts, and availability status (free, no charge). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
