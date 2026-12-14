# APICK 정부 지원사업 공고

**APICK Korean API: subsidy program.**

기업마당 공개 피드에서 지원사업 공고를 검색해 제목·기관·기간·링크를 돌려줍니다. 지원사업, 정부, 컨설팅.

- Endpoint: `https://apick.app/mcp/subsidy-program` (Streamable HTTP)
- Registry: `app.apick/subsidy-program`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-subsidy-program https://apick.app/mcp/subsidy-program \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-subsidy-program": {
      "url": "https://apick.app/mcp/subsidy-program",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `subsidy_program` | 정부 지원사업 공고 | 기업마당 공개 피드에서 지원사업 공고를 검색해 제목·기관·기간·링크를 돌려줍니다. 지원사업, 정부, 컨설팅. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
