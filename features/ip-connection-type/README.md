# APICK IP 연결 유형 조회

**APICK Korean API: ip connection type.**

Look up the connection type, user type and mobile network of an IP address. IP 회선의 연결 유형(이동통신·케이블·기업 회선 등)과 사용자 유형·모바일 국가 코드를 조회합니다.

- Endpoint: `https://apick.app/mcp/ip-connection-type` (Streamable HTTP)
- Registry: `app.apick/ip-connection-type`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-ip-connection-type https://apick.app/mcp/ip-connection-type \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-ip-connection-type": {
      "url": "https://apick.app/mcp/ip-connection-type",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `ip_connection_type` | IP 연결 유형 조회 | Look up the connection type, user type and mobile network of an IP address. IP | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
