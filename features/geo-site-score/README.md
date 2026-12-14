# APICK 입지 종합 점수

**Score an address or coordinate for site selection by combining daily-infrastructure....**

후보지 여러 곳을 같은 기준으로 비교할 때 씁니다.

- Endpoint: `https://apick.app/mcp/geo-site-score` (Streamable HTTP)
- Registry: `app.apick/geo-site-score`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-geo-site-score https://apick.app/mcp/geo-site-score \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-geo-site-score": {
      "url": "https://apick.app/mcp/geo-site-score",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `geo_site_score` | 입지 종합 점수 | Score an address or coordinate for site selection by combining daily-infrastructure accessibility, category diversity and address confidence into a 0-100 score with components and grade. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
