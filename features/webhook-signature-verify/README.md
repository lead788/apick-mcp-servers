# APICK 웹훅 서명 확인

**Verify a webhook HMAC-SHA256 signature against a secret, timestamp and body..**

비밀값·타임스탬프·본문을 받아 웹훅 서명이 맞는지 예/아니오로 검증합니다. 웹훅 수신 서버 개발·장애 점검에 씁니다. 비밀값은 응답에 남기지 않습니다. 서명을 계산해 대조했으면 과금됩니다. 비밀값·서명이 없으면 판정하지 않고 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/webhook-signature-verify` (Streamable HTTP)
- Registry: `app.apick/webhook-signature-verify`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-webhook-signature-verify https://apick.app/mcp/webhook-signature-verify \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-webhook-signature-verify": {
      "url": "https://apick.app/mcp/webhook-signature-verify",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `webhook_signature_verify` | 웹훅 서명 확인 | Verify a webhook HMAC-SHA256 signature against a secret, timestamp and body. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
