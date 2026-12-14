# APICK 부정당제재 업체 조회

**Check whether a Korean business registration number currently has active debarment sanctions in....**

사업자등록번호로 조회 시점에 유효한 부정당제재 여부를 확인합니다. 만료·해제 이력은 제공하지 않으며, 제재가 없으면 no_active_sanctions 로 정상 응답합니다. 응답은 business_no·checked_at·status·count·sanctions(number·name·agency·start_date·end_date·basis) 입니다.

- Endpoint: `https://apick.app/mcp/debarred-company` (Streamable HTTP)
- Registry: `app.apick/debarred-company`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-debarred-company https://apick.app/mcp/debarred-company \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-debarred-company": {
      "url": "https://apick.app/mcp/debarred-company",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `debarred_company` | 부정당제재 업체 조회 | Check whether a Korean business registration number currently has active debarment sanctions in public procurement, with sanction details. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
