# APICK 서식 묶음 ZIP

**Generate up to 10 Korean forms in one call and return a single ZIP with the documents and an....**

서식 여러 건을 한 번에 만들어 ZIP 하나로 받습니다. forms 배열의 각 항목은 form_document 와 같은 입력(form·text·data·format·signature_image·stamp_image)을 쓰며, 성공한 건만 합계 과금하고 실패 사유는 ZIP 안 _index.txt 에 남깁니다.

- Endpoint: `https://apick.app/mcp/form-bundle` (Streamable HTTP)
- Registry: `app.apick/form-bundle`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-form-bundle https://apick.app/mcp/form-bundle \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-form-bundle": {
      "url": "https://apick.app/mcp/form-bundle",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `form_bundle` | 서식 묶음 ZIP | Generate up to 10 Korean forms in one call and return a single ZIP with the documents and an index file. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
