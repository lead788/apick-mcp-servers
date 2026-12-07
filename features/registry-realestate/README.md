# APICK 부동산 등기 열람·발급

**View and issue a real estate registry certificate in one call.**

검색 결과의 대상을 지정하면 결제와 PDF 확보를 같은 호출에서 끝내고 PDF 를 돌려줍니다. 주소(query)로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급하므로(같은 주소에 건물이 여러 개여도 맨 위), 특정 건물·호실은 pin(부동산고유번호) 접수를 권장합니다. 최대 180초까지 걸릴 수 있습니다. 열람(view) 1300P,...

- Endpoint: `https://apick.app/mcp/registry-realestate` (Streamable HTTP)
- Registry: `app.apick/registry-realestate`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-realestate https://apick.app/mcp/registry-realestate \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-realestate": {
      "url": "https://apick.app/mcp/registry-realestate",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_realestate_jobs_create` | 부동산 등기 열람·발급 | View and issue a real estate registry certificate in one call. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
