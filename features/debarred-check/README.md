# APICK 부정당 제재 여부 확인(예/아니오)

**Check whether a Korean business (by registration number) is under a public-procurement debarment....**

사업자등록번호로 공공조달 부정당제재 대상인지 예/아니오로 판정하고 제재 건수를 알려 줍니다. 조달·구매 거래처 등록과 입찰 참가 자격 확인에 씁니다. 제재가 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 조회에 실패하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/debarred-check` (Streamable HTTP)
- Registry: `app.apick/debarred-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-debarred-check https://apick.app/mcp/debarred-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-debarred-check": {
      "url": "https://apick.app/mcp/debarred-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `debarred_check` | 부정당 제재 여부 확인(예/아니오) | Check whether a Korean business (by registration number) is under a public-procurement debarment sanction (yes/no). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
