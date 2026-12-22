# APICK 상권 A/B 비교

**Compare registered business counts of two areas at the same radius and judge whether A has more....**

두 주소(또는 좌표)와 반경을 넣으면 같은 반경 기준으로 두 상권의 사업장 수와 최근 1년 폐업 수를 비교해 A가 더 많은지 예/아니오로 판정합니다. 창업 후보지 비교에 씁니다. 두 상권 집계를 모두 읽었으면 과금됩니다. 한쪽이라도 조회하지 못하면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/biz-area-compare` (Streamable HTTP)
- Registry: `app.apick/biz-area-compare`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-biz-area-compare https://apick.app/mcp/biz-area-compare \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-biz-area-compare": {
      "url": "https://apick.app/mcp/biz-area-compare",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `biz_area_compare` | 상권 A/B 비교 | Compare registered business counts of two areas at the same radius and judge whether A has more than B. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
