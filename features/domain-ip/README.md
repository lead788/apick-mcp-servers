# APICK Domain and IP

**DNS lookup, WHOIS, IP geolocation, IP reputation and reverse IP.**

도메인 DNS·WHOIS, IP 위치·평판(Tor·VPN 여부), 역방향 IP·IP 이력.

- Endpoint: `https://apick.app/mcp/domain-ip` (Streamable HTTP)
- Registry: `app.apick/domain-ip`
- Tools: **6**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-domain-ip https://apick.app/mcp/domain-ip \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-domain-ip": {
      "url": "https://apick.app/mcp/domain-ip",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 6개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `nslookup` | 도메인으로 IP 조회 | Resolve a domain name to its currently registered IP addresses (DNS lookup). | read |
| `reverse_ip` | IP로 도메인 조회 | Reverse IP lookup: list domains that have been hosted on a given IP address. | read |
| `location` | 도메인/IP 위치 조회 | Look up the geographic location of a domain or IP address. | read |
| `ip_intel` | IP 평판 조회 | Summarize IP reputation: country, ISP, ASN, and Tor/VPN/proxy/hosting signals. IP | read |
| `ip_history` | IP 변경 이력 조회 | Look up the historical IP address changes of a domain. | read |
| `whois` | WHOIS 조회 | WHOIS lookup for a domain or IP address, returning registration and ownership information. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
