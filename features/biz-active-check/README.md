# APICK 사업자 정상 영업 확인(예/아니오)

**Check whether a Korean business (by registration number) is currently active rather than....**

사업자등록번호로 지금 정상 영업 중(계속사업자)인지, 휴업·폐업 상태인지 예/아니오로 판정합니다. 거래처 등록·대금 지급·입점 심사 전에 씁니다. 휴업·폐업이어도(answer=아니오) 판정이 정상으로 끝났으므로 과금됩니다. 사업자를 찾지 못했거나 상태를 확인하지 못하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/biz-active-check` (Streamable HTTP)
- Registry: `app.apick/biz-active-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-active-check https://apick.app/mcp/biz-active-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-active-check": {
      "url": "https://apick.app/mcp/biz-active-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_active_check` | 사업자 정상 영업 확인(예/아니오) | Check whether a Korean business (by registration number) is currently active rather than suspended or closed (yes/no). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
