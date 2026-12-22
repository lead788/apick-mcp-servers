# APICK 부동산 등기 열람 + AI 권리분석

**APICK Korean API: registry realestate ai.**

View a Korean real estate registry and analyze its rights in two steps. 1단계: pin(부동산고유번호) 또는 query(주소)로 호출하면 등기 열람과 분석을 접수하고 전액 1450P 를 결제한 뒤 job_id 를 돌려줍니다. 2단계: 같은 Tool 에 job_id 를 넣어 다시 호출하면 열람이 끝난 등기부의 AI 분석 결과를 돌려줍니다(1회 무료, 2회부터 회당 30P). 아직 열람 중이면 무과금으로 준비 중을 알려주니 잠시 뒤 다시 호출하세요. 열람 과금이 크므로 사용자 확인 후 호출하세요.

- Endpoint: `https://apick.app/mcp/registry-realestate-ai` (Streamable HTTP)
- Registry: `app.apick/registry-realestate-ai`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-realestate-ai https://apick.app/mcp/registry-realestate-ai \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-realestate-ai": {
      "url": "https://apick.app/mcp/registry-realestate-ai",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_realestate_ai` | 부동산 등기 열람 + AI 권리분석 | View a Korean real estate registry and analyze its rights in two steps. 1 | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
