# APICK 상권 밀도 확인

**Check business density near an address or coordinate within a radius..**

주소나 좌표 주변 반경의 사업장 밀도를 조회해 경쟁·상권 수준을 예/아니오 봉투로 답합니다. 출점·창업 전 상권 판단에 씁니다. 밀도를 조회했으면 과금됩니다. 사업장이 전혀 없거나 위치를 확인 못 하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/biz-density-check` (Streamable HTTP)
- Registry: `app.apick/biz-density-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-density-check https://apick.app/mcp/biz-density-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-density-check": {
      "url": "https://apick.app/mcp/biz-density-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_density_check` | 상권 밀도 확인 | Check business density near an address or coordinate within a radius. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
