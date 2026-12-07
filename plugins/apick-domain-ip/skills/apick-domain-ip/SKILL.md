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

## 주의

- 휴대폰 승인이 필요한 `req_*` 도구는 사용자가 승인을 마친 뒤 `get_*` 도구로 결과를 받습니다.
- 개인정보가 담긴 응답은 필요한 항목만 사용자에게 보여 주고 저장하지 않습니다.
- 연동 가이드: https://apick.app/dev_guide/mcp
