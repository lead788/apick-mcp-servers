# APICK 건물 내진설계 적용 확인

**Check from the Korean building register whether a building is recorded as having seismic design....**

건축물대장 표제부의 내진설계 적용 여부로 내진설계가 적용된 건물인지 예/아니오로 판정합니다. 건물 매수·보험·임대 심사에 씁니다. 내진설계 미적용이어도(아니오) 조회가 정상으로 끝났으므로 과금됩니다. 대장에 내진설계 적용 여부가 비어 있거나 대장을 찾지 못하면 과금되지 않습니다. 동마다 결과가 다르면 판정하지 않고(과금 없음) 지정할 수 있는 동 이름을 알려 줍니다.

- Endpoint: `https://apick.app/mcp/building-seismic-check` (Streamable HTTP)
- Registry: `app.apick/building-seismic-check`
- Tools: **1**
- 인증키 발급: [apick.app](https://apick.app) — 가입 시 1,000포인트 무료, `tools/list` 는 키 없이 동작합니다.

## Connect / 연결

```bash
# Claude Code
claude mcp add --transport http apick-building-seismic-check https://apick.app/mcp/building-seismic-check \
  --header "Authorization: Bearer $APICK_API_KEY"
```

```json
{
  "mcpServers": {
    "apick-building-seismic-check": {
      "url": "https://apick.app/mcp/building-seismic-check",
      "headers": { "Authorization": "Bearer ${APICK_API_KEY}" }
    }
  }
}
```

stdio 만 지원하는 클라이언트는 `npx -y apick-mcp --server all` 브릿지를 쓰거나 위 원격 주소를 직접 사용하세요. 이 기능만 쓰도록 좁혀 연결하면 도구 목록이 1개로 짧아져 에이전트가 더 정확하게 고릅니다.

## Tools / 도구

| Tool | 이름 | Description | Type |
| --- | --- | --- | --- |
| `building_seismic_check` | 건물 내진설계 적용 확인 | Check from the Korean building register whether a building is recorded as having seismic design applied. | read |

더 많은 기능이 필요하면 [전체 목록](../../README.md) 또는 통합 서버 `https://apick.app/mcp/all` 을 쓰세요. 상세 파라미터는 `tools/list` 와 [연동 가이드](https://apick.app/dev_guide/mcp) 를 참고하세요. 요금은 호출 시 응답과 apick.app 에서 확인합니다.
