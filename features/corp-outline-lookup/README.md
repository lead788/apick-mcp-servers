# APICK 기업 개황 조회

**Look up Korean corporation outline information by name, business number, or corporation number..**

법인명·사업자번호·법인번호 중 하나로 금융위원회 기업기본정보를 조회합니다. 입력이 없거나 조회에 실패하면 과금되지 않습니다. 기업기본정보는 공개 자료이며 실제 등기와 차이가 있을 수 있습니다. 조회에 실패하면 포인트가 차감되지 않습니다.

- Endpoint: `https://apick.app/mcp/corp-outline-lookup` (Streamable HTTP)
- Registry: `app.apick/corp-outline-lookup`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-corp-outline-lookup https://apick.app/mcp/corp-outline-lookup \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-corp-outline-lookup": {
      "url": "https://apick.app/mcp/corp-outline-lookup",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `corp_outline_lookup` | 기업 개황 조회 | Look up Korean corporation outline information by name, business number, or corporation number. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
