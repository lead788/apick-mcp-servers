# APICK 악성 해킹 IP 목록 조회

**List malicious IP addresses seen in hacking and attack attempts, with pagination (40 points per....**

해킹·공격 시도가 확인된 악성 IP 목록을 페이지 단위로 조회합니다(100건당 40포인트).

- Endpoint: `https://apick.app/mcp/threat-ip-list` (Streamable HTTP)
- Registry: `app.apick/threat-ip-list`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-threat-ip-list https://apick.app/mcp/threat-ip-list \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-threat-ip-list": {
      "url": "https://apick.app/mcp/threat-ip-list",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `threat_ip_list` | 악성 해킹 IP 목록 조회 | List malicious IP addresses seen in hacking and attack attempts, with pagination (40 points per 100 items). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
