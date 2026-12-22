# APICK 등기부등본 AI 권리분석

**Analyze a Korean real estate registry certificate for auction rights..**

등기부등본 원문(text)·PDF(base64)·등기 열람 작업 ID(job_id) 중 하나를 주면 말소기준권리, 인수·소멸 권리, 대항력 있는 임차인, 배당 예상을 정리합니다. 여러 등기부(최대 4)와 매각물건명세서(1)는 documents 로 함께 보내 종합 분석합니다. auction_lookup 을 켜면 법원 경매 진행 정보를 결합하고, 결과가 갈릴 수 있는 가정(보증기관 승계분 최우선변제, 신청채권자 청구액 기준)은 반대 가정의 배당표를 alternatives 로 함께 돌려줍니다. 분석이 성공했을 때만 150P(결합 성공 시 190P)가 차감됩니다.

- Endpoint: `https://apick.app/mcp/registry-ai-analysis` (Streamable HTTP)
- Registry: `app.apick/registry-ai-analysis`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-registry-ai-analysis https://apick.app/mcp/registry-ai-analysis \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-registry-ai-analysis": {
      "url": "https://apick.app/mcp/registry-ai-analysis",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `registry_ai_analysis` | 등기부등본 AI 권리분석 | Analyze a Korean real estate registry certificate for auction rights. | action |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
