# APICK 계좌 예금주 일치 확인

**Check whether a given name matches the account holder name returned by Korean bank real-name....**

은행 코드·계좌번호로 예금주 실명을 조회해 입력한 이름과 같은지 예/아니오로 판정합니다. 정산·대금 지급 전에 수취인 계좌가 맞는지 확인할 때 씁니다. 예금주명·계좌번호는 돌려주지 않습니다. 예금주가 달라도(아니오) 실명확인이 정상으로 끝났으므로 과금됩니다. 은행을 찾지 못했거나 실명확인에 실패하면 판정하지 않고 과금되지 않습니다. 응답에는 예금주명·계좌번호를 싣지 않고 일치 여부만 싣습니다.

- Endpoint: `https://apick.app/mcp/account-holder-match` (Streamable HTTP)
- Registry: `app.apick/account-holder-match`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-account-holder-match https://apick.app/mcp/account-holder-match \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-account-holder-match": {
      "url": "https://apick.app/mcp/account-holder-match",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `account_holder_match` | 계좌 예금주 일치 확인 | Check whether a given name matches the account holder name returned by Korean bank real-name verification. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
