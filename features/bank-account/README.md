# APICK Bank Account

**Korean bank account holder name check, 1-won transfer verification and bank codes.**

계좌 예금주 실명 조회, 1원 인증, 은행 코드 조회.

- Endpoint: `https://apick.app/mcp/bank-account` (Streamable HTTP)
- Registry: `app.apick/bank-account`
- Tools: **4**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-bank-account https://apick.app/mcp/bank-account \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-bank-account": {
      "url": "https://apick.app/mcp/bank-account",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 4개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `account_realname` | 계좌 예금주 실명 조회 | Look up the account holder name of a Korean bank account. | read |
| `account_holder_match` | 계좌 예금주 일치 확인 | Check whether a given name matches the account holder name returned by Korean bank real-name verification. | read |
| `transfer_1won` | 1원 인증 | Send a 1 KRW verification deposit to a Korean bank account and return the 4-character verification code printed on the transaction. | action |
| `bank_code` | 은행코드 조회 | List Korean bank codes and names. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
