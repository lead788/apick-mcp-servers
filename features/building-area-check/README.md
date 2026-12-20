# APICK 건물 전유면적 확인(기준 면적 이상 여부)

**Check from the Korean building register whether a building or unit's exclusive area meets a....**

건축물대장 전유공용면적에서 전유면적·공용면적을 합산해 ㎡와 평으로 알려 주고, 기준 면적(기본 60㎡, min_area 로 변경) 이상인지 예/아니오로 판정합니다. 기준 면적 미만이어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 전유공용면적 행이 없거나 면적이 비어 있으면 판정하지 않고 과금되지 않습니다.

- Endpoint: `https://apick.app/mcp/building-area-check` (Streamable HTTP)
- Registry: `app.apick/building-area-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-building-area-check https://apick.app/mcp/building-area-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-building-area-check": {
      "url": "https://apick.app/mcp/building-area-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `building_area_check` | 건물 전유면적 확인(기준 면적 이상 여부) | Check from the Korean building register whether a building or unit's exclusive area meets a threshold (default 60 square meters). | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
