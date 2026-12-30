# APICK 개업·폐업 업체 조회

**Korean businesses opened or closed since a date; already delivered ones are excluded..**

기준일 이후 개업·폐업 업체를 조회합니다. 이미 받은 업체는 제외합니다.

- Endpoint: `https://apick.app/mcp/biz-change-feed` (Streamable HTTP)
- Registry: `app.apick/biz-change-feed`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-change-feed https://apick.app/mcp/biz-change-feed \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-change-feed": {
      "url": "https://apick.app/mcp/biz-change-feed",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_change_feed` | 개업·폐업 업체 조회 | Korean businesses opened or closed since a date; already delivered ones are excluded. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
