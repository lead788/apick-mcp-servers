# APICK Domain and IP

**DNS lookup, WHOIS, IP geolocation, IP reputation, IP risk and reverse IP.**

도메인 DNS·WHOIS, IP 위치·평판·위험도(Tor·VPN 여부), 역방향 IP·IP 이력.

- Endpoint: `https://apick.app/mcp/domain-ip` (Streamable HTTP)
- Registry: `app.apick/domain-ip`
- Tools: **32**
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

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 32개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `nslookup` | 도메인으로 IP 조회 | Resolve a domain name to its currently registered IP addresses (DNS lookup). | read |
| `reverse_ip` | IP로 도메인 조회 | Reverse IP lookup: list domains that have been hosted on a given IP address. | read |
| `location` | 도메인/IP 위치 조회 | Look up the geographic location of a domain or IP address. | read |
| `ip_intel` | IP 평판 조회 | Summarize IP reputation: country, ISP, ASN, and Tor/VPN/proxy/hosting signals. IP | read |
| `ip_history` | IP 변경 이력 조회 | Look up the historical IP address changes of a domain. | read |
| `whois` | WHOIS 조회 | WHOIS lookup for a domain or IP address, returning registration and ownership information. | read |
| `ip_geo_basic` | IP 위치 기본 조회 | Basic IP geolocation (country, region, city, coordinates, timezone). IP | read |
| `ip_geo_detail` | IP 위치·네트워크 상세 조회 | Detailed IP geolocation and network intelligence (ASN, ISP, organization, privacy flags). IP | read |
| `ip_asn` | IP ASN 조회 | Look up the autonomous system number (ASN) and network of an IP address. IP | read |
| `ip_isp` | IP ISP 조회 | Look up the ISP, organization and connection type of an IP address. IP | read |
| `ip_domain` | IP 도메인 조회 | Look up the domain, organization and ASN associated with an IP address. IP | read |
| `ip_connection_type` | IP 연결 유형 조회 | Look up the connection type, user type and mobile network of an IP address. IP | read |
| `ip_network` | IP 네트워크 대역 조회 | Look up the CIDR network range, ASN and ISP of an IP address. IP | read |
| `ip_geo_confidence` | IP 위치 정확도 조회 | Look up IP geolocation accuracy radius and confidence grades. IP | read |
| `ip_eu_check` | IP EU 국가 여부 조회 | Check whether an IP address is located in a European Union member country. IP | read |
| `ip_company` | IP 기업·조직 정보 조회 | Look up the company, organization, domain and ASN behind an IP address. IP | read |
| `ip_vpn_check` | IP VPN 여부 판정 | Check whether an IP address is an anonymous VPN, with confidence and evidence. IP | read |
| `ip_proxy_check` | IP 프록시 여부 판정 | Check whether an IP address is a public or residential proxy, with confidence and evidence. IP | read |
| `ip_hosting_check` | IP 호스팅 여부 판정 | Check whether an IP address belongs to a hosting or data center network. IP | read |
| `ip_tor_check` | IP Tor 출구 여부 판정 | Check whether an IP address is a Tor exit node using the official exit list and traits. IP | read |
| `ip_anonymous` | IP 익명 네트워크 종합 판정 | Comprehensive check for VPN, proxy, Tor, hosting and anonymous relay signals. IP | read |
| `ip_risk_score` | IP 위험도 점수 | Compute an IP risk score (0-100) with level, factors and recommended action. IP | read |
| `ip_region_policy` | IP 지역 정책 판정 | Evaluate whether an IP address satisfies a country/subdivision allow-list policy. IP | read |
| `ip_bot_likelihood` | IP 봇 가능성 점수 | Score how likely an IP address is automated or bot traffic, with factors. IP | read |
| `ip_geo_batch` | IP 위치·위험 일괄 조회 | Bulk IP geolocation and risk summary for up to 1,000 IP addresses. IP | read |
| `threat_ip_check` | IP 위협 이력 조회 | Check whether an IP address is or was listed as an attack source, botnet command server or anonymity network exit, with a risk score. IP | read |
| `threat_wallet_check` | 가상자산 지갑 위협 이력 조회 | Check whether a crypto wallet address is sanctioned, linked to ransomware payments, reported for scams, or frozen by a stablecoin issuer. | read |
| `threat_phone_check` | 해외 발신번호 신고 이력 조회 | Check whether a North American phone number has been repeatedly reported for unwanted calls. | read |
| `threat_ip_list` | 악성 해킹 IP 목록 조회 | List malicious IP addresses seen in hacking and attack attempts, with pagination (40 points per 100 items). | read |
| `ip_threat` | IP 위협·악성 행위 조회 | Check whether an IP has malicious-behaviour records: listed, score 0-99, behaviour codes/labels only (behaviour codes and scores only). IP | read |
| `ip_threat_bulk` | IP 대량 위협 조회 | Bulk-check many IPs at once (up to 1,000, deduplicated): listed/score/behaviour per IP. IP | read |
| `ip_threat_feed` | IP 위협 피드 | Download the malicious-IP feed (full snapshot or delta since a version) for firewall sync. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
