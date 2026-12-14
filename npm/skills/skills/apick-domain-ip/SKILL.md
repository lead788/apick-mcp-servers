---
name: apick-domain-ip
description: "도메인 DNS·WHOIS, IP 위치·평판(Tor·VPN 여부), 역방향 IP·IP 이력. Use when the user asks for: WHOIS, DNS조회, IP위치, IP평판, 역방향IP. (APICK MCP: DNS lookup, WHOIS, IP geolocation, IP reputation and reverse IP)"
---

# APICK Domain and IP

도메인 DNS·WHOIS, IP 위치·평판(Tor·VPN 여부), 역방향 IP·IP 이력.

## 사용 방법

1. 에이픽 인증키를 환경변수 `APICK_API_KEY` 로 준비합니다(발급: https://apick.app, 가입 시 1,000포인트 무료). 키를 대화·코드·로그에 쓰지 않습니다.
2. MCP 서버를 연결합니다.

```bash
claude mcp add --transport http apick-domain-ip https://apick.app/mcp/domain-ip \
  --header "Authorization: Bearer $APICK_API_KEY"
```

3. 사용자의 요청에 맞는 도구를 고릅니다: `nslookup`, `reverse_ip`, `location`, `ip_intel`, `ip_history`, `whois`.
4. 도구 입력은 `tools/list` 의 스키마를 따릅니다. 필수 값이 없으면 사용자에게 먼저 물어봅니다.
5. 응답이 실패하면 `error_code` 와 안내 문구를 그대로 전달하고, 같은 호출을 반복하지 않습니다(실패 요청은 차감되지 않습니다).

## 도구 목록

- `nslookup` — 도메인으로 IP 조회
- `reverse_ip` — IP로 도메인 조회
- `location` — 도메인/IP 위치 조회
- `ip_intel` — IP 평판 조회
- `ip_history` — IP 변경 이력 조회
- `whois` — WHOIS 조회

## 입력과 호출 예시

### `nslookup` — 도메인으로 IP 조회

Resolve a domain name to its currently registered IP addresses (DNS lookup). 도메인에 현재 등록된 IP 주소 목록을 조회합니다. 도메인 형식이 아닌 값은 오류로 응답합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `domain` | string | 필수 | 검색할 도메인 (예: apick.app) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/nslookup \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"domain":"<domain>"}'
```

### `reverse_ip` — IP로 도메인 조회

Reverse IP lookup: list domains that have been hosted on a given IP address. 특정 IP에 등록된 도메인 이력 정보를 조회합니다. IP 주소 형식만 허용됩니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `ip` | string | 필수 | 검색할 IP 주소 (예: 168.126.63.1) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/reverse_ip \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"ip":"<ip>"}'
```

### `location` — 도메인/IP 위치 조회

Look up the geographic location of a domain or IP address. 도메인 또는 IP의 위치(지리 정보)를 조회합니다. 도메인을 입력하면 해당 도메인의 IP를 찾아 위치를 반환합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 검색할 도메인 또는 IP (예: apick.app) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/location \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>"}'
```

### `ip_intel` — IP 평판 조회

Summarize IP reputation: country, ISP, ASN, and Tor/VPN/proxy/hosting signals. IP 하나로 국가·ISP·ASN 과 Tor·VPN·프록시·호스팅 사용 여부를 판정합니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `ip` | string | 필수 | 조회할 IP 주소 (예: 8.8.8.8) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/ip_intel \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"ip":"<ip>"}'
```

### `ip_history` — IP 변경 이력 조회

Look up the historical IP address changes of a domain. 도메인에 대한 IP 주소 변경 이력 정보를 조회합니다. 최상위 도메인 기준으로 조회되며 하위 도메인은 추적되지 않습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `domain` | string | 필수 | 검색할 도메인 (예: apick.app) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/ip_history \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"domain":"<domain>"}'
```

### `whois` — WHOIS 조회

WHOIS lookup for a domain or IP address, returning registration and ownership information. 특정 도메인 또는 IP의 WHOIS(등록·소유) 정보를 조회합니다. .kr/.한국 도메인, 국내 IP, AS번호(예: AS9318)도 조회할 수 있습니다.

| 이름 | 형식 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 검색할 도메인 또는 IP (예: apick.app) |

REST 로 직접 호출(MCP 없이):

```bash
curl -X POST https://apick.app/rest/whois \
  -H "Authorization: Bearer $APICK_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"address":"<address>"}'
```

응답은 `{ "data": { ... }, "api": { "success": true, "cost": <차감 포인트> } }` 모양입니다. 실패하면 `data.error_code` 와 `data.error` 를 봅니다.

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
