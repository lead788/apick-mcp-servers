# APICK 전세가율 확인

**Calculate jeonse-to-sale price ratios for an area from rent and trade transactions..**

같은 동의 전세 보증금과 매매가를 맞춰 단지별 전세가율과 중앙값을 예/아니오 봉투로 돌려줍니다. 전세 보증금 적정성·깡통전세 위험 판단의 참고 자료로 씁니다. 전세와 매매를 모두 조회해 전세가율을 계산했으면 과금됩니다. 맞는 단지가 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/jeonse-ratio-check` (Streamable HTTP)
- Registry: `app.apick/jeonse-ratio-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-jeonse-ratio-check https://apick.app/mcp/jeonse-ratio-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-jeonse-ratio-check": {
      "url": "https://apick.app/mcp/jeonse-ratio-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `jeonse_ratio_check` | 전세가율 확인 | Calculate jeonse-to-sale price ratios for an area from rent and trade transactions. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
