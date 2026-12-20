# APICK 건물 주차·승강기 확인

**Check from the Korean building register whether a building has both parking and elevators..**

건축물대장 표제부의 주차 대수(옥내·옥외 자주식/기계식)와 승강기 대수(승용·비상용)로 주차장·승강기 유무를 예/아니오로 판정합니다. 전세·매매 전 생활 편의 시설 확인에 씁니다. 주차장이나 승강기가 없어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 대장에 주차·승강기 대수가 모두 비어 있거나 대장을 찾지 못하면 과금되지 않습니다. 동마다 결과가 다르면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다.

- Endpoint: `https://apick.app/mcp/building-parking-elevator-check` (Streamable HTTP)
- Registry: `app.apick/building-parking-elevator-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-building-parking-elevator-check https://apick.app/mcp/building-parking-elevator-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-building-parking-elevator-check": {
      "url": "https://apick.app/mcp/building-parking-elevator-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `building_parking_elevator_check` | 건물 주차·승강기 확인 | Check from the Korean building register whether a building has both parking and elevators. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
