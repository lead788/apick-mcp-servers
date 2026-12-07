# APICK Customs Code

**Personal customs clearance code request and result lookup.**

개인통관고유부호 조회를 휴대폰 승인 방식으로 접수하고 결과를 받습니다.

- Endpoint: `https://apick.app/mcp/customs-code` (Streamable HTTP)
- Registry: `app.apick/customs-code`
- Tools: **2**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-customs-code https://apick.app/mcp/customs-code \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-customs-code": {
      "url": "https://apick.app/mcp/customs-code",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 2개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `req_pccc` | 개인통관고유부호 인증 요청 | Request simple authentication (KakaoTalk, Toss, PASS, etc.) to retrieve a Korean Personal Customs Clearance Code (PCCC). | action |
| `get_pccc` | 개인통관고유부호 조회 | Retrieve a Korean Personal Customs Clearance Code (PCCC) by transaction ID. req_pccc | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
