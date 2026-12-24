# APICK 가상자산 지갑 위협 이력 조회

**Check whether a crypto wallet address is sanctioned, linked to ransomware payments, reported for....**

가상자산 지갑 주소가 제재 대상인지, 랜섬웨어 수취나 사기 신고 이력이 있는지, 스테이블코인 발행사가 동결했는지 확인합니다.

- Endpoint: `https://apick.app/mcp/threat-wallet-check` (Streamable HTTP)
- Registry: `app.apick/threat-wallet-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-threat-wallet-check https://apick.app/mcp/threat-wallet-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-threat-wallet-check": {
      "url": "https://apick.app/mcp/threat-wallet-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `threat_wallet_check` | 가상자산 지갑 위협 이력 조회 | Check whether a crypto wallet address is sanctioned, linked to ransomware payments, reported for scams, or frozen by a stablecoin issuer. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
