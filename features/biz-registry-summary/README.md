# APICK 법인등기 요약

**Summarize an already-issued Korean corporate registry document (name, head office, capital,....**

이미 발급받은 법인 등기부(job_id)로 상호·본점·자본금·회사성립연월일·임원 수를 요약해 드립니다. 거래처 등록·입점 심사·여신 심사에서 법인 기본정보를 확인할 때 씁니다. 등기부를 다시 발급하지 않습니다. 임원 주민등록번호·주소는 돌려주지 않습니다. 이미 발급받은 등기부를 다시 쓰므로 등기부 발급 비용은 따로 들지 않고 요약 1건만 과금됩니다. 요약할 항목을 읽지 못하면 판정하지 않고 과금되지 않습니다. 응답에는 임원 주민등록번호·주소를 싣지 않습니다(직위·성명·인원수만 싣습니다).

- Endpoint: `https://apick.app/mcp/biz-registry-summary` (Streamable HTTP)
- Registry: `app.apick/biz-registry-summary`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-registry-summary https://apick.app/mcp/biz-registry-summary \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-registry-summary": {
      "url": "https://apick.app/mcp/biz-registry-summary",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_registry_summary` | 법인등기 요약 | Summarize an already-issued Korean corporate registry document (name, head office, capital, officer count) without re-issuing it. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
