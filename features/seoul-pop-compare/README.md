# APICK 입지 A/B 비교

**Compare living population between two Seoul administrative districts..**

두 서울 행정동의 같은 날짜·시간대 생활인구를 조회해 어느 쪽이 더 많은지 예/아니오 봉투로 답합니다. 후보지 비교와 창업 입지 검토에 씁니다. 두 지역의 생활인구를 비교했으면 과금됩니다. 한쪽이라도 자료가 없으면 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/seoul-pop-compare` (Streamable HTTP)
- Registry: `app.apick/seoul-pop-compare`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-seoul-pop-compare https://apick.app/mcp/seoul-pop-compare \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-seoul-pop-compare": {
      "url": "https://apick.app/mcp/seoul-pop-compare",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `seoul_pop_compare` | 입지 A/B 비교 | Compare living population between two Seoul administrative districts. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
